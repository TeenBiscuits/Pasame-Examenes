---
status: accepted
---

# Búsqueda local del catálogo

El buscador ayuda a encontrar material de estudio y a proponer contenido que todavía falta. La web construye el índice en el navegador a partir del catálogo incluido en la aplicación. Elegimos este enfoque para responder mientras se escribe, con los mismos datos que usa la web y sin peticiones de búsqueda. Durante el diseño se descartaron el endpoint JSON y el descubrimiento mediante OpenSearch. La entrada a la búsqueda es el botón de la web o su atajo de teclado.

## Qué se puede encontrar

- Se indexan los títulos de las asignaturas públicas, los temas y los exámenes o recopilatorios. Las preguntas y soluciones quedan fuera, igual que las asignaturas de prueba, las ocultas y los materiales retirados (`deleteRights`).
- Cada título se puede buscar en galego, español e inglés. Las traducciones viven junto a los metadatos. La tarjeta y el encabezado del grupo muestran el nombre que ya usa el catálogo de la web en todos los idiomas de interfaz. Por ejemplo, buscar «Gestión de Infraestructuras» devuelve **Xestión de Infraestruturas**. Una entrada ocupa una sola tarjeta aunque coincidan varios de sus nombres.
- Las siglas se forman a partir de los títulos en los tres idiomas. La búsqueda admite mayúsculas, tildes y coincidencias parciales. Se puede combinar el nombre o las siglas de una asignatura con parte de un título, como «cálculo enero» o «LSI Trio».
- Los nombres y traducciones de los megatemas ayudan a encontrar los temas que agrupan. «CP concurrencia» devuelve los temas del megatema Concurrencia. Se enlaza a cada tema de práctica.
- «Daypo» combinado con una asignatura encuentra sus materiales procedentes de Daypo, aunque el título no contenga esa palabra. El buscador reconoce el origen a partir del enlace del material.
- El nombre o las siglas de una asignatura combinados con «examen» o «recopilatorio» muestran todos sus exámenes y recopilatorios publicados, incluidos los de Daypo. Esta consulta admite los términos en los tres idiomas y muestra la lista completa.
- El [catálogo local de la FIC](../../src/data/fic-computer-engineering.ts) recoge la oferta del Grado en Ingeniería Informática publicada por la UDC, con el código docente y los títulos en los tres idiomas. Se cruza con el catálogo de la web por código o nombre para evitar duplicados. Los trabajos de fin de grado quedan fuera del índice de búsqueda. Las asignaturas pendientes se muestran con el título galego.

## Orden y presentación

1. Primero aparecen las asignaturas disponibles que coinciden con la consulta.
2. Después aparecen los temas, exámenes y recopilatorios publicados que coinciden, agrupados por asignatura. El encabezado contextual tiene borde de guiones y permite abrir la asignatura con ratón o teclado.
3. Las asignaturas pendientes que coinciden aparecen después del contenido publicado.

Las tarjetas de contenido reutilizan los iconos de las páginas de asignatura. Los exámenes autorizados llevan la etiqueta **Examen**, y los recopilatorios comunitarios, incluidos los de Daypo, llevan **Recopilatorio**, según el [ADR 0001](0001-examenes-y-recopilatorios.md). Daypo tiene su propio icono de lista. Los títulos se mantienen tal como figuran en el catálogo.

## Aportaciones

- **Añadir asignatura** es la última opción cuando hay texto en el campo. Si la consulta no tiene coincidencias, se muestra un mensaje con un fantasma de Reicon, con la altura y alineación de una tarjeta, sin borde y fuera de las opciones seleccionables.
- **Añadir recopilatorio o examen** aparece bajo una asignatura disponible cuando la consulta la identifica y añade texto más allá de su nombre o siglas. Puede aparecer aunque ese material aún no exista. Si una sigla también identifica una asignatura pendiente, la aportación se ofrece para la disponible cuando sea la única disponible empatada. Una consulta como «ISD 202» puede mostrar ambas asignaturas y el recopilatorio existente.
- Una asignatura pendiente lleva el icono `SadSquare`. Al elegirla se abre un modal con el mismo icono y sus siglas galegas en el título, por ejemplo «FD no está disponible». La solicitud lleva el nombre completo y el código docente.

## Interacción

El botón de escritorio muestra «Buscar» y el atajo configurado. El valor inicial es ⌘ K en macOS y Ctrl K en Windows y Linux. El botón móvil muestra la lupa `Search4`, que también aparece en el campo.

El modal queda anclado cerca de la parte superior en escritorio y ocupa el viewport en móvil. El campo mantiene su posición. Los resultados se desplazan debajo. El separador inferior del campo aparece cuando hay opciones. Al escribir, aparece el botón `Backspace` para limpiar. La `XSquare` cierra el modal. Ambos botones muestran una sombra al pasar el cursor. La apertura y el cierre usan los sonidos de Ajustes.

Las flechas recorren las opciones visibles y Enter activa la seleccionada. Si se pulsa Enter sin haber seleccionado una opción, se activa la primera opción disponible que no sea un encabezado contextual. Escape cierra el modal.

## Mantenimiento

La cobertura del README usa la clasificación de la UDC, incluida la categoría «Otras materias». `pnpm readme` regenera la gráfica Markdown y la tabla de asignaturas a partir de los datos locales.
