# Catálogo y auditoría de calidad — Tests de la FIC (UDC) en Daypo

Fecha de revisión: 9 de diciembre de 2026.

> [!NOTE]
> Exploración realizada mediante búsquedas en Daypo (`fic`, `udc`, `gei`, siglas y nombres en gallego/castellano de las asignaturas de la FIC), expansión completa de todos los perfiles de autores FIC detectados y descarga directa del XML de cada test (`asps/load.php`) para verificar el número exacto de preguntas, autor, tipos de pregunta, explicaciones, imágenes, defectos estructurales y solapamiento frente a las 1.351 preguntas actuales de `src/subjects/`.

## 1. Resumen ejecutivo

- **Total de tests únicos encontrados (deduplicados por `ntest`):** **213** (198 confirmados de la FIC/UDC + 15 probables cuyo temario coincide con la FIC pero sin etiqueta explícita `FIC/UDC`).
- **Volumen bruto total:** **13.050 preguntas** repartidas en **32 asignaturas** (9 ya existentes en Pásame Exámenes + 22 nuevas del GEI + bloque del Máster MUNICS).
- **Distribución por calidad:** **108 de calidad A** (prioritarios) · **65 de calidad B** (recomendables) · **29 de calidad C** (revisar/limpiar) · **11 de calidad D** (descartar).
- **Asignaturas ya presentes en el repo sin tests encontrados en Daypo (4):** `calculo` (Cálculo), `cepe` (Concorrencia e Paralelismo), `ece` (Estrutura de Computadores) y `pei` (Programación Integrativa).
- **Incidencia detectada en el repo actual:** `https://www.daypo.com/redes-udc.html` (en [meta.ts](../../src/subjects/redes/meta.ts)) comparte exactamente el mismo `ntest=1119871` que `redes-udc-legacy.html` (el autor *Viva Cristo Rey* lo renombró a *LEGACY*).

### Criterios de calificación y compatibilidad con `daypo_scraper.ts`

| Nota | Criterio | Qué significa para Pásame Exámenes |
| :---: | :--- | :--- |
| **A** | ≥ 30 preg., 0 defectos graves, baja repetición interna (≤ 10%), 100% compatible con [daypo_scraper.ts](../../scripts/daypo_scraper.ts) (tipos `0`, `1`, `2`, `3` y `6`), enunciados claros y exámenes/recopilatorios consolidados. | **Prioritario:** candidato directo a importar (deduplicando frente a lo ya existente). |
| **B** | Buen contenido FIC, pero más corto (18–29 preg.), mayoría V/F, generado por IA o con multirrespuesta / alguna repetición moderada. | **Recomendable:** útil para complementar o abrir asignatura revisando detalles menores. |
| **C** | Defectos notables: versión antigua (`v2024`/`LEGACY`), ≥ 20% tipos no soportados por el scraper, ≥ 20% repeticiones internas, ≥ 10% enunciados cortos/vacíos, preguntas sin respuesta marcada o tono informal/meme. | **Revisar / Limpiar** antes de importar (o sustituir por una alternativa de calidad A/B). |
| **D** | < 12 preguntas, > 50% tipos no soportados o sin valor añadido suficiente. | **Descartar.** |

> [!IMPORTANT]
> [daypo_scraper.ts](../../scripts/daypo_scraper.ts) convierte automáticamente todos los tipos presentes en este catálogo (`0`/`1` → `mc`, `2` → `text`, `3` → `matching`, `6` → `text`) y repara tildes rotas procedentes de PDF/LaTeX (`´a`/`´ı` → `á`/`í`); ver guía de uso en [daypo-scraper.md](../content/daypo-scraper.md). En preguntas multirrespuesta (`type="1"` con varias opciones correctas), como `mc` en Pásame Exámenes evalúa una única letra, el scraper conserva la primera opción correcta y documenta todas las opciones correctas en `explanation` para su revisión.

## 2. Mejores oportunidades de incorporación (Top Picks)

### Para ampliar asignaturas existentes
1. **Proceso Software (`peese`, hoy solo 17 preg.):** [`Examen Ps` (222 preg., Yop)](https://www.daypo.com/examen-ps.html), [`PS - UDC` (290 preg., Viva Cristo Rey — limpiar 47 dup. internas)](https://www.daypo.com/ps-udc.html) y [`PS VF` (47 preg., 33 con explicación)](https://www.daypo.com/ps-vf.html). Multiplica ×15 la asignatura.
2. **Internet e Sistemas Distribuídos (`iesede`, hoy 59 preg.):** [`ISD - UDC` (179 preg., solo 6% solape con repo)](https://www.daypo.com/isd-udc-1.html) + [`ISD` (101 preg., Victhor)](https://www.daypo.com/197507.html) + [`ISD` (81 preg., Alguien)](https://www.daypo.com/107958.html).
3. **Sistemas Operativos (`eseo`, hoy 50 preg.):** Bloque completo por temas: [`SO-Memoria FIC UDC` (72 preg.)](https://www.daypo.com/so-memoria-fic-udc.html), [`SO-Procesos FIC UDC` (55 preg.)](https://www.daypo.com/so-procesos-fic-udc.html), [`SO (FIC) FICHEROS` (51 preg., 25 con explicación)](https://www.daypo.com/so-fic-ficheros.html) y [`SO E/S UDC` (34 preg.)](https://www.daypo.com/so-e-s-udc.html).
4. **Sistemas Intelixentes (`esei`, hoy 234 preg.):** [`SI (Simbolica) - UDC` (149 preg., solo 3% solape)](https://www.daypo.com/si-simbolica-udc.html), [`SI (Subsimbolica) - UDC` (129 preg., solo 4% solape)](https://www.daypo.com/si-subsimbolica-udc.html), [`SI - Parcial (Prácticas)` (67 preg.)](https://www.daypo.com/si-parcial-practicas.html) y [`Recopilación SI` (121 preg., 28% solape)](https://www.daypo.com/recopilacion-si.html).
5. **Xestión de Infraestruturas (`equisi`, hoy 381 preg.):** [`XI - Teoría` (255 preg., Daniel Barbeyto Torres, **254 con explicación** y 0% solape exacto con el repo actual)](https://www.daypo.com/xi-teoria.html).
6. **Deseño de Software (`deese`, hoy 55 preg.):** [`Diseño de software` (32 preg., 5 imágenes, en gallego, David Vilariño)](https://www.daypo.com/diseno-software.html).
7. **Bases de Datos (`bede`, hoy 124 preg.):** [`BBDD - UDC` (80 preg., Viva Cristo Rey, 0% solape exacto)](https://www.daypo.com/bbdd-udc.html).

### Nuevas asignaturas FIC listas para abrir (mejor relación volumen/calidad)
1. **LSI (Obrigatoria de 3º — mayor demanda):** [`LSI - Seguridad (v2025)` (165 preg., 146 con explicación)](https://www.daypo.com/lsi-seguridad-v2025.html) + [`LSI - Legislación (v2025)` (60 preg., 59 con explicación)](https://www.daypo.com/lsi-legislacion-v2025.html) de Daniel Barbeyto Torres, complementables con [`LSI DEFINITIVO` (389 preg., 266 MC + 123 texto)](https://www.daypo.com/lsi-definitivo.html), [`Repaso_LSI` (120 preg., 49 explicaciones)](https://www.daypo.com/repaso-lsi.html) y [`LSI - (Seguridad + Legislación)` (278 preg.)](https://www.daypo.com/lsi-seguridad-legislacion.html).
2. **Deseño de Redes (DR — Mención TI):** [`RECOPILATORIO DR` (157 preg.)](https://www.daypo.com/recopilatorio-dr.html) + serie por temas de Daniel Barbeyto (`DR - T1` a `T4`, 138 preg.) + [`DR1` (75)](https://www.daypo.com/35181.html) / [`DR2` (80)](https://www.daypo.com/601656.html).
3. **Servizos Multimedia (SM — Mención TI):** [`Concurso 4` (87)](https://www.daypo.com/concurso-4-1.html) + [`SM VoIP` (85)](https://www.daypo.com/sm-voip.html) + [`Imagen` (75)](https://www.daypo.com/imagen-30.html) + [`SM - Final` (60)](https://www.daypo.com/sm-final.html) + [`asterisk` (41)](https://www.daypo.com/asterisk-1.html) + [`Preguntas Parte A` (34)](https://www.daypo.com/preguntas-parte.html) + [`RTP/RTCP` (32)](https://www.daypo.com/preguntas-rtp-rtcp.html) + [`H323` (30)](https://www.daypo.com/h323.html).
4. **Aprendizaxe Automática (AA — Computación):** [`AA - UDC` (275 preg., 30 explicaciones)](https://www.daypo.com/aa-udc.html) + [`AA 2024/2025 FIC` (44 preg.)](https://www.daypo.com/aa-2024-2025-fic.html) + [`Aprendizaje Automático` (40 preg.)](https://www.daypo.com/aprendizaje-automatico.html).
5. **Seguridade nos Sistemas Informáticos (SSI — TI):** [`SSI - Tema 4 FIC UDC` (71 preg.)](https://www.daypo.com/ssi-tema-4-fic-udc.html) + [`final` (60 preg., 60 explicaciones)](https://www.daypo.com/final-134.html) + [`SSI - Bloque 3` (48 preg.)](https://www.daypo.com/ssi-bloque-3.html) + [`Redes Seguras` (50 preg.)](https://www.daypo.com/redes-seguras-1.html) + [`SSI - Final` (180 preg., IA con explicaciones)](https://www.daypo.com/ssi-final.html).
6. **Calidade na Xestión TIC (CXT — TI):** [`Recopilación preguntas CXT` (200 preg.)](https://www.daypo.com/recopilacion-preguntas-cxt.html) + [`CXT Preparacion ITIL v3` (112 preg.)](https://www.daypo.com/cxt-preparacion-itil-v3.html) + [`Temporal` (100 preg., anonimoFIC)](https://www.daypo.com/temporal-1.html).
7. **Integración de Aplicacións (IA — TI/SI):** [`IA - Final` (64 preg., 45 explicaciones)](https://www.daypo.com/ia-final.html) + [`Preguntas IA` (84 preg.)](https://www.daypo.com/preguntas-ia.html) + [`IA UDC FIC` (68 preg.)](https://www.daypo.com/ia-udc-fic.html).
8. **Administración de Redes (AR — TI):** Serie completa y limpísima `AR - T1` a `T5` de Daniel Barbeyto Torres (**193 preguntas**, 0 duplicados internos, 0 errores).
9. **AISI (TI):** [`AISI` (104 preg., Rubén)](https://www.daypo.com/aisi-1.html) + serie `AISI - T1` a `T4` de Daniel Barbeyto (143 preg.) + [`AISI 3` (61 preg.)](https://www.daypo.com/aisi-3.html).
10. **Marcos de Desenvolvemento (MaD — ES):** [`MAD Fic UDC` (114 preg., 6 imágenes)](https://www.daypo.com/mad-fic-udc.html) + [`Examen de MaD Tema 2 C#` (50 preg.)](https://www.daypo.com/examen-mad-tema-2-c-sharp.html).
11. **Calidade en Sistemas de Información (CSI — SI):** [`CSI - Final` (61)](https://www.daypo.com/csi-final.html) + [`CSI - T1` (47)](https://www.daypo.com/csi-t1.html) + [`REPASO CSI` (42)](https://www.daypo.com/repaso-csi.html).
12. **Sistemas de Información Empresarial (SIE — SI):** Serie `Repaso tema 2..5 sie fic udc 2025` (6 tests × 20 preg. = 120 preg.) + [`Repaso SIE` (20)](https://www.daypo.com/repaso-sie.html) + [`Sistemas de Gestion Empresarial` (69)](https://www.daypo.com/sistemas-gestion-empresarial-lol.html).
13. **Administración de Infraestruturas Informáticas (AII — EC, verificar origen):** Serie completa `T1` a `T7` de *GOAT* (**350 preguntas**, 0 errores estructurales; coincide exactamente con los bloques de la guía docente oficial `200215` de la FIC, aunque no nombra UDC/FIC en el título).

## 3. Asignaturas ya existentes en Pásame Exámenes (76 tests en 9 asignaturas)

*(Nota: en `calculo`, `cepe`, `ece` y `pei` no se encontraron tests de la FIC en Daypo.)*

### Bases de Datos (BD) — `bede` (2º GEI)
**En repo actual:** 124 preguntas (3 fuentes) · **En Daypo:** 4 tests (237 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [BD - UDC](https://www.daypo.com/bd-udc.html) | 45 | pgv | 2026/05/28 | Prioritario | Solapa 27/45 (60%) con repo · 3 explicaciones · 5 imágenes |
| B | [BBDD - UDC](https://www.daypo.com/bbdd-udc.html) | 80 | Viva Cristo Rey | 2026/05/17 | Recomendable | 8 explicaciones · 5 dup. internas · 3 enunc. cortos/vacíos |
| C | [Preguntas Tipo Test BD](https://www.daypo.com/preguntas-tipo-bd.html) | 14 | ? | 2024/07/09 | Revisar / Limpiar | 12 explicaciones · 2 imágenes |
| B | [BD preguntas examen UDC](https://www.daypo.com/bd-preguntas-examen-udc.html) | 98 | - | 2025/07/06 | Ya importado | **Ya en repo** · 7 imágenes · 13 dup. internas |

### Deseño de Software (DS) — `deese` (2º GEI)
**En repo actual:** 55 preguntas (2 fuentes) · **En Daypo:** 1 test (32 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Diseño de software](https://www.daypo.com/diseno-software.html) | 32 | David Vilariño Da Silva | 2022/12/26 | Prioritario | 5 imágenes |

### Sistemas Intelixentes (SI) — `esei` (2º GEI)
**En repo actual:** 234 preguntas (5 fuentes) · **En Daypo:** 24 tests (1458 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [SI (Simbolica) - UDC](https://www.daypo.com/si-simbolica-udc.html) | 149 | Viva Cristo Rey | 2026/06/08 | Prioritario | Solapa 5/149 (3%) con repo · 32 explicaciones · 6 imágenes · 10 dup. internas |
| **A** | [SI (Subsimbolica) - UDC](https://www.daypo.com/si-subsimbolica-udc.html) | 129 | Viva Cristo Rey | 2026/06/08 | Prioritario | Solapa 5/129 (4%) con repo · 27 explicaciones · 2 imágenes · 11 dup. internas |
| **A** | [Recopilación SI](https://www.daypo.com/recopilacion-si.html) | 121 | Danisua | 2025/07/09 | Prioritario | Solapa 34/121 (28%) con repo · 1 imagen |
| **A** | [SI Subsimbolica UDC](https://www.daypo.com/si-subsimbolica-udc-1.html) | 99 | danirocha | 2026/06/07 | Ya cubierto (alto solape) | Solapa 75/99 (76%) con repo · 1 explicación |
| **A** | [SI-Recopilación](https://www.daypo.com/si-recopilacion.html) | 85 | . | 2026/06/03 | Prioritario | Solapa 48/85 (56%) con repo · 2 explicaciones |
| **A** | [Preguntas SI parte Subsimbólica](https://www.daypo.com/preguntas-si-parte-subsimbolica.html) | 80 | Hcg5 | 2025/05/29 | Prioritario | Solapa 50/80 (63%) con repo |
| **A** | [test subsimbolica](https://www.daypo.com/subsimbolica.html) | 80 | alber | 2025/07/04 | Prioritario | Solapa 40/80 (50%) con repo |
| **A** | [SI - Parcial (Prácticas)](https://www.daypo.com/si-parcial-practicas.html) | 67 | Viva Cristo Rey | 2026/03/11 | Prioritario | Sin incidencias |
| **A** | [preguntas nuevas mateo](https://www.daypo.com/preguntas-nuevas-mateo.html) | 50 | Alber180 | 2025/07/09 | Prioritario | Solapa 8/50 (16%) con repo · 7 imágenes |
| **A** | [P1 SI](https://www.daypo.com/p1-si.html) | 50 | a | 2025/03/13 | Prioritario | Sin incidencias |
| **A** | [Examen SI Junio 2026](https://www.daypo.com/examen-si-junio-2026.html) | 41 | Niño | 2026/06/17 | Ya cubierto (alto solape) | Solapa 38/41 (93%) con repo · 1 explicación |
| **A** | [SI - Final](https://www.daypo.com/si-final.html) | 40 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Solapa 21/40 (53%) con repo · 1 explicación |
| **A** | [SUBSIMBOLICA - MAYO 2024](https://www.daypo.com/subsimbolica-mayo-2024.html) | 40 | ? | 2025/07/10 | Prioritario | Solapa 12/40 (30%) con repo · 1 explicación · 1 imagen |
| **A** | [Parte Subsimbólica](https://www.daypo.com/parte-subsimbolica.html) | 40 | Anónimo | 2024/07/08 | Prioritario | Sin incidencias |
| **A** | [SI - 2022/2023 - Subsimbolica](https://www.daypo.com/si-2022-2023-subsimbolica.html) | 40 | Yo | 2024/05/19 | Prioritario | Solapa 17/40 (43%) con repo |
| B | [SI1](https://www.daypo.com/487085.html) | 185 | pablo | 2026/06/30 | Ya cubierto (alto solape) | Solapa 147/185 (79%) con repo · 133 explicaciones · 1 imagen · 22 dup. internas |
| B | [si2](https://www.daypo.com/662485.html) | 39 | paBLO | 2026/07/02 | Ya cubierto (alto solape) | Solapa 28/39 (72%) con repo · 10 explicaciones · 7 imágenes · 5 dup. internas |
| B | [SI Simbolica UDC](https://www.daypo.com/si-simbolica-udc-1.html) | 26 | danirocha | 2026/06/06 | Recomendable | Solapa 15/26 (58%) con repo · 9 imágenes |
| C | [SI-PARTE SUBSIMBÓLICA](https://www.daypo.com/si-parte-subsimbolica.html) | 40 | David Vilariño | 2023/05/17 | Revisar / Limpiar | Solapa 10/40 (25%) con repo · 3 imágenes · 11 multirrespuesta · 3 dup. internas · Tono informal/meme |
| C | [SI - Final](https://www.daypo.com/si-final-1.html) | 14 | Daniel Barbeyto Torres | 2025/06/30 | Revisar / Limpiar | Solapa 5/14 (36%) con repo |
| C | [SI - 2018/2019 - subsimbólica](https://www.daypo.com/si-2018-2019-subsimbolica.html) | 14 | Yo | 2024/05/22 | Revisar / Limpiar | Solapa 5/14 (36%) con repo |
| C | [Examen SI Simbolica 2026](https://www.daypo.com/examen-si-simbolica-2026.html) | 12 | nulo | 2026/06/17 | Revisar / Limpiar | Solapa 6/12 (50%) con repo · 4 imágenes |
| D | [SI - 2018/2019 - Simbólica](https://www.daypo.com/si-2018-2019-simbolica.html) | 10 | Yo | 2024/05/11 | Descartar | Solapa 6/10 (60%) con repo · 7 multirrespuesta |
| D | [SIMBOLICA - MAYO 2024](https://www.daypo.com/simbolica-mayo-2024.html) | 7 | Anonymus | 2025/05/28 | Descartar | 1 imagen |

### Sistemas Operativos (SO) — `eseo` (2º GEI)
**En repo actual:** 50 preguntas (4 fuentes) · **En Daypo:** 11 tests (424 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [SO-Memoria FIC UDC](https://www.daypo.com/so-memoria-fic-udc.html) | 72 | Carlos Gabana | 2025/12/22 | Prioritario | V/F |
| **A** | [SO - UDC](https://www.daypo.com/so-udc.html) | 60 | Viva Cristo Rey | 2026/06/25 | Prioritario | V/F |
| **A** | [SO-Procesos FIC UDC](https://www.daypo.com/so-procesos-fic-udc.html) | 55 | Carlos Gabana | 2025/12/22 | Prioritario | V/F |
| **A** | [SO (FIC) FICHEROS](https://www.daypo.com/so-fic-ficheros.html) | 51 | FuckFic | 2025/01/20 | Prioritario | 25 explicaciones |
| **A** | [Memoria SO](https://www.daypo.com/memoria-so.html) | 48 | David Vilariño Da Silva | 2022/12/28 | Prioritario | V/F |
| B | [SO Ficheros UDC](https://www.daypo.com/so-ficheros-udc.html) | 43 | elete;) | 2026/01/07 | Recomendable | V/F |
| B | [SO E/S UDC](https://www.daypo.com/so-e-s-udc.html) | 34 | elete:) | 2026/01/07 | Recomendable | V/F |
| B | [Entrada/Salida SISTEMAS OPERATIVOS](https://www.daypo.com/entrada-salida-sistemas-operativos.html) | 19 | David Vilariño Da Silva | 2022/12/28 | Recomendable | 1 explicación · V/F |
| C | [Ficheros S/O](https://www.daypo.com/ficheros-s-o.html) | 16 | David Vilariño Da Silva | 2022/12/28 | Revisar / Limpiar | V/F |
| C | [Memoria Julio 25](https://www.daypo.com/memoria-julio-25.html) | 15 | Anonymous | 2026/01/06 | Revisar / Limpiar | 15 explicaciones · V/F |
| D | [Procesos + E/S Enero 2025](https://www.daypo.com/procesos-e-s-enero-2025.html) | 11 | Anonymous | 2026/01/06 | Descartar | 11 explicaciones |

### Proceso Software (PS) — `peese` (2º GEI)
**En repo actual:** 17 preguntas (1 fuente) · **En Daypo:** 6 tests (725 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Examen Ps](https://www.daypo.com/examen-ps.html) | 222 | Yop | 2025/05/20 | Prioritario | 31 explicaciones · V/F |
| **A** | [PS VF](https://www.daypo.com/ps-vf.html) | 47 | Anónimo | 2025/05/20 | Prioritario | 33 explicaciones · V/F |
| B | [PS - UDC](https://www.daypo.com/ps-udc.html) | 290 | Viva Cristo Rey | 2026/05/24 | Recomendable | Solapa 29/290 (10%) con repo · 40 explicaciones · 47 dup. internas |
| B | [PS - Final](https://www.daypo.com/ps-final.html) | 38 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | 5 explicaciones · V/F |
| C | [PS - Final](https://www.daypo.com/ps-final-1.html) | 68 | Daniel Barbeyto Torres | 2025/06/30 | Revisar / Limpiar | 20 explicaciones · V/F · 22 dup. internas |
| C | [PS - UDC (LEGACY)](https://www.daypo.com/ps-udc-legacy.html) | 60 | Viva Cristo Rey | 2026/05/22 | Sustituido | Versión antigua/legacy · 1 explicación · V/F |

### Redes — `redes` (2º GEI)
**En repo actual:** 501 preguntas (4 fuentes) · **En Daypo:** 7 tests (627 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [redes](https://www.daypo.com/redes-126.html) | 59 | David Vilariño | 2023/05/10 | Prioritario | Solapa 6/59 (10%) con repo |
| **A** | [Redes](https://www.daypo.com/redes-124.html) | 54 | anonimoFIC | 2023/05/05 | Prioritario | 2 imágenes |
| **A** | [Redes practica 0/1](https://www.daypo.com/redes-practica-0-1.html) | 40 | angel.ramos | 2025/03/17 | Prioritario | 1 explicación |
| B | [Test Redes Teoría](https://www.daypo.com/redes-teoria.html) | 26 | Anonymus | 2025/05/25 | Ya cubierto (alto solape) | Solapa 20/26 (77%) con repo · 26 explicaciones |
| B | [Preguntas redes P0 y P1](https://www.daypo.com/preguntas-redes-p0-p1.html) | 25 | angel.ramos | 2025/03/17 | Recomendable | Sin incidencias |
| **A** | [Redes UDC Examen FIC](https://www.daypo.com/redes-udc-examen-fic.html) | 125 | Lara | 2024/05/15 | Ya importado | **Ya en repo** · 5 explicaciones · 10 imágenes |
| C | [Redes - UDC (LEGACY)](https://www.daypo.com/redes-udc.html) | 298 | Viva Cristo Rey | 2026/07/05 | Ya importado | **Ya en repo** · Versión antigua/legacy · 16 explicaciones · 2 imágenes · 19 dup. internas · 13 enunc. cortos/vacíos |

### Internet e Sistemas Distribuídos (ISD) — `iesede` (3º GEI)
**En repo actual:** 59 preguntas (2 fuentes) · **En Daypo:** 8 tests (558 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [ISD - UDC](https://www.daypo.com/isd-udc-1.html) | 179 | Viva Cristo Rey | 2026/06/25 | Prioritario | Solapa 11/179 (6%) con repo · 19 explicaciones · 3 dup. internas |
| **A** | [ISD](https://www.daypo.com/197507.html) | 101 | Victhor | 2020/07/07 | Prioritario | Sin incidencias |
| **A** | [ISD](https://www.daypo.com/107958.html) | 81 | Alguien | 2023/06/27 | Prioritario | Sin incidencias |
| **A** | [ISD - Final](https://www.daypo.com/isd-final.html) | 37 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |
| **A** | [ISD examenes](https://www.daypo.com/isd-examenes.html) | 30 | Alguien | 2023/06/29 | Prioritario | Solapa 6/30 (20%) con repo |
| B | [ISD - Final](https://www.daypo.com/isd-final-1.html) | 37 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | 1 imagen · 4 dup. internas |
| B | [ISD26-fic](https://www.daypo.com/isd26-fic.html) | 19 | FIC | 2026/06/30 | Recomendable | Solapa 10/19 (53%) con repo |
| C | [Preguntas ISD](https://www.daypo.com/preguntas-isd.html) | 74 | yo | 2023/01/15 | Revisar / Limpiar | Solapa 8/74 (11%) con repo · 1 explicación · 15 dup. internas |

### Xestión de Infraestruturas (XI) — `equisi` (3º GEI)
**En repo actual:** 381 preguntas (4 fuentes) · **En Daypo:** 7 tests (690 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [XI - Teoría](https://www.daypo.com/xi-teoria.html) | 255 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 254 explicaciones |
| **A** | [XI - Modulo 2](https://www.daypo.com/xi-modulo-2.html) | 79 | anonimoFIC | 2023/01/23 | Ya cubierto (alto solape) | Solapa 69/79 (87%) con repo · 5 dup. internas |
| **A** | [XI - Módulo II (v2025)](https://www.daypo.com/xi-modulo-ii-v2025.html) | 39 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Solapa 26/39 (67%) con repo · 1 explicación |
| B | [The Last of XI](https://www.daypo.com/last-of-xi.html) | 42 | Un desgraciado | 2023/01/24 | Ya cubierto (alto solape) | Solapa 35/42 (83%) con repo · 4 explicaciones · 7 dup. internas |
| C | [XI - Módulo II (v2024)](https://www.daypo.com/xi-modulo-ii-v2024.html) | 36 | Daniel Barbeyto Torres | 2025/06/30 | Sustituido | Solapa 28/36 (78%) con repo · Versión antigua/legacy |
| B | [XI - UDC (Módulo I)](https://www.daypo.com/xi-udc-modulo-i.html) | 130 | Viva Cristo Rey | 2026/01/15 | Ya importado | **Ya en repo** · 12 explicaciones · 13 imágenes · 23 dup. internas · 8 enunc. cortos/vacíos |
| C | [XI - UDC (Módulo II)](https://www.daypo.com/xi-udc-modulo-ii.html) | 109 | Viva Cristo Rey | 2026/01/16 | Ya importado | **Ya en repo** · 26 explicaciones · 7 dup. internas · 12 enunc. cortos/vacíos |

### Xestión de Proxectos (XP) — `equispe` (3º GEI)
**En repo actual:** 175 preguntas (5 fuentes) · **En Daypo:** 8 tests (442 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [XP - UDC](https://www.daypo.com/xp-udc.html) | 78 | Viva Cristo Rey | 2026/01/19 | Prioritario | 27 explicaciones · V/F |
| **A** | [Preguntas XP](https://www.daypo.com/preguntas-xp.html) | 61 | sisi | 2022/06/16 | Prioritario | Solapa 11/61 (18%) con repo · 37 explicaciones · 9 multirrespuesta |
| **A** | [equis pe](https://www.daypo.com/equis-pe.html) | 58 | fer lópez | 2026/06/23 | Prioritario | Solapa 24/58 (41%) con repo · 10 explicaciones · V/F |
| **A** | [XP - Final](https://www.daypo.com/xp-final-1.html) | 50 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Solapa 25/50 (50%) con repo |
| B | [XP FINAL](https://www.daypo.com/xp-final.html) | 40 | Mohamed Farrah | 2026/01/20 | Recomendable | Solapa 20/40 (50%) con repo · 2 explicaciones · V/F |
| **A** | [XP Examen tipo test UDC](https://www.daypo.com/xp-examen-tipo-udc.html) | 63 | Lara | 2024/01/14 | Ya importado | **Ya en repo** · 38 explicaciones · V/F · 5 dup. internas |
| **A** | [XP - Práctica](https://www.daypo.com/xp-practica.html) | 58 | Daniel Barbeyto Torres | 2025/06/30 | Ya importado | **Ya en repo** |
| **A** | [XP - Teoría](https://www.daypo.com/xp-teoria.html) | 34 | Daniel Barbeyto Torres | 2025/06/30 | Ya importado | **Ya en repo** · 29 explicaciones · V/F |

## 4. Asignaturas de la FIC aún NO añadidas a Pásame Exámenes (129 tests en 22 asignaturas)

*(Los tests marcados con `⚠️` coinciden con el temario y siglas de la FIC, pero no mencionan explícitamente `FIC` ni `UDC`; conviene verificar una muestra antes de importarlos.)*

### Lexislación e Seguridade Informática (LSI) — 3º GEI — Obrigatoria
**En Daypo:** 15 tests (1594 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [LSI - Seguridad (v2025)](https://www.daypo.com/lsi-seguridad-v2025.html) | 165 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 146 explicaciones |
| **A** | [LSI - Legislación (v2025)](https://www.daypo.com/lsi-legislacion-v2025.html) | 60 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 59 explicaciones |
| B | [LSI DEFINITIVO](https://www.daypo.com/lsi-definitivo.html) | 389 | F.V.S | 2024/07/07 | Recomendable | 125 explicaciones · 89 de texto · 34 emparejamiento · 1 multirrespuesta · 10 dup. internas · 24 enunc. cortos/vacíos |
| B | [Repaso_LSI](https://www.daypo.com/repaso-lsi.html) | 120 | Gonzoo | 2024/01/24 | Recomendable | 49 explicaciones · 11 enunc. cortos/vacíos |
| B | [LSI](https://www.daypo.com/337503.html) | 94 | Chas | 2018/07/03 | Recomendable | 8 explicaciones · 6 dup. internas · 9 enunc. cortos/vacíos |
| B | [Preguntas LSI](https://www.daypo.com/preguntas-lsi-1.html) | 30 | anónimo | 2024/01/22 | Recomendable | 2 explicaciones · 2 enunc. cortos/vacíos |
| B | [lsi enero 22](https://www.daypo.com/lsi-enero-22.html) | 28 | n1n0 | 2024/01/23 | Recomendable | 23 explicaciones · 2 enunc. cortos/vacíos |
| C | [LSI - (Seguridad + Legislación)](https://www.daypo.com/lsi-seguridad-legislacion.html) | 278 | Viva Cristo Rey | 2026/01/14 | Revisar / Limpiar | 9 explicaciones · 38 enunc. cortos/vacíos |
| C | [LSI - Seguridad (v2024)](https://www.daypo.com/lsi-seguridad-v2024.html) | 136 | Daniel Barbeyto Torres | 2025/06/30 | Sustituido | Versión antigua/legacy · 6 explicaciones · 7 dup. internas · 12 enunc. cortos/vacíos |
| C | [LSI MegaMix 3.14 HD Thrice Upon A Time Collection - Redux](https://www.daypo.com/lsi-megamix-3-14-hd-thrice-upon-time-collection-redux.html) | 123 | Nino | 2023/01/17 | Revisar / Limpiar | 14 explicaciones · 3 dup. internas · 19 enunc. cortos/vacíos |
| C | [Preguntas LSI](https://www.daypo.com/preguntas-lsi.html) | 120 | Ro. | 2023/07/04 | Revisar / Limpiar | 4 explicaciones · 3 dup. internas · 12 enunc. cortos/vacíos |
| C | [LSI 2016](https://www.daypo.com/lsi-2016.html) | 22 | Jennifer | 2018/06/20 | Revisar / Limpiar | 3 enunc. cortos/vacíos |
| C | [LSI - Legislación (v2024)](https://www.daypo.com/lsi-legislacion-v2024.html) | 17 | Daniel Barbeyto Torres | 2025/06/30 | Sustituido | Versión antigua/legacy · 1 explicación |
| D | [LSI 2017](https://www.daypo.com/lsi-2017.html) | 11 | Jennifer | 2018/06/21 | Descartar | 2 enunc. cortos/vacíos |
| D | [TOP 10 OWASP 2021](https://www.daypo.com/top-10-owasp-2021.html) | 1 | Anonymous | 2026/01/14 | Descartar | 1 emparejamiento |

### Seguridade nos Sistemas Informáticos (SSI) — 3º/4º GEI — Mención TI
**En Daypo:** 13 tests (716 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [SSI - Tema 4 FIC UDC](https://www.daypo.com/ssi-tema-4-fic-udc.html) | 71 | Carlos Gabana Becerra | 2026/01/10 | Prioritario | 13 explicaciones |
| **A** | [final](https://www.daypo.com/final-134.html) | 60 | YO | 2026/06/29 | Prioritario | 60 explicaciones |
| **A** | [Redes Seguras](https://www.daypo.com/redes-seguras-1.html) | 50 | Yo | 2026/01/23 | Prioritario | Sin incidencias |
| **A** | [SSI - Bloque 3](https://www.daypo.com/ssi-bloque-3.html) | 48 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |
| B | [SSI - Final](https://www.daypo.com/ssi-final.html) | 180 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | Generado por IA · 180 explicaciones |
| B | [ssi 2026](https://www.daypo.com/ssi-2026.html) | 28 | asf | 2026/07/01 | Recomendable | 1 explicación |
| B | [SSI](https://www.daypo.com/563932.html) | 19 | Víctor | 2021/02/01 | Recomendable | Sin incidencias |
| **A** | ⚠️ [SSI](https://www.daypo.com/144983.html) | 63 | mESI | 2025/11/03 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [SSI - Examen finales](https://www.daypo.com/ssi-examen-finales.html) | 50 | Aacosta | 2026/02/21 | Verificar origen | 49 explicaciones |
| **A** | ⚠️ [SSI-2](https://www.daypo.com/ssi-2.html) | 50 | BRR | 2024/11/04 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [SSI](https://www.daypo.com/977173.html) | 47 | . | 2025/07/31 | Verificar origen | 7 explicaciones · 4 de texto · 6 emparejamiento |
| **A** | ⚠️ [SSI-1](https://www.daypo.com/ssi-1.html) | 30 | brr | 2024/11/04 | Verificar origen | Sin incidencias |
| B | ⚠️ [SSI : Temas 1 y 2](https://www.daypo.com/ssi-temas-1-2.html) | 20 | Joey | 2020/11/05 | Verificar origen | Sin incidencias |

### Aprendizaxe Automática (AA) — 3º/4º GEI — Mención Computación
**En Daypo:** 5 tests (664 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [AA - UDC](https://www.daypo.com/aa-udc.html) | 275 | Viva Cristo Rey | 2026/06/16 | Prioritario | 30 explicaciones · 14 dup. internas |
| **A** | [AA 2024/2025 FIC](https://www.daypo.com/aa-2024-2025-fic.html) | 44 | Guille Raposo | 2025/05/19 | Prioritario | Sin incidencias |
| **A** | [Aprendizaje Automático](https://www.daypo.com/aprendizaje-automatico.html) | 40 | alonso33 | 2023/05/28 | Prioritario | 7 explicaciones |
| **A** | [Examen AA FIC](https://www.daypo.com/examen-aa-fic.html) | 40 | FIC | 2023/05/21 | Prioritario | 9 explicaciones |
| C | [AA - UDC (LEGACY)](https://www.daypo.com/aa-udc-legacy.html) | 265 | Viva Cristo Rey | 2026/06/10 | Sustituido | Solapa 7/265 (3%) con repo · Versión antigua/legacy · 24 explicaciones · 14 dup. internas · 4 enunc. cortos/vacíos |

### Deseño de Redes (DR) — 3º/4º GEI — Mención TI
**En Daypo:** 10 tests (617 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [RECOPILATORIO DR](https://www.daypo.com/recopilatorio-dr.html) | 157 | gonzo | 2025/01/26 | Prioritario | 1 explicación · 9 imágenes · 12 dup. internas |
| **A** | [DR2](https://www.daypo.com/601656.html) | 80 | anonimoFIC | 2024/01/20 | Prioritario | 10 imágenes · 3 dup. internas |
| **A** | [Test DR Parcial 1](https://www.daypo.com/dr-parcial-1.html) | 75 | Pablo | 2025/01/23 | Prioritario | 6 dup. internas |
| **A** | [DR1](https://www.daypo.com/35181.html) | 75 | anonimoFIC | 2024/01/20 | Prioritario | 6 dup. internas |
| **A** | [TEST DR FIC](https://www.daypo.com/dr-fic.html) | 63 | Brais | 2024/01/19 | Prioritario | 12 imágenes · 5 dup. internas |
| **A** | [DR - T1](https://www.daypo.com/dr-t1.html) | 37 | Daniel Barbeyto Torres | 2026/01/04 | Prioritario | Sin incidencias |
| **A** | [DR - T2](https://www.daypo.com/dr-t2.html) | 33 | Daniel Barbeyto Torres | 2026/01/06 | Prioritario | 2 explicaciones |
| B | [Diseño de redes (examen 1) -  UDC](https://www.daypo.com/diseno-redes-examen-1-udc.html) | 29 | Victor | 2020/11/10 | Recomendable | 6 explicaciones · 1 emparejamiento · 1 multirrespuesta |
| B | [DR - T4](https://www.daypo.com/dr-t4.html) | 25 | Daniel Barbeyto Torres | 2026/01/02 | Recomendable | Sin incidencias |
| C | [DR - T3](https://www.daypo.com/dr-t3.html) | 43 | Daniel Barbeyto Torres | 2026/01/04 | Revisar / Limpiar | 13 imágenes · 9 dup. internas |

### Servizos Multimedia (SM) — 3º/4º GEI — Mención TI
**En Daypo:** 13 tests (617 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Concurso 4](https://www.daypo.com/concurso-4-1.html) | 87 | Iago | 2026/05/13 | Prioritario | Sin incidencias |
| **A** | [SM VoIP](https://www.daypo.com/sm-voip.html) | 85 | Rita Pardo | 2026/03/25 | Prioritario | 5 explicaciones |
| **A** | [Imagen](https://www.daypo.com/imagen-30.html) | 75 | SM | 2026/04/22 | Prioritario | Sin incidencias |
| **A** | [SM - Final](https://www.daypo.com/sm-final.html) | 60 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 2 explicaciones · 6 de texto · 1 multirrespuesta · 4 dup. internas |
| **A** | [asterisk](https://www.daypo.com/asterisk-1.html) | 41 | asedf | 2026/06/30 | Prioritario | Sin incidencias |
| **A** | [Preguntas Parte A](https://www.daypo.com/preguntas-parte.html) | 34 | Iago | 2026/03/26 | Prioritario | Sin incidencias |
| **A** | [Preguntas RTP y RTCP](https://www.daypo.com/preguntas-rtp-rtcp.html) | 32 | Iago | 2026/02/26 | Prioritario | Sin incidencias |
| **A** | [H323](https://www.daypo.com/h323.html) | 30 | moha | 2026/02/26 | Prioritario | Sin incidencias |
| B | [Test SM fic](https://www.daypo.com/sm-fic.html) | 68 | Brais | 2024/01/16 | Recomendable | 5 de texto · 1 multirrespuesta · 10 dup. internas |
| B | [SM_2021](https://www.daypo.com/sm-2021.html) | 25 | anonimoFIC | 2024/01/12 | Recomendable | 2 de texto |
| B | [SM_2019](https://www.daypo.com/sm-2019.html) | 25 | anonimoFIC | 2024/01/16 | Recomendable | 6 de texto · 1 multirrespuesta |
| B | [SM_2017](https://www.daypo.com/sm-2017.html) | 25 | anonimoFIC | 2024/01/17 | Recomendable | 6 de texto · 1 multirrespuesta |
| C | [SM_2015](https://www.daypo.com/sm-2015.html) | 30 | anonimoFIC | 2024/01/16 | Revisar / Limpiar | 5 de texto · 1 multirrespuesta · 8 dup. internas |

### Calidade na Xestión TIC (CXT) — 3º/4º GEI — Mención TI
**En Daypo:** 5 tests (489 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [CXT Preparacion ITIL v3](https://www.daypo.com/cxt-preparacion-itil-v3.html) | 112 | ESnorlax | 2025/05/22 | Prioritario | 6 dup. internas |
| **A** | [Temporal](https://www.daypo.com/temporal-1.html) | 100 | anonimoFIC | 2023/05/03 | Prioritario | Sin incidencias |
| **A** | [CXT - ITIL](https://www.daypo.com/cxt-itil.html) | 57 | anonimoFIC | 2023/05/03 | Prioritario | Sin incidencias |
| B | [Recopilación preguntas CXT](https://www.daypo.com/recopilacion-preguntas-cxt.html) | 200 | DD | 2025/07/06 | Recomendable | 27 dup. internas |
| B | [CXT - Final](https://www.daypo.com/cxt-final.html) | 20 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | Sin incidencias |

### Administración de Infraestruturas e Sistemas Informáticos (AISI) — 3º/4º GEI — Mención TI
**En Daypo:** 10 tests (482 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| B | [AISI 3](https://www.daypo.com/aisi-3.html) | 61 | Anonimo | 2024/05/20 | Recomendable | 16 multirrespuesta |
| B | [AISI - T2](https://www.daypo.com/aisi-t2.html) | 51 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | 1 explicación · 6 dup. internas |
| B | [TestAisi](https://www.daypo.com/testaisi.html) | 44 | :-) | 2021/06/28 | Recomendable | 7 dup. internas |
| B | [AISI - T1](https://www.daypo.com/aisi-t1.html) | 31 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | 1 explicación · 5 dup. internas |
| B | [AISI 2](https://www.daypo.com/aisi-2.html) | 22 | Anónimo | 2024/05/07 | Recomendable | Sin incidencias |
| B | [AISI - T4](https://www.daypo.com/aisi-t4.html) | 21 | Daniel Barbeyto Torres | 2025/06/30 | Recomendable | 2 explicaciones · 1 imagen |
| C | [AISI](https://www.daypo.com/aisi-1.html) | 104 | Rubén | 2024/05/26 | Revisar / Limpiar | 25 dup. internas |
| C | [AISI](https://www.daypo.com/aisi.html) | 98 | Anonimo | 2024/05/22 | Revisar / Limpiar | 26 dup. internas |
| C | [AISI - T3](https://www.daypo.com/aisi-t3.html) | 40 | Daniel Barbeyto Torres | 2025/06/30 | Revisar / Limpiar | 1 explicación · 14 dup. internas |
| D | [Examen de AISI xuño curso 2023/2024](https://www.daypo.com/examen-aisi-xuno-curso-2023-2024.html) | 10 | Pablo | 2025/05/29 | Descartar | 8 explicaciones |

### Administración de Infraestruturas Informáticas (AII) — 4º GEI — Mención EC (confirmar origen)
**En Daypo:** 8 tests (350 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | ⚠️ [T7-AII-SISTEMAS DE ALMACENAMIENTO EN INFRAESTRUCTURAS TIC](https://www.daypo.com/t7-aii-sistemas-almacenamiento-infraestructuras-tic.html) | 50 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [T6-AII-ARQUITECTURA DE VIRTUALIZACIÓN](https://www.daypo.com/t6-aii-arquitectura-virtualizacion.html) | 50 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [T5-AII-FUNCIONALIDADES AVANZADAS](https://www.daypo.com/t5-aii-funcionalidades-avanzadas.html) | 50 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [T4-AII-INTRODUCCIÓN A LA VIRTUALIZACIÓN](https://www.daypo.com/t4-aii-introduccion-virtualizacion.html) | 50 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [T2-AII-Servicios](https://www.daypo.com/t2-aii-servicios.html) | 50 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| **A** | ⚠️ [T1-AII-RedesCorporativas](https://www.daypo.com/t1-aii-redescorporativas.html) | 50 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| B | ⚠️ [T3.2-AII-VPNs](https://www.daypo.com/t3-2-aii-vpns.html) | 25 | GOAT | 2025/05/29 | Verificar origen | Sin incidencias |
| B | ⚠️ [T3.1-AII-VLANs](https://www.daypo.com/t3-1-aii-vlans.html) | 25 | GOAT | 2025/05/31 | Verificar origen | Sin incidencias |

### Integración de Aplicacións (IA) — 3º/4º GEI — Mención TI / SI
**En Daypo:** 5 tests (313 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Preguntas IA](https://www.daypo.com/preguntas-ia.html) | 84 | Anon | 2024/01/13 | Prioritario | 4 dup. internas |
| **A** | [IA](https://www.daypo.com/614440.html) | 82 | Anon | 2024/01/13 | Prioritario | 7 dup. internas |
| **A** | [IA UDC FIC](https://www.daypo.com/ia-udc-fic.html) | 68 | Brais | 2024/01/07 | Prioritario | Sin incidencias |
| **A** | [IA - Final](https://www.daypo.com/ia-final.html) | 64 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 45 explicaciones |
| C | [Examen IA Enero 2023 FIC](https://www.daypo.com/examen-ia-enero-2023-fic.html) | 15 | PabloLP | 2025/01/09 | Revisar / Limpiar | Sin incidencias |

### Sistemas de Información Empresarial (SIE) — 3º/4º GEI — Mención Sistemas de Información
**En Daypo:** 9 tests (229 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Sistemas de Gestion Empresarial lol](https://www.daypo.com/sistemas-gestion-empresarial-lol.html) | 69 | Alber180 | 2023/02/15 | Prioritario | Sin incidencias |
| B | [Repaso SIE](https://www.daypo.com/repaso-sie.html) | 20 | Anonimo | 2026/01/20 | Recomendable | Sin incidencias |
| B | [Repaso tema 5 sie fic udc 2025](https://www.daypo.com/repaso-tema-5-sie-fic-udc-2025.html) | 20 | anónimo | 2025/05/20 | Recomendable | Sin incidencias |
| B | [Repaso tema 2 sie fic udc 2025](https://www.daypo.com/repaso-tema-2-sie-fic-udc-2025.html) | 20 | anónimo | 2025/05/20 | Recomendable | Sin incidencias |
| B | [Repaso tema 3 sie fic udc 2025](https://www.daypo.com/repaso-tema-3-sie-fic-udc-2025-1.html) | 20 | anónimo | 2025/05/19 | Recomendable | Sin incidencias |
| B | [Repaso tema 3 sie fic udc 2025](https://www.daypo.com/repaso-tema-3-sie-fic-udc-2025.html) | 20 | anónimo | 2025/05/19 | Recomendable | Sin incidencias |
| B | [Repaso tema 4 sie fic 2025](https://www.daypo.com/repaso-tema-4-sie-fic-2025-1.html) | 20 | anónimo | 2025/05/19 | Recomendable | Sin incidencias |
| B | [Repaso tema 4 sie fic 2025](https://www.daypo.com/repaso-tema-4-sie-fic-2025.html) | 20 | anónimo | 2025/05/19 | Recomendable | Sin incidencias |
| B | ⚠️ [SIE](https://www.daypo.com/722261.html) | 20 | patata24 | 2024/06/25 | Verificar origen | Sin incidencias |

### Marcos de Desenvolvemento (MaD) — 3º/4º GEI — Mención Enxeñaría do Software
**En Daypo:** 5 tests (227 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [MAD Fic UDC](https://www.daypo.com/mad-fic-udc.html) | 114 | EU | 2025/01/19 | Prioritario | 9 explicaciones · 6 imágenes |
| B | [Examen de MaD Tema 2 C sharp](https://www.daypo.com/examen-mad-tema-2-c-sharp.html) | 50 | F.V.S | 2025/01/16 | Recomendable | 1 explicación · 6 emparejamiento |
| B | [Examen de MaD Tema 1](https://www.daypo.com/examen-mad-tema-1.html) | 33 | F.V.S | 2025/01/20 | Recomendable | 3 emparejamiento · 3 dup. internas |
| D | [MAD FIC EXAMEN - all stars - mandanga style](https://www.daypo.com/mad-fic-examen-all-stars-mandanga-style.html) | 18 | nobita nobi ft. Amador Rivas | 2025/06/29 | Descartar | 2 explicaciones · 2 emparejamiento · Tono informal/meme |
| D | [MAD fic tema 5, 6 y 7](https://www.daypo.com/mad-fic-tema-5-6-7.html) | 12 | ROJUUU | 2025/06/28 | Descartar | 1 emparejamiento · Tono informal/meme |

### Administración de Redes (AR) — 3º/4º GEI — Mención TI
**En Daypo:** 5 tests (193 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [AR - T1](https://www.daypo.com/ar-t1.html) | 40 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |
| **A** | [AR - T2](https://www.daypo.com/ar-t2.html) | 40 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |
| **A** | [AR - T3](https://www.daypo.com/ar-t3.html) | 40 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |
| **A** | [AR - T4](https://www.daypo.com/ar-t4.html) | 37 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |
| **A** | [AR - T5](https://www.daypo.com/ar-t5.html) | 36 | Daniel  Barbeyto Torres | 2025/06/30 | Prioritario | Sin incidencias |

### Calidade en Sistemas de Información (CSI) — 3º/4º GEI — Mención Sistemas de Información
**En Daypo:** 4 tests (169 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [CSI - Final](https://www.daypo.com/csi-final.html) | 61 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 1 explicación |
| **A** | [CSI - T1](https://www.daypo.com/csi-t1.html) | 47 | Daniel Barbeyto Torres | 2025/06/30 | Prioritario | 1 explicación |
| **A** | [REPASO CSI](https://www.daypo.com/repaso-csi.html) | 42 | Gonzoo | 2025/05/20 | Prioritario | Sin incidencias |
| B | [CALIDAD EN SISTEMAS DE INFORMACIÓN (CSI)](https://www.daypo.com/calidad-sistemas-informacion-csi.html) | 19 | Manuel Noya | 2025/05/13 | Recomendable | 18 explicaciones · 4 de texto |

### Computación Gráfica e Visualización (CGV) — 3º/4º GEI — Mención Computación
**En Daypo:** 2 tests (163 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Computacion Grafica](https://www.daypo.com/computacion-grafica-1.html) | 57 | yo | 2025/07/03 | Prioritario | 29 explicaciones · 3 multirrespuesta |
| B | [TEST CGV](https://www.daypo.com/143485.html) | 106 | :) | 2026/01/17 | Recomendable | Generado por IA · 106 explicaciones |

### Contornos Inmersivos, Interactivos e de Entretemento (CIIE) — 3º/4º GEI — Mención Computación
**En Daypo:** 4 tests (121 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| B | [jujuciiejuju](https://www.daypo.com/jujuciiejuju.html) | 56 | autor | 2024/05/27 | Recomendable | 17 multirrespuesta · 3 dup. internas · Tildes LaTeX rotas (scraper repara) |
| B | [nuevasCiie](https://www.daypo.com/nuevasciie.html) | 28 | sdfsadf | 2024/05/28 | Recomendable | 15 multirrespuesta · Tildes LaTeX rotas (scraper repara) |
| B | [CIIE](https://www.daypo.com/ciie.html) | 28 | Yo | 2026/01/23 | Recomendable | 1 explicación |
| D | [Test preguntas ciie](https://www.daypo.com/preguntas-ciie.html) | 9 | Anonimo | 2024/05/26 | Descartar | 7 multirrespuesta |

### Ferramentas de Desenvolvemento (FD) — 3º/4º GEI — Mención Enxeñaría do Software
**En Daypo:** 6 tests (105 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Repaso examen FD](https://www.daypo.com/repaso-examen-fd.html) | 34 | 1295615656 | 2025/01/23 | Prioritario | 6 emparejamiento · 2 ordenar frase · 4 multirrespuesta |
| C | [FD FIC - Temas 7 y 10 - mandanga style](https://www.daypo.com/fd-fic-temas-7-10-mandanga-style.html) | 22 | nobitaaaaa | 2025/12/30 | Revisar / Limpiar | 12 explicaciones · Tono informal/meme |
| C | [FD FIC - PT1](https://www.daypo.com/fd-fic-pt1.html) | 16 | nobita nobii | 2025/07/01 | Revisar / Limpiar | 1 explicación · 3 emparejamiento · 1 multirrespuesta |
| C | [Enumeraciones de tipos y comandos de FD](https://www.daypo.com/enumeraciones-tipos-comandos-fd.html) | 13 | F.V.S | 2025/01/16 | Revisar / Limpiar | 6 emparejamiento · 1 ordenar frase |
| D | [FIC FD TEMA 5 - Continuous Inspection](https://www.daypo.com/fic-fd-tema-5-continuous-inspection.html) | 10 | noooooooooobi | 2026/01/06 | Descartar | Sin incidencias |
| D | [FD FIC TEMA 2](https://www.daypo.com/fd-fic-tema-2.html) | 10 | nobita nobi | 2026/01/06 | Descartar | Sin incidencias |

### Desenvolvemento de Sistemas Intelixentes (DSI) — 3º/4º GEI — Mención Computación
**En Daypo:** 3 tests (102 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [DSI - UDC](https://www.daypo.com/dsi-udc.html) | 55 | Viva Cristo Rey | 2026/05/13 | Prioritario | 2 explicaciones · 1 emparejamiento · 4 dup. internas |
| B | [DSI Fic 2023](https://www.daypo.com/dsi-fic-2023.html) | 28 | A | 2024/07/05 | Recomendable | 22 multirrespuesta |
| B | [DSI fic](https://www.daypo.com/dsi-fic.html) | 19 | si | 2022/05/26 | Recomendable | 12 multirrespuesta |

### Aseguramento da Calidade (ACL) — 3º/4º GEI — Mención Enxeñaría do Software
**En Daypo:** 2 tests (67 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [FIC - ACL - CMMI](https://www.daypo.com/fic-acl-cmmi.html) | 42 | Capitán Fanegas | 2025/06/16 | Prioritario | 31 explicaciones · V/F |
| B | [ACL hola](https://www.daypo.com/acl-hola.html) | 25 | alber | 2026/05/16 | Recomendable | 25 explicaciones · V/F |

### Administración de Sistemas Operativos (ASO) — 3º/4º GEI — Mención TI
**En Daypo:** 1 test (54 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [Memorias ASO](https://www.daypo.com/memorias-aso.html) | 54 | gonzo | 2025/05/21 | Prioritario | 9 explicaciones |

### Xestión de Procesos de Negocio (XPN) — 3º/4º GEI — Mención Sistemas de Información
**En Daypo:** 2 tests (54 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| B | [Recopilatorio XPN](https://www.daypo.com/recopilatorio-xpn.html) | 29 | Blinqui | 2025/06/14 | Recomendable | 23 explicaciones |
| B | [Examen Q1 XPN 23/24](https://www.daypo.com/examen-q1-xpn-23-24.html) | 25 | Anonymus | 2025/06/09 | Recomendable | 20 explicaciones |

### Enxeñaría de Requisitos (ER) — 3º/4º GEI — Mención Enxeñaría do Software
**En Daypo:** 1 test (41 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [ER hola](https://www.daypo.com/er-hola.html) | 41 | subnautica 2 hola | 2026/05/04 | Prioritario | 1 imagen · 6 multirrespuesta |

### Recuperación de Información (RI) — 3º/4º GEI — Mención Computación / SI
**En Daypo:** 1 test (38 preguntas brutas)

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [RI - UDC](https://www.daypo.com/ri-udc.html) | 38 | A | 2026/05/28 | Prioritario | 6 explicaciones · 3 dup. internas |

## 5. Máster en la FIC — MUNICS (8 tests, 452 preguntas)

Tests creados por los mismos autores FIC (`Rubén` y `Anonimo` de AISI/IA) correspondientes a asignaturas del **Máster Interuniversitario en Ciberseguridade (UDC-FIC / UVigo)** (*Xestión da Seguridade da Información*, *Conceptos e Leis*, *Blockchain*, *Intrusión*, *Linux/Windows*). Se listan aparte por si en el futuro se amplía el catálogo a máster.

| Calidad | Título | Preg. | Autor | Fecha | Acción | Notas de calidad / compatibilidad |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| **A** | [BC](https://www.daypo.com/274306.html) | 114 | Rubén | 2025/01/11 | Prioritario | 4 explicaciones |
| **A** | [bc](https://www.daypo.com/190996.html) | 114 | Anonimo | 2025/01/13 | Prioritario | Sin incidencias |
| **A** | [Xestión de seguridade da información](https://www.daypo.com/xestion-seguridade-da-informacion.html) | 69 | Rubén | 2026/01/02 | Prioritario | 12 explicaciones |
| **A** | [Conceptos y Leyes [T1-T6]](https://www.daypo.com/conceptos-leyes-t1-t6.html) | 63 | Rubén | 2025/10/01 | Prioritario | 32 explicaciones |
| **A** | [gsi](https://www.daypo.com/991267.html) | 31 | - | 2026/01/12 | Prioritario | 1 explicación |
| B | [linux](https://www.daypo.com/linux-19.html) | 21 | anon | 2025/05/16 | Recomendable | 3 explicaciones |
| B | [int](https://www.daypo.com/663707.html) | 20 | anon | 2025/05/09 | Recomendable | Sin incidencias |
| B | [windows](https://www.daypo.com/windows-25.html) | 20 | anon | 2025/05/15 | Recomendable | 5 explicaciones |

## 6. Principales autores FIC en Daypo (referencia para futuras actualizaciones)

| Autor | Perfil Daypo | Tests FIC | Preg. totales | Asignaturas cubiertas |
| :--- | :--- | :---: | :---: | :--- |
| Daniel Barbeyto Torres | [autores.php?t=607009](https://www.daypo.com/autores.php?t=607009) | 36 | 2038 | equispe, DR, SSI, AISI, AR, CSI, SM, IA, equisi, LSI, iesede, CXT, esei, peese |
| Viva Cristo Rey | [autores.php?t=753873](https://www.daypo.com/autores.php?t=753873) | 16 | 2502 | equisi, redes, eseo, iesede, AA, esei, peese, DSI, bede, equispe, LSI |
| anonimoFIC | [autores.php?t=589959](https://www.daypo.com/autores.php?t=589959) | 10 | 550 | equisi, SM, DR, redes, CXT |
| Anonimo | [autores.php?t=633715](https://www.daypo.com/autores.php?t=633715) | 10 | 553 | AISI, MUNICS, IA |
| ? | [autores.php?t=665978](https://www.daypo.com/autores.php?t=665978) | 9 | 186 | bede, LSI, eseo, XPN, esei, redes, peese |
| anónimo | [autores.php?t=699899](https://www.daypo.com/autores.php?t=699899) | 7 | 154 | SIE, FD |
| noooooooooobi | [autores.php?t=721962](https://www.daypo.com/autores.php?t=721962) | 6 | 88 | FD, MAD |
| FIC | [autores.php?t=562925](https://www.daypo.com/autores.php?t=562925) | 6 | 232 | AA, equispe, DSI, CIIE, LSI |
| alber | [autores.php?t=593361](https://www.daypo.com/autores.php?t=593361) | 6 | 323 | esei, equispe, ACL, ER, SIE |
| David Vilariño | [autores.php?t=586600](https://www.daypo.com/autores.php?t=586600) | 6 | 214 | esei, redes, eseo, deese |
| - | [autores.php?t=635485](https://www.daypo.com/autores.php?t=635485) | 5 | 339 | bede, redes, equispe, esei |
| elete:) | [autores.php?t=709654](https://www.daypo.com/autores.php?t=709654) | 5 | 248 | eseo, CGV, redes |
