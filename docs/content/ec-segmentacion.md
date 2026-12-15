# Comprobación de ejercicios de segmentación de EC

Usa **Simula3MS**, el simulador MIPS de la asignatura, para comprobar los diagramas multiciclo de segmentación antes de incorporarlos o corregirlos en la app.

- [Página oficial de descargas](https://simula3ms.des.udc.es/descargas.html)
- [Descarga directa de Simula3MS 4.13 (.jar)](https://simula3ms.des.udc.es/Simula3MSv4_13.jar)
- [Manual de usuario](https://simula3ms.des.udc.es/Manual.pdf)

La versión 4.13 requiere Java 17 según la página oficial. Una vez descargada, ejecútala con `java -jar Simula3MSv4_13.jar`.

1. Introduce el programa del enunciado con sus etiquetas e inicializa los registros y la memoria que utiliza.
2. Selecciona el procesador segmentado y aplica la política de saltos y las latencias de las unidades funcionales que pide el ejercicio.
3. Ejecuta ciclo a ciclo y compara el diagrama multiciclo. Si aparece `burb`, consulta qué etapa sigue ocupando la instrucción y anota `IF*` o `ID*` según corresponda. Si se anula una instrucción tras un salto, anota `nop` en la fila de esa instrucción en el ciclo de anulación.
4. Si el simulador y el solucionario difieren, comprueba primero la configuración y documenta el ciclo y la etapa que explican la diferencia.

En Junio 2025, apartado 5a, la carga bloquea la suma en ID y el almacenamiento en IF en el ciclo 5. El salto se bloquea en ID en el ciclo 10 y el almacenamiento del camino secuencial sigue en IF. En el ciclo 11 se anula ese almacenamiento y se busca la primera instrucción de `Loop`.
