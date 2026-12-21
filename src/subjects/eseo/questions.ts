import type { Question } from "../../data/types";

export const questions: Question[] = [
	{
		id: "2024-07_ficheros_p1",
		examId: "2024-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question: `
Un sistema de archivos tipo system V tiene un tamaño de bloque de 2 Kbytes e inodos con 10 direcciones directas de bloques, una indirecta simple, una indirecta doble y una indirecta triple. Además, utiliza direcciones de bloques de 8 bytes. Consideremos un fichero con tamaño de 130 MBytes + 19 Kbytes.

Calcular cuántos bloques de disco son necesarios, en el área de datos, para representar ese archivo.
`,
		fillStatements: [
			{ text: "Número bloques de datos: {{blank}}" },
			{ text: "Número de bloques de índices: {{blank}}" },
			{ text: "Fragmentación interna último bloque de datos: {{blank}}" },
		],
		correctAnswer: ["65Kbloques+10", "263", "1Kbyte"],
	},
	{
		id: "2024-07_ficheros_p2",
		examId: "2024-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question: `
Calcular qué número de bloque lógico corresponde al inodo del directorio raíz (se comienza a contar en el bloque lógico 0), y cuál bloque lógico al inodo de un fichero “datos”, suponiendo lo siguiente:

i) El nº de inodo del “/” es el 2, y el fichero “datos” corresponde al inodo número 642 (los inodos se comienzan a numerar a partir de 1).

ii) El tamaño de un inodo es de 64 bytes (tamaño bloque = 2Kbytes).

iii) El boot ocupa 2 bloques y el superbloque 14 bloques.
    `,
		fillStatements: [
			{ text: "Nº bloque lógico del inodo de “/”: {{blank}}" },
			{ text: "Nº bloque lógico del inodo de fichero “datos”: {{blank}}" },
		],
		correctAnswer: ["16", "36"],
	},
	{
		id: "2024-07_ficheros_p3",
		examId: "2024-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question: `En el sistema de archivos del problema P1 (tamaño bloque 2Kbytes, 10 punteros directos, ...), tenemos el archivo \`/home/juan/so/p1/p1.c\` con un tamaño de 3Mbytes e inodo número 6549. Al ejecutar un proceso (con el código indicado a continuación), el usuario efectivo del proceso coincide con el propietario del fichero (p1.c), y tiene además los permisos de acceso y lectura a los directorios *raíz*, *home*, *juan*, *so* y *p1*, además del permiso de escritura en el directorio *p1*. Las cachés de datos e inodos están inicialmente vacías y la entrada *so* está en el octavo bloque de su directorio padre (*juan*), mientras las demás entradas están en el primer bloque de sus directorios padre. Contestar lo siguiente referente al siguiente código (se ejecuta desde el directorio \`/home/juan/so/p1\`):
\`\`\`c
main (){
  struct stat buf, char c;
  int fd1=open('/home/juan/so/p1/p1.c', O_RDONLY);
  chmod('p1.c', 0632);
  lstat('p1.c', &buf);
  printf('%s', convertir_permisos(buf.st_mode));
    /* se convierten los permisos a formato rwxwxwxw y se imprimen */
  link('p1.c', 'practica1.c'); /* hard link 'practica1.c' */
  symlink('practica1.c', 'slink_practica1.c'); /* link simbólico, symbolic link 'slink_practica1.c' */
  int fd2=open('practica1.c', O_RDONLY);
  lseek(fd2, 100000, SEEK_SET);
    /* SEEK_SET - el desplazamiento se considera a partir del origen del fichero */
  c=fgetc(fd2);
  close(fd2); close(fd1);
  unlink('p1.c'); }
\`\`\``,
		fillStatements: [
			{
				label: "A.",
				text: "¿Cuál es el número de accesos necesarios a disco, únicamente en el área de datos, en la primera apertura del fichero p1.c?: {{blank}}",
			},
			{
				label: "B.",
				text: "¿Cuál es el valor asignado al descriptor de fichero fd2 tras la segunda apertura?: {{blank}}",
			},
			{
				label: "C.",
				text: "Indica el número de bloques que el S.O. necesita leer en disco para obtener el valor de c en fgetc(fd2): {{blank}}",
			},
			{
				label: "D.",
				text: "¿Cuál es el tamaño del fichero “slink_practica1.c”: {{blank}} (indicar unidad: bytes, Kbytes, Mbytes, ...)",
			},
			{
				label: "E.",
				text: "Indica los permisos del fichero p1.c impresos en formato rwxrwxrwx: {{blank}}",
			},
		],
		correctAnswer: ["12", "4", "2", "11 bytes", "rw- -wx -w-"],
	},
	{
		id: "2024-07_ficheros_p4",
		examId: "2024-07",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: `
Indicar si es cierto/falso en cada pregunta. Las 4 primeras preguntas (A, B, C y D) se refieren a este código (del ejercicio previo P3):
\`\`\`c
main (){
  struct stat buf, char c;
  int fd1=open('/home/juan/so/p1/p1.c', O_RDONLY);
  chmod('p1.c', 0632);
  lstat('p1.c', &buf);
  printf('%s', convertir_permisos(buf.st_mode));
    /* se convierten los permisos a formato rwxwxwxw y se imprimen */
  link('p1.c', 'practica1.c'); /* hard link 'practica1.c' */
  symlink('practica1.c', 'slink_practica1.c'); /* link simbólico, symbolic link 'slink_practica1.c' */
  int fd2=open('practica1.c', O_RDONLY);
  lseek(fd2, 100000, SEEK_SET);
    /* SEEK_SET - el desplazamiento se considera a partir del origen del fichero */
  c=fgetc(fd2);
  close(fd2); close(fd1);
  unlink('p1.c'); }
\`\`\``,
		correctAnswer: {
			"A. *fgetc* es una llamada al sistema operativo. Cierto/Falso:": "F",
			'B. *unlink* va a eliminar la entrada de directorio "p1.c" en su directorio padre pero no libera el inodo 6549. Cierto/Falso:':
				"V",
			"C. El lincador incorpora el código de *printf* desde la librería estándar de C (versión estática o dinámica de la librería). Cierto/Falso:":
				"V",
			"D. Al ejecutar la función *printf* de C se incrementa el tiempo de ejecución en modo usuario pero no en modo sistema. Cierto/Falso:":
				"F",
			"E. Un proceso puede abrir varias veces un fichero, pero debe ser con el mismo modo de apertura. Cierto/Falso:":
				"F",
			"F. El *Buffer Cache* reduce el número de lecturas físicas, pero no de escrituras físicas, sobre los discos montados. Cierto/Falso:":
				"F",
		},
	},
	{
		id: "2024-07_memoria_1",
		examId: "2024-07",
		topic: "memoria",
		type: "matching",
		points: 1.0,
		question: `Responda Verdadero/Falso V/F`,
		correctAnswer: {
			"1. Con Táboa de páxinas invertidas, afórrase memoria para as táboas de páxinas de proceso con respecto aos sistemas de táboas de páxinas.":
				"V",
			"2. Con Táboa de páxinas invertidas podense xestionar os fallos da páxina do proceso.":
				"V",
			"3. Cando o lock bit é 0 nunha entrada da táboa de páxinas necesaria para un acceso á memoria, prodúcese un fallo de páxina no acceso a esa páxina.":
				"F",
			"4. Para un proceso cun espazo virtual de N páxinas, o algoritmo LRU con N marcos sempre (é dicir, en calquera execución do proceso) produce menos erros de páxina que o LRU con N-1 marcos.":
				"F",
			"5. Para un proceso cun espazo virtual de N páxinas, o algoritmo FIFO con N marcos sempre (é dicir, en calquera execución do proceso) produce menos erros de páxina que FIFO con N-1 marcos.":
				"F",
			"6. Na pila do proceso están os argumentos da liña de comandos.": "V",
			"7. As variables locais de main() están na pila do proceso.": "V",
			"8. As variables locais das funcións definidas polo usuario están na pila do proceso.":
				"V",
			"9. O código para as funcións da librería invocadas polo proceso está na pila do proceso.":
				"F",
			"10. O código para as funcións definidas polo usuario e invocadas está na pila do proceso.":
				"F",
			"11. As variables estáticas definidas en funcións definidas polo usuario están na pila do proceso.":
				"F",
			"12. As variables estáticas definidas en main() están na pila do proceso.":
				"F",
			"13. Para un proceso con varios fios de execución, cada fio ten a súa propia pila.":
				"V",
			"14. Considere un sistema de memoria cunha táboa de páxinas dun nivel, se nunha entrada de TP o bit de presenza é 1 (páxina presente) o acceso a esa páxina está garantido":
				"F",
			"15. Considere un sistema de memoria cunha táboa de páxinas dun nivel, se nunha entrada de TP o bit de presenza é 1 (páxina presente) garántese que non hai fallo de páxina na referencia a esa páxina.":
				"V",
			"16. Unha chamada de sistema fork en sistemas Unix antigos sen un mecanismo de copy-on-write, copia a táboa de páxinas do proceso pai no proceso fillo.":
				"V",
			"17. Unha chamada de sistema fork nos sistemas Unix modernos cun mecanismo de copy-on-write, copia a táboa de páxinas do proceso pai no proceso fillo.":
				"V",
			"18. Nun sistema con paxinación por demanda pura, sempre se produce un fallo de páxina cando se executa a primeira instrución.":
				"V",
			"19. Unha táboa de páxinas de varios niveis normalmente reduce a cantidade de memoria necesaria para almacenar táboas de páxinas en comparación cunha táboa de páxinas dun só nivel.":
				"V",
			"20. Se o número de marco vén dado por 8 bits e as páxinas son de 4Kbytes, os enderezos físicos son de 20 bits.":
				"V",
		},
	},
	{
		id: "2024-07_memoria_2",
		examId: "2024-07",
		topic: "memoria",
		type: "fill",
		points: 1.5,
		question: `
a) Para un sistema de tabla de páginas multinivel con un direccionamiento de memoria física de 8GBytes, tamaño de página de 4Kbytes y tamaño de una entrada de tabla de páginas de 8 bytes. ¿Cuántos niveles son necesarios para la tabla de páginas si el sistema tiene direcciones virtuales de 30 bits, si tanto la página del nivel raíz como las páginas de los otros niveles ocupan todo su espacio con entradas de la tabla de página? Debe indicar los cálculos para que la respuesta puntúe.

b) Para la solución anterior, ¿de cuántos bits de control (bit referencia, bit R/W, dirty bit, etc) y bits no usados (se pide la suma total de ambos tipos), se dispone en una entrada de tabla de página de cada nivel? Debe indicar los cálculos para que la respuesta puntúe.

c) Imagine que con la solución anterior el procesador dispone de caché de datos e instrucciones y TLB, en este caso, para una operación de lectura de un byte de memoria (debe dar la explicación correcta para que la respuesta puntúe),`,
		fillStatements: [
			{ label: "a)", text: "Número de niveles: {{blank}}" },
			{
				label: "b)",
				text: "Bits de control y bits no usados (suma total): {{blank}}",
			},
			{
				label: "c)",
				text: "¿Cuál sería el número mínimo de accesos a memoria? : {{blank}}",
			},
			{
				label: "c)",
				text: "¿Cuál sería el número máximo de accesos a memoria?: {{blank}}",
			},
		],
		development: `**a)** Páginas de 4Kbytes:

$$
4\\ \\mathrm{Kbytes} = 2^{12}\\ \\mathrm{bytes}
$$

$$
\\frac{2^{12}\\ \\mathrm{bytes}}{2^3\\ \\mathrm{bytes}} = 2^9\\ \\text{entradas por tabla de páginas}
$$

Un TP de un nivel puede direccionar:

$$
2^9\\ \\text{entradas} \\times 2^{12}\\ \\mathrm{bytes} = 2^{21}\\ \\mathrm{bytes}
$$

Con dos niveles de TP se pueden direccionar:

$$
2^9\\ \\text{entradas} \\times 2^9\\ \\text{entradas} \\times 2^{12}\\ \\mathrm{bytes} = 2^{30}\\ \\mathrm{bytes}
$$

Por tanto son suficientes dos niveles para gestionar direcciones virtuales de 30 bits.

**b)** Páginas de 4Kbytes:

$$
4\\ \\mathrm{Kbytes} = 2^{12}\\ \\mathrm{bytes}
$$

Memoria física de 8Gbytes:

$$
8\\ \\mathrm{Gbytes} = 2^3\\ \\mathrm{bytes}
$$

$$
\\frac{2^3\\ \\mathrm{bytes}}{2^{12}\\ \\mathrm{bytes}} = 2^2\\ \\text{páginas físicas}
$$

Se necesitan 21 bits en la entrada de la TP para poder direccionar las $2^2$ páginas físicas.

Entradas en la TP de 8 bytes:

$$
8\\ \\mathrm{bytes} = 64\\ \\mathrm{bits}
$$

$$
64 - 21 = 43\\ \\text{bits no usados}
$$

Lo mismo para todos los niveles.

**c)** Número mínimo: el mapping página lógica a página física se encuentra en la TLB, y el byte de memoria en la caché:

$$
0\\ \\text{accesos a memoria}
$$

Número máximo: 2 accesos a memoria para cada nivel de la TP y 1 acceso a memoria para conseguir el byte en memoria:

$$
2 + 1 = 3\\ \\text{accesos a memoria}
$$`,
		correctAnswer: ["2", "43", "0", "3"],
	},
	{
		id: "2024-07_procesos_q1",
		examId: "2024-07",
		topic: "procesos",
		type: "matching",
		points: 1.0,
		question: "Responda Verdadero/Falso",
		correctAnswer: {
			"La cuatro capas del software de e/s son: software de nivel de usuario, software independiente dispositivo y manejador de interrupciones.":
				"V",
			"Un dispositivo 'polling' genera interrupciones": "F",
			"La e/s mediante DMA puede usarse con dispositivos mapeados en memoria.":
				"V",
			"En un sistema que tiene espacio e/s separado puede haber también dispositivos mapeados en memoria.":
				"V",
			"Compartir memoria con shmget puede hacerse entre procesos con distinto uid":
				"V",
			"En el caso de que el ejecutable tenga el bit setuid, exec() cambia la credencial efectiva y la salvada":
				"V",
			"Todo proceso es una sucesión de ráfagas de CPU y e/s. En algunos S.O. se permite que un proceso termine con una ráfaga de e/s.":
				"F",
			"Una planificación round-robin puede producir inanición de procesos con una ráfaga mayor que el quanto":
				"F",
			"La prioridad es un entero y su rango de valores depende, en parte, del microprocesador, p.e. una versión de linux para procesadores intel probablemente tenga distintos valores para las prioridades que la misma versión para procesadores superSPARC":
				"F",
			"En un sistema tipo UNIX, la Tabla de Ficheros Abiertos del sistema es parte los datos de kernel":
				"V",
			"Que cada proceso tenga su propia pila del kernel es condición necesaria para que el kernel del S.O. sea reentrante":
				"V",
			"En un sistema multiprocesador, el kernel no puede ser reentrante": "F",
			"Todos los procesos de un sistema tipo UNIX, al comenzar, tienen el mismo conjunto de variables de entorno":
				"F",
			"Para implementar un S.O. tipo UNIX para un determinado microprocesador, es condición necesaria que el procesador tenga la instrucción 'terminar proceso' o equivalente":
				"F",
			"Al crear un proceso mediante exec, exec devuelve el pid del proceso creado al proceso padre":
				"F",
		},
	},
	{
		id: "2024-07_procesos_q2",
		examId: "2024-07",
		topic: "entrada-salida",
		type: "table-fill",
		points: 0.75,
		question: `La salida de ls es la que se muestra en el cuadro, donde denominaremos mensaje1 a \`/home: drwx--- 95 usuario usuario 4096 Jun 21 10:23 usuario\` y mensaje2 a \`ls: cannot open directory '/root': Permission denied\` es decir, mensaje1 es lo que va a la salida estandar y mensaje2 lo que va al error estandar. Se supone que ninguna de las llamadas al sistema producen ningun error y que los códigos tienen los includes correspondientes.

\`\`\`shell
usuario@unixmachine:~$ ls -l /root /home
/home:
drwx--- 95 usuario usuario 4096 Jun 21 10:23 usuario
ls: cannot open directory '/root': Permission denied
\`\`\`

Código 1
\`\`\`c
main()
{
    char *arg[]={"ls","-l","/root","/home",NULL};
    execv("/bin/ls", arg);
}
\`\`\`

Código 2
\`\`\`c
main()
{
    int df1; df2;
    char *arg[]={"ls","-l","/root","/home",NULL};
    if (fork()==0) {
        df1=open("out.txt",0_WRONLY,0_CREAT, 0_TRUNC,0777);
        df2=open("err.txt",0_WRONLY,0_CREAT, 0_TRUNC,0777);
        close(1); dup (df2);
        close(2); dup(1);
    }
    execv("/bin/ls", arg);
}
\`\`\`

Código 3
\`\`\`c
main()
{
    int df1; df2;
    char *arg[]={"ls","-l","/root","/home",NULL};

    df1=open("out.txt",0_WRONLY,0_CREAT, 0_TRUNC,0777);
    df2=open("err.txt",0_WRONLY,0_CREAT, 0_TRUNC,0777);
    close(1); dup (df2);
    close(2); dup(1);
    execv("/bin/ls", arg);
}
\`\`\`

Código 4
\`\`\`c
main()
{
    int df1; df2;
    char *arg[]={"ls","-l","/root","/home",NULL};

    df1=open("out.txt",0_WRONLY,0_CREAT, 0_TRUNC,0777);
    df2=open("err.txt",0_WRONLY,0_CREAT, 0_TRUNC,0777);
    close(1); dup (df2);
    close(2); dup(1);
    if (fork()==0)
        execv("/bin/ls", arg);
}
\`\`\`

Rellenar el siguiente cuadro indicando lo que va a los ficheros "out.txt", "err.txt" y a la pantalla, tras la ejecución de cada uno de los códigos., tal como aparece para el código1`,
		tableFill: {
			headers: ["", 'fichero "out.txt"', 'fichero "err.txt"', "pantalla"],
			rows: [
				["Código 1", "---", "---", "mensaje1 mensaje2"],
				["Código 2", "{{blank}}", "{{blank}}", "{{blank}}"],
				["Código 3", "{{blank}}", "{{blank}}", "{{blank}}"],
				["Código 4", "{{blank}}", "{{blank}}", "{{blank}}"],
			],
		},
		correctAnswer: [
			"---",
			"mensaje1 mensaje2",
			"mensaje1 mensaje2",
			"---",
			"mensaje1 mensaje2",
			"---",
			"---",
			"mensaje1 mensaje2",
			"---",
		],
		development: `EXPLICACION: El código de redirección redirecciona salida y error estándar al fichero err.txt.

Código 2: La redirección se hace en el hijo, el padre ejecuta el exec sin redirección y el hijo con redirección

Código 3: Se hace la redirección y luego el exec

Código 4: El padre hace la redirección antes de crear el hijo. El hijo hereda la redirección y hace el exec

Código 1: out.txt ---; err.txt ---; pantalla mensaje1 mensaje2
Código 2: out.txt ---; err.txt mensaje1 mensaje2; pantalla mensaje1 mensaje2
Código 3: out.txt [vacío]; err.txt mensaje1 mensaje2; pantalla [vacío]
Código 4: out.txt [vacío]; err.txt mensaje1 mensaje2; pantalla [vacío]`,
	},
	{
		id: "2024-07_procesos_q3",
		examId: "2024-07",
		topic: "procesos",
		type: "text",
		points: 0.5,
		question: `Se muestra una planificación en un sistema monoprocesador.

|  0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  A | B | C | D | A | E | E | E | E | E | E | C | C | D | B | A | A | A | A | A  |

¿Es posible que se trate de una planificación round robin de quanto 2? Elegir a) (Si) o b) (No) y contestar lo que se pide en ese caso.

a) Si. Indique una posible duración de las ráfagas de CPU y e/s de los procesos así como sus instantes de llegada.

b) No. Justifíquese por qué.`,
		correctAnswer: `SI, es posible. La solución mas simple (no la única) sería:

|  PROCESO | LLEGADA | RAFAGAS  |
| --- | --- | --- |
|  A | 0 | 1-(3)-1-(10)-5 |
|  B | 1 | 1-(12)-1 |
|  C | 2 | 1-(8)-2 |
|  D | 3 | 1-(9)-1 |
|  E | 5 | 6 |

Los números entre paréntesis representan ráfagas de e/s y los sin paréntesis ráfagas de CPU, p.e 1-(2)-3 representa una ráfaga de CPU de 1, seguida de una ráfaga de e/s de 2, seguida de una ráfaga de CPU de 3

La solución no es única, por ejemplo

*ABCD llegan todos en el instante 0 en el orden ABCD y E en el instante 5, (resto de datos igual)

*ABCD llegan todos en el instante 0 en el orden ABCD, la primera ráfaga de e/s de A es de 1, y E llega en el instante 3 (resto de datos igual)

*A llega en el instante 0, BCD llegan en el instante 1 en el orden BCD, la primera ráfaga de e/s de A es de 1 y E llega en el instante 3 (resto de datos igual)

*...`,
	},
	{
		id: "2024-07_procesos_q4",
		examId: "2024-07",
		topic: "procesos",
		type: "table-fill",
		points: 0.5,
		question: `Sea el siguiente código en C, con todos los includes necesarios, que compila correctamente y que produce un ejecutable a.out.

Tanto a.out como f1.txt son del usuario u2, a.out es ejecutado por un usuario u1, desde el mismo directorio donde están a.out y f1.txt.

Completar el siguiente cuadro indicando las credenciales reales y efectivas del proceso que ejecuta a.out y si alguno de los descriptores df1 o df2 es -1 dependiendo de los permisos de a.out y f1.txt.

\`\`\`c
    int main (int argc, char *argv[])
    {
        int df1, df2;
        df1=open ("./f1.txt", 0_RDONLY);
        df2=open ("./f1.txt", 0_RDWR);
        printf ("%d, %d\\n", df1, df2);
    }
\`\`\``,
		tableFill: {
			headers: ["a.out", "f1.txt", "ruid", "euid", "df1=-1?", "df2=-1?"],
			rows: [
				[
					"rwxrwxrwx",
					"rwxrwxrwx",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwxr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwxr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwsr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwsr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rws---",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwxr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwxr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwsr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwsr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rws---",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
			],
		},
		correctAnswer: [
			"u1",
			"u1",
			"no",
			"no",
			"u1",
			"u2",
			"no",
			"no",
			"u1",
			"u2",
			"no",
			"no",
			"u1",
			"u2",
			"no",
			"no",
			"u1",
			"u2",
			"no",
			"no",
			"u1",
			"u2",
			"no",
			"no",
			"u1",
			"u1",
			"no",
			"si",
			"u1",
			"u1",
			"no",
			"si",
			"u1",
			"u1",
			"no",
			"si",
			"u1",
			"u1",
			"no",
			"si",
			"u1",
			"u1",
			"si",
			"si",
		],
		development: `EXPLICACIÓN: La credencial real es SIEMPRE la de quien ejecuta el fichero. Si el ejecutable tiene el bit setuid, exec cambia la credencial efectiva a la del propietario del ejecutable (o sea, cuando los permisos del ejecutable son rws-r-x-r-x, la credencial efectiva es u2).

Hay dos aperturas, df1 en modo solo lectura, y df2 en modo lectura/escritura. Cuando la credencial efectiva es u2 se miran los permisos de propietario y cuando la credencial efectiva es u1 se miran los permisos de resto ya que no sabemos si u1 pertenece al grupo del fichero (no importaría los permisos de resto y de grupo son los mismos)`,
	},
	{
		id: "2024-01_ficheros_p1",
		examId: "2024-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question: `Un sistema de archivos tipo UNIX tiene un tamaño de bloque de 8Kbytes, i-nodos con 12 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 4 bytes. *i)* Calcular el tamaño máximo que podría tener un fichero al usar la indirección doble (sumando lógicamente los bloques de la indirección simple más los 12 bloques de los punteros directos). *ii)* Calcular cuántos bloques de disco son necesarios (en el área de datos) para representar un archivo de tamaño 96 Gbytes + 103 Kbytes. Discriminar cuántos bloques son de datos y cuántos de índices. *iii)* Calcular la fragmentación interna de ese fichero.`,
		fillStatements: [
			{
				label: "i)",
				text: "Tamaño máximo del fichero con la indirección doble (sumando los bloques de la indirección simple y los 12 bloques directos): {{blank}}",
			},
			{ label: "ii)", text: "Nº de bloques de datos: {{blank}}" },
			{ label: "ii)", text: "Nº de bloques de índices: {{blank}}" },
			{
				label: "iii)",
				text: "Fragmentación interna del fichero: {{blank}} (bytes)",
			},
		],
		correctAnswer: [
			"32Gbytes + 16 Mbytes + 96 Kbytes",
			"12Mbloques + 13",
			"6149",
			"1024",
		],
		development: `Cada bloque de índices almacena 8192/4 = **2048 = 2^11 direcciones**.

**i)** Con la indirección doble se pueden direccionar:

$$
12 + 2048 + 2048 \\times 2048 = 4.196.364\\ \\text{bloques}
$$

$$
4.196.364 \\times 8\\ \\mathrm{Kbytes} = \\textbf{32 Gbytes + 16 Mbytes + 96 Kbytes}
$$

**ii)** Bloques de datos: 96 Gbytes = 96 × 2^20 bloques de 8 Kbytes = 12.582.912 bloques completos. Los 103 Kbytes restantes ocupan 103 × 1024 / 8192 = 12,875 → 12 bloques completos + 1 bloque parcial = 13. Total: 12.582.912 + 13 = **12Mbloques + 13** bloques de datos.

Bloques de índices:
- Los 12 primeros bloques son directos.
- Indirecta simple: 1 bloque de índice (cubre 2048 bloques). Quedan 12.582.925 - 12 - 2048 = 12.580.865.
- Indirecta doble: 1 bloque de primer nivel + 2048 bloques de segundo nivel = 2049 (cubre 2048² = 4.194.304 bloques). Quedan 12.580.865 - 4.194.304 = 8.386.561.
- Indirecta triple: 1 bloque de primer nivel + 2 bloques de segundo nivel (⌈4096/2048⌉) + 4096 bloques de tercer nivel (⌈8.386.561/2048⌉ = 4096) = 4099.

Total bloques de índices: 1 + 2049 + 4099 = **6149**.

**iii)** El último bloque parcial contiene 7168 bytes de datos (103 Kbytes = 12 × 8192 + 7168), por lo que la fragmentación interna es:

$$
8192 - 7168 = \\textbf{1024 bytes}
$$`,
	},
	{
		id: "2024-01_ficheros_p2",
		examId: "2024-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question: `En ese sistema de archivos UNIX (tamaño de bloque de 8Kbytes), el tamaño de la lista de inodos en disco es de 32 Mbytes. El superbloque mantiene un mapa de bits de inodos libres para determinar los inodos libres/ocupados de la lista de inodos. Ese mapa de bits, que es parte del superbloque, ocupa un total de 8 bloques. *i)* Calcular el tamaño (en bytes) de un inodo. *ii)* Si la lista de inodos comienza en el bloque lógico 10 (desde el inicio de la partición), ¿qué bloque lógico corresponde al inodo 1285?`,
		fillStatements: [
			{ text: "i) Tamaño del inodo: {{blank}} (bytes)" },
			{ text: "ii) Bloque lógico del inodo 1285: {{blank}}" },
		],
		correctAnswer: ["64", "20"],
		development: `**i)** El mapa de bits ocupa 8 bloques de 8192 bytes = 65536 bytes = 524.288 bits → permite controlar **524.288 inodos**. Como la lista de inodos ocupa 32 Mbytes:

$$
\\frac{32\\ \\mathrm{Mbytes}}{524.288\\ \\text{inodos}} = \\textbf{64 bytes/inodo}
$$

**ii)** Inodos por bloque: 8192 / 64 = **128**. El inodo 1285 ocupa la posición 1284 (los inodos se numeran desde 1) → bloque relativo ⌊1284/128⌋ = 10 dentro de la lista de inodos. Como la lista comienza en el bloque lógico 10:

$$
10 + 10 = \\textbf{20}
$$`,
	},
	{
		id: "2024-01_ficheros_p3",
		examId: "2024-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question: `Un proceso abre el archivo \`/home/juan/practicas/p1.c\`, cuyo número de inodo es el 5002 y su número de hard links inicial es 2. El tamaño del fichero es de 32 Gbytes y se suponen los datos referentes al sistema de ficheros del ejercicio P1 (tamaño de bloque, punteros de acceso directos e indirectos). Se suponen todos los permisos necesarios en acceso a directorios, apertura del fichero y cambio de sus permisos. Las cachés de datos e inodos están inicialmente vacías. Indicar lo siguiente referente al trozo de código:
\`\`\`c
int fd1=open("/home/juan/practicas/p1.c", O_RDONLY); /* es la primera apertura de fichero del proceso */
link("/home/juan/practicas/p1.c", "/home/juan/practicas/practica1.c"); /* crea hard link */
chmod("/home/juan/practicas/practica1.c", 0640);
symlink("/home/juan/practicas/practica1.c", "/home/juan/practicas/p1_slink"); /* crea link simbólico p1_slink */
int fd2=dup (fd1);

lseek(fd2, 2.000.000, SEEK_SET); /* SEEK_SET indica que el desplazamiento se considera a partir del origen del fichero */
char c=fgetc(fd2);
close(fd1); close (fd2);
unlink("/home/juan/practicas/practica1.c");
unlink("/home/juan/practicas/p1.c");
\`\`\`

Cada apartado puntúa 0.1p.`,
		fillStatements: [
			{
				label: "A.",
				text: "¿Cuál es el valor asignado al descriptor de fichero fd2?: {{blank}}",
			},
			{
				label: "B.",
				text: "Indica el número de bloques que el SO necesita leer en disco para obtener el valor de c con fgetc(fd2): {{blank}}",
			},
			{
				label: "C.",
				text: "Indica los permisos del inodo 5002 en formato rwxrwxrwx (después de ejecutar chmod): {{blank}}",
			},
			{
				label: "D.",
				text: "¿Cuál es el número de hard links del fichero /home/juan/practicas/p1_slink?: {{blank}}",
			},
			{
				label: "E.",
				text: "¿Cuál es el número de hard links del inodo 5002 después de ejecutar las dos llamadas unlink?: {{blank}}",
			},
		],
		correctAnswer: ["4", "2", "rw- r-- ---", "1", "1"],
		development: `**A.** Descriptores ocupados: 0 (stdin), 1 (stdout), 2 (stderr). fd1 = 3 (primera apertura del proceso) y fd2 = dup(fd1) = **4**.

**B.** lseek(fd2, 2.000.000, SEEK_SET) → bloque de datos ⌊2.000.000/8192⌋ = 244. Los 12 punteros directos cubren los bloques 0-11; la indirecta simple cubre los bloques 12-2059, por lo que el bloque 244 se accede a través de la indirecta simple. Como la caché de datos está vacía: lectura del bloque de índice indirecto (1) + lectura del bloque de datos (1) = **2**.

**C.** chmod 0640 → **rw- r-- ---**. El chmod se aplica al inodo 5002, compartido por ambos hard links (p1.c y practica1.c).

**D.** p1_slink es un enlace simbólico; su número de hard links es **1** y no cambia con los unlink.

**E.** Hard links iniciales de p1.c: 2. link(practica1.c) → 3. Tras unlink de practica1.c → 2, y tras unlink de p1.c → **1**. El inodo 5002 no se libera porque aún tiene 1 enlace.`,
	},
	{
		id: "2024-01_ficheros_p4",
		examId: "2024-01",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: `Indicar si es cierto/falso en cada pregunta. Cada apartado puntúa 0.1p. Cada respuesta errónea puntúa -0.1p. Cuestiones no respondidas no puntúan. La puntuación mínima de P4 es 0, es decir, en ningún caso P4 lleva a puntuación negativa para el total del examen.`,
		correctAnswer: {
			"A. El número de aperturas de un fichero se mantiene en el inodo en memoria, no en el inodo en disco (en la lista de inodos en disco). Cierto/Falso:":
				"V",
			"B. Al ejecutar la función *sin(x)* de la librería matemática, el proceso está ejecutando exclusivamente en modo usuario. Cierto/Falso:":
				"V",
			"C. La librería estándar de C (*libC*) incluye el código binario de *unlink()*. Cierto/Falso:":
				"F",
			"D. Las librerías dinámicas facilitan la actualización de componentes del SO. Cierto/Falso:":
				"V",
			"E. Un sistema de ficheros con registro (*journaling file system*) disminuye la fragmentación externa. Cierto/Falso:":
				"F",
			"F. La asociación entre el *uid* (*user identifier*) del inodo y el nombre simbólico del usuario (propietario del fichero) se encuentra en el fichero */etc/passwd* y puede obtenerse con *getpwuid*. Cierto/Falso:":
				"V",
		},
	},
	{
		id: "2024-01_memoria_1a",
		examId: "2024-01",
		topic: "memoria",
		type: "state-table",
		points: 0.5,
		question:
			"Un proceso tiene la cadena de referencias a páginas que se muestra y tiene asignados cuatro marcos de memoria. Las cuatro primeras referencias, esto es, las referencias a las páginas 2, 4, 5 y 1, producen necesariamente 4 fallos de página porque ninguna página del proceso estaba en memoria. ¿Cuál es el número total de fallos de página que se producen con el algoritmo de reemplazo FIFO Segunda Oportunidad en las 10 primeras referencias? Obviamente hay que contar esos 4 fallos iniciales en el total. Tanto la asignación de páginas a frames como el total de número de fallos deben ser correctos para puntuar la pregunta. Deja vacías las celdas de los marcos desocupados.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Marco / referencia",
				columns: [
					{
						label: "1 · 2",
					},
					{
						label: "2 · 4",
					},
					{
						label: "3 · 5",
					},
					{
						label: "4 · 1",
					},
					{
						label: "5 · 3",
					},
					{
						label: "6 · 5",
					},
					{
						label: "7 · 6",
					},
					{
						label: "8 · 2",
					},
					{
						label: "9 · 5",
					},
					{
						label: "10 · 3",
					},
				],
				rows: [
					{
						label: "Marco 1",
						answers: ["2", "2", "2", "2", "3", "3", "3", "3", "3", "3"],
					},
					{
						label: "Marco 2",
						answers: ["", "4", "4", "4", "4", "4", "6", "6", "6", "6"],
					},
					{
						label: "Marco 3",
						answers: ["", "", "5", "5", "5", "5", "5", "5", "5", "5"],
					},
					{
						label: "Marco 4",
						answers: ["", "", "", "1", "1", "1", "1", "2", "2", "2"],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Cantidad",
					},
				],
				rows: [
					{
						label: "Fallos de página",
						answers: ["7"],
					},
				],
			},
		],
		correctAnswer:
			"FIFO Segunda Oportunidad (algoritmo del reloj) con 4 marcos. Cada página cargada/referenciada tiene el bit de referencia a 1; al reemplazar se recorre el reloj desde la posición actual dando una segunda oportunidad (se limpia el bit y se avanza) a las páginas con bit de referencia a 1.\n\n- Referencia 5 (página 3): fallo. Las páginas 2, 4, 5 y 1 tienen el bit de referencia a 1 (se limpian en una vuelta completa) y se reemplaza la página 2 por la 3 → marcos [3, 4, 5, 1].\n- Referencia 7 (página 6): fallo. El reloj está en la posición de la página 4, con bit 0 → se reemplaza por 6 → [3, 6, 5, 1].\n- Referencia 8 (página 2): fallo. El reloj está en la página 5, que fue referenciada (bit 1) → se limpia y se avanza; la página 1 tiene bit 0 → se reemplaza por 2 → [3, 6, 5, 2].\n- Referencias 6, 9 y 10 (páginas 5, 5 y 3): aciertos.\n\nTotal de fallos: **7**. Contenido final de los marcos: **3, 6, 5, 2**.",
	},
	{
		id: "2024-01_memoria_1b",
		examId: "2024-01",
		topic: "memoria",
		type: "matching",
		points: 0.5,
		question: `Respecto al algoritmo de reemplazo FIFO Segunda Oportunidad de la pregunta anterior, conteste SI/NO y la razón a las siguientes preguntas:`,
		correctAnswer: {
			"B1. ¿Puede este algoritmo aplicarse con asignación variable de memoria a procesos y reemplazo global? Conteste SI/NO y la razón":
				"SI",
			"B2. ¿Para implementar este algoritmo es necesario el bit de referencia? Conteste SI/NO y la razón":
				"SI",
			"B3. ¿Para implementar este algoritmo es necesario el bit de presencia? Conteste SI/NO y la razón":
				"SI",
			"B4. ¿Para implementar este algoritmo es necesario el dirty bit (bit de modificación)? Conteste SI/NO y la razón":
				"NO",
			"B5. ¿Para implementar este algoritmo es necesario el lock bit? Conteste SI/NO y la razón":
				"NO",
		},
		explanation: `**B1:** SI, el algoritmo (en su variante de reloj) puede usarse con asignación variable de memoria a procesos y reemplazo global: se mantiene un reloj sobre todos los marcos y se busca la página víctima entre los marcos del sistema.

**B2:** SI, el bit de referencia es la esencia del algoritmo: permite dar la "segunda oportunidad" a las páginas referenciadas recientemente.

**B3:** SI, hace falta el bit de presencia para saber si una página está en memoria; si no está presente se produce el fallo de página.

**B4:** NO, el algoritmo no necesita saber si la página ha sido modificada: no distingue entre páginas limpias y sucias a la hora de elegir víctima (en una implementación con soporte hardware de escritura diferida puede usarse para optimizar, pero no es necesario).

**B5:** NO, el algoritmo no necesita bloquear páginas en memoria.

Explicado todo en las clases de la asignatura.`,
	},
	{
		id: "2024-01_memoria_2",
		examId: "2024-01",
		topic: "memoria",
		type: "text",
		points: 1.0,
		question: `Considere este código. Debe escribir en el espacio reservado 10 sentencias printf para obtener (las direcciones en hexadecimal):
\`\`\`c
#include <stdlib.h>
#include <stdio.h>
#include <unistd.h>
#include <string.h>

int f1(int f)
{
    int a,b;
    a=4;
    b=a++;
    return(a+b+f);
}

int main(int argc, char *s[], char *t[])
{
    char *d;
    double e;

    e= (double) f1(3);
    d=(char *) malloc(100);
    strcpy(d,"alfa");

    /* escribir aquí las 10 sentencias printf */

    free(d);
    exit(0);
}
\`\`\`

1. dirección de una variable almacenada en la pila de usuario
2. dirección de otra variable almacenada en la pila de usuario
3. una dirección del heap
4. otra dirección del heap
5. número de tokens de la línea de comando como entero
6. una dirección del segmento de código del programa
7. otra dirección del segmento de código del programa
8. el nombre del ejecutable como string
9. la primera variable de entorno como string
10. la dirección del array de punteros a las variables de entorno`,
		correctAnswer: `Las 10 sentencias printf (una posible solución, la que aparece en el examen):

\`\`\`c
printf ("dir variable almacenada en pila usuario: %p\\n",&d);
printf ("dir otra variable almacenada en pila usuario: %p\\n",&e);
printf ("una dir heap: %p\\n",&d[0]);
printf ("otra dir heap: %p\\n",&d[1]);
printf ("num tokens linea comando como entero: %d\\n",argc);
printf ("dir segmento código del programa: %p\\n",f1);
printf ("otra dir segmento código del programa %p\\n",f1 +1);
printf ("nombre del ejecutable como string %s\\n",s[0]);
printf ("primera variable de entorno como string %s\\n",t[0]);
printf ("dir array punteros a las var entorno %p\\n",&t);
\`\`\``,
	},
	{
		id: "2024-01_es_1",
		examId: "2024-01",
		topic: "entrada-salida",
		type: "text",
		points: 1.0,
		question: `Este código se compila y ejecuta sin errores; considere además una ejecución en la que las llamadas al sistema no devuelven error. Debe indicar cuál es la salida que se produce por el terminal (o indique NINGUNA si la salida es nula) y el contenido del archivo 1.txt al finalizar la ejecución (o indique VACÍO si existe con 0 bytes, o BORRADO si ha sido borrado). Finalmente debe dar una explicación de lo que hace el código y por qué produce esa salida; sin esta explicación la pregunta no consigue puntuación.
\`\`\`c
#include <stdlib.h>
#include <stdio.h>
#include <unistd.h>
#include <fcntl.h>

int main(int argc, char *s[], char *t[])
{
    int fda, fdb, pid;
    if ((fda=open("./1.txt", O_CREAT | O_TRUNC | O_RDWR ,0777))==-1){
        perror("No se puede abrir fichero objetivo");
        exit(0);
    }
    fdb=dup(STDOUT_FILENO);
    close(STDOUT_FILENO);
    dup(fda);

    write(STDOUT_FILENO, "1.TXT-CREATED-", 14);

    if ((pid=fork())==-1) {
        perror("Fallo en fork");
        exit(0);
    }
    else if (pid==0)
        write(STDOUT_FILENO, "A", 1);
    else { }

    write(STDOUT_FILENO, "B", 1);

    close(STDOUT_FILENO);
    dup(fdb);

    write(STDOUT_FILENO, "Y", 1);
    write(STDOUT_FILENO, "Z", 1);

    close(fdb);
    exit(0);
}
\`\`\``,
		correctAnswer: `**Salida por terminal:** YZYZ

**Contenido de 1.txt:** 1.TXT-CREATED-BAB

**Explicación:** fdb = dup(1) guarda una copia del descriptor 1 (terminal) → fdb = 3. A continuación close(1) libera el descriptor 1 y dup(fda) lo duplica en el descriptor libre más bajo → el descriptor 1 apunta ahora a 1.txt (con O_TRUNC). Por tanto el write de "1.TXT-CREATED-" va al fichero 1.txt. Tras el fork, el hijo y el padre comparten la misma entrada de la Tabla de Ficheros Abiertos (y por tanto el mismo offset); el hijo escribe "A" y ambos procesos escriben "B" en el fichero → "1.TXT-CREATED-BAB" (el orden de A y B puede variar: en las partes en las que dos procesos se ejecutan concurrentemente son posibles otros entrelazados). Después, ambos procesos cierran el descriptor 1 y ejecutan dup(fdb): el descriptor 1 vuelve a apuntar al terminal; ambos escriben "Y" y "Z" → "YZYZ" en el terminal.`,
	},
	{
		id: "2024-01_procesos_q1",
		examId: "2024-01",
		topic: "procesos",
		type: "matching",
		points: 1.0,
		repeated: true,
		question: `Responda Verdadero/Falso (o no conteste) a cada pregunta (correcta 0.1; incorrecta -0.1). La puntuación mínima es cero para esta pregunta.`,
		correctAnswer: {
			"1. En un Sistema Operativo Multiusuario, el número de usuarios que puede soportar está limitado por el microprocesador. Cierto/Falso:":
				"F",
			"2. Sólo un proceso con credencial efectiva del root puede cambiar sus credenciales mediante una de las llamadas exec. Cierto/Falso:":
				"F",
			"3. Los manejadores de interrupción se almacenan en la pila del kernel. Cierto/Falso:":
				"F",
			"4. Un proceso zombie no ocupa una entrada en la tabla de procesos. Cierto/Falso:":
				"F",
			"5. Las llamadas al sistema exec pueden reemplazar los datos y la pila de un proceso, pero no el código. Cierto/Falso:":
				"F",
			"6. Inmediatamente después de su creación, un proceso creado mediante fork() tiene SIEMPRE la misma credencial efectiva que su proceso padre, aunque la real puede no coincidir. Cierto/Falso:":
				"F",
			"7. Todo proceso es una sucesión de ráfagas de CPU y e/s y comienza y termina SIEMPRE (independientemente del S.O.) con una ráfaga de CPU. Cierto/Falso:":
				"V",
			"8. Un algoritmo apropiativo siempre produce más cambios de contexto (o como mucho los mismos) que uno no apropiativo. Cierto/Falso:":
				"V",
			"9. La prioridad es un entero y su rango de valores depende, en parte, del microprocesador, p.e. una versión de linux para procesadores intel probablemente tenga distintos valores para las prioridades que la misma versión para procesadores superSPARC. Cierto/Falso:":
				"F",
			"10. En un sistema tipo UNIX, la Tabla de Ficheros Abiertos del sistema es parte de los datos de kernel. Cierto/Falso:":
				"V",
		},
	},
	{
		id: "2024-01_procesos_q2",
		examId: "2024-01",
		topic: "procesos",
		type: "table-fill",
		points: 0.75,
		question: `Se muestra el código de un shell para la ejecución creando procesos en primer y segundo plano. tr es un array terminado a NULL de punteros a caracter con el ejecutable y sus parámetros. Asumimos que un & al final indica ejecución en segundo plano. Se supone además que dicho shell lleva una lista de los procesos que ejecuta en segundo plano (LP). Para cada una de las sentencias marcadas /*UNO*/, /*DOS*/ y /*TRES*/ decir si es NECESARIA, INCORRECTA o SUPERFLUA (no es necesaria ni incorrecta, es decir el código funciona tanto con ella como sin ella) justificándolo adecuadamente.
\`\`\`c
ListaProcesos LP;
...
int ComprobarSegundoPlano(char *tr[])
{
    int i;
    for (i=0; tr[i]!=NULL; i++)
    if (!strcmp(tr[i],"&")){
    tr[i]=NULL;    /*UNO*/
    return 1;
    }
    return 0;
}
void Proceso (char *tr[])
{
    int back;
    pid_t pid;
    back=ComprobarSegundoPlano (tr);
    if ((pid=fork())==-1){
    perror ("Impossible crear proceso");
    return;
    }
    if (pid==0){
    if (execvp(tr[0], tr)==-1)
    perror ("Impossible ejecutar");
    exit(255);    /*DOS*/
    }
    if (!back)
    wait (NULL);    /*TRES*/
    else
    MeterProceso(&LP,pid,tr);
}
\`\`\``,
		tableFill: {
			headers: ["Sentencia", "Clasificación"],
			rows: [
				["/*UNO*/ tr[i]=NULL;", "{{blank}}"],
				["/*DOS*/ exit(255);", "{{blank}}"],
				["/*TRES*/ wait(NULL);", "{{blank}}"],
			],
		},
		correctAnswer: ["NECESARIA", "NECESARIA", "INCORRECTA"],
		development: `| Sentencia | Clasificación | Justificación |
| --- | --- | --- |
| UNO | **NECESARIA** | El & es un símbolo del shell para indicar que la ejecución es en segundo plano. Si no hacemos tr[i]=NULL, el programa a ejecutar recibe el símbolo & como parámetro, lo cual es incorrecto. |
| DOS | **NECESARIA** | En el caso de que execvp falle (ejecutable no existe, falta de permisos de ejecución, formato incorrecto de ejecutable...), debemos terminar la ejecución del proceso hijo; de lo contrario, cada vez que execvp no pueda ejecutar lo que se le pide, habrá otra copia del shell. |
| TRES | **INCORRECTA** | En el caso de que la ejecución no sea en segundo plano (!back) el shell debe esperar, pero dado que hay procesos en segundo plano, deberá usar waitpid para esperar específicamente por el proceso en primer plano, ya que wait espera por cualquiera (p.e. uno de los que esté en segundo plano). Lo correcto sería usar waitpid (pid, NULL, 0). |`,
	},
	{
		id: "2024-01_procesos_q3",
		examId: "2024-01",
		topic: "procesos",
		type: "state-table",
		points: 0.75,
		question:
			"Un sistema tiene una planificación con múltiples colas. Hay tres colas: la cola SYS para procesos del sistema, la cola INT para procesos interactivos de los usuarios y la cola BAT para procesos no interactivos. La planificación entre las colas es por prioridades apropiativas, siendo la cola SYS la cola de prioridad más alta y la cola BAT la de prioridad más baja. La planificación en la cola SYS es un RR de cuanto 1, la cola INT lleva una planificación RR de cuanto 3 y la cola BAT se planifica por FCFS. Mostrar la planificación de la CPU en el cuadro para los siguientes procesos: A, proceso interactivo de usuario, con una ráfaga CPU de 7 y llega en el instante 0; B, proceso interactivo de usuario, con una ráfaga CPU de 4 y que llega en el instante 1; C, proceso del sistema con una ráfaga CPU de 6 y que llega en el instante 6; D, proceso del sistema con una ráfaga CPU de 3 y que llega en el instante 12.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Intervalo desde",
				columns: [
					{
						label: "0",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "1",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "2",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "3",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "4",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "5",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "6",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "7",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "8",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "9",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "10",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "11",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "12",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "13",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "14",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "15",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "16",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "17",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "18",
						options: ["A", "B", "C", "D"],
					},
					{
						label: "19",
						options: ["A", "B", "C", "D"],
					},
				],
				rows: [
					{
						label: "CPU",
						answers: [
							"A",
							"A",
							"A",
							"B",
							"B",
							"B",
							"C",
							"C",
							"C",
							"C",
							"C",
							"C",
							"D",
							"D",
							"D",
							"A",
							"A",
							"A",
							"B",
							"A",
						],
					},
				],
			},
		],
		correctAnswer:
			"| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| A | A | A | B | B | B | C | C | C | C | C | C | D | D | D | A | A | A | B | A |\n\n- Instante 0: llega A (INT, ráfaga 7). Ejecuta su cuanto RR de 3: 0-3 (usa 3 de 7).\n- Instante 1: llega B (INT, ráfaga 4), pasa a la cola INT detrás de A.\n- Instante 3: A agota su cuanto; B ejecuta su cuanto RR de 3: 3-6 (usa 3 de 4).\n- Instante 6: llega C (SYS, ráfaga 6). La cola SYS tiene prioridad más alta → apropia a B. C ejecuta 6-12 (cuanto 1, pero es el único proceso de la cola SYS).\n- Instante 12: C termina y llega D (SYS, ráfaga 3) → D ejecuta 12-15.\n- Instante 15: D termina; vuelve la cola INT: A (le quedan 4) ejecuta su cuanto de 3: 15-18; B (le queda 1) ejecuta 18-19; A (le queda 1) ejecuta 19-20.\n\nPlanificación final: **A A A B B B C C C C C C D D D A A A B A**.",
	},
	{
		id: "2023-07_ficheros_p1",
		examId: "2023-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question: `Un sistema de archivos tipo UNIX System V tiene un tamaño de bloque de 2 Kbytes, i-nodos con 10 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 4 bytes. Calcular cuántos bloques son necesarios en el área de datos para representar un fichero con un tamaño de 516 Mbytes + 1048 bytes, diferenciando entre bloques de datos y bloques de índices.`,
		fillStatements: [
			{ text: "Nº bloques de datos: {{blank}}" },
			{ text: "Nº de bloques de índices: {{blank}}" },
			{ text: "Fragmentación interna del fichero: {{blank}}" },
		],
		correctAnswer: ["258K+1", "519", "1000 bytes"],
		development: `**Cálculo:** Bloque de 2 Kbytes y direcciones de bloque de 4 bytes → cada bloque de índices almacena 2048/4 = 512 direcciones.

Bloques de datos: 516 Mbytes = 516 × 1024 = 528384 Kbytes → 528384 / 2 = 264192 bloques completos de 2 Kbytes. Los 1048 bytes restantes ocupan un bloque parcial más → **264193 = 258K + 1 bloques de datos**.

Bloques de datos que necesitan índice: 264193 - 10 directos = 264183.

- Indirecta simple: 1 bloque de índice (cubre 512 bloques).
- Quedan 264183 - 512 = 263671 bloques para la indirecta doble → 1 bloque de primer nivel + 512 bloques de segundo nivel.
- Quedan 263671 - 262144 = 1527 bloques para la indirecta triple → 1 bloque de primer nivel + 1 bloque de segundo nivel + ⌈1527/512⌉ = 3 bloques de tercer nivel.

Total bloques de índices: 1 + (1 + 512) + (1 + 1 + 3) = **519**.

Fragmentación interna: 2048 - 1048 = **1000 bytes**.`,
	},
	{
		id: "2023-07_ficheros_p2",
		examId: "2023-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.2,
		question: `En ese sistema de archivos UNIX (P1, tamaño de bloque de 2 Kbytes), el *boot* ocupa los 3 primeros bloques de su partición de disco. Por tanto, el *superbloque* comienza en el bloque lógico 3 de la partición de disco del sistema de ficheros (se numera a partir del bloque 0). El fichero "datos" tiene asociado el inodo 60 (los inodos comienzan con el inodo 1) y ese inodo está en el bloque (lógico) 13 desde el principio de la partición. El tamaño del inodo es de 64 bytes. Calcula el tamaño (en Kbytes, no bloques) del *superbloque* y el bloque lógico (desde el principio de la partición) correspondiente al inodo 3201.`,
		fillStatements: [
			{ text: "Tamaño del *superbloque*: {{blank}} (Kbytes)" },
			{ text: "Bloque lógico del inodo 3201: {{blank}}" },
		],
		correctAnswer: ["18", "112"],
		development: `Inodos por bloque: 2048 / 64 = **32 inodos por bloque**.

El inodo 60 está en el bloque lógico 13. Los inodos se numeran desde 1: el inodo 60 ocupa la posición 59 → bloque relativo ⌊59/32⌋ = 1 dentro de la lista de inodos. Por tanto la lista de inodos comienza en el bloque lógico 13 - 1 = **12**.

El *superbloque* va del bloque 3 al 11 → 12 - 3 = 9 bloques × 2 Kbytes = **18 Kbytes**.

Inodo 3201: posición 3201 - 1 = 3200 → bloque relativo 3200/32 = 100 → bloque lógico 12 + 100 = **112**.`,
	},
	{
		id: "2023-07_ficheros_p3",
		examId: "2023-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question: `En el sistema de archivos del problema P1 (tamaño de bloque 2 Kbytes, 10 punteros directos, ...), tenemos el archivo \`/home/juan/so/p1.c\` con un tamaño de 3 Mbytes e inodo número 6549 con número de hard links inicial de 2. Al ejecutar un proceso (con el código principal indicado a continuación), el usuario efectivo del proceso coincide con el propietario del fichero (p1.c), y tiene además los permisos de acceso y lectura a los directorios *raíz*, *home*, *juan* y *so*. Las cachés de datos e inodos están inicialmente vacías y la entrada p1.c está en el segundo bloque de su directorio padre (so), mientras las demás entradas están en el primer bloque de su directorio padre. Indicar lo siguiente referente al trozo de código:

\`\`\`c
struct stat buf, char c;
int fd1,fd2,fd3;
chmod("/home/juan/so/p1.c", 0752);
printf("%s", convertir_permisos(0752)); /* se convierten los permisos en octal a formato rwxrwxrwx y se imprimen*/
fd1=open("/home/juan/so/p1.c", O_RDONLY); /* es la primera apertura de fichero del proceso */
link("/home/juan/so/p1.c", "/home/juan/so/practica1.c"); /* se crea hard link practica1.c */
symlink("/home/juan/so/practica1.c", "/home/juan/so/slink_practica1.c"); /* se crea link simbólico a practica1.c */
fd2=open("/home/juan/so/practica1.c", O_RDONLY); /*segunda apertura */
lseek(fd2, 524288, SEEK_SET); /* 524288 = 2^19 */
/* SEEK_SET indica que el desplazamiento se considera a partir del origen del fichero */
c=fgetc(fd2);
fd3=dup(fd2);
close(fd2); close(fd1); close (fd3);
unlink("/home/juan/so/p1.c");
\`\`\``,
		fillStatements: [
			{
				label: "A.",
				text: "¿Cuál es el número de accesos necesarios a disco, únicamente en el área de datos, en la primera apertura de p1.c?: {{blank}}",
			},
			{
				label: "B.",
				text: "Indica el número de bloques que el SO necesita leer en disco para obtener el valor de c en fgetc(fd2): {{blank}}",
			},
			{
				label: "C.",
				text: "¿Cuál es el valor asignado al descriptor de fichero fd3?: {{blank}}",
			},
			{
				label: "D.",
				text: "Al ejecutar unlink, ¿cuántos bloques de datos (no índices) del fichero p1.c se liberan en el área de datos?: {{blank}}",
			},
			{
				label: "E.",
				text: "¿Cuál es el número de hard links de slink_practica1.c después de ejecutar unlink?: {{blank}}",
			},
			{
				label: "F.",
				text: "Indica los permisos del fichero que se imprimen en formato rwxrwxrwx: {{blank}}",
			},
		],
		correctAnswer: ["5", "2", "5", "0", "1", "rwx r-x -w-"],
		development: `**A.** Accesos en el área de datos en la primera apertura de p1.c: bloque del directorio raíz (1) + bloque de *home* (1) + bloque de *juan* (1) + primer bloque de *so* (1) + segundo bloque de *so*, donde está la entrada p1.c (1) = **5**. La lectura del inodo 6549 se produce en la lista de inodos, no en el área de datos.

**B.** lseek(fd2, 524288, SEEK_SET) → bloque de datos 524288/2048 = 256. Los 10 punteros directos cubren los bloques 0-9; la indirecta simple cubre los bloques 10-521, por lo que el bloque 256 se accede a través de la indirecta simple. Como la caché de datos está vacía: lectura del bloque de índice indirecto (1) + lectura del bloque de datos (1) = **2**.

**C.** Descriptores ocupados: 0 (stdin), 1 (stdout), 2 (stderr). fd1 = 3 (primera apertura), fd2 = 4 (segunda apertura), fd3 = dup(fd2) = **5**.

**D.** Tras crear el hard link practica1.c el fichero tiene 3 enlaces; unlink de p1.c lo deja en 2 → el inodo 6549 no se libera → **0** bloques de datos liberados.

**E.** slink_practica1.c es un enlace simbólico; su número de hard links es **1** y no cambia con el unlink de p1.c.

**F.** chmod 0752 → **rwx r-x -w-**.`,
	},
	{
		id: "2023-07_ficheros_p4",
		examId: "2023-07",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: `Indicar si es cierto/falso en cada pregunta. (Cada apartado puntúa 0.1p. Cada respuesta errónea puntúa -0.1. Cuestiones no respondidas no puntúan. La puntuación mínima de esta parte es 0.)`,
		correctAnswer: {
			"A. El S.O. puede abrir varias veces un fichero y con distintos modos de apertura, y ese número de aperturas se mantiene en el inodo en memoria, pero no en el inodo en la Lista de Inodos en disco. Cierto/Falso:":
				"V",
			"B. Al linear un código con una librería dinámica, las funciones necesarias de la librería se integran en el fichero ejecutable. Cierto/Falso:":
				"F",
			"C. Al ejecutar la función *printf* de C se incrementa tanto el tiempo de ejecución en modo usuario como en modo sistema. Cierto/Falso:":
				"V",
			"D. Es posible crear *hard links* entre diferentes sistemas de ficheros montados. Cierto/Falso:":
				"F",
			"E. La idea fundamental de un sistema de ficheros Unix basado en registro (*journaling file system*) es llevar control/registro de las creaciones y eliminaciones de los ficheros a lo largo del tiempo. Cierto/Falso:":
				"F",
			"F. El *Buffer Cache* reduce tanto el número de lecturas como de escrituras físicas sobre los discos montados. Cierto/Falso:":
				"V",
		},
	},
	{
		id: "2023-07_memoria_1",
		examId: "2023-07",
		topic: "memoria",
		type: "matching",
		points: 1.0,
		question: `Cada una de las preguntas siguientes son de responder V/F (Verdadero/Falso) o no responder. Respuesta correcta: +0.1; Respuesta incorrecta: -0.1. Puntuación mínima para esta pregunta: 0.`,
		correctAnswer: {
			"1. En sistemas con tablas de páginas multinivel, sólo las páginas del último nivel de la tabla de páginas almacenan la dirección de páginas físicas.":
				"F",
			"2. Las entradas de una tabla de páginas invertida, además de bits de control y otros usos, almacenan la dirección de la página física que se corresponde con una página lógica.":
				"F",
			"3. Una llamada al sistema fork() con el mecanismo copy-on-write no copia la tabla de páginas del proceso padre en el proceso hijo.":
				"F",
			"4. Una llamada al sistema vfork() no copia la tabla de páginas del proceso padre en el proceso hijo.":
				"V",
			"5. Un servicio de fallo de página siempre tiene que actualizar la tabla de páginas del proceso.":
				"V",
			"6. El Working Set de un proceso calculado en sus últimas 1000 referencias a memoria es siempre mayor o igual al calculado en sus últimas 500 referencias a memoria.":
				"V",
			"7. En un sistema con paginación por demanda pura, para que un proceso pueda ejecutar su primera instrucción se necesita prepaginar la página de código que contiene la primera instrucción antes de que el proceso pase al estado en ejecución.":
				"F",
			"8. En un sistema de memoria basado en un registro base y un registro límite no puede haber intercambio de procesos a disco.":
				"F",
			"9. El sistema operativo Linux, gestiona la memoria con segmentación paginada.":
				"V",
			"10. Una ventaja de las librerías de enlace dinámico con respecto a las librerías de enlace estático es el ahorro de memoria física.":
				"V",
		},
	},
	{
		id: "2023-07_memoria_2a",
		examId: "2023-07",
		topic: "memoria",
		type: "fill",
		points: 0.4,
		question: `Un sistema de paginación utiliza direcciones lógicas de 16 bits y páginas de 4 Kilobytes. A continuación se muestran las tablas de páginas de dos procesos en ejecución, Proceso 1 y Proceso 2. Solo las entradas e información necesaria para la traducción de direcciones se muestran en la tabla (los bits de permiso y otros no se muestran), y los valores se muestran en decimal. Traduzca las direcciones lógicas a sus direcciones físicas correspondientes.

Tabla de páginas del Proceso 1 (P1):

| Página | Marco |
| --- | --- |
| 0 | 3 |
| 1 | 7 |
| 2 | 1 |
| 3 | 5 |

Tabla de páginas del Proceso 2 (P2):

| Página | Marco |
| --- | --- |
| 0 | 2 |
| 1 | 0 |
| 2 | 6 |
| 3 | 4 |`,
		fillStatements: [
			{ label: "P1 (11034)", text: "Dirección física: {{blank}}" },
			{ label: "P2 (12345)", text: "Dirección física: {{blank}}" },
		],
		correctAnswer: ["6938", "16441"],
		development: `Páginas de 4 Kbytes = 4096 bytes.

**P1:** 11034 / 4096 = 2 (página 2), offset 2842. La TP de P1 dice página 2 → marco 1. Dirección física: 1 × 4096 + 2842 = **6938**.

**P2:** 12345 / 4096 = 3 (página 3), offset 57. La TP de P2 dice página 3 → marco 4. Dirección física: 4 × 4096 + 57 = **16441**.`,
	},
	{
		id: "2023-07_memoria_2b",
		examId: "2023-07",
		topic: "memoria",
		type: "text",
		points: 0.2,
		question: `Si el sistema no tiene memoria virtual, ¿podría ejecutar simultáneamente otros dos procesos P3 y P4, copias de P1 y P2 respectivamente? Si/No, ¿por qué?`,
		correctAnswer: `Sí, si tiene suficiente memoria física instalada y las entradas en la TP tienen bits suficientes para direccionar ese número de frames.`,
	},
	{
		id: "2023-07_memoria_2c",
		examId: "2023-07",
		topic: "memoria",
		type: "text",
		points: 0.2,
		question: `Si el sistema no tiene memoria virtual, ¿podría ejecutar simultáneamente, con P1 y P2, otro proceso P3 que necesite 20 páginas lógicas para su ejecución? Si/No, ¿por qué?`,
		correctAnswer: `No. Las direcciones lógicas sólo tienen 4 bits para el número de página. Máximo 16 páginas lógicas de un proceso.`,
	},
	{
		id: "2023-07_memoria_2d",
		examId: "2023-07",
		topic: "memoria",
		type: "table-fill",
		points: 0.2,
		question: `Construye una tabla de páginas invertida para un sistema que pueda ejecutar simultáneamente los procesos P1 y P2 del apartado a). Rellena el identificador de proceso y el número de página lógica que ocupa cada marco.`,
		tableFill: {
			headers: ["Marco", "Process ID", "Número página"],
			rows: [
				["0", "{{blank}}", "{{blank}}"],
				["1", "{{blank}}", "{{blank}}"],
				["2", "{{blank}}", "{{blank}}"],
				["3", "{{blank}}", "{{blank}}"],
				["4", "{{blank}}", "{{blank}}"],
				["5", "{{blank}}", "{{blank}}"],
				["6", "{{blank}}", "{{blank}}"],
				["7", "{{blank}}", "{{blank}}"],
			],
		},
		correctAnswer: [
			"2",
			"1",
			"1",
			"2",
			"2",
			"0",
			"1",
			"0",
			"2",
			"3",
			"1",
			"3",
			"2",
			"2",
			"1",
			"1",
		],
		development: `La tabla de páginas invertida tiene una entrada por marco físico. Para cada marco se indica qué proceso lo usa y qué página lógica de ese proceso reside en él.

De las tablas de páginas del apartado a):

| Proceso | Página lógica | Marco |
| --- | --- | --- |
| P1 | 0 | 3 |
| P1 | 1 | 7 |
| P1 | 2 | 1 |
| P1 | 3 | 5 |
| P2 | 0 | 2 |
| P2 | 1 | 0 |
| P2 | 2 | 6 |
| P2 | 3 | 4 |

Invertida (por marco): marco 0 → P2 página 1; marco 1 → P1 página 2; marco 2 → P2 página 0; marco 3 → P1 página 0; marco 4 → P2 página 3; marco 5 → P1 página 3; marco 6 → P2 página 2; marco 7 → P1 página 1.`,
	},
	{
		id: "2023-07_procesos_q1",
		examId: "2023-07",
		topic: "procesos",
		type: "matching",
		points: 1.0,
		question: `Responda Verdadero/Falso (o no conteste) a cada pregunta (0.1 cada una). Respuesta incorrecta: -0.1. La puntuación mínima es cero para esta pregunta.`,
		correctAnswer: {
			'1. Un sistema Operativo Multiproceso solo puede correr en ordenadores cuyo microprocesador tenga la instrucción "crear proceso".':
				"F",
			"2. En un Sistema Operativo Multiusuario, el número de usuarios que puede soportar está limitado por el microprocesador.":
				"F",
			"3. El administrador (root) de un sistema puede decidir que un proceso cualquiera se ejecute todo el rato en modo kernel.":
				"F",
			"4. Un proceso zombie ocupa una entrada en la tabla de procesos.": "V",
			"5. La credencial efectiva de un proceso puede cambiar al hacer una llamada exec.":
				"V",
			"6. Después de hacer fork() las credenciales reales y efectivas de los procesos padre e hijo son exactamente las mismas.":
				"V",
			"7. Un proceso con la mínima prioridad puede usar el 100% de la CPU si no hay más procesos listos (runnable) en el sistema.":
				"V",
			"8. Desde el punto de vista de tiempo de CPU dedicado a los procesos de usuario un algoritmo no apropiativo es más eficiente que uno apropiativo.":
				"V",
			'9. La instrucción "cambiar prioridad" existe en los microprocesadores actuales y además es una instrucción privilegiada.':
				"F",
			"10. En un sistema, todos los procesos creados mediante fork() tienen el mismo conjunto de variables de entorno.":
				"F",
		},
	},
	{
		id: "2023-07_procesos_q2",
		examId: "2023-07",
		topic: "procesos",
		type: "text",
		points: 0.5,
		question: `Queremos que un shell lleve una lista de procesos que ejecuta en segundo plano; en el cuadro vemos la declaración de la lista (implementada como array) y la función ActualizarListaProcesos, que será invocada para actualizar la lista de procesos en segundo plano. Se supone que el shell mete los procesos (con los valores adecuados en su struct PROCESO) al ser creados como ACTIVOS. En el apéndice puede verse la documentación de las llamadas al sistema y macros utilizadas.

\`\`\`c
#define ACTIVO 1
#define PARADO 2
#define SENALADO 4
#define TERMINADO 8
#define ALL 15

struct PROCESO {
    pid_t pid;
    uid_t uid;
    int estado;
    int valor;    /*para almacenar el valor o la senal*/
    time_t hora;
    char *linea;
};

struct LISTAPROC {
    struct PROCESO d[MAXLISTAPROC];
    int fin;
};
typedef struct LISTAPROC TLISTAPROC;
...
void actualizarProceso (struct PROCESO* p)
{
    int est;

    if (waitpid(p->pid,&est,WNOHANG |WUNTRACED |WCONTINUED)!=-1){
    if (WIFEXITED(est))
    {p->estado=TERMINADO; p->valor=WEXITSTATUS(est);}
    else if (WIFSIGNALED(est))
    {p->estado=SENALADO; p->valor=WTERMSIG(est);}
    else if (WIFSTOPPED(est))
    {p->estado=PARADO; p->valor=WSTOPSIG(est);}
    else if (WIFCONTINUED(est))
    {p->estado=ACTIVO; p->valor=0;}
    }
}
void ActualizarListaProcesos(TLISTAPROC *l)
{
    int i;
    for (i=0; i<l->fin; i++)
    actualizarProceso (&l->d[i]);
}
\`\`\`

a) Código incorrecto: explicar por qué.`,
		correctAnswer: `Es incorrecta porque waitpid() puede devolver:

- **-1**: error, p.e. el proceso cuyo pid se le pasa no existe.
- **el pid que recibe**: hay cambios en el proceso que se reporten en el entero est.
- **0**: se ha llamado con WNOHANG y no tiene nada que informar; en ese caso no devuelve información en el entero est.

Al comprobar únicamente \`!= -1\`, el valor 0 se interpreta como un cambio de estado y las macros WIF... se aplican a un entero est sin información válida, por lo que el programa no actualiza bien los estados de los procesos.

Debería ser:

\`\`\`c
if (waitpid(p->pid,&est,WNOHANG |WUNTRACED |WCONTINUED)==p->pid){...
\`\`\``,
	},
	{
		id: "2023-07_procesos_q3",
		examId: "2023-07",
		topic: "procesos",
		type: "table-fill",
		points: 0.5,
		repeated: true,
		question: `Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente y que produce un ejecutable a.out.

Tanto a.out como f1.txt son del usuario u1, a.out es ejecutado por un usuario u2, desde el mismo directorio donde están a.out y f1.txt.

Completar el siguiente cuadro indicando las credenciales reales y efectivas del proceso que ejecuta a.out y si alguno de los descriptores df1 o df2 es -1 dependiendo de los permisos de a.out y f1.txt.

\`\`\`c
int main (int argc, char *argv[])
{
    int df1, df2;
    df1=open ("./f1.txt", O_RDWR);
    df2=open ("./f1.txt", O_RDONLY);
    printf("%d, %d\\n", df1, df2);
}
\`\`\``,
		tableFill: {
			headers: ["a.out", "f1.txt", "ruid", "euid", "df1=-1?", "df2=-1?"],
			rows: [
				[
					"rwxrwxrwx",
					"rwxrwxrwx",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwxr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwxr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwsr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwsr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rws---",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwxr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwxr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwsr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwsr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rws---",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
			],
		},
		correctAnswer: [
			"u2",
			"u2",
			"no",
			"no",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"SI",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
		],
		development: `EXPLICACION: exec() cambia la credencial efectiva a la del propietario del fichero cuando el fichero ejecutable tiene el permiso setuid; por tanto, en los casos en que a.out tiene el permiso setuid la credencial efectiva es u1. La credencial real es siempre u2 (quien ejecuta). Para el acceso a ficheros se comprueba la credencial efectiva: cuando es u1 se miran los permisos de propietario, y cuando es u2 los permisos del grupo o de resto (es indistinto que u1 y u2 sean o no del mismo grupo: para f1.txt los permisos de grupo son iguales que los de resto). La apertura O_RDWR necesita permiso de escritura; la apertura O_RDONLY sólo necesita permiso de lectura.`,
	},
	{
		id: "2023-07_es_1",
		examId: "2023-07",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question: `Tenemos un disco que contiene 65536 (=64*1024) sectores. El disco tiene 4 platos y 2 caras en cada plato. Cada sector contiene 512 bytes, y cada pista contiene 16 sectores. Se ha formateado usando bloques de 4096 bytes.

A. ¿Cuál es el número total de cilindros del disco? Justifique su respuesta.
B. ¿Cuántos bloques se pueden almacenar en el disco? Justifique su respuesta.`,
		fillStatements: [
			{ text: "A. Número total de cilindros del disco: {{blank}}" },
			{
				text: "B. Número de bloques que se pueden almacenar en el disco: {{blank}}",
			},
		],
		correctAnswer: ["512", "8192"],
		development: `**A.** Número de pistas: 65536 sectores × (1 pista / 16 sectores) = 4096 pistas. Cada cilindro contiene 2 × 4 = 8 pistas (4 platos × 2 caras). Cilindros: 4096 / 8 = **512**.

**B.** Cada bloque de 4096 bytes ocupa 4096/512 = 8 sectores. Bloques: 65536 / 8 = **8192**.`,
	},
	{
		id: "2023-07_es_2",
		examId: "2023-07",
		topic: "entrada-salida",
		type: "fill",
		points: 0.25,
		question: `El fichero "file.txt" contiene "0123456789\\n". El fichero file2.dat no existe.

Complete las líneas 08 y 09 para que el write de la línea 10 escriba "done" en el fichero file2.dat. NO es posible volver a llamar a open() de nuevo.

\`\`\`c
/* line.01 */ int main() {    /*program_dous23.c*/
/* line.02 */    int i=0,ifd,ofd,bk;
/* line.03 */    bk=dup(STDOUT_FILENO);    // note: STDOUT_FILENO = 1
/* line.04 */    ifd = open("file.txt",O_RDONLY);
/* line.05 */    ofd = open("file2.dat",O_WRONLY|O_CREAT|O_TRUNC, 0666);
/* line.06 */    close(STDOUT_FILENO);
/* line.07 */    dup(ifd);
/* line.08 */    _______________________________
/* line.09 */    _______________________________
/* line.10 */    write(STDOUT_FILENO,"done",4);    /**/
\`\`\``,
		fillStatements: [
			{ label: "Línea 08:", text: "{{blank}}" },
			{ label: "Línea 09:", text: "{{blank}}" },
		],
		correctAnswer: ["close(STDOUT_FILENO);", "dup(ofd);"],
		development: `Tras la línea 07: bk = dup(1) → bk = 3; ifd = 4; ofd = 5; close(1) deja libre el descriptor 1; dup(ifd) duplica ifd en el descriptor libre más bajo → el descriptor 1 apunta ahora al fichero "file.txt".

Para que write(1, "done", 4) escriba en file2.dat: la línea 08 debe cerrar de nuevo el descriptor 1 (close(STDOUT_FILENO)) y la línea 09 duplicar ofd en el descriptor libre más bajo (dup(ofd)) → el descriptor 1 apunta a file2.dat.`,
	},
	{
		id: "2023-07_es_3",
		examId: "2023-07",
		topic: "entrada-salida",
		type: "state-table",
		points: 0.25,
		question:
			"La cola de peticiones de E/S para acceder a cilindros de un disco contenía las peticiones [165, 190, 33, 40, 250, 200]. Ya se han atendido las peticiones [190] y [200] (en este orden). ¿En qué orden se atenderán las restantes peticiones?",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Algoritmo",
				columns: [
					{
						label: "1",
					},
					{
						label: "2",
					},
					{
						label: "3",
					},
					{
						label: "4",
					},
				],
				rows: [
					{
						label: "C-LOOK",
						answers: ["250", "33", "40", "165"],
					},
					{
						label: "CSCAN",
						answers: ["250", "33", "40", "165"],
					},
				],
			},
		],
		correctAnswer:
			"Tras atender 190 y 200 (en ese orden), el cabezal se mueve en sentido ascendente.\n\n**C-LOOK:** sube hasta el cilindro 250 (el más alto pendiente) y luego vuelve al más bajo pendiente (33): **250 → 33 → 40 → 165**.\n\n**CSCAN:** igual que C-LOOK (no hay peticiones por encima de 250): **250 → 33 → 40 → 165**.",
	},
	{
		id: "2023-07_es_4",
		examId: "2023-07",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question: `El fichero "a.dat" contiene "ABCDEFGH\\n". ¿Qué se escribe en pantalla en las llamadas a printf de las líneas lin.11 y lin.14?

\`\`\`c
//lin.01: int main(int argc, char *argv[]) /*program catro23.c*/
//lin.02: {
//lin.03: long ret1, ret2;
//lin.04: char BUF1[8] = {'\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0'};
//lin.05: char BUF2[8] = {'\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0'};
//lin.06: int fd = open("a.dat", O_RDONLY);
//lin.07: lseek(fd, 3, SEEK_CUR);
//lin.08: ret1 = pread(fd, BUF1, 10, 7);
//lin.09: int fd2 = dup(fd);
//lin.10: ret1 = read(fd, BUF1, 2);
//lin.11: printf("%s--%ld", BUF1, ret1);    /**/
//lin.12: close(fd);
//lin.13: ret2 = read(fd2, BUF2, 3);
//lin.14: printf("%s--%ld", BUF2, ret2);    /**/
//lin.15: }
\`\`\`

*Asúmase que no se producen errores durante la ejecución.*`,
		fillStatements: [
			{ label: "printf lin.11:", text: "{{blank}}" },
			{ label: "printf lin.14:", text: "{{blank}}" },
		],
		correctAnswer: ["DE--2", "FGH--3"],
		development: `**printf lin.11:** lseek(fd, 3, SEEK_CUR) posiciona el offset de lectura en la posición 3 (se leerá a partir de la 'D'). pread(fd, BUF1, 10, 7) intenta leer 10 bytes desde el offset 7 sin modificar el offset del fichero: sólo quedan 2 (H\\n) → ret1 = 2. A continuación read(fd, BUF1, 2) lee 2 bytes desde el offset 3 → BUF1 = "DE", ret1 = 2. Se muestra **"DE--2"**.

**printf lin.14:** fd2 = dup(fd) comparte la misma entrada de la Tabla de Ficheros Abiertos; el read anterior avanzó el offset compartido a la posición 5. close(fd) no afecta a fd2 (queda abierto). read(fd2, BUF2, 3) lee 3 bytes desde la posición 5 → BUF2 = "FGH", ret2 = 3. Se muestra **"FGH--3"**.`,
	},
	{
		id: "2023-01_ficheros_p1",
		examId: "2023-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question: `Un sistema de archivos tipo UNIX tiene un tamaño de bloque de 4Kbytes, i-nodos con 10 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 8 bytes. Calcular cuántos bloques de disco son necesarios (en el área de datos) para representar un archivo de tamaño 1 Gbytes + 6 Mbytes + 10 Kbytes. Discriminar cuántos bloques son de datos y cuántos de índices.`,
		fillStatements: [
			{ text: "Nº bloques de datos: {{blank}}" },
			{ text: "Nº de bloques de índices: {{blank}}" },
			{ text: "Fragmentación interna del fichero: {{blank}}" },
		],
		correctAnswer: [
			"0.25 Mbloques + 1.5 Kbloques + 3 bloques",
			"518",
			"2048 bytes",
		],
	},
	{
		id: "2023-01_ficheros_p2",
		examId: "2023-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question: `Un proceso abre 2 veces el archivo \`/home/user1/so/practicas/p1.c\`, cuyo número de hard links inicial es 2. El tamaño del fichero es de 1Gbytes + 6Mbytes + 10Kbytes y se suponen los datos referentes al sistema de ficheros del ejercicio P1 (tamaño bloque, punteros acceso directos e indirectos). El usuario efectivo del proceso coincide con el propietario del fichero, y tiene además los permisos de acceso a los directorios raíz, home, user1, so y practicas. Las cachés de datos e inodos están inicialmente vacías. Indicar lo siguiente referente al trozo de código:
\`\`\`c
chmod("/home/user1/so/practicas/p1.c", 0654);
link("/home/user1/so/practicas/p1.c", "/home/user1/so/practicas/p1_hlink.c");
symlink("/home/user1/so/practicas/p1_hlink.c", "/home/user1/so/practicas/p1_slink");
/* crea link simbólico p1_slink */

int fd1=open("/home/user1/so/practicas/p1.c", O_RDONLY); /* es la primera apertura de fichero del proceso */
int fd2=open("/home/user1/so/practicas/p1_hlink.c", O_RDWR);

lseek(fd1, 1.000.000, SEEK_SET); /* SEEK_SET indica que el desplazamiento se considera a partir del origen del fichero */
char c1=fgetc(fd1);

lseek(fd2, 8.000, SEEK_SET);
char c2=fgetc(fd2);

close(fd1); close(fd2);

unlink("/home/user1/so/practicas/p1_slink");
\`\`\``,
		fillStatements: [
			{
				label: "A.",
				text: "¿Cuál es el tamaño del fichero p1_slink?: {{blank}} (indicar bytes/Mbytes/Gbytes)",
			},
			{
				label: "B.",
				text: "Indica el número de bloques que el SO necesita leer en disco para obtener el valor de c1 en fgetc(fd1): {{blank}}",
			},
			{
				label: "C.",
				text: "Indica el número de bloques que el SO necesita leer en disco para obtener el valor de c2 en fgetc(fd2): {{blank}}",
			},
			{
				label: "D.",
				text: "Indica los permisos del fichero p1.c (después de ejecutar chmod) en formato rwxrwxrwx: {{blank}}",
			},
			{
				label: "E.",
				text: "¿Cuál es el número de hard links de p1.c después de ejecutar unlink?: {{blank}}",
			},
		],
		correctAnswer: ["35 bytes", "2", "1", "rw- r-x r--", "3"],
	},
	{
		id: "2023-01_ficheros_p3",
		examId: "2023-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question: `En el sistema de archivos UNIX previo (tamaño de bloque de 4 Kbytes), el *superbloque* ocupa 7 bloques de su partición de disco. Los bloques se numeran a partir del bloque 0. Un fichero "datos" tiene asociado el *inodo* 642 y este inodo está en el bloque (lógico) 21 desde el principio de la partición. El tamaño del *inodo* es de 64 bytes. Calcula el tamaño (en Kbytes, no bloques) del *boot*.`,
		fillStatements: [{ text: "Tamaño del *boot*: {{blank}} (Kbytes)" }],
		correctAnswer: ["16"],
	},
	{
		id: "2023-01_ficheros_p4",
		examId: "2023-01",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: `Indicar si es cierto/falso en cada pregunta. (Cada apartado puntúa 0.1p. Cada respuesta errónea puntúa -0.1. Cuestiones no respondidas no puntúan. La puntuación mínima de esta parte es 0.)`,
		correctAnswer: {
			"A. Cuando un proceso ejecuta en modo usuario, se puede ejecutar todo el repertorio de instrucciones máquina del procesador. Cierto/Falso:":
				"F",
			"B. Al ejecutar la función de entrada/salida de C *perror()*, el proceso está ejecutando exclusivamente en modo usuario. Cierto/Falso:":
				"F",
			"C. El código binario de *chmod()* se encuentra en la librería estándar de C (*libC*). Cierto/Falso:":
				"F",
			"D. Las librerías dinámicas se usan para tener ejecutables con código autocontenido. Cierto/Falso:":
				"F",
			"E. Con un sistema de ficheros con asignación indexada de bloques (como la de Unix), puede existir fragmentación externa. Cierto/Falso:":
				"F",
			"F. El Buffer Cache permite reducir operaciones de lectura sobre los discos montados, pero no operaciones de escritura en los mismos. Cierto/Falso:":
				"F",
		},
	},
	{
		id: "2023-01_memoria_1",
		examId: "2023-01",
		topic: "memoria",
		type: "matching",
		points: 0.5,
		question: `Cada una de las preguntas siguientes son de responder V/F (Verdadero/Falso) o no responder. Respuesta correcta: +0.1; Respuesta incorrecta: -0.1. Puntuación mínima para esta pregunta: 0.`,
		correctAnswer: {
			"1. Un sistema con segmentación pero sin paginación, puede tener memoria virtual.":
				"V",
			"2. A la vuelta de una llamada al sistema fork(), el proceso padre y el proceso hijo tienen su propio espacio de direcciones virtuales.":
				"V",
			"3. Un servicio de fallo de página de un proceso necesita poner al proceso en el estado de bloqueado mientras se sirve el fallo de página.":
				"V",
			"4. Un sistema operativo que implementa la política del Working Set para la gestión de la memoria virtual, puede llegar a suspender procesos y pasarlos al espacio de intercambio.":
				"V",
			"5. Una ventaja de un sistema de tablas de páginas multinivel con respecto a uno de un nivel es el menor espacio en memoria para las tablas de páginas de los procesos.":
				"V",
		},
	},
	{
		id: "2023-01_memoria_2",
		examId: "2023-01",
		topic: "memoria",
		type: "matching",
		points: 0.75,
		question: `Para cada una de las siguientes preguntas (respuesta correcta: +0.05) indique qué se muestra en pantalla eligiendo una de las respuestas posibles de entre las siguientes:

1) una dirección del Espacio de Direcciones Virtuales del proceso, área de stack
2) una dirección del Espacio de Direcciones Virtuales del proceso, área de datos dinámicos
3) una dirección del Espacio de Direcciones Virtuales del proceso, áreas de datos globales y estáticos
4) una dirección del Espacio de Direcciones Virtuales del proceso, áreas de código propio o librerías
5) una dirección del Espacio de Direcciones Virtuales del kernel, área de stack
6) una dirección del Espacio de Direcciones Virtuales del kernel, área de datos dinámicos
7) una dirección del Espacio de Direcciones Virtuales del kernel, áreas de datos globales y estáticos
8) una dirección del Espacio de Direcciones Virtuales del kernel, áreas de código propio o librerías
9) una dirección física
10) un valor que no es una dirección válida del proceso ni del kernel (ni lógica, ni física)

El código que se muestra se compila y ejecuta correctamente:
\`\`\`c
#include <stdlib.h>
#include <stdio.h>
#include <unistd.h>
#include <string.h>

double t[3] = {1.0, 2.0, 3.0};

void f1()
{
    static double sd;
    char *s1 = malloc(4096);
    char *s2;

    sd = t[1];

    printf ("I: &sd %p\\n",&sd);

    strcpy(s1, "alfa");
    s2 = strdup("beta");

    printf ("J: &s1 %p\\n",&s1);
    printf ("K: &s2 %p\\n",&s2);

    printf ("L: s1 %p\\n",s1);
    printf ("M: s2 %p\\n",s2);

    printf ("N: strcpy %p\\n",strcpy);
    printf ("O: exit %p\\n",exit);
}

int main(int argc, char *argv[])
{
    int args;
    int *p;

    args=argc;
    p=&argc;

    printf ("A: p %p\\n", p);
    printf ("B: &p %p\\n",&p);
    printf ("C: &args %p\\n",&args);

    printf ("D argv %p\\n", argv);
    printf ("E &argv[0] %p\\n", &argv[0]);

    printf ("F: t %p\\n", t);
    printf ("G: &t[0] %p\\n", &t[0]);
    printf ("H: &t %p\\n", &t);

    f1();
    exit(0);
}
\`\`\`

Responda para cada printf (A-O) con el número de la opción correcta.`,
		correctAnswer: {
			"A. p": "1",
			"B. &p": "1",
			"C. &args": "1",
			"D. argv": "1",
			"E. &argv[0]": "1",
			"F. t": "3",
			"G. &t[0]": "3",
			"H. &t": "3",
			"I. &sd": "3",
			"J. &s1": "1",
			"K. &s2": "1",
			"L. s1": "2",
			"M. s2": "2",
			"N. strcpy": "4",
			"O. exit": "4",
		},
	},
	{
		id: "2023-01_memoria_3",
		examId: "2023-01",
		topic: "memoria",
		type: "fill",
		points: 0.75,
		question: `Considere un sistema de paginación en dos niveles. Las páginas son de 4 Kbytes. El nivel 0 tiene una página raíz y el nivel 1 tiene las páginas necesarias para el espacio de direcciones virtuales de 32 bits. Cada página de la tabla de páginas de ambos niveles contiene 1024 entradas, 1 byte de cada entrada está reservado para permisos y otros usos del SO.

*El resultado final y los cálculos o explicaciones deben ser correctos y suficientes para puntuar cada pregunta (0.15 por apartado).*`,
		fillStatements: [
			{
				label: "a)",
				text: "Formato de las direcciones virtuales: {{blank}}",
			},
			{
				label: "b)",
				text: "Tamaño del espacio de direcciones virtuales: {{blank}}",
			},
			{
				label: "c)",
				text: "Tamaño máximo posible del espacio de direcciones físicas con estas especificaciones: {{blank}}",
			},
			{
				label: "d)",
				text: "Espacio ocupado por la tabla de páginas para un proceso que use todo su espacio de direcciones virtuales: {{blank}}",
			},
			{
				label: "e)",
				text: "Indique la respuesta correcta (1-4): {{blank}}",
			},
		],
		correctAnswer: [
			"10 bits entrada TP nivel 0, 10 bits entrada TP nivel 1, 12 bits offset página",
			"2^32 bytes = 4 Gigabytes",
			"2^24 frames de 2^12 bytes = 64 Gigabytes",
			"4 Megabytes + 4 Kbytes",
			"4",
		],
		development: `**a)** Páginas de 4 Kbytes:

$$
4\\ \\mathrm{Kbytes} = 2^{12}\\ \\mathrm{bytes}
$$

$$
\\frac{2^{12}\\ \\mathrm{bytes}}{2^2\\ \\mathrm{bytes/entrada}} = 2^{10}\\ \\text{entradas por página de tabla}
$$

Cada página de la tabla contiene 1024 entradas, por lo que cada nivel de la TP necesita 10 bits del espacio virtual. Formato de la dirección virtual: **10 bits entrada TP nivel 0, 10 bits entrada TP nivel 1, 12 bits offset página**.

**b)** Espacio de direcciones virtuales de 32 bits:

$$
2^{10} \\times 2^{10} \\times 2^{12} = 2^{32}\\ \\mathrm{bytes} = 4\\ \\mathrm{Gigabytes}
$$

**c)** Cada entrada de la TP ocupa:

$$
\\frac{2^{12}\\ \\mathrm{bytes/página}}{2^{10}\\ \\text{entradas}} = 4\\ \\mathrm{bytes/entrada}
$$

De esos 4 bytes, 1 byte está reservado para permisos y otros usos del SO, por lo que quedan **3 bytes para direccionar frames**:

$$
2^{24}\\ \\text{frames de } 2^{12}\\ \\mathrm{bytes} = 64\\ \\mathrm{Gigabytes}
$$

**d)** Para un proceso que use todo su espacio virtual: **1 página de nivel cero** y $2^{10}$ páginas de $2^{12}$ bytes en el nivel 1:

$$
2^{10} \\times 2^{12} = 2^{22}\\ \\mathrm{bytes} = 4\\ \\mathrm{Megabytes} + 4\\ \\mathrm{Kbytes}
$$

**e)** Respuesta correcta: **4**. Linux está implementado sobre esta arquitectura pero no usando los registros del procesador como base/límite de segmentos. Explicado en clase para Linux 64 bits con paginación en 4 niveles; la explicación es similar adaptada a esta arquitectura.`,
	},
	{
		id: "2023-01_procesos_q1",
		examId: "2023-01",
		topic: "procesos",
		type: "matching",
		points: 1.0,
		question: `Responda Verdadero/Falso (o no conteste) a cada pregunta (0.1 cada una). Respuesta incorrecta -0.1. La puntuación mínima es cero para esta pregunta.`,
		correctAnswer: {
			'1. La mayoría de los procesadores modernos tienen la instrucción "terminar proceso" en su juego de instrucciones.':
				"F",
			"2. En un sistema monoprocesador un programa solo puede dar lugar a un proceso.":
				"F",
			"3. Si un proceso es el único proceso listo en el sistema, su prioridad no influye en el tiempo de ejecución.":
				"V",
			"4. Salvo que las modifiquen después de haber sido creados, dos procesos del mismo usuario tienen el mismo conjunto de variables de entorno.":
				"F",
			"5. Salvo que las modifiquen después de haber sido creados, dos procesos que ejecutan el mismo programa tienen el mismo conjunto de variables de entorno.":
				"F",
			"6. Un manejador de interrupciones es siempre parte del código del kernel.":
				"V",
			"7. Un proceso con la credencial real de usuario del root puede acceder a cualquier fichero en el sistema.":
				"F",
			"8. En un sistema round-robin de cuanto 100ms, si un proceso tiene una ráfaga CPU de 80ms, el siguiente puede obtener la CPU durante 120ms seguidos.":
				"F",
			"9. Desde que es creado, hasta que termina, un proceso no puede realizar más de una llamada exec.":
				"F",
			"10. Existen situaciones en las que fork() puede cambiar la credencial.":
				"F",
		},
	},
	{
		id: "2023-01_procesos_q2",
		examId: "2023-01",
		topic: "procesos",
		type: "matching",
		points: 0.5,
		question: `Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente:
\`\`\`c
int BuscarVariable (char * var, char *e[])
{
    int pos=0;
    char aux[MAXVAR];

    strcpy (aux,var);
    strcat (aux,"=");

    while (e[pos]!=NULL)
    if (!strncmp(e[pos],aux,strlen(aux)))
    return (pos);
    else
    pos++;
    return(-1);
}

int SV(char *v1, char *v2, char *vle, char *e[])
{
    int pos;
    char *aux;

    if ((pos=BuscarVariable(v2,e))!=-1)
    {errno=EEXIST;return(-1);}
    if ((pos=BuscarVariable(v1,e))==-1)
    {errno=ENOENT;return(-1);}

    if ((aux=(char *)malloc(strlen(v2)+strlen(vle)+2))==NULL)
    {errno=ENOMEM; return -1;}
    strcpy(aux,v2);
    strcat(aux,"=");
    strcat(aux,vle);
    e[pos]=aux;
    return (pos);
}
\`\`\`

Indicar cuál de las siguientes afirmaciones es CIERTA SIEMPRE (A), puede ser cierta a veces (B) o es FALSA SIEMPRE (C), después de una EXITOSA ejecución (que no devuelve -1) de la función SV. (+0.1 correcta, -0.05 incorrecta)`,
		correctAnswer: {
			"1. El entorno de env (tercer argumento de main) y el de environ son el mismo.":
				"B",
			"2. El número de variables de entorno en uno de los entornos (env o environ) ha cambiado.":
				"C",
			"3. Una variable de entorno aparece duplicada en alguno de los entornos.":
				"C",
			"4. Aunque los entornos estén correctamente terminados a NULL y las variables sean cadenas correctamente terminadas, es posible que esta función produzca segmentation fault.":
				"C",
			"5. Una variable que solo existía en uno de los entornos ahora existe en los dos.":
				"B",
		},
		development: `EXPLICACION: La función SV sustituye la variable v1 por v2 con valor vle (cadena "v2=vle") comprobando previamente que v2 no existe y que v1 sí existe.

**1-B:** serán el mismo o no, dependiendo de si lo eran antes de llamar a SV.

**2-C:** SV sustituye una variable por otra, por tanto no cambia el número de variables.

**3-C:** SV comprueba que v2 no existe previamente.

**4-C:** la asignación de memoria es correcta (el +2 es para el "=" y el carácter fin de cadena). Si no hay memoria disponible la función devuelve -1.

**5-B:** es posible, en el caso de que la variable sustituta sea la que existe en el entorno donde no ejecutamos SV. Ahora existe en los dos.`,
	},
	{
		id: "2023-01_procesos_q3",
		examId: "2023-01",
		topic: "procesos",
		type: "table-fill",
		points: 0.5,
		repeated: true,
		question: `Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente y que produce un ejecutable a.out.
\`\`\`c
int main (int argc, char *argv[])
{
    int df1, df2;

    df1=open ("./f1.txt", O_RDWR);
    df2=open ("./f1.txt", O_RDONLY);
    printf("%d, %d\\n", df1, df2);
}
\`\`\`

Tanto a.out como f1.txt son del usuario u1, a.out es ejecutado por un usuario u2, desde el mismo directorio donde están a.out y f1.txt.

Completar el siguiente cuadro indicando las credenciales reales y efectivas del proceso que ejecuta a.out y si alguno de los descriptores df1 o df2 es -1 dependiendo de los permisos de a.out y f1.txt.`,
		tableFill: {
			headers: ["a.out", "f1.txt", "ruid", "euid", "df1=-1?", "df2=-1?"],
			rows: [
				[
					"rwxrwxrwx",
					"rwxrwxrwx",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwxr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwxr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwsr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rwsr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwxr-xr-x",
					"rws---",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwxr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwxr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwsr-xr-x",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rwsr--r--",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
				[
					"rwsr-xr-x",
					"rws---",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
					"{{blank}}",
				],
			],
		},
		correctAnswer: [
			"u2",
			"u2",
			"no",
			"no",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"NO",
			"u2",
			"u2",
			"SI",
			"SI",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
			"u2",
			"u1",
			"NO",
			"NO",
		],
		development: `EXPLICACION: exec() cambia la credencial efectiva a la del propietario del fichero cuando el fichero ejecutable tiene el permiso setuid; por tanto, en los casos en que a.out tiene el permiso setuid la credencial efectiva es u1. Para el acceso a ficheros se comprueba la credencial efectiva: cuando la credencial efectiva es u1 se miran los permisos de propietario, y cuando es u2 los permisos del resto (es indistinto que u1 y u2 sean o no del mismo grupo: los permisos de grupo son iguales que los de resto).`,
	},
	{
		id: "2023-01_es_1",
		examId: "2023-01",
		topic: "entrada-salida",
		type: "matching",
		points: 0.5,
		question: `Ante la siguiente llamada a función \`fprintf(fich, "%s-%d\\n", "feliz", 2023)\`, respóndase V/F (Verdadero/Falso) o deje en blanco.

Respuesta correcta: +0.1; Respuesta incorrecta: -0.1. Puntuación mínima en esta pregunta: 0.`,
		correctAnswer: {
			'A. La capa del subsistema de E/S denominada "software independiente del dispositivo" prepara un buffer en el que se almacena la cadena "feliz-2023\\n" y a continuación realiza una llamada al sistema.':
				"F",
			"B. Dado el buffer del apartado A, internamente fprintf realizará una llamada a write(1, buffer, 11). Asúmase que no se ha hecho ninguna llamada a close antes de la llamada a fprintf.":
				"F",
			'C. La capa del subsistema de E/S denominada "controlador de dispositivo o device driver" se encarga de calcular qué bloque (o bloques) de disco debe(n) estar en memoria para completar la operación write.':
				"F",
			'D. Si el fichero asociado ocupaba 4090 bytes antes de llamar a fprintf, y el sistema de ficheros que lo contiene usa bloques de 4096 bytes, la capa del subsistema de E/S denominada "software independiente del dispositivo" hará que se asigne un nuevo bloque al fichero. Dicho bloque estará en la caché de bloques y a él se copiarán los datos "2023\\n". El nuevo tamaño del fichero será de 4101 bytes.':
				"V",
			'E. En algún momento, la capa del subsistema de E/S denominada "controlador de dispositivo o device driver" lanzará una interrupción para que los dos bloques asociados al fichero sean transferidos desde la caché de bloques a disco.':
				"F",
		},
	},
	{
		id: "2023-01_es_2",
		examId: "2023-01",
		topic: "entrada-salida",
		type: "state-table",
		points: 0.5,
		question:
			"La cola de peticiones de E/S para acceder a cilindros de un disco contenía las peticiones [185, 190, 33, 400, 250, 200]. Ya se han atendido las peticiones [200] y [190] (en este orden). ¿En qué orden se atenderán las restantes peticiones? (Completar los cilindros que faltan para cada algoritmo.) Todos los algoritmos atienden primero el cilindro 185. Completa las tres peticiones posteriores.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Algoritmo",
				columns: [
					{
						label: "2",
					},
					{
						label: "3",
					},
					{
						label: "4",
					},
				],
				rows: [
					{
						label: "SSTF",
						answers: ["250", "400", "33"],
					},
					{
						label: "C-LOOK",
						answers: ["33", "400", "250"],
					},
					{
						label: "CSCAN",
						answers: ["33", "400", "250"],
					},
					{
						label: "SCAN",
						answers: ["33", "250", "400"],
					},
				],
			},
		],
		correctAnswer: [],
	},
	{
		id: "2023-01_es_3",
		examId: "2023-01",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question: `El fichero "a.dat" contiene "ABCDEFGH\\n". ¿Qué se escribe en pantalla en las llamadas a printf de las líneas lin.09 y lin.17?
\`\`\`c
//lin.01: int main(int argc, char *argv[])
//lin.02: {errno=0;
//lin.03: struct aiocb aio; long ret1, ret2, ret3;
//lin.04: char BUF1[8] = ('\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0');
//lin.05: char BUF2[8] = ('\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0', '\\0');
//lin.06: int fd = open("a.dat", O_RDONLY);
//lin.07: lseek(fd, 5, SEEK_CUR);
//lin.08: ret1 = read(fd, BUF1, 10);
//lin.09: printf("%s--%ld", BUF1, ret1);
//lin.10: aio.aio_fildes = fd;
//lin.11: aio.aio_buf = BUF2; aio.aio_nbytes = 4;
//lin.12: aio.aio_reqprio = 0; aio.aio_offset = 2;
//lin.13: aio.aio_sigevent.sigev_notify = SIGEV_NONE;
//lin.14: ret2 = aio_read(&aio);
//lin.15: while(aio_error(&aio) == EINPROGRESS);
//lin.16: ret3 = aio_return(&aio);
//lin.17: printf("%s--%ld", BUF2, ret2);
//lin.18: }
\`\`\`

Nota: asúmase que no hubo ningún error de ejecución.`,
		fillStatements: [
			{ label: "printf lin.09:", text: "{{blank}}" },
			{ label: "printf lin.17:", text: "{{blank}}" },
		],
		correctAnswer: ["FGH\\n--4", "CDEF--0"],
		development: `**printf lin.09:** lseek posiciona el offset de lectura en el fichero en la posición 5 → se leerá a partir de la posición con la 'F'. read trata de leer 10 bytes, pero solo quedan 4 por leer (FGH\\n) y los almacena en BUF1 → "FGH\\n". ret1 guarda el valor devuelto por read; esto es, cuántos bytes se han leído → 4. Se muestra "FGH\\n--4".

**printf lin.17:** BUF2 contiene 4 chars del fichero, leídos a partir del offset 2 del fichero → "CDEF". ret2 guarda un 0 (indica si se han producido errores en aio_read: no → 0; -1 si hay error al encolar la petición). ret3 guarda cuántos bytes se han leído = 4. El printf muestra ret2 = 0 → "CDEF--0".`,
	},
	{
		id: "2022-07_ficheros_p1",
		examId: "2022-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question:
			"Un sistema de archivos tipo UNIX tiene un tamaño de bloque de 8Kbytes, i-nodos con 10 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 8 bytes. Calcular cuántos bloques de disco son necesarios (en el área de datos) para representar el archivo “datos” cuando su tamaño es de 8 Gbytes + 32 Mbytes + 8 Kbytes. Discriminar cuántos bloques son de datos y cuántos de índices.",
		correctAnswer: ["1M + 4K + 1", "1031", "0"],
		fillStatements: [
			{
				text: "Número de bloques de datos: {{blank}}",
			},
			{
				text: "Número de bloques de índices: {{blank}}",
			},
			{
				text: "Fragmentación interna del fichero (bytes): {{blank}}",
			},
		],
	},
	{
		id: "2022-07_ficheros_p2",
		examId: "2022-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question:
			'Un proceso abre el archivo anterior (en P1) “/home/usr1/datos” (tamaño 8 Gbytes + 32 Mbytes + 8 Kbytes) en modo lectura, cuyo número de hard links es 1. El usuario efectivo del proceso coincide con el propietario del fichero, y tiene además los permisos de acceso a los directorios raíz, home y usr1. Las cachés de datos e inodos están inicialmente vacías y la entrada usr1 está en el séptimo bloque del directorio home, mientras las demás entradas están en el primer bloque de sus directorios padre. Indicar lo siguiente referente al trozo de código:\n\n```c\nstruct stat buf; char c1, c2;\nchmod("/home/usr1/datos", 0642);\nlink("/home/usr1/datos", "/home/usr1/datos2");\nsymlink("/home/usr1/datos", "/home/usr1/sim_link");\nint fd = open("/home/usr1/datos2", O_RDONLY); /* Primera apertura del proceso */\nint fd_sim = open("/home/usr1/sim_link", O_RDONLY);\nlseek(fd, 16000, SEEK_SET); /* Desplazamiento desde el origen del fichero */\nc1 = fgetc(fd);\nclose(fd); close(fd_sim);\nunlink("/home/usr1/datos"); unlink("/home/usr1/sim_link");\n```',
		correctAnswer: ["4", "9", "1", "rw-r----w-", "1"],
		fillStatements: [
			{
				text: "A. ¿Cuál es el valor asignado al descriptor de fichero fd_sim?: {{blank}}",
			},
			{
				text: "B. ¿Cuántos accesos a disco se necesitan, únicamente en el área de datos, al abrir datos2?: {{blank}}",
			},
			{
				text: "C. ¿Cuántos bloques debe leer el SO en disco para obtener c1 en fgetc(fd)?: {{blank}}",
			},
			{
				text: "D. Después de chmod(), indica los permisos en formato rwxrwxrwx: {{blank}}",
			},
			{
				text: "E. ¿Cuántos enlaces duros tiene datos2 después de ejecutar los dos unlink?: {{blank}}",
			},
		],
		development:
			"La plantilla oficial da 4 para el apartado A. Para obtener ese resultado se presupone que el enlace simbólico se crea en `/home/usr1/sim_link` y apunta a `/home/usr1/datos`. El código de arriba corrige las rutas de `symlink` del PDF y expresa el desplazamiento de 16 000 bytes como un literal entero de C.",
	},
	{
		id: "2022-07_ficheros_p3",
		examId: "2022-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question:
			"En la partición de disco correspondiente, calcular qué número de bloque lógico corresponde al inodo del\ndirectorio raíz (se comienza a contar en el bloque lógico 0), y cuál bloque lógico al inodo del fichero\n“datos” (en P1), suponiendo lo siguiente:\n\ni) El nº de inodo del “/” es el 2, y al fichero “datos” le corresponde el inodo nº 400 (los inodos se\ncomienzan a numerar a partir de 1).\n\nii) El tamaño de un inodo es de 64 bytes (tamaño bloque = 8Kbytes).\n\niii) El boot ocupa 2 bloques y el superbloque 9 bloques.",
		correctAnswer: ["11", "14"],
		fillStatements: [
			{
				text: "Nº bloque lógico correspondiente al inodo de “/”: {{blank}}",
			},
			{
				text: "Nº bloque lógico correspondiente al inodo de “datos”: {{blank}}",
			},
		],
	},
	{
		id: "2022-07_ficheros_p4",
		examId: "2022-07",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: "Indica si cada afirmación es verdadera o falsa.",
		correctAnswer: {
			"A. El S.O. mantiene una copia en memoria principal del inodo de un fichero abierto, al menos hasta el último cierre del fichero.":
				"V",
			"B. Al lincar un código con una librería estática, el código en memoria de las funciones necesarias de la librería se puede compartir entre varios procesos.":
				"F",
			"C. Al ejecutar la función perror() de C se incrementa el tiempo de ejecución en modo usuario pero no en modo sistema.":
				"F",
			"D. Es posible crear soft links entre diferentes sistemas de ficheros montados.":
				"V",
			"E. La idea fundamental de un sistema de ficheros Unix basado en registro (journaling file system) es llevar control/registro de las asignaciones de los inodos a lo largo del tiempo.":
				"F",
			"F. El Buffer Cache reduce el número de lecturas físicas sobre los discos montados, pero no el número de escrituras físicas.":
				"F",
		},
	},
	{
		id: "2022-07_memoria_1",
		examId: "2022-07",
		topic: "memoria",
		type: "matching",
		points: 1,
		question: "Indica si cada afirmación es verdadera o falsa.",
		correctAnswer: {
			"1. Una ventaja de un sistema de paginación multinivel con respecto a uno de un nivel es que se reducen las referencias de los procesos a páginas inválidas.":
				"F",
			"2. La TLB en un sistema con paginación y memoria virtual permite reducir las referencias a páginas inválidas de los procesos.":
				"F",
			"3. En un sistema con Tabla de Páginas Invertida hay una Tabla de Páginas Invertida para cada proceso.":
				"F",
			"4. En un SO Linux la ventaja de implementar el espacio de intercambio como un archivo en vez de una partición dedicada, es que es más rápido el intercambio por usar el software del sistema de archivos.":
				"F",
			"5. Al volver con éxito de una llamada al sistema fork() en un SO Linux, con mecanismo copy-on-write, se han duplicado las tablas de páginas y las páginas de lectura/escritura del proceso padre en el proceso hijo.":
				"F",
			"6. Una variable estática no puede almacenar el valor devuelto por una llamada exitosa a la función de librería malloc() para obtener memoria del heap.":
				"F",
			"7. Considere un sistema con memoria virtual, paginación por demanda, asignación fija de N marcos de memoria a cada proceso y algoritmo de reemplazo FIFO segunda oportunidad. Para un proceso con N-1 páginas virtuales se producen N-1 o menos fallos de página.":
				"V",
			"8. Considere un hardware básico para un sistema de memoria que proporciona dos registros límite (superior e inferior). No proporciona registro base, ni ningún otro mecanismo de segmentación o paginación. En este sistema puede ejecutarse código absoluto y código con relocalización estática de direcciones.":
				"V",
			"9. Una función que entre sus variables locales tiene alguna variable estática, no usa el stack de usuario.":
				"F",
			"10. Considere direcciones virtuales de 48 bits y tabla de páginas en 1 nivel con entradas de 4 bytes y páginas de 4 Kbytes. La tabla de páginas ocupa $2^{24}$ páginas.":
				"F",
		},
	},
	{
		id: "2022-07_memoria_2",
		examId: "2022-07",
		topic: "memoria",
		type: "text",
		points: 0.4,
		question:
			"Imagine un sistema con 64 Kbytes de memoria física. Supongamos que el sistema operativo y sus estructuras de datos ocupan 16 Kbytes y hay dos procesos, uno con 19 Kbytes de código y 5 Kbytes de datos y el otro con 15 Kbytes de código y 8 Kbytes de datos. A) ¿Pueden estos procesos caber en la memoria física si se utilizan páginas de 2 Kbytes? B) ¿Qué pasa si se usa segmentación pura?",
		correctAnswer:
			"**A. Paginación:** no. El primer proceso necesita 10 + 3 marcos, el segundo 8 + 4 y el sistema operativo 8. Se necesitan 33 marcos y solo hay 32 disponibles.\n\n**B. Segmentación pura:** sí. El sistema operativo y los segmentos de código y datos de ambos procesos pueden ocupar exactamente su tamaño. Consumen 16 + 19 + 5 + 15 + 8 = 63 Kbytes de los 64 disponibles.",
	},
	{
		id: "2022-07_memoria_3",
		examId: "2022-07",
		topic: "memoria",
		type: "fill",
		points: 0.35,
		question:
			"Considere una arquitectura de memoria con un TLB con tiempo de acceso de 1ns (tanto para un fallo como un acierto en el TLB), tablas de páginas en 4 niveles con 512 entradas cada una. El tiempo de acceso a memoria es 100ns. Suponga que no hay fallos de página a disco.",
		correctAnswer: ["97,75"],
		fillStatements: [
			{
				text: "Porcentaje de aciertos en la TLB para un tiempo efectivo de acceso de 110 ns (%): {{blank}}",
			},
		],
		development:
			"Con acierto se tarda 101 ns y con fallo se tarda 501 ns (cuatro accesos para la tabla de páginas más un acceso al dato). Si $h$ es la tasa de aciertos, $101h + 501(1-h) = 110$, por lo que $h = 0{,}9775$.",
	},
	{
		id: "2022-07_memoria_4",
		examId: "2022-07",
		topic: "memoria",
		type: "matching",
		points: 0.25,
		question:
			"Considera un esquema de gestión de memoria con un registro base y un registro límite. Indica si cada afirmación es verdadera o falsa.",
		correctAnswer: {
			"1. No proporciona relocalización dinámica": "F",
			"2. No proporciona protección de la memoria": "F",
			"3. El espacio lógico de direcciones de un proceso es contiguo": "V",
			"4. Puede tener el problema de fragmentación externa": "V",
			"5. Un proceso sólo puede tener un segmento": "V",
		},
	},
	{
		id: "2022-07_es_1",
		examId: "2022-07",
		topic: "entrada-salida",
		type: "matching",
		points: 0.5,
		question: "Indica si cada afirmación es verdadera o falsa.",
		correctAnswer: {
			"A. La capa del subsistema de E/S denominada “software independente del dispositivo” se encarga de calcular qué bloque de disco contiene el i-ésimo byte de un fichero.":
				"V",
			"B. En una operación de salida de datos, el registro de control de un controlador de dispositivo permite saber si el dato a enviar ya ha sido transferido al dispositivo.":
				"F",
			"C. Un disco duro con 4 caras y 4096 pistas por cara, tiene 1024 cilindros.":
				"F",
			"D. Los minor numbers de los dispositivos /dev/sda1 y /dev/sdb1 son idénticos.":
				"F",
			"E. El uso de dispositivos “mapeados a memoria” conlleva que la CPU deba utilizar instrucciones especiales (e.j. IN en intel) para la comunicación con el dispositivo.":
				"F",
		},
	},
	{
		id: "2022-07_es_2",
		examId: "2022-07",
		topic: "entrada-salida",
		type: "state-table",
		points: 0.5,
		question:
			"La cola de peticiones de E/S para acceder a cilindros de un disco contiene las peticiones [166, 100, 160, 77, 135, 12], tras haber atendido las peticiones [110] y [115] (en este orden). Indique en qué orden se atenderán las restantes peticiones.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Algoritmo",
				columns: [
					{
						label: "1",
					},
					{
						label: "2",
					},
					{
						label: "3",
					},
					{
						label: "4",
					},
					{
						label: "5",
					},
					{
						label: "6",
					},
				],
				rows: [
					{
						label: "SSTF",
						answers: ["100", "77", "135", "160", "166", "12"],
					},
					{
						label: "C-LOOK",
						answers: ["135", "160", "166", "12", "77", "100"],
					},
					{
						label: "SCAN",
						answers: ["135", "160", "166", "100", "77", "12"],
					},
				],
			},
		],
		correctAnswer: [],
	},
	{
		id: "2022-07_es_3",
		examId: "2022-07",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question:
			"El fichero `a.dat` contiene `ABCDEFGHIJKL\\n`. ¿Qué se escribe en pantalla en las llamadas a `printf` de las líneas 08 y 17? Supón que no se produce ningún error de ejecución.\n\n```c\n/* 01 */ int main(int argc, char *argv[])\n/* 02 */ {errno=0;\n/* 03 */ struct aiocb aio; long ret1, ret2, ret3;\n/* 04 */ char BUF1[5]={'\\0','\\0','\\0','\\0','\\0'};\n/* 05 */ char BUF2[5]={'\\0','\\0','\\0','\\0','\\0'};\n/* 06 */ int fd = open(\"a.dat\", O_RDONLY);\n/* 07 */ ret1 = pread(fd, BUF1, 4,2);\n/* 08 */ printf(\"%s--%ld\",BUF1,ret1);\n/* 09 */ \n/* 10 */ aio.aio_fildes = fd;\n/* 11 */ aio.aio_buf = BUF2; aio.aio_nbytes = 4;\n/* 12 */ aio.aio_reqprio = 0; aio.aio_offset = 1;\n/* 13 */ aio.aio_sigevent.sigev_notify = SIGEV_NONE;\n/* 14 */ ret2= aio_read(&aio);\n/* 15 */ while(aio_error(&aio)==EINPROGRESS);\n/* 16 */ ret3 = aio_return(&aio);\n/* 17 */ printf(\"%s--%ld\",BUF2,ret2);\n/* 18 */ }\n```",
		correctAnswer: ["CDEF--4", "BCDE--0"],
		fillStatements: [
			{
				text: "Salida de la línea 08: {{blank}}",
			},
			{
				text: "Salida de la línea 17: {{blank}}",
			},
		],
		development:
			"En la línea 08, `pread` lee cuatro caracteres a partir del desplazamiento 2 y devuelve la cantidad leída, 4. En la línea 17, la lectura asíncrona llena `BUF2` con cuatro caracteres a partir del desplazamiento 1. `ret2` vale 0 porque `aio_read` encoló la petición con éxito. `ret3` vale 4, pero no se imprime.",
	},
	{
		id: "2022-07_procesos_q1",
		examId: "2022-07",
		topic: "procesos",
		type: "matching",
		points: 0.8,
		question: "Indica si cada afirmación es verdadera o falsa.",
		correctAnswer: {
			"1. En un proceso DEL ROOT, las llamadas a funciones de la librería matemática son en modo usuario":
				"V",
			"2. Mientras quede memoria (e intercambio) libre en el sistema, una llamada a fork() crea un proceso":
				"F",
			"3. En un sistema tipo UNIX donde hay 3 usuarios ejecutando el navegador: el root y dos usuarios normales, hay una sola copia del código del navegador en memoria":
				"V",
			"4. La llamada fork() nunca devuelve 1": "V",
			"5. El root puede crear link simbólicos entre procesos de distintos usuarios":
				"F",
			"6. El código de la rutina de servicio de la interrupción de teclado se ejecuta SIEMPRE en modo kernel":
				"V",
			'7. Si "file" existe y tiene permiso de ejecución la llamada execv (char * file, char * args[]) no devuelve nada':
				"F",
			"8. Un fichero setuid del root solo puede ser ejecutado por un proceso con credencial efectiva del root":
				"F",
		},
	},
	{
		id: "2022-07_procesos_q2",
		examId: "2022-07",
		topic: "procesos",
		type: "fill",
		points: 0.6,
		question:
			'Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente. Supón que ni `execl` ni `fork` producen errores.\n\n```c\n#define VECES 3\nint Valor;\nmain(int argc, char * argv[])\n{\npid_t pid;\nint i;\nValor=2022;\nfor (i=0; i<VECES; i++){\npid=fork()+fork();\nif (execl("./b.out", "./b.out", NULL)==-1)\nexit(0);\nprintf ("/%d/\\n", Valor);\n}\n}\n/*Código de b.out*/\nint Valor;\nmain (int argc, char *argv[])\n{\nprintf ("/%d/\\n",Valor);\n}\n```',
		correctAnswer: ["4", "4"],
		fillStatements: [
			{
				text: "a) ¿Cuántas líneas de salida produce?: {{blank}}",
			},
			{
				text: "b) ¿Cuántas de ellas son `/0/`?: {{blank}}",
			},
		],
		development:
			"En la primera iteración se crean tres procesos y quedan cuatro en total. Los cuatro ejecutan `b.out` mediante `execl` e imprimen `/0/`, ya que la variable global `Valor` de `b.out` se inicializa a cero.",
	},
	{
		id: "2022-07_procesos_q3",
		examId: "2022-07",
		topic: "procesos",
		type: "mc",
		points: 0.6,
		question:
			"Un sistema tiene tres tipos de procesos:\n\n- **Tiempo real (RT):** tienen la máxima prioridad. Se planifican por prioridades estáticas apropiativas. Un número mayor indica mayor prioridad.\n- **Interactivos (IT):** prioridad estática 0. Se planifican por round-robin con un cuanto de 300 ms.\n- **Idle (ID):** tienen la prioridad mínima. Se ejecutan si no hay procesos de los otros tipos listos y se planifican por SRTF.\n\nAT representa el instante de llegada. Las ráfagas se representan como CPU-(E/S)-CPU…-CPU.\n\n| Proceso | Tipo | Prioridad | AT | Ráfagas (ms) |\n| --- | --- | --- | --- | --- |\n| A | RT | 20 | 0 | 300-(700)-200 |\n| B | RT | 25 | 200 | 300-(900)-100 |\n| C | RT | 30 | 400 | 100-(300)-100-(400)-100 |\n| D | IT | 0 | 900 | 400-(200)-500 |\n| E | IDLE | -1 | 500 | 400 |\n| F | IDLE | -1 | 1200 | 100-(100)-100 |\n\n¿Cuál de las siguientes planificaciones es correcta?\n\n**Planificación 1**\n\n| Instante (ms) | 0 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 | 1100 | 1200 | 1300 | 1400 | 1500 | 1600 | 1700 | 1800 | 1900 | 2000 | 2100 | 2200 | 2300 | 2400 | 2500 | 2600 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| CPU | A | A | A | B | B | B | C | E | E | D | C | A | A | D | D | C | B | D | F | E | D | D | D | D | D | F | E |\n| E/S | – | – | – | A | A | A | AB | ABC | ABC | ABC | B | BC | BC | BC | BC | – | – | – | D | DF | – | – | – | – | – | – | – |\n\n**Planificación 2**\n\n| Instante (ms) | 0 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 | 1100 | 1200 | 1300 | 1400 | 1500 | 1600 | 1700 | 1800 | 1900 | 2000 | 2100 | 2200 | 2300 | 2400 | 2500 | 2600 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| CPU | A | A | B | B | C | B | A | E | C | D | D | D | F | C | A | B | A | D | F | E | D | D | D | E | E | D | D |\n| E/S | – | – | – | – | – | C | CB | CBA | BA | CBA | CBA | CBA | CBA | FBA | B | – | – | – | D | D | – | – | – | – | – | – | – |\n\n**Planificación 3**\n\n| Instante (ms) | 0 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 | 1100 | 1200 | 1300 | 1400 | 1500 | 1600 | 1700 | 1800 | 1900 | 2000 | 2100 | 2200 | 2300 | 2400 | 2500 | 2600 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| CPU | A | A | B | B | C | B | A | E | C | D | D | D | D | C | A | B | A | D | D | D | D | D | F | E | F | E | E |\n| E/S | – | – | – | – | – | C | CB | CBA | CBA | CBA | CBA | CBA | CBA | DBA | DB | – | – | – | – | – | – | – | – | F | – | – | – |\n\n**Planificación 4**\n\n| Instante (ms) | 0 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 | 1100 | 1200 | 1300 | 1400 | 1500 | 1600 | 1700 | 1800 | 1900 | 2000 | 2100 | 2200 | 2300 | 2400 | 2500 | 2600 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| CPU | A | A | A | B | B | B | C | E | E | D | C | A | A | D | D | C | B | D | F | E | D | D | D | F | D | D | E |\n| E/S | – | – | – | A | A | A | AB | ABC | ABC | ABC | B | BC | BC | BC | BC | – | – | – | D | DF | – | – | – | – | – | – | – |",
		correctAnswer: "c",
		options: [
			"A. Planificación 1",
			"B. Planificación 2",
			"C. Planificación 3",
			"D. Planificación 4",
		],
		explanation:
			"En las planificaciones 1 y 4 no se aplican las prioridades apropiativas de tiempo real. En la planificación 2, en el instante 1200 el proceso interactivo D sigue listo tras agotar su cuanto, por lo que F debe esperar a que D termine su ráfaga.",
	},
	{
		id: "2022-01_ficheros_p1",
		examId: "2022-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question:
			"Un sistema de archivos tipo UNIX System V tiene un tamaño de bloque de 2 Kbytes, i-nodos con 12 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 4 bytes. Calcular el tamaño máximo de un fichero al utilizar los niveles de indirección simple, doble y triple. Indicar también el número máximo de bloques de índices que se usa exclusivamente en cada nivel de indirección.",
		correctAnswer: [
			"1 Mbyte + 24 Kbytes",
			"1",
			"0.5 Gbytes + 1 Mbyte + 24 Kbytes",
			"513",
			"256 Gbytes + 0.5 Gbytes + 1 Mbyte + 24 Kbytes",
			"262657",
		],
		fillStatements: [
			{
				text: "Tamaño máximo usando indirección simple: {{blank}}",
			},
			{
				text: "Número máximo de bloques de índices usando solo indirección simple: {{blank}}",
			},
			{
				text: "Tamaño máximo usando indirección doble: {{blank}}",
			},
			{
				text: "Número máximo de bloques de índices usando solo indirección doble: {{blank}}",
			},
			{
				text: "Tamaño máximo usando indirección triple: {{blank}}",
			},
			{
				text: "Número máximo de bloques de índices usando solo indirección triple: {{blank}}",
			},
		],
	},
	{
		id: "2022-01_ficheros_p2",
		examId: "2022-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question:
			"En el sistema de archivos UNIX previo (tamaño de bloque de 2 Kbytes), el boot ocupa los 3 primeros bloques. El superbloque comienza en el bloque lógico 3 de la partición (se numera desde 0). El i-nodo 325 de «datos» ocupa el bloque lógico 30 desde el principio de la partición. El tamaño del i-nodo es de 128 bytes. Calcula el tamaño del superbloque.",
		correctAnswer: ["14"],
		fillStatements: [
			{
				text: "Tamaño del superbloque (Kbytes): {{blank}}",
			},
		],
	},
	{
		id: "2022-01_ficheros_p3",
		examId: "2022-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question: `Un proceso abre dos veces el archivo \`/home/user1/so/practicas/p1.c\`, cuyo número inicial de enlaces duros es 1. Su tamaño es de 32 Gbytes. Se usa el sistema de ficheros de P1 (bloques de 2 Kbytes y 12 punteros directos, uno indirecto simple, uno doble y uno triple). El usuario efectivo es el propietario del fichero y tiene permisos de acceso a los directorios raíz, home, user1, so y practicas. Las cachés de datos e i-nodos están inicialmente vacías. La entrada user1 está en el tercer bloque de home y las demás en el primer bloque de su directorio padre.

\`\`\`c
chmod("/home/user1/so/practicas/p1.c", 0752);
link("/home/user1/so/practicas/p1.c", "/home/user1/so/practicas/p1_hlink.c");
symlink("/home/user1/so/practicas/p1.c", "/home/user1/so/practicas/p1_slink");
int fd1 = open("/home/user1/so/practicas/p1.c", O_RDONLY); /* primera apertura del proceso */
int fd2 = open("/home/user1/so/practicas/p1_hlink.c", O_RDWR);
lseek(fd2, 1000000, SEEK_SET);
char c = fgetc(fd2);
close(fd1);
close(fd2);
unlink("/home/user1/so/practicas/p1_slink");
\`\`\``,
		correctAnswer: ["4", "7", "2", "rwx r-x -w-", "2"],
		fillStatements: [
			{
				text: "Valor del descriptor fd2: {{blank}}",
			},
			{
				text: "Accesos a disco en el área de datos en la primera apertura según el recuento del examen: {{blank}}",
			},
			{
				text: "Bloques que necesita leer el SO para obtener c: {{blank}}",
			},
			{
				text: "Permisos del fichero en formato rwxrwxrwx: {{blank}}",
			},
			{
				text: "Número de enlaces duros de p1.c después de unlink: {{blank}}",
			},
		],
		development:
			"La solución oficial indica 7 accesos en la primera resolución de la ruta: 1 + 3 + 1 + 1 + 1 bloques de directorio. Ese recuento supone una búsqueda con la caché vacía. El código muestra operaciones sobre la misma ruta antes de open, que podrían haberla cargado en caché.",
	},
	{
		id: "2022-01_ficheros_p4",
		examId: "2022-01",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: "Responda Verdadero/Falso (V/F).",
		correctAnswer: {
			"1. Una llamada al sistema se puede implementar con una interrupción software, que cambia el modo de ejecución del procesador.":
				"V",
			"2. Al ejecutar la función de entrada/salida de C printf, el proceso está ejecutando exclusivamente en modo sistema.":
				"F",
			"3. El código binario de lseek() se encuentra en la librería estándar de C (libC).":
				"F",
			"4. Las librerías estáticas permiten compartir código entre procesos en tiempo de ejecución.":
				"F",
			"5. La fragmentación externa no existe con un sistema de ficheros con asignación indexada de los bloques de datos.":
				"V",
			"6. El bit UID y el bit pegajoso (sticky bit) forman parte del campo de modo del i-nodo.":
				"V",
		},
	},
	{
		id: "2022-01_memoria_1",
		examId: "2022-01",
		topic: "memoria",
		type: "matching",
		points: 1,
		question: "Responda Verdadero/Falso (V/F).",
		correctAnswer: {
			"1. En los sistemas sin paginación que intercambiaban procesos enteros a disco, no podía haber relocalización de direcciones, ni estática ni dinámica, y sí ejecución de código absoluto.":
				"F",
			"2. El código está en las direcciones bajas del espacio de direcciones virtuales de los procesos para que el acceso a las instrucciones sea más rápido.":
				"F",
			"3. Un servicio de fallo de página de un proceso necesita poner al proceso en el estado de bloqueado intercambiado a disco.":
				"F",
			"4. Los algoritmos de reemplazo de página FIFO y FIFO segunda oportunidad tienen el mismo coste de implementación.":
				"F",
			"5. Con la llamada al sistema execve se copian las tablas de páginas del proceso que invoca execve, proceso padre, en el proceso hijo creado con execve().":
				"F",
			"6. Con una llamada al sistema fork() en un sistema Linux, se copian las áreas de memoria vm_areas del proceso padre en el proceso hijo.":
				"V",
			"7. De entre las funciones de librería para la gestión de memoria dinámica, la función free() puede llevar como argumento una variable estática.":
				"V",
			"8. Considere un sistema con memoria virtual, paginación por demanda, asignación fija de N marcos de memoria a cada proceso y algoritmo de reemplazo aleatorio. Para un proceso con N-1 páginas virtuales se producen N-1 o menos fallos de página.":
				"V",
			"9. Considere un sistema con memoria virtual, paginación por demanda, asignación fija de N marcos de memoria a cada proceso y algoritmo de reemplazo FIFO. Para un proceso con N-1 páginas virtuales se producen N-1 o menos fallos de página.":
				"V",
			"10. Considere direcciones virtuales de 48 bits y tabla de páginas de un nivel con entradas de 4 bytes y páginas de 8 Kbytes. La tabla de páginas ocupa 2²⁴ bytes.":
				"F",
		},
	},
	{
		id: "2022-01_memoria_2_lru",
		examId: "2022-01",
		topic: "memoria",
		type: "state-table",
		points: 0.25,
		question:
			"Un proceso tiene cuatro marcos de memoria inicialmente vacíos y la cadena de referencias **2, 4, 6, 1, 3, 2, 4, 6, 1, 3**. Aplica el algoritmo LRU, indica el contenido de cada marco tras cada referencia y cuenta los fallos, incluidos los cuatro iniciales. La asignación de páginas y el total de fallos deben ser correctos para puntuar.",
		correctAnswer: [],
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Referencia",
				columns: [
					{
						label: "Marco 1",
					},
					{
						label: "Marco 2",
					},
					{
						label: "Marco 3",
					},
					{
						label: "Marco 4",
					},
				],
				rows: [
					{
						label: "1 · 2",
						answers: ["2", "", "", ""],
					},
					{
						label: "2 · 4",
						answers: ["2", "4", "", ""],
					},
					{
						label: "3 · 6",
						answers: ["2", "4", "6", ""],
					},
					{
						label: "4 · 1",
						answers: ["2", "4", "6", "1"],
					},
					{
						label: "5 · 3",
						answers: ["3", "4", "6", "1"],
					},
					{
						label: "6 · 2",
						answers: ["3", "2", "6", "1"],
					},
					{
						label: "7 · 4",
						answers: ["3", "2", "4", "1"],
					},
					{
						label: "8 · 6",
						answers: ["3", "2", "4", "6"],
					},
					{
						label: "9 · 1",
						answers: ["1", "2", "4", "6"],
					},
					{
						label: "10 · 3",
						answers: ["1", "3", "4", "6"],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Número de fallos",
					},
				],
				rows: [
					{
						label: "Total",
						answers: ["10"],
					},
				],
			},
		],
	},
	{
		id: "2022-01_memoria_2_fifo",
		examId: "2022-01",
		topic: "memoria",
		type: "state-table",
		points: 0.25,
		question:
			"Un proceso tiene cuatro marcos de memoria inicialmente vacíos y la cadena de referencias **2, 4, 6, 1, 3, 2, 4, 6, 1, 3**. Aplica el algoritmo FIFO de segunda oportunidad, indica el contenido de cada marco tras cada referencia y cuenta los fallos, incluidos los cuatro iniciales. La asignación de páginas y el total de fallos deben ser correctos para puntuar.",
		correctAnswer: [],
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Referencia",
				columns: [
					{
						label: "Marco 1",
					},
					{
						label: "Marco 2",
					},
					{
						label: "Marco 3",
					},
					{
						label: "Marco 4",
					},
				],
				rows: [
					{
						label: "1 · 2",
						answers: ["2", "", "", ""],
					},
					{
						label: "2 · 4",
						answers: ["2", "4", "", ""],
					},
					{
						label: "3 · 6",
						answers: ["2", "4", "6", ""],
					},
					{
						label: "4 · 1",
						answers: ["2", "4", "6", "1"],
					},
					{
						label: "5 · 3",
						answers: ["3", "4", "6", "1"],
					},
					{
						label: "6 · 2",
						answers: ["3", "2", "6", "1"],
					},
					{
						label: "7 · 4",
						answers: ["3", "2", "4", "1"],
					},
					{
						label: "8 · 6",
						answers: ["3", "2", "4", "6"],
					},
					{
						label: "9 · 1",
						answers: ["1", "2", "4", "6"],
					},
					{
						label: "10 · 3",
						answers: ["1", "3", "4", "6"],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Número de fallos",
					},
				],
				rows: [
					{
						label: "Total",
						answers: ["10"],
					},
				],
			},
		],
	},
	{
		id: "2022-01_memoria_3",
		examId: "2022-01",
		topic: "memoria",
		type: "state-table",
		points: 0.5,
		question:
			'El código se compila y ejecuta correctamente y muestra diez direcciones. Indica en qué área se encuentra cada una.\n\n- a) Espacio virtual del proceso, pila\n- b) Espacio virtual del proceso, datos dinámicos\n- c) Espacio virtual del proceso, datos globales y estáticos\n- d) Espacio virtual del proceso, código propio o de librerías\n- e) Espacio virtual del kernel\n\n```c\n#include <stdlib.h>\n#include <stdio.h>\n#include <unistd.h>\n\ndouble t;\nvoid f1() {\n    static double pi = 3.1415926;\n    char *p = malloc(4096);\n    t = pi;\n    auto int a = 33;\n    printf("dir-1: %p\\n", &a);\n    printf("dir-2: %p\\n", &p);\n    printf("dir-3: %p\\n", &p[0]);\n    printf("dir-4: %p\\n", p);\n    printf("dir-5: %p\\n", &pi);\n    printf("dir-6: %p\\n", &t);\n    printf("dir-7: %p\\n", sbrk(0) - 0xFF);\n    printf("dir-8: %p\\n", f1);\n    printf("dir-9: %p\\n", getpid);\n    printf("dir-10: %p\\n", fork);\n}\n\nint main(int argc, char *argv[]) {\n    f1();\n    exit(0);\n}\n```',
		correctAnswer: [],
		stateTables: [
			{
				rowHeader: "Dirección",
				columns: [
					{
						label: "Área",
						options: ["a", "b", "c", "d", "e"],
					},
				],
				rows: [
					{
						label: "dir-1",
						answers: ["a"],
					},
					{
						label: "dir-2",
						answers: ["a"],
					},
					{
						label: "dir-3",
						answers: ["b"],
					},
					{
						label: "dir-4",
						answers: ["b"],
					},
					{
						label: "dir-5",
						answers: ["c"],
					},
					{
						label: "dir-6",
						answers: ["c"],
					},
					{
						label: "dir-7",
						answers: ["b"],
					},
					{
						label: "dir-8",
						answers: ["d"],
					},
					{
						label: "dir-9",
						answers: ["d"],
					},
					{
						label: "dir-10",
						answers: ["d"],
					},
				],
			},
		],
	},
	{
		id: "2022-01_procesos_a_1",
		examId: "2022-01",
		topic: "procesos",
		type: "matching",
		points: 0.4,
		question: "**Modelo A.** Responda Verdadero/Falso (V/F).",
		correctAnswer: {
			"1. Un proceso que no es de root siempre comienza su ejecución en modo kernel.":
				"V",
			"2. En un sistema UNIX donde hay 15 procesos de 6 usuarios distintos ejecutando el mismo programa, hay 6 copias en memoria del código.":
				"F",
			"3. Cuando se crea un proceso mediante fork, su PID es 0.": "F",
			"4. La estructura de procesos en un sistema UNIX es un grafo.": "F",
			"5. La tabla de procesos del sistema está almacenada en la zona de datos del kernel.":
				"V",
			"6. El código de la rutina de servicio de la interrupción de teclado es parte de los datos del kernel.":
				"F",
			"7. La llamada execvp devuelve 0 si ha podido ejecutar el programa y -1 si ha habido algún error.":
				"F",
			"8. Después de hacer una de las llamadas exec sobre un fichero setuid, el PID del proceso es el mismo.":
				"V",
		},
	},
	{
		id: "2022-01_procesos_a_2",
		examId: "2022-01",
		topic: "procesos",
		type: "fill",
		points: 0.3,
		question: `**Modelo A.** Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente.

\`\`\`c
#define VECES 2
int main(int argc, char *argv[]) {
    int i;
    pid_t pid;
    for (i = 0; i < VECES; i++) {
        pid = fork();
        if (pid == -1)
            break;
        if (pid == 0)
            fork();
        printf("/%ld/*\\n", (long) pid);
    }
}
\`\`\``,
		correctAnswer: ["12", "8"],
		fillStatements: [
			{
				text: "Número de líneas de salida: {{blank}}",
			},
			{
				text: "Número de líneas iguales a `/0/*`: {{blank}}",
			},
		],
		development:
			"En la primera iteración llegan tres procesos a printf y dos tienen pid igual a 0. En la segunda llegan nueve y seis tienen pid igual a 0.",
	},
	{
		id: "2022-01_procesos_a_3",
		examId: "2022-01",
		topic: "procesos",
		type: "fill",
		points: 0.3,
		question: `**Modelo A.** En Linux, los procesos de tiempo real se planifican con prioridades estáticas de 1 a 99. Se ejecuta siempre el de mayor prioridad (mayor número). Los procesos SCHED_RR se planifican en round robin con cuanto de 100 ms y los SCHED_FIFO por FCFS. Llegan al mismo tiempo A, B y C, en ese orden.

| Proceso | Prioridad | Tipo | Ráfagas CPU–(E/S)–CPU (ms) |
| --- | --- | --- | --- |
| A | 70 | SCHED_RR | 500–(800)–300 |
| B | 60 | SCHED_RR | 200–(900)–100 |
| C | 70 | SCHED_FIFO | 300–(400)–100 |

Calcula los tiempos de retorno y de espera, y el tiempo de CPU disponible para procesos normales (prioridad 0) hasta que terminan los tres.`,
		correctAnswer: ["1900", "300", "2100", "900", "900", "100", "600"],
		fillStatements: [
			{
				text: "Tiempo de retorno de A (ms): {{blank}}",
			},
			{
				text: "Tiempo de espera de A (ms): {{blank}}",
			},
			{
				text: "Tiempo de retorno de B (ms): {{blank}}",
			},
			{
				text: "Tiempo de espera de B (ms): {{blank}}",
			},
			{
				text: "Tiempo de retorno de C (ms): {{blank}}",
			},
			{
				text: "Tiempo de espera de C (ms): {{blank}}",
			},
			{
				text: "Tiempo de CPU para procesos normales (ms): {{blank}}",
			},
		],
	},
	{
		id: "2022-01_procesos_b_1",
		examId: "2022-01",
		topic: "procesos",
		type: "matching",
		points: 0.4,
		question: "**Modelo B.** Responda Verdadero/Falso (V/F).",
		correctAnswer: {
			"1. Un proceso que no es de root siempre termina su ejecución en modo kernel.":
				"V",
			"2. En un sistema UNIX donde hay 15 procesos de 6 usuarios distintos ejecutando el mismo programa, hay solo 1 copia en memoria del código.":
				"V",
			"3. Cuando se crea un proceso mediante fork, su PID es mayor que 0.": "V",
			"4. La estructura de procesos en un sistema UNIX es un árbol.": "V",
			"5. La tabla de procesos del sistema es parte del código del kernel.":
				"F",
			"6. El código de la rutina de servicio de la interrupción de teclado es parte del código del kernel.":
				"V",
			"7. La llamada execvp devuelve un valor mayor o igual que 0 si ha podido ejecutar el programa y -1 si ha habido algún error.":
				"F",
			"8. Después de hacer una de las llamadas exec sobre un fichero setuid, el UID efectivo del proceso es el mismo.":
				"F",
		},
	},
	{
		id: "2022-01_procesos_b_2",
		examId: "2022-01",
		topic: "procesos",
		type: "fill",
		points: 0.3,
		question: `**Modelo B.** Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente.

\`\`\`c
#define VECES 2
int main(int argc, char *argv[]) {
    int i;
    pid_t pid;
    for (i = 0; i < VECES; i++) {
        pid = fork();
        if (pid == -1)
            break;
        if (pid >= 0)
            fork();
        printf("/%ld/*\\n", (long) pid);
    }
}
\`\`\``,
		correctAnswer: ["20", "10"],
		fillStatements: [
			{
				text: "Número de líneas de salida: {{blank}}",
			},
			{
				text: "Número de líneas iguales a `/0/*`: {{blank}}",
			},
		],
		development:
			"En la primera iteración llegan cuatro procesos a printf y dos tienen pid igual a 0. En la segunda llegan dieciséis y ocho tienen pid igual a 0.",
	},
	{
		id: "2022-01_procesos_b_3",
		examId: "2022-01",
		topic: "procesos",
		type: "fill",
		points: 0.3,
		question: `**Modelo B.** En Linux, los procesos de tiempo real se planifican con prioridades estáticas de 1 a 99. Se ejecuta siempre el de mayor prioridad (mayor número). Los procesos SCHED_RR se planifican en round robin con cuanto de 100 ms y los SCHED_FIFO por FCFS. Llegan al mismo tiempo A, B y C, en ese orden.

| Proceso | Prioridad | Tipo | Ráfagas CPU–(E/S)–CPU (ms) |
| --- | --- | --- | --- |
| A | 70 | SCHED_RR | 500–(800)–300 |
| B | 60 | SCHED_RR | 200–(900)–100 |
| C | 60 | SCHED_FIFO | 300–(400)–100 |

Calcula los tiempos de retorno y de espera, y el tiempo de CPU disponible para procesos normales (prioridad 0) hasta que terminan los tres.`,
		correctAnswer: ["1600", "0", "2000", "800", "1700", "900", "500"],
		fillStatements: [
			{
				text: "Tiempo de retorno de A (ms): {{blank}}",
			},
			{
				text: "Tiempo de espera de A (ms): {{blank}}",
			},
			{
				text: "Tiempo de retorno de B (ms): {{blank}}",
			},
			{
				text: "Tiempo de espera de B (ms): {{blank}}",
			},
			{
				text: "Tiempo de retorno de C (ms): {{blank}}",
			},
			{
				text: "Tiempo de espera de C (ms): {{blank}}",
			},
			{
				text: "Tiempo de CPU para procesos normales (ms): {{blank}}",
			},
		],
	},
	{
		id: "2022-01_es_1",
		examId: "2022-01",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question:
			"Un disco contiene 32768 (= 32 × 1024) sectores. Tiene dos platos y dos caras en cada plato. Cada pista contiene ocho sectores. Justifica tus respuestas.",
		correctAnswer: ["1024", "2048"],
		fillStatements: [
			{
				text: "Número de cilindros: {{blank}}",
			},
			{
				text: "Bloques que verá el SO si cada bloque contiene 16 sectores: {{blank}}",
			},
		],
		development:
			"Hay 32768 / 8 = 4096 pistas y cuatro pistas por cilindro, por lo que hay 1024 cilindros. El SO ve 32768 / 16 = 2048 bloques.",
	},
	{
		id: "2022-01_es_2",
		examId: "2022-01",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question: `El fichero \`file.txt\` contiene \`0123456789012345\\n\`. ¿Qué se escribe en pantalla en cada llamada a printf?

\`\`\`c
int main() {
    char BUF[6] = {'x', 'x', 'x', 'x', 'x', '\\0'};
    int fd = open("file.txt", O_RDONLY);
    int fd2 = dup(fd);
    lseek(fd2, 3, SEEK_SET);
    printf("%s\\n", BUF);             /* 06 */
    pread(fd, BUF + 1, 2, 0);
    lseek(fd, 1, SEEK_CUR);
    printf("%s\\n", BUF);             /* 09 */
    pread(fd, BUF, 2, 3);
    printf("%s\\n", BUF);             /* 11 */
    read(fd, BUF + 2, 1);
    read(fd, BUF + 3, 2);
    printf("%s", BUF);               /* 14 */
    close(fd);
}
\`\`\``,
		correctAnswer: ["xxxxx", "x01xx", "341xx", "34456"],
		fillStatements: [
			{
				text: "printf de la línea 06: {{blank}}",
			},
			{
				text: "printf de la línea 09: {{blank}}",
			},
			{
				text: "printf de la línea 11: {{blank}}",
			},
			{
				text: "printf de la línea 14: {{blank}}",
			},
		],
	},
	{
		id: "2022-01_es_3",
		examId: "2022-01",
		topic: "entrada-salida",
		type: "fill",
		points: 0.5,
		question: `El fichero \`file.txt\` contiene \`0123456789\\n\`. El fichero \`file2.dat\` no existe.

\`\`\`c
int main() {
    char buf[20];
    int i = 0, ifd, ofd, bk;                                /* 03 */
    ifd = open("file.txt", O_RDONLY);
    ofd = open("file2.dat", O_WRONLY | O_CREAT | O_TRUNC, 0666); /* 05 */
    bk = dup(STDOUT_FILENO);
    close(STDOUT_FILENO); close(STDIN_FILENO);
    dup(ifd); dup(ofd);
    while (read(STDIN_FILENO, buf + i, 1)) i++;
    write(STDOUT_FILENO, buf, i);                           /* 10 */
    close(STDOUT_FILENO);
    dup(bk);
    write(STDOUT_FILENO, "--done--", 8);                    /* 13 */
    close(bk); close(ifd); close(ofd);
}
\`\`\`

Tras la línea 03 los descriptores 0, 1 y 2 corresponden a teclado-in, pantalla-out y pantalla-err. Tras la línea 05 se añaden el descriptor 3 para file.txt y el 4 para file2.dat. Completa la tabla al ejecutar la línea 13. Escribe «libre» para una entrada vacía.`,
		correctAnswer: [
			"file.txt",
			"pantalla-out",
			"pantalla-err",
			"file.txt",
			"file2.dat",
			"pantalla-out",
			"libre",
			"--done--",
		],
		fillStatements: [
			{
				text: "Descriptor 0: {{blank}}",
			},
			{
				text: "Descriptor 1: {{blank}}",
			},
			{
				text: "Descriptor 2: {{blank}}",
			},
			{
				text: "Descriptor 3: {{blank}}",
			},
			{
				text: "Descriptor 4: {{blank}}",
			},
			{
				text: "Descriptor 5: {{blank}}",
			},
			{
				text: "Descriptor 6: {{blank}}",
			},
			{
				text: "Salida por pantalla: {{blank}}",
			},
		],
		development:
			"En la línea 10, stdout está redirigido a file2.dat. Las líneas 11 y 12 restauran stdout a pantalla-out. La línea 13 escribe los ocho bytes de `--done--` en la pantalla.",
	},
	{
		id: "2021-07_ficheros_p1",
		examId: "2021-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question:
			"Un sistema de archivos tipo UNIX System V tiene un tamaño de bloque de 8Kbytes, i-nodos con 12 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 8 bytes. Calcular cuántos bloques son necesarios en el área de datos para representar un fichero con un tamaño de 8 Gbytes + 32 Mbytes + 1024 bytes, diferenciando entre bloques de datos y bloques de índices.",
		fillStatements: [
			{
				text: "Número de bloques de datos: {{blank}}",
			},
			{
				text: "Número de bloques de índices: {{blank}}",
			},
			{
				text: "Fragmentación interna del fichero (bytes): {{blank}}",
			},
		],
		correctAnswer: ["1052673", "1031", "7168"],
	},
	{
		id: "2021-07_ficheros_p2",
		examId: "2021-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question: `Un proceso abre 2 veces el archivo anterior (en P1) “/home/usr1/datos” (tamaño 8 Gbytes + 32 Mbytes + 1024 bytes) en modo lectura, cuyo número de hard links es 2. El usuario efectivo del proceso coincide con el propietario del fichero, y tiene además los permisos de acceso a los directorios home y usr1. Las cachés de datos e inodos están inicialmente vacías y la entrada usr1 está en el séptimo bloque del directorio home, mientras las demás entradas están en el primer bloque de sus directorios padre. Indicar lo siguiente referente al trozo de código:

\`\`\`c
struct stat buf; char c1, c2;
chmod("/home/usr1/datos", 0752);
printf("%s", convertir_permisos(0752));
link("/home/usr1/dir1/datos", "/home/usr1/datos2");
int fd1 = open("/home/usr1/datos", O_RDONLY); /* Primera apertura */
int fd2 = open("/home/usr1/datos2", O_RDONLY);
lseek(fd2, 4000000, SEEK_SET); /* Desplazamiento desde el comienzo */
c1 = fgetc(fd1); c2 = fgetc(fd2);
close(fd1); close(fd2);
unlink("/home/usr1/datos");
\`\`\``,
		fillStatements: [
			{
				text: "A. Valor del descriptor fd2: {{blank}}",
			},
			{
				text: "B. Accesos a disco en el área de datos en la primera apertura: {{blank}}",
			},
			{
				text: "C. Bloques que se leen en disco para obtener c2: {{blank}}",
			},
			{
				text: "D. Permisos impresos en formato rwxrwxrwx: {{blank}}",
			},
			{
				text: "E. Número de hard links de datos después de unlink: {{blank}}",
			},
		],
		development:
			"La plantilla oficial contabiliza la primera apertura con la caché inicialmente vacía y trata `datos` y `datos2` como enlaces al mismo fichero.",
		correctAnswer: ["4", "9", "2", "rwxr-x-w-", "2"],
	},
	{
		id: "2021-07_ficheros_p3",
		examId: "2021-07",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question: `Se crea un enlace simbólico a \`practica.c\` (inodo 22342, tamaño 455 bytes y 3 enlaces duros) en su directorio. Después se crea un enlace duro a \`slink\`.

\`\`\`sh
ln -s practica.c slink
ln slink hard_slink
\`\`\``,
		fillStatements: [
			{
				text: "A. Tamaño de hard_slink (bytes): {{blank}}",
			},
			{
				text: "B. Número de enlaces duros de hard_slink: {{blank}}",
			},
			{
				text: "C. Tras borrar practica.c, ¿se puede acceder al contenido del inodo 22342 a través de slink? (Sí/No): {{blank}}",
			},
			{
				text: "D. ¿Y a través de hard_slink? (Sí/No): {{blank}}",
			},
		],
		correctAnswer: ["10", "2", "No", "No"],
	},
	{
		id: "2021-07_ficheros_p4",
		examId: "2021-07",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question: "Indica si cada afirmación es verdadera (V) o falsa (F).",
		correctAnswer: {
			"A. El SO mantiene una copia en memoria principal del inodo de un fichero abierto, al menos hasta el último cierre del fichero.":
				"V",
			"B. Al enlazar un código con una librería dinámica, las funciones necesarias de la librería se integran en el fichero ejecutable.":
				"F",
			"C. Al ejecutar la función `printf` de C se incrementa tanto el tiempo de ejecución en modo usuario como en modo sistema.":
				"V",
			"D. Es posible crear enlaces simbólicos entre diferentes sistemas de ficheros montados.":
				"V",
			"E. La idea fundamental de un sistema de ficheros Unix basado en registro (journaling) es llevar un registro de las asignaciones de los inodos a lo largo del tiempo.":
				"F",
			"F. El buffer cache reduce el número de lecturas o escrituras físicas sobre los discos montados.":
				"V",
		},
	},
	{
		id: "2021-07_memoria_1",
		examId: "2021-07",
		topic: "memoria",
		type: "matching",
		points: 1,
		question: "Indica si cada afirmación es verdadera (V) o falsa (F).",
		correctAnswer: {
			"A. En la pila del proceso está el código de las funciones que se llaman.":
				"F",
			"B. Las variables locales del main() están en el segmento de datos.": "F",
			"C. Para un proceso con varios hilos (threads) de ejecución, los hilos comparten código y datos:.":
				"V",
			"D. El código de la función de librería malloc usada en un programa C está en el espacio de direcciones del kernel.":
				"F",
			"E. Para un sistema con una tabla de páginas de tres niveles (sin caché, ni TLB), traer y ejecutar una instrucción que añade un valor constante a un registro, implica exactamente cuatro accesos a memoria.":
				"V",
			"F. Para un sistema con tablas de páginas en tres niveles, donde la tabla de páginas raíz no está fija en memoria, y procesador con caché y TLB, traer y ejecutar una instrucción que añade un valor constante a un registro, puede implicar ningún acceso a memoria.":
				"V",
			"G. En un sistema con segmentación que NO TIENE paginación (segmentación pura), es imposible implementar memoria virtual.":
				"F",
			"H. Si las direcciones físicas son de 32 bits y las páginas de 4Kbytes, el número de página virtual podría venir dado por 33 bits.":
				"V",
			"I. Con Tabla de Páginas Invertida, hay una tabla de páginas para cada proceso.":
				"F",
			"J. Para un proceso cuyo espacio virtual ocupa N páginas, el algoritmo de reemplazo LRU produce siempre los mismos fallos de página con N marcos asignados al proceso que con N+1.":
				"V",
		},
	},
	{
		id: "2021-07_memoria_2_v1",
		examId: "2021-07",
		topic: "memoria",
		type: "state-table",
		points: 0.2,
		question:
			"**Versión 1.** Un proceso tiene asignados tres marcos vacíos. Aplica FIFO de segunda oportunidad a la cadena de referencias `4 3 4 5 1 4 2 1 3 4 1 4`. Cuenta también los tres fallos iniciales. Indica la página que ocupa cada marco tras cada referencia. Deja en blanco los marcos vacíos. La asignación de páginas y el total de fallos deben ser correctos para puntuar.",
		correctAnswer: [],
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Marco / referencia",
				columns: [
					{
						label: "1 · 4",
					},
					{
						label: "2 · 3",
					},
					{
						label: "3 · 4",
					},
					{
						label: "4 · 5",
					},
					{
						label: "5 · 1",
					},
					{
						label: "6 · 4",
					},
					{
						label: "7 · 2",
					},
					{
						label: "8 · 1",
					},
					{
						label: "9 · 3",
					},
					{
						label: "10 · 4",
					},
					{
						label: "11 · 1",
					},
					{
						label: "12 · 4",
					},
				],
				rows: [
					{
						label: "Marco 1",
						answers: [
							"4",
							"4",
							"4",
							"4",
							"1",
							"1",
							"1",
							"1",
							"3",
							"3",
							"3",
							"3",
						],
					},
					{
						label: "Marco 2",
						answers: [
							"",
							"3",
							"3",
							"3",
							"3",
							"4",
							"4",
							"4",
							"4",
							"4",
							"4",
							"4",
						],
					},
					{
						label: "Marco 3",
						answers: ["", "", "", "5", "5", "5", "2", "2", "2", "2", "1", "1"],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Total",
					},
				],
				rows: [
					{
						label: "Fallos de página",
						answers: ["8"],
					},
				],
			},
		],
	},
	{
		id: "2021-07_memoria_2_v2",
		examId: "2021-07",
		topic: "memoria",
		type: "state-table",
		points: 0.2,
		question:
			"**Versión 2.** Un proceso tiene asignados tres marcos vacíos. Aplica FIFO de segunda oportunidad a la cadena de referencias `4 3 4 5 1 4 2 1 3 4 1 5`. Cuenta también los tres fallos iniciales. Indica la página que ocupa cada marco tras cada referencia. Deja en blanco los marcos vacíos. La asignación de páginas y el total de fallos deben ser correctos para puntuar.",
		correctAnswer: [],
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Marco / referencia",
				columns: [
					{
						label: "1 · 4",
					},
					{
						label: "2 · 3",
					},
					{
						label: "3 · 4",
					},
					{
						label: "4 · 5",
					},
					{
						label: "5 · 1",
					},
					{
						label: "6 · 4",
					},
					{
						label: "7 · 2",
					},
					{
						label: "8 · 1",
					},
					{
						label: "9 · 3",
					},
					{
						label: "10 · 4",
					},
					{
						label: "11 · 1",
					},
					{
						label: "12 · 5",
					},
				],
				rows: [
					{
						label: "Marco 1",
						answers: [
							"4",
							"4",
							"4",
							"4",
							"1",
							"1",
							"1",
							"1",
							"3",
							"3",
							"3",
							"3",
						],
					},
					{
						label: "Marco 2",
						answers: [
							"",
							"3",
							"3",
							"3",
							"3",
							"4",
							"4",
							"4",
							"4",
							"4",
							"4",
							"5",
						],
					},
					{
						label: "Marco 3",
						answers: ["", "", "", "5", "5", "5", "2", "2", "2", "2", "1", "1"],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Total",
					},
				],
				rows: [
					{
						label: "Fallos de página",
						answers: ["9"],
					},
				],
			},
		],
	},
	{
		id: "2021-07_memoria_3_v1",
		examId: "2021-07",
		topic: "memoria",
		type: "multiple-text",
		points: 0.3,
		question: `**Versión 1.** Un sistema tiene direcciones lógicas de 32 bits y páginas de 4 KiB. Los bits menos significativos de la dirección lógica indican el desplazamiento. La tabla de páginas tiene un nivel y entradas de 2 bytes.

En cada entrada, los 8 bits menos significativos indican el marco. El bit 15 indica presencia, el 14 indica lectura/escritura (1) o solo lectura (0), el 13 indica bloqueo y el 12 indica acceso en modo usuario (1) o solo en modo kernel (0). Los bits 8 a 11 se destinan a otros controles o están sin usar.

| Página | Entrada |
| --- | --- |
| 0 | \`0x7F24\` |
| 1 | \`0xFF24\` |
| 2 | \`0xDF14\` |

Para cada dirección lógica, indica la dirección física hexadecimal que se obtiene al escribir en memoria. Si no se puede traducir, indica el motivo.`,
		textParts: [
			{
				label: "A",
				text: "0x0224",
				points: 0.1,
			},
			{
				label: "B",
				text: "0x1224",
				points: 0.1,
			},
			{
				label: "C",
				text: "0x2224",
				points: 0.1,
			},
		],
		correctAnswer: ["Página no presente en memoria", "0x24224", "0x14224"],
	},
	{
		id: "2021-07_memoria_3_v2",
		examId: "2021-07",
		topic: "memoria",
		type: "multiple-text",
		points: 0.3,
		question: `**Versión 2.** Un sistema tiene direcciones lógicas de 32 bits y páginas de 4 KiB. Los bits menos significativos de la dirección lógica indican el desplazamiento. La tabla de páginas tiene un nivel y entradas de 2 bytes.

En cada entrada, los 8 bits menos significativos indican el marco. El bit 15 indica presencia, el 14 indica lectura/escritura (1) o solo lectura (0), el 13 indica bloqueo y el 12 indica acceso en modo usuario (1) o solo en modo kernel (0). Los bits 8 a 11 se destinan a otros controles o están sin usar.

| Página | Entrada |
| --- | --- |
| 0 | \`0xFF24\` |
| 1 | \`0xDF14\` |
| 2 | \`0x7F24\` |

Para cada dirección lógica, indica la dirección física hexadecimal que se obtiene al escribir en memoria. Si no se puede traducir, indica el motivo.`,
		textParts: [
			{
				label: "A",
				text: "0x0224",
				points: 0.1,
			},
			{
				label: "B",
				text: "0x1224",
				points: 0.1,
			},
			{
				label: "C",
				text: "0x2224",
				points: 0.1,
			},
		],
		correctAnswer: ["0x24224", "0x14224", "Página no presente en memoria"],
	},
	{
		id: "2021-07_procesos_1",
		examId: "2021-07",
		topic: "procesos",
		type: "table-fill",
		points: 0.8,
		question: `Un monoprocesador tiene tres colas con prioridad apropiativa entre ellas, de mayor a menor: SY (sistema, Round Robin con cuanto 3), IT (interactivos, Round Robin con cuanto 1) y NI (no interactivos, SJF). A y B pertenecen a SY, C y D a IT, y F y G a NI.

La secuencia de uso de la CPU, a partir del instante 0, es:

\`A A A B B C D C D C - B B A A A B B F F G G D C G G G\`

Indica las ráfagas y el intervalo de llegadas compatible para cada proceso. Usa el formato \`x-(y)-z\` para CPU de duración x, E/S de duración y y CPU de duración z. La E/S de cada proceso debe ser la mínima compatible. Si llegan dos procesos simultáneamente, cualquiera puede entrar primero en la CPU.`,
		tableFill: {
			headers: ["Proceso", "Ráfagas", "Instantes de llegada"],
			rows: [
				["A", "{{blank}}", "{{blank}}"],
				["B", "{{blank}}", "{{blank}}"],
				["C", "{{blank}}", "{{blank}}"],
				["D", "{{blank}}", "{{blank}}"],
				["F", "{{blank}}", "{{blank}}"],
				["G", "{{blank}}", "{{blank}}"],
			],
		},
		correctAnswer: [
			"3-(8)-3",
			"0",
			"2-(6)-2-(1)-2",
			"0-3",
			"3-(12)-1",
			"0-5",
			"2-(13)-1",
			"0-6",
			"2",
			"11-18",
			"5",
			"11-20",
		],
	},
	{
		id: "2021-07_procesos_2",
		examId: "2021-07",
		topic: "procesos",
		type: "text",
		points: 0.6,
		question: `El siguiente código produce el ejecutable \`a.out\`. ¿Qué salida genera? Usa \`xxxx\` para indicar un entero distinto de cero.

\`\`\`c
#define VECES 10
int main(int argc, char *argv[])
{
    int i;
    pid_t pid;
    for (i = 0; i < VECES; i++) {
        char *next_argv[] = {"./a.out", NULL};
        pid = execv("./a.out", next_argv);
        if (pid == -1)
            break;
        printf("/%ld/", (long)pid);
    }
    sleep(60);
}
\`\`\``,
		correctAnswer:
			"No produce ninguna salida. En la primera iteración, execv sustituye el espacio de direcciones por el de a.out. El programa comienza desde el principio y nunca alcanza printf.",
	},
	{
		id: "2021-07_procesos_3",
		examId: "2021-07",
		topic: "procesos",
		type: "matching",
		points: 0.6,
		question: "Indica si cada afirmación es verdadera (V) o falsa (F).",
		correctAnswer: {
			"A. Los algoritmos apropiativos desperdician más tiempo en cambios de contexto.":
				"V",
			"B. Un programa ejecutado por root pasa más tiempo en modo kernel que si lo ejecuta un usuario normal.":
				"F",
			"C. En un sistema donde solo hay un proceso listo, bajarle la prioridad hace que tarde más en ejecutarse.":
				"F",
			"D. Un usuario normal que no pertenece al grupo root puede ejecutar un fichero setuid y setgid de root con permisos `rwsr-sr-x`.":
				"V",
			"E. Los algoritmos de prioridades no apropiativos no tienen inanición (starvation).":
				"F",
			"F. Un bucle de llamadas a `exec` puede llenar la tabla de procesos del sistema.":
				"F",
		},
	},
	{
		id: "2021-07_es_1_v1",
		examId: "2021-07",
		topic: "entrada-salida",
		type: "matching",
		points: 0.25,
		question: `**Versión 1.** Indica si cada afirmación es verdadera (V) o falsa (F). Para el apartado E, el fichero \`file.txt\` contiene \`zyxwvut\` y no se modifica durante la ejecución.

\`\`\`c
09  int main() {
10  char a,b;
11  int fd = open("file.txt",O_RDONLY);
... ...
98  read(fd,&a,1); lseek(fd,0,SEEK_SET); read(fd,&b,1);
\`\`\``,
		correctAnswer: {
			"A. Considerando la estructura en capas del software de Entrada/Salida, cuando se llama a read para leer 1 único byte de un fichero previamente abierto, el device driver debe verificar si el bloque que contiene dicho byte está ya en memoria:":
				"F",
			"B. Considérese la estructura en capas del software de E/S. La capa denominada software independiente de dispositivo es la encargada de asignar un nuevo bloque a un fichero cuando al escribir 100 nuevos bytes, éstos no caben en el último bloque que tenía asignado:":
				"V",
			"C. En un determinado instante, la cola de peticiones de E/S para acceder a cilindros de un disco contenía las peticiones: [25, 100, 360, 77, 124, 122]. Se han atendido las peticiones [100] (en primer lugar) y [77]. El algoritmo utilizado puede ser el SSTF.":
				"F",
			"D. Tenemos un disco que contiene 32768 (=32*1024) sectores. El disco tiene 4 platos y 2 caras en cada plato. Cada sector contiene 512 bytes, y cada pista contiene 16 sectores. Se ha formateado usando bloques de 2048 bytes. Por lo tanto, el número total de cilindros que contiene el disco es 256.":
				"V",
			"E. Tras ejecutar el código del enunciado, y sabiendo que no se produjo ningún error, podemos asegurar que las variables a y b contienen el mismo valor tras la línea 98.":
				"F",
		},
	},
	{
		id: "2021-07_es_2_v1",
		examId: "2021-07",
		topic: "entrada-salida",
		type: "fill",
		points: 0.15,
		question: `**Versión 1.** El fichero \`file.txt\` contiene \`ABCDEFGHIJK\\n\`. ¿Qué imprime \`printf\`? Supón que no se producen errores.

\`\`\`c
01  int main(int argc, char *argv[])
02  { errno=0;
03  char BUF[5]={'\\0','\\0','\\0','\\0','\\0'};
04  int fd = open("file.txt", O_RDONLY);
05  struct aiocb aio; long leidos;
06  aio.aio_fildes = fd;
07  aio.aio_buf = BUF; aio.aio_nbytes = 4;
08  aio.aio_reqprio = 0; aio.aio_offset = 0;
09  aio.aio_sigevent.sigev_notify = SIGEV_NONE;
10  aio_read(&aio);
11
12  while(aio_error(&aio)==EINPROGRESS);
13  leidos = aio_return(&aio);
14  printf("%s--%lu",BUF,leidos);
15  }
\`\`\``,
		fillStatements: [
			{
				text: "Salida: {{blank}}",
			},
		],
		correctAnswer: ["ABCD--4"],
	},
	{
		id: "2021-07_es_3_v1",
		examId: "2021-07",
		topic: "entrada-salida",
		type: "multiple-text",
		points: 0.35,
		question: `**Versión 1.** El fichero \`file1.dat\` contiene \`0123456789\\n\` y \`file2.dat\` no existe. Supón que \`read\` devuelve 0 cuando no quedan datos por leer.

\`\`\`c
01  #include "includes.h" // STDIN_FILENO = 0; STDOUT_FILENO = 1;
02  int main() {
03  char buf[15]; int i=0,ifd,ofd,bk;
04  ifd = open("file1.dat",O_RDONLY);
05  ofd = open("file2.dat",O_WRONLY|O_CREAT, 0666);
06  bk=dup(STDOUT_FILENO);
07  close(STDOUT_FILENO);
08  dup(ifd);
09  close(STDIN_FILENO);
10  dup(ofd);
11  while (read(STDOUT_FILENO,buf+i,1)) i++;
12  write(STDIN_FILENO,buf,i);
13  close(STDIN_FILENO);
14  dup(bk);
15  write(STDIN_FILENO,"done\\n",5);
16  close(bk); close(ifd); close(ofd);
17  }
\`\`\`

| Descriptor | Tras la línea 02 | Tras la línea 05 |
| --- | --- | --- |
| 0 | stdin | stdin |
| 1 | stdout | stdout |
| 2 | stderr | stderr |
| 3 | libre | file1.dat |
| 4 | libre | file2.dat |
| 5 | libre | libre |
| 6 | libre | libre |`,
		textParts: [
			{
				label: "A",
				text: "¿Cuál es el contenido de las entradas 0 a 6 tras ejecutar la línea 13?",
			},
			{
				label: "B",
				text: "¿Qué sucede al ejecutar la línea 15? Justifica la respuesta.",
			},
		],
		correctAnswer: [
			"0: libre; 1: file1.dat; 2: stderr; 3: file1.dat; 4: file2.dat; 5: stdout; 6: libre.",
			"Se escribe done\\n por pantalla. Tras cerrar el descriptor 0, dup(bk) lo reutiliza para duplicar la salida estándar guardada en el descriptor 5.",
		],
	},
	{
		id: "2021-07_es_1_v2",
		examId: "2021-07",
		topic: "entrada-salida",
		type: "matching",
		points: 0.25,
		question: `**Versión 2.** Indica si cada afirmación es verdadera (V) o falsa (F). Para el apartado E, el fichero \`file.txt\` contiene \`zyxwvut\` y no se modifica durante la ejecución.

\`\`\`c
09  int main() {
10  char a,b;
11  int fd = open("file.txt",O_RDONLY);
12  read(fd,&a,1); lseek(fd,0,SEEK_SET); read(fd,&b,1);
\`\`\``,
		correctAnswer: {
			"A. Considerando la estructura en capas del software de Entrada/Salida, cuando se llama a open para abrir un fichero en modo lectura, el device driver se encarga de verificar los permisos del fichero:":
				"F",
			"B. Considérese la estructura en capas del software de E/S. La capa denominada software a nivel de usuario es la encargada de asignar un nuevo bloque a un fichero cuando al escribir 100 nuevos bytes, éstos no caben en el último bloque que tenía asignado:":
				"F",
			"C. En un determinado instante, la cola de peticiones de E/S para acceder a cilindros de un disco contenía las peticiones: [26, 124, 126, 100, 160, 77]. Se han atendido las peticiones [100] (en primer lugar) y [77]. El algoritmo utilizado puede ser el SSTF.":
				"V",
			"D. Tenemos un disco que contiene 32768 (=32*1024) sectores. El disco tiene 2 platos y 2 caras en cada plato. Cada sector contiene 512 bytes, y cada pista contiene 32 sectores. Se ha formateado usando bloques de 2048 bytes. Por lo tanto, el número total de cilindros que contiene el disco es 256.":
				"V",
			"E. Tras ejecutar el código del enunciado, y sabiendo que no se produjo ningún error, podemos asegurar que las variables a y b contienen el mismo valor tras la línea 12.":
				"V",
		},
	},
	{
		id: "2021-07_es_2_v2",
		examId: "2021-07",
		topic: "entrada-salida",
		type: "fill",
		points: 0.15,
		question: `**Versión 2.** El fichero \`file.txt\` contiene \`ABCDEFGHIJK\\n\`. ¿Qué imprime \`printf\`? Supón que no se producen errores.

\`\`\`c
01  int main(int argc, char *argv[])
02  { errno=0;
03  char BUF[5]={'\\0','\\0','\\0','\\0','\\0'};
04  int fd = open("file.txt", O_RDONLY);
05  struct aiocb aio; long leidos;
06  aio.aio_fildes = fd;
07  aio.aio_buf = BUF; aio.aio_nbytes = 4;
08  aio.aio_reqprio = 0; aio.aio_offset = 0;
09  aio.aio_sigevent.sigev_notify = SIGEV_NONE;
10  aio_read(&aio);
11
12  while(aio_error(&aio)==EINPROGRESS);
13  leidos = aio_return(&aio);
14  printf("%lu--%s ",leidos, BUF);
15  }
\`\`\``,
		fillStatements: [
			{
				text: "Salida: {{blank}}",
			},
		],
		correctAnswer: ["4--ABCD"],
	},
	{
		id: "2021-07_es_3_v2",
		examId: "2021-07",
		topic: "entrada-salida",
		type: "multiple-text",
		points: 0.35,
		question: `**Versión 2.** El fichero \`fich1.dat\` contiene \`ABCDEFGHIJK\\n\` y \`fich2.dat\` no existe. Supón que \`read\` devuelve 0 cuando no quedan datos por leer.

\`\`\`c
#include "includes.h"
01  int main() {
02  char buf[15]; int i=0,ifd,ofd,bk;
03  ifd = open("fich1.dat",O_RDONLY);
04  ofd = open("fich2.dat",O_WRONLY|O_CREAT, 0666);
05  bk=dup(STDOUT_FILENO);
06  close(STDOUT_FILENO);
07  close(STDIN_FILENO);
08  dup(ofd);
09  dup(ifd);
10  while (read(STDOUT_FILENO,buf+i,1)) i++;
11  write(STDIN_FILENO,buf,i);
12  close(STDIN_FILENO);
13  dup(bk);
14  write(STDIN_FILENO,"done\\n",5);
15  close(bk); close(ifd); close(ofd);
16  } // nota-note: STDIN_FILENO = 0; STDOUT_FILENO = 1;
\`\`\`

| Descriptor | Tras la línea 01 | Tras la línea 04 |
| --- | --- | --- |
| 0 | stdin | stdin |
| 1 | stdout | stdout |
| 2 | stderr | stderr |
| 3 | libre | fich1.dat |
| 4 | libre | fich2.dat |
| 5 | libre | libre |
| 6 | libre | libre |`,
		textParts: [
			{
				label: "A",
				text: "¿Cuál es el contenido de las entradas 0 a 6 tras ejecutar la línea 12?",
			},
			{
				label: "B",
				text: "¿Qué sucede al ejecutar la línea 14? Justifica la respuesta.",
			},
		],
		correctAnswer: [
			"0: libre; 1: fich1.dat; 2: stderr; 3: fich1.dat; 4: fich2.dat; 5: stdout; 6: libre.",
			"Se escribe done\\n por pantalla. Tras cerrar el descriptor 0, dup(bk) lo reutiliza para duplicar la salida estándar guardada en el descriptor 5.",
		],
	},
	{
		id: "2021-01_ficheros_p1",
		examId: "2021-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.6,
		question:
			"Un sistema de archivos UNIX System V tiene bloques de 4 KiB e inodos con 10 direcciones directas, una indirecta simple, una doble y una triple. Las direcciones de bloque ocupan 8 bytes. ¿Cuántos bloques del área de datos requiere un fichero de 1 GiB + 6 MiB + 40 KiB?",
		correctAnswer: ["263690", "518", "0"],
		fillStatements: [
			{
				text: "Bloques de datos (0,30 puntos): {{blank}}",
			},
			{
				text: "Bloques de índices (0,25 puntos): {{blank}}",
			},
			{
				text: "Fragmentación interna en bytes (0,05 puntos): {{blank}}",
			},
		],
		development:
			"Cada bloque de índices admite 512 direcciones. Hay 263690 bloques de datos. Se usan 1 bloque para la indirecta simple, 513 para la doble y 4 para la triple (1 raíz, 1 intermedio y 2 hojas). El tamaño es múltiplo de 4 KiB.",
	},
	{
		id: "2021-01_ficheros_p2",
		examId: "2021-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question:
			'El fichero del P1 tiene dos enlaces duros. El usuario efectivo es su propietario y tiene acceso a los directorios home, usr1 y dir1. Las cachés de datos e inodos están inicialmente vacías. La entrada usr1 está en el séptimo bloque de home y las demás entradas en el primero de sus respectivos directorios padre. open es la primera apertura del proceso.\n\n```c\nstruct stat buf;\nchar c;\nchmod("/home/usr1/dir1/datos", 0442);\nif (lstat("/home/usr1/dir1/datos", &buf) != -1) {\n  printf("%s", convertir_permisos(buf.st_mode));\n  int fd = open("/home/usr1/dir1/datos", O_RDONLY);\n  lseek(fd, 1073741824, SEEK_SET);\n  c = fgetc(fd);\n  close(fd);\n  unlink("/home/usr1/dir1/datos");\n}\n```',
		correctAnswer: ["3", "10", "3", "r-- r-- -w-", "1"],
		fillStatements: [
			{
				text: "Descriptor fd: {{blank}}",
			},
			{
				text: "Accesos a disco en el área de datos para abrir el fichero: {{blank}}",
			},
			{
				text: "Bloques que hay que leer para obtener c: {{blank}}",
			},
			{
				text: "Permisos impresos en formato rwxrwxrwx: {{blank}}",
			},
			{
				text: "Enlaces duros restantes tras unlink: {{blank}}",
			},
		],
		development:
			"El modelo cuenta 10 lecturas de directorios (1 + 7 + 1 + 1) para resolver la ruta con las cachés inicialmente vacías. Si chmod y lstat ya calentaron la caché, open podría reutilizar esos bloques. La lectura indicada se interpreta como una lectura de un byte del descriptor: fgetc en C requiere un FILE *. El desplazamiento cae en la indirecta doble (dos bloques de índices y uno de datos).",
	},
	{
		id: "2021-01_ficheros_p3",
		examId: "2021-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.3,
		question:
			"El fichero f1 tiene inodo 25634, ocupa 965 bytes y tiene un enlace duro. En su mismo directorio se ejecuta:\n\n```sh\nln f1 f2\nln f1 f3\nln f1 f4\nln -s f3 slink\nrm f2\n```",
		correctAnswer: ["965", "2"],
		fillStatements: [
			{
				text: "Tamaño en bytes de f3 al crear el enlace simbólico: {{blank}}",
			},
			{
				text: "Tamaño en bytes de slink tras borrar f2: {{blank}}",
			},
		],
		development:
			"f3 comparte inodo con f1. El enlace simbólico almacena el nombre f3, de dos bytes.",
	},
	{
		id: "2021-01_ficheros_p4",
		examId: "2021-01",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.6,
		question:
			"Indica si cada afirmación es cierta o falsa. Baremo original: +0,075 por acierto, −0,075 por error, 0 en blanco y mínimo de 0 en la pregunta.",
		correctAnswer: {
			"A. Mientras un fichero está abierto, el SO mantiene una copia de su inodo en memoria principal.":
				"V",
			"B. Las entradas de un directorio se almacenan en el área de datos.": "V",
			"C. El código enlazado con una biblioteca dinámica es autocontenido.":
				"F",
			"D. El código binario de fork() se encuentra en la biblioteca estándar de C (libc).":
				"F",
			"E. Es posible crear enlaces duros entre diferentes sistemas de ficheros montados.":
				"F",
			"F. El tipo enlace simbólico se codifica en el campo modo del inodo, junto con los permisos.":
				"V",
			"G. La idea fundamental de un sistema de ficheros con journaling es llevar un control de todos los ficheros creados y eliminados.":
				"F",
			"H. La buffer cache minimiza los posibles errores ante cortes de alimentación al cambiar datos o metadatos.":
				"F",
		},
	},
	{
		id: "2021-01_memoria_p1",
		examId: "2021-01",
		topic: "memoria",
		type: "matching",
		points: 1,
		question:
			"Indica si cada afirmación es verdadera o falsa. Baremo original: +0,1 por acierto, −0,1 por error, 0 en blanco y mínimo de 0 en la pregunta.",
		correctAnswer: {
			"A. En la pila del proceso está el código de las funciones recursivas cuando se llaman.":
				"F",
			"B. Al ejecutar un programa C, las variables locales de main() están en la pila del proceso.":
				"V",
			"C. Los hilos de un proceso comparten código, datos y pila.": "F",
			"D. El código de malloc usado en un programa C está en el espacio de direcciones del proceso.":
				"V",
			"E. Con una tabla de páginas de tres niveles, sin caché ni TLB, traer y ejecutar una instrucción que suma una constante a un registro implica exactamente tres accesos a memoria.":
				"F",
			"F. Con una tabla de páginas de tres niveles cuya raíz no está fija en memoria y un procesador con caché y TLB, traer y ejecutar una instrucción que suma una constante a un registro puede implicar cuatro accesos a memoria.":
				"V",
			"G. Con direcciones físicas de 32 bits y páginas de 4 KiB, el número de página virtual ocupa necesariamente 20 bits.":
				"F",
			"H. Con segmentación pura es posible implementar memoria virtual.": "V",
			"I. Con una tabla de páginas invertida, el SO no puede resolver los fallos de página de los procesos.":
				"F",
			"J. Para un proceso cuyo espacio virtual ocupa N páginas, FIFO siempre produce el mismo número de fallos con N marcos que con N+1.":
				"V",
		},
	},
	{
		id: "2021-01_memoria_p2_v1",
		examId: "2021-01",
		topic: "memoria",
		type: "state-table",
		points: 0.2,
		question:
			"**Memoria 2.v1.** Un proceso tiene tres marcos inicialmente vacíos. Aplica LRU a la cadena `E D H B D E D A E B E D E B G`. Cuenta los tres fallos iniciales y justifica el total mostrando la asignación de páginas a marcos. La asignación de páginas y el total de fallos deben ser correctos para puntuar. Deja vacías las celdas de los marcos desocupados.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Marco / referencia",
				columns: [
					{
						label: "1 · E",
					},
					{
						label: "2 · D",
					},
					{
						label: "3 · H",
					},
					{
						label: "4 · B",
					},
					{
						label: "5 · D",
					},
					{
						label: "6 · E",
					},
					{
						label: "7 · D",
					},
					{
						label: "8 · A",
					},
					{
						label: "9 · E",
					},
					{
						label: "10 · B",
					},
					{
						label: "11 · E",
					},
					{
						label: "12 · D",
					},
					{
						label: "13 · E",
					},
					{
						label: "14 · B",
					},
					{
						label: "15 · G",
					},
				],
				rows: [
					{
						label: "Marco 1",
						answers: [
							"E",
							"E",
							"E",
							"B",
							"B",
							"B",
							"B",
							"A",
							"A",
							"A",
							"A",
							"D",
							"D",
							"D",
							"G",
						],
					},
					{
						label: "Marco 2",
						answers: [
							"",
							"D",
							"D",
							"D",
							"D",
							"D",
							"D",
							"D",
							"D",
							"B",
							"B",
							"B",
							"B",
							"B",
							"B",
						],
					},
					{
						label: "Marco 3",
						answers: [
							"",
							"",
							"H",
							"H",
							"H",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
						],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Cantidad",
					},
				],
				rows: [
					{
						label: "Fallos de página",
						answers: ["9"],
					},
				],
			},
		],
		correctAnswer: "Fallos en las referencias 1, 2, 3, 4, 6, 8, 10, 12, 15.",
	},
	{
		id: "2021-01_memoria_p2_v2",
		examId: "2021-01",
		topic: "memoria",
		type: "state-table",
		points: 0.2,
		question:
			"**Memoria 2.v2.** Un proceso tiene tres marcos inicialmente vacíos. Aplica LRU a la cadena `E D H B D E D A E B E D E B D`. Cuenta los tres fallos iniciales y justifica el total mostrando la asignación de páginas a marcos. La asignación de páginas y el total de fallos deben ser correctos para puntuar. Deja vacías las celdas de los marcos desocupados.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Marco / referencia",
				columns: [
					{
						label: "1 · E",
					},
					{
						label: "2 · D",
					},
					{
						label: "3 · H",
					},
					{
						label: "4 · B",
					},
					{
						label: "5 · D",
					},
					{
						label: "6 · E",
					},
					{
						label: "7 · D",
					},
					{
						label: "8 · A",
					},
					{
						label: "9 · E",
					},
					{
						label: "10 · B",
					},
					{
						label: "11 · E",
					},
					{
						label: "12 · D",
					},
					{
						label: "13 · E",
					},
					{
						label: "14 · B",
					},
					{
						label: "15 · D",
					},
				],
				rows: [
					{
						label: "Marco 1",
						answers: [
							"E",
							"E",
							"E",
							"B",
							"B",
							"B",
							"B",
							"A",
							"A",
							"A",
							"A",
							"D",
							"D",
							"D",
							"D",
						],
					},
					{
						label: "Marco 2",
						answers: [
							"",
							"D",
							"D",
							"D",
							"D",
							"D",
							"D",
							"D",
							"D",
							"B",
							"B",
							"B",
							"B",
							"B",
							"B",
						],
					},
					{
						label: "Marco 3",
						answers: [
							"",
							"",
							"H",
							"H",
							"H",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
							"E",
						],
					},
				],
			},
			{
				rowHeader: "Resultado",
				columns: [
					{
						label: "Cantidad",
					},
				],
				rows: [
					{
						label: "Fallos de página",
						answers: ["8"],
					},
				],
			},
		],
		correctAnswer: "Fallos en las referencias 1, 2, 3, 4, 6, 8, 10, 12.",
	},
	{
		id: "2021-01_memoria_p3_v1",
		examId: "2021-01",
		topic: "memoria",
		type: "fill",
		points: 0.3,
		question:
			"**Memoria 3.v1.** Una arquitectura tiene direcciones virtuales de 64 bits, direcciones físicas de 52 bits, páginas de 256 KiB y tablas de páginas de dos niveles con el mismo número de bits para cada nivel. Las entradas ocupan 8 bytes. Justifica ambos resultados.",
		correctAnswer: ["16", "15"],
		fillStatements: [
			{
				text: "A. Bits virtuales sin usar: {{blank}}",
			},
			{
				text: "B. Bits para seleccionar una entrada de la tabla raíz: {{blank}}",
			},
		],
		development:
			"Cada tabla ocupa una página y admite 2^18 / 2^3 = 2^15 entradas. Se usan 15 bits por nivel y 18 para el desplazamiento. Quedan 64 − 2 × 15 − 18 = 16 bits sin usar.",
	},
	{
		id: "2021-01_memoria_p3_v2",
		examId: "2021-01",
		topic: "memoria",
		type: "fill",
		points: 0.3,
		question:
			"**Memoria 3.v2.** Una arquitectura tiene direcciones virtuales de 64 bits, direcciones físicas de 52 bits, páginas de 128 KiB y tablas de páginas de dos niveles con el mismo número de bits para cada nivel. Las entradas ocupan 8 bytes. Justifica ambos resultados.",
		correctAnswer: ["19", "14"],
		fillStatements: [
			{
				text: "A. Bits virtuales sin usar: {{blank}}",
			},
			{
				text: "B. Bits para seleccionar una entrada de la tabla raíz: {{blank}}",
			},
		],
		development:
			"Cada tabla ocupa una página y admite 2^17 / 2^3 = 2^14 entradas. Se usan 14 bits por nivel y 17 para el desplazamiento. Quedan 64 − 2 × 14 − 17 = 19 bits sin usar.",
	},
	{
		id: "2021-01_procesos_p1",
		examId: "2021-01",
		topic: "procesos",
		type: "matching",
		points: 1,
		question:
			"Indica si cada afirmación es verdadera o falsa. Baremo original: +0,1 por acierto, −0,1 por error, 0 en blanco y mínimo de 0 en la pregunta.",
		correctAnswer: {
			"A. La credencial real y la credencial efectiva de un proceso son siempre iguales.":
				"F",
			"B. Las variables de entorno son iguales para todos los procesos del sistema.":
				"F",
			"C. Las variables de entorno son iguales para todos los procesos del mismo usuario.":
				"F",
			"D. Cada proceso tiene su propia copia de los datos del kernel.": "F",
			"E. La pila del kernel debe estar protegida de accesos concurrentes.":
				"F",
			"F. La transición de ejecución a espera se produce siempre desde ejecución en modo kernel.":
				"V",
			"G. El estado apropiado (preempted) es el mismo que listo para ejecución.":
				"V",
			"H. Cuando un programa comienza su ejecución, las variables de entorno están en la pila de usuario.":
				"V",
			"I. execvp() crea un proceso que ejecuta un programa que está en PATH.":
				"F",
			"J. Si se llama desde el padre de pi2, waitpid(pi2, NULL, 0) desasigna la estructura proc de pi2 al terminar.":
				"V",
		},
	},
	{
		id: "2021-01_procesos_p2_v1",
		examId: "2021-01",
		topic: "procesos",
		type: "text",
		points: 1 / 6,
		question:
			'**Procesos 2, variante 1.** El código pretende crear un proceso que ejecute el programa indicado por argv[0], con los argumentos de un array terminado en NULL. Indica si es correcto y explica qué ocurre.\n\n```c\nvoid Execute(char *argv[]) {\n  pid_t pid;\n  if ((pid = fork()) == 0) {\n    if (execvp(argv[0], argv) == -1)\n      perror("cannot execute");\n  } else\n    waitpid(pid, NULL, 0);\n}\n```',
		correctAnswer:
			"Es incorrecto. Si execvp falla, el hijo sigue ejecutándose tras perror y quedan dos procesos ejecutándose. Falta llamar a exit después de perror.",
	},
	{
		id: "2021-01_procesos_p2_v2",
		examId: "2021-01",
		topic: "procesos",
		type: "text",
		points: 1 / 6,
		question:
			'**Procesos 2, variante 2.** El código pretende crear un proceso que ejecute el programa indicado por argv[0], con los argumentos de un array terminado en NULL. Indica si es correcto y explica qué ocurre.\n\n```c\nvoid Execute(char *argv[]) {\n  pid_t pid;\n  if ((pid = fork()) == 0) {\n    if (execvp(argv[0], argv) == -1)\n      perror("cannot execute");\n    exit(0);\n  } else\n    waitpid(pid, NULL, WNOHANG);\n}\n```',
		correctAnswer:
			"Es correcto según el modelo. La ejecución es en segundo plano porque WNOHANG hace que waitpid no bloquee al padre mientras el hijo sigue ejecutándose.",
	},
	{
		id: "2021-01_procesos_p2_v3",
		examId: "2021-01",
		topic: "procesos",
		type: "text",
		points: 1 / 6,
		question:
			'**Procesos 2, variante 3.** El código pretende crear un proceso que ejecute el programa indicado por argv[0], con los argumentos de un array terminado en NULL. Indica si es correcto y explica qué ocurre.\n\n```c\nvoid Execute(char *argv[]) {\n  pid_t pid;\n  if (execvp(argv[0], argv) == -1) {\n    perror("cannot execute");\n    exit(0);\n  } else\n    waitpid(pid, NULL, 0);\n}\n```',
		correctAnswer:
			"Es incorrecto. execvp sustituye el programa del proceso actual. Falta llamar a fork para crear un proceso.",
	},
	{
		id: "2021-01_procesos_p3",
		examId: "2021-01",
		topic: "procesos",
		type: "table-fill",
		points: 0.5,
		question:
			"Los procesos A y B llegan en los instantes 0 y 1. Sus ráfagas CPU–E/S–CPU duran 4–5–3 y 2–4–1, respectivamente. Completa los tiempos de retorno y el porcentaje de uso de la CPU para cada caso.",
		correctAnswer: ["12", "14", "12", "12", "7", "18", "76.9", "71.4", "52.6"],
		tableFill: {
			headers: ["Medida", "FCFS", "SRTF", "Sin multiprogramación"],
			rows: [
				["Tiempo de retorno de A", "{{blank}}", "{{blank}}", "{{blank}}"],
				["Tiempo de retorno de B", "{{blank}}", "{{blank}}", "{{blank}}"],
				["Uso de CPU (%)", "{{blank}}", "{{blank}}", "{{blank}}"],
			],
		},
	},
	{
		id: "2021-01_es_a_p1",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "matching",
		points: 1 / 6,
		question:
			"**E/S, opción A.** Indica si cada afirmación es verdadera o falsa. Baremo original: +0,1 por acierto, −0,1 por error, 0 en blanco y mínimo de 0 en la pregunta. Usa esta salida de ls para el apartado D.\n\n```text\nuser@beowulf:~$ ls -l /dev/sd*\nbrw-rw---- 1 root disk 8,  0 nov 25 12:20 /dev/sda\nbrw-rw---- 1 root disk 8,  1 nov 25 12:20 /dev/sda1\nbrw-rw---- 1 root disk 8,  2 dic 31 01:25 /dev/sda2\nbrw-rw---- 1 root disk 8, 16 nov 25 12:20 /dev/sdb\nbrw-rw---- 1 root disk 8, 17 nov 25 12:20 /dev/sdb1\n```\n",
		correctAnswer: {
			"A. El registro de control de un controlador permite saber si el dispositivo está listo para recibir o transmitir un nuevo dato.":
				"F",
			"B. Al cargar en un editor un fichero de 2500 bytes de un disco cuyo sistema de ficheros usa bloques de 1 KiB, el software independiente del dispositivo calcula cuántos sectores deben leerse.":
				"F",
			"C. Un disco con 4 caras y 16000 pistas por cara tiene 64000 cilindros.":
				"F",
			"D. El major-number de /dev/sdb es 8.": "V",
			"E. DMA en modo ráfaga tiene mayor prioridad de acceso al bus que DMA en modo robo de ciclos.":
				"V",
		},
	},
	{
		id: "2021-01_es_a_p2",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 6,
		question:
			"**E/S, opción A.** La cola de peticiones del disco contenía [25, 100, 360, 77, 125, 222]. Ya se atendieron los cilindros 100 y 77, en ese orden. Indica el siguiente cilindro atendido por cada algoritmo.",
		correctAnswer: ["125", "25", "25"],
		fillStatements: [
			{
				text: "SSTF: {{blank}}",
			},
			{
				text: "C-SCAN: {{blank}}",
			},
			{
				text: "SCAN: {{blank}}",
			},
		],
		development:
			"125 es el cilindro pendiente más cercano a 77. C-SCAN y SCAN siguen bajando y atienden 25.",
	},
	{
		id: "2021-01_es_a_p3",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción A.** Un disco contiene 16384 sectores. Tiene 2 plato(s) y dos caras por plato. Cada sector ocupa 512 bytes y cada pista tiene 16 sectores. ¿Cuántos cilindros tiene? ¿Cuántos bloques verá el SO al formatear el disco con bloques de 2048 bytes?",
		correctAnswer: ["256", "4096"],
		fillStatements: [
			{
				text: "Cilindros: {{blank}}",
			},
			{
				text: "Bloques: {{blank}}",
			},
		],
		development:
			"Cilindros: 16384 / (16 × 4) = 256. Bloques: 16384 × 512 / 2048 = 4096.",
	},
	{
		id: "2021-01_es_a_p4",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción A.** El fichero fichero.txt contiene `012345678901234567890\\n`. Indica el contenido de BUF[0] a BUF[4] después de la línea 08.\n\n```c\n/* 01 */ int main() {\n/* 02 */   char BUF[5] = {'-', '-', '-', '-', '\\0'};\n/* 03 */   int fd = open(\"fichero.txt\", O_RDONLY);\n/* 04 */   int fd2 = dup(fd);\n/* 05 */   lseek(fd2, 2, SEEK_SET);\n/* 06 */   pread(fd, BUF, 1, 0);\n/* 07 */   lseek(fd, 2, SEEK_CUR);\n/* 08 */   pread(fd, BUF+1, 3, 1);\n/* 09 */   printf(\"%s\\n\", BUF);\n/* 10 */   read(fd, BUF, 3);\n/* 11 */   read(fd, BUF+2, 2);\n/* 12 */   printf(\"%s\", BUF); close(fd);\n/* 13 */ }\n```",
		correctAnswer: ["0", "1", "2", "3", "\\0"],
		fillStatements: [
			{
				text: "BUF[0]: {{blank}}",
			},
			{
				text: "BUF[1]: {{blank}}",
			},
			{
				text: "BUF[2]: {{blank}}",
			},
			{
				text: "BUF[3]: {{blank}}",
			},
			{
				text: "BUF[4]: {{blank}}",
			},
		],
		development:
			"Cada pread lee desde el desplazamiento explícito de su cuarto argumento y conserva la posición compartida por fd y fd2.",
	},
	{
		id: "2021-01_es_b_p1",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "matching",
		points: 1 / 6,
		question:
			"**E/S, opción B.** Indica si cada afirmación es verdadera o falsa. Baremo original: +0,1 por acierto, −0,1 por error, 0 en blanco y mínimo de 0 en la pregunta. Usa esta salida de ls para el apartado D.\n\n```text\nuser@beowulf:~$ ls -l /dev/sd*\nbrw-rw---- 1 root disk 8,  0 nov 25 12:20 /dev/sda\nbrw-rw---- 1 root disk 8,  1 nov 25 12:20 /dev/sda1\nbrw-rw---- 1 root disk 8,  2 dic 31 01:25 /dev/sda2\nbrw-rw---- 1 root disk 8, 16 nov 25 12:20 /dev/sdb\nbrw-rw---- 1 root disk 8, 17 nov 25 12:20 /dev/sdb1\n```\n",
		correctAnswer: {
			"A. El registro de datos de un controlador permite saber si el dispositivo está listo para recibir o transmitir un nuevo dato.":
				"F",
			"B. El software independiente del dispositivo comprueba si un proceso tiene permiso para abrir un fichero.":
				"V",
			"C. Un disco con 4 caras y 16000 cilindros tiene 64000 pistas.": "V",
			"D. El major-number de /dev/sda es 0.": "F",
			"E. DMA en modo bus transparente tiene mayor prioridad de acceso al bus que DMA en modo robo de ciclos.":
				"F",
		},
	},
	{
		id: "2021-01_es_b_p2",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción B.** La cola de peticiones del disco contenía [35, 100, 360, 77, 125, 222]. Ya se atendieron los cilindros 77 y 35, en ese orden. Indica el siguiente cilindro atendido por cada algoritmo.",
		correctAnswer: ["100", "360", "100"],
		fillStatements: [
			{
				text: "SSTF: {{blank}}",
			},
			{
				text: "C-SCAN: {{blank}}",
			},
			{
				text: "SCAN: {{blank}}",
			},
		],
		development:
			"Desde 35, el cilindro pendiente más próximo es 100. C-SCAN vuelve por el extremo superior y atiende 360. SCAN invierte el sentido y atiende 100.",
	},
	{
		id: "2021-01_es_b_p2_bis",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción B.** La cola de peticiones del disco contenía [35, 360, 77, 125, 222]. Ya se atendieron los cilindros 77 y 35, en ese orden. Indica el siguiente cilindro atendido por cada algoritmo.",
		correctAnswer: ["125", "360", "125"],
		fillStatements: [
			{
				text: "SSTF: {{blank}}",
			},
			{
				text: "C-SCAN: {{blank}}",
			},
			{
				text: "SCAN: {{blank}}",
			},
		],
		development:
			"Variante 2-bis del modelo, sin la petición 100. Desde 35, SSTF atiende 125. C-SCAN llega al extremo inferior, salta al superior y atiende 360 al bajar. SCAN invierte el sentido desde el extremo inferior y atiende 125.",
	},
	{
		id: "2021-01_es_b_p3",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción B.** Un disco contiene 32768 sectores. Tiene 2 plato(s) y dos caras por plato. Cada sector ocupa 512 bytes y cada pista tiene 8 sectores. ¿Cuántos cilindros tiene? ¿Cuántos bloques verá el SO al formatear el disco con bloques de 8192 bytes?",
		correctAnswer: ["1024", "2048"],
		fillStatements: [
			{
				text: "Cilindros: {{blank}}",
			},
			{
				text: "Bloques: {{blank}}",
			},
		],
		development:
			"Cilindros: 32768 / (8 × 4) = 1024. Bloques: 32768 × 512 / 8192 = 2048.",
	},
	{
		id: "2021-01_es_b_p4",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción B.** El fichero fichero.txt contiene `012345678901234567890\\n`. Indica el contenido de BUF[0] a BUF[4] después de la línea 08.\n\n```c\n/* 01 */ int main() {\n/* 02 */   char BUF[5] = {'-', '-', '-', '-', '\\0'};\n/* 03 */   int fd = open(\"fichero.txt\", O_RDONLY);\n/* 04 */   int fd2 = dup(fd);\n/* 05 */   lseek(fd2, 3, SEEK_SET);\n/* 06 */   pread(fd, BUF+2, 1, 0);\n/* 07 */   lseek(fd, 1, SEEK_CUR);\n/* 08 */   pread(fd, BUF, 2, 4);\n/* 09 */   printf(\"%s\\n\", BUF);\n/* 10 */   read(fd, BUF, 1);\n/* 11 */   read(fd, BUF+3, 2);\n/* 12 */   printf(\"%s\", BUF); close(fd);\n/* 13 */ }\n```",
		correctAnswer: ["4", "5", "0", "-", "\\0"],
		fillStatements: [
			{
				text: "BUF[0]: {{blank}}",
			},
			{
				text: "BUF[1]: {{blank}}",
			},
			{
				text: "BUF[2]: {{blank}}",
			},
			{
				text: "BUF[3]: {{blank}}",
			},
			{
				text: "BUF[4]: {{blank}}",
			},
		],
		development:
			"Cada pread lee desde el desplazamiento explícito de su cuarto argumento y conserva la posición compartida por fd y fd2.",
	},
	{
		id: "2021-01_es_c_p1",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "matching",
		points: 1 / 6,
		question:
			"**E/S, opción C.** Indica si cada afirmación es verdadera o falsa. Baremo original: +0,1 por acierto, −0,1 por error, 0 en blanco y mínimo de 0 en la pregunta. Usa esta salida de ls para el apartado D.\n\n```text\nuser@beowulf:~$ ls -l /dev/sd*\nbrw-rw---- 1 root disk 8,  0 nov 25 12:20 /dev/sda\nbrw-rw---- 1 root disk 8,  1 nov 25 12:20 /dev/sda1\nbrw-rw---- 1 root disk 8,  2 dic 31 01:25 /dev/sda2\nbrw-rw---- 1 root disk 8, 16 nov 25 12:20 /dev/sdb\nbrw-rw---- 1 root disk 8, 17 nov 25 12:20 /dev/sdb1\n```\n",
		correctAnswer: {
			"A. Durante una operación de salida, el registro de datos del controlador permite saber si el dato ya se ha transferido al dispositivo.":
				"F",
			"B. El driver comprueba si un proceso tiene permiso para abrir un fichero.":
				"F",
			"C. Un disco con 2 caras y 16000 pistas por cara tiene 16000 cilindros.":
				"V",
			"D. El minor-number de /dev/sda es 0.": "V",
			"E. DMA en modo ráfaga tiene menor prioridad de acceso al bus que DMA en modo robo de ciclos.":
				"F",
		},
	},
	{
		id: "2021-01_es_c_p2",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 6,
		question:
			"**E/S, opción C.** La cola de peticiones del disco contenía [100, 360, 77, 155, 222]. Ya se atendieron los cilindros 100 y 77, en ese orden. Indica el siguiente cilindro atendido por cada algoritmo.",
		correctAnswer: ["155", "360", "155"],
		fillStatements: [
			{
				text: "SSTF: {{blank}}",
			},
			{
				text: "C-SCAN: {{blank}}",
			},
			{
				text: "SCAN: {{blank}}",
			},
		],
		development:
			"Desde 77, el cilindro pendiente más próximo es 155. C-SCAN vuelve por el extremo superior y atiende 360. SCAN invierte el sentido y atiende 155.",
	},
	{
		id: "2021-01_es_c_p3",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción C.** Un disco contiene 16384 sectores. Tiene 1 plato(s) y dos caras por plato. Cada sector ocupa 128 bytes y cada pista tiene 16 sectores. ¿Cuántos cilindros tiene? ¿Cuántos bloques verá el SO al formatear el disco con bloques de 2048 bytes?",
		correctAnswer: ["512", "1024"],
		fillStatements: [
			{
				text: "Cilindros: {{blank}}",
			},
			{
				text: "Bloques: {{blank}}",
			},
		],
		development:
			"Cilindros: 16384 / (16 × 2) = 512. Bloques: 16384 × 128 / 2048 = 1024.",
	},
	{
		id: "2021-01_es_c_p4",
		examId: "2021-01",
		topic: "entrada-salida",
		type: "fill",
		points: 1 / 12,
		question:
			"**E/S, opción C.** El fichero fichero.txt contiene `012345678901234567890\\n`. Indica el contenido de BUF[0] a BUF[4] después de la línea 08.\n\n```c\n/* 01 */ int main() {\n/* 02 */   char BUF[5] = {'-', '-', '-', '-', '\\0'};\n/* 03 */   int fd = open(\"fichero.txt\", O_RDONLY);\n/* 04 */   int fd2 = dup(fd);\n/* 05 */   lseek(fd2, 3, SEEK_SET);\n/* 06 */   pread(fd, BUF+3, 1, 0);\n/* 07 */   lseek(fd, 1, SEEK_CUR);\n/* 08 */   pread(fd, BUF, 2, 1);\n/* 09 */   printf(\"%s\\n\", BUF);\n/* 10 */   read(fd, BUF, 1);\n/* 11 */   read(fd, BUF+1, 2);\n/* 12 */   printf(\"%s\", BUF); close(fd);\n/* 13 */ }\n```",
		correctAnswer: ["1", "2", "-", "0", "\\0"],
		fillStatements: [
			{
				text: "BUF[0]: {{blank}}",
			},
			{
				text: "BUF[1]: {{blank}}",
			},
			{
				text: "BUF[2]: {{blank}}",
			},
			{
				text: "BUF[3]: {{blank}}",
			},
			{
				text: "BUF[4]: {{blank}}",
			},
		],
		development:
			"Cada pread lee desde el desplazamiento explícito de su cuarto argumento y conserva la posición compartida por fd y fd2.",
	},
	{
		id: "2020-01_ficheros_p1",
		examId: "2020-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.7,
		question:
			"Un sistema de archivos tipo UNIX System V tiene bloques de 2 Kbytes, inodos con 10 direcciones directas, una indirecta simple, una indirecta doble y una indirecta triple. Utiliza direcciones de bloque de 8 bytes. Calcula cuántos bloques del área de datos requiere un fichero de 130 Mbytes + 1 byte, diferenciando bloques de datos y de índices.\n\nSegún el baremo del PDF, cada apartado puntúa proporcionalmente. Una respuesta en blanco resta la mitad de la puntuación del apartado y una incorrecta resta la puntuación completa.",
		fillStatements: [
			{
				text: "Número de bloques de datos: {{blank}}",
			},
			{
				text: "Número de bloques de índices: {{blank}}",
			},
			{
				text: "Fragmentación interna del fichero: {{blank}}",
			},
		],
		development:
			"El archivo ocupa 65 Ki bloques más uno. Cada bloque de índices admite 256 punteros. Con las 10 direcciones directas y las indirectas simple y doble se pueden direccionar 65 802 bloques de datos. Para los 759 restantes se usa la indirecta triple con un bloque de primer nivel, uno de segundo nivel y tres de tercer nivel. En total hay 1 + (1 + 256) + (1 + 1 + 3) = 263 bloques de índices. El último bloque contiene un byte, así que sobran 2047 bytes.",
		correctAnswer: ["66561", "263", "2047 bytes"],
	},
	{
		id: "2020-01_ficheros_p2",
		examId: "2020-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.4,
		question:
			"En ese sistema UNIX con bloques de 2 Kbytes, el boot ocupa los 3 primeros bloques. El superbloque comienza en el bloque lógico 3 de la partición, numerado desde 0. El fichero «datos» tiene asociado el inodo 643, ubicado en el bloque lógico 33. Cada inodo ocupa 64 bytes. Calcula el tamaño del superbloque en Kbytes y el bloque lógico del inodo 3201.\n\nSegún el baremo del PDF, cada apartado puntúa proporcionalmente. Una respuesta en blanco resta la mitad de la puntuación del apartado y una incorrecta resta la puntuación completa.",
		fillStatements: [
			{
				text: "Tamaño del superbloque: {{blank}}",
			},
			{
				text: "Bloque lógico del inodo 3201: {{blank}}",
			},
		],
		correctAnswer: ["20 Kbytes", "113"],
	},
	{
		id: "2020-01_ficheros_p3",
		examId: "2020-01",
		topic: "sistema-ficheros",
		type: "fill",
		points: 0.5,
		question:
			'En el sistema de archivos de P1 tenemos el archivo `/home/juan/so/p1/p1.c`, de 3 Mbytes e inodo 6549. El usuario efectivo del proceso es el propietario del fichero y tiene permisos de acceso y lectura en los directorios home, juan, so y p1. Las cachés de datos e inodos están inicialmente vacías. La entrada p1 está en el octavo bloque de su directorio padre (so). Las demás entradas están en el primer bloque de su directorio padre.\n\n```c\nstruct stat buf; char c;\nchmod("/home/juan/so/p1/p1.c", 0420);\nif (lstat("/home/juan/so/p1/p1.c", &buf) != -1) {\n  printf("%s", convertir_permisos(buf.st_mode)); /* Formato rwxrwxrwx */\n  int fd1 = open("/home/juan/so/p1/p1.c", O_RDONLY); /* Primera apertura */\n  link("p1.c", "practica1.c"); /* Enlace duro */\n  symlink("practica1.c", "slink_practica1.c"); /* Enlace simbólico */\n  int fd2 = open("/home/juan/so/p1/practica1.c", O_RDONLY); /* Segunda apertura */\n  lseek(fd2, 2097152, SEEK_SET); /* 2²¹ bytes desde el origen */\n  c = fgetc(fd2);\n  close(fd2); close(fd1);\n  unlink("p1.c");\n}\n```\n\nSegún el baremo del PDF, cada apartado puntúa proporcionalmente. Una respuesta en blanco resta la mitad de la puntuación del apartado y una incorrecta resta la puntuación completa.',
		fillStatements: [
			{
				text: "A. ¿Cuántos accesos a disco se necesitan en el área de datos en la primera apertura de p1.c?: {{blank}}",
			},
			{
				text: "B. ¿Qué valor se asigna a fd2?: {{blank}}",
			},
			{
				text: "C. ¿Cuántos bloques lee el S.O. para obtener c en fgetc(fd2)?: {{blank}}",
			},
			{
				text: "D. ¿Cuál es el tamaño de slink_practica1.c? Indica la unidad: {{blank}}",
			},
			{
				text: "I. ¿Qué permisos se imprimen en formato rwxrwxrwx?: {{blank}}",
			},
		],
		development:
			"El modelo da 12 accesos para la búsqueda con caché fría (1 + 1 + 1 + 8 + 1). El desplazamiento 2²¹ cae en la zona de indirección doble, con dos bloques de índices y uno de datos. El enlace simbólico almacena la ruta relativa «practica1.c», de 11 bytes. El enunciado no especifica el directorio de trabajo ni el permiso de escritura necesarios para crear los enlaces. Además, fgetc recibe un FILE *, aunque el ejemplo usa un descriptor entero.",
		correctAnswer: ["12", "4", "3", "11 bytes", "r-- -w- ---"],
	},
	{
		id: "2020-01_ficheros_p3_vf",
		examId: "2020-01",
		topic: "sistema-ficheros",
		type: "matching",
		points: 0.4,
		question:
			'En el sistema de archivos de P1 tenemos el archivo `/home/juan/so/p1/p1.c`, de 3 Mbytes e inodo 6549. El usuario efectivo del proceso es el propietario del fichero y tiene permisos de acceso y lectura en los directorios home, juan, so y p1. Las cachés de datos e inodos están inicialmente vacías. La entrada p1 está en el octavo bloque de su directorio padre (so). Las demás entradas están en el primer bloque de su directorio padre.\n\n```c\nstruct stat buf; char c;\nchmod("/home/juan/so/p1/p1.c", 0420);\nif (lstat("/home/juan/so/p1/p1.c", &buf) != -1) {\n  printf("%s", convertir_permisos(buf.st_mode)); /* Formato rwxrwxrwx */\n  int fd1 = open("/home/juan/so/p1/p1.c", O_RDONLY); /* Primera apertura */\n  link("p1.c", "practica1.c"); /* Enlace duro */\n  symlink("practica1.c", "slink_practica1.c"); /* Enlace simbólico */\n  int fd2 = open("/home/juan/so/p1/practica1.c", O_RDONLY); /* Segunda apertura */\n  lseek(fd2, 2097152, SEEK_SET); /* 2²¹ bytes desde el origen */\n  c = fgetc(fd2);\n  close(fd2); close(fd1);\n  unlink("p1.c");\n}\n```\n\nSegún el baremo del PDF, cada apartado puntúa proporcionalmente. Una respuesta en blanco resta la mitad de la puntuación del apartado y una incorrecta resta la puntuación completa.\n\nIndica si cada afirmación es verdadera o falsa.',
		correctAnswer: {
			"E. fgetc es una llamada al sistema operativo.": "F",
			"F. link es una llamada al sistema operativo.": "V",
			"G. unlink elimina la entrada de directorio «p1.c» en su directorio padre, pero no libera el inodo 6549.":
				"V",
			"H. El enlazador encuentra el código de printf en la librería estándar de C (estática o dinámica).":
				"V",
		},
	},
	{
		id: "2020-01_memoria_1",
		examId: "2020-01",
		topic: "memoria",
		type: "matching",
		points: 1,
		question:
			"Responde Verdadero/Falso (o deja en blanco) sin justificación. Cada respuesta vale 0,05 puntos y cada error anula un acierto. La puntuación mínima de la pregunta es cero.",
		correctAnswer: {
			"1. En la pila del proceso están las variables locales y parámetros de funciones":
				"V",
			"2. Las variables locales del main no están en la pila del proceso": "F",
			"3. Las variables automáticas definidas en funciones están en la pila del proceso":
				"V",
			"4. Las variables automáticas definidas en main() no están en la pila del proceso":
				"F",
			"5. El código y los datos de la librería malloc usada en un programa C están en el espacio de direcciones del kernel":
				"F",
			"6. Las variables estáticas definidas en funciones están en la pila del proceso":
				"F",
			"7. Las variables estáticas definidas en main() no están en la pila del proceso":
				"V",
			"8. Para un proceso con varios hilos de ejecución, cada hilo tiene su propio espacio de direcciones (código, datos, stack)":
				"F",
			"9. Para un sistema con una tabla de páginas en un nivel (y no caché, no TLB), traer y ejecutar una instrucción que añade un valor constante a un registro, implica exactamente dos accesos a memoria":
				"V",
			"10. Para un sistema con una tabla de páginas de dos niveles (y no caché, no TLB), traer y ejecutar una instrucción que añade un valor constante a un registro, implica exactamente dos accesos a memoria":
				"F",
			"11. Para un sistema con tablas de páginas en dos niveles donde la página raíz no está fija en memoria y procesador con caché y TLB, traer y ejecutar una instrucción que añade un valor constante a un registro, puede implicar ningún acceso a memoria":
				"V",
			"12. Dado un número de bits para las direcciones virtuales, y una tabla de páginas de un nivel, el tamaño de la tabla de páginas se reduce con páginas más grandes":
				"V",
			"13. Si las direcciones físicas son de 32 bits y las páginas de 4Kbytes, el número de página física viene dado por 18 bits":
				"F",
			"14. Una tabla de páginas multinivel típicamente reduce la cantidad de memoria necesaria para almacenar tablas de páginas comparada con una tabla de páginas de un nivel":
				"V",
			"15. Si el bit de validez está a cero en una Entrada de Tabla de Página necesaria para un acceso a memoria, la página deseada deberá ser traída a memoria desde el dispositivo de almacenamiento":
				"F",
			"16. Con Tablas de Páginas Invertida, las páginas virtuales pueden ser más grandes que las páginas físicas":
				"F",
			"17. Las TLBs son más beneficiosas con tablas de páginas multinivel que con tablas de páginas de un nivel":
				"V",
			"18. Cuando el dirty bit está a cero en una Entrada de Tabla de Página necesaria para un acceso a memoria, existe una copia exacta de la página deseada en el dispositivo de almacenamiento":
				"V",
			"19. El algoritmo de reemplazo LRU con N+1 páginas de memoria siempre se comporta mejor que LRU con N páginas de memoria":
				"F",
			"20. El algoritmo de reemplazo FIFO con N+1 páginas de memoria siempre se comporta mejor que FIFO con N páginas de memoria":
				"F",
		},
	},
	{
		id: "2020-01_memoria_2a",
		examId: "2020-01",
		topic: "memoria",
		type: "fill",
		points: 0.5,
		question:
			"Considera un sistema con 8 Gbytes de memoria física, páginas de 8 Kbytes, entradas de tabla de páginas de 4 bytes y direcciones virtuales de 46 bits. Cada tabla ocupa una página. ¿Cuántos niveles de tablas de páginas son necesarios? Indica los cálculos.",
		fillStatements: [
			{
				text: "Número de niveles: {{blank}}",
			},
		],
		development:
			"Una página tiene 2¹³ bytes. Caben 2¹³ / 2² = 2¹¹ entradas por tabla. Con uno, dos y tres niveles se pueden direccionar respectivamente 2²⁴, 2³⁵ y 2⁴⁶ bytes. Se necesitan tres niveles.",
		correctAnswer: ["3"],
	},
	{
		id: "2020-01_memoria_2b",
		examId: "2020-01",
		topic: "memoria",
		type: "fill",
		points: 0.25,
		question:
			"Considera un sistema con 8 Gbytes de memoria física, páginas de 8 Kbytes, entradas de tabla de páginas de 4 bytes y direcciones virtuales de 46 bits. Cada tabla ocupa una página. ¿De cuántos bits de control y bits sin usar se dispone en una entrada de cada nivel? Indica la suma de ambos tipos y los cálculos.",
		fillStatements: [
			{
				text: "Bits de control y sin usar por entrada en cada nivel: {{blank}}",
			},
		],
		development:
			"Hay 2³³ / 2¹³ = 2²⁰ marcos físicos. Cada entrada de 32 bits dedica 20 bits a identificar el marco físico, por lo que quedan 12 bits en todos los niveles.",
		correctAnswer: ["12"],
	},
	{
		id: "2020-01_memoria_2c",
		examId: "2020-01",
		topic: "memoria",
		type: "fill",
		points: 0.25,
		question:
			"Considera un sistema con 8 Gbytes de memoria física, páginas de 8 Kbytes, entradas de tabla de páginas de 4 bytes y direcciones virtuales de 46 bits. Cada tabla ocupa una página. Supón que el procesador dispone de caché de datos e instrucciones y de TLB. ¿Cuántos accesos a memoria como mínimo y como máximo requiere leer un byte? Explica la respuesta.",
		fillStatements: [
			{
				text: "Mínimo: {{blank}}",
			},
			{
				text: "Máximo: {{blank}}",
			},
		],
		development:
			"Con un acierto en la TLB y en la caché, se necesitan cero accesos a memoria principal. En el caso máximo del modelo se necesitan tres accesos para recorrer la tabla de páginas y otro para leer el byte, suponiendo que las páginas necesarias están en memoria.",
		correctAnswer: ["0", "4"],
	},
	{
		id: "2020-01_procesos_1",
		examId: "2020-01",
		topic: "procesos",
		type: "fill",
		points: 1,
		question:
			'Sea el siguiente código en C, con todos los includes necesarios y que compila correctamente. Produce un ejecutable llamado `a.out`. La función `sleep(n)` deja al proceso en espera durante n segundos.\n\n```c\n#define VECES 32\nmain(int argc, char *argv[])\n{\n  int i;\n  pid_t pid;\n  for (i = 0; i < VECES; i++) {\n    pid = fork();\n    if (pid == -1)\n      break;\n    printf("/%ld/", (long) pid);\n  }\n  sleep(60);\n}\n```\n\n¿Qué salida produce el programa? Justifica la opción elegida.\n\n- a) imprime ’/0/’ 32 veces\n- b) imprime ’/un número positivo/’ 32 veces (no necesariamente el mismo número las 32 veces)\n- c) imprime ’/0/’ y ’/un número positivo/’ 32 veces en total\n- d) imprime ’/0/’ y ’/un número positivo/’ 32 veces cada uno\n- e) imprime ’/0/’ 2³² veces\n- f) imprime ’//un número positivo/’ 2³² veces\n- g) imprime ’/0/’ y ’/un número positivo/’ 2³² veces en total\n- h) imprime ’/0/’ y ’/un número positivo/’ 2³² cada uno\n- i) imprime ’/0/’ 32! veces\n- j) imprime ’/un número positivo/’ 32! veces\n- k) imprime ’/0/’ y ’/un número positivo/’ 32! veces en total\n- l) imprime ’/0/’ y ’/un número positivo/’ 32! veces cada uno\n- m) imprime ’/0/’ tantas veces como pueda durante 60 segundos\n- n) imprime ’/un número positivo/’ tantas veces como pueda durante 60 segundos\n- o) imprime ’/0/’ y ’/un número positivo/’ tantas veces como pueda durante 60 segundos\n- p) imprime ’/0/’ infinitas veces\n- q) imprime ’/un número positivo/’ infinitas veces\n- r) imprime ’/0/’ y ’/un número positivo/’ infinitas veces\n- s) no imprime nada\n- t) imprime ’/0/’ un número finito de veces, menor que 2³²\n- u) imprime ’/un número positivo/’ un número finito de veces, menor que 2³²\n- v) imprime ’/0/’ y ’/un número positivo/’ un número finito de veces, menor que 2³²\n- w) ninguna de las anteriores',
		fillStatements: [
			{
				text: "Opción sin fallos de fork(): {{blank}}",
			},
			{
				text: "Opción si se agotan los recursos para crear procesos: {{blank}}",
			},
		],
		development:
			"El modelo admite w) cuando todos los fork() tienen éxito. A la iteración i llegan 2ⁱ procesos y, tras crear cada uno un hijo, hay 2ⁱ llamadas a printf con /0/ y otras tantas con el PID positivo del hijo. La suma de i = 0 a 31 es 2³² − 1 por cada tipo de llamada. El modelo también admite v) con la justificación de que, al agotarse la capacidad de crear procesos, fork() devuelve −1 y el proceso sale del bucle. Este razonamiento cuenta llamadas a printf y supone que cada una se refleja una sola vez en la salida. Un búfer de stdout pendiente puede heredarse en fork().",
		correctAnswer: ["w", "v"],
	},
	{
		id: "2020-01_procesos_2",
		examId: "2020-01",
		topic: "procesos",
		type: "state-table",
		points: 1,
		question:
			"Un sistema monoprocesador tiene tres colas con prioridad apropiativa: SY (sistema), IT (usuario interactivo) y NI (usuario no interactivo), de mayor a menor prioridad. Un proceso solo se ejecuta si no hay procesos listos en colas de mayor prioridad. SY usa Round Robin con quantum 3, IT usa Round Robin con quantum 1 y NI usa SJF. La secuencia x-(y)-z representa una ráfaga de CPU de duración x, una ráfaga de E/S de duración y y otra ráfaga de CPU de duración z.\n\n| Proceso | Ráfagas | Tiempo de llegada | Tipo |\n| --- | --- | --- | --- |\n| A | 4-(7)-2 | 0 | Sistema |\n| B | 2-(7)-4 | 1 | Sistema |\n| C | 2-(3)-2-(3)-1 | 0 | Interactivo |\n| D | 1-(3)-1-(3)-1 | 2 | Interactivo |\n| E | 4 | 0 | No interactivo |\n| F | 3 | 2 | No interactivo |\n\nRellena la planificación. Si coinciden varios procesos en una celda, escribe sus letras juntas en el orden de la cola.",
		correctAnswer: [],
		stateTables: [
			{
				rowHeader: "Estado",
				columns: [
					{
						label: "0",
					},
					{
						label: "1",
					},
					{
						label: "2",
					},
					{
						label: "3",
					},
					{
						label: "4",
					},
					{
						label: "5",
					},
					{
						label: "6",
					},
					{
						label: "7",
					},
					{
						label: "8",
					},
					{
						label: "9",
					},
					{
						label: "10",
					},
					{
						label: "11",
					},
					{
						label: "12",
					},
					{
						label: "13",
					},
					{
						label: "14",
					},
					{
						label: "15",
					},
					{
						label: "16",
					},
					{
						label: "17",
					},
					{
						label: "18",
					},
					{
						label: "19",
					},
					{
						label: "20",
					},
					{
						label: "21",
					},
					{
						label: "22",
					},
					{
						label: "23",
					},
					{
						label: "24",
					},
					{
						label: "25",
					},
					{
						label: "26",
					},
				],
				rows: [
					{
						label: "CPU",
						answers: [
							"A",
							"A",
							"A",
							"B",
							"B",
							"A",
							"C",
							"D",
							"C",
							"F",
							"F",
							"D",
							"B",
							"B",
							"B",
							"A",
							"A",
							"B",
							"C",
							"D",
							"C",
							"F",
							"E",
							"E",
							"C",
							"E",
							"E",
						],
					},
					{
						label: "SY",
						answers: [
							"",
							"B",
							"B",
							"A",
							"A",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"A",
							"A",
							"B",
							"B",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
						],
					},
					{
						label: "IT",
						answers: [
							"C",
							"C",
							"CD",
							"CD",
							"CD",
							"CD",
							"D",
							"C",
							"",
							"",
							"",
							"",
							"C",
							"C",
							"C",
							"CD",
							"CD",
							"CD",
							"D",
							"C",
							"",
							"",
							"",
							"",
							"",
							"",
							"",
						],
					},
					{
						label: "NI",
						answers: [
							"E",
							"E",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"E",
							"E",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"EF",
							"E",
							"",
							"",
							"E",
							"",
							"",
						],
					},
					{
						label: "E/S",
						answers: [
							"",
							"",
							"",
							"",
							"",
							"B",
							"BA",
							"BA",
							"BAD",
							"BADC",
							"BADC",
							"BAC",
							"AD",
							"D",
							"D",
							"",
							"",
							"",
							"",
							"",
							"",
							"C",
							"C",
							"C",
							"",
							"",
							"",
						],
					},
				],
			},
		],
	},
	{
		id: "2020-01_es_1",
		examId: "2020-01",
		topic: "entrada-salida",
		type: "state-table",
		points: 0.5,
		question:
			"Un disco tiene 2000 cilindros numerados de 0 a 1999. La cabeza está en el cilindro 605, atendiendo una petición en ese cilindro justo después de haber atendido otra en el 602. La cola contiene ⟨400, 300, 1550, 900, 201, 495⟩. Indica en qué orden se atienden según cada algoritmo. Supón que no llegan más peticiones.",
		stateTableScoring: "all-or-nothing",
		stateTables: [
			{
				rowHeader: "Algoritmo",
				columns: [
					{
						label: "1",
					},
					{
						label: "2",
					},
					{
						label: "3",
					},
					{
						label: "4",
					},
					{
						label: "5",
					},
					{
						label: "6",
					},
				],
				rows: [
					{
						label: "SSTF",
						answers: ["495", "400", "300", "201", "900", "1550"],
					},
					{
						label: "SCAN",
						answers: ["900", "1550", "495", "400", "300", "201"],
					},
					{
						label: "C-LOOK",
						answers: ["900", "1550", "201", "300", "400", "495"],
					},
				],
			},
		],
		correctAnswer: [],
	},
	{
		id: "2020-01_es_2",
		examId: "2020-01",
		topic: "entrada-salida",
		type: "matching",
		points: 0.5,
		question: "Indica V/F (Verdadero/Falso) en las siguientes sentencias.",
		correctAnswer: {
			"El registro de datos de un controlador de dispositivo permite enviar comandos para indicar al dispositivo qué operación debe realizar.":
				"F",
			"El manejador de interrupciones es la capa del software de entrada/salida que comprueba si un bloque está en la caché de bloques.":
				"F",
			"Un controlador DMA configurado en modo de bus transparente tiene mayor prioridad de acceso al bus que si usase el modo por robo de ciclos.":
				"F",
			"Los major numbers de los dispositivos /dev/sda y /dev/sda1 son idénticos.":
				"V",
			"Determinar qué bloque de disco contiene un cierto offset de un fichero se realiza en la capa del subsistema de E/S denominada device driver.":
				"F",
		},
	},
	{
		id: "2020-01_es_3",
		examId: "2020-01",
		topic: "entrada-salida",
		type: "fill",
		points: 0.25,
		question:
			"Un disco con un plato de dos caras tiene 2048 cilindros y 512 sectores por pista. Cada sector contiene 512 bytes. ¿Cuántos bloques ve el sistema operativo si lo formateamos con bloques de 2048 bytes? Elige entre 1024, 2048, 4096 u otro valor. Si eliges otro, indícalo. Justifica la respuesta.",
		fillStatements: [
			{
				text: "Número de bloques: {{blank}}",
			},
		],
		development:
			"Cada cilindro tiene dos pistas, una por cara. Cada bloque ocupa cuatro sectores. El total es 2048 × 2 × 512 / 4 = 2¹⁹ bloques (opción «Otro»).",
		correctAnswer: ["524288"],
	},
	{
		id: "2020-01_es_4",
		examId: "2020-01",
		topic: "entrada-salida",
		type: "fill",
		points: 0.25,
		question:
			"El fichero `fichero.txt` contiene `012345678901234546789\\n`. Indica el contenido de cada posición de `BUF` después de la línea 09. Supón que no se produce ningún error de ejecución.\n\n```c\n01  #include \"includes.h\"\n02  int main() {\n03    char BUF[5] = {'-', '-', '-', '-', '\\0'};\n04    int fd = open(\"fichero.txt\", O_RDONLY);\n05    int fd2 = dup(fd);\n06    lseek(fd2, 2, SEEK_SET);\n07    pread(fd, BUF, 1, 0);\n08    lseek(fd, 2, SEEK_CUR);\n09    pread(fd, BUF, 2, 3);\n10    read(fd, BUF, 1);\n11    read(fd, BUF + 3, 2);\n12    printf(\"%s\", BUF); close(fd);\n13  }\n```",
		fillStatements: [
			{
				text: "BUF[0]: {{blank}}",
			},
			{
				text: "BUF[1]: {{blank}}",
			},
			{
				text: "BUF[2]: {{blank}}",
			},
			{
				text: "BUF[3]: {{blank}}",
			},
			{
				text: "BUF[4]: {{blank}}",
			},
		],
		development:
			"La línea 07 lee el carácter 0 en la posición 0 del fichero. La línea 09 lee 34 desde la posición 3 y sobrescribe las dos primeras posiciones de BUF. Las otras tres conservan sus valores iniciales, incluidos los dos guiones y el terminador \\0. Los desplazamientos de lseek no afectan a las lecturas con pread.",
		correctAnswer: ["3", "4", "-", "-", "\\0"],
	},
];
