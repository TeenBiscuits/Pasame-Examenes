import type { Question } from "../../data/types";

const topologia = "/exams/ib/enero-2022-topologia.svg";
const direcciones = "/exams/ib/enero-2022-direcciones.svg";

export const enero2022Bloque4Questions: Question[] = [
	{
		id: "2022-01-bloque-4_q4-1",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"¿Cuántas redes LAN conectadas mediante un switch hay representadas en la figura adjunta, sin contar las conexiones a Internet ni las conexiones opcionales A, B, C y D?",
		image: topologia,
		options: ["A. 2", "B. 3", "C. 4", "D. 5"],
		correctAnswer: "a",
		explanation:
			"El solucionario cuenta las dos LAN conectadas mediante los switches. El enlace directo entre R1 y LP-0 se contabiliza como segmento independiente en el ejercicio de dominios.",
	},
	{
		id: "2022-01-bloque-4_q4-2",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"Sin contar las conexiones a Internet ni las conexiones A, B, C y D, ¿cuántos dominios de colisión y cuántos dominios de difusión hay?",
		image: topologia,
		options: [
			"A. 3 dominios de colisión y 3 dominios de difusión",
			"B. 4 dominios de colisión y 2 dominios de difusión",
			"C. 5 dominios de colisión y 3 dominios de difusión",
			"D. 7 dominios de colisión y 3 dominios de difusión",
		],
		correctAnswer: "d",
		explanation:
			"Cada enlace físico constituye un dominio de colisión: tres en cada switch y uno entre R1 y LP-0. Las dos LAN y el enlace directo a la impresora forman tres dominios de difusión.",
	},
	{
		id: "2022-01-bloque-4_q4-3",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"Supón que PC-0 puede alcanzar los equipos de su LAN y que el acceso a un DNS externo requiere una ruta o una redirección configurada expresamente. ¿En qué ubicación no podría usar el DNS con la configuración indicada?",
		image: [topologia, direcciones],
		options: [
			"A. A con IP 192.168.100.20",
			"B. B con IP 192.168.100.124",
			"C. C con IP 11.100.48.100",
			"D. D con IP 172.20.168.20, asumiendo que R2 tiene redirigidas por NAT las peticiones",
		],
		correctAnswer: "c",
		explanation:
			"Según la hipótesis del solucionario, no hay una ruta demostrada al servidor de la opción C. Las opciones locales están en la LAN del PC-0 y la opción D contempla una redirección de peticiones mediante NAT.",
	},
	{
		id: "2022-01-bloque-4_q4-4",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes direcciones IP puede asignársele a R1(2) para que esté correctamente configurado y los equipos PC-0 y PC-1 puedan usar LP-0?",
		image: [topologia, direcciones],
		options: [
			"A. 192.168.10.0",
			"B. 192.168.10.2",
			"C. 192.168.10.191",
			"D. 192.168.10.255",
		],
		correctAnswer: "c",
		explanation:
			"192.168.10.191 es una dirección de host libre en la subred /24 de la impresora. .0 identifica la red, .255 es la dirección de difusión y .2 ya está asignada a LP-0.",
	},
	{
		id: "2022-01-bloque-4_q4-5",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question: "En la dirección IP 172.20.168.63, …",
		options: [
			"A. la máscara de red por defecto es 255.255.255.0",
			"B. por defecto, los 8 bits más significativos son el identificador de red",
			"C. los bits más significativos tienen valor 10",
			"D. toda la dirección identifica a un conjunto de dispositivos",
		],
		correctAnswer: "c",
		explanation:
			"172 está en el rango 128–191. En el direccionamiento por clases, las direcciones de clase B comienzan con los bits 10.",
	},
	{
		id: "2022-01-bloque-4_q4-6",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"¿De cuál de los siguientes tipos de IP, no hay ejemplos en la tabla adjunta?",
		image: direcciones,
		options: ["A. A", "B. B", "C. C", "D. D"],
		correctAnswer: "d",
		explanation:
			"La tabla contiene direcciones de clase A, B y C. Ninguna dirección comienza por un primer octeto de 224 a 239, que es el rango de clase D.",
	},
	{
		id: "2022-01-bloque-4_q4-7",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"Teniendo en cuenta el servidor S1 del diagrama con dirección 172.20.168.15/26, ¿cuál es su dirección de red?",
		image: direcciones,
		options: [
			"A. 172.20.0.0",
			"B. 172.20.168.0",
			"C. 172.20.168.64",
			"D. 172.20.168.192",
		],
		correctAnswer: "b",
		explanation:
			"La máscara /26 divide el último octeto en rangos de 64 direcciones. El octeto 15 pertenece al rango 0–63 y la dirección de red termina en .0.",
	},
	{
		id: "2022-01-bloque-4_q4-8",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"Según el diagrama y los datos de la tabla, ¿qué dirección de destino en el nivel de enlace de datos utilizará el PC-1 cuando construya un paquete IP con una petición de impresión (LP-0)?",
		image: [topologia, direcciones],
		options: [
			"A. EF:B1:20:02:81:01",
			"B. EF:B1:20:02:81:02",
			"C. 4A:FA:54:27:06:22",
			"D. FF:FF:FF:FF:FF:FF",
		],
		correctAnswer: "a",
		explanation:
			"LP-0 está en otra subred. PC-1 entrega la trama a su puerta de enlace, la interfaz 1 de R1. El solucionario del PDF marca C, pero esa dirección MAC pertenece a LP-0.",
	},
	{
		id: "2022-01-bloque-4_q4-9",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"PC-0 tiene configuradas correctamente la IP, la máscara, la puerta de enlace y el DNS. Acaba de arrancar y sus cachés ARP y DNS están vacías. Si accede al servidor web mediante su nombre de dominio, ¿cuál de los siguientes mensajes transmitirá primero?",
		image: [topologia, direcciones],
		options: [
			"A. ARP Request",
			"B. Un paquete IP destinado al puerto 80 del servidor con la petición",
			"C. DNS Request",
			"D. Dará un error porque falta por configurar el DHCP",
		],
		correctAnswer: "a",
		explanation:
			"Al arrancar, PC-0 necesita resolver mediante ARP la dirección MAC del siguiente salto antes de enviar la consulta DNS.",
	},
	{
		id: "2022-01-bloque-4_q4-10",
		examId: "2022-01-bloque-4",
		topic: "bloque-4",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes afirmaciones es cierta acerca del protocolo DHCP?",
		options: [
			"A. Al igual que el protocolo ARP hace uso del tráfico de multicast",
			"B. Sirve para averiguar la dirección MAC de cualquier equipo independientemente de la red",
			"C. Permite obtener el gateway de una red",
			"D. El protocolo DNS lo necesita para su funcionamiento",
		],
		correctAnswer: "c",
		explanation:
			"DHCP puede proporcionar la puerta de enlace predeterminada, además de la dirección IP, la máscara y los servidores DNS.",
	},
];
