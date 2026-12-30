# Continuidad de las sesiones tras un despliegue

## Con la pestaña abierta

La práctica o simulación de examen puede continuar con las preguntas que ya están cargadas. Si la pestaña pide un módulo de la versión anterior y el servidor ya no lo sirve, esa carga puede fallar. En las rutas de estudio, la aplicación aplaza su recarga automática y muestra un aviso cuando detecta la nueva versión o un fallo de carga que requiere actualizar.

En una práctica, **Actualizar** permite recargar cuando el estudiante decide. En una simulación, el aviso indica que podrá actualizar al salir.

## Al recargar en la misma pestaña

El borrador de sesión recupera las respuestas, las correcciones o autoevaluaciones y la pregunta actual. Si la práctica usa orden aleatorio, se conserva el orden relativo de las preguntas que siguen disponibles. En una simulación se conserva la hora límite original, por lo que el tiempo de recarga cuenta. Si se agota, se activa el flujo de tiempo agotado.

La página carga el catálogo vigente y relaciona el borrador con las preguntas por su identificador.

| Cambio en el catálogo | Qué ocurre al recargar |
|---|---|
| Se añaden o reordenan preguntas | Las preguntas existentes conservan sus respuestas. Las nuevas aparecen sin responder. |
| Se retiran algunas preguntas | Se descartan del borrador sus respuestas y correcciones. Las demás se conservan. Si falta la pregunta actual, se abre la primera disponible. |
| Se edita una pregunta y se conserva su identificador | La respuesta anterior se recupera sobre el contenido editado. La puntuación se calcula con las reglas vigentes. |
| El tema, examen o recopilatorio queda sin preguntas disponibles | La sesión muestra un estado vacío. |
| El tema, examen o recopilatorio deja de estar disponible | La ruta muestra «no encontrado» y se descarta el borrador de esa sesión. |

Cambiar la selección de fuentes de una práctica conserva las respuestas de las preguntas que siguen en el catálogo aunque queden ocultas. La limpieza de borradores conserva el historial de intentos ya entregados.

El borrador vive en el almacenamiento de la pestaña. La recuperación descrita aquí requiere que la versión abierta hubiera guardado la sesión y que el navegador permita acceder a ese almacenamiento.
