import type { Question } from "../../data/types";

export const finalBloque1Questions: Question[] = [
	{
		id: "final-bloque-1_q1",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número `0xDEADC0DE` en IEEE 754:",
		options: [
			"A. Está en el intervalo [0,1)",
			"B. Está en el intervalo [1, ∞)",
			"C. Está en el intervalo (-1, 0]",
			"D. Está en el intervalo (-∞, 1]",
		],
		correctAnswer: "d",
		explanation:
			"Como el bit de signo es 1, el signo es negativo. El campo exponente es 189, que da un exponente real de 62, por lo que la magnitud es mayor que 1.",
	},
	{
		id: "final-bloque-1_q2",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número 1.5:",
		options: [
			"A. Es un número octal válido.",
			"B. No tiene representación binaria finita.",
			"C. Es la representación hexadecimal del número decimal 1.8.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "a",
		explanation:
			"El octal admite las cifras 1 y 5. Si 1.5 se interpreta en decimal, es 1 + 1/2 y su representación binaria es 1.1.",
	},
	{
		id: "final-bloque-1_q3",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"La entropía de una fuente “cara y cruz”, con dos únicos símbolos posibles y equiprobables, es:",
		options: [
			"A. 1 bit.",
			"B. 2 bits.",
			"C. 4 bits.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "a",
		explanation:
			"Para dos símbolos con probabilidad 1/2, la entropía es log₂(2) = 1 bit por símbolo.",
	},
	{
		id: "final-bloque-1_q4",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"Una señal de audio de 2 segundos codificada con PCM a 8000Hz con 16 bits por muestra ocupa:",
		options: [
			"A. 256000 bytes",
			"B. 32000 bytes",
			"C. 128000 bytes",
			"D. 64 bytes",
		],
		correctAnswer: "b",
		explanation:
			"Se toman 2 × 8000 muestras. Cada muestra ocupa 16 bits, es decir, 2 bytes, así que se obtienen 32 000 bytes.",
	},
	{
		id: "final-bloque-1_q5",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "La cuarta generación se caracteriza por:",
		options: [
			"A. El uso de circuitos integrados y la aparición de UNIX.",
			"B. El uso de válvulas al vacío.",
			"C. El uso de transistores y anillos de ferrita.",
			"D. El uso de microprocesadores y la aparición de los PCs.",
		],
		correctAnswer: "d",
		explanation:
			"La cuarta generación se asocia a la aparición de los microprocesadores y de los ordenadores personales.",
	},
	{
		id: "final-bloque-1_q6",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "text",
		points: 1,
		question:
			"Diga cuáles de los siguientes códigos pueden ser un código Huffman para codificar un texto que tiene las letras a, b, c, d con probabilidades p(a) > p(b) > p(c) > p(d):\n\n- A. a:0 b:10 c:110 d:111\n- B. a:1 b:01 c:010 d:011\n- C. a:0 b:10 c:101 d:111\n- D. ninguna de las anteriores.",
		correctAnswer:
			"Los códigos A y B son válidos. En ambos, las letras menos probables, c y d, comparten el nodo más profundo del árbol. Por ejemplo, las probabilidades 0,40, 0,30, 0,20 y 0,10 producen esta estructura Huffman. Las etiquetas 0 y 1 de las ramas se pueden intercambiar. El código C incumple la propiedad de prefijo porque 10 es prefijo de 101.",
	},
	{
		id: "final-bloque-1_q7",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos bits son necesarios como mínimo para representar en signo-magnitud el número decimal -128?",
		options: ["A. 8", "B. 9", "C. 7", "D. 10"],
		correctAnswer: "b",
		explanation:
			"Hacen falta ocho bits para la magnitud 128 y un bit adicional para el signo.",
	},
	{
		id: "final-bloque-1_q8",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número $ABC.D_b$ puede representarse en base 10 como:",
		options: [
			"A. $A\\cdot b^2 + B\\cdot b^1 + C\\cdot b^0 + D\\cdot b^{-1}$",
			"B. 2·A^b + 1·B^b + 0·C^b +(-1)·D^b",
			"C. b·A^2 + b·B^1 + b·C^0 + b·D^-1",
			"D. b·2^A + b·1^B + b·0^C + b·(-1)^D",
		],
		correctAnswer: "a",
		explanation:
			"Cada cifra se multiplica por la potencia de la base que corresponde a su posición. La primera cifra fraccionaria tiene exponente −1.",
	},
	{
		id: "final-bloque-1_q9",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "UTF-8…",
		options: [
			"A. Representa caracteres utilizando como máximo 4 bytes.",
			"B. Es un formato de codificación de longitud fija.",
			"C. Permite representar menos caracteres que ISO 8859-1.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "a",
		explanation:
			"UTF-8 utiliza entre uno y cuatro bytes por valor escalar Unicode.",
	},
	{
		id: "final-bloque-1_q10",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"El número binario de n bits 1xxxxxxxx0 en el que cada x es una cifra binaria, representa:",
		options: [
			"A. Un número negativo impar en exceso a K, con K = 2^(n-1) -1.",
			"B. Un número positivo impar en complemento a 1.",
			"C. Un número negativo par en signo magnitud.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "c",
		explanation:
			"En signo-magnitud, el primer bit indica el signo y el último determina la paridad de la magnitud. La magnitud acaba en 0, por lo que el valor es par.",
	},
	{
		id: "final-bloque-1_q11",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El sistema de numeración octal:",
		options: [
			"A. No es posicional.",
			"B. Permite representar más números que el binario.",
			"C. Utiliza los símbolos 0, 1, 2, 3, 4, 5, 6, 7, 8.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "d",
		explanation:
			"El octal es posicional, tiene ocho cifras (0 a 7) y permite expresar el mismo conjunto de enteros que el binario.",
	},
	{
		id: "final-bloque-1_q12",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número 1.8:",
		options: [
			"A. No es un número octal válido.",
			"B. No tiene representación binaria finita.",
			"C. Es la representación hexadecimal del número decimal 1.5.",
			"D. Todas o ninguna de las anteriores",
		],
		correctAnswer: "d",
		explanation:
			"La cifra 8 no es válida en octal. En decimal, la parte fraccionaria 4/5 no tiene expansión binaria finita. En hexadecimal, la parte fraccionaria 8/16 equivale a 1/2.",
	},
	{
		id: "final-bloque-1_q14",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"Una señal de audio de 4 segundos codificada con PCM a 8000Hz con 16 bits por muestra ocupa:",
		options: [
			"A. 512000 bytes.",
			"B. 128000 bytes.",
			"C. 64000 bytes.",
			"D. 32000 bytes.",
		],
		correctAnswer: "c",
		explanation:
			"Se toman 4 × 8000 muestras de 2 bytes cada una, para un total de 64 000 bytes.",
	},
	{
		id: "final-bloque-1_q15",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número 8:",
		options: [
			"A. Se puede representar en complemento a 1 de 4 bits.",
			"B. No se puede representar en complemento a 2 de 4 bits.",
			"C. No se puede representar en exceso a 7.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "b",
		explanation:
			"Con cuatro bits, complemento a 2 representa de −8 a 7 y complemento a 1 representa de −7 a 7. En exceso a 7, el patrón 1111 representa 15 − 7 = 8.",
	},
	{
		id: "final-bloque-1_q16",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos bits son necesarios como mínimo para representar en signo-magnitud el número decimal -256?",
		options: ["A. 8", "B. 9", "C. 10", "D. 7"],
		correctAnswer: "c",
		explanation:
			"La magnitud 256 = 2⁸ requiere nueve bits. Al añadir el bit de signo, se necesitan diez.",
	},
	{
		id: "final-bloque-1_q17",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "ISO-8859…",
		options: [
			"A. Es un formato de codificación de longitud fija.",
			"B. Permite representar más caracteres que UTF-8.",
			"C. Permite representar un máximo de 65536 caracteres.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "a",
		explanation:
			"Las codificaciones de la familia ISO-8859 usan un byte por carácter.",
	},
	{
		id: "final-bloque-1_q18",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número binario 10000001:",
		options: [
			"A. En formato signo-magnitud de 8 bits representa el número decimal -1.",
			"B. En complemento a 1 de 8 bits representa el número decimal -127.",
			"C. En exceso a 127 representa el número decimal 1.",
			"D. En formato sin signo representa el número decimal 81.",
		],
		correctAnswer: "a",
		explanation:
			"En signo-magnitud, el primer bit indica signo negativo y los siete restantes representan 1.",
	},
	{
		id: "final-bloque-1_q19",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"La entropía de una fuente con 4 símbolos posibles y equiprobables, es:",
		options: [
			"A. 1 bit",
			"B. 2 bits",
			"C. 4 bits",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "b",
		explanation:
			"Para cuatro símbolos equiprobables, la entropía es log₂(4) = 2 bits por símbolo.",
	},
	{
		id: "final-bloque-1_q20",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "Un formato de imagen vectorial:",
		options: [
			"A. Almacena información geométrica de los objetos que forman la imagen.",
			"B. Divide la imagen en una matriz de pixels de los que almacena información de su color.",
			"C. No permite una representación independiente del tamaño físico de la imagen sin perder calidad.",
			"D. Todas las anteriores.",
		],
		correctAnswer: "a",
		explanation:
			"Una imagen vectorial se almacena como elementos geométricos que pueden escalarse de forma independiente de la resolución de visualización.",
	},
	{
		id: "final-bloque-1_q22",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El número `0xDEADBEEF` en IEEE 754:",
		options: [
			"A. Está en el intervalo (-∞, -1]",
			"B. Está en el intervalo (-1, 0]",
			"C. No es un número IEEE 754 válido",
			"D. Esta en el intervalo [1, ∞)",
		],
		correctAnswer: "a",
		explanation:
			"Como el bit de signo es 1, el signo es negativo. El campo exponente es 189, por lo que el exponente real es 62 y el número es menor que −1.",
	},
	{
		id: "final-bloque-1_q24",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "Existe doble representación del 0 :",
		options: [
			"A. En exceso a k y en complemento a 1.",
			"B. En complemento a 1 y complemento a 2.",
			"C. En signo-magnitud y en exceso a k.",
			"D. En signo-magnitud y complemento a 1.",
		],
		correctAnswer: "d",
		explanation:
			"En signo-magnitud se pueden usar ambos signos con magnitud cero. En complemento a 1, el cero positivo tiene todos los bits a 0 y el negativo todos los bits a 1.",
	},
	{
		id: "final-bloque-1_q25",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "text",
		points: 1,
		question:
			"¿Cuál es la longitud de los códigos de ASCII estándar? ¿Es una codificación de longitud fija o variable?",
		correctAnswer:
			"ASCII estándar tiene una longitud fija de 7 bits y 128 códigos. Puede almacenarse en un byte por carácter. ISO 8859-1 emplea 8 bits.",
	},
	{
		id: "final-bloque-1_q26",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"¿En cuál de las siguientes representaciones de números con signo no existe duplicidad del 0?",
		options: [
			"A. Signo-magnitud.",
			"B. Complemento a 1.",
			"C. Complemento a 2.",
			"D. Existe duplicidad en todas las representaciones anteriores .",
		],
		correctAnswer: "c",
		explanation:
			"En complemento a 2 solo existe el patrón con todos los bits a cero para representar el 0.",
	},
	{
		id: "final-bloque-1_q27",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "El sistema de numeración hexadecimal:",
		options: [
			"A. Es posicional.",
			"B. Permite representar más números que el octal.",
			"C. Utiliza los símbolos 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F, G.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "a",
		explanation:
			"El hexadecimal es posicional y utiliza 16 cifras, de 0 a 9 y de A a F. Con longitud ilimitada, hexadecimal y octal representan el mismo conjunto de enteros.",
	},
	{
		id: "final-bloque-1_q28",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "Un formato de imagen en mapa de bits:",
		options: [
			"A. Almacena información geométrica de los objetos que forman la imagen.",
			"B. Divide la imagen en una matriz de pixels de los que almacena información de su color.",
			"C. Permite una representación independiente del tamaño físico de la imagen sin perder calidad.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "b",
		explanation:
			"Una imagen de mapa de bits almacena los colores de una cuadrícula de píxeles.",
	},
	{
		id: "final-bloque-1_q29",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos bits son necesarios como mínimo para representar en complemento a 1 el numero decimal -128?",
		options: ["A. 7", "B. 8", "C. 9", "D. 10"],
		correctAnswer: "c",
		explanation:
			"En complemento a 1, con n bits se puede representar como mínimo −(2ⁿ⁻¹ − 1). Ocho bits llegan a −127 y con nueve sí se puede representar −128.",
	},
	{
		id: "final-bloque-1_q30",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "John von Neumann…",
		options: [
			"A. Desarrolló la maquina de Turing, origen de la computación moderna.",
			"B. Es uno de los padres del concepto de “programa almacenado”, en el que se siguen basando la mayoría de arquitecturas modernas.",
			"C. Formó parte del equipo de desarrollo de ARPANET, precursora de internet.",
			"D. Participó en la investigación del transistor y de las memorias basadas en anillos de ferrita.",
		],
		correctAnswer: "b",
		explanation:
			"John von Neumann fue uno de los impulsores del concepto de programa almacenado, en el que las instrucciones se guardan en memoria.",
	},
	{
		id: "final-bloque-1_q31",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos bits son necesarios como mínimo para representar en complemento a 2 el numero decimal -1024?",
		options: ["A. 10", "B. 9", "C. 12", "D. 11"],
		correctAnswer: "d",
		explanation:
			"El menor valor de complemento a 2 con n bits es −2ⁿ⁻¹. Para −1024 = −2¹⁰ se necesitan once bits.",
	},
	{
		id: "final-bloque-1_q32",
		examId: "final-bloque-1",
		topic: "bloque-1",
		type: "mc",
		points: 1,
		question: "Una codificación de números reales de punto flotante:",
		options: [
			"A. Permite representar más numero distintos que una de punto fijo.",
			"B. Tiene un error absoluto variable.",
			"C. No permite representar números negativos.",
			"D. Ninguna de las anteriores.",
		],
		correctAnswer: "b",
		explanation:
			"En punto flotante, la separación entre valores representables cambia con el exponente. Por tanto, el error absoluto de redondeo varía con la magnitud del número.",
	},
];
