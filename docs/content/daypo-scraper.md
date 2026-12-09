# Importación de tests desde Daypo (`daypo_scraper.ts`)

[scripts/daypo_scraper.ts](../../scripts/daypo_scraper.ts) descarga un test de Daypo (página HTML + XML interno de `asps/load.php`), convierte sus preguntas al formato `Question[]` descrito en [Tipos de pregunta](./question-types.md) y descarga opcionalmente sus imágenes.

Se utiliza como punto de partida para crear o ampliar un **recopilatorio** comunitario a partir de una fuente original en Daypo. El archivo generado siempre debe revisarse antes de incorporarlo a `src/subjects/<asignatura>/questions.ts`.

## Uso rápido

```bash
# 1. Auditar un test sin escribir archivos ni descargar imágenes
pnpm exec tsx scripts/daypo_scraper.ts https://www.daypo.com/lsi-seguridad-v2025.html --inspect

# 2. Exportar a TypeScript limpiando repeticiones internas
pnpm exec tsx scripts/daypo_scraper.ts https://www.daypo.com/lsi-seguridad-v2025.html \
  --topic seguridad \
  --exam-id daypo-seguridad \
  --dedupe \
  -o src/subjects/lsi/daypo-seguridad.ts

# 3. Exportar comparando frente a una asignatura existente
pnpm exec tsx scripts/daypo_scraper.ts https://www.daypo.com/isd-udc-1.html \
  --topic general \
  --exam-id daypo-isd \
  --dedupe \
  --dedupe-against src/subjects/iesede/questions.ts \
  -o src/subjects/iesede/daypo-isd.ts
```

## Opciones de línea de comandos

| Opción | Por defecto | Descripción |
| :--- | :--- | :--- |
| `-o, --output <archivo>` | `<slug>.ts` | Ruta del archivo TypeScript generado. Si está dentro de `src/`, calcula automáticamente las rutas relativas hacia `src/data/types` y `src/lib/image`. |
| `--topic <clave>` | `scraped` | Clave del tema asignado a cada pregunta. |
| `--exam-id <id>` | `scraped` | Identificador del recopilatorio (`examId`) y prefijo de los IDs generados (`<examId>_01`, …). |
| `--points <n>` | `1` | Puntuación asignada a cada pregunta (debe ser un número mayor que `0`). |
| `--assets-dir <dir>` | `<dir-salida>/assets` | Carpeta donde se guardan las imágenes descargadas. |
| `--start-index <n>` | `1` | Índice inicial (base 1) para numerar los IDs, útil al añadir preguntas a un recopilatorio existente. |
| `--dedupe` | desactivado | Omite preguntas repetidas exactas dentro del propio test comparando contenido completo (tipo, enunciado preservando operadores, opciones/solución e identificador de imagen). |
| `--dedupe-against <archivo>` | — | Compara contra uno o varios `questions.ts` existentes (puede repetirse o separarse por comas) por contenido completo (sin marcar preguntas con imagen) y marca las coincidencias con `repeated: true`. |
| `--skip-existing` | desactivado | Junto con `--dedupe-against`, omite las preguntas ya presentes en lugar de marcarlas como `repeated: true`. |
| `--keep-numbers` | desactivado | Conserva la numeración inicial de los enunciados (p. ej. `1. `) en lugar de eliminarla. |
| `--no-images` | desactivado | Omite la descarga de imágenes aunque el test las referencie. |
| `--dry-run`, `--inspect` | desactivado | Descarga y audita el test, muestra el resumen de calidad y 3 preguntas convertidas sin escribir archivos. |
| `-h, --help` | — | Muestra la ayuda y ejemplos de uso. |

## Conversión de tipos de pregunta de Daypo

Daypo codifica cada pregunta con una etiqueta `<t>` en su XML. El scraper traduce cada tipo al equivalente más fiel en Pásame Exámenes:

| Tipo Daypo | Estructura en Daypo | Tipo generado | Detalles de conversión |
| :---: | :--- | :---: | :--- |
| `0` | Opción única (radio) | `mc` | Soporta hasta 26 opciones (`A.`–`Z.`, `correctAnswer: "a"`–`"z"`). |
| `1` | Selección múltiple (checkbox) | `mc` | Si Daypo marca varias opciones correctas, se usa la primera letra en `correctAnswer` (por el modelo actual de corrección de `mc`) y se registra `Daypo correct options: ...` en `explanation` junto con un aviso en consola. |
| `2` | Respuesta escrita | `text` | Las respuestas aceptadas de `<r><o>` se vuelcan como solución modelo en `correctAnswer` (unidas con ` / ` si hay varias) y `<h>` pasa a `explanation`. |
| `3` | Emparejamiento (unir con flechas) | `matching` | Decodifica los pares `(r, d)` de `<c>`, añade la leyenda con letras (`A.`, `B.`, …) al enunciado y genera `correctAnswer` como mapa `{ elemento: "A" }`. Soporta relaciones 1:1 y N:1; si la relación es N:M o supera 26 etiquetas, hace *fallback* a `text` incluyendo ambas listas sin emparejar en `question` y la tabla completa en `correctAnswer`. |
| `6` | Ordenar frase | `text` | Decodifica el orden objetivo de `<c>` (índices de 2 dígitos, convirtiendo `_` en espacio), lista los elementos desordenados en `question` y deja la secuencia correcta en `correctAnswer`. |
| Otros (p. ej. `7`) | Zonas sobre imagen u otros formatos | *(omitido)* | Se omite de forma segura y aparece en el resumen final bajo `Unsupported`. |

### Casos de revisión automática

- **Sin opción correcta marcada:** si una pregunta `mc` en Daypo no tiene ninguna opción marcada como correcta (`code` sin `'2'`), se asigna temporalmente `correctAnswer: "a"`, se añade `TODO: Daypo no marcó ninguna opción correcta` en `explanation` y se muestra una advertencia en consola.
- **Preguntas vacías o inválidas:** las preguntas `mc` con menos de 2 opciones o las de texto/emparejamiento sin respuestas válidas se omiten y se contabilizan en `Skipped`.

## Limpieza de texto, imágenes y formato

- **Entidades y tildes rotas:** decodifica entidades XML/HTML (`&nbsp;`, `&apos;`, `&#...;`, `&#x...;`) y repara tildes separadas procedentes de PDF/LaTeX (`´a`, `´e`, `´ı`, `´o`, `´u` → `á`, `é`, `í`, `ó`, `ú`).
- **Numeración y prefijos redundantes:** elimina numeraciones iniciales del enunciado (`1. `, `12) `, `3.- `) salvo que se pase `--keep-numbers`, y retira prefijos redundantes en opciones solo cuando coinciden con la posición de esa opción (preservando respuestas como `a) y c)` en la opción `D`).
- **Imágenes:** descarga las imágenes asociadas con timeout de 15 s, reintento automático `.jpg` → `.png` y generación del bloque `import.meta.glob` con `vite-imagetools` e imports ordenados según `biome.json`.
- **Formato de salida:** genera TypeScript con tabulación, comillas dobles, comentario de cabecera con la fuente original (`url`, `ntest`, título, autor y fecha de actualización) y relleno dinámico de ceros en los IDs (`_01` o `_001` según el total).

## Flujo recomendado para incorporar un recopilatorio

1. Inspeccionar el test con `--inspect` (y `--dedupe-against` si la asignatura ya existe) para revisar volumen, tipos, explicaciones, imágenes y solapamiento.
2. Exportar el archivo TypeScript con `--dedupe`, `--topic` y `--exam-id` definitivos.
3. Buscar y revisar manualmente cualquier `TODO:` o `Daypo correct options:` en el archivo generado, así como asignar el tema correcto a cada pregunta.
4. Registrar el recopilatorio en `src/subjects/<asignatura>/meta.ts` con su `originalUrl` e integrar las preguntas en `src/subjects/<asignatura>/questions.ts`.
5. Validar con `pnpm typecheck` y `pnpm check`.
