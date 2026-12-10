// Daypo v2025 · Daniel Barbeyto Torres · Seguridad (931768) y Legislación (932257).
import type { Question } from "../../data/types";

export const questions: Question[] = [
	{
		id: "daypo-seguridad_001",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Qué se entiende por vulnerabilidad en el contexto de la seguridad informática?",
		options: [
			"A. Una característica del sistema que lo hace más rápido",
			"B. Una debilidad o defecto que puede ser explotado por un atacante",
			"C. Un método de encriptación",
			"D. Un dispositivo hardware especial para IDS/IPS",
		],
		correctAnswer: "b",
		explanation:
			"Una vulnerabilidad es una debilidad del sistema (software, hardware o proceso) que un atacante puede aprovechar para causar un incidente.",
	},
	{
		id: "daypo-seguridad_002",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes elementos no forma parte, en general, de la definición de ataque?",
		options: [
			"A. La existencia de una vulnerabilidad",
			"B. El exploit o herramienta utilizada",
			"C. El procedimiento de parcheo",
			"D. La acción del atacante que explota la debilidad",
		],
		correctAnswer: "c",
		explanation:
			"El ataque se compone de la vulnerabilidad, el exploit y la explotación activa. El parcheo (solución) se realiza a posteriori para corregir la vulnerabilidad, así que no forma parte en sí del ataque.",
	},
	{
		id: "daypo-seguridad_003",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes categorías de ataque afecta principalmente a la disponibilidad de un sistema?",
		options: [
			"A. Ataques de interrupción",
			"B. Ataques de interceptación",
			"C. Ataques de modificación",
			"D. Ataques de generación",
		],
		correctAnswer: "a",
		explanation:
			"Los ataques de interrupción (p. ej. DoS) impiden el acceso al servicio o rompen la disponibilidad del mismo.",
	},
	{
		id: "daypo-seguridad_004",
		examId: "daypo-seguridad",
		topic: "dos",
		type: "mc",
		points: 1,
		question: "Un ataque DoS se caracteriza por:",
		options: [
			"A. Buscar realizar un robo de información confidencial",
			"B. Inundar o sobrecargar un servicio para que deje de funcionar",
			"C. Inyectar código malicioso en un servicio web",
			"D. Suplantar la identidad de un usuario o sistema",
		],
		correctAnswer: "b",
		explanation:
			"El ataque DoS consiste en sobrecargar un servicio hasta dejarlo inaccesible a los usuarios legítimos.",
	},
	{
		id: "daypo-seguridad_005",
		examId: "daypo-seguridad",
		topic: "dos",
		type: "mc",
		points: 1,
		question: "El ataque DDoS se diferencia del DoS porque:",
		options: [
			"A. Utiliza varias máquinas para lanzar el ataque simultáneamente",
			"B. Apunta únicamente a la capa de aplicación del modelo OSI",
			"C. Se basa en falsificar direcciones IP de forma masiva",
			"D. Se realiza necesariamente mediante protocolos de correo electrónico",
		],
		correctAnswer: "a",
		explanation:
			"En el DDoS participan múltiples equipos (botnets, por ejemplo) para lanzar el ataque de forma distribuida y aumentar el impacto.",
	},
	{
		id: "daypo-seguridad_006",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes sistemas no solo detecta intrusiones, sino que también puede prevenirlas?",
		options: [
			"A. IDS",
			"B. IPS",
			"C. Sensor de red sin capacidad de bloqueo",
			"D. Firewall clásico sin reglas de bloqueo dinámico",
		],
		correctAnswer: "b",
		explanation:
			"Un IPS puede realizar acciones para bloquear o prevenir el ataque, a diferencia del IDS que únicamente detecta y avisa.",
	},
	{
		id: "daypo-seguridad_007",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica se emplea para limitar el número de conexiones o paquetes basados en un hash, habitual en los cortafuegos?",
		options: ["A. Poisoning", "B. hashlimit", "C. CVE", "D. Keyjack"],
		correctAnswer: "b",
		explanation:
			"hashlimit es una regla que aplican algunos firewalls para limitar el número de conexiones/paquetes en función de un valor hash.",
	},
	{
		id: "daypo-seguridad_008",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Cuál es el principal objetivo de un ataque de interceptación?",
		options: [
			"A. Obtener acceso remoto al sistema",
			"B. Interrumpir el servicio y hacerlo inaccesible",
			"C. Escuchar o capturar información confidencial en el tráfico",
			"D. Inyectar paquetes falsos para ganar privilegios",
		],
		correctAnswer: "c",
		explanation:
			"Los ataques de interceptación buscan robar información (confidencialidad), como sucede con el sniffing.",
	},
	{
		id: "daypo-seguridad_009",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Cómo se denomina el ataque que captura todo el tráfico en una red para analizar los datos que se transmiten?",
		options: ["A. Spoofing", "B. Sniffing", "C. Poisoning", "D. Keyjack"],
		correctAnswer: "b",
		explanation:
			"Sniffing consiste en “husmear” el tráfico de la red para extraer información.",
	},
	{
		id: "daypo-seguridad_010",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Qué tipo de ataque se aprovecha de respuestas inesperadas en la implementación de protocolos por parte de la pila de red?",
		options: [
			"A. Ataque por descubrimiento de pila",
			"B. DoS basado en inundación",
			"C. ARP Spoofing",
			"D. LDAP Injection",
		],
		correctAnswer: "a",
		explanation:
			"El ataque por descubrimiento de pila explota vulnerabilidades o comportamientos peculiares de la pila de red (stack) al manejar determinados protocolos.",
	},
	{
		id: "daypo-seguridad_011",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "Keyjack / Mousejack se refiere a:",
		options: [
			"A. Ataques de denegación de servicio",
			"B. Ataques que suplantan servidores web",
			"C. Robo de información en teclados y ratones inalámbricos",
			"D. Robo de contraseñas Wi-Fi",
		],
		correctAnswer: "c",
		explanation:
			"Keyjack o Mousejack se relacionan con la interceptación de señales de teclado y ratón inalámbricos.",
	},
	{
		id: "daypo-seguridad_012",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes ataques atenta contra la integridad de la información?",
		options: [
			"A. Interrupción",
			"B. Interceptación",
			"C. Modificación",
			"D. Disponibilidad",
		],
		correctAnswer: "c",
		explanation:
			"La categoría “ataques de modificación” está enfocada a alterar los datos y comprometer su integridad.",
	},
	{
		id: "daypo-seguridad_013",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "La técnica conocida como spoofing consiste en:",
		options: [
			"A. Generar conexiones excesivas para saturar un servidor",
			"B. Capturar el tráfico en redes cableadas exclusivamente",
			"C. Suplantar la identidad falsificando direcciones IP, DNS, MAC, etc.",
			"D. Obtener acceso físico al equipo para robar información",
		],
		correctAnswer: "c",
		explanation:
			"Spoofing es la suplantación de identidad, simulando direcciones IP, DNS o MAC para engañar a los sistemas de destino.",
	},
	{
		id: "daypo-seguridad_014",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Cuál de los siguientes no es un ejemplo de spoofing?",
		options: [
			"A. DNS Spoofing",
			"B. IP Spoofing",
			"C. MAC Spoofing",
			"D. Cifrado simétrico de archivos",
		],
		correctAnswer: "d",
		explanation:
			"El spoofing implica suplantar una identidad o falsificar información de origen. El cifrado de archivos protege su confidencialidad.",
	},
	{
		id: "daypo-seguridad_015",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes ataques no pertenece a la categoría de modificación?",
		options: [
			"A. XSS (Cross-Site Scripting)",
			"B. LDAP Injection",
			"C. Sniffing",
			"D. DNS Poisoning",
		],
		correctAnswer: "c",
		explanation:
			"El sniffing es un ataque de interceptación (robo de información), no de modificación.",
	},
	{
		id: "daypo-seguridad_016",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Qué función tienen las funciones hash en seguridad?",
		options: [
			"A. Realizar encriptación simétrica de los datos",
			"B. Generar una huella digital de los datos para verificar integridad",
			"C. Encapsular paquetes IP y transportarlos por túneles",
			"D. Aumentar la disponibilidad del servicio",
		],
		correctAnswer: "b",
		explanation:
			"Las funciones hash generan una huella que permite verificar si los datos han sido alterados (integridad).",
	},
	{
		id: "daypo-seguridad_017",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿A qué categoría de ataque pertenecen aquellos que inyectan entidades en el flujo para ganar privilegios, como por ejemplo ARP Spoofing?",
		options: [
			"A. Ataques de interrupción",
			"B. Ataques de interceptación",
			"C. Ataques de modificación",
			"D. Ataques de generación o fabricación",
		],
		correctAnswer: "d",
		explanation:
			"Los ataques de generación/fabricación buscan añadir información o paquetes falsos con el fin de obtener algún beneficio o acceso indebido.",
	},
	{
		id: "daypo-seguridad_018",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Qué herramientas permiten inyectar paquetes en la red indicando la IP de Origen y Destino?",
		options: [
			"A. OVAL, CWE",
			"B. Snort, Suricata",
			"C. hping3, scapy, packit",
			"D. GNS3, Nessus",
		],
		correctAnswer: "c",
		explanation:
			"hping3, scapy y packit son herramientas que permiten la inyección de paquetes personalizados en la red.",
	},
	{
		id: "daypo-seguridad_019",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes no es un objetivo clásico de los servicios de seguridad?",
		options: [
			"A. Autenticación",
			"B. Confidencialidad",
			"C. Disponibilidad",
			"D. Minificación de código",
		],
		correctAnswer: "d",
		explanation:
			"Los servicios de seguridad se centran en la autenticación, confidencialidad, integridad, no repudio y disponibilidad. La “minificación” es un concepto de programación web (reducir tamaño de archivos) que no forma parte de la seguridad de forma directa.",
	},
	{
		id: "daypo-seguridad_020",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "La autenticación se asegura de que:",
		options: [
			"A. Un usuario o entidad sea quien dice ser",
			"B. El mensaje esté encriptado",
			"C. El sistema sea altamente disponible",
			"D. El contenido no pueda ser visto por terceros",
		],
		correctAnswer: "a",
		explanation:
			"La autenticación garantiza que el sujeto que solicita acceso es legítimamente quien afirma ser.",
	},
	{
		id: "daypo-seguridad_021",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"Para garantizar el no repudio en la transmisión de un mensaje, típicamente se utiliza:",
		options: [
			"A. Un cortafuegos configurado con reglas hashlimit",
			"B. Un protocolo de sincronización de tiempo",
			"C. Una firma digital o mecanismo análogo",
			"D. Un antivirus con base de datos actualizada",
		],
		correctAnswer: "c",
		explanation:
			"El no repudio se consigue con mecanismos como la firma digital, que permiten demostrar que un mensaje fue enviado/recibido por un usuario en concreto.",
	},
	{
		id: "daypo-seguridad_022",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Qué herramienta sirve para recopilar información sobre personas y empresas, similar a Netglub?",
		options: ["A. Maltego", "B. Nessus", "C. hping3", "D. Suricata"],
		correctAnswer: "a",
		explanation:
			"Maltego es una de las principales herramientas para OSINT (inteligencia de fuentes abiertas) y recopilación de información.",
	},
	{
		id: "daypo-seguridad_023",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Qué es CVE?",
		options: [
			"A. Un lenguaje de programación orientado a la comunicación de fallos",
			"B. Una lista formal de vulnerabilidades en diversas plataformas",
			"C. Una base de datos de parches para sistemas operativos",
			"D. Un formato estándar para certificados digitales",
		],
		correctAnswer: "b",
		explanation:
			"CVE es un sistema de numeración que recoge y enumera vulnerabilidades conocidas en distintas plataformas y productos.",
	},
	{
		id: "daypo-seguridad_024",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Quién gestiona la base de datos NVD?",
		options: [
			"A. El proyecto GNU",
			"B. Microsoft Security Response Center (MSRC)",
			"C. El NIST (National Institute of Standards and Technology)",
			"D. La IANA (Internet Assigned Numbers Authority)",
		],
		correctAnswer: "c",
		explanation:
			"La NVD está gestionada por el NIST, que proporciona información y clasificación de vulnerabilidades (CVSS).",
	},
	{
		id: "daypo-seguridad_025",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "CWE se refiere a:",
		options: [
			"A. Una clasificación de tipos de debilidades y ataques",
			"B. Un sistema para inyectar paquetes en la red",
			"C. Un estándar de cifrado",
			"D. Un protocolo para sincronizar relojes",
		],
		correctAnswer: "a",
		explanation:
			"CWE es una clasificación formal de debilidades de software y vectores de ataque.",
	},
	{
		id: "daypo-seguridad_026",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Qué sucede con las vulnerabilidades 0-day?",
		options: [
			"A. Son vulnerabilidades clasificadas en la NVD con prioridad alta",
			"B. Son vulnerabilidades conocidas para las que ya existen parches",
			"C. Son desconocidas o no publicadas y no tienen parche disponible",
			"D. Son vulnerabilidades que solo afectan a sistemas operativos obsoletos",
		],
		correctAnswer: "c",
		explanation:
			"Las vulnerabilidades 0-day no han sido reveladas o parcheadas, por lo que son especialmente críticas.",
	},
	{
		id: "daypo-seguridad_027",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Cuál de los siguientes programas se propaga y no se oculta?",
		options: ["A. Virus", "B. Troyano", "C. Gusano", "D. Dropper"],
		correctAnswer: "c",
		explanation:
			"Según la tabla de propagación/ocultación dada, el gusano (worm) sí se propaga y no se oculta.",
	},
	{
		id: "daypo-seguridad_028",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿A qué capa del modelo OSI equivale la capa de Transporte del modelo TCP/IP?",
		options: ["A. 3", "B. 5", "C. 4", "D. 2"],
		correctAnswer: "c",
		explanation:
			"En la correspondencia de modelos, la capa 4 de OSI (Transporte) coincide con la capa 3 de TCP/IP, pero ambas se denominan “Transporte” (en el modelo TCP/IP se suele decir capa 3/4 según la referencia, pero la equivalencia funcional es la capa de Transporte).",
	},
	{
		id: "daypo-seguridad_029",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "¿Qué protocolo se utiliza para sincronizar relojes en una red?",
		options: ["A. SMTP", "B. NTP", "C. SNMP", "D. SFTP"],
		correctAnswer: "b",
		explanation:
			"NTP (Network Time Protocol) se utiliza para que todos los equipos de una red mantengan la hora sincronizada.",
	},
	{
		id: "daypo-seguridad_030",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes descripciones caracteriza mejor el footprinting pasivo?",
		options: [
			"A. Realizar escaneos de puertos contra una máquina remota",
			"B. Analizar únicamente fuentes públicas y metadatos sin interactuar directamente con el objetivo",
			"C. Utilizar Nmap con opciones de stealth para no ser detectado",
			"D. Ejecutar exploits en un sistema para verificar vulnerabilidades",
		],
		correctAnswer: "b",
		explanation:
			"El footprinting pasivo no deja “huella” frente al objetivo, pues se realiza con datos externos (páginas web, redes sociales, metadatos, etc.) sin interactuar directamente con el sistema.",
	},
	{
		id: "daypo-seguridad_031",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿En qué se diferencia el fingerprinting de un sistema respecto del footprinting?",
		options: [
			"A. El fingerprinting utiliza siempre consultas DNS, mientras que el footprinting no",
			"B. El fingerprinting es una fase posterior orientada a identificar versiones de servicios y sistema operativo, a menudo dejando rastros de la actividad",
			"C. El footprinting se limita a ataques de fuerza bruta",
			"D. El fingerprinting se realiza únicamente con el protocolo ICMP",
		],
		correctAnswer: "b",
		explanation:
			"Mientras el footprinting reúne información general (pasiva o activa), el fingerprinting es más específico y activo, intentando identificar el SO, servicios y versiones, normalmente “tocando” el objetivo.",
	},
	{
		id: "daypo-seguridad_032",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Qué datos contiene una transferencia completa de zona DNS (AXFR)?",
		options: [
			"A. La clave simétrica usada para cifrar las peticiones DNS",
			"B. La ubicación física de cada host asociado al dominio",
			"C. El conjunto de registros de la zona transferida",
			"D. La configuración completa del firewall que protege el dominio",
		],
		correctAnswer: "c",
		explanation:
			"AXFR transfiere los registros de una zona, como direcciones de hosts y registros MX. Una zona no abarca necesariamente todas las zonas delegadas bajo un dominio.",
	},
	{
		id: "daypo-seguridad_033",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes registros DNS se utiliza para asociar una dirección IPv6 a un nombre de dominio?",
		options: ["A. MX", "B. PTR", "C. AAAA", "D. NS"],
		correctAnswer: "c",
		explanation:
			"AAAA (Quad A) es el registro DNS para direccionamiento IPv6; “A” se usa para IPv4.",
	},
	{
		id: "daypo-seguridad_034",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"Dentro del proceso de Information Gathering, ¿qué utilidad tienen los comandos como nslookup, dig o resolvectl?",
		options: [
			"A. Permiten realizar inyección de código directamente en DNS",
			"B. Facilitan consultar y obtener información DNS (A, NS, MX, etc.) de manera específica",
			"C. Escanean puertos TCP y UDP en modo sigiloso",
			"D. Analizan la seguridad de la configuración DHCP",
		],
		correctAnswer: "b",
		explanation:
			"Estos comandos permiten realizar consultas DNS específicas (resolución directa, inversa, servidores autoritativos, etc.).",
	},
	{
		id: "daypo-seguridad_035",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Qué ventaja aporta realizar un escaneo de puertos en la DMZ (Demilitarized Zone) de una organización?",
		options: [
			"A. Evaluar los servicios directamente sin exponer la red interna en caso de error",
			"B. Permitir la ejecución de exploits con privilegios root de forma automática",
			"C. Obtener credenciales de administrador de forma pasiva",
			"D. Monitorizar tráfico sin la necesidad de una dirección IP real",
		],
		correctAnswer: "a",
		explanation:
			"La DMZ es una zona aislada que hospeda servicios públicos. Escanearla revela los servicios externamente accesibles sin exponer la red interna.",
	},
	{
		id: "daypo-seguridad_036",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question: "¿En qué consiste el método de OS Fingerprinting?",
		options: [
			"A. Tratar de descifrar las contraseñas de la máquina mediante fuerza bruta",
			"B. Analizar los paquetes de respuesta (TTL, flags, ventana TCP, etc.) para deducir el sistema operativo",
			"C. Descargar la base de datos de usuarios de un sistema",
			"D. Reconstruir el árbol de dependencias de librerías del SO",
		],
		correctAnswer: "b",
		explanation:
			"El OS Fingerprinting implica examinar comportamientos de la pila de red o rasgos en las respuestas IP/TCP/ICMP para identificar el sistema operativo.",
	},
	{
		id: "daypo-seguridad_037",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"Cuando hablamos de fingerprinting de servicios, nos referimos a:",
		options: [
			"A. La correlación de logs de IDS e IPS en un mismo entorno",
			"B. La búsqueda de metadatos en redes sociales",
			"C. La identificación específica de la versión y tipo de los servicios que se ejecutan en ciertos puertos",
			"D. La confección de un exploit mediante ingeniería inversa",
		],
		correctAnswer: "c",
		explanation:
			"El fingerprinting de servicios se centra en averiguar qué software (versión, tipo de servicio) está detrás de un puerto abierto.",
	},
	{
		id: "daypo-seguridad_038",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"Una de las razones por las que se utilizan herramientas como dnsenum o dnsmap es:",
		options: [
			"A. Detección de intrusos en la red interna de la organización",
			"B. Realizar un escaneo de puertos más rápido",
			"C. Automatizar la enumeración de subdominios y registros DNS para un dominio objetivo",
			"D. Generar reportes de phishing para departamentos de seguridad",
		],
		correctAnswer: "c",
		explanation:
			"dnsenum y dnsmap automatizan la enumeración de DNS, buscando subdominios, servidores de correo y otros registros de interés.",
	},
	{
		id: "daypo-seguridad_039",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"En un escenario de test de intrusión, ¿por qué puede ser útil realizar un host discovery antes de un port scan en profundidad?",
		options: [
			"A. Para usar la menor cantidad de payloads posible en Metasploit",
			"B. Para limitar la búsqueda solo a los hosts que efectivamente están activos, optimizando el tiempo y el ruido",
			"C. Porque Nmap no permite escanear puertos sin host discovery previo",
			"D. Para forzar la reconexión de todos los clientes DHCP a la vez",
		],
		correctAnswer: "b",
		explanation:
			"Determinar primero qué máquinas están “vivas” (host discovery) reduce el número de IP a escanear y minimiza el ruido en la red.",
	},
	{
		id: "daypo-seguridad_040",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica de Nmap se considera más “sigilosa” para descubrir puertos abiertos, evitando establecer conexiones completas?",
		options: ["A. TCP Scan", "B. SYN Scan", "C. UDP Scan", "D. ICMP Echo Scan"],
		correctAnswer: "b",
		explanation:
			"El SYN Scan (-sS) se llama “semi-open” o “half-open” porque no completa el three-way handshake, siendo más silencioso que un TCP Connect.",
	},
	{
		id: "daypo-seguridad_041",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question: "¿En qué caso se utiliza el TCP ACK Scan (-sA) de Nmap?",
		options: [
			"A. Para detectar sistemas que usan direcciones IPv6 en modo stealth",
			"B. Para evadir cortafuegos mediante fragmentación de paquetes",
			"C. Para determinar si un puerto está filtrado por un firewall (recibiendo o no respuesta RST)",
			"D. Para vulnerar servicios web usando inyección de código",
		],
		correctAnswer: "c",
		explanation:
			"El ACK Scan se usa para comprobar si un puerto está filtrado (sin respuesta) o no filtrado (RST recibido).",
	},
	{
		id: "daypo-seguridad_042",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Por qué un FIN Scan, un NULL Scan y un XMAS Scan pueden ayudar a evadir ciertos sistemas de detección?",
		options: [
			"A. Porque envían flags anómalos (o ninguno), dificultando el registro típico de conexiones",
			"B. Porque siempre falsifican direcciones IP con decoys",
			"C. Porque generan automáticamente exploits",
			"D. Porque usan comunicaciones cifradas AES-256",
		],
		correctAnswer: "a",
		explanation:
			"Estos métodos mandan flags atípicos (FIN, ningún flag, o todos los flags a 1 en XMAS) para confundir IDS/IPS menos sofisticados.",
	},
	{
		id: "daypo-seguridad_043",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"El Idle Scan de Nmap se considera especialmente sigiloso porque:",
		options: [
			"A. Utiliza un servidor DHCP mal configurado para reenviar peticiones",
			"B. La dirección IP del atacante no interactúa directamente con la víctima, sino que se aprovecha un “zombie” para medir respuestas",
			"C. Se completa la conexión TCP con cada puerto para generar falsos logs",
			"D. Añade un payload cifrado en la fase de escaneo",
		],
		correctAnswer: "b",
		explanation:
			"El Idle Scan se basa en una máquina “zombie” con un contador IPID predecible, de modo que la víctima no ve la IP real del atacante.",
	},
	{
		id: "daypo-seguridad_044",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question: "¿Cuál es el efecto de usar la opción -f (fragment) en Nmap?",
		options: [
			"A. Fuerza a Nmap a escanear solo puertos fragmentados",
			"B. Fragmenta los paquetes en partes más pequeñas para intentar evadir IDS/IPS",
			"C. Realiza un escaneo rápido en modo agresivo",
			"D. Calcula checksums de todos los paquetes para verificar integridad",
		],
		correctAnswer: "b",
		explanation:
			"Con la opción -f, Nmap fragmenta los paquetes, a menudo saltándose firmas de detección basadas en patrones.",
	},
	{
		id: "daypo-seguridad_045",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question: "¿Qué controlan las plantillas de temporización de Nmap?",
		options: [
			"A. Ajustar la prioridad del proceso en el sistema operativo local",
			"B. Seleccionan la interfaz de red del equipo",
			"C. Ajustan parámetros de temporización y concurrencia durante una comprobación de red",
			"D. Bloquear las conexiones entrantes al puerto 25",
		],
		correctAnswer: "c",
		explanation:
			"Las plantillas agrupan ajustes como tiempos de espera y concurrencia. Sus efectos dependen de la latencia y la fiabilidad de la red.",
	},
	{
		id: "daypo-seguridad_046",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question: "¿Para qué sirve NSE (Nmap Scripting Engine)?",
		options: [
			"A. Para automatizar tareas de enumeración y detección de vulnerabilidades, usando scripts integrados en Nmap",
			"B. Para firmar digitalmente el informe de Nmap",
			"C. Para reemplazar los protocolos DNS por uno cifrado",
			"D. Para inyectar exploits en los servicios descubiertos de forma automática",
		],
		correctAnswer: "a",
		explanation:
			"NSE permite ampliar las funcionalidades de Nmap con scripts para discovery, brute force, enumeración de vulnerabilidades, etc.",
	},
	{
		id: "daypo-seguridad_047",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de estos nombres corresponde a un servicio web de consulta de DNS y datos de red?",
		options: ["A. dnsenum", "B. dnsmap", "C. dnsrecon", "D. robtex (web)"],
		correctAnswer: "d",
		explanation:
			"Robtex es un servicio web que reúne información de DNS, direcciones IP y redes. Las otras opciones son herramientas dedicadas a enumeración DNS.",
	},
	{
		id: "daypo-seguridad_048",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Qué categoría de scripts NSE se centra en recopilar información sobre el entorno?",
		options: ["A. vuln", "B. exploit", "C. discovery", "D. dos"],
		correctAnswer: "c",
		explanation:
			"La categoría discovery agrupa scripts destinados a obtener información adicional sobre la red y sus servicios.",
	},
	{
		id: "daypo-seguridad_049",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Por qué es relevante la resolución inversa en un proceso de recolección de información?",
		options: [
			"A. Permite descubrir posibles nombres de host asociados a rangos de IP, revelando subdominios o servicios inesperados",
			"B. Sirve para ocultar la dirección IP del atacante ante un firewall",
			"C. Ayuda a romper la protección DHCP que se basa en direcciones MAC",
			"D. Se usa para forzar a un servidor DNS a reconfigurar sus puertas de enlace",
		],
		correctAnswer: "a",
		explanation:
			"La resolución inversa asocia IP a nombre de host (PTR). Esto puede exponer hosts adicionales y, por tanto, posibles vectores de ataque.",
	},
	{
		id: "daypo-seguridad_050",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"En un marco de pentesting, cuando se habla de la “trilogía” de recolección de información (Information Gathering), se refiere a:",
		options: [
			"A. Escaneo, Explotación y Reporte",
			"B. Host Discovery, Port Scanning y Fingerprinting",
			"C. Nmap, Metasploit y Nessus",
			"D. Evaluación de riesgos, modelado de amenazas y parcheo inmediato",
		],
		correctAnswer: "b",
		explanation:
			"La “trilogía” mencionada en el temario es Host Discovery (qué máquinas están vivas), Port Scanning (qué puertos/servicios hay) y Fingerprinting (qué SO y versiones se están usando).",
	},
	{
		id: "daypo-seguridad_051",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"Dentro de las fases de reconocimiento, ¿qué ventaja ofrece el Google Hacking con el uso de DORKs?",
		options: [
			"A. Permite inyectar exploits directamente en el motor de búsqueda",
			"B. Facilita a Google la clasificación de sitios web según su vulnerabilidad",
			"C. Permite descubrir directorios, ficheros sensibles o vulnerables indexados accidentalmente",
			"D. Garantiza el acceso root a servidores expuestos",
		],
		correctAnswer: "c",
		explanation:
			"Google Hacking y el uso de DORKs consisten en construir consultas avanzadas que buscan información sensible o mal configurada que ha sido indexada por Google.",
	},
	{
		id: "daypo-seguridad_052",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"Si tras una fase de recolección de información se identifican múltiples servicios con versiones obsoletas, ¿qué paso siguiente suele realizarse para comprobar la seguridad?",
		options: [
			"A. Detener el escaneo para no generar un DoS",
			"B. Revisar un framework de explotación (por ejemplo, Metasploit) o un escáner de vulnerabilidades (OpenVAS, Nessus) para buscar exploits conocidos",
			"C. Enviar los resultados al propietario del dominio sin más acciones",
			"D. Forzar la renuncia de los administradores de sistemas de la empresa",
		],
		correctAnswer: "b",
		explanation:
			"El siguiente paso es intentar correlacionar las versiones obsoletas con vulnerabilidades conocidas (bases de datos de exploits, Metasploit, Nessus, etc.) y valorar un posible ataque controlado.",
	},
	{
		id: "daypo-seguridad_053",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question: "OpenVAS, Nessus, Nikto y w3af se utilizan principalmente para:",
		options: [
			"A. Analizar phishing en correos electrónicos",
			"B. Escanear redes Wi-Fi y descifrar contraseñas WPA",
			"C. Realizar escaneos de vulnerabilidades en sistemas y aplicaciones web",
			"D. Implementar un servidor DNS alternativo",
		],
		correctAnswer: "c",
		explanation:
			"Estas herramientas realizan escaneo y auditoría de vulnerabilidades. OpenVAS y Nessus para sistemas/servidores, Nikto y w3af más enfocados en aplicaciones web.",
	},
	{
		id: "daypo-seguridad_054",
		examId: "daypo-seguridad",
		topic: "trilogia",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica de evasión se basa en disfrazar la IP real del atacante con otras IP (decoys) durante un escaneo?",
		options: [
			"A. Fragmentación (-f)",
			"B. Idle Scan",
			"C. Decoy Scan (-D)",
			"D. Ping Sweep",
		],
		correctAnswer: "c",
		explanation:
			"La opción -D en Nmap introduce direcciones IP falsas (decoys) para confundir al objetivo sobre la IP real.",
	},
	{
		id: "daypo-seguridad_055",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"Al hablar de DHCP y sus vulnerabilidades, ¿qué tipo de ataque es especialmente fácil de montar si no hay mecanismos adicionales de seguridad?",
		options: [
			"A. Sniffing encriptado del tráfico DHCP",
			"B. Spoofing de DNS en servidores legítimos",
			"C. Un ataque de Man-in-the-Middle (MiTM) suplantando un servidor DHCP falso",
			"D. Un ataque de fuerza bruta a contraseñas DHCP",
		],
		correctAnswer: "c",
		explanation:
			"Con DHCP no autenticado, un atacante puede ofrecer una configuración falsa a clientes, redirigiendo el tráfico y ejecutando un MiTM.",
	},
	{
		id: "daypo-seguridad_056",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"Si se detectan dos servidores DHCP respondiendo simultáneamente en una red, ¿qué comportamiento suele producirse?",
		options: [
			"A. El cliente ignora ambas ofertas y se queda sin dirección IP",
			"B. El cliente selecciona una de las ofertas según su implementación",
			"C. Se produce un error irreparable que detiene la red LAN",
			"D. El servidor que no es autoritativo se autodestruye",
		],
		correctAnswer: "b",
		explanation:
			"DHCP permite que el cliente recoja varias ofertas. El criterio de selección depende de su implementación. Véase RFC 2131, sección 4.4.1.",
	},
	{
		id: "daypo-seguridad_057",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"Según el temario, ¿cuál de las siguientes afirmaciones es cierta respecto a las vulnerabilidades del protocolo DHCP?",
		options: [
			"A. DHCP en sí no presenta riesgos de seguridad si se usa en una red interna",
			"B. DHCP puede verse comprometido mediante ataques MiTM o DoS, dada la falta de autenticación nativa",
			"C. DHCP cifra todas las comunicaciones con AES-256 para proteger la asignación de direcciones",
			"D. DHCP fuerza el uso de direcciones estáticas en redes corporativas",
		],
		correctAnswer: "b",
		explanation:
			"El DHCP carece de mecanismos robustos de autenticación, lo que lo hace susceptible a ataques MiTM o DoS.",
	},
	{
		id: "daypo-seguridad_058",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Qué papel desempeña OWASP en la seguridad de las aplicaciones web?",
		options: [
			"A. Es un organismo gubernamental que patenta soluciones de seguridad",
			"B. Es una organización sin ánimo de lucro que publica guías, proyectos y herramientas para mejorar la seguridad de aplicaciones web",
			"C. Se dedica a crear exploit kits para vender en la Dark Web",
			"D. Está centrada exclusivamente en proteger redes inalámbricas",
		],
		correctAnswer: "b",
		explanation:
			"OWASP (Open Web Application Security Project) es una comunidad global que proporciona recursos (Top 10, herramientas, guías) enfocados a la seguridad del software.",
	},
	{
		id: "daypo-seguridad_059",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes riesgos es el primero en la lista OWASP Top 10 de 2025?",
		options: [
			"A. Broken Access Control",
			"B. Security Misconfiguration",
			"C. Software Supply Chain Failures",
			"D. Cryptographic Failures",
			"E. Injection",
		],
		correctAnswer: "a",
		explanation:
			"En la edición de 2025, OWASP sitúa Broken Access Control en la categoría A01:2025.",
	},
	{
		id: "daypo-seguridad_060",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes riesgos es el segundo en la lista OWASP Top 10 de 2025?",
		options: [
			"A. Broken Access Control",
			"B. Security Misconfiguration",
			"C. Software Supply Chain Failures",
			"D. Cryptographic Failures",
			"E. Injection",
		],
		correctAnswer: "b",
		explanation:
			"En la edición de 2025, OWASP sitúa Security Misconfiguration en la categoría A02:2025.",
	},
	{
		id: "daypo-seguridad_061",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes riesgos es el tercero en la lista OWASP Top 10 de 2025?",
		options: [
			"A. Broken Access Control",
			"B. Security Misconfiguration",
			"C. Software Supply Chain Failures",
			"D. Cryptographic Failures",
			"E. Injection",
		],
		correctAnswer: "c",
		explanation:
			"En la edición de 2025, OWASP sitúa Software Supply Chain Failures en la categoría A03:2025.",
	},
	{
		id: "daypo-seguridad_062",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes riesgos es el cuarto en la lista OWASP Top 10 de 2025?",
		options: [
			"A. Broken Access Control",
			"B. Security Misconfiguration",
			"C. Software Supply Chain Failures",
			"D. Cryptographic Failures",
			"E. Injection",
		],
		correctAnswer: "d",
		explanation:
			"En la edición de 2025, OWASP sitúa Cryptographic Failures en la categoría A04:2025.",
	},
	{
		id: "daypo-seguridad_063",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes riesgos es el quinto en la lista OWASP Top 10 de 2025?",
		options: [
			"A. Broken Access Control",
			"B. Security Misconfiguration",
			"C. Software Supply Chain Failures",
			"D. Cryptographic Failures",
			"E. Injection",
		],
		correctAnswer: "e",
		explanation:
			"En la edición de 2025, OWASP sitúa Injection en la categoría A05:2025.",
	},
	{
		id: "daypo-seguridad_064",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes afirmaciones sobre NAT (Network Address Translation) es incorrecta?",
		options: [
			"A. El NAT estático asocia una IP privada fija a una IP pública fija.",
			"B. El NAT dinámico utiliza una “piscina” de IPs públicas disponibles para varias IPs privadas.",
			"C. La técnica PAT (Port Address Translation) traduce múltiples IPs privadas a una misma IP pública, diferenciándolas por puertos.",
			"D. El uso de NAT garantiza privacidad completa, impidiendo que el destino obtenga la IP privada real.",
		],
		correctAnswer: "d",
		explanation:
			"Aunque NAT “oculta” la IP interna, no garantiza privacidad completa. Existen métodos (por ejemplo, cabeceras HTTP, WebRTC, etc.) por los que un servidor externo puede llegar a inferir la IP interna, o aprovechar filtraciones en aplicaciones.",
	},
	{
		id: "daypo-seguridad_065",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"En el contexto de NAT/PAT, ¿qué ventaja principal ofrece la traducción por puertos (PAT) respecto a la traducción estática o dinámica?",
		options: [
			"A. Permite asignar direcciones IPv6 en entornos solo IPv4.",
			"B. Hace innecesaria la autenticación de los equipos en la red local.",
			"C. Permite que decenas o incluso cientos de equipos salgan a Internet compartiendo una sola IP pública.",
			"D. Resuelve automáticamente los problemas de DNS cuando hay múltiples subredes.",
		],
		correctAnswer: "c",
		explanation:
			"El PAT permite a muchos equipos (con IP privada diferente cada uno) usar una única IP pública diferenciándose por los números de puerto.",
	},
	{
		id: "daypo-seguridad_066",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"En la clasificación por anonimato, ¿qué tipo de proxy revela al servidor de destino la dirección IP del cliente?",
		options: [
			"A. Proxy transparente",
			"B. Proxy anónimo",
			"C. Proxy élite",
			"D. Proxy distorsionador",
		],
		correctAnswer: "a",
		explanation:
			"En esta clasificación, el proxy transparente transmite la IP del cliente al servidor de destino, por ejemplo mediante la cabecera X-Forwarded-For.",
	},
	{
		id: "daypo-seguridad_067",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Por qué se considera que un proxy élite ofrece mayor anonimato que un proxy anónimo estándar?",
		options: [
			"A. Porque cifra todo el tráfico con WPA2-Enterprise",
			"B. Porque no solo oculta la IP, sino que también suprime u ofusca toda información de cabeceras que revele la existencia de un proxy",
			"C. Porque está basado en hardware y no en software",
			"D. Porque bloquea todos los puertos excepto el 80 y 443",
		],
		correctAnswer: "b",
		explanation:
			"El proxy élite impide que el servidor remoto detecte que se está utilizando un proxy, asegurando mayor nivel de anonimato.",
	},
	{
		id: "daypo-seguridad_068",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué beneficio específico aporta un proxy caché a la hora de procesar gran número de peticiones web?",
		options: [
			"A. Almacena contenido estático y reduce el tráfico hacia el servidor original, mejorando el rendimiento (throughput)",
			"B. Encripta el contenido para hacerlo invisible a los filtros corporativos",
			"C. Bloquea automáticamente todo contenido potencialmente peligroso",
			"D. Genera ruido en los encabezados HTTP para evitar el rastreo",
		],
		correctAnswer: "a",
		explanation:
			"El proxy caché guarda temporalmente respuestas estáticas y reduce el consumo de ancho de banda al no reenviar peticiones repetitivas al servidor remoto.",
	},
	{
		id: "daypo-seguridad_069",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Para qué se configura la variable de entorno https_proxy en un sistema GNU/Linux?",
		options: [
			"A. Para que la tarjeta de red entre en modo monitor y capture tráfico",
			"B. Indicar a las aplicaciones compatibles qué proxy usar para sus solicitudes HTTPS",
			"C. Para automatizar la creación de túneles SSH a través de un proxy SOCKS",
			"D. Para enrutar solo el tráfico DNS a un servidor remoto",
		],
		correctAnswer: "b",
		explanation:
			"Las aplicaciones que respetan https_proxy lo usan para elegir un proxy al hacer solicitudes HTTPS. Pueden aplicar excepciones como las indicadas en no_proxy.",
	},
	{
		id: "daypo-seguridad_070",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question: "¿Qué ventaja ofrece SOCKS5 frente a un proxy limitado a HTTP?",
		options: [
			"A. Puede funcionar sin dirección IP en la red local",
			"B. Puede retransmitir tráfico de aplicaciones que utilizan TCP o UDP cuando el cliente usa el proxy",
			"C. Impide completamente que se realicen transferencias de archivos",
			"D. Encripta todo el tráfico, sin necesitar VPN",
		],
		correctAnswer: "b",
		explanation:
			"SOCKS5 retransmite tráfico de aplicaciones que utilizan TCP y admite asociaciones UDP. La aplicación o su entorno deben usar el proxy.",
	},
	{
		id: "daypo-seguridad_071",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué son las máquinas Honey (Honeypots/Honeynets) dentro del apartado de privacidad y ocultación?",
		options: [
			"A. Equipos con grandes recursos de CPU para realizar descifrado de contraseñas",
			"B. Máquinas señuelo destinadas a atraer a atacantes, monitorizar sus acciones o distraerlos",
			"C. Dispositivos firewall capaces de bloquear cualquier tráfico entrante",
			"D. Servidores web que ofrecen contenido solo en la Dark Web",
		],
		correctAnswer: "b",
		explanation:
			"Un honeypot es una máquina “trampa” cuyo fin es que los atacantes la exploten, permitiendo al administrador analizar sus métodos o desviar su atención de sistemas reales.",
	},
	{
		id: "daypo-seguridad_072",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué característica diferencia principalmente una VPN de un simple proxy en cuanto a privacidad?",
		options: [
			"A. La VPN cifra todo el tráfico de capa 3, mientras que el proxy a menudo solo maneja tráfico en capa de aplicación",
			"B. El proxy necesita credenciales, la VPN no",
			"C. La VPN solo funciona en redes inalámbricas",
			"D. El proxy siempre es más anónimo que una VPN",
		],
		correctAnswer: "a",
		explanation:
			"Una VPN forma un túnel cifrado a nivel de red (capa 3), protegiendo todo el tráfico. El proxy suele actuar en capa de aplicación y no siempre cifra la conexión completa.",
	},
	{
		id: "daypo-seguridad_073",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Por qué la red TOR proporciona un anonimato robusto comparado con un proxy único?",
		options: [
			"A. Porque TOR prohíbe el uso de servicios HTTP y HTTPS",
			"B. Porque utiliza múltiples nodos intermedios (Onion Routers) que van cifrando en capas, haciendo muy difícil rastrear el origen",
			"C. Porque TOR filtra automáticamente todo malware",
			"D. Porque la red TOR está vigilada constantemente por autoridades certificadas",
		],
		correctAnswer: "b",
		explanation:
			"TOR (The Onion Router) cifra y reencamina el tráfico a través de varios nodos. Cada nodo solo conoce la dirección anterior y la siguiente, dificultando el rastreo hasta el origen.",
	},
	{
		id: "daypo-seguridad_074",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question: "En la red TOR, el OP (Onion Proxy) suele ser:",
		options: [
			"A. El nodo de salida donde se descifra el tráfico",
			"B. Un servicio en la Dark Web que anonimiza datos bancarios",
			"C. Un software en la máquina del usuario que interactúa con la red TOR, gestionando la comunicación cifrada",
			"D. Un router físico dedicado a la encriptación en la capa 2",
		],
		correctAnswer: "c",
		explanation:
			"El Onion Proxy (OP) es el cliente en el equipo del usuario (p.ej., el “TOR client”) que se encarga de crear el circuito y cifrar el tráfico hacia la red TOR.",
	},
	{
		id: "daypo-seguridad_075",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué finalidad tiene TAILS (The Amnesic Incognito Live System) dentro de la temática de ocultación y privacidad?",
		options: [
			"A. Un firmware para routers con NAT avanzado",
			"B. Un sistema operativo en vivo que utiliza Tor y minimiza el almacenamiento local de datos de sesión",
			"C. Un software para convertir un proxy transparente en un proxy anónimo",
			"D. Un entorno para capturar handshakes WiFi de forma automatizada",
		],
		correctAnswer: "b",
		explanation:
			"Tails usa Tor para proteger el tráfico de las aplicaciones compatibles y por defecto mantiene los datos de sesión en memoria. El almacenamiento persistente es opcional y el sistema no garantiza la ausencia de todo rastro.",
	},
	{
		id: "daypo-seguridad_076",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"En el ámbito de la DarkWeb, los dominios con la terminación .onion:",
		options: [
			"A. Corresponden a servicios ocultos accesibles solo mediante la red TOR",
			"B. Son siempre maliciosos y están bloqueados por defecto por los navegadores",
			"C. Se emplean para identificar honeypots del Gobierno",
			"D. Están pensados para soportar exclusivamente conexiones VPN",
		],
		correctAnswer: "a",
		explanation:
			".onion es un pseudo-dominio que solo se resuelve dentro de la red TOR, permitiendo acceder a servicios ocultos.",
	},
	{
		id: "daypo-seguridad_077",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué diferencia principal hay entre Deep Web y Dark Web según lo indicado en el temario?",
		options: [
			"A. La Deep Web está indexada en motores de búsqueda, la Dark Web no",
			"B. La Deep Web requiere conexión por VPN, la Dark Web no",
			"C. La Deep Web es cualquier contenido no accesible por motores de búsqueda; la Dark Web implica anonimato y servicios deliberadamente ocultos",
			"D. Ambas son exactamente lo mismo",
		],
		correctAnswer: "c",
		explanation:
			"La Deep Web es la parte no indexada (contenidos privados, intranets, etc.), mientras la Dark Web es un subconjunto que además apuesta por el anonimato mediante redes como TOR o i2p.",
	},
	{
		id: "daypo-seguridad_078",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question: "En la red I2P, ¿qué es un inproxy?",
		options: [
			"A. Una pasarela que permite acceder desde fuera de I2P a servicios internos",
			"B. Un servicio que filtra spam en la Dark Web",
			"C. Un proxy interno, para navegar solo dentro de la propia red i2p",
			"D. Un cortafuegos que bloquea todo el tráfico no seguro",
		],
		correctAnswer: "a",
		explanation:
			"Un inproxy facilita el acceso desde fuera de I2P a servicios internos. Un outproxy facilita el acceso desde I2P a destinos externos.",
	},
	{
		id: "daypo-seguridad_079",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué se consigue al realizar un port tunneling SSH en modo dinámico (opción -D)?",
		options: [
			"A. Redirigir un puerto local fijo a un único servicio remoto",
			"B. Acortar la latencia de la conexión SSH",
			"C. Crear un proxy SOCKS en el puerto local que redirige conexiones a destinos variables, actuando como un “proxy genérico”",
			"D. Permitir acceso remoto de lectura/escritura a la tabla de enrutamiento del servidor",
		],
		correctAnswer: "c",
		explanation:
			"Con ssh -D <puerto> se establece un proxy SOCKS en el puerto local, de modo que el tráfico se reenvía dinámicamente a distintos destinos a través del túnel SSH.",
	},
	{
		id: "daypo-seguridad_080",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Para qué se utiliza la herramienta corkscrew en el contexto de túneles SSH?",
		options: [
			"A. Para crear certificados TLS en una VPN corporativa",
			"B. Para encapsular paquetes UDP en HTTP/HTTPS",
			"C. Para poder establecer un túnel SSH a través de un proxy HTTP",
			"D. Para inyectar ataques de fuerza bruta contra el handshake WiFi",
		],
		correctAnswer: "c",
		explanation:
			"corkscrew permite redirigir conexiones SSH a través de un proxy HTTP, útil en entornos donde solo el puerto 80/443 están abiertos.",
	},
	{
		id: "daypo-seguridad_081",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question: "Port Knocking consiste en:",
		options: [
			"A. Abrir y cerrar puertos en la interfaz de un firewall mediante un script automático",
			"B. Una técnica para ocultar puertos hasta que se recibe una secuencia de “golpes” (conexiones) predefinida",
			"C. Un tipo de NAT que asigna puertos aleatorios en cada solicitud",
			"D. Un método de cifrado para protocolos SMTP",
		],
		correctAnswer: "b",
		explanation:
			"Port Knocking oculta los puertos de un servicio. Solo tras una secuencia particular de “llamadas” a varios puertos, el firewall abre el puerto deseado.",
	},
	{
		id: "daypo-seguridad_082",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question: "¿Qué demonio reconoce secuencias de Port Knocking?",
		options: ["A. knockd", "B. natd", "C. iptables", "D. Servidor DNS"],
		correctAnswer: "a",
		explanation:
			"knockd es el demonio que escucha y reconoce las secuencias configuradas.",
	},
	{
		id: "daypo-seguridad_083",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"En WPA2-Personal, ¿qué material tienen en común el punto de acceso y el cliente antes del intercambio de cuatro mensajes?",
		options: [
			"A. Una clave maestra generada por el router tras autenticarse vía proxy",
			"B. Una clave precompartida (PSK), derivada de la frase de paso si se usa una",
			"C. El PIN de WPS para simplificar la configuración",
			"D. Una dirección MAC de la red cableada",
		],
		correctAnswer: "b",
		explanation:
			"En WPA2-Personal, la PSK se utiliza como PMK antes del intercambio de cuatro mensajes. Este intercambio comprueba que las partes poseen la PMK y deriva claves de sesión.",
	},
	{
		id: "daypo-seguridad_084",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"Al capturar el handshake de una red WiFi, herramientas como Aircrack-ng pueden intentar descifrar la contraseña usando:",
		options: [
			"A. Un ataque de denegación de servicio a la red WiFi",
			"B. Un ataque de inyección ARP contra el router",
			"C. Fuerza bruta o diccionarios (p.ej., crunch) sobre el handshake capturado",
			"D. Un exploit NAT para abrir puertos en el router",
		],
		correctAnswer: "c",
		explanation:
			"Tras capturar el handshake, se puede realizar fuerza bruta o usar diccionarios para comparar las claves derivadas con los valores del handshake, tratando de encontrar la contraseña.",
	},
	{
		id: "daypo-seguridad_085",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes ataques está relacionado con una vulnerabilidad en la reinstalación de claves de WPA2?",
		options: [
			"A. Evil Twins",
			"B. KRACK (Key Reinstallation Attack)",
			"C. Dragon Blood",
			"D. SYN Flood",
		],
		correctAnswer: "b",
		explanation:
			"KRACK es el ataque que aprovechaba la reinstalación forzada de claves en WPA2 para descifrar parcialmente el tráfico.",
	},
	{
		id: "daypo-seguridad_086",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"En WPA3 se introduce un nuevo esquema de autenticación, conocido como:",
		options: [
			"A. PMK Cache Reuse",
			"B. Dragonfly handshake",
			"C. Triple DES handshake",
			"D. RSA bridging",
		],
		correctAnswer: "b",
		explanation:
			"WPA3 utiliza Dragonfly como esquema de autenticación simultánea, mejorando la seguridad respecto a WPA2.",
	},
	{
		id: "daypo-seguridad_087",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "Dragon Blood hace referencia a:",
		options: [
			"A. Un troyano diseñado para atacar routers que usan NAT estático",
			"B. Una serie de ataques descubiertos en WPA3 que aprovechan debilidades en “Dragonfly”",
			"C. Un servicio de VPN para la Dark Web",
			"D. Un sistema de firewall avanzado basado en proxys anónimos",
		],
		correctAnswer: "b",
		explanation:
			"“Dragon Blood” engloba ataques (Dragon Bain, Dragon Force, Dragon Time, Dragon Slayer) que explotan vulnerabilidades en el protocolo Dragonfly utilizado en WPA3.",
	},
	{
		id: "daypo-seguridad_088",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Por qué los comandos como rm o formatear un disco se consideran ejemplos de “borrado no seguro”?",
		options: [
			"A. Porque no borran datos en RAID, solo en discos simples",
			"B. Porque suprimen las particiones pero generan logs",
			"C. Porque los datos pueden recuperarse mediante técnicas de análisis forense al no sobreescribir la información real",
			"D. Porque siempre están cifrados y necesitan contraseñas para restaurar los datos",
		],
		correctAnswer: "c",
		explanation:
			"rm (remove) o formatear una unidad no sobreescriben los bloques, solo marcan el espacio como libre. Con forense, aún se pueden recuperar.",
	},
	{
		id: "daypo-seguridad_089",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"Si necesitamos sobrescribir el espacio libre de un disco de manera segura, ¿qué herramienta mencionada en los apuntes se encarga de ello?",
		options: ["A. srm", "B. sfill", "C. shred", "D. gparted"],
		correctAnswer: "b",
		explanation:
			"El comando sfill sobrescribe el espacio libre; srm se usa para archivos concretos y sswap para particiones de swap.",
	},
	{
		id: "daypo-seguridad_090",
		examId: "daypo-seguridad",
		topic: "ocultacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes medidas podemos tomar tras un “borrado seguro” para evitar que el historial de comandos revele información sensible?",
		options: [
			"A. Desactivar el NAT dinámico en el router",
			"B. Ejecución de history -c y history -w para limpiar y reescribir el historial de la sesión",
			"C. Cifrar las credenciales en un archivo .bashrc",
			"D. Cambiar el sistema de archivos a ext4",
		],
		correctAnswer: "b",
		explanation:
			"Para evitar que el historial de la shell muestre los comandos usados (p.ej., el borrado con srm), se pueden limpiar y reescribir los ficheros de historial con history -c y history -w.",
	},
	{
		id: "daypo-seguridad_091",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿Qué es un Evil Twin en el contexto de redes inalámbricas?",
		options: [
			"A. Un router NAT que asigna IP duplicadas",
			"B. Un AP (punto de acceso) malicioso que imita el SSID de la red legítima para engañar a los usuarios",
			"C. Una técnica de cifrado WPA2 que utiliza claves duplicadas",
			"D. Un modo especial de repetidor WiFi que amplifica la señal",
		],
		correctAnswer: "b",
		explanation:
			"Un Evil Twin es un punto de acceso malicioso que imita el SSID de una red legítima para que los usuarios lo confundan con ella y se conecten a él.",
	},
	{
		id: "daypo-seguridad_092",
		examId: "daypo-seguridad",
		topic: "dos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de estos ataques de inundación (flooding) se basa en la reflexión mediante servicios legítimos para redirigir el tráfico a la víctima?",
		options: [
			"A. Direct Flooding",
			"B. Remote Flooding",
			"C. Reflexión/Amplificación",
			"D. Evil Twins",
		],
		correctAnswer: "c",
		explanation:
			"Reflexión y amplificación utilizan servicios legítimos (DNS, NTP, etc.) para redirigir o amplificar las respuestas hacia la víctima, incrementando el tráfico de forma masiva.",
	},
	{
		id: "daypo-seguridad_093",
		examId: "daypo-seguridad",
		topic: "dos",
		type: "mc",
		points: 1,
		question: "Los ataques Slow HTTP (p. ej. Slowloris) se basan en:",
		options: [
			"A. Enviar peticiones HTTP completas lo más rápido posible para saturar el servidor",
			"B. En fragmentar las conexiones NAT en múltiples puertos",
			"C. En enviar peticiones parciales o muy lentas que mantienen recursos del servidor ocupados, pudiendo colapsarlo",
			"D. En hacer sniffing de las cabeceras HTTP para robar contraseñas",
		],
		correctAnswer: "c",
		explanation:
			"Los ataques Slow HTTP retienen la sesión abierta al servidor enviando datos muy lentamente (cabeceras, cuerpo del mensaje…), consumiendo recursos y pudiendo generar un DoS.",
	},
	{
		id: "daypo-seguridad_094",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿En qué tipo de redes resulta más sencillo realizar un sniffing generalizado sin tener que realizar ataques adicionales?",
		options: [
			"A. Redes con switches que utilizan tablas CAM",
			"B. Redes WiFi o medios compartidos",
			"C. Redes VLAN con trunk ports correctamente configurados",
			"D. Redes que utilicen protocolos encriptados a nivel de transporte (TLS)",
		],
		correctAnswer: "b",
		explanation:
			"En redes WiFi (medio compartido) resulta más fácil capturar tráfico de todos los dispositivos (si se está en modo monitor). En redes cableadas con switches, el sniffing de todo el tráfico requiere ataques que rompan el aislamiento por puerto.",
	},
	{
		id: "daypo-seguridad_095",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"En el contexto de VLAN (Virtual LAN), ¿qué ocurre al etiquetar tramas con 802.1Q?",
		options: [
			"A. Se eliminan por completo las direcciones MAC",
			"B. Se inserta una etiqueta (tag) en la trama Ethernet para indicar a qué VLAN pertenece",
			"C. Se transforma la trama a un formato 802.3",
			"D. Se fuerza el cifrado a nivel de capa 2 para cada VLAN",
		],
		correctAnswer: "b",
		explanation:
			"El tagging 802.1Q añade un campo adicional a la trama Ethernet para indicar la VLAN a la que corresponde el tráfico.",
	},
	{
		id: "daypo-seguridad_096",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿Qué se entiende por VLAN hopping?",
		options: [
			"A. Cambiar de VLAN automáticamente si hay una congestión",
			"B. Permitir a los usuarios saltar entre redes inalámbricas sin autenticación",
			"C. Un ataque en el que alguien desde una VLAN accede a otra VLAN no autorizada",
			"D. Una técnica de cifrado que aísla VLANs en un switch",
		],
		correctAnswer: "c",
		explanation:
			"VLAN hopping permite a un atacante “saltar” o acceder a otra VLAN distinta de la asignada, vulnerando el aislamiento entre VLANs.",
	},
	{
		id: "daypo-seguridad_097",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"En el ataque de Double Tagging (relacionado con 802.1Q), ¿cuál es la técnica básica?",
		options: [
			"A. Permitir dos dispositivos con la misma MAC en puertos troncales",
			"B. Incluir dos etiquetas VLAN consecutivas para engañar al switch y reenviar la trama a otra VLAN",
			"C. Configurar dos IPs en la misma NIC para falsear la red",
			"D. Realizar un reenvío basado en direcciones IPv6 en un puerto VLAN nativo",
		],
		correctAnswer: "b",
		explanation:
			"Double Tagging inserta dos etiquetas VLAN (la primera se procesa y luego la segunda es interpretada erróneamente en el switch destino), posibilitando la inyección en otra VLAN.",
	},
	{
		id: "daypo-seguridad_098",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes no es una recomendación habitual para mitigar el ataque de Double Tagging?",
		options: [
			"A. Cambiar la VLAN nativa en los puertos troncales a una VLAN dedicada no utilizada",
			"B. Deshabilitar la negociación automática (Dynamic Trunking Protocol) en puertos que no se usen como trunk",
			"C. Habilitar DHCP Snooping en todos los puertos",
			"D. Forzar explícitamente un ID de VLAN para evitar la VLAN nativa por defecto (generalmente VLAN 1)",
		],
		correctAnswer: "c",
		explanation:
			"DHCP Snooping protege frente a ataques de DHCP Spoofing, no soluciona Double Tagging. Las otras opciones sí ayudan a mitigar Double Tagging o Switch Spoofing.",
	},
	{
		id: "daypo-seguridad_099",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "El ataque de Switch Spoofing consiste en:",
		options: [
			"A. Convencer al switch de que la MAC del atacante es la misma que la del gateway",
			"B. Cambiar automáticamente la VLAN nativa del puerto a VLAN 1",
			"C. Hacer que el dispositivo atacante “negocie” un trunk con el switch legítimo, obteniendo acceso a múltiples VLAN",
			"D. Utilizar STP para forzar el cambio de ruta en la red",
		],
		correctAnswer: "c",
		explanation:
			"En Switch Spoofing, el atacante configura su NIC para presentarse como un switch, de manera que el switch legítimo le otorga un enlace trunk. Así puede escuchar o inyectar tráfico en múltiples VLAN.",
	},
	{
		id: "daypo-seguridad_100",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿Qué función tiene el protocolo STP (Spanning Tree Protocol)?",
		options: [
			"A. Asegurar la autenticación de los usuarios en un switch",
			"B. Evitar bucles de capa 2 en redes con enlaces redundantes, construyendo una topología de árbol",
			"C. Cifrar tramas Ethernet en modo punto a punto",
			"D. Establecer VLANs dinámicas basadas en MAC",
		],
		correctAnswer: "b",
		explanation:
			"STP (Spanning Tree Protocol) evita bucles físicos en redes con múltiples caminos, bloqueando puertos redundantes para mantener una topología libre de lazos.",
	},
	{
		id: "daypo-seguridad_101",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "En un ataque de Root Bridge Spoofing, el atacante:",
		options: [
			"A. Se hace pasar por el DHCP principal para asignar IPs falsas",
			"B. Inyesta tramas cifradas en la VLAN nativa",
			"C. Manipula las BPDU para que el switch del atacante sea visto como la raíz (Root Bridge), centralizando el tráfico a su favor",
			"D. Roba las contraseñas mediante fuerza bruta de Telnet",
		],
		correctAnswer: "c",
		explanation:
			"El Root Bridge Spoofing consigue que el switch atacante “gane” la elección del puente raíz, forzando que el tráfico pase a través de él, facilitando la intercepción.",
	},
	{
		id: "daypo-seguridad_102",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿Para qué sirve BPDU Guard en switches?",
		options: [
			"A. Para cifrar los BPDU en tránsito",
			"B. Para desactivar automáticamente un puerto al recibir tramas BPDU inesperadas, protegiendo frente a ataques STP",
			"C. Para cambiar la VLAN nativa por defecto",
			"D. Para permitir a los clientes configurar sus propias VLAN de forma segura",
		],
		correctAnswer: "b",
		explanation:
			"BPDU Guard desactiva el puerto (lo pasa a “error-disable”) si detecta BPDUs en un puerto que se asume no debe hablar STP (por ejemplo, puertos de acceso), evitando manipulación STP.",
	},
	{
		id: "daypo-seguridad_103",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes no es una funcionalidad de la herramienta Yersinia?",
		options: [
			"A. Realizar ataques a protocolos de capa 2 (STP, DTP, VTP…)",
			"B. Explotar vulnerabilidades en DHCP y 802.1Q",
			"C. Montar un IDS/IPS en modo inline para bloquear intrusiones",
			"D. Realizar ataques de MAC Flooding para forzar al switch a comportarse como un hub",
		],
		correctAnswer: "c",
		explanation:
			"Yersinia se centra en explotar vulnerabilidades a nivel de protocolos de capa 2 (STP, VLAN, DHCP, etc.). No es un sistema de prevención/detección de intrusiones; no actúa como IDS/IPS.",
	},
	{
		id: "daypo-seguridad_104",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"En Port Stealing, se aprovechan debilidades en la tabla CAM del switch para:",
		options: [
			"A. Redirigir tráfico destinado a otra MAC hacia el puerto del atacante",
			"B. Crear un trunk dinámico con la VLAN nativa",
			"C. Saltarse la autenticación 802.1X",
			"D. Borrar registros DHCP en los dispositivos de la red",
		],
		correctAnswer: "a",
		explanation:
			"Con Port Stealing, el atacante inunda o manipula la tabla CAM para que el switch reenvíe tráfico (destinado a otra MAC) hacia el puerto del atacante.",
	},
	{
		id: "daypo-seguridad_105",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Qué medida ofrece Port Security para limitar la manipulación de la tabla MAC de un switch?",
		options: [
			"A. Bloquear tráfico HTTP que no esté cifrado",
			"B. Limitar el número o el conjunto de direcciones MAC permitidas en un puerto",
			"C. Configurar VLANs dinámicas según la dirección IP",
			"D. Forzar a que todas las tramas ARP se ignoren en ese puerto",
		],
		correctAnswer: "b",
		explanation:
			"Restringir las direcciones MAC admitidas por puerto ayuda a mitigar el agotamiento y la manipulación de la tabla MAC.",
	},
	{
		id: "daypo-seguridad_106",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"La característica de Port Mirroring (o SPAN) en un switch permite:",
		options: [
			"A. Bloquear todo tráfico broadcast",
			"B. Configurar de forma automática puertos troncales",
			"C. Clonar el tráfico de uno o varios puertos a otro puerto para análisis (IDS, sniffing)",
			"D. Cambiar la VLAN nativa automáticamente cada 10 minutos",
		],
		correctAnswer: "c",
		explanation:
			"Port Mirroring / SPAN copia el tráfico de uno o varios puertos (o VLAN) hacia un puerto designado, con fines de monitoreo o análisis.",
	},
	{
		id: "daypo-seguridad_107",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Qué ataque pretende asignar direcciones IP maliciosas a los clientes de la red para interceptar tráfico?",
		options: [
			"A. ARP Flooding",
			"B. DHCP Spoofing",
			"C. DNS Sec Overloading",
			"D. NDP Storm",
		],
		correctAnswer: "b",
		explanation:
			"DHCP Spoofing hace que el atacante ofrezca IPs y gateways falsos a los clientes, derivando el tráfico por su equipo para interceptación o manipulación.",
	},
	{
		id: "daypo-seguridad_108",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "DHCP Snooping es una medida de seguridad para:",
		options: [
			"A. Garantizar la existencia de un Root Bridge único",
			"B. Validar y filtrar mensajes DHCP en puertos de switch, confiando solo en el verdadero servidor DHCP",
			"C. Convertir un switch en hub cuando no reconozca las MACs",
			"D. Filtrar BPDUs inesperadas",
		],
		correctAnswer: "b",
		explanation:
			"DHCP Snooping marca como “trusted” el puerto donde está el servidor DHCP legítimo y descarta paquetes DHCP en puertos no confiables, evitando DHCP Spoofing.",
	},
	{
		id: "daypo-seguridad_109",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿En qué consiste un ataque de ARP Spoofing?",
		options: [
			"A. Suplantar la IP del servidor DNS para redirigir peticiones",
			"B. Inundar la red con tramas STP para convertirse en Root Bridge",
			"C. Enviar respuestas ARP falsas para asociar la IP de una víctima al MAC del atacante",
			"D. Configurar un trunk automático con VLAN nativa",
		],
		correctAnswer: "c",
		explanation:
			"En ARP Spoofing, el atacante engaña a la tabla ARP de las víctimas, haciendo que asocien el MAC del atacante con la IP de otro host (generalmente el gateway), logrando un MITM.",
	},
	{
		id: "daypo-seguridad_110",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "La herramienta ArpON se utiliza para:",
		options: [
			"A. Bloquear el protocolo DHCP en redes inalámbricas",
			"B. Implementar un servidor proxy DNS y filtrar solicitudes",
			"C. Proteger la resolución ARP (en IPv4) de ataques de suplantación, tanto en redes estáticas (SARPI) como dinámicas (DARPI)",
			"D. Convertir BPDU en tramas cifradas",
		],
		correctAnswer: "c",
		explanation:
			"ArpON (ARP handler Inspection) protege frente a ARP Spoofing en distintos modos (estático, dinámico e híbrido) según la configuración de la red.",
	},
	{
		id: "daypo-seguridad_111",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto HTTP:",
		options: ["A. 80", "B. 443", "C. 25", "D. 53"],
		correctAnswer: "a",
	},
	{
		id: "daypo-seguridad_112",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "¿Qué puerto usa HTTPS por defecto?",
		options: ["A. 443", "B. 80", "C. 53", "D. 22"],
		correctAnswer: "a",
	},
	{
		id: "daypo-seguridad_113",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto FTP",
		options: ["A. 21", "B. 22", "C. 23", "D. 25"],
		correctAnswer: "a",
	},
	{
		id: "daypo-seguridad_114",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto SSH",
		options: ["A. 21", "B. 22", "C. 23", "D. 25"],
		correctAnswer: "b",
	},
	{
		id: "daypo-seguridad_115",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto TELNET",
		options: ["A. 21", "B. 22", "C. 23", "D. 25"],
		correctAnswer: "c",
	},
	{
		id: "daypo-seguridad_116",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto SMTP",
		options: ["A. 21", "B. 22", "C. 23", "D. 25"],
		correctAnswer: "d",
	},
	{
		id: "daypo-seguridad_117",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto DNS",
		options: ["A. 80", "B. 53", "C. 514", "D. 4000"],
		correctAnswer: "b",
	},
	{
		id: "daypo-seguridad_118",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto SYSLOG",
		options: ["A. 53", "B. 514", "C. 80", "D. 23"],
		correctAnswer: "b",
	},
	{
		id: "daypo-seguridad_119",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto NX (No Machine)",
		options: ["A. 4000", "B. 514", "C. 22", "D. 443"],
		correctAnswer: "a",
	},
	{
		id: "daypo-seguridad_120",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Puerto NTP",
		options: ["A. 123", "B. 67", "C. 53", "D. 68"],
		correctAnswer: "a",
	},
	{
		id: "daypo-seguridad_121",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "¿Qué puerto UDP utiliza el servidor DHCPv4?",
		options: ["A. 123", "B. 67", "C. 53", "D. 68"],
		correctAnswer: "b",
	},
	{
		id: "daypo-seguridad_123",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "¿Qué puerto UDP utiliza el cliente DHCPv4?",
		options: ["A. 123", "B. 67", "C. 53", "D. 68"],
		correctAnswer: "d",
	},
	{
		id: "daypo-seguridad_124",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"En redes IPv6, el protocolo NDP (Neighbor Discovery Protocol) cumple el papel que en IPv4 hace ARP. ¿Qué herramienta se menciona para “spoofear” NDP?",
		options: ["A. parasite6", "B. Yersinia", "C. ArpON", "D. DNSenum"],
		correctAnswer: "a",
		explanation:
			"parasite6 (parte de la suite thc-ipv6) permite realizar ataques de suplantación de identidad en NDP (equivalente a ARP Spoofing, pero en IPv6).",
	},
	{
		id: "daypo-seguridad_125",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿Cuál es la finalidad de DNS Spoofing?",
		options: [
			"A. Inundar con paquetes STP la red para forzar un reinicio",
			"B. Enviar respuestas DNS falsas que redirigen a un dominio o IP controlada por el atacante",
			"C. Cambiar la VLAN nativa del puerto de acceso a VLAN 1",
			"D. Ajustar TTLs de la tabla ARP",
		],
		correctAnswer: "b",
		explanation:
			"Con DNS Spoofing, el atacante responde con direcciones IP falsas a las consultas DNS, redirigiendo tráfico web o de otros protocolos a un servidor fraudulento.",
	},
	{
		id: "daypo-seguridad_126",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "DNSSec aporta:",
		options: [
			"A. Cifrado completo de toda la sesión DNS a nivel de transporte",
			"B. Garantía de integridad y autenticidad de las respuestas DNS mediante firmas digitales",
			"C. Filtrado basado en MAC para resolver nombres de dominio",
			"D. Inyección de VLAN tagging en el servidor DNS",
		],
		correctAnswer: "b",
		explanation:
			"DNSSec añade firmas digitales (basadas en criptografía asimétrica) para validar la autenticidad de las respuestas DNS y prevenir la inyección de respuestas falsas.",
	},
	{
		id: "daypo-seguridad_127",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Qué protocolo cifra las consultas y respuestas DNS para aumentar la privacidad frente a escuchas en la red?",
		options: [
			"A. DNSSec",
			"B. DoT (DNS over TLS)",
			"C. DHCP Snooping",
			"D. NDP",
		],
		correctAnswer: "b",
		explanation:
			"DoT (DNS over TLS) encapsula el tráfico DNS en una conexión TLS, impidiendo que terceros puedan ver o manipular las consultas con facilidad.",
	},
	{
		id: "daypo-seguridad_128",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question: "El término Site-Sacking en el temario se relaciona con:",
		options: [
			"A. Manipular la configuración de VLAN a nivel del servidor",
			"B. Explotar o modificar sitios web (o sus cookies/tokens) con fines no autorizados",
			"C. Generar un ataque de inundación en un servidor web",
			"D. Conectar un SIEM para monitorear la red",
		],
		correctAnswer: "b",
		explanation:
			"Site-Sacking trata de la explotación de sitios web, a menudo aprovechándose de cookies, tokens o sesiones para manipular y obtener acceso no autorizado.",
	},
	{
		id: "daypo-seguridad_129",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"HTML5 incorpora un nuevo mecanismo de almacenamiento en el navegador llamado Web Storage. ¿Cuál de las siguientes opciones describe mejor sus dos modalidades?",
		options: [
			"A. Named Storage y Key-Value Storage",
			"B. Static Storage y Dynamic Storage",
			"C. Session Storage y Local Storage",
			"D. Secure Storage y Unsecure Storage",
		],
		correctAnswer: "c",
		explanation:
			"HTML5 Web Storage se compone de Session Storage (datos válidos durante la sesión) y Local Storage (datos persistentes incluso tras cerrar el navegador).",
	},
	{
		id: "daypo-seguridad_130",
		examId: "daypo-seguridad",
		topic: "fundamentos",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la diferencia principal entre Session Storage y Local Storage en HTML5?",
		options: [
			"A. Session Storage se cifra con AES y Local Storage no",
			"B. Session Storage expira cuando se cierra la pestaña o navegador, mientras Local Storage se conserva hasta ser limpiado",
			"C. Local Storage solo sirve para guardar contraseñas, Session Storage para cookies",
			"D. No hay diferencias, son exactamente lo mismo",
		],
		correctAnswer: "b",
		explanation:
			"Session Storage dura mientras esté abierta la pestaña o sesión del navegador. Local Storage permanece hasta que el usuario o la web lo borre.",
	},
	{
		id: "daypo-seguridad_131",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Un SIEM se encarga de:",
		options: [
			"A. Centralizar, correlacionar y analizar eventos de seguridad procedentes de múltiples fuentes para detectar amenazas",
			"B. Desplegar VLANs en distintas sedes y corporaciones",
			"C. Realizar copias de seguridad diarias en la nube",
			"D. Bloquear automáticamente cualquier ataque de fuerza bruta con contraseñas",
		],
		correctAnswer: "a",
		explanation:
			"El SIEM recopila logs y eventos de diversas fuentes (firewalls, sistemas, aplicaciones), los correlaciona y busca patrones de amenazas.",
	},
	{
		id: "daypo-seguridad_132",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "El ataque SSLStrip (o HTTS) consiste en:",
		options: [
			"A. Forzar la inserción de una etiqueta VLAN doble para confundir el servidor HTTPS",
			"B. Interceptar la conexión HTTPS y degradarla a HTTP en la comunicación cliente, de modo que el usuario crea estar en HTTPS mientras el atacante lee el tráfico en claro",
			"C. Establecer un túnel DNS sobre TLS para robar credenciales",
			"D. Crear un servidor DHCP fantasma que desactive SSL",
		],
		correctAnswer: "b",
		explanation:
			"SSLStrip elimina (o “desviste”) la capa HTTPS. El cliente acaba navegando en HTTP creyendo que es HTTPS, mientras el atacante intercepta y ve el tráfico en texto plano.",
	},
	{
		id: "daypo-seguridad_133",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"Para contrarrestar SSLStrip, se utiliza principalmente la cabecera:",
		options: [
			"A. Strict-Transport-Security (HSTS)",
			"B. X-Frame-Options",
			"C. Content-Security-Policy (CSP)",
			"D. Access-Control-Allow-Origin",
		],
		correctAnswer: "a",
		explanation:
			"HSTS (HTTP Strict Transport Security) obliga al navegador a usar HTTPS siempre que se conecte a ese dominio, evitando degradaciones a HTTP.",
	},
	{
		id: "daypo-seguridad_134",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Qué herramienta se menciona en el temario como sucesora o mejora de Ettercap para realizar MITM?",
		options: ["A. Yersinia", "B. Bettercap", "C. Hydra", "D. Wireshark"],
		correctAnswer: "b",
		explanation:
			"Bettercap es una evolución moderna de Ettercap, ofreciendo más funcionalidades y facilidad para ejecutar ataques de tipo MITM.",
	},
	{
		id: "daypo-seguridad_135",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes no corresponde a una protección frente a ARP Spoofing o DHCP Spoofing mencionada en el temario?",
		options: [
			"A. DHCP Snooping en los puertos de confianza",
			"B. ArpON (SARPI/DARPI/HARPI)",
			"C. DNSSec",
			"D. Reservar direcciones IP en el router para cada MAC",
		],
		correctAnswer: "c",
		explanation:
			"DNSSec protege la resolución DNS, no evita ARP Spoofing ni DHCP Spoofing. Las otras opciones sí se relacionan con protecciones en capa 2/3.",
	},
	{
		id: "daypo-seguridad_136",
		examId: "daypo-seguridad",
		topic: "sniffing",
		type: "mc",
		points: 1,
		question: "¿Qué describe mejor la función de HSTS?",
		options: [
			"A. Es una extensión VLAN para marcar el tráfico HTTPS",
			"B. Estándar de cifrado para DNS y direcciones IP",
			"C. Indica al navegador que utilice HTTPS para conectarse a un host con una política HSTS activa",
			"D. Un sistema para secuenciar la negociación de NAT",
		],
		correctAnswer: "c",
		explanation:
			"El navegador que conoce una política HSTS activa actualiza a HTTPS las solicitudes HTTP para ese host antes de enviarlas.",
	},
	{
		id: "daypo-seguridad_137",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"Dentro del cifrado asimétrico, ¿qué rol desempeña la clave privada?",
		options: [
			"A. Es la clave que todos conocen y se comparte libremente",
			"B. Sirve para cifrar mensajes que deben ser leídos por cualquiera",
			"C. Debe permanecer secreta y sirve para descifrar mensajes cifrados con la clave pública",
			"D. Se usa para multiplexar tráfico en un firewall stateful",
		],
		correctAnswer: "c",
		explanation:
			"En cifrado asimétrico, la clave privada es secreta. Cuando alguien cifra datos con la clave pública de un destinatario, solo la clave privada del destinatario puede descifrarlo.",
	},
	{
		id: "daypo-seguridad_138",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"¿Cómo se verifica una firma digital generada con la clave privada del emisor?",
		options: [
			"A. Solo el emisor puede leer el mensaje cifrado",
			"B. Comprobando que el mensaje esté cifrado",
			"C. Utilizando la clave pública del emisor para verificar la firma sobre el mensaje",
			"D. El uso de firma digital se vuelve innecesario",
		],
		correctAnswer: "c",
		explanation:
			"El emisor crea la firma con su clave privada. El verificador usa la clave pública del emisor y comprueba la firma sobre el mensaje para detectar cambios y autenticarlo.",
	},
	{
		id: "daypo-seguridad_139",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question: "¿Qué propiedad no aporta por sí sola una firma digital?",
		options: [
			"A. Autenticidad",
			"B. Integridad",
			"C. No repudio",
			"D. Confidencialidad total",
		],
		correctAnswer: "d",
		explanation:
			"La firma permite comprobar la autenticidad y la integridad y puede servir como evidencia de autoría. La confidencialidad requiere un mecanismo de cifrado independiente.",
	},
	{
		id: "daypo-seguridad_140",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"Al hablar de cifrados por bloques como DES o AES, nos referimos a algoritmos que:",
		options: [
			"A. Cifran bit a bit en tiempo real",
			"B. Procesan bloques (típicamente de 64 o 128 bits) y no flujos continuos",
			"C. Solo se usan con criptografía asimétrica",
			"D. Emplean la clave pública y privada simultáneamente",
		],
		correctAnswer: "b",
		explanation:
			"Los cifradores por bloques (block ciphers) operan en bloques de bits fijos. Ejemplos: DES (64 bits de bloque), AES (128 bits de bloque).",
	},
	{
		id: "daypo-seguridad_141",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"Un ejemplo de cifrador por flujo (stream cipher) mencionado en el temario es:",
		options: ["A. AES", "B. DES", "C. RC4", "D. RSA"],
		correctAnswer: "c",
		explanation:
			"RC4 es un cifrador por flujo, mientras que DES y AES son cifradores por bloque, y RSA es un cifrado asimétrico.",
	},
	{
		id: "daypo-seguridad_142",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"¿Qué mecanismo no es propio de la entidad certificadora (CA) en el proceso de emisión de certificados?",
		options: [
			"A. Validar que la clave pública realmente pertenece a quien dice ser su propietario",
			"B. Firmar digitalmente el certificado para que los navegadores confíen en él",
			"C. Compartir la clave privada del servidor con otros usuarios de la red",
			"D. Registrar formalmente la identidad del solicitante",
		],
		correctAnswer: "c",
		explanation:
			"Una CA no comparte la clave privada del servidor; la CA certifica la clave pública y firma el certificado. La clave privada es un secreto que el servidor nunca entrega.",
	},
	{
		id: "daypo-seguridad_143",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"¿Qué comprueba el cliente HTTPS al validar la identidad del servidor mediante su certificado?",
		options: [
			"A. Que el nombre del dominio coincida con la IP del servidor",
			"B. Que la cadena de certificación sea válida y que el certificado corresponda al nombre solicitado",
			"C. Que el servidor habilite NAT y reenvíe el puerto 443",
			"D. Que el servidor no use cifradores por flujo en la conexión",
		],
		correctAnswer: "b",
		explanation:
			"El cliente valida la cadena hasta una raíz de confianza, el periodo de validez y la coincidencia del identificador solicitado con el certificado. Para nombres DNS se usa una entrada DNS en Subject Alternative Name.",
	},
	{
		id: "daypo-seguridad_144",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"En iptables, ¿qué cadena procesa paquetes entrantes antes de la decisión de encaminamiento?",
		options: ["A. POSTROUTING", "B. FORWARD", "C. PREROUTING", "D. OUTPUT"],
		correctAnswer: "c",
		explanation:
			"PREROUTING se recorre antes de decidir si el tráfico se entrega localmente o se reenvía.",
	},
	{
		id: "daypo-seguridad_145",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"Para el primer paquete de una conexión IPv4 reenviada por iptables, ¿en qué orden se aplican mangle (PREROUTING), nat para DNAT (PREROUTING) y filter (FORWARD)?",
		options: [
			"A. Filter -> Mangle -> NAT",
			"B. Mangle -> NAT -> Filter",
			"C. NAT -> Filter -> Raw",
			"D. Raw -> Filter -> Mangle",
		],
		correctAnswer: "b",
		explanation:
			"En PREROUTING, mangle se ejecuta antes del NAT de destino. La decisión de encaminamiento ocurre después y filter evalúa FORWARD para el tráfico reenviado.",
	},
	{
		id: "daypo-seguridad_146",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "La tabla Filter en iptables está dedicada principalmente a:",
		options: [
			"A. Modificar campos de la cabecera IP",
			"B. Traducir direcciones (NAT)",
			"C. Manejar el tráfico estándar (INPUT, FORWARD, OUTPUT) aplicando reglas de ACCEPT, DROP, etc.",
			"D. Ajustar parámetros de QoS (Quality of Service)",
		],
		correctAnswer: "c",
		explanation:
			"La tabla Filter gestiona el filtrado clásico de paquetes (INPUT, OUTPUT, FORWARD) y decide si se aceptan, rechazan o se registran.",
	},
	{
		id: "daypo-seguridad_147",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"Si queremos cambiar campos del paquete (p. ej., TTL), aplicar marcados o modificar QoS, ¿qué tabla de iptables utilizamos?",
		options: ["A. Filter", "B. NAT", "C. Raw", "D. Mangle"],
		correctAnswer: "d",
		explanation:
			"La tabla Mangle se emplea para modificaciones avanzadas (QoS, TTL, TOS, etc.) en el paquete.",
	},
	{
		id: "daypo-seguridad_148",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué cadena se utiliza para procesar el tráfico que atraviesa el sistema (no destinado localmente ni originado localmente) en iptables?",
		options: ["A. OUTPUT", "B. INPUT", "C. FORWARD", "D. POSTROUTING"],
		correctAnswer: "c",
		explanation:
			"La cadena FORWARD maneja el tráfico que pasa por el sistema enrutándolo de una interfaz a otra, sin que se consuma localmente.",
	},
	{
		id: "daypo-seguridad_149",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de estas operaciones de iptables (parámetro de línea de comandos) se usa para agregar (append) una nueva regla al final de la cadena?",
		options: ["A. -I", "B. -A", "C. -D", "D. -L"],
		correctAnswer: "b",
		explanation:
			"-A (append) añade la regla al final de la cadena indicada; -I (insert) la inserta al principio o en una posición específica, -D elimina reglas, -L lista reglas.",
	},
	{
		id: "daypo-seguridad_150",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "La acción LOG en iptables:",
		options: [
			"A. Acepta el paquete y además lo registra",
			"B. No finaliza el procesamiento de la regla; tras hacer LOG, se continúa con la siguiente",
			"C. Destruye el paquete en la capa de enlace",
			"D. Redirige el tráfico a un servicio NAT",
		],
		correctAnswer: "b",
		explanation:
			"Con LOG, iptables registra la información del paquete (en syslog u otro) y luego pasa a la siguiente regla de la cadena, sin interrumpir la cadena.",
	},
	{
		id: "daypo-seguridad_151",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "En una configuración permisiva de iptables:",
		options: [
			"A. Se acepta todo por defecto y se añaden reglas para bloquear o registrar tráfico concreto",
			"B. Se rechaza todo el tráfico por defecto y se añaden excepciones de paso",
			"C. Se encripta el tráfico automáticamente",
			"D. Se configura NAT dinámico en todos los puertos",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-seguridad_152",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué implica establecer la política por defecto de la cadena INPUT en DROP?",
		options: [
			"A. Todo tráfico que no coincida con ninguna regla explícita se descarta",
			"B. Se aceptan todos los paquetes entrantes por defecto",
			"C. Se realiza NAT automático en los paquetes entrantes",
			"D. Solo se permite el protocolo ICMP",
		],
		correctAnswer: "a",
		explanation:
			"Con la política DROP, cualquier paquete que no encaje en una regla de ACCEPT o que no sea una excepción, se descarta.",
	},
	{
		id: "daypo-seguridad_153",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Un firewall stateless difiere de uno stateful en que:",
		options: [
			"A. El stateless tiene en cuenta la fase de la conexión (NEW, ESTABLISHED, etc.)",
			"B. El firewall stateless decide a partir de cada paquete sin conservar el estado de la conexión",
			"C. El stateless no existe en Linux",
			"D. El stateful carece de tablas NAT",
		],
		correctAnswer: "b",
		explanation:
			"Un firewall stateless evalúa los campos de cada paquete por separado. Un firewall stateful también puede usar el estado de la conexión.",
	},
	{
		id: "daypo-seguridad_154",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Con el módulo connlimit en iptables, podríamos:",
		options: [
			"A. Limitar el tamaño de los paquetes en una conexión",
			"B. Permitir máximo 3 conexiones simultáneas por IP de origen",
			"C. Registrar los paquetes pero no bloquearlos",
			"D. Cifrar automáticamente las sesiones HTTP",
		],
		correctAnswer: "b",
		explanation:
			"connlimit se usa para restringir el número de conexiones establecidas desde una IP, p.ej. --connlimit-upto o --connlimit-above.",
	},
	{
		id: "daypo-seguridad_155",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "El parámetro --connlimit-mask RANGO sirve para:",
		options: [
			"A. Cambiar la longitud de la clave simétrica",
			"B. Aplicar la limitación de conexiones a subredes (definidas por la máscara) en lugar de a una sola IP",
			"C. Forzar NAT en la IP original",
			"D. Asignar un nombre a la tabla de firewall",
		],
		correctAnswer: "b",
		explanation:
			"--connlimit-mask permite agrupar las direcciones en una subred para que la limitación de conexiones se aplique colectivamente a esa red.",
	},
	{
		id: "daypo-seguridad_156",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué estado no se considera en el seguimiento de conexiones (conntrack) en iptables?",
		options: ["A. NEW", "B. ESTABLISHED", "C. RELATED", "D. SECURE"],
		correctAnswer: "d",
		explanation:
			"Los estados típicos son NEW, ESTABLISHED, RELATED, INVALID. El estado “SECURE” no forma parte estándar del seguimiento de conexiones.",
	},
	{
		id: "daypo-seguridad_157",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "Con la opción -m recent (módulo recent) en iptables, podemos:",
		options: [
			"A. Limitar el número de mensajes LOG que se generan",
			"B. Restringir la tasa de conexiones en un periodo de tiempo (p.ej. 3 conexiones en 60 segundos)",
			"C. Capturar claves privadas en el firewall",
			"D. Forzar la verificación de certificados SSL",
		],
		correctAnswer: "b",
		explanation:
			"El módulo recent permite examinar cuántas conexiones o paquetes provienen de una IP en una ventana de tiempo y bloquear si se excede un cierto umbral.",
	},
	{
		id: "daypo-seguridad_158",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "La directiva --limit-burst N en iptables:",
		options: [
			"A. Hace un borrado seguro de logs antiguos",
			"B. Permite un número inicial de sucesos (p.ej., logs) sin limitación, antes de aplicar la tasa de --limit",
			"C. Bloquea las conexiones que superen N bytes",
			"D. Aplica cifrado AES para las reglas",
		],
		correctAnswer: "b",
		explanation:
			"Con limit + limit-burst, iptables deja pasar un “estallido” inicial de N eventos antes de aplicar la tasa límite de logs o de tráfico.",
	},
	{
		id: "daypo-seguridad_159",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"En un firewall stateful corporativo, las reglas habituales incluirán:",
		options: [
			"A. Rechazar todo tráfico NEW, permitir solamente ESTABLISHED",
			"B. Permitir NEW en los puertos estrictamente necesarios (ej. SSH, HTTP/HTTPS) y permitir ESTABLISHED/RELATED",
			"C. Permitir todos los puertos en modo permisión total",
			"D. No filtrar nada y delegar todo a NAT",
		],
		correctAnswer: "b",
		explanation:
			"Es práctica común en entornos corporativos tener una política restrictiva por defecto y permitir conexiones NEW en puertos concretos, además de permitir el paso de tráfico ESTABLISHED o RELATED.",
	},
	{
		id: "daypo-seguridad_160",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"En un protocolo que verifica la posesión de la clave privada del servidor, ¿qué consigue por sí sola una copia de su clave pública?",
		options: [
			"A. Otro servidor (Servidor2) puede copiar la clave pública y hacerse pasar por él",
			"B. Permite verificar la prueba del servidor, pero no generar una prueba válida en su nombre",
			"C. Todos los clientes pierden acceso a la clave pública",
			"D. Se rompe la compatibilidad con NAT",
		],
		correctAnswer: "b",
		explanation:
			"La clave pública permite verificar una prueba criptográfica. Durante la autenticación, el cliente también debe comprobar que esa clave corresponde al servidor al que se conecta.",
	},
	{
		id: "daypo-seguridad_161",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"Al cifrar un mensaje con la clave pública del destinatario, conseguimos:",
		options: [
			"A. Autenticidad de quien envía el mensaje",
			"B. Confidencialidad, pues solo el destinatario puede descifrarlo con su clave privada",
			"C. Que cualquiera pueda descifrar el mensaje",
			"D. No repudio automático",
		],
		correctAnswer: "b",
		explanation:
			"Cuando se cifra con la clave pública del destinatario, solo la correspondiente clave privada del destinatario puede descifrarlo (confidencialidad).",
	},
	{
		id: "daypo-seguridad_162",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question:
			"¿Por qué en muchos escenarios se combinan cifrado simétrico y asimétrico?",
		options: [
			"A. El cifrado asimétrico es más rápido que el simétrico para grandes volúmenes de datos",
			"B. El cifrado simétrico no puede firmar digitalmente",
			"C. El cifrado asimétrico se usa para intercambiar la clave simétrica de forma segura, y luego se emplea la simétrica para alto rendimiento",
			"D. Se necesita ambos para habilitar NAT y reenvío de puertos en el firewall",
		],
		correctAnswer: "c",
		explanation:
			"Lo habitual es usar asimétrico (más lento) para negociar la clave simétrica y así conseguir un canal seguro. Luego se aplica cifrado simétrico (más rápido) para la transmisión de datos.",
	},
	{
		id: "daypo-seguridad_163",
		examId: "daypo-seguridad",
		topic: "certificadoras",
		type: "mc",
		points: 1,
		question: "¿Cuál de los siguientes no es un cifrado asimétrico?",
		options: ["A. RSA", "B. ECC", "C. AES", "D. ElGamal"],
		correctAnswer: "c",
		explanation:
			"AES es un algoritmo simétrico por bloques. RSA, ECC y ElGamal son algoritmos asimétricos.",
	},
	{
		id: "daypo-seguridad_164",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question: "En iptables, la cadena POSTROUTING se aplica:",
		options: [
			"A. A los paquetes que ya tienen decidida su ruta de salida, antes de abandonar el equipo",
			"B. A los paquetes que llegan con una clave pública adjunta",
			"C. A las respuestas HTTP",
			"D. A las conexiones SSH previa autenticación",
		],
		correctAnswer: "a",
		explanation:
			"En iptables, POSTROUTING maneja los paquetes después de que se decide su ruta, antes de que salgan por la interfaz correspondiente (ideal para NAT saliente).",
	},
	{
		id: "daypo-seguridad_165",
		examId: "daypo-seguridad",
		topic: "monitorizacion",
		type: "mc",
		points: 1,
		question:
			"Dentro de la tabla NAT, una regla típica de MASQUERADE se pondría en la cadena:",
		options: ["A. INPUT", "B. POSTROUTING", "C. PREROUTING", "D. FORWARD"],
		correctAnswer: "b",
		explanation:
			"Para enmascarar (masquerade) el tráfico saliente, se usa la cadena POSTROUTING en la tabla NAT, transformando la IP origen a la IP pública del sistema.",
	},
	{
		id: "daypo-legislacion_01",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Por qué se considera necesario crear nuevas normas jurídicas específicas para el Derecho Informático?",
		options: [
			"A. Porque el Derecho Informático regula todo tipo de actividades empresariales, sin excepción.",
			"B. Porque hay un área de delimitación muy imprecisa, lo cual hace difícil la aplicación de normas clásicas.",
			"C. Porque el uso de la tecnología genera áreas novedosas como privacidad de datos, propiedad intelectual digital, e-commerce, etc.",
			"D. Porque el Derecho Informático solo se ocupa de la relación entre el Estado y las empresas.",
		],
		correctAnswer: "c",
		explanation:
			"La tecnología ha generado nuevas áreas que requieren normas específicas (privacidad y datos, propiedad intelectual digital, comercio electrónico, etc.).",
	},
	{
		id: "daypo-legislacion_02",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Según el principio de autorización previa establecido en la Unión Europea:",
		options: [
			"A. Toda persona que desee ser proveedora de servicios digitales debe obtener la autorización de la AEPD.",
			"B. No se puede exigir autorización previa para ser proveedor de servicios digitales en la UE.",
			"C. Solo se exige autorización previa si el servicio digital se relaciona con datos sensibles.",
			"D. Se requiere autorización previa en todos los casos.",
		],
		correctAnswer: "b",
		explanation:
			"El texto indica que en la UE no se puede exigir una autorización previa para ser proveedor de servicios digitales.",
	},
	{
		id: "daypo-legislacion_03",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes afirmaciones define mejor el término “datos personales”?",
		options: [
			"A. Cualquier información en formato digital que se recabe de un usuario.",
			"B. Información que identifica o puede identificar a una persona física, no a una empresa u organización",
			"C. Información sobre la localización geográfica de un dispositivo, sin importar su relación con una persona.",
			"D. Son únicamente los datos relacionados con la salud de una persona.",
		],
		correctAnswer: "b",
		explanation:
			"Por “datos personales” se entiende información que identifica o puede identificar a una persona física.",
	},
	{
		id: "daypo-legislacion_04",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"En la normativa de protección de datos, los llamados “datos anónimos”:",
		options: [
			"A. Se consideran siempre datos personales.",
			"B. Siguen estando protegidos por el RGPD como datos sensibles.",
			"C. No están protegidos por el RGPD porque no se puede reidentificar a la persona.",
			"D. Son ilegales según la normativa europea.",
		],
		correctAnswer: "c",
		explanation:
			"Los datos anónimos, al no permitir la reidentificación de la persona, quedan fuera del ámbito del RGPD.",
	},
	{
		id: "daypo-legislacion_05",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "Respecto a los datos pseudonimizados (seudonimizados):",
		options: [
			"A. No son considerados datos personales en ningún caso.",
			"B. Son datos personales sujetos a las normas de protección, pero con mayor salvaguarda de privacidad.",
			"C. Son datos que han sido completamente anonimizados.",
			"D. Solo se utilizan para la investigación policial.",
		],
		correctAnswer: "b",
		explanation:
			"Los datos pseudonimizados siguen siendo datos personales, aunque están sujetos a medidas adicionales que refuerzan la privacidad.",
	},
	{
		id: "daypo-legislacion_06",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿Cuál de los siguientes se considera un “dato sensible”?",
		options: [
			"A. El nombre y apellidos de una persona.",
			"B. El número de teléfono personal.",
			"C. Datos sobre el origen racial, ideología política o salud.",
			"D. Cualquier dato relacionado con su formación académica.",
		],
		correctAnswer: "c",
		explanation:
			"Los datos relativos a salud, raza, orientación sexual, ideología, etc., se consideran datos sensibles y requieren mayor protección.",
	},
	{
		id: "daypo-legislacion_07",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "El tratamiento de datos personales engloba:",
		options: [
			"A. Solo el proceso automatizado de los datos.",
			"B. Cualquier operación con datos personales, ya sea manual o automatizada.",
			"C. Exclusivamente los procesos de almacenamiento en bases de datos.",
			"D. Únicamente el envío de correos electrónicos.",
		],
		correctAnswer: "b",
		explanation:
			"El tratamiento incluye cualquier operación (recogida, uso, almacenamiento, modificación…) tanto de forma manual como automatizada.",
	},
	{
		id: "daypo-legislacion_08",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿En qué caso NO se aplica la normativa de protección de datos?",
		options: [
			"A. Cuando tratamos datos personales para fines domésticos o personales.",
			"B. Cuando tratamos datos de nuestros empleados en una empresa.",
			"C. Cuando tratamos datos de usuarios de un servicio online.",
			"D. Cuando tratamos datos de clientes en un comercio electrónico.",
		],
		correctAnswer: "a",
		explanation:
			"La normativa no se aplica en el ámbito doméstico o puramente personal.",
	},
	{
		id: "daypo-legislacion_09",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué función desempeña el Delegado de Protección de Datos (DPO o DPD)?",
		options: [
			"A. Decidir los fines y medios del tratamiento de datos.",
			"B. Ejecutar las órdenes del responsable de los datos.",
			"C. Revisar que se cumpla la normativa y asesorar a la entidad, trabajando sin presiones.",
			"D. Autorizar o denegar el tratamiento de datos ante las autoridades.",
		],
		correctAnswer: "c",
		explanation:
			"El DPO actúa como experto independiente que supervisa y asesora en materia de protección de datos.",
	},
	{
		id: "daypo-legislacion_10",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿En cuál de estos casos es obligatorio nombrar un Delegado de Protección de Datos?",
		options: [
			"A. Cuando la empresa tiene menos de 10 trabajadores.",
			"B. Cuando se trate cualquier tipo de datos personales sin excepción.",
			"C. Cuando se trate en gran cantidad datos sensibles o se realice observación habitual y sistemática de muchas personas, o se sea un organismo público.",
			"D. Únicamente cuando lo solicite expresamente la AEPD.",
		],
		correctAnswer: "c",
		explanation:
			"El RGPD exige designar un DPD si es un organismo público, si se monitoriza sistemáticamente a muchas personas o si se tratan gran cantidad de datos sensibles.",
	},
	{
		id: "daypo-legislacion_11",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Quién es la figura que decide para qué y cómo se usan los datos personales en una organización?",
		options: [
			"A. El Delegado de Protección de Datos.",
			"B. El Responsable del tratamiento.",
			"C. El Encargado del tratamiento.",
			"D. La Agencia Española de Protección de Datos.",
		],
		correctAnswer: "b",
		explanation:
			"El Responsable del tratamiento define los fines y medios de la gestión de datos personales.",
	},
	{
		id: "daypo-legislacion_12",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes no es una obligación del Responsable del tratamiento?",
		options: [
			"A. Llevar un registro de las actividades de tratamiento.",
			"B. Avisar a la autoridad de protección de datos si hay brechas de seguridad relevantes.",
			"C. Seguir las instrucciones del Encargado.",
			"D. Proteger los datos con medidas de seguridad adecuadas.",
		],
		correctAnswer: "c",
		explanation:
			"Es el Encargado quien debe seguir las instrucciones del Responsable, no al revés.",
	},
	{
		id: "daypo-legislacion_13",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿Qué obligación tiene el Encargado del tratamiento?",
		options: [
			"A. Decidir los fines del tratamiento de datos personales.",
			"B. Identificar las bases jurídicas que permiten el tratamiento.",
			"C. Llevar un registro de lo que hace con los datos y protegerlos adecuadamente.",
			"D. Supervisar el cumplimiento interno de la normativa de datos en la entidad.",
		],
		correctAnswer: "c",
		explanation:
			"El Encargado lleva un registro de sus operaciones y aplica medidas de seguridad siguiendo las instrucciones del Responsable.",
	},
	{
		id: "daypo-legislacion_14",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "La AEPD y el EDPB (European Data Protection Board):",
		options: [
			"A. No tienen poder sancionador, solo pueden emitir recomendaciones.",
			"B. La AEPD puede imponer multas y el EDPB adopta decisiones vinculantes en determinados conflictos entre autoridades de control.",
			"C. Solo tienen competencias para el asesoramiento a empresas.",
			"D. Solo trabajan a nivel nacional en España.",
		],
		correctAnswer: "b",
		explanation:
			"El artículo 58 del RGPD atribuye potestades correctivas a las autoridades de control. El artículo 65 regula las decisiones vinculantes del EDPB para resolver ciertos conflictos.",
	},
	{
		id: "daypo-legislacion_15",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "El principio de “licitud, lealtad y transparencia” implica:",
		options: [
			"A. Solo la necesidad de obtener el consentimiento cuando se recogen datos.",
			"B. La obligación de informar clara y previamente de la forma en que se tratarán los datos y garantizar su uso legítimo.",
			"C. Que los datos puedan utilizarse para cualquier finalidad que la empresa considere.",
			"D. Que no sea necesario informar de cambios en el tratamiento una vez obtenido el consentimiento inicial.",
		],
		correctAnswer: "b",
		explanation:
			"Incluye informar al usuario con claridad (transparencia), usar los datos de forma justa (lealtad) y con una base legal (licitud).",
	},
	{
		id: "daypo-legislacion_16",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "El principio de “limitación de la finalidad” significa:",
		options: [
			"A. Que los datos solo pueden recopilarse durante un tiempo limitado.",
			"B. Que los datos deben recogerse e inmediatamente eliminarse.",
			"C. Que los datos se deben utilizar exclusivamente para los fines específicos para los que fueron recogidos, salvo excepciones con base legal.",
			"D. Que solo es posible utilizar los datos con fines comerciales.",
		],
		correctAnswer: "c",
		explanation:
			"El uso de los datos debe ceñirse a la finalidad informada; cualquier uso diferente requiere base legal o compatibilidad con la finalidad inicial.",
	},
	{
		id: "daypo-legislacion_17",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "El principio de “minimización de datos” busca:",
		options: [
			"A. Recabar cuantos más datos, mejor, para asegurar la calidad de los tratamientos.",
			"B. Recoger únicamente los datos necesarios para los fines establecidos.",
			"C. Eliminar cualquier tipo de datos personales.",
			"D. Recoger los datos sensibles y descartar el resto.",
		],
		correctAnswer: "b",
		explanation:
			"Se deben pedir solo los datos mínimos imprescindibles para la finalidad del tratamiento.",
	},
	{
		id: "daypo-legislacion_18",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "La “limitación del plazo de conservación” establece que:",
		options: [
			"A. Los datos pueden conservarse indefinidamente si se protegen adecuadamente.",
			"B. Los datos deben destruirse o anonimizarse cuando dejen de ser necesarios para la finalidad original, salvo excepciones legales o de interés público.",
			"C. No es obligatorio fijar un plazo de conservación mientras se notifique a los interesados.",
			"D. Todos los datos deben eliminarse al cumplir un año de almacenamiento.",
		],
		correctAnswer: "b",
		explanation:
			"La ley exige establecer períodos máximos de conservación y destruir/anonimizar los datos cuando ya no sean necesarios.",
	},
	{
		id: "daypo-legislacion_19",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"En caso de producirse una brecha de seguridad que afecte a los datos personales, el Responsable del tratamiento debe:",
		options: [
			"A. No avisar a nadie para evitar alarmas innecesarias.",
			"B. Notificarla a la autoridad competente solo si se ve afectado un número muy grande de personas.",
			"C. Notificar a la autoridad salvo que sea improbable que exista riesgo y comunicarlo a los afectados si hay alto riesgo, conforme al RGPD.",
			"D. Derivar toda la responsabilidad al Encargado.",
		],
		correctAnswer: "c",
		explanation:
			"El artículo 33 exige notificar a la autoridad sin dilación indebida y, de ser posible, dentro de 72 horas desde que se conoce la brecha, salvo si el riesgo es improbable. El artículo 34 exige comunicarla a los afectados sin dilación cuando exista alto riesgo, con las excepciones previstas.",
	},
	{
		id: "daypo-legislacion_20",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"El principio de “responsabilidad proactiva” (accountability) implica que:",
		options: [
			"A. El Responsable solo debe actuar si la autoridad se lo requiere.",
			"B. Se debe cumplir y poder demostrar el cumplimiento de la normativa, adoptando las medidas necesarias por iniciativa propia.",
			"C. El Delegado de Protección de Datos asume toda la responsabilidad legal.",
			"D. El Encargado del tratamiento es quien debe garantizar el cumplimiento y asumir las sanciones.",
		],
		correctAnswer: "b",
		explanation:
			"La responsabilidad proactiva exige al Responsable demostrar que cumple la normativa (RGPD) sin esperar requerimientos externos, tomando medidas concretas para ello.",
	},
	{
		id: "daypo-legislacion_21",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿Qué caracteriza a un sistema de IA según el Reglamento de IA?",
		options: [
			"A. Es un sistema basado en máquinas, con autonomía variable, que infiere a partir de entradas cómo generar resultados capaces de influir en entornos físicos o virtuales.",
			"B. Programas que simplemente recogen datos sin capacidad de modificación.",
			"C. Herramientas que analizan datos, pero sin repercusión en el entorno real.",
			"D. Cualquier aplicación informática, aunque no analice datos.",
		],
		correctAnswer: "a",
		explanation:
			"El artículo 3.1 exige capacidad de inferencia con objetivos explícitos o implícitos. La adaptabilidad tras el despliegue es posible, aunque no obligatoria.",
	},
	{
		id: "daypo-legislacion_22",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿Qué caracteriza a un modelo de IA de uso general (GPAI)?",
		options: [
			"A. Un modelo de IA entrenado con datos muy limitados y tareas muy concretas.",
			"B. Presenta una generalidad considerable y puede realizar de manera competente una amplia variedad de tareas e integrarse en distintos sistemas.",
			"C. Cualquier sistema de IA que esté todavía en investigación y no se haya probado",
			"D. Un software de IA que solo se aplica al reconocimiento de imágenes estáticas.",
		],
		correctAnswer: "b",
		explanation:
			"El artículo 3.63 del Reglamento de IA define GPAI por la generalidad y la variedad de tareas, con independencia de cómo se introduzca en el mercado. La definición excluye modelos dedicados a investigación, desarrollo o prototipado antes de comercializarse.",
	},
	{
		id: "daypo-legislacion_23",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de estas figuras es responsable de garantizar el cumplimiento normativo cuando se importa un modelo de IA a la UE?",
		options: [
			"A. El Responsable del despliegue.",
			"B. El Proveedor de datos.",
			"C. El Representante autorizado.",
			"D. El Distribuidor en el mercado nacional.",
		],
		correctAnswer: "c",
		explanation:
			"El Reglamento exige que haya un Representante que asuma el compromiso de cumplir la normativa cuando el Proveedor no está establecido en la UE.",
	},
	{
		id: "daypo-legislacion_24",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué figura utiliza un sistema de IA bajo su propia autoridad, fuera de una actividad personal no profesional?",
		options: [
			"A. El Proveedor.",
			"B. El Fabricante.",
			"C. El Responsable del despliegue.",
			"D. El AESIA.",
		],
		correctAnswer: "c",
		explanation:
			"El artículo 3.4 del Reglamento de IA denomina responsable del despliegue a quien utiliza un sistema de IA bajo su propia autoridad, salvo en una actividad personal no profesional.",
	},
	{
		id: "daypo-legislacion_25",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de estas funciones corresponde a la Agencia Española de Supervisión de Inteligencia Artificial (AESIA)?",
		options: [
			"A. Definir por sí misma nuevas leyes de IA en cada país de la UE.",
			"B. Supervisar el cumplimiento de la normativa de IA dentro de las competencias que tiene atribuidas.",
			"C. Aprobar directamente todos los modelos GPAI sin intervención de otras autoridades.",
			"D. Centralizar la comercialización de los productos de IA y distribuirlos en Europa.",
		],
		correctAnswer: "b",
		explanation:
			"La AESIA ejerce funciones de supervisión en el ámbito de sus competencias. La evaluación de conformidad de un sistema y la designación de organismos notificados siguen procedimientos y atribuciones específicos.",
	},
	{
		id: "daypo-legislacion_26",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿Para qué sirven los “sandboxes” dentro de la normativa de IA?",
		options: [
			"A. Para lanzar nuevas aplicaciones a gran escala sin supervisión.",
			"B. Para probar sistemas de IA en entornos reales sin ningún control.",
			"C. Para desarrollar y testar sistemas de IA en un entorno seguro y supervisado antes de su despliegue.",
			"D. Para comercializar productos de IA directamente al público sin tener la autorización previa.",
		],
		correctAnswer: "c",
		explanation:
			"Los sandboxes son entornos controlados y seguros donde se pueden probar sistemas de IA, reduciendo riesgos y fomentando la innovación responsable.",
	},
	{
		id: "daypo-legislacion_27",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "El ámbito de aplicación espacial del Reglamento de IA incluye:",
		options: [
			"A. Solamente los sistemas de IA desarrollados en la UE, no importados.",
			"B. Todos los sistemas de IA, se usen o no en el territorio de la UE.",
			"C. A proveedores no establecidos en la UE únicamente cuando el modelo no esté entrenado en datos europeos.",
			"D. A proveedores y responsables de despliegue si introducen o utilizan la IA en la UE, o si sus outputs se usan en la UE.",
		],
		correctAnswer: "d",
		explanation:
			"La normativa se aplica a cualquier sistema de IA cuyo uso o efectos tengan lugar en la UE, independientemente de dónde se haya desarrollado.",
	},
	{
		id: "daypo-legislacion_28",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿En cuál de los siguientes supuestos se considera excluida la aplicación del Reglamento de IA?",
		options: [
			"A. Cuando el sistema de IA sea puramente experimental y solo se use en un laboratorio sin fines comerciales.",
			"B. Cuando se busque comercializar el sistema en la UE bajo una marca específica.",
			"C. Cuando un individuo desee usar un modelo de IA para fines empresariales en su propia oficina.",
			"D. Cuando el proveedor está establecido fuera de la UE y carece de Representante.",
		],
		correctAnswer: "a",
		explanation:
			"El Reglamento tiene excepciones para la investigación o el uso personal, siempre y cuando no exista finalidad comercial ni haya un despliegue abierto.",
	},
	{
		id: "daypo-legislacion_29",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Según la clasificación del riesgo de un sistema de IA, ¿qué nivel de riesgo se considera prohibido por atentar contra los derechos fundamentales de la UE?",
		options: [
			"A. Nivel alto.",
			"B. Nivel de transparencia.",
			"C. Nivel inaceptable.",
			"D. Nivel mínimo.",
		],
		correctAnswer: "c",
		explanation:
			"El reglamento prohíbe los sistemas que se consideren de riesgo “inaceptable” por violar derechos fundamentales.",
	},
	{
		id: "daypo-legislacion_30",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "Un ejemplo de sistema de alto riesgo es:",
		options: [
			"A. Un filtro de spam en el correo electrónico privado.",
			"B. Un sistema de reconocimiento de voz en videojuegos.",
			"C. Un sistema de gestión de infraestructuras críticas o de selección de personal.",
			"D. Un chatbot que solo contesta preguntas de cultura general.",
		],
		correctAnswer: "c",
		explanation:
			"El reglamento contempla como “alto riesgo” aquellos sistemas que afectan de forma significativa al ámbito de la educación, salud, empleo o infraestructuras críticas.",
	},
	{
		id: "daypo-legislacion_31",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "En los casos de riesgo de transparencia, el reglamento exige:",
		options: [
			"A. La supervisión humana constante sin excepciones.",
			"B. La desactivación inmediata del sistema en caso de mal uso.",
			"C. Que se informe al usuario de que está interactuando con una IA, especialmente con deepfakes o chatbots.",
			"D. Solo se pide informar a la autoridad local de las características del sistema.",
		],
		correctAnswer: "c",
		explanation:
			"El nivel “transparencia” requiere alertar al usuario cuando interactúa con un sistema de IA que pueda engañarle, manipularle o generarle confusión (ej. deepfake, chatbot).",
	},
	{
		id: "daypo-legislacion_32",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "Entre las prácticas prohibidas por el Reglamento, encontramos:",
		options: [
			"A. Cualquier uso de biometría en el ámbito médico.",
			"B. Inferir emociones en el trabajo o en centros educativos, salvo por razones médicas o de seguridad.",
			"C. Sistemas de IA empleados en transacciones bancarias.",
			"D. La clasificación de correos electrónicos para fines publicitarios",
		],
		correctAnswer: "b",
		explanation:
			"El artículo 5.1.f del Reglamento de IA prohíbe este uso de sistemas de IA y prevé la excepción por motivos médicos o de seguridad.",
	},
	{
		id: "daypo-legislacion_33",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué obligación corresponde al proveedor de un sistema de IA de alto riesgo?",
		options: [
			"A. Garantizar que el sistema cumpla los requisitos aplicables e implantar un sistema de gestión de riesgos.",
			"B. No tiene responsabilidad mientras el Responsable del despliegue asuma la supervisión final.",
			"C. Solo debe ocuparse de la formación de los usuarios finales.",
			"D. Está obligado a registrarse en la UE pero no a documentar el proceso de diseño.",
		],
		correctAnswer: "a",
		explanation:
			"Los artículos 9 y 16 del Reglamento de IA exigen un sistema de gestión de riesgos y obligan al proveedor a garantizar el cumplimiento de los requisitos aplicables.",
	},
	{
		id: "daypo-legislacion_34",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué ocurre si un distribuidor o importador pone su propia marca en un sistema de IA de alto riesgo que ya se ha introducido en el mercado o puesto en servicio?",
		options: [
			"A. Actúa como un simple representante, sin responsabilidades adicionales.",
			"B. Se considera “Proveedor” a efectos del Reglamento, asumiendo las obligaciones correspondientes.",
			"C. Debe remitir siempre la responsabilidad a un tercero en caso de incidente.",
			"D. Solo se hace responsable de la promoción comercial, sin tener obligaciones técnicas.",
		],
		correctAnswer: "b",
		explanation:
			"El artículo 25.1.a del Reglamento de IA considera proveedor a ese distribuidor o importador y le atribuye las obligaciones correspondientes, sin perjuicio de los acuerdos contractuales previstos en el artículo.",
	},
	{
		id: "daypo-legislacion_35",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "Los Fabricantes de productos que incluyan sistemas de IA:",
		options: [
			"A. No se ven afectados por el Reglamento si el producto se vende fuera de la UE.",
			"B. Se consideran “Responsables del despliegue” en todos los casos.",
			"C. Se consideran “Proveedores” cuando integren sistemas de IA en sus productos.",
			"D. Solamente deben supervisar el control de calidad, sin obligaciones de documentación.",
		],
		correctAnswer: "c",
		explanation:
			"Los fabricantes que incluyan IA en sus productos asumen el rol de “Proveedores” y deben cumplir con las disposiciones del Reglamento.",
	},
	{
		id: "daypo-legislacion_36",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Uno de los requisitos que deben implementar los Proveedores de sistemas de IA de alto riesgo es:",
		options: [
			"A. Una gestión de riesgos fundamentada únicamente en la experiencia personal del desarrollador.",
			"B. Criterios de calidad, pero sin necesidad de registrar incidentes ocurridos tras la venta.",
			"C. Establecer un sistema de gestión de riesgos, proteger el sistema de ciberamenazas y llevar un registro de incidencias.",
			"D. Eliminar cualquier intervención humana en el funcionamiento del sistema.",
		],
		correctAnswer: "c",
		explanation:
			"El Reglamento impone la obligación de gestionar adecuadamente los riesgos, reforzar la seguridad contra ciberataques y recopilar posibles incidentes para su evaluación.",
	},
	{
		id: "daypo-legislacion_37",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Durante cuánto tiempo debe conservarse la documentación técnica de un sistema de IA de alto riesgo?",
		options: [
			"A. No se exige conservación, solo supervisión constante.",
			"B. Mínimo 2 años desde la fecha de comercialización.",
			"C. Mínimo 6 meses desde su despliegue.",
			"D. Al menos 10 años después de la puesta en el mercado.",
		],
		correctAnswer: "d",
		explanation:
			"El Reglamento exige mantener la documentación técnica disponible durante, al menos, 10 años tras la introducción del producto en el mercado.",
	},
	{
		id: "daypo-legislacion_38",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "¿Qué acredita el marcado CE en un sistema de IA de alto riesgo?",
		options: [
			"A. Que el procedimiento de evaluación siempre ha sido exclusivamente interno.",
			"B. Que el proveedor declara la conformidad del sistema con los requisitos aplicables tras seguir el procedimiento correspondiente.",
			"C. Una simple revisión opcional que no es estrictamente obligatoria.",
			"D. Un trámite administrativo que se lleva a cabo solo si el producto falla en pruebas internas.",
		],
		correctAnswer: "b",
		explanation:
			"El artículo 43 del Reglamento de IA prevé distintos procedimientos de evaluación de conformidad. El artículo 48 regula la colocación del marcado CE.",
	},
	{
		id: "daypo-legislacion_39",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Por qué los modelos GPAI pueden considerarse de “riesgos sistémicos”?",
		options: [
			"A. Porque únicamente analizan datos almacenados localmente sin llegar a mayor escala.",
			"B. Porque siempre se utilizan para fines educativos y sanitarios.",
			"C. Porque tienen un impacto potencial elevado y usan gran capacidad de cálculo, pudiendo incidir en muchos ámbitos.",
			"D. Porque solo se aplican a sistemas de monitorización emocional y reconocimiento facial.",
		],
		correctAnswer: "c",
		explanation:
			"El reglamento contempla que los GPAI son susceptibles de tener gran impacto, al ser generalistas y usar una gran potencia de procesamiento, lo que puede generar riesgos en múltiples ámbitos.",
	},
	{
		id: "daypo-legislacion_40",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Entre las obligaciones adicionales de los Proveedores de GPAI se encuentra:",
		options: [
			"A. Retirar por completo cualquier referencia a copyright en los datos de entrenamiento.",
			"B. Notificar anualmente a todos los usuarios los costes de mantenimiento del sistema.",
			"C. Facilitar información y documentación básica a quienes deseen usar ese modelo en su propio sistema, colaborar con autoridades y respetar los derechos de autor.",
			"D. Publicar todo el código fuente sin restricciones, incluso si no es open-source.",
		],
		correctAnswer: "c",
		explanation:
			"Los Proveedores de GPAI deben proporcionar la documentación esencial, incluyendo aspectos como derechos de autor, y cooperar con la Comisión Europea o autoridades nacionales cuando exista riesgo significativo.",
	},
	{
		id: "daypo-legislacion_41",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el principal objetivo del Reglamento de Servicios Digitales?",
		options: [
			"A. Establecer un marco para regular los sistemas de gestión de datos personales exclusivamente.",
			"B. Garantizar la protección de los usuarios y la transparencia de los servicios digitales que se ofrecen en la UE, creando un marco común de obligaciones.",
			"C. Promover el uso de aplicaciones web en el ámbito doméstico, sin fines comerciales.",
			"D. Crear un único organismo europeo responsable de supervisar la conectividad a internet.",
		],
		correctAnswer: "b",
		explanation:
			"El Reglamento pretende proteger a los usuarios y asegurar la transparencia de las plataformas y servicios digitales intermediarios en la UE.",
	},
	{
		id: "daypo-legislacion_42",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"El término Servicio de la Sociedad de la Información (SSI) se refiere a:",
		options: [
			"A. Un servicio prestado a distancia y por medios electrónicos, siempre que sea de radiodifusión.",
			"B. Cualquier servicio en línea, incluido el fax y la telefonía vocal tradicionales.",
			"C. Un servicio prestado normalmente a cambio de remuneración, a distancia, por vía electrónica y a petición individual del destinatario.",
			"D. Un sistema de mensajería interna de uso estrictamente doméstico.",
		],
		correctAnswer: "c",
		explanation:
			"El anexo de la LSSI incluye servicios por los que el destinatario no paga cuando constituyen una actividad económica para el prestador.",
	},
	{
		id: "daypo-legislacion_43",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes opciones describe correctamente la categoría de servicios de alojamiento de datos?",
		options: [
			"A. Servicios que únicamente retransmiten señales de terceros sin almacenamiento de contenido.",
			"B. Servicios intermediarios que almacenan y gestionan información que el usuario les proporciona, a petición de este (p. ej. servicios de almacenamiento en la nube).",
			"C. Plataformas que difunden al público contenido que ellas mismas generan de manera original.",
			"D. Cualquier servicio que ofrezca llamadas de voz sobre IP.",
		],
		correctAnswer: "b",
		explanation:
			"El alojamiento de datos implica que la plataforma guarda contenido subido por el usuario a su petición, como ocurre en servicios tipo “hosting” o nube.",
	},
	{
		id: "daypo-legislacion_44",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Dentro del Reglamento de Servicios Digitales, una plataforma online se define como:",
		options: [
			"A. Todo servicio de alojamiento de datos que, además de almacenar, difunde o facilita la visualización de esos contenidos al público.",
			"B. Un buscador general de internet que no interactúa con contenido de terceros.",
			"C. Una web que vende únicamente sus propios productos sin permitir la participación de terceros.",
			"D. Cualquier servicio de la sociedad de la información que no requiera conexión a internet.",
		],
		correctAnswer: "a",
		explanation:
			"La plataforma online, por su propia definición, difunde públicamente los datos o el contenido que recibe de sus usuarios. Un simple hosting no difunde automáticamente los contenidos al público.",
	},
	{
		id: "daypo-legislacion_45",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuándo una plataforma online puede ser clasificada como VLOP (Plataforma online de muy gran tamaño)?",
		options: [
			"A. Cuando supere la cantidad de 45.000 usuarios anuales en la UE.",
			"B. Únicamente si se trata de un motor de búsqueda con alcance global.",
			"C. Cuando alcanza una media mensual de al menos 45 millones de destinatarios activos en la UE y la Comisión la designa.",
			"D. Cuando la plataforma tenga un mínimo de 4,5 millones de suscriptores de pago en todo el mundo.",
		],
		correctAnswer: "c",
		explanation:
			"El artículo 33 del DSA fija ese umbral de destinatarios activos y encomienda a la Comisión la designación.",
	},
	{
		id: "daypo-legislacion_46",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Quién se considera “prestador de servicios” a efectos del Reglamento de Servicios Digitales?",
		options: [
			"A. Cualquier persona física o jurídica que ofrezca un servicio de la sociedad de la información, sin importar su tamaño.",
			"B. Únicamente los grandes proveedores de contenidos de pago.",
			"C. Solamente las empresas con más de 50 empleados que ofrezcan contenido audiovisual.",
			"D. Los canales de televisión y radio, por su labor de difusión de información.",
		],
		correctAnswer: "a",
		explanation:
			"El prestador de servicios es aquella persona, empresa u organización que pone a disposición de los usuarios un servicio de la sociedad de la información.",
	},
	{
		id: "daypo-legislacion_47",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes obligaciones incumbe a todos los servicios intermediarios?",
		options: [
			"A. Eliminar de manera inmediata cualquier contenido sin aviso previo.",
			"B. Negarse a cooperar con las autoridades nacionales cuando haya investigaciones judiciales en curso.",
			"C. Cooperar con las autoridades nacionales y designar puntos de contacto o representantes legales si es necesario.",
			"D. Proporcionar alojamiento gratuito a cualquier usuario que lo solicite.",
		],
		correctAnswer: "c",
		explanation:
			"Todos los intermediarios deben cooperar con las autoridades y establecer puntos de contacto o un representante legal cuando la ley lo exige.",
	},
	{
		id: "daypo-legislacion_48",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué puede ocurrir si un servicio de alojamiento adquiere conocimiento efectivo de un contenido ilícito y no actúa con prontitud?",
		options: [
			"A. Puede perder la exención de responsabilidad respecto de ese contenido. La responsabilidad se determina según las normas aplicables.",
			"B. No se ve afectado, ya que el servicio de alojamiento es siempre un mero intermediario sin responsabilidad.",
			"C. Se considera un delito penal automático contra el prestador.",
			"D. Pierde de forma inmediata su registro de prestador de servicios digitales en la UE.",
		],
		correctAnswer: "a",
		explanation:
			"Los artículos 6 y 16.3 del DSA vinculan la exención al conocimiento efectivo y a la actuación diligente. Una notificación puede generar ese conocimiento si permite identificar la ilicitud sin un examen jurídico detallado.",
	},
	{
		id: "daypo-legislacion_49",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Sobre la declaración de motivos que se envía al usuario cuya publicación se retira:",
		options: [
			"A. Solo se exige cuando el contenido retirado sea de índole publicitaria.",
			"B. No es necesaria cuando la eliminación procede de una orden judicial o administrativa.",
			"C. Debe incluir siempre el nombre completo de quien ha denunciado el contenido.",
			"D. No debe explicar la razón concreta de la retirada, solo la fecha de la misma.",
		],
		correctAnswer: "b",
		explanation:
			"Se debe informar al usuario de los motivos de la retirada del contenido, salvo si ésta se ha producido tras una orden judicial o de otra autoridad administrativa.",
	},
	{
		id: "daypo-legislacion_50",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuáles de las siguientes son obligaciones impuestas a las plataformas online (VLOPs) para mejorar la confianza de los usuarios?",
		options: [
			"A. Mantener en secreto la identidad de los alertadores fiables e impedir el acceso a reclamaciones internas.",
			"B. Desarrollar un sistema interno de reclamaciones, resolver conflictos extrajudicialmente y establecer medidas contra el uso indebido de la plataforma.",
			"C. Exigir a todo usuario que presente un documento de identidad antes de publicar contenido.",
			"D. Centralizar todos los datos de los usuarios y exponerlos públicamente para mayor transparencia.",
		],
		correctAnswer: "b",
		explanation:
			"Las VLOPs deben contar con sistemas internos de reclamación, procedimientos alternativos de resolución de conflictos y otras medidas que fomenten la transparencia y el buen uso.",
	},
	{
		id: "daypo-legislacion_51",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"El sistema interno de reclamaciones que deben habilitar las VLOPs:",
		options: [
			"A. Es voluntario y solo se aplica cuando el usuario paga una suscripción.",
			"B. Debe permitir a los usuarios impugnar decisiones sobre eliminación o moderación de contenidos.",
			"C. Solo opera con respecto a disputas de propiedad intelectual.",
			"D. Debe usarse para resolver cualquier problema técnico de la plataforma.",
		],
		correctAnswer: "b",
		explanation:
			"El objetivo del sistema interno de reclamaciones es que el usuario pueda recurrir o impugnar una decisión de moderación (retirada, bloqueo, etc.) que considere injusta.",
	},
	{
		id: "daypo-legislacion_52",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Quiénes son los alertadores fiables dentro del Reglamento de Servicios Digitales?",
		options: [
			"A. Entidades o individuos sin experiencia previa que reportan contenido ilegal.",
			"B. Organizaciones o personas reconocidas por su fiabilidad y competencia en la detección de contenido ilícito, cuyas notificaciones deben ser tramitadas con prioridad.",
			"C. Usuarios genéricos que denuncian contenido con el único requisito de tener un correo electrónico verificado.",
			"D. Agencias estatales que monitorean las redes para censurar cualquier opinión contraria al gobierno.",
		],
		correctAnswer: "b",
		explanation:
			"Los alertadores fiables son aquellos actores de probada experiencia y credibilidad que colaboran con la plataforma para denunciar contenidos ilícitos, recibiendo un trato preferente en la tramitación de sus notificaciones.",
	},
	{
		id: "daypo-legislacion_53",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"Si una VLOP utiliza un sistema de recomendación, ¿qué opción debe ofrecer según el DSA?",
		options: [
			"A. Diseñar interfaces que fomenten la confusión del usuario para maximizar la atención.",
			"B. Permitir que la publicidad se camufle como contenido neutro sin etiquetado especial.",
			"C. Al menos una opción para cada sistema de recomendación que no se base en la elaboración de perfiles.",
			"D. Bloquear el acceso a menores en cualquier caso, independientemente del tipo de contenido.",
		],
		correctAnswer: "c",
		explanation:
			"El artículo 38 del DSA exige esa opción a las plataformas y motores de búsqueda en línea de muy gran tamaño que utilicen sistemas de recomendación.",
	},
	{
		id: "daypo-legislacion_54",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué obligación específica tienen las plataformas online de muy gran tamaño (VLOPs) que actúan como Marketplaces?",
		options: [
			"A. Permitir a los comerciantes vender productos sin registro ni identificación para facilitar el comercio.",
			"B. Verificar la trazabilidad de los vendedores y proporcionar información clara a los consumidores acerca de la legalidad de los productos o servicios ofrecidos.",
			"C. Prohibir toda venta de productos o servicios procedentes de fuera de la UE.",
			"D. Colaborar con todos los gobiernos europeos para fijar el precio de los productos vendidos en la plataforma.",
		],
		correctAnswer: "b",
		explanation:
			"Los Marketplaces catalogados como VLOPs deben garantizar la trazabilidad de los comerciantes y alertar a los usuarios sobre posibles productos ilegales o peligrosos.",
	},
	{
		id: "daypo-legislacion_55",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué obligaciones de transparencia tiene un intermediario al que se aplica el requisito de publicar informes de moderación del DSA?",
		options: [
			"A. Exponer públicamente los datos personales de todos los empleados de la plataforma.",
			"B. Publicar informes anuales sobre la moderación de contenidos y detallar en sus condiciones generales las posibles restricciones aplicables.",
			"C. Ocultar cualquier referencia a la forma en que se lleva a cabo la gestión de reclamaciones.",
			"D. Destruir toda información relativa a la moderación de contenidos tras 24 horas.",
		],
		correctAnswer: "b",
		explanation:
			"El DSA exige explicar en las condiciones generales las restricciones aplicables y publicar informes de moderación en los supuestos del artículo 15. El artículo 15.2 exime de ese informe a las microempresas y pequeñas empresas que no sean plataformas de muy gran tamaño.",
	},
	{
		id: "daypo-legislacion_56",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿En qué consiste la evaluación de riesgos anual que deben realizar las VLOPs?",
		options: [
			"A. Una evaluación documentada y periódica de los riesgos sistémicos del servicio y de cómo se utiliza.",
			"B. Un informe opcional para mejorar la imagen corporativa, sin implicación legal.",
			"C. Una auditoría interna centrada exclusivamente en reducir costes de mantenimiento.",
			"D. Un análisis llevado a cabo por un equipo voluntario de usuarios sin supervisión externa.",
		],
		correctAnswer: "a",
		explanation:
			"El artículo 34 del DSA exige identificar, analizar y evaluar los riesgos sistémicos del servicio. Se hace al entrar en aplicación la obligación, al menos anualmente y antes de desplegar funciones que puedan tener un impacto crítico en esos riesgos.",
	},
	{
		id: "daypo-legislacion_57",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "Tras la evaluación de riesgos, las VLOPs deben:",
		options: [
			"A. Realizar campañas publicitarias masivas para justificar su política de moderación.",
			"B. Adoptar medidas razonables, proporcionadas y eficaces de mitigación y someterse al menos anualmente a una auditoría independiente.",
			"C. Suspender automáticamente toda cuenta que haya emitido alguna denuncia contra el servicio.",
			"D. No están obligadas a llevar a cabo ninguna acción posterior, solo a guardarla internamente.",
		],
		correctAnswer: "b",
		explanation:
			"El artículo 35 del DSA exige medidas para mitigar los riesgos identificados. El artículo 37 establece la auditoría independiente al menos una vez al año.",
	},
	{
		id: "daypo-legislacion_58",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question: "Con respecto a los menores, las VLOPs deben:",
		options: [
			"A. Excluir a los usuarios menores de 18 años de todas sus plataformas.",
			"B. Permitir su acceso sin ningún tipo de control parental o protección.",
			"C. Implementar salvaguardas y funciones específicas que garanticen la protección de los usuarios menores, evitando exponerlos a contenidos peligrosos.",
			"D. Incorporar publicidad personalizada que se dirija específicamente a menores, pues es un sector con alta capacidad de consumo.",
		],
		correctAnswer: "c",
		explanation:
			"La normativa exige que se proteja de forma especial a los menores, minimizando riesgos y evitando la exposición a contenidos perjudiciales o la manipulación publicitaria.",
	},
	{
		id: "daypo-legislacion_59",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué entiende el Reglamento por “trazabilidad de los comerciantes” en los Marketplaces?",
		options: [
			"A. Identificar a cada comprador individual para fines estadísticos.",
			"B. Garantizar que se conozca la identidad de los vendedores y la procedencia de los productos, para poder tomar medidas si algo es ilícito.",
			"C. Mostrar de forma pública los datos financieros de cada vendedor.",
			"D. Registrar únicamente el número de cuenta bancaria del vendedor para procesar pagos.",
		],
		correctAnswer: "b",
		explanation:
			"La trazabilidad implica comprobar la identidad de los comerciantes y ofrecer a los usuarios información para que sepan quién vende un producto y si este cumple con los requisitos legales.",
	},
	{
		id: "daypo-legislacion_60",
		examId: "daypo-legislacion",
		topic: "legislacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué sucede si una plataforma online de muy gran tamaño no cumple sus obligaciones de auditoría e informes de evaluación de riesgos?",
		options: [
			"A. Puede recibir sanciones, incluyendo multas de la autoridad competente por incumplimiento grave del Reglamento.",
			"B. Se desestima su falta de cumplimiento, pues no hay sanciones establecidas.",
			"C. Solo pierde el estatus de VLOP pero sigue operando libremente sin restricciones.",
			"D. Debe cerrar su servicio en la UE sin posibilidad de reabrir.",
		],
		correctAnswer: "a",
		explanation:
			"El Reglamento prevé sanciones económicas y otras medidas coercitivas si las VLOPs no cumplen con sus obligaciones de evaluación de riesgos y transparencia.",
	},
];
