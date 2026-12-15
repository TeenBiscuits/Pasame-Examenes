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

export const questions: Question[] = [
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
		question: `${systemDescription}

El almacenamiento secundario de este sistema está configurado en RAID 1+0 para incrementar la seguridad de la información.`,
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
