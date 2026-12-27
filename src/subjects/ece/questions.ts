import type { Picture } from "vite-imagetools";
import type { Question } from "../../data/types";
import { getImage, type ImageMap } from "../../lib/image";

const imageMap = import.meta.glob<{ default: Picture }>(
	"./assets/2023-01-*.png",
	{
		query: { w: "400;800;1200", format: "avif;webp;png", as: "picture" },
		eager: true,
	},
) as ImageMap;

const systemDescription = `Un sistema cuenta con un procesador con una frecuencia de reloj de 4 GHz. El ancho de palabra es de 64 bits. La memoria principal es de 1 GiB ($2^{30}$ B), divididos en 2 módulos de 512 MiB con entrelazamiento de orden inferior configurados en Dual Channel.

Dispone de memoria caché organizada en dos niveles:

- **L1:** 32 KiB ($2^{15}$ B), líneas de 64 bytes, asociativa por conjuntos de 8 vías, con algoritmo de reemplazo LRU y políticas de ubicar en escritura (*write-allocate*) y post-escritura (*write-back*).
- **L2:** 256 KiB ($2^{18}$ B), líneas de 64 bytes, asociativa por conjuntos de 4 vías, con algoritmo de reemplazo FIFO y políticas de ubicar en escritura (*write-allocate*) y post-escritura (*write-back*).

El espacio virtual está paginado, con un esquema de traducción en 2 niveles. El tamaño de página es de 4 KiB y cada tabla de páginas de primer o segundo nivel ocupa exactamente una página. Cada entrada de una tabla de páginas ocupa exactamente 4 bytes, donde el bit más significativo es el bit de residencia y los bits menos significativos son el número de página física. Los restantes son bits de protección y control. Para acelerar la traducción se utiliza una TLB de 256 entradas.

Como almacenamiento secundario tiene un conjunto de discos SSD de 2 TiB cada uno.

El procesador, la memoria principal y el almacenamiento secundario están conectados a través de un bus multiplexado síncrono de 64 bits a 1 GHz.`;

const recoveryPipeline = [
	"1  addi $t4, $0, 10",
	"2  lw $a1, 0($a0)",
	"3  add $t0, $a1, $t4",
	"4  sw $t0, 0($a0)",
	"5  addi $t4, $t4, -1",
	"6  addi $a0, $a0, 4",
	"7  bne $t4, $0, Loop",
	"8  sw $t0, 0($a0)",
];

const recoveryPipelineContext = `El código se ejecuta en el procesador segmentado de cinco etapas: IF, ID, EX, MEM y WB. Los saltos se deciden en ID con predicción fija de salto no efectivo. La unidad de detección de riesgos está en ID y la de anticipación en EX. La unidad segmentada de suma en punto flotante necesita tres ciclos por operación. MEM y WB solo gestionan una instrucción por ciclo.`;

const recoveryCacheContext = `Un computador tiene 256 KiB de memoria principal y una caché de correspondencia directa de 1024 B con líneas de 4 B. Usa post-escritura (*write-back*) y ubicar en escritura (*write-allocate*). La caché empieza vacía. La matriz A se almacena por filas desde 0x06000 y cada entero ocupa 4 B. Las variables escalares se guardan en registros.

\`\`\`c
int i, j, A[7][1024];
for (i = 1; i <= 2; i++)
    for (j = 1; j <= 2; j++)
        A[j][i] = A[0][1024 - j];
\`\`\``;

const june2024Instructions = [
	"1  addi $s0, $0, 4",
	"2  lwc1 $f1, 0($a1)",
	"3  add.s $f2, $f1, $f2",
	"4  addi $a1, $a1, 4",
	"5  addi $s0, $s0, -1",
	"6  bne $s0, $0, Loop",
	"7  swc1 $f2, 0($a2)",
];

const june2024PipelineContext =
	"El código se ejecuta en un procesador segmentado de cinco etapas: IF, ID, EX, MEM y WB. Los saltos se deciden en ID con predicción fija de salto no efectivo. La detección de riesgos está en ID y la anticipación en EX. La unidad de suma en punto flotante está segmentada en tres ciclos. MEM y WB solo gestionan una instrucción por ciclo.";

const june2024CacheContext = [
	"Un computador tiene 1 MiB de memoria principal y una caché de 512 B asociativa por conjuntos de dos vías, con líneas de 16 bytes y reemplazo LRU. Usa post-escritura (*write-back*) y ubicar en escritura (*write-allocate*). La caché empieza vacía. La matriz A se almacena por filas a partir de 0x0A000. Cada entero ocupa 4 bytes. Las variables escalares se guardan en registros de la CPU.",
	"",
	"```c",
	"int i, j, A[32][64];",
	"for (i = 0; i < 2; i++)",
	"    for (j = 0; j < 2; j++)",
	"        A[j + 1][i * 2] = A[j][0];",
	"```",
].join("\n");

const june2023CacheContext = `Un sistema con 1 MiB de memoria principal incluye una caché L1 de 32 KiB, asociativa por conjuntos de 2 vías, con líneas de 16 B. El sistema de memoria sigue una política de postescritura. Con la caché inicialmente vacía, se ejecuta el siguiente código:

\`\`\`c
int i, A[256], B[128];
for (i = 0; i < 4; i++)
    B[i] = A[i+1] + A[i+128];
\`\`\`

El vector A se almacena desde 0x0A000 y B se almacena inmediatamente después de A. El resto de variables no provoca accesos a la caché. Cada elemento de tipo int ocupa exactamente 4 B.`;

export const questions: Question[] = [
	// ================================================================
	// Examen Julio 2026 (2026-07)
	// ================================================================

	{
		id: "2026-07_q1",
		examId: "2026-07",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question:
			"En una computadora, un programa tarda 100 segundos en ejecutarse. Las operaciones de punto flotante ocupan el 80 % de ese tiempo.",
		textParts: [
			{
				text: "¿Cuánto debemos acelerar las operaciones de punto flotante para reducir el tiempo de ejecución del programa a 70 segundos?",
			},
			{
				text: "El programa forma parte del benchmark SPECfp2000 y su ratio SPEC en nuestra máquina era de 16,12 antes de la mejora. ¿Cuál será el nuevo ratio?",
			},
			{
				text: "Con la nueva unidad de punto flotante, ¿podría otro programa conseguir una aceleración de 2,0 respecto a la máquina original? Justifica la respuesta. Si es posible, indica qué fracción de su tiempo debe pasar en la unidad de punto flotante.",
			},
		],
		correctAnswer: [
			"Los 20 s del resto del programa permanecen iguales. La unidad de punto flotante debe pasar de 80 s a 50 s. Su factor de aceleración debe ser **$80/50 = 1.6$**, es decir, debe ejecutar esas operaciones un 60 % más rápido.",
			"El tiempo de referencia de SPEC permanece fijo. Al reducir el tiempo de 100 s a 70 s, el nuevo ratio es $16.12 × 100/70 = 806/35$, aproximadamente **23,03**.",
			"No. Si el programa empleara todo su tiempo en punto flotante, obtendría como máximo **1,6**. Para duplicar el rendimiento se necesitaría una fracción original $f$ que cumpliese $1/2 = 1-f+f/1.6$, lo que da $f=4/3$, superior al 100 %.",
		],
	},
	{
		id: "2026-07_q2",
		examId: "2026-07",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question:
			"Un computador usa memoria virtual paginada en dos niveles con direcciones virtuales de 44 bits, páginas de 64 KiB y 1 GiB de memoria principal. Cada tabla ocupa exactamente una página física. Cada entrada comienza con un bit de residencia y termina con el número de página física. El sistema utiliza una TLB de cuatro entradas y una caché VIPT, con índices virtuales y etiquetas físicas. La dirección virtual `0x14A023120AC` se traduce en la dirección física `0x3A3120AC`. Justifica las respuestas.",
		textParts: [
			{
				points: 0.3,
				text: "Determina cómo se dividen las direcciones virtual y física del enunciado y qué valor tiene cada campo.",
			},
			{
				points: 0.3,
				text: "La entrada de la tabla de primer nivel contiene `0x92A010A3`. Calcula la dirección de memoria de la entrada de la tabla de segundo nivel que se consulta.",
			},
			{
				points: 0.3,
				text: "Indica el contenido en hexadecimal de la entrada de segundo nivel si todos los bits que no se mencionan en el enunciado valen cero.",
			},
			{
				points: 0.3,
				text: "La TLB estaba vacía. ¿Qué información se guardará en ella y cuál es su utilidad en función de la localidad?",
			},
			{
				points: 0.4,
				text: "Si se utilizase traducción directa en un nivel, ¿cuánto ocuparía la tabla de páginas? Razona cómo se compara con el esquema jerárquico.",
			},
			{
				points: 0.4,
				text: "La caché VIPT es de correspondencia directa con líneas de 64 B. Calcula qué tamaño debe tener.",
			},
		],
		correctAnswer: [
			`El desplazamiento tiene 16 bits. Quedan 28 bits de página virtual, repartidos en **14 bits por nivel** porque ambas tablas tienen el mismo tamaño y formato de entrada. Cada tabla tiene $2^{14}$ entradas y ocupa $2^{16}$ B, así que cada entrada ocupa 4 B. La dirección física tiene 30 bits: **14 bits de página física y 16 de desplazamiento**.

| Dirección | Página de primer nivel | Página de segundo nivel | Página física | Desplazamiento |
| --- | --- | --- | --- | --- |
| Virtual | 0x0528 | 0x0231 | — | 0x20AC |
| Física | — | — | 0x3A31 | 0x20AC |`,
			"El bit de residencia de `0x92A010A3` está a 1. Sus 14 bits inferiores dan la página física `0x10A3`, de modo que la tabla de segundo nivel empieza en `0x10A30000`. El índice `0x0231` se multiplica por 4 B por entrada, lo que da `0x08C4`. La dirección es **`0x10A308C4`**.",
			"El bit de residencia es el bit 31 y se activa. El número de página física ocupa los 14 bits inferiores y vale `0x3A31`. Con los demás bits a cero, la entrada vale **`0x80003A31`**.",
			"La TLB guarda la traducción de la página virtual **`0x14A0231`** a la página física **`0x3A31`**, junto a los metadatos de validez y control que correspondan. No guarda el desplazamiento. La localidad temporal y los accesos cercanos dentro de la misma página hacen probable reutilizar la traducción y evitar consultar las dos tablas.",
			"Una tabla directa con entradas de 4 B ocupa $2^{28} × 4$ B = **1 GiB**, toda la memoria principal. Aunque reduce a una la cantidad de tablas consultadas en un fallo de TLB, resulta inviable aquí porque no deja espacio para datos. La jerarquía permite crear tablas de segundo nivel solo para las regiones usadas.",
			"Una línea de 64 B usa 6 bits de desplazamiento. El índice debe quedar dentro de los 16 bits del desplazamiento de página, así que admite como máximo 10 bits. El límite es $2^{10} × 64$ B = **64 KiB**. Una caché directa más pequeña también cumple la condición VIPT.",
		],
	},
	{
		id: "2026-07_q3",
		examId: "2026-07",
		topic: "buses",
		type: "multiple-text",
		points: 0.75,
		question:
			"Una DMA lee una página de 2 KiB del disco en una única transferencia. El bus síncrono es de 128 bits a 100 MHz. Enviar una dirección o un bloque de 128 bits ocupa un ciclo. El sistema admite transacciones de bloques del ancho del bus. Leer el primer bloque tarda 280 ns y cada uno de los demás tarda 100 ns. Las transferencias por el bus y los accesos a disco se pueden solapar.",
		textParts: [
			{
				points: 0.1,
				text: "¿Cuántas transacciones son necesarias para transferir una página?",
			},
			{
				points: 0.35,
				text: "¿Cuántos ciclos requiere la transferencia de una página?",
			},
			{ points: 0.15, text: "¿Cuál es la latencia exacta en µs?" },
			{ points: 0.15, text: "¿Cuál es el ancho de banda en GB/s?" },
		],
		correctAnswer: [
			"Cada bloque transfiere $128/8=16$ B. Una página contiene $2048/16 =$ **128 bloques**, es decir, 128 transacciones de datos del ancho del bus dentro de una operación DMA.",
			"Cada ciclo dura 10 ns. Si la única operación DMA envía una dirección inicial y el disco suministra después los bloques en orden, se necesita 1 ciclo de dirección, 28 de primera lectura, $127 × 10$ para las lecturas restantes y 1 para enviar el último bloque. El envío de los otros bloques se solapa con las lecturas. El total es **1300 ciclos**. Si se exige una dirección nueva antes de cada lectura y esos 127 ciclos adicionales quedan en el camino crítico, el total sería **1427 ciclos**. El enunciado no especifica ese detalle del protocolo.",
			"Con una dirección por petición DMA, $1300 × 10$ ns = **13 µs** exactos. Con las 127 fases adicionales de dirección del modelo alternativo, **14,27 µs**.",
			"Con una dirección inicial, $2048/(13 × 1000)$ = **$256/1625$ GB/s**, aproximadamente **0,15754 GB/s**. Con 14,27 µs, $2048/14270$ ≈ **0,14352 GB/s**.",
		],
	},
	{
		id: "2026-07_q4",
		examId: "2026-07",
		topic: "raid",
		type: "multiple-text",
		points: 0.5,
		question: `Una empresa quiere un RAID redundante con 10 TiB netos, equivalentes a cinco discos de 2 TiB para datos, que admita accesos concurrentes y cueste como máximo 1400 €. Las características técnicas de los discos son similares. Las ofertas indican las siguientes capacidades y precios:

| Proveedor | Serie | Capacidad | Precio |
| --- | --- | ---: | ---: |
| MoonDisk | 3NV-0001 | 2 TB | 210 € |
| MoonDisk | 4NW-0001 | 2 TB | 220 € |
| MoonDisk | 5NHS-0001 | 2 TB | 260 € |
| QueenSpec | WW-0001-YN1 | 2 TB | 210 € |
| QueenSpec | ZZ-0001-HSP1 | 2 TB | 280 € |
| Social | ED-A-0001-W | 2 TB | 220 € |
| Maxiva | HDTB510-3AB | 2 TiB | 260 € |
| Maxiva | HDTB610-1MB | 2 TiB | 280 € |`,
		textParts: [
			{
				points: 0.1,
				text: "¿Qué tipos de RAID permiten acceso concurrente con información redundante?",
			},
			{
				points: 0.2,
				text: "Considerando el presupuesto y buscando el mejor rendimiento posible, ¿qué tipo de RAID implementarías? ¿Por qué?",
			},
			{
				points: 0.2,
				text: "¿Qué combinación de discos utilizarías y cuánto costaría? Razona la elección.",
			},
		],
		correctAnswer: [
			"Entre los niveles con paridad, **RAID 4, 5 y 6** permiten servir peticiones independientes a bloques en discos distintos. RAID 4 tiene un disco de paridad dedicado que puede limitar las escrituras. Un **RAID 10** también admite accesos concurrentes a sus pares de discos. RAID 1 puede servir lecturas independientes desde distintas réplicas.",
			"Con las unidades literales, **ningún RAID cumple el presupuesto y los 10 TiB netos**. RAID 5 es el candidato si se aumenta el presupuesto: emplea un disco equivalente de paridad y evita el disco de paridad dedicado de RAID 4. RAID 6 necesita siete discos y RAID 10 necesita diez para esa capacidad con discos de 2 TiB. La ventaja de rendimiento de RAID 5 frente a RAID 4 es especialmente relevante para escrituras concurrentes.",
			"Con 10 TiB estrictos, hacen falta seis discos de 2 TiB para RAID 5. Los más baratos que cumplen esa capacidad son los Maxiva HDTB510-3AB. Incluso si se admiten seis unidades de la misma serie, cuestan **1560 €**. Si el requisito se interpreta como **10 TB**, una combinación RAID 5 que diversifica series y proveedores usa MoonDisk 3NV-0001, 4NW-0001 y 5NHS-0001, QueenSpec WW-0001-YN1, Social ED-A-0001-W y Maxiva HDTB510-3AB. Cuesta **1380 €** y la capacidad neta queda limitada por los discos de 2 TB: **10 TB ≈ 9,095 TiB**.",
		],
	},

	// ================================================================
	// Examen Enero 2026 (2026-01)
	// ================================================================

	// --- Ejercicio 1: Rendimiento ---
	{
		id: "2026-01_q1",
		examId: "2026-01",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question: `El Intel Xeon 6980P es un procesador de última generación orientado para su uso en *data centers* y aplicaciones de inteligencia artificial. Cada núcleo de este procesador cuenta con **dos unidades** en punto flotante de 512 bits, que ejecutan instrucciones de punto flotante. Cada una de estas instrucciones efectúa 16 flops de doble precisión en un ciclo, o bien 32 flops de simple precisión en un ciclo. El procesador incluye 128 núcleos, y funciona a una frecuencia base de 2 GHz.

Contesta, **de forma razonada**, a las siguientes preguntas:`,
		textParts: [
			{
				text: "¿Cuál es el rendimiento máximo en GFLOPS alcanzable por cada núcleo trabajando con doble precisión? ¿Y por el procesador completo?",
			},
			{
				text: "Se utiliza uno de los núcleos del procesador para ejecutar un benchmark SPEC sobre números en punto flotante de doble precisión. El 40% del tiempo de ejecución se emplea en la ejecución de flops. Se obtiene un rendimiento de 32 GFLOPS. El programador decide sacrificar precisión a cambio de rendimiento, ejecutando una versión del código idéntico al original, pero que emplea las instrucciones de simple precisión de las unidades en punto flotante. ¿Qué rendimiento espera obtener de esta nueva versión?",
			},
			{
				text: "Por cada instrucción en punto flotante en doble precisión del programa, se ejecutan otras 2 operaciones de otros tipos para dar soporte al cómputo (incluyendo cargas, saltos, aritmética entera, etc.). ¿Cuál es el rendimiento en IPC (instrucciones por ciclo) del programa original en doble precisión? Observa que IPC es la inversa del CPI, y recuerda que cada instrucción en punto flotante efectúa 16 flops y esta versión del programa obtiene un rendimiento de 32 GFLOPS.",
			},
		],
		correctAnswer: [
			`$$GFLOPS_{core} = 2 \\text{ fp\\_units} \\times 16 \\text{ flops/ciclo/fp\\_unit} \\times 2 \\text{ GHz} = 64 \\text{ GFLOPS}$$
$$GFLOPS_{proc} = 128 \\text{ cores} \\times GFLOPS_{core} = 8192 \\text{ GFLOPS}$$`,
			`$$f_m = 40\\% = 0.4 = 2/5 \\quad Am = \\frac{32 \\text{ flops/ciclo}}{16 \\text{ flops/ciclo}} = 2$$
$$s = \\frac{1}{3/5 + \\left(\\frac{2}{5}\\right)/2} = \\frac{1}{3/5 + 1/5} = \\frac{1}{4/5} = \\frac{5}{4}$$
$$GFLOPS_{sp} = 32 \\times \\frac{5}{4} = 40 \\text{ GFLOPS}$$`,
			`$$\\frac{32\\ GFLOPS}{16\\ flops/inst} = 2\\ Ginst_{FP}/s$$
$$2\\ Ginst_{FP}/s \\times 3 = 6\\ Ginst/s\\ (\\text{instrucciones totales})$$
$$\\frac{6\\ Ginst/s}{2\\ GHz} = 3\\ inst/ciclo$$`,
		],
	},

	// --- Ejercicio 2: Memoria virtual ---
	{
		id: "2026-01_q2",
		examId: "2026-01",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question: `Considera un computador con 16 MiB ($2^{24}$) de memoria física. Dispone de un sistema de memoria virtual paginado con direcciones de 26 bits que sigue un esquema de traducción en 2 niveles. El tamaño de página es de 256B y la tabla de páginas de primer nivel ocupa exactamente una página física. Cada entrada de la tabla de páginas ocupa 32 bits, comienza con un bit de residencia y termina con el número de página física; el resto son bits de control.

Para un proceso, la dirección virtual 0x13020A8 se traduce en la dirección física 0x8420A8. La tabla de páginas de nivel 1 está ubicada en la página física 0x14A7, y el RBTP$_2$ es 0xBD8000.

Contesta las siguientes cuestiones. Se debe mostrar el procedimiento.`,
		textParts: [
			{
				label: "a)",
				points: 0.2,
				text: "Indica cómo se divide y qué valor tiene cada campo de la dirección virtual y física.",
			},
			{
				label: "b)",
				points: 0.3,
				text: "Si todos los bits de control tienen valor 0, determina qué valor tienen las entradas de las tablas de páginas que permiten realizar dicha traducción.",
			},
			{
				label: "c)",
				points: 0.2,
				text: "Calcula la dirección física de la entrada correspondiente en la tabla de páginas de nivel 2.",
			},
			{
				label: "d)",
				points: 0.3,
				text: "Calcula cuánto ocupan las tablas de páginas necesarias para realizar únicamente esta traducción. Puedes expresar el resultado como operaciones con potencias de 2.",
			},
			{
				label: "e)",
				points: 0.4,
				text: "Si el sistema dispone de una caché L1 de datos, asociativa por conjuntos de 16 vías con líneas de 32 Bytes, ¿qué tamaño debe tener para que sea una caché con índices virtuales y etiquetas físicas?",
			},
			{
				label: "f)",
				points: 0.3,
				text: "Indica una ventaja y un inconveniente de incrementar el tamaño de página del sistema en función de los conceptos de **fragmentación** y **localidad**.",
			},
			{
				label: "g)",
				points: 0.3,
				text: "Describe brevemente qué ocurre cuando, durante una traducción, el bit de residencia en la tabla de páginas de nivel 2 está inactivo, desde que comienza hasta que finaliza la traducción.",
			},
		],
		correctAnswer: [
			`La $TP_1$ ocupa exactamente una página física: $2^8$ bytes. Cada entrada ocupa 4 bytes, por lo que tiene $2^8 / 4 = 2^6$ entradas.

Dirección virtual (26 bits):

| Campo | numPV$_1$ | numPV$_2$ | $\\Delta_p$ |
| --- | --- | --- | --- |
| Longitud | 6 bits | 12 bits | 8 bits |

Dirección física (24 bits):

| Campo | numPF | $\\Delta_p$ |
| --- | --- | --- |
| Longitud | 16 bits | 8 bits |

Valores para la traducción $0x13020A8 \\rightarrow 0x8420A8$:

| Campo | numPV$_1$ | numPV$_2$ | $\\Delta_p$ | numPF |
| --- | --- | --- | --- | --- |
| Valor | 0x13 | 0x020 | 0xA8 | 0x8420 |`,
			`El RBTP de la tabla de nivel 2 es 0xBD8000. El bit de residencia debe estar a 1 (bit más significativo de la entrada de 32 bits):

$$\\text{Entrada } TP_1 = 1 \\oplus 000\\dots0 \\oplus RBTP_2 = 0x80BD8000$$

$$\\text{Entrada } TP_2 = 1 \\oplus 000\\dots0 \\oplus numPF = 0x80008420$$`,
			`$$\\text{Dir} = RBTP_2 + numPV_2 \\times 4 \\text{ bytes/entrada}$$

$$0xBD8000 + 0x20 \\times 4 = 0xBD8080$$`,
			`$$TP_1: 2^6 \\text{ entradas} \\times 4 \\text{ B/entrada} = 2^8 \\text{ bytes}$$

$$TP_2: 2^{12} \\text{ entradas} \\times 4 \\text{ B/entrada} = 2^{14} \\text{ bytes}$$

$$\\text{Total}: (2^8 + 2^{14}) \\text{ bytes}$$`,
			`Al descomponer la dirección física para la caché, índice y desplazamiento deben ocupar como mucho los 8 bits de $\\Delta_p$. Con líneas de 32 Bytes y 16 vías ($2^4$):
$$2^x / 2^4 \\leq 2^8 \\rightarrow x - 4 \\leq 8 \\rightarrow x \\leq 12$$
Debe tener como máximo una capacidad de $2^{12}$ B = **4 KiB**.
Alternativamente: si el desplazamiento ocupa 5 bits, quedan 3 bits libres para el índice, por lo que la caché puede tener como máximo $2^3$ conjuntos de 16 vías:
$$2^3 \\text{ conjuntos} \\times 2^4 \\text{ líneas/conjunto} \\times 2^5 \\text{ bytes/línea} = 2^{12} \\text{ bytes}$$`,
			`- **Ventaja**: se mejora la localidad espacial, porque dentro de una página se almacenan más datos contiguos.
- **Inconveniente**: se incrementa la fragmentación interna porque aumenta la probabilidad de que parte de las páginas queden sin utilizar.`,
			`Al consultar la $TP_2$ se detecta que la página física buscada no está en memoria principal y se produce un **fallo de página**. El sistema operativo debe transferir los datos **desde el almacenamiento secundario** a una página física (*swap*). Se actualiza la tabla de páginas con la página física seleccionada y se reanuda la traducción.`,
		],
	},

	// --- Ejercicio 3: Buses y E/S ---
	{
		id: "2026-01_q3",
		examId: "2026-01",
		topic: "buses",
		type: "multiple-text",
		points: 0.75,
		question: `Tenemos una DMA que gestiona la transferencia de páginas entre el disco duro y la memoria de un computador. Las características del sistema son las siguientes:

- Las direcciones de memoria y las palabras son de 64 bits.
- El sistema de memoria y de bus soportan transacciones de bloques de hasta 32 palabras.
- Tiene un bus síncrono de 64 bits a 500 MHz, en el que tanto una transferencia de 64 bits como el envío de una dirección de memoria requieren 1 ciclo de reloj.
- En una transacción el tiempo de acceso a memoria para las 8 primeras palabras es de 62 ns, mientras que para cada grupo adicional de 8 palabras es de 40 ns.
- Las transferencias por el bus y los accesos a memoria pueden solaparse.
- La DMA funciona por ráfagas, tomando el control del bus en cada transacción y dejando 40 ciclos libres entre transacciones.
- El sistema de memoria virtual utiliza páginas de 4 KiB.

Contesta las siguientes cuestiones:`,
		textParts: [
			{
				text: "Número de ciclos necesarios para cada transacción.",
			},
			{
				text: "Número de transacciones para transferir una página completa desde el disco duro a la memoria.",
			},
			{
				text: "¿Cuál es la latencia para la transferencia de una página? Indica el valor exacto en ns.",
			},
			{
				text: "¿Cuál es el ancho de banda del sistema en la transmisión de una página? Calcula un valor aproximado en MB/s.",
			},
		],
		correctAnswer: [
			`$$T_{\\text{ciclo}} = \\frac{1}{f} = \\frac{1}{500 \\text{ MHz}} = 0.2 \\times 10^{-8} \\text{ s} = 2 \\text{ ns}$$

Para transferir las 32 palabras de una transacción:

- 1 ciclo para enviar la dirección.
- $62 \\text{ ns} / (2 \\text{ ns/ciclo}) = 31$ ciclos de acceso a memoria para las 8 primeras palabras.
- 8 ciclos para enviar los datos del grupo de 8 palabras (el bus es de 64 bits, 1 palabra por ciclo), que se solapan con el acceso a memoria del siguiente grupo: $40 \\text{ ns} / (2 \\text{ ns/ciclo}) = 20$ ciclos.

Cada grupo tiene 8 palabras, por lo que hay que repetir 4 veces para transferir las 32 palabras de la transacción:

$$1 + 31 + 3 \\times 20 + 8 = 100 \\text{ ciclos/transacción}$$`,
			`El sistema soporta bloques de 32 palabras. Por tanto, para transferir 4 KiB:

$$2^{12} \\text{ B} / (32 \\times 8 \\text{ B/transacción}) = 16 \\text{ transacciones}$$`,
			`Hay que esperar 40 ciclos entre cada transacción, y para 16 transacciones esto se repite 15 veces:

$$(16 \\text{ transacciones} \\times 100 \\text{ ciclos/tr} + 15 \\times 40) \\times 2 \\text{ ns/ciclo} = \\boxed{4400 \\text{ ns} = 4.4\\ \\mu\\text{s}}$$`,
			`$$\\text{El ancho de banda será: } 4 \\text{ KiB} / (4.4 \\times 10^{-6} \\text{ s}) \\simeq 0.9 \\times 10^{9} \\text{ B/s} = \\boxed{900 \\text{ MB/s}}$$`,
		],
	},

	// --- Ejercicio 4: RAID y almacenamiento ---
	{
		id: "2026-01_q4a",
		examId: "2026-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question: `¿Cuál es la tecnología base de un disco duro (HDD)?`,
		options: [
			"A. Superficie magnetizable.",
			"B. Memoria flash.",
			"C. Memoria óptica.",
		],
		correctAnswer: "a",
		explanation:
			"Los discos duros (HDD) graban los datos en una superficie magnetizable sobre platos giratorios.",
	},
	{
		id: "2026-01_q4b",
		examId: "2026-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question:
			"¿Cuál es una ventaja principal de los discos SSD frente a los HDD?",
		options: [
			"A. Mayor capacidad.",
			"B. Menor coste por GB.",
			"C. Mayor velocidad y ausencia de partes mecánicas.",
		],
		correctAnswer: "c",
		explanation:
			"Los SSD no tienen partes mecánicas, lo que les da mayor velocidad de acceso y mayor fiabilidad.",
	},
	{
		id: "2026-01_q4c",
		examId: "2026-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question: "¿Qué significa RAID?",
		options: [
			"A. Redundant Array of Independent Disks.",
			"B. Random Access of Integrated Devices.",
			"C. Reliable Architecture for Input Data.",
		],
		correctAnswer: "a",
		explanation:
			"RAID significa Redundant Array of Independent Disks: un conjunto redundante de discos independientes.",
	},
	{
		id: "2026-01_q4d",
		examId: "2026-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question: "¿Cómo se logra la redundancia en RAID 1?",
		options: [
			"A. Con códigos Hamming.",
			"B. Con paridad distribuida.",
			"C. Con duplicación completa de los datos en discos espejo.",
		],
		correctAnswer: "c",
		explanation:
			"RAID 1 (espejo) duplica completamente los datos en dos o más discos.",
	},
	{
		id: "2026-01_q4e",
		examId: "2026-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question: "¿Qué nivel RAID permite recuperarse de dos fallos simultáneos?",
		options: ["A. RAID 3.", "B. RAID 6.", "C. RAID 5."],
		correctAnswer: "b",
		explanation:
			"RAID 6 usa doble paridad distribuida y soporta dos fallos simultáneos de discos.",
	},

	// ================================================================
	// Examen Junio 2025 (2025-07)
	// ================================================================

	{
		id: "2025-07_q1",
		examId: "2025-07",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question:
			"Un programa ejecuta $10^9$ instrucciones. El 60 % son operaciones en punto flotante que tardan 10 ciclos cada una. Las restantes tardan 5 ciclos. S1 y S2 implementan el mismo repertorio. S1 es multiciclo y funciona a 2 GHz. S2 es segmentado, funciona a 500 MHz y tarda 3 s en ejecutar el programa.",
		textParts: [
			{ text: "Calcula el CPI de S1 y S2 para este programa." },
			{ text: "Calcula el rendimiento de S1 según la métrica FLOPS." },
			{
				text: "Usa la ley de Amdahl para determinar en qué proporción habría que mejorar la unidad de punto flotante de S1 para igualar el tiempo de S2.",
			},
		],
		correctAnswer: [
			"S1 tiene un CPI medio de $0.6 × 10 + 0.4 × 5 = 8$. S2 ejecuta $3 × 500 × 10^6$ ciclos para $10^9$ instrucciones, por lo que su CPI es **1,5**.",
			"S1 tarda $8 × 10^9 / (2 × 10^9) = 4$ s. Contando un FLOP por instrucción de punto flotante, su rendimiento es $0.6 × 10^9 / 4 = 150$ MFLOPS.",
			"S1 dedica 6 de cada 8 ciclos a punto flotante. Hay que pasar de 4 s a 3 s. De $3/4 = 1/4 + (3/4)/x$ se obtiene **$x = 1.5$**, una mejora del 50 % en la unidad.",
		],
	},
	{
		id: "2025-07_q2",
		examId: "2025-07",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question:
			"Un computador utiliza memoria virtual paginada en dos niveles. Tiene 32 KiB de memoria principal, 1 MiB de memoria virtual y 128 páginas físicas. Cada tabla ocupa exactamente una página física. Cada entrada comienza con un bit de residencia, seguido de un bit de modificación, 23 bits de protección y control y el número de página física.",
		textParts: [
			{
				text: "Indica los campos y sus valores en hexadecimal para la dirección virtual `0x5D392` y la dirección física `0x72B4`.",
			},
			{
				text: "Calcula cuánto ocuparían todas las tablas de nivel 2 de un proceso.",
			},
			{
				text: `Traduce las direcciones virtuales de la tabla. Si alguna no se puede traducir, justifica el motivo. Los valores están en hexadecimal.

| DV | Entrada TP1 | Entrada TP2 |
| --- | --- | --- |
| 905D7 | 8341 1C00 | 6529 AC32 |
| 72A42 | 9B21 6B30 | C2A8 04A5 |
| C3B12 | D281 6A03 | 8A21 BC52 |`,
			},
			{
				text: "Determina la dirección de la entrada de TP2 para la primera dirección del apartado anterior, `0x905D7`.",
			},
			{
				text: "Con 256 KiB de memoria virtual y un proceso que utiliza todo el espacio virtual, la dirección se divide en 10 bits de página virtual y 8 de desplazamiento. Determina la partición más eficiente de los 10 bits de página virtual entre ambos niveles.",
			},
		],
		correctAnswer: [
			"Las páginas tienen 256 B. Cada entrada ocupa 32 bits ($1+1+23+7$), así que cada tabla tiene 64 entradas. La dirección virtual se divide en **6/6/8 bits** (PV1/PV2/desplazamiento): `0x17 / 0x13 / 0x92`. La física se divide en **7/8 bits** (PF/desplazamiento): `0x72 / 0xB4`.",
			"Hay hasta 64 tablas de nivel 2, una por cada entrada de TP1. Ocupan $64 × 256$ B, es decir, **16 KiB**.",
			"La primera dirección no se puede traducir porque la entrada de TP2 tiene el bit de residencia a 0. En las otras dos se toman los 7 bits bajos de TP2 y se añade el desplazamiento de la dirección virtual. Los resultados son **`0x2542`** y **`0x5212`**, respectivamente.",
			"TP1 sitúa TP2 en la página física 0. El índice de TP2 es 5 y cada entrada ocupa 4 B: $0 + 5 × 4$ = **`0x0014`**.",
			"La partición es **4 bits para PV1 y 6 para PV2**. Así se llenan las 64 entradas de cada TP2 y se requieren solo 16 tablas de segundo nivel.",
		],
	},
	{
		id: "2025-07_q3",
		examId: "2025-07",
		topic: "raid",
		type: "text",
		points: 0.5,
		question:
			"Queremos montar un RAID con capacidad neta de 10 TiB usando discos de 2 TiB. Razona qué capacidad total tendría con RAID 5 y con RAID 6. Indica dos características comunes y una diferencia entre ambas configuraciones.",
		correctAnswer:
			"Se necesitan cinco discos equivalentes para datos. RAID 5 añade un disco equivalente de redundancia y suma **12 TiB**. RAID 6 añade dos y suma **14 TiB**. Ambos dividen los datos en tiras y distribuyen la redundancia entre los discos. RAID 5 tolera la pérdida de un disco y RAID 6 la pérdida simultánea de dos.",
	},
	{
		id: "2025-07_q4",
		examId: "2025-07",
		topic: "buses",
		type: "text",
		points: 0.75,
		question: `Un bus síncrono de 128 bits a 1 GHz conecta la memoria principal con el almacenamiento secundario. Las páginas son de 1 KiB. La DMA lee una página en una sola transacción, en bloques del ancho del bus. Lee el primer bloque en 300 ns y cada uno de los demás en 10 ns.

Enviar la dirección al controlador y transferir un bloque requieren un ciclo cada uno. La transferencia de un bloque puede solaparse con la lectura del siguiente. Al terminar, la CPU atiende la interrupción de la DMA con una rutina de 17 instrucciones de 4 ciclos cada una. La CPU funciona a 1 GHz.

Calcula la latencia y el ancho de banda de la lectura de una página.`,
		correctAnswer:
			"Cada ciclo dura 1 ns y cada bloque ocupa 16 B. Se leen 64 bloques. El coste es $1+300+63 × 10+1+17 × 4 = 1000$ ns, incluyendo la dirección, la última transferencia y la rutina. El ancho de banda es $1024$ B por microsegundo, **1,024 GB/s** (aproximadamente 1 GB/s).",
	},
	{
		id: "2025-07_q5a",
		examId: "2025-07",
		topic: "segmentacion",
		type: "trace",
		points: 0.5,
		question: `${recoveryPipelineContext}

Completa el diagrama multiciclo de la primera iteración. Deja vacías las celdas que no se usan, marca con \`IF*\` o \`ID*\` las etapas repetidas por un bloqueo y con \`nop\` la instrucción anulada. En la segunda tabla, indica los números de instrucción de cada anticipación por orden de consumo de los datos.`,
		traceTables: [
			{
				rowHeader: "Instrucción / ciclo",
				columns: Array.from({ length: 15 }, (_, index) => ({
					label: String(index + 1),
					options: ["IF", "ID", "EX", "MEM", "WB", "IF*", "ID*", "nop"],
				})),
				rows: [
					{
						label: recoveryPipeline[0],
						answers: ["IF", "ID", "EX", "MEM", "WB"],
					},
					{ label: "Loop:" },
					{
						label: recoveryPipeline[1],
						answers: ["", "IF", "ID", "EX", "MEM", "WB"],
					},
					{
						label: recoveryPipeline[2],
						answers: ["", "", "IF", "ID", "ID*", "EX", "MEM", "WB"],
					},
					{
						label: recoveryPipeline[3],
						answers: ["", "", "", "IF", "IF*", "ID", "EX", "MEM", "WB"],
					},
					{
						label: recoveryPipeline[4],
						answers: ["", "", "", "", "", "IF", "ID", "EX", "MEM", "WB"],
					},
					{
						label: recoveryPipeline[5],
						answers: ["", "", "", "", "", "", "IF", "ID", "EX", "MEM", "WB"],
					},
					{
						label: recoveryPipeline[6],
						answers: [
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"IF",
							"ID",
							"ID*",
							"EX",
							"MEM",
							"WB",
						],
					},
					{
						label: recoveryPipeline[7],
						answers: ["", "", "", "", "", "", "", "", "IF", "IF*", "nop"],
					},
				],
				weight: 4,
			},
			{
				rowHeader: "Anticipación",
				columns: [
					{ label: "Instrucción origen" },
					{ label: "Instrucción destino" },
					{ label: "Registro (con $)" },
				],
				rows: [
					{ label: "1", answers: ["2", "3", "$a1"] },
					{ label: "2", answers: ["3", "4", "$t0"] },
					{ label: "3", answers: ["5", "7", "$t4"] },
				],
			},
		],
		correctAnswer:
			"El resultado de la carga (2) llega al final de MEM en el ciclo 5 y se anticipa a EX de la suma (3) en el ciclo 6. Durante el ciclo 5, la suma está bloqueada en ID y el almacenamiento (4) espera en IF. El almacenamiento pasa a ID en el ciclo 6 y recibe `$t0` por anticipación. El salto (7) necesita el nuevo `$t4` de la instrucción 5 y se resuelve en ID en el ciclo 10. Como el salto se toma, se anula la instrucción 8 que se había buscado por predicción.",
	},
	{
		id: "2025-07_q5bf",
		examId: "2025-07",
		topic: "segmentacion",
		type: "multiple-text",
		points: 1.5,
		question:
			recoveryPipelineContext +
			"\n\n```asm\n" +
			recoveryPipeline[0] +
			"\nLoop:\n" +
			recoveryPipeline.slice(1).join("\n") +
			"\n```",
		textParts: [
			{
				label: "b)",
				points: 0.25,
				text: "Indica dos dependencias verdaderas y una antidependencia en el cuerpo del bucle.",
			},
			{
				label: "c)",
				points: 0.25,
				text: "¿Cuáles de esas dependencias generan un riesgo? ¿De qué tipo?",
			},
			{
				label: "d)",
				points: 0.25,
				text: "Discute si, con salto retardado, se puede eliminar la instrucción 4 y obtener los mismos valores del array recorrido por `$a0`, desplazados una posición.",
			},
			{
				label: "e)",
				points: 0.25,
				text: "Calcula la tasa de aciertos con predicción fija de salto no efectivo, con predictor de un bit y con predictor de dos bits. En los predictores dinámicos se parte del estado no efectivo (fuertemente no efectivo en el de dos bits).",
			},
			{
				label: "f)",
				points: 0.5,
				text: "Razona cuáles de estas señales están activas en alguna etapa durante el ciclo 8: MemRead, MemWrite, RegWrite, Mem2Reg, Branch, IF flush.",
			},
		],
		correctAnswer: [
			"Dependencias verdaderas: **2 → 3** por `$a1` y **3 → 4** por `$t0`. Antidependencia: **3 → 5** por `$t4`.",
			"La dependencia 2 → 3 causa un riesgo RAW de carga y uso que exige un bloqueo antes de anticipar el dato a EX. La dependencia 3 → 4 se resuelve por anticipación. La antidependencia 3 → 5 no causa un riesgo WAR en este procesador en orden.",
			"Es falso. La instrucción 8 en la ranura de retardo sobrescribiría en cada iteración la posición que leerá la instrucción 2 en la siguiente. Esto cambia los operandos del cálculo y, por tanto, los resultados.",
			"El salto se toma nueve veces y no se toma la décima. La predicción fija acierta **1/10**. El predictor de un bit falla la primera y la última vez, así que acierta **8/10**. El de dos bits, desde el estado fuertemente no efectivo, falla las dos primeras y la última, con **7/10**.",
			"En el ciclo 8, `add` está en WB y activa **RegWrite**, y `sw` está en MEM y activa **MemWrite**. Las demás señales de la lista están inactivas.",
		],
	},
	{
		id: "2025-07_q6ab",
		examId: "2025-07",
		topic: "cache",
		type: "multiple-text",
		points: 4 / 7,
		question: recoveryCacheContext,
		textParts: [
			{
				points: 2 / 7,
				text: "Calcula la dirección de A[j][i] en función de j e i. Expresa los coeficientes en hexadecimal.",
			},
			{
				points: 2 / 7,
				text: "Indica la partición en campos de una dirección física desde el punto de vista de la caché.",
			},
		],
		correctAnswer: [
			"Cada fila ocupa $1024 × 4 = 4096$ B. La dirección es **`0x06000 + 0x1000 × j + 0x4 × i`**.",
			"Hay 18 bits de dirección física. Una línea de 4 B usa 2 bits de desplazamiento. Las 256 líneas de la caché directa usan 8 bits de índice. Quedan **8 bits de etiqueta, 8 de índice y 2 de desplazamiento**.",
		],
	},
	{
		id: "2025-07_q6c",
		examId: "2025-07",
		topic: "cache",
		type: "trace",
		points: 4 / 7,
		question:
			recoveryCacheContext +
			"\n\n**c)** Registra cada acceso en orden. Escribe la dirección, la etiqueta y el índice en hexadecimal. Indica el resultado, el tipo de fallo cuando corresponda y si se escribe en memoria principal.",
		traceTables: [
			{
				rowHeader: "Acceso",
				columns: [
					{ label: "Dirección", format: "hex" },
					{ label: "Etiqueta", format: "hex" },
					{ label: "Índice", format: "hex" },
					{ label: "Resultado", options: ["Acierto", "Fallo"] },
					{
						label: "Tipo de fallo",
						options: ["Forzoso", "Conflicto", "Capacidad"],
					},
					{ label: "Escritura en MP", options: ["Sí", "No"] },
				],
				rows: [
					{
						label: "1",
						answers: ["06FFC", "1B", "FF", "Fallo", "Forzoso", "No"],
					},
					{
						label: "2",
						answers: ["07004", "1C", "01", "Fallo", "Forzoso", "No"],
					},
					{
						label: "3",
						answers: ["06FF8", "1B", "FE", "Fallo", "Forzoso", "No"],
					},
					{
						label: "4",
						answers: ["08004", "20", "01", "Fallo", "Forzoso", "Sí"],
					},
					{ label: "5", answers: ["06FFC", "1B", "FF", "Acierto", "", "No"] },
					{
						label: "6",
						answers: ["07008", "1C", "02", "Fallo", "Forzoso", "No"],
					},
					{ label: "7", answers: ["06FF8", "1B", "FE", "Acierto", "", "No"] },
					{
						label: "8",
						answers: ["08008", "20", "02", "Fallo", "Forzoso", "Sí"],
					},
				],
			},
		],
		correctAnswer:
			"Cada vuelta del bucle interior lee primero A[0][1024 − j] y escribe después A[j][i]. Las dos lecturas de la segunda vuelta exterior aciertan porque sus bloques siguen en FF y FE. Los seis fallos ocurren en el primer acceso al bloque. Los accesos 4 y 8 reemplazan líneas modificadas y provocan una escritura a memoria principal.",
	},
	{
		id: "2025-07_q6de",
		examId: "2025-07",
		topic: "cache",
		type: "multiple-text",
		points: 6 / 7,
		question: recoveryCacheContext,
		textParts: [
			{
				label: "d)",
				points: 2 / 7,
				text: "Si el tiempo medio de acceso a memoria fue de 43 ciclos y el tiempo de acierto es de 1 ciclo, calcula el tiempo de acceso a memoria principal.",
			},
			{
				label: "e.i)",
				points: 2 / 7,
				text: "Discute si se podría solapar la comprobación de la etiqueta con la transmisión de los datos en esta caché.",
			},
			{
				label: "e.ii)",
				points: 2 / 7,
				text: "Discute si solo los fallos de conflicto pueden provocar escrituras en memoria principal.",
			},
		],
		correctAnswer: [
			"La tasa de fallos es $6/8$. Con el modelo de la solución, $43 = 1 + (6/8) × T_{MP}$. El tiempo resulta **56 ciclos**.",
			"Sí. En correspondencia directa, el índice selecciona una sola línea. Se pueden leer los datos y comprobar la etiqueta a la vez, y usar los datos si hay acierto.",
			"No. Cualquier fallo que reemplace una línea modificada provoca una escritura. En este ejercicio ocurre incluso en dos fallos forzosos.",
		],
	},

	// ================================================================
	// Examen Enero 2025 (2025-01)
	// ================================================================

	{
		id: "2025-01_q1",
		examId: "2025-01",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question: `M1 y M2 son dos máquinas con el mismo repertorio de instrucciones y el mismo compilador. Hay 5 clases de instrucciones (A, B, C, D y E) dentro del repertorio de instrucciones. M1 tiene una frecuencia de reloj de 5 GHz y M2 tiene una frecuencia de reloj de 4.5 GHz. La siguiente tabla muestra el número medio de ciclos por instrucción para cada tipo de instrucción, así como su frecuencia de aparición en un programa dado:

| Tipo de instrucción | CPI M1 | CPI M2 | Frecuencia (%) |
| --- | ---: | ---: | ---: |
| A | 1.0 | 0.8 | 10 |
| B | 2.5 | 2.0 | 15 |
| C | 1.2 | 1.0 | 30 |
| D | 3.0 | 2.5 | 25 |
| E | 2.0 | 1.8 | 20 |

Contesta, **de forma razonada y mostrando todos los pasos del cálculo**, a las siguientes preguntas:`,
		textParts: [
			{ text: "¿Qué máquina es más rápida y por cuánto?" },
			{
				text: "Si las instrucciones de tipo A y C son instrucciones de punto flotante, determina los GFLOPS obtenidos por la CPU M2 durante la ejecución del programa.",
			},
			{
				text: "¿Cuánto necesitaríamos mejorar el coprocesador de punto flotante de la máquina más lenta para que igualase el rendimiento de la más rápida?",
			},
		],
		correctAnswer: [
			String.raw`El CPI medio de cada máquina se obtiene ponderando el CPI de cada clase por su frecuencia:

$$CPI_{M1} = 0.10\times1.0+0.15\times2.5+0.30\times1.2+0.25\times3.0+0.20\times2.0 = 1.985$$
$$CPI_{M2} = 0.10\times0.8+0.15\times2.0+0.30\times1.0+0.25\times2.5+0.20\times1.8 = 1.665$$

Ambas ejecutan el mismo número de instrucciones $N$. Como $T_{CPU}=N\times CPI/f$, el cociente de tiempos es:

$$\frac{T_{M1}}{T_{M2}} = \frac{1.985\times4.5}{1.665\times5} \approx 1.073$$

**M2 es 1.073 veces más rápida que M1.**`,
			String.raw`M2 ejecuta $4.5/1.665\approx2.70$ miles de millones de instrucciones por segundo. El 40% son de punto flotante (10% de tipo A y 30% de tipo C). Contando un FLOP por instrucción de punto flotante:

$$0.40\times2.70\approx\mathbf{1.08\ GFLOPS}$$`,
			String.raw`En M1, las instrucciones de punto flotante contribuyen con $0.10\times1.0+0.30\times1.2=0.46$ ciclos por instrucción ejecutada, es decir, una fracción $0.46/1.985\approx0.232$ de su tiempo.

Para igualar a M2 hay que acelerar M1 por un factor de $1.073$. Aplicando la ley de Amdahl con $x$ como factor de mejora del coprocesador:

$$1.073\approx\frac{1}{0.768+0.232/x}$$

Con los valores sin redondear, $x\approx1.415$. El coprocesador debe ejecutar las operaciones de punto flotante **1.415 veces más rápido**.`,
		],
	},
	{
		id: "2025-01_q2",
		examId: "2025-01",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question: `Considera un computador con un sistema de memoria virtual paginado con páginas de 4 KiB ($2^{12}$) y un esquema de traducción en 2 niveles. El espacio virtual es de 16 GiB ($2^{34}$). El espacio físico es de 64 MiB ($2^{26}$). Cada tabla de páginas de primer o segundo nivel ocupa exactamente una página física, y cada entrada se compone de un bit de validez, un bit de modificación y el número de página física. Dispone de una TLB de 4 entradas.

A continuación se muestra el contenido de la TLB, de parte de la tabla de páginas de nivel 1 ($TP_1$), residente en la página física 0x3000, y de una tabla de páginas de nivel 2 ($TP_2$). Todos los valores están en **hexadecimal**.

**TLB**

| PV | PF |
| --- | --- |
| 004FC4 | 13A1 |
| 354043 | 0354 |
| 354044 | 2BC0 |
| 2BC004 | 23A1 |

**$TP_1$**

| Entrada | Contenido |
| --- | --- |
| … | … |
| 6A7 | 0354 |
| 6A8 | 9BC0 |
| 6A9 | 9BC1 |
| … | … |

**$TP_2$**

| Dirección | Contenido |
| --- | --- |
| … | … |
| [1BC0086] | 8FC4 |
| [1BC0088] | ABC0 |
| [1BC008A] | DFAB |
| … | … |

Contesta **razonadamente** las siguientes cuestiones:`,
		textParts: [
			{
				points: 0.3,
				text: "Indica cómo se divide y cuántos bits tiene cada campo de las direcciones virtuales y físicas.",
			},
			{
				points: 0.7,
				text: "Dadas las siguientes direcciones virtuales, 0x2BC004354 y 0x354045ADA, realiza el proceso de traducción a su correspondiente dirección física. En caso de necesitar tablas de primer y segundo nivel, considera que su contenido es el mostrado en el enunciado de este ejercicio. Ten en cuenta que para $TP_1$ se indica el **número de cada entrada** mientras que para $TP_2$ se indica la **dirección de cada entrada**.",
			},
			{
				points: 0.3,
				text: "En la TLB y en $TP_1$ hay una entrada con valor 0x0354. Razona si es posible que ambas tengan ese mismo valor y sea correcto.",
			},
			{
				points: 0.3,
				text: "El sistema cuenta con una caché de datos de primer nivel de 32 KiB. El tamaño de línea es 16 Bytes. Determina cuál debe ser su asociatividad para poder utilizar etiquetas físicas e índices virtuales.",
			},
			{
				points: 0.2,
				text: "Si la traducción se hiciese en 3 niveles en lugar de 2, manteniendo el tamaño de página actual, ¿las tablas de páginas de un proceso necesitarían más o menos memoria física? Razona tu respuesta considerando el concepto de «fragmentación».",
			},
			{
				points: 0.2,
				text: "Si en el sistema descrito se ejecutan 4 procesos simultáneamente, indica qué cantidad de memoria virtual y de memoria física está disponible para cada uno de ellos.",
			},
		],
		correctAnswer: [
			`Una página ocupa $2^{12}$ bytes, por lo que ambos tipos de dirección usan **12 bits de desplazamiento**.

- La dirección virtual tiene 34 bits. Los 22 bits restantes se dividen en **11 bits de $PV_1$ y 11 bits de $PV_2$** porque las tablas son de igual tamaño.
- La dirección física tiene 26 bits. Los 14 bits restantes forman el **número de página física**.

Cada entrada de tabla ocupa $1+1+14=16$ bits (2 bytes), así que en cada tabla caben $2^{12}/2=2^{11}$ entradas.`,
			`- **0x2BC004354**: la TLB contiene la página virtual 0x2BC004 y devuelve la página física 0x23A1. Al concatenar el desplazamiento 0x354 se obtiene **0x23A1354**.
- **0x354045ADA**: la TLB no contiene la página virtual 0x354045. En esta dirección $PV_1$ es 0x6A8, $PV_2$ es 0x045 y el desplazamiento es 0xADA. La entrada 0x6A8 de $TP_1$ contiene 0x9BC0, que indica una entrada válida con la página física 0x1BC0. Por tanto, la base de $TP_2$ es 0x1BC0000 y la entrada reside en 0x1BC0000 + 0x045 × 2 = 0x1BC008A. Su contenido, 0xDFAB, indica una entrada válida con la página física 0x1FAB. Al concatenar el desplazamiento resulta **0x1FABADA**.`,
			`Sí. En la TLB significa que la página virtual 0x354043 se corresponde con la página física 0x0354. En $TP_1$, el bit de validez de la entrada 0x0354 es 0 y los demás bits de la entrada carecen de significado para la traducción.`,
			`Con correspondencia directa, el índice y el desplazamiento de línea suman 15 bits porque la caché tiene $2^{15}$ bytes. Para indexar antes de conocer la dirección física, estos campos solo pueden usar los 12 bits del desplazamiento de página. Hay que reducir el índice en al menos 3 bits, por lo que la caché debe tener al menos **$2^3=8$ vías**.`,
			`Según el esquema descrito, cada tabla sigue reservando una página física completa. Al introducir un tercer nivel, se añaden tablas y cada tabla más pequeña deja espacio sin utilizar dentro de su página. Esa **fragmentación interna** hace que, en conjunto, las tablas ocupen más memoria física.`,
			`Cada proceso dispone de su propio espacio de **16 GiB de memoria virtual**. Los **64 MiB de memoria física** se comparten entre los cuatro procesos y se asignan según las necesidades de cada uno.`,
		],
	},
	{
		id: "2025-01_q3",
		examId: "2025-01",
		topic: "buses",
		type: "text",
		points: 0.75,
		question: `Sea un computador con las siguientes características:

- Las direcciones de memoria y las palabras son de 64 bits.
- El sistema de memoria y de bus soportan transacciones de bloques de hasta 16 palabras.
- Tiene un bus síncrono de 128 bits a 100 MHz, en el que tanto una transferencia de 128 bits como el envío de una dirección de memoria requieren 1 ciclo de reloj.
- En una transacción el tiempo de acceso a memoria para las 4 primeras palabras es de 80 ns, mientras que para cada grupo adicional de 4 palabras es de 30 ns.
- Las transferencias por el bus y los accesos a memoria pueden solaparse.
- Entre transacciones no hay ciclos de espera.
- El sistema de memoria virtual utiliza páginas de 1 KiB.

Calcula la latencia y el ancho de banda para la lectura de una página.`,
		correctAnswer: String.raw`El ciclo dura $1/(100\ \mathrm{MHz})=10\ \mathrm{ns}$. Una transacción transfiere $16\times8=128$ bytes, por lo que una página requiere $1024/128=8$ transacciones.

Cada transacción empieza con 1 ciclo para enviar la dirección y 8 ciclos para acceder al primer grupo de 4 palabras. Enviar por el bus cada grupo lleva 2 ciclos, ya que el bus transporta 2 palabras por ciclo. En los tres primeros grupos, esos 2 ciclos se solapan con los 3 ciclos que tarda el acceso al siguiente grupo. Al final se añaden los 2 ciclos de envío del último grupo.

$$1+8+3\times3+2=20\ \mathrm{ciclos/transacción}$$

**Latencia**: $8\times20\times10\ \mathrm{ns}=1600\ \mathrm{ns}=1.6\ \mathrm{\mu s}$.

**Ancho de banda**: $1024\ \mathrm{B}/(1.6\times10^{-6}\ \mathrm{s})=640\ \mathrm{MB/s}$.`,
	},
	{
		id: "2025-01_q4",
		examId: "2025-01",
		topic: "raid",
		type: "multiple-text",
		points: 0.5,
		question: "Contesta las siguientes preguntas:",
		textParts: [
			{
				points: 0.3,
				text: "Tenemos un RAID 1+0 formado por discos de 1 TiB con una capacidad de almacenamiento neta de 5 TiB y queremos reconfigurarlo a un RAID 6 aprovechando todos los discos. ¿Cuál sería la capacidad de almacenamiento neta de la nueva configuración? Razona la respuesta.",
			},
			{
				points: 0.2,
				text: "Indica dos ventajas de los discos de estado sólido (SSD) frente a los discos duros de almacenamiento magnético (HDD).",
			},
		],
		correctAnswer: [
			"RAID 1+0 almacena los datos por duplicado, así que para obtener 5 TiB netos hacen falta 10 discos de 1 TiB. En RAID 6 la doble paridad ocupa el equivalente a dos discos. La capacidad neta es **(10 − 2) × 1 TiB = 8 TiB**.",
			"Por ejemplo, los SSD ofrecen **mayor velocidad de transferencia** y **menor latencia de acceso**. También se aceptan otras ventajas como el menor consumo energético, el funcionamiento silencioso o el menor peso.",
		],
	},

	// ================================================================
	// Examen Junio 2024 (2024-07)
	// ================================================================

	{
		id: "2024-07_q1a",
		examId: "2024-07",
		topic: "segmentacion",
		type: "trace",
		points: 0.4,
		question:
			june2024PipelineContext +
			"\n\n**a)** Completa el diagrama multiciclo para la primera iteración. A1, A2 y A3 son las etapas de la suma segmentada. Usa «Bloqueo» cuando la instrucción se detenga y «nop» si se anula. Deja vacías las demás celdas que no se usan. Indica también la anticipación que permite ejecutar la suma.",
		traceTables: [
			{
				rowHeader: "Instrucción / ciclo",
				columns: Array.from({ length: 16 }, (_, index) => ({
					label: String(index + 1),
					options: [
						"IF",
						"ID",
						"EX",
						"MEM",
						"WB",
						"A1",
						"A2",
						"A3",
						"Bloqueo",
						"nop",
					],
				})),
				rows: [
					{
						label: june2024Instructions[0],
						answers: ["IF", "ID", "EX", "MEM", "WB"],
					},
					{ label: "Loop:" },
					{
						label: june2024Instructions[1],
						answers: ["", "IF", "ID", "EX", "MEM", "WB"],
					},
					{
						label: june2024Instructions[2],
						answers: [
							"",
							"",
							"IF",
							"ID",
							"Bloqueo",
							"A1",
							"A2",
							"A3",
							"MEM",
							"WB",
						],
					},
					{
						label: june2024Instructions[3],
						answers: ["", "", "", "IF", "Bloqueo", "ID", "EX", "MEM", "WB"],
					},
					{
						label: june2024Instructions[4],
						answers: [
							"",
							"",
							"",
							"",
							"",
							"IF",
							"ID",
							"Bloqueo",
							"EX",
							"MEM",
							"WB",
						],
					},
					{
						label: june2024Instructions[5],
						answers: [
							"",
							"",
							"",
							"",
							"",
							"",
							"IF",
							"Bloqueo",
							"ID",
							"Bloqueo",
							"Bloqueo",
							"EX",
							"MEM",
							"WB",
						],
					},
					{
						label: june2024Instructions[6],
						answers: [
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"IF",
							"Bloqueo",
							"Bloqueo",
							"ID",
							"nop",
						],
					},
				],
				weight: 4,
			},
			{
				rowHeader: "Anticipación",
				columns: [
					{ label: "Instrucción origen" },
					{ label: "Instrucción destino" },
					{ label: "Registro (con $)" },
				],
				rows: [{ label: "Carga → suma", answers: ["2", "3", "$f1"] }],
			},
		],
		correctAnswer:
			"El dato de la carga 2 llega al final de MEM en el ciclo 5. La suma 3 se bloquea ese ciclo y recibe el dato al comenzar A1 en el ciclo 6. La suma reserva MEM y WB para los ciclos 9 y 10, por lo que la instrucción 5 se retrasa un ciclo. El salto espera el nuevo valor de `$s0`. La instrucción 7, buscada como si el salto no se tomara, se anula en el ciclo 13, cuando se busca la primera instrucción del bucle de la siguiente iteración.",
	},
	{
		id: "2024-07_q1bf",
		examId: "2024-07",
		topic: "segmentacion",
		type: "multiple-text",
		points: 1.6,
		question: [
			june2024PipelineContext,
			"",
			"```asm",
			june2024Instructions[0],
			"Loop:",
			...june2024Instructions.slice(1),
			"```",
		].join("\n"),
		textParts: [
			{
				label: "b)",
				points: 0.3,
				text: "Indica dos dependencias verdaderas y una antidependencia dentro del bucle.",
			},
			{
				label: "c)",
				points: 0.2,
				text: "Identifica un riesgo estructural y un riesgo de control en el diagrama multiciclo.",
			},
			{
				label: "d)",
				points: 0.3,
				text: "Si el procesador emplease un predictor dinámico de saltos de un bit, razona cuántas veces se predeciría correctamente el salto.",
			},
			{
				label: "e)",
				points: 0.3,
				text: "Si el procesador emplease salto retardado, razona si podría usarse la instrucción 5 (addi $s0, $s0, -1) para rellenar el hueco de retardo.",
			},
			{
				label: "f)",
				points: 0.5,
				text: "Razona cuáles de estas señales están activas en alguna etapa durante el quinto ciclo: MemRead, MemWrite, RegWrite, Mem2Reg, Branch, IF flush.",
			},
		],
		correctAnswer: [
			"Dependencias verdaderas: 2 → 3 por `$f1` y 5 → 6 por `$s0`. La instrucción 2 lee `$a1` antes de que la 4 lo sobrescriba, lo que constituye una antidependencia 2 → 4.",
			"La instrucción 5 se bloquea en el ciclo 8 para evitar coincidir con la suma 3 en MEM (ciclo 9) y WB (ciclo 10). Ese es un riesgo estructural. La instrucción 7 se anula en el ciclo 13 porque la predicción de salto no tomado fue incorrecta. Ese es un riesgo de control.",
			"Los resultados reales son tomado, tomado, tomado y no tomado. Si el predictor empieza en no tomado, la secuencia es fallo, acierto, acierto y fallo (**2 aciertos**). Si empieza en tomado, acierta las tres primeras veces (**3 aciertos**).",
			"Puede colocarse el decremento en el hueco de retardo si se compensa que el salto compruebe el contador antes de decrementar. Por ejemplo, inicializar `$s0` a 3, quitar el decremento del cuerpo y colocarlo inmediatamente después del salto conserva las cuatro iteraciones. El hueco se ejecuta incluso cuando el salto no se toma, así que el contador termina en −1. Si hace falta conservar su valor final original, se debe restablecer a 0 tras el bucle.",
			"En el ciclo 5, la primera `addi` está en WB y activa **RegWrite**. La carga `lwc1` está en MEM y activa **MemRead**. Las demás señales de la lista están inactivas en las etapas que las usan.",
		],
	},
	{
		id: "2024-07_q2ab",
		examId: "2024-07",
		topic: "cache",
		type: "multiple-text",
		points: 4 / 7,
		question: june2024CacheContext,
		textParts: [
			{
				label: "a)",
				points: 2 / 7,
				text: "Calcula la dirección de memoria de A[i][j] en función de i y j.",
			},
			{
				label: "b)",
				points: 2 / 7,
				text: "Indica los campos en los que se divide una dirección física desde el punto de vista de la caché.",
			},
		],
		correctAnswer: [
			"Cada fila ocupa $64 × 4 = 256$ bytes. La dirección es **`0x0A000 + 0x100 × i + 0x4 × j`**.",
			"Una dirección física tiene 20 bits. Cada línea mide 16 bytes, así que necesita 4 bits de desplazamiento. Hay $512/(16 × 2)=16$ conjuntos, que necesitan 4 bits de índice. Los **12 bits restantes** forman la etiqueta.",
		],
	},
	{
		id: "2024-07_q2c",
		examId: "2024-07",
		topic: "cache",
		type: "trace",
		points: 4 / 7,
		question:
			june2024CacheContext +
			"\n\n**c)** Registra cada acceso en orden. Escribe la dirección, la etiqueta y el índice en hexadecimal. Indica si es un acierto o un fallo, el tipo de fallo cuando corresponda y si se escribe en memoria principal (MP).",
		traceTables: [
			{
				rowHeader: "Acceso",
				columns: [
					{ label: "Dirección", format: "hex" },
					{ label: "Etiqueta", format: "hex" },
					{ label: "Índice", format: "hex" },
					{ label: "Resultado", options: ["Acierto", "Fallo"] },
					{
						label: "Tipo de fallo",
						options: ["Forzoso", "Conflicto", "Capacidad"],
					},
					{ label: "Escritura en MP", options: ["Sí", "No"] },
				],
				rows: [
					{
						label: "1",
						answers: ["0A000", "0A0", "0", "Fallo", "Forzoso", "No"],
					},
					{
						label: "2",
						answers: ["0A100", "0A1", "0", "Fallo", "Forzoso", "No"],
					},
					{ label: "3", answers: ["0A100", "0A1", "0", "Acierto", "", "No"] },
					{
						label: "4",
						answers: ["0A200", "0A2", "0", "Fallo", "Forzoso", "No"],
					},
					{
						label: "5",
						answers: ["0A000", "0A0", "0", "Fallo", "Conflicto", "Sí"],
					},
					{
						label: "6",
						answers: ["0A108", "0A1", "0", "Fallo", "Conflicto", "Sí"],
					},
					{ label: "7", answers: ["0A100", "0A1", "0", "Acierto", "", "No"] },
					{
						label: "8",
						answers: ["0A208", "0A2", "0", "Fallo", "Conflicto", "No"],
					},
				],
			},
		],
		correctAnswer:
			"Los tres bloques compiten por las dos vías del conjunto 0. Los fallos iniciales cargan bloques nuevos. El cuarto acceso expulsa la línea limpia 0A0. Los accesos 5 y 6 expulsan, respectivamente, 0A1 y 0A2, que se habían modificado y deben escribirse en memoria principal. El último acceso expulsa 0A0, que sigue limpia.",
	},
	{
		id: "2024-07_q2de",
		examId: "2024-07",
		topic: "cache",
		type: "multiple-text",
		points: 6 / 7,
		question: june2024CacheContext,
		textParts: [
			{
				label: "d)",
				points: 2 / 7,
				text: "Si el tiempo medio de acceso a memoria fue de 43 ciclos y un acierto dura un ciclo, calcula el tiempo de acceso a memoria principal.",
			},
			{
				label: "e.i)",
				points: 4 / 21,
				text: "Discute si una caché víctima reduce la tasa de fallos y, por tanto, el tiempo medio de acceso a memoria.",
			},
			{
				label: "e.ii)",
				points: 4 / 21,
				text: "Discute si, al añadir una caché L2 de doble capacidad que la L1 y con sus demás parámetros idénticos, ningún fallo de esta traza provocaría una escritura a memoria principal.",
			},
			{
				label: "e.iii)",
				points: 4 / 21,
				text: "Discute si desaparecerían los fallos de conflicto al aplicar una política de escritura directa (write-through).",
			},
		],
		correctAnswer: [
			"Hay seis fallos y dos aciertos. Con el modelo de la solución, $43 = 1 + (6/8) × T_{MP}$. El tiempo de acceso a memoria principal es **56 ciclos**.",
			"La tasa de fallos de L1 se mantiene. Si la caché víctima conserva la línea expulsada, un fallo en L1 puede resolverse sin consultar memoria principal. Esto reduce la tasa de fallos del conjunto L1 más caché víctima y puede reducir el tiempo medio de acceso.",
			"Es cierto para esta traza. L2 tiene 32 conjuntos y un bit adicional de índice. El bloque de 0x0A100 cae en el conjunto 0x10, mientras que los de 0x0A000 y 0x0A200 caen en el conjunto 0. Ese reparto permite mantener los tres bloques en L2. Las escrituras debidas a reemplazos en L1 se atienden en L2.",
			"Es falso. La escritura directa decide dónde se propaga una escritura, mientras que ubicar en escritura decide si un fallo de escritura trae el bloque a caché. Si se mantiene la ubicación en escritura, las tres líneas siguen compitiendo por dos vías.",
		],
	},
	{
		id: "2024-07_q3",
		examId: "2024-07",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question:
			"Un programa ejecuta $10^9$ instrucciones en 1,4 segundos y solo involucra los subsistemas de CPU y E/S. El 30 % de las instrucciones son sumas en doble precisión de cuatro ciclos cada una. El 10 % corresponde a E/S y tarda diez ciclos por instrucción de media. Las operaciones enteras restantes tardan un ciclo cada una.",
		textParts: [
			{ text: "Calcula el CPI." },
			{ text: "Calcula el rendimiento en FLOPS." },
			{ text: "Calcula la frecuencia de reloj." },
			{
				text: "La segunda versión de la máquina acelera 2,5 veces las operaciones de E/S y mantiene igual el resto. ¿Cuánto más rápido se ejecuta el programa?",
			},
			{
				text: "Como parte de un benchmark SPEC, se han medido tres tiempos: 1,3, 1,1 y 1,6 segundos. La máquina de referencia tardó 24 segundos. Calcula el ratio SPEC individual.",
			},
		],
		correctAnswer: [
			"El CPI ponderado es $0.30 × 4 + 0.10 × 10 + 0.60 × 1 = 2.8$ ciclos por instrucción.",
			"El programa realiza $0.30 × 10^9$ sumas en 1,4 segundos. Su rendimiento es **214 MFLOPS** aproximadamente.",
			"Se ejecutan $2.8 × 10^9$ ciclos en 1,4 s, así que la frecuencia es **2 GHz**.",
			"El tiempo de E/S baja de diez a cuatro ciclos efectivos por instrucción de E/S. Con la misma frecuencia, el CPI pasa de 2,8 a 2,2. El programa se ejecuta **1,27 veces más rápido**.",
			"Se usa la mediana de las tres mediciones, 1,3 s. El ratio individual es $24 / 1.3 ≈ 18.46$.",
		],
	},
	{
		id: "2024-07_q4",
		examId: "2024-07",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question:
			"Un computador con 1 GiB de memoria principal utiliza memoria virtual paginada con traducción en dos niveles. Las páginas miden 4 KiB y cada tabla de páginas ocupa una página física. Cada entrada comienza con un bit de residencia, seguido de un bit de modificación, doce bits de protección y control y el número de página física.",
		textParts: [
			{ text: "Determina el tamaño del espacio virtual." },
			{
				text: "Al traducir la dirección virtual 0x0116453C se consulta la entrada 0x90431F45 en la tabla de último nivel. Razona si la traducción es válida y calcula la dirección física resultante.",
			},
			{
				text: [
					"La tabla muestra el contenido de la TLB de un proceso. Indica una dirección virtual que pueda traducirse a través de ella y la dirección física correspondiente.",
					"",
					"| PV | PF |",
					"| --- | --- |",
					"| 0x44510 | 0x1F34C |",
					"| 0xD178C | 0x2ABD0 |",
					"| 0x44511 | 0x0A1B3 |",
					"| 0x3A022 | 0x1BD42 |",
				].join("\n"),
			},
			{ text: "Describe brevemente una utilidad de la memoria virtual." },
			{
				text: "Indica una ventaja y un inconveniente de una caché virtual frente a una caché física en la gestión de la memoria virtual.",
			},
		],
		correctAnswer: [
			"Los 30 bits físicos se dividen en 18 bits de página y 12 de desplazamiento. Una entrada ocupa $1 + 1 + 12 + 18 = 32$ bits, es decir, 4 bytes. Una tabla de 4 KiB contiene $2^{10}$ entradas. La dirección virtual tiene 10 bits por nivel más 12 de desplazamiento. El espacio virtual tiene **4 GiB**.",
			"El bit más significativo de la entrada, el de residencia, vale 1. Los 18 bits inferiores dan la página física 0x31F45. Se conserva el desplazamiento 0x53C, por lo que la dirección física es **0x31F4553C**.",
			"Por ejemplo, la entrada 0x44510 → 0x1F34C permite traducir **0x44510000 → 0x1F34C000**, usando desplazamiento 0. También es válido usar otra entrada o un desplazamiento distinto, siempre que se conserve en las dos direcciones.",
			"La memoria virtual permite aislar los espacios de direcciones de procesos distintos. También permite ejecutar programas cuyo espacio virtual supera la memoria física, dejando páginas sin uso inmediato en almacenamiento secundario.",
			"La caché virtual puede consultarse sin traducir primero la dirección. Una misma dirección virtual puede pertenecer a procesos diferentes. Para distinguirla, se puede identificar el espacio de direcciones en la etiqueta o invalidar la caché al cambiar de contexto.",
		],
	},
	{
		id: "2024-07_q5",
		examId: "2024-07",
		topic: "raid",
		type: "fill",
		points: 0.5,
		question:
			"Completa las afirmaciones sobre RAID y almacenamiento secundario.",
		fillStatements: [
			{
				label: "a)",
				text: "Con discos de 1 TiB y una capacidad neta de almacenamiento de 8 TiB, un RAID 6 tendrá una capacidad total de {{blank}}.",
			},
			{
				label: "b)",
				text: "Dos ventajas de los SSD frente a los HDD son que pueden ser {{blank}} y más silenciosos.",
			},
			{
				label: "c)",
				text: "Los HDD y los SSD forman parte del nivel de memoria {{blank}}.",
			},
			{
				label: "d)",
				text: "Los RAID 4 y 5 son similares, pero el {{blank}} evita el cuello de botella en el acceso a la paridad.",
			},
			{
				label: "e)",
				text: "Si todos los discos de un RAID son de un único modelo y fabricante, es aconsejable que sean de {{blank}} para aumentar la fiabilidad.",
			},
		],
		correctAnswer: [
			"10 TiB",
			"más rápidos",
			"secundaria",
			"RAID 5",
			"distinta serie de fabricación",
		],
		development:
			"RAID 6 dedica a redundancia el equivalente de dos discos. El RAID 5 reparte la paridad entre los discos, mientras que el RAID 4 la concentra en uno. Combinar lotes de fabricación disminuye el riesgo de defectos comunes.",
	},
	{
		id: "2024-07_q6",
		examId: "2024-07",
		topic: "buses",
		type: "text",
		points: 0.75,
		question:
			"Un sistema conecta la memoria principal con el almacenamiento secundario mediante un bus síncrono de 64 bits a 50 MHz. Las páginas miden 4 KiB. La DMA transfiere cada página en transacciones de 128 palabras de ocho bytes. La lectura de la primera palabra de cada transacción tarda 300 ns y cada lectura restante tarda 150 ns. Enviar una palabra o la dirección al controlador requiere un ciclo de bus. El envío de una palabra puede solaparse con la lectura de la siguiente. Entre transacciones hay que esperar dos ciclos de bus. Calcula la latencia y el ancho de banda de la lectura de una página.",
		correctAnswer:
			"Un ciclo dura 20 ns y una página contiene 512 palabras, es decir, cuatro transacciones. Cada transacción tarda 20 ns para enviar la dirección, 300 ns para leer la primera palabra, $127 × 150$ ns para las restantes y 20 ns para enviar la última, en total **19 390 ns**. Con tres esperas de 40 ns, la latencia es **77 680 ns** (77,68 µs). El ancho de banda es $4096$ bytes divididos entre 77 680 ns, aproximadamente **52,7 MB/s** o **50,3 MiB/s**.",
	},

	// ================================================================
	// Examen Enero 2024 (2024-01)
	// ================================================================

	{
		id: "2024-01_q1",
		examId: "2024-01",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question: `M1 y M2 son dos máquinas con el mismo repertorio de instrucciones y el mismo compilador. Hay 4 clases de instrucciones (A, B, C y D) dentro del repertorio de instrucciones. M1 tiene una frecuencia de reloj de 500 MHz y M2 tiene una frecuencia de reloj de 750 MHz. El número medio de ciclos por instrucción para cada tipo de instrucción es el siguiente:

| Tipo de instrucción | CPI M1 | CPI M2 |
| --- | --- | --- |
| A | 1 | 2 |
| B | 2 | 2 |
| C | 3 | 4 |
| D | 4 | 4 |`,
		textParts: [
			{
				text: "Si el número de instrucciones ejecutado en cierto programa se divide equitativamente entre los tipos de instrucciones, ¿cuánto más rápida es M2 respecto a M1?",
			},
			{
				text: "¿A qué frecuencia de reloj tendría M1 el mismo rendimiento que M2?",
			},
		],
		correctAnswer: [
			`Si $N$ es el número de instrucciones, se cumple que $T=N \\times CPI/f$.

$$T_{M1} = N \\times \\frac{(1+2+3+4)/4}{500 \\times 10^6} = N \\times 5\\,\\text{ns}$$

$$T_{M2} = N \\times \\frac{(2+2+4+4)/4}{750 \\times 10^6} = N \\times 4\\,\\text{ns}$$

M2 es $T_{M1}/T_{M2}=5/4=1{,}25$ veces más rápida que M1.`,
			`Se igualan los tiempos de ejecución y se despeja $f_{M1}$:

$$\\frac{2{,}5}{f_{M1}} = \\frac{3}{750\\,\\text{MHz}} \\quad \\Longrightarrow \\quad f_{M1} = \\frac{2{,}5}{3} \\times 750\\,\\text{MHz} = 625\\,\\text{MHz}$$`,
		],
	},
	{
		id: "2024-01_q2",
		examId: "2024-01",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question: `Considera un computador con un sistema de memoria virtual paginado, una TLB de 8 entradas y una única caché de 2 KiB ($2^{11}$ bytes) asociativa por conjuntos de 4 vías con un tamaño de línea de 16 bytes. El tamaño del espacio virtual es de 512 MiB ($2^{29}$ bytes) y el tamaño de página es 256 bytes ($2^8$ bytes). Cada entrada de la tabla de páginas ocupa 2 bytes, y contiene un bit de residencia seguido del número de página física. No tiene bits de control adicionales.

Contesta razonadamente las siguientes cuestiones:`,
		textParts: [
			{
				points: 0.2,
				text: "Determina el tamaño de la memoria principal.",
			},
			{
				points: 0.3,
				text: "Razona, a partir del tamaño de la tabla de páginas, si sería posible que el sistema utilizase traducción directa en un único nivel.",
			},
			{
				points: 0.3,
				text: "Determina si es posible que la caché tenga índices virtuales y etiquetas físicas (VIPT). En caso negativo, indica qué tamaño, asociatividad o tamaño de línea debería tener la caché para que fuese así.",
			},
			{
				points: 0.4,
				text: "Cada tabla de páginas ocupa exactamente 1 página física. Calcula cuántas entradas tiene cada tabla de páginas y en cuántos niveles se realiza el proceso de traducción.",
			},
			{
				points: 0.3,
				text: "En la traducción de la dirección virtual `0x116453C`, la entrada correspondiente de la tabla de páginas de último nivel (la última tabla consultada antes de terminar el proceso) contiene el valor `0xFF45`. Calcula la dirección física resultante.",
			},
			{
				points: 0.3,
				text: "En la traducción anterior, si la tabla de páginas de último nivel reside en la página física `0x4130`, calcula la dirección de la entrada que debe ser consultada.",
			},
			{
				points: 0.2,
				text: "Tras esa traducción, indica qué información se almacenará en la TLB.",
			},
		],
		correctAnswer: [
			`De los 16 bits de cada entrada, 15 identifican el número de página física. La memoria principal contiene $2^{15}$ páginas de $2^8$ bytes:

$$2^{15} \\times 2^8 = 2^{23}\\,\\text{B} = 8\\,\\text{MiB}$$`,
			`El espacio virtual tiene $2^{29}/2^8=2^{21}$ páginas. Con 2 bytes por entrada, la tabla ocuparía $2^{22}$ bytes, la mitad de la memoria principal. La tabla cabe, pero la traducción directa sería poco práctica: las tablas de solo dos procesos ya ocuparían toda la memoria física, sin espacio para sus datos.`,
			`La caché tiene $2^{11}/(2^2 \\times 2^4)=2^5$ conjuntos. El índice y el desplazamiento de línea suman $5+4=9$ bits, por encima de los 8 bits del desplazamiento de página. Para que sea VIPT, se puede reducir la capacidad de la caché a 1 KiB o aumentar la asociatividad a 8 vías. Cambiar solo el tamaño de línea no altera la suma de bits.`,
			`Cada tabla contiene $2^8/2=2^7$ entradas, por lo que su índice ocupa 7 bits. El número de página virtual ocupa $29-8=21$ bits, que se reparten en $21/7=3$ niveles.`,
			`En \`0xFF45\`, el bit de residencia vale 1 y los 15 bits restantes identifican la página física \`0x7F45\`. Al concatenar el desplazamiento \`0x3C\`, resulta la dirección física **\`0x7F453C\`**.`,
			`El índice del último nivel son los 7 bits del número de página virtual inmediatamente anteriores al desplazamiento, es decir, \`0x45\`. La tabla comienza en \`0x413000\` y cada entrada ocupa 2 bytes.

$$\\texttt{0x413000} + \\texttt{0x45} \\times 2 = \\texttt{0x41308A}$$`,
			"Se guarda la correspondencia entre la página virtual `0x11645` y la página física `0x7F45`.",
		],
	},
	{
		id: "2024-01_q3a",
		examId: "2024-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question:
			"¿Cuál de las siguientes afirmaciones describe mejor un array de discos (RAID)?",
		options: [
			"A. Es un sistema de almacenamiento que utiliza una única unidad de disco para mayor eficiencia.",
			"B. Es un tipo de disco óptico utilizado principalmente para almacenar archivos multimedia.",
			"C. Es un método para combinar múltiples discos en un solo volumen con el fin de mejorar la redundancia y/o el rendimiento.",
		],
		correctAnswer: "c",
	},
	{
		id: "2024-01_q3b",
		examId: "2024-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question:
			"¿Cuál de las siguientes afirmaciones describe mejor el concepto de RAID 5?",
		options: [
			"A. Utiliza una técnica de duplicación de datos para mejorar la redundancia.",
			"B. Distribuye tiras de paridad a lo largo de todos los discos para eliminar cuellos de botella.",
			"C. Emplea paridad y otro ECC para recuperarse de dos fallos de disco simultáneos.",
		],
		correctAnswer: "b",
	},
	{
		id: "2024-01_q3c",
		examId: "2024-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question:
			"¿Qué tipo de dispositivos de almacenamiento se consideran como opciones de almacenamiento secundario de un sistema?",
		options: [
			"A. Discos duros (HDD) y unidades de estado sólido (SSD).",
			"B. Memoria caché y registros de la CPU.",
			"C. Memoria RAM y ROM.",
		],
		correctAnswer: "a",
	},
	{
		id: "2024-01_q3d",
		examId: "2024-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question:
			"¿Cuál es el nivel de RAID que permite recuperarse de dos fallos de disco simultáneos?",
		options: ["A. RAID 0.", "B. RAID 6.", "C. RAID 5."],
		correctAnswer: "b",
	},
	{
		id: "2024-01_q3e",
		examId: "2024-01",
		topic: "raid",
		type: "mc",
		points: 0.1,
		question:
			"¿Cuál de las siguientes ventajas de los discos de estado sólido (SSD) en comparación con los discos duros de almacenamiento magnético (HDD) no es cierta?",
		options: [
			"A. Menor coste por GByte.",
			"B. Mayor fiabilidad.",
			"C. Mayor velocidad de transferencia.",
		],
		correctAnswer: "a",
	},
	{
		id: "2024-01_q4",
		examId: "2024-01",
		topic: "buses",
		type: "text",
		points: 0.75,
		question: `Sea un computador con las siguientes características:

- Un sistema de memoria y de bus que soportan el acceso a bloques de 64 palabras de 64 bits cada una.
- Un bus síncrono de 128 bits a 4 GHz, en el que tanto una transferencia de 128 bits como el envío de una dirección de memoria requieren 1 ciclo de reloj.
- En una transacción el tiempo de acceso a memoria para las 8 primeras palabras es de 10 ns, mientras que para cada grupo adicional de 8 palabras es de 2 ns.
- Las transferencias por el bus y los accesos a memoria pueden solaparse. Se supone que no hay ciclos de espera entre transacciones.

Calcula la latencia y el ancho de banda para la lectura de 1024 palabras.`,
		correctAnswer: `El período del bus es $1/(4\\,\\text{GHz})=0{,}25\\,\\text{ns}$. La lectura requiere $1024/64=16$ transacciones.

En cada transacción se emplea 1 ciclo para enviar la dirección y 40 ciclos para acceder a las primeras 8 palabras. Cada grupo adicional tarda 8 ciclos en estar disponible y su acceso se solapa con los 4 ciclos que tarda el bus en transferir el grupo anterior. Solo la transferencia del último grupo añade 4 ciclos al final.

$$T_{\\text{transacción}} = 1+40+7\\times 8+4=101\\,\\text{ciclos}$$

$$T_{\\text{lectura}} = 16 \\times 101 \\times 0{,}25\\,\\text{ns} = 404\\,\\text{ns}$$

$$BW = \\frac{1024 \\times 8\\,\\text{B}}{404 \\times 10^{-9}\\,\\text{s}} \\approx 20{,}28\\,\\text{GB/s}$$`,
	},

	// ================================================================
	// Examen Junio 2023 (2023-07)
	// ================================================================

	{
		id: "2023-07_q1",
		examId: "2023-07",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question:
			"Un benchmark tarda 5 s en finalizar y ejecuta $20 × 10^9$ instrucciones, de las cuales $4 × 10^9$ son de punto flotante. En la ejecución de estas últimas se emplea el 25 % del tiempo total. Contesta razonadamente.",
		textParts: [
			{ points: 0.2, text: "¿Cuál es el rendimiento en MIPS?" },
			{ points: 0.2, text: "¿Cuál es el rendimiento en GFLOPS?" },
			{
				points: 0.35,
				text: "Aplicando la ley de Amdahl, ¿cuánto habría que mejorar la unidad de punto flotante para conseguir una aceleración del 10 %?",
			},
		],
		correctAnswer: [
			"Se ejecutan $20 × 10^9 / 5 = 4 × 10^9$ instrucciones por segundo. El rendimiento es **4000 MIPS**.",
			"Contando una operación por instrucción de punto flotante, el rendimiento es $(4 × 10^9)/5 = 0.8 × 10^9$ operaciones por segundo, es decir, **0,8 GFLOPS**. El 25 % se refiere al tiempo empleado y no al porcentaje de instrucciones.",
			"Sea $x$ el factor de mejora de la unidad. Por la ley de Amdahl, $1.1 = 1/(0.75 + 0.25/x)$. Despejando, $x = 11/7 ≈ 1.57$. La unidad debe acelerar su ejecución aproximadamente un **57 %**.",
		],
	},
	{
		id: "2023-07_q2",
		examId: "2023-07",
		topic: "segmentacion",
		type: "multiple-text",
		points: 2,
		question: `El siguiente código se ejecuta en un procesador MIPS de cinco etapas: IF, ID, EX, MEM y WB. El salto se decide en ID con predicción fija de salto no efectivo. Hay detección de riesgos en ID y anticipación en EX. La unidad de suma en punto flotante está segmentada y necesita tres ciclos por operación. Las etapas MEM y WB solo pueden alojar una instrucción cada una.

\`\`\`asm
1     addi $s0, $0, 4
Loop:
2     lwc1 $f1, 0($a1)
3     add.s $f2, $f1, $f2
4     addi $a1, $a1, 4
5     addi $s0, $s0, -1
6     bne $s0, $0, Loop
End:
7     swc1 $f2, 0($a2)
\`\`\`

Contesta razonadamente.`,
		textParts: [
			{
				points: 0.2,
				text: "Indica dos dependencias verdaderas dentro del bucle.",
			},
			{ points: 0.1, text: "Indica una antidependencia dentro del bucle." },
			{
				points: 0.2,
				text: "¿Se produce alguna anticipación? Indica entre qué instrucciones y etapas.",
			},
			{
				points: 0.3,
				text: "Indica qué riesgos de datos se producen en el bucle y de qué tipo son.",
			},
			{
				points: 0.3,
				text: "¿Cómo se podría optimizar la ejecución reordenando las instrucciones 3, 4 y 5?",
			},
			{
				points: 0.5,
				text: "Si se emplease salto retardado en el código original, ¿qué instrucción colocarías en el hueco de retardo?",
			},
			{
				points: 0.4,
				text: "¿Qué etapas utiliza efectivamente la instrucción bne? ¿Cuáles usaría si la decisión del salto se calculase en EX?",
			},
		],
		correctAnswer: [
			"Hay dependencia verdadera **2 → 3** por `$f1`, que escribe la carga y lee la suma. También hay dependencia **5 → 6** por `$s0`, que decrementa la instrucción 5 y comprueba el salto.",
			"Hay antidependencia **2 → 4** por `$a1`. La carga debe leer el puntero antiguo antes de que la instrucción 4 lo incremente.",
			"Sí. La instrucción 2 obtiene el valor en **MEM**. Después del bloqueo de carga y uso, el valor se anticipa desde el registro **MEM/WB** a la primera etapa **EX** de la instrucción 3, antes de que la 2 escriba `$f1`.",
			"En el cuerpo del bucle hay dos riesgos **RAW**: uno de carga y uso entre 2 y 3 por `$f1` y otro entre 5 y 6 por `$s0`. El salto necesita el contador nuevo en ID.",
			"Coloca la instrucción **5 inmediatamente después de la 2**. El orden del cuerpo queda **2, 5, 3, 4, 6**. El decremento ocupa el hueco entre carga y suma y, al alejarse del salto, elimina también el bloqueo de la instrucción 6.",
			"Coloca **5** en el hueco de retardo e inicializa `$s0` a **3** con `addi $s0, $0, 3`. El salto comprueba el contador antes de que se ejecute el decremento de esa iteración, así que se conservan tres saltos efectivos y cuatro iteraciones. Esta solución evita el bloqueo de dos ciclos entre el decremento y el salto. La suma (3) también puede ocupar el hueco y elimina el bloqueo con la carga, pero su resultado puede bloquear el almacenamiento al salir del bucle.",
			"Con decisión en ID, usa **IF** para captar la instrucción e **ID** para leer y comparar los registros, calcular el destino y redirigir el PC. En el diseño alternativo descrito en la solución modelo, **IF** capta la instrucción, **ID** lee los registros, **EX** compara y calcula el destino, y **MEM** aplica ese resultado al PC. No escribe ningún registro en WB.",
		],
	},
	{
		id: "2023-07_q3ab",
		examId: "2023-07",
		topic: "cache",
		type: "multiple-text",
		points: 0.6,
		question: june2023CacheContext,
		textParts: [
			{
				points: 0.3,
				text: "Calcula las direcciones de memoria a las que accede este código.",
			},
			{
				points: 0.3,
				text: "Determina cómo se divide una dirección física desde el punto de vista de la caché.",
			},
		],
		correctAnswer: [
			`B comienza en 0x0A000 + 256 × 4 = **0x0A400**. Cada índice desplaza 4 B. Los accesos de cada iteración son:

| i | Lectura A[i+1] | Lectura A[i+128] | Escritura B[i] |
| --- | --- | --- | --- |
| 0 | 0x0A004 | 0x0A200 | 0x0A400 |
| 1 | 0x0A008 | 0x0A204 | 0x0A404 |
| 2 | 0x0A00C | 0x0A208 | 0x0A408 |
| 3 | 0x0A010 | 0x0A20C | 0x0A40C |`,
			"Las direcciones físicas tienen 20 bits. Hay $32$ KiB / $(16 × 2)$ B por conjunto = 1024 conjuntos. Los campos son **etiqueta de 6 bits, índice de 10 bits y desplazamiento de 4 bits**.",
		],
	},
	{
		id: "2023-07_q3c",
		examId: "2023-07",
		topic: "cache",
		type: "trace",
		points: 0.4,
		question:
			june2023CacheContext +
			"\n\n**c)** Completa la traza en orden, leyendo primero A[i+1] y después A[i+128]. Indica la dirección, la etiqueta y el conjunto en hexadecimal, si hay acierto o fallo y el tipo de fallo cuando corresponda. Indica si el acceso provoca una escritura en memoria principal (MP).",
		traceTables: [
			{
				rowHeader: "Acceso",
				columns: [
					{ label: "Dirección", format: "hex" },
					{ label: "Etiqueta", format: "hex" },
					{ label: "Conjunto", format: "hex" },
					{ label: "Resultado", options: ["Acierto", "Fallo"] },
					{
						label: "Tipo de fallo",
						options: ["Forzoso", "Conflicto", "Capacidad"],
					},
					{ label: "Escritura en MP", options: ["Sí", "No"] },
				],
				rows: [
					{
						label: "1",
						answers: ["0A004", "02", "200", "Fallo", "Forzoso", "No"],
					},
					{
						label: "2",
						answers: ["0A200", "02", "220", "Fallo", "Forzoso", "No"],
					},
					{
						label: "3",
						answers: ["0A400", "02", "240", "Fallo", "Forzoso", "No"],
					},
					{ label: "4", answers: ["0A008", "02", "200", "Acierto", "", "No"] },
					{ label: "5", answers: ["0A204", "02", "220", "Acierto", "", "No"] },
					{ label: "6", answers: ["0A404", "02", "240", "Acierto", "", "No"] },
					{ label: "7", answers: ["0A00C", "02", "200", "Acierto", "", "No"] },
					{ label: "8", answers: ["0A208", "02", "220", "Acierto", "", "No"] },
					{ label: "9", answers: ["0A408", "02", "240", "Acierto", "", "No"] },
					{
						label: "10",
						answers: ["0A010", "02", "201", "Fallo", "Forzoso", "No"],
					},
					{ label: "11", answers: ["0A20C", "02", "220", "Acierto", "", "No"] },
					{ label: "12", answers: ["0A40C", "02", "240", "Acierto", "", "No"] },
				],
			},
		],
		correctAnswer:
			"En la primera iteración se accede por primera vez a los bloques de A[1], A[128] y B[0]. A[4] empieza otro bloque y causa el cuarto fallo forzoso. El resto de accesos acierta. La solución usa asignación en escritura para cargar la línea de B. Las escrituras modifican esa línea en caché y no llegan a la memoria principal porque la línea no se expulsa.",
	},
	{
		id: "2023-07_q3d",
		examId: "2023-07",
		topic: "cache",
		type: "trace",
		points: 0.3,
		question:
			june2023CacheContext +
			"\n\n**d)** Completa el directorio final de las líneas ocupadas. Ordena las filas por conjunto de menor a mayor y asigna cada línea nueva a la vía libre de menor índice. BV es el bit de validez y BM el de modificación.",
		traceTables: [
			{
				rowHeader: "Línea ocupada",
				columns: [
					{ label: "Conjunto", format: "hex" },
					{ label: "Vía", options: ["0", "1"] },
					{ label: "BV", options: ["0", "1"] },
					{ label: "BM", options: ["0", "1"] },
					{ label: "Etiqueta", format: "hex" },
				],
				rows: [
					{ label: "1", answers: ["200", "0", "1", "0", "02"] },
					{ label: "2", answers: ["201", "0", "1", "0", "02"] },
					{ label: "3", answers: ["220", "0", "1", "0", "02"] },
					{ label: "4", answers: ["240", "0", "1", "1", "02"] },
				],
			},
		],
		correctAnswer:
			"Los bloques cargados están en cuatro conjuntos distintos y todos quedan válidos. Solo la línea de B, en el conjunto 0x240, recibe escrituras y queda con BM = 1.",
	},
	{
		id: "2023-07_q3ef",
		examId: "2023-07",
		topic: "cache",
		type: "multiple-text",
		points: 0.7,
		question: june2023CacheContext,
		textParts: [
			{
				label: "e)",
				points: 0.3,
				text: "Si el tiempo medio de acceso a memoria fue de 52 ciclos y el tiempo de acierto es de 1 ciclo, calcula el tiempo medio de acceso al nivel inferior.",
			},
			{
				label: "f)",
				points: 0.4,
				text: "Calcula el tamaño mínimo de L1 que preserve la tasa de fallos observada sin cambiar el tamaño de línea ni la asociatividad.",
			},
		],
		correctAnswer: [
			"Hay 12 accesos y 4 fallos. Si $P$ es la penalización por fallo, $52 = 1 + (4/12) × P$. Por tanto, el acceso al nivel inferior añade **153 ciclos**.",
			"Con 64 conjuntos, los bloques que antes correspondían a 0x200 y 0x240 pasan ambos al conjunto 0 y caben en sus dos vías. Los otros dos bloques van a los conjuntos 1 y 0x20. Con 32 conjuntos o menos (potencias de dos), los bloques de 0x200, 0x220 y 0x240 compiten por las dos vías del mismo conjunto y aparecen fallos de conflicto. El mínimo es **64 × 2 × 16 B = 2 KiB**.",
		],
	},
	{
		id: "2023-07_q4",
		examId: "2023-07",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question:
			"Un sistema cuenta con 64 GiB ($2^{36}$ B) de memoria principal y un espacio virtual paginado de 1 TiB ($2^{40}$ B), con traducción en dos niveles. Las páginas tienen 64 KiB ($2^{16}$ B). Cada tabla de páginas tiene 4096 entradas de 4 B, con el bit de residencia en el bit más significativo y el número de página física en los menos significativos. Los bits restantes son de control. La CPU pide la dirección virtual `0x01F004D38C`. La entrada de primer nivel contiene `0xA27414A0` y la de segundo nivel `0x80024605`.",
		textParts: [
			{
				points: 0.3,
				text: "Determina los campos de la dirección virtual, su longitud y sus valores.",
			},
			{
				points: 0.3,
				text: "Calcula la dirección física de la entrada correspondiente de la tabla de segundo nivel.",
			},
			{
				points: 0.4,
				text: "¿Cuál es la dirección física resultante de la traducción?",
			},
			{
				points: 0.4,
				text: "Calcula cuánto ocupan las tablas de páginas que deben residir en memoria física para realizar la traducción.",
			},
			{
				points: 0.2,
				text: "Determina si existe fragmentación interna o externa en la gestión de la memoria virtual de este sistema.",
			},
			{
				points: 0.4,
				text: "La caché L1 es de 32 KiB, de 8 vías, con líneas de 64 B. Determina si puede tener índices virtuales y etiquetas físicas (VIPT).",
			},
		],
		correctAnswer: [
			"Cada tabla requiere 12 bits de índice y cada página 16 bits de desplazamiento. Los campos son **PV1 (12 bits): 0x01F**, **PV2 (12 bits): 0x004** y **desplazamiento (16 bits): 0xD38C**.",
			"Hay $2^{36-16}$ marcos, así que el número de página física ocupa los 20 bits bajos de cada entrada. La entrada de primer nivel es válida y apunta al marco 0x414A0. Se añaden 16 bits bajos de desplazamiento a esa base y se suma $4 × 4$ B: **0x414A00010**.",
			"La entrada de segundo nivel es válida y sus 20 bits bajos dan el marco 0x24605. Al concatenar el desplazamiento 0xD38C se obtiene **0x24605D38C**.",
			"Hacen falta una tabla de primer nivel y una de segundo nivel. Cada una tiene $4096 × 4$ B = 16 KiB, así que su contenido ocupa **32 KiB** en total.",
			"Hay **fragmentación interna** al reservar un marco de 64 KiB por tabla de 16 KiB, ya que se desperdician 48 KiB de ese marco. La paginación con marcos de tamaño fijo evita la fragmentación externa.",
			"Sí. La línea requiere 6 bits de desplazamiento y hay $32$ KiB / $(64 × 8)$ B = 64 conjuntos, otros 6 bits de índice. Los **12 bits** necesarios caben en los **16 bits** de desplazamiento de página y se mantienen al traducir la dirección.",
		],
	},
	{
		id: "2023-07_q5",
		examId: "2023-07",
		topic: "raid",
		type: "multiple-text",
		points: 0.5,
		question:
			"Disponemos de cuatro discos de 1 TB en una configuración RAID 0.",
		textParts: [
			{
				points: 0.3,
				text: "¿Cuántos discos necesitaríamos para mantener la misma cantidad neta de información con RAID 4, RAID 5 o RAID 6?",
			},
			{
				points: 0.2,
				text: "¿Qué ventajas e inconvenientes tendría RAID 5 respecto a RAID 4 en este sistema?",
			},
		],
		correctAnswer: [
			"El RAID 0 tiene **4 TB útiles**. RAID 4 necesita **5 discos** con uno dedicado a paridad. RAID 5 también necesita **5 discos**, con el equivalente a uno de paridad distribuida. RAID 6 requiere **6 discos**, con el equivalente a dos de redundancia.",
			"RAID 5 distribuye la paridad entre los discos, lo que evita el cuello de botella de escritura del disco dedicado de RAID 4 y reparte su carga. Ambos toleran la pérdida de un disco. RAID 5 sigue soportando el coste de actualizar la paridad y no aumenta el número de fallos simultáneos tolerados.",
		],
	},
	{
		id: "2023-07_q6",
		examId: "2023-07",
		topic: "buses",
		type: "text",
		points: 0.75,
		question: `Un computador tiene las siguientes características:

- Su subsistema de memoria y bus accede a bloques de 64 palabras de 32 bits.
- El bus síncrono de 64 bits funciona a 2 GHz. Tanto una transferencia de 64 bits como el envío de una dirección requieren un ciclo.
- El tiempo de acceso a memoria de cada grupo de cuatro palabras es 1 ns.
- Las transferencias pueden solaparse con los accesos a memoria. El bus está disponible antes de cada acceso.

Calcula la latencia y el ancho de banda para leer 1024 palabras.`,
		correctAnswer: `Un ciclo dura **0,5 ns**. Se necesitan $1024/64 = 16$ transacciones, cada una con dieciséis grupos de cuatro palabras. En cada transacción, enviar la dirección cuesta un ciclo y leer el primer grupo cuesta dos. Transferir un grupo cuesta dos ciclos porque el bus mueve dos palabras por ciclo. La transferencia de cada grupo se solapa con la lectura del siguiente.

Cada transacción tarda $1 + 2 + 16 × 2 = 35$ ciclos. La latencia total es $16 × 35 × 0.5$ ns, es decir, **280 ns**. El ancho de banda es $4096$ B / $280$ ns, aproximadamente **14,63 GB/s**.`,
	},

	// ================================================================
	// Examen Enero 2023 (2023-01)
	// ================================================================

	{
		id: "2023-01_q3",
		examId: "2023-01",
		topic: "rendimiento",
		type: "multiple-text",
		points: 0.75,
		question:
			"Un núcleo de un procesador Intel Core i9-12900K trabaja a una frecuencia base de 4.0 GHz, y posee dos unidades de ejecución vectoriales AVX-2 capaces de ejecutar 8 operaciones en punto flotante por ciclo cada una. Contesta a las siguientes preguntas:",
		textParts: [
			{
				points: 0.25,
				text: "¿Cuál es el rendimiento máximo teórico en GFLOPS de este núcleo? Sabiendo que el procesador cuenta con ocho núcleos idénticos, ¿cuál será el rendimiento máximo teórico del procesador completo?",
			},
			{
				points: 0.25,
				text: `Se ejecuta en el procesador el siguiente código:

\`\`\`c
float r, a[N];
for (int i = 0; i < N; ++i)
    r = r + a[i];
\`\`\`

Supongamos que el rendimiento de este código no está limitado por la capacidad de las unidades de ejecución en punto flotante, sino por el sistema de memoria. Si el mismo tiene un ancho de banda de 32 GB/s, ¿cuál será el rendimiento máximo en GFLOPS del procesador al ejecutar el código? Recuerda que cada elemento de tipo \`float\` ocupa 4 bytes.`,
			},
			{
				points: 0.25,
				text: "Supongamos ahora que el código ensamblador que ejecuta el lazo del apartado anterior incluye una carga, una suma en punto flotante, una suma de enteros con operando inmediato y un salto condicional. En una ejecución concreta del código se ha medido un rendimiento de 6.4 GFLOPS. ¿Cuál ha sido el rendimiento expresado en MIPS?",
			},
		],
		correctAnswer: [
			`Cada núcleo alcanza $4.0 \\times 2 \\times 8 = 64$ GFLOPS. El procesador completo alcanza $64 \\times 8 = 512$ GFLOPS.`,
			`Con 32 GB/s de ancho de banda se pueden transferir $32 \\cdot 10^9 / 4 = 8 \\cdot 10^9$ elementos de tipo \`float\` por segundo. Cada elemento permite ejecutar un FLOP (la suma), así que el rendimiento máximo es **8 GFLOPS**.`,
			`Se ejecutan cuatro instrucciones por FLOP. Por tanto, $6.4 \\cdot 10^9 \\times 4 = 25.6 \\cdot 10^9$ instrucciones por segundo, es decir, **25 600 MIPS**.

Un código ensamblador correspondiente sería:

\`\`\`mips
loop:
    lwc1 $f0, 0($a0)      # carga
    add.s $f2, $f2, $f0  # suma en punto flotante
    addi $a0, $a0, 4     # suma de enteros
    bne $a0, $a1, loop   # salto condicional
\`\`\``,
		],
	},
	{
		id: "2023-01_q4",
		examId: "2023-01",
		topic: "memoria-virtual",
		type: "multiple-text",
		points: 2,
		question: `${systemDescription}

La CPU solicita los datos correspondientes a la dirección virtual \`0x0121 27B4\`. En la entrada de la tabla de páginas de primer nivel se encuentra el contenido \`0xA274 14A0\` y en la entrada de la tabla de páginas de segundo nivel \`0x8002 4605\`.`,
		textParts: [
			{
				points: 0.25,
				text: "Determina en qué campos se divide la dirección virtual.",
			},
			{
				points: 0.25,
				text: "Determina cómo se divide una dirección física para memoria virtual.",
			},
			{
				points: 0.4,
				text: "Calcula la dirección física de las entradas correspondientes de las tablas de páginas de nivel 1 y 2 si la tabla de páginas de primer nivel se encuentra al comienzo de la memoria física.",
			},
			{
				points: 0.2,
				text: "¿Cuál es la dirección física resultante del proceso de traducción?",
			},
			{
				points: 0.1,
				text: "¿Qué información se escribirá en la TLB?",
			},
			{
				points: 0.2,
				text: "Determina el tamaño del espacio virtual.",
			},
			{
				points: 0.2,
				text: "Si la caché L1 es una caché con índices virtuales y etiquetas físicas (VIPT), calcula en qué conjunto de la caché se encontrará el dato referenciado por la dirección virtual del enunciado.",
			},
			{
				points: 0.2,
				text: "¿Qué ventajas e inconvenientes tiene una caché virtual con respecto a otros tipos de caché?",
			},
			{
				points: 0.2,
				text: "¿Qué ventaja aporta realizar la traducción en varios niveles con respecto a una traducción directa en un único nivel?",
			},
		],
		correctAnswer: [
			`El tamaño de página es de $2^{12}$ bytes, por lo que se necesitan 12 bits para el desplazamiento. Cada tabla ocupa una página y contiene $2^{12} / 4 = 2^{10}$ entradas.

| Campo | Número de PV de nivel 1 | Número de PV de nivel 2 | Desplazamiento |
| --- | --- | --- | --- |
| Longitud | 10 bits | 10 bits | 12 bits |
| Valor | \`0x004\` | \`0x212\` | \`0x7B4\` |`,
			`El sistema tiene $2^{30}$ bytes de memoria física y páginas de $2^{12}$ bytes, de modo que hay $2^{18}$ páginas físicas.

| Campo | Número de página física | Desplazamiento |
| --- | --- | --- |
| Longitud | 18 bits | 12 bits |`,
			`El registro base de la tabla de primer nivel es 0. El índice es 4 y cada entrada ocupa 4 bytes, así que la dirección de esa entrada es $0 + 4 \\times 4 =$ \`0x10\`.

Los 18 bits menos significativos de esa entrada dan la página física \`0x014A0\`, cuya dirección base es \`0x014A0000\`. Desde esa base avanzamos 4 bytes por entrada hasta el índice \`0x212\`, lo que da **\`0x014A0848\`**.`,
			`Los 18 bits menos significativos de la entrada de segundo nivel dan la página física \`0x24605\`. Al concatenar el desplazamiento \`0x7B4\`, la dirección física resultante es **\`0x246057B4\`**.`,
			"Se escribe el par página virtual–página física de la traducción: `0x01212` → `0x24605`.",
			"Las direcciones virtuales tienen 10 + 10 + 12 = 32 bits. El espacio virtual es de $2^{32}$ bytes, es decir, **4 GiB**.",
			`La L1 contiene 512 líneas de 64 bytes, organizadas en 64 conjuntos de 8 vías. El desplazamiento de línea y el índice ocupan 6 bits cada uno. Ambos se obtienen del desplazamiento de página \`0x7B4\`.

| Índice | Desplazamiento de línea |
| --- | --- |
| \`011110\` | \`110100\` |
| \`0x1E\` | \`0x34\` |

El dato se encuentra en el conjunto **\`0x1E\`**.`,
			"Una caché virtual permite acceder directamente usando la dirección virtual. Solo hace falta traducirla en caso de fallo de caché. Sin embargo, para evitar que un proceso acceda a datos de otro con la misma dirección virtual, hace falta identificar el proceso en el directorio de la caché o purgarla en cada cambio de contexto.",
			"Reduce el espacio necesario para almacenar las tablas de páginas en memoria principal. Basta con mantener las tablas correspondientes a las regiones del espacio virtual que se utilizan.",
		],
	},
	{
		id: "2023-01_q5",
		examId: "2023-01",
		topic: "raid",
		type: "multiple-text",
		points: 0.5,
		question:
			"El almacenamiento secundario de este sistema está configurado en RAID 1+0 para incrementar la seguridad de la información. Cada disco SSD tiene una capacidad de 2 TiB.",
		textParts: [
			{
				points: 0.15,
				text: "¿Cuántos discos reales tiene el sistema para la capacidad neta de 8 TiB?",
				explanationImage: getImage(imageMap, "2023-01-raid-10.png"),
			},
			{
				points: 0.2,
				text: "¿Qué ventajas o inconvenientes tendría sobre el método actual utilizar RAID 0+1?",
				explanationImage: getImage(imageMap, "2023-01-raid-01.png"),
			},
			{
				points: 0.15,
				text: "Para incrementar la cantidad de información neta en el sistema sin invertir en nuevo hardware, garantizando a la vez que exista cierta redundancia, se implementa un RAID 6. ¿Cuál sería ahora la cantidad de información neta que tendríamos?",
				explanationImage: getImage(imageMap, "2023-01-raid-6.png"),
			},
		],
		correctAnswer: [
			"RAID 1+0 reparte los datos entre pares de discos espejo. Para obtener 8 TiB netos con discos de 2 TiB se necesitan cuatro pares, es decir, **8 discos** en total.",
			"RAID 0+1 configura un espejo entre dos conjuntos RAID 0 y conserva la misma capacidad neta que RAID 1+0. Tras un primer fallo, en RAID 1+0 solo se perderían los datos si también falla el disco espejo de ese disco. En RAID 0+1, si el controlador da por caído el conjunto RAID 0 afectado, basta con que falle cualquiera de los cuatro discos del otro conjunto para perder los datos.",
			"RAID 6 usa doble paridad distribuida, que ocupa el equivalente a dos discos. La capacidad neta es **12 TiB** ($6 \\times 2$ TiB) y la información redundante ocupa 4 TiB.",
		],
	},
	{
		id: "2023-01_q6",
		examId: "2023-01",
		topic: "buses",
		type: "multiple-text",
		points: 0.75,
		question: `${systemDescription}

A través del bus indicado, la CPU solicita la transferencia de una página (4 KiB) a memoria física. En cada ciclo de reloj del bus (frecuencia 1 GHz) se pueden transmitir 64 bits de información o una dirección de memoria. El bus permite transacciones de 32 palabras, necesitando para el acceso al primer bloque de 8 palabras en el sistema de almacenamiento 100 ns, y para cada grupo de 8 palabras adicional 30 ns. La transferencia de un bloque a través del bus se puede solapar con el acceso a los siguientes datos. Entre transacciones de bus es necesario esperar 1 ciclo de reloj de bus.`,
		textParts: [
			{
				points: 0.25,
				text: "¿Cuántas transacciones de bus se realizarán para transferir una página completa?",
			},
			{
				points: 0.5,
				text: "Calcula la latencia de la transferencia completa.",
			},
		],
		correctAnswer: [
			`Cada transacción mueve $32 \\times 8 = 256$ bytes. Para una página de 4096 bytes se necesitan $4096 / 256 =$ **16 transacciones**.`,
			`Cada transacción transfiere cuatro bloques de ocho palabras. A 1 GHz, un ciclo dura 1 ns.

1. Enviar la dirección requiere 1 ciclo.
2. Acceder al primer bloque cuesta 100 ciclos.
3. En los primeros tres bloques, la transferencia de 8 ciclos se solapa con el acceso al bloque siguiente, de 30 ciclos. Cada uno de estos pasos cuesta 30 ciclos.
4. Transferir el último bloque lleva 8 ciclos y se cuenta 1 ciclo de espera de bus.

La solución del examen cuenta la espera en cada transacción, de modo que $t_{\\text{transacción}} = 1 + 100 + 3 \\times 30 + 8 + 1 = 200$ ns. Una página tarda $16 \\times 200 = 3200$ ns, es decir, **3.2 μs**.`,
		],
	},
];
