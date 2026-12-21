import type { Question } from "../../data/types";

export const questions: Question[] = [
	// Source: https://www.daypo.com/computacion-grafica-1.html (ntest=1029614)
	// Title: Computacion Grafica · Author: yo · Updated: 2025/07/03
	{
		id: "daypo-cgv-1_01",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"Conociendo las diferencias entre la Computación Gráfica (CG) y el Procesado Digital de Imágenes (PDI), ¿A cual de ellos pertenecería la Visión por Computadora?",
		options: ["A. PDI", "B. CG"],
		correctAnswer: "a",
		explanation:
			"Pertenece a PDI ya que se busca construir un modelo a partir de una imagen mientras que en la CG se busca a partir de un modelo construir una imagen.",
	},
	{
		id: "daypo-cgv-1_02",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Como funciona el entrelazado en un Monitor CTR?",
		options: [
			"A. Se realiza un barrido",
			"B. Se realizan dos barridos, uno para las líneas pares y otro para las impares y luego se entrelazan",
			"C. Se realizan dos barridos seguidos de la pantalla completa",
		],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_03",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "text",
		points: 1,
		question:
			"Cual de las siguientes opciones son verdaderas con respecto al coste de los gráficos históricamente.\n\nIndica todas las opciones correctas.\n\nA. Falta de Portabilidad\nB. Alto Coste\nC. Computación Intensiva\nD. Complejidad de los Programas Gráficos\nE. Escalabilidad",
		correctAnswer:
			"A. Falta de Portabilidad\nB. Alto Coste\nC. Computación Intensiva\nD. Complejidad de los Programas Gráficos",
	},
	{
		id: "daypo-cgv-1_04",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "En un monitor CTR, para que se utiliza el Frame Buffer?",
		options: [
			"A. Almacenar las últimas imagenes",
			"B. Almacenar la mezcla entre la imagen actual y la información del display de entrada",
			"C. Almacenar los pixeles que se deben cambiar",
			"D. Almacenar las diferencias entre dos frames consecutivos",
		],
		correctAnswer: "b",
		explanation:
			"En el frame buffer se mezcla la imagen actual que tiene el display, con la información entregada por el display de los elementos de entrada (teclado y ratón). Una vez se obtiene el nuevo frame es el video controller quien redibuja la pantall.s",
	},
	{
		id: "daypo-cgv-1_05",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Como son los cascos de RV:",
		options: ["A. Síncronos", "B. Asíncronos"],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_06",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Como son las gafas estereoscópicas:",
		options: ["A. Síncronas", "B. Asíncronas"],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_07",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"Si tenemos una pendiente entre 0 y -1, según el algoritmo de punto medio que deberíamos usar",
		options: ["A. E y SE", "B. N y NE", "C. NE y E", "D. SE y S"],
		correctAnswer: "a",
		explanation:
			"m>1, se usa NE y N\n0<m<1 se usa E y NE\n-1<m<0 se usa E y SE\nm<-1 se usa SE y S",
	},
	{
		id: "daypo-cgv-1_08",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Que técnica de antialiasing se aplica a toda la imagen:",
		options: [
			"A. Multiplicar por resolución",
			"B. SuperSampling",
			"C. Filtering",
			"D. Muestreo de área",
		],
		correctAnswer: "c",
	},
	{
		id: "daypo-cgv-1_09",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En muestreo de área sin ponderación, los pixeles que se solapan la misma cantidad de área tendrán la misma intensidad.",
		options: ["A. Verdadero", "B. Falso"],
		correctAnswer: "a",
		explanation: "Verdadero. A áreas iguales intensidades iguales.",
	},
	{
		id: "daypo-cgv-1_10",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"Si la linea solapa todo el pixel, como resolvemos el problema de tener intensidades tan diferentes?",
		options: [
			"A. Muestreo de área sin ponderación",
			"B. Filtering",
			"C. Muestreo de área con ponderación",
			"D. Supersampling",
		],
		correctAnswer: "c",
		explanation:
			"Se debe usar muestreo de área con ponderación, ya que no solo tenemos en cuenta el área actual sino también los vecinos.",
	},
	{
		id: "daypo-cgv-1_11",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "El rellenado de polígonos por barrido, es recursivo?",
		options: ["A. Verdadero", "B. Falso"],
		correctAnswer: "b",
		explanation: "No, es inccremental",
	},
	{
		id: "daypo-cgv-1_12",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "El rellenado de polígonos por barrido que mantiene en memoria?",
		options: [
			"A. Los bordes iniciales",
			"B. Los bordes activos",
			"C. La semilla",
		],
		correctAnswer: "b",
		explanation:
			"En memoria se almacenan los bordes activos tal que:\nYactual>Ymax",
	},
	{
		id: "daypo-cgv-1_13",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"El rellenado de polígonos por barrido, que se almacena en las tablas?",
		options: [
			"A. Los ejes iniciales",
			"B. La pendiente",
			"C. El eje en que termina la línea y el valor de donde empieza en el otro.",
			"D. El eje en que termina la línea, el valor de donde empieza en el otro y la pendiente",
		],
		correctAnswer: "d",
	},
	{
		id: "daypo-cgv-1_14",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En rellenado de polígonos por inundación que puede ocurrir si usamos una vecindad de 8-vecino?",
		options: [
			"A. Que no se complete la figura",
			"B. Que se te salga siempre de los bordes de la figura",
			"C. Que dependiendo de la figura, se te salga por los bordes",
		],
		correctAnswer: "c",
	},
	{
		id: "daypo-cgv-1_15",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En rellenado de polígonos por inundación, cuando de aplica el soft-filling?",
		options: [
			"A. Antes de una técnica de antialiasing",
			"B. Después de una técnica de antialiasing",
			"C. Antes de rellenar",
			"D. Después de rellenar",
		],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_16",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Que es la proyección?",
		options: [
			"A. Es la intersección entre los rayos que parten desde el centro de la proyección hacia cada punto del objeto y el plano de proyección",
			"B. Es el proceso de multiplicar dos matrices para obtener una nueva matriz que representa una transformación geométrica.",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_17",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Como es el volumen de vista para una proyección en perspectiva?",
		options: ["A. Pirámide", "B. Paralelogramo"],
		correctAnswer: "a",
		explanation:
			"En el caso de proyecciones paralelas el volumen de vista sería un paralelogramo",
	},
	{
		id: "daypo-cgv-1_18",
		examId: "daypo-cgv-1",
		topic: "dibujo",
		type: "text",
		points: 1,
		question:
			"Dentro de la visión estereoscópica, cuales son las características de la visión estereoscópica Off-Axis con respecto a la On-Axis?\n\nIndica todas las opciones correctas.\n\nA. Más realista\nB. Mayor campo de visión\nC. Se compone de menos proyecciones\nD. Más difícil de calcular",
		correctAnswer:
			"A. Más realista\nB. Mayor campo de visión\nD. Más difícil de calcular",
		explanation:
			"La visión estereoscópica Off-Axis hace que se mueva el punto de vista, de manera similar a como funciona la visión natural. La visión On-Axis hace que los objetos del mundo se muevan e/2 a cada lado.",
	},
	{
		id: "daypo-cgv-1_19",
		examId: "daypo-cgv-1",
		topic: "transformaciones",
		type: "mc",
		points: 1,
		question: "En 2D la rotación es afín o rigida?",
		options: ["A. Afin", "B. Rígida"],
		correctAnswer: "b",
		explanation:
			"Es rígida pues mantiene las longitudes y los ángulos originales.",
	},
	{
		id: "daypo-cgv-1_20",
		examId: "daypo-cgv-1",
		topic: "transformaciones",
		type: "mc",
		points: 1,
		question: "Porque usamos coordenadas homogéneas?",
		options: [
			"A. Por comodidad",
			"B. Por escalabilidad",
			"C. Para hacer composición de matrices",
			"D. Para estandarizar",
		],
		correctAnswer: "c",
		explanation:
			"Usamos coordenadas homogéneas para poder realizar composición de matrices y poder una sola operación del tirón",
	},
	{
		id: "daypo-cgv-1_21",
		examId: "daypo-cgv-1",
		topic: "transformaciones",
		type: "mc",
		points: 1,
		question:
			"Que transformaciones deberíamos hacer para poder girar sobre el centro de un objeto?",
		options: [
			"A. Trasladar al origen, rotar y trasladar",
			"B. Rotar",
			"C. Trasladar al eje más cercano y rotar",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_22",
		examId: "daypo-cgv-1",
		topic: "transformaciones",
		type: "mc",
		points: 1,
		question: "Como sería el proceso de reflexión",
		options: [
			"A. Trasladar, rotar, reflejar y trasladar",
			"B. Trasladar, rotar, reflejar, rotar y trasladar",
			"C. Rotar, trasladar, reflejar, rotar y trasladar",
			"D. Trasladar, reflejar, rotar y trasladar",
		],
		correctAnswer: "b",
		explanation:
			"Primero debemos trasladar el objeto hasta que la linea de reflexión pase por el origen, luego de esto rotamos para que la linea forme una con los ejes, reflejamos, rotamos en sentido contrario a la anterior rotación y trasladamos",
	},
	{
		id: "daypo-cgv-1_23",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"Suponiendo la ecuación de superficie Ax + By + Cz +D = 0, cual sería la normal N?",
		options: ["A. N = (A, B, C)", "B. N = (A, B, C, D)", "C. N = (x, y, z)"],
		correctAnswer: "a",
		explanation:
			"Si la ecuación de superficie es:\n=0 entonces p esta en la superficie\n<0 entonces p esta dentro\n>0 entonces p esta fuera",
	},
	{
		id: "daypo-cgv-1_24",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"En la división espacial, tienen que ser las primitivas del mismo tamaño, posición y tipo?",
		options: ["A. Si", "B. No"],
		correctAnswer: "b",
		explanation:
			"La división espacial consiste en construir objetos a partir de primitivas de distinto tipo, tamaño y orientación. Estas si que deben estar contiguas y sin intersecciones",
	},
	{
		id: "daypo-cgv-1_25",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "En que se basa la teoría del caos?",
		options: [
			"A. Ecuaciones complejas aplicadas de manera recursiva",
			"B. Ecuaciones sencillas aplicadas de manera recursiva",
			"C. Ecuaciones complejas aplicadas de manera incremental",
			"D. Ecuaciones sencillas aplicadas de manera incremental",
		],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_26",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"Tomando en cuenta el fractal de Mandelbrot, que ocurre si hacemos zoom?",
		options: [
			"A. Nada, las posiciones se mantienen por lo que no debemos calcular nada",
			"B. Se debe calcular de nuevo para todas las posiciones",
			"C. Debemos calcular de nuevo para las nuevas posiciones, sin eliminar las viejas",
			"D. Se le da el valor a la nueva posición de la vieja más cercana",
		],
		correctAnswer: "c",
		explanation:
			"Una vez que realizamos un zoom, aparecen nuevas posiciones x e y por lo que debemos calcular sus nuevos valores, pero las viejas no desaparecen",
	},
	{
		id: "daypo-cgv-1_27",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "De que dependerá el color del pixel?",
		options: [
			"A. De la distancia",
			"B. Del modulo",
			"C. De la iteración",
			"D. De su coordenada",
		],
		correctAnswer: "c",
		explanation:
			"Para cada coordeanda se realizan 512 iteraciones, si el modulo no llega a ser >2 en ese número de iteraciones, entonces probablemente nuca lo sea, por lo que se pone en negro. Si llega antes se pinta de un color proporcional.",
	},
	{
		id: "daypo-cgv-1_28",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "Como se consigue el movimiento browniano?",
		options: [
			"A. Se consigue mediante la iteración de las partículas",
			"B. Se consigue mediante la aplicación de cierta ecuación que se basa en la relación de las partículas",
			"C. Se consigue mediante grandes movimientos independientes e isotrópicos",
			"D. Se consigue mediante pequeños movimientos independientes e isotrópicos",
		],
		correctAnswer: "d",
		explanation:
			"El movimiento browniano consiste en una  sucesión de movimientos independientes y de direcciones equiprobables (isotrópicos). Se usa para dar un aspecto más natural",
	},
	{
		id: "daypo-cgv-1_29",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"En la continuidad de curvas, en que tipo de continuidad es necesario que tanto las magnitudes como las direcciones de los vectores tangentes de los dos segmentos en el punto de unión sean iguales?",
		options: ["A. Paramétrica (C)", "B. Geométrica (G)"],
		correctAnswer: "a",
		explanation:
			"Pueden ser de distinta clase dependiendo del índice de la derivada. La continuidad C da  mayor suavidad que G",
	},
	{
		id: "daypo-cgv-1_30",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "Que tipo de continuidad tienen los Splines naturales cúbicos?",
		options: ["A. C0, C1 y C2", "B. C1 y C2", "C. G0, G1 y G2", "D. G1 y G2"],
		correctAnswer: "a",
		explanation:
			"Mejor que las curvas de Hermite y Bezier, de dibujo más suave. Con respecto a los B-Spline no-uniformes y no-racionales, la continuidad puede ser reducida a voluntad, pero perdemos control con los puntos que interpola. Podemos forzar el paso replicando puntos, pero se convierten los segmentos en rectas.",
	},
	{
		id: "daypo-cgv-1_31",
		examId: "daypo-cgv-1",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "¿Que tipo de Spline permite un control local de la curva?",
		options: ["A. Spline cúbico", "B. B-splines", "C. Catmull-rom"],
		correctAnswer: "c",
		explanation:
			"No tengo excesivamente claro si es esa la respuesta, pero creo que si porque catmull-rom permite mover la tangente",
	},
	{
		id: "daypo-cgv-1_32",
		examId: "daypo-cgv-1",
		topic: "recorte",
		type: "text",
		points: 1,
		question:
			"En recorte 2D, cuando es más eficiente el uso de Cohen-Sutherland?\n\nIndica todas las opciones correctas.\n\nA. Todos los objetos fuera del rectángulo de recorte\nB. Todos los objetos dentro del rectángulo de recorte\nC. Casos más reales\nD. En cualquier caso",
		correctAnswer:
			"A. Todos los objetos fuera del rectángulo de recorte\nB. Todos los objetos dentro del rectángulo de recorte",
	},
	{
		id: "daypo-cgv-1_33",
		examId: "daypo-cgv-1",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"En Cyrus-Beck, que ocurre si el ángulo de los vectores es mayor de 90º",
		options: [
			"A. P(t) esta dentro",
			"B. P(t) esta fuera",
			"C. P(t) esta en el borde",
		],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_34",
		examId: "daypo-cgv-1",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"En Sutherland-Hogman, que se almacena en el nuevo conjunto de datos?",
		options: [
			"A. Los vértices y aristas nuevos",
			"B. Los vértices del polígono recortado",
			"C. Los vértices que no pertenecen al polígono recortado",
			"D. Las aristas recorridas",
		],
		correctAnswer: "b",
		explanation:
			"En la lista se meten los vértices del polígono recortado. Dependiendo el caso puede ser también la intersección entre dos vértices del polígono anterior lo que se almacene",
	},
	{
		id: "daypo-cgv-1_35",
		examId: "daypo-cgv-1",
		topic: "recorte",
		type: "mc",
		points: 1,
		question: "En recorte 3D para volúmenes canónicos, que algoritmo se usa",
		options: [
			"A. Cohen-Sutherland con zonas de 6 bitas",
			"B. Sutherland-Hogman con zonas de 6 bits",
			"C. Cyrus-Beck con zonas de 6 bits",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_36",
		examId: "daypo-cgv-1",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"Cual de estos se usa para el recorte de líneas en 2D usando un cálculo eficiente del parámetro t?",
		options: ["A. Cohen-Sutherland", "B. Sutherland-Hogman", "C. Cyrus-Beck"],
		correctAnswer: "c",
		explanation:
			"Cohen-Sutherland usa etiquetas y Sutherland-Hogman es para polígonos",
	},
	{
		id: "daypo-cgv-1_37",
		examId: "daypo-cgv-1",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"Si tras aplicar el producto escalar de los dos vectores en la técnica de Back Face Culling, que ocurre si una de las caras da negativo?",
		options: [
			"A. Se elimina pues es una cara de atrás",
			"B. Se mantiene pues es una cara de delantea",
			"C. Se mantiene pues es perpendicular",
		],
		correctAnswer: "b",
		explanation:
			"Si el producto escalar de Back Face Culling da negativo entonces estamos ante una cara de delante por lo que no se elimina, si da positivo es una cara de atrás por lo que si se elimina. Si da 0 es perpendicular.",
	},
	{
		id: "daypo-cgv-1_38",
		examId: "daypo-cgv-1",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"El algoritmo de Binary Space Partitionig que ventaja tiene sobre el z-buffer?",
		options: [
			"A. Ninguna",
			"B. Que no se necesita un buffer extra",
			"C. Que trabaja de manera más eficiente con los buffers",
		],
		correctAnswer: "b",
		explanation:
			"Que no se necesita un buffer extra, siempre sobrescribe el buffer de color",
	},
	{
		id: "daypo-cgv-1_39",
		examId: "daypo-cgv-1",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"En el algoritmo de Warnocnk que ocurre si uno de los poligonos es circundante al cuadrado y a otros polígonos?",
		options: [
			"A. Se pinta del color del polígono circundante",
			"B. Se pinta del color de fondo",
			"C. Se pinta del color de fondo y parte del polígono",
			"D. Se pinta del color del polígono circundante y el resto se dividen",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_40",
		examId: "daypo-cgv-1",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "Cuando es adecuado Weiler-Athernon?",
		options: [
			"A. Muchos objetos de contornos sencillos",
			"B. Un objecto de contorno complejo",
			"C. Varios objetos de contornos sencillos",
			"D. Pocos objetos de contornos sencillos",
		],
		correctAnswer: "d",
	},
	{
		id: "daypo-cgv-1_41",
		examId: "daypo-cgv-1",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "En el algoritmo de líneas de barrido, que tabla NO existe:",
		options: [
			"A. Tabla de aristas",
			"B. Tabla de aristas activas",
			"C. Tabla de polígonos",
			"D. Tabla de vértices",
		],
		correctAnswer: "d",
	},
	{
		id: "daypo-cgv-1_42",
		examId: "daypo-cgv-1",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"Cuando comenzamos el barrido en el algoritmo de linea de barrido, que hacemos en la tabla de aristas activas",
		options: [
			"A. Añadir una arista",
			"B. Añadir todas las lineas por las que pasara el barrido",
			"C. Modificar la linea anterior de barrido y-1",
		],
		correctAnswer: "c",
	},
	{
		id: "daypo-cgv-1_43",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "Que caracteristica del color define el grado de pureza?",
		options: ["A. Intensidad", "B. Nitidez", "C. Saturación"],
		correctAnswer: "c",
	},
	{
		id: "daypo-cgv-1_44",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"Cuantos bits se suelen usar para el color real añadiendo canal alfa",
		options: ["A. 16", "B. 32", "C. 8", "D. 24"],
		correctAnswer: "b",
		explanation: "24 para el color y 8 para el canal alfa",
	},
	{
		id: "daypo-cgv-1_45",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "En Halftoning cuantos niveles de gris hay dado un n?",
		options: ["A. 1/n", "B. n+1", "C. n^2+1", "D. n^2"],
		correctAnswer: "c",
	},
	{
		id: "daypo-cgv-1_46",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "Que significa la sigla Y en YIQ?",
		options: [
			"A. Naranja/cian",
			"B. Verde/magenta",
			"C. Gris",
			"D. Iluminación",
		],
		correctAnswer: "d",
	},
	{
		id: "daypo-cgv-1_47",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "Como se puede representar HSV?",
		options: [
			"A. Pirámide con la altura siendo el brillo y el ancho la saturación",
			"B. Paralelogramo con la altura siendo el brillo y el ancho la saturación",
			"C. Pirámide con la altura siendo la saturación y el ancho el brillo",
			"D. Paralelogramo con la altura siendo la saturación y el ancho el brillo",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_48",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "En HSL, cuando se reduce la saturación",
		options: [
			"A. Cuanto más H",
			"B. Cuanto más L",
			"C. Solo se puede reducir modificando su valor, no depende de los otros dos",
		],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_49",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "Que nos permite alpha blending?",
		options: [
			"A. Hacer objetos transparentes",
			"B. Aumentar la gama de colores",
		],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_50",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "Que luz es homogénea en toda la escena?",
		options: ["A. Ambiente", "B. Direccional", "C. Punto", "D. Distante"],
		correctAnswer: "a",
	},
	{
		id: "daypo-cgv-1_51",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "Que luz emite siempre en la misma dirección?",
		options: ["A. Ambiente", "B. Direccional", "C. Punto", "D. Distante"],
		correctAnswer: "d",
	},
	{
		id: "daypo-cgv-1_52",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"Según el modelo de reflexión de Phong, que tipo de luz depende de la posición del espectador?",
		options: ["A. Ambiente", "B. Difusa", "C. Especular"],
		correctAnswer: "c",
	},
	{
		id: "daypo-cgv-1_53",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"Cual de estos metodos de sombreado de poligonos se interpola el color",
		options: [
			"A. Sombreado plano",
			"B. Sombreado interpolativo o Gouraud",
			"C. Phong",
		],
		correctAnswer: "b",
		explanation:
			"El sombreado plano usa la normal del polígono y phong se interpolan nosmales no colores",
	},
	{
		id: "daypo-cgv-1_54",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question: "En que tipo de sombras se usa una fuente de luz puntual",
		options: ["A. Hard Shadows", "B. Soft Shadows"],
		correctAnswer: "a",
		explanation:
			"Hard shadows utiliza una fuente de luz puntual mientras que soft shadows usa fuentes de luz de extensión finitas",
	},
	{
		id: "daypo-cgv-1_55",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"Mediante shadow volumes como sabemos si un pixel esta en la sombra",
		options: [
			"A. Si su contador <0",
			"B. Si su contador >0",
			"C. Si su contador =0",
		],
		correctAnswer: "b",
	},
	{
		id: "daypo-cgv-1_56",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"Que tipo de mapeado se debe usar si queremos aplicar una textura a una superficie concava?",
		options: [
			"A. Mapeado en O",
			"B. Mapeado en u v",
			"C. Mapeado en dos fases",
		],
		correctAnswer: "a",
		explanation:
			"El mapeado en u v se usa para animaciones de personajes. Por otro lado el mapeado en dos fases depende de la posición del espectador",
	},
	{
		id: "daypo-cgv-1_57",
		examId: "daypo-cgv-1",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"La iluminación local llega de forma indirecta desde la fuente de luz?",
		options: ["A. SI", "B. NO"],
		correctAnswer: "b",
		explanation:
			"Esa es la luz global, la local viene directamente desde la fuente de luz",
	},

	// Source: https://www.daypo.com/143485.html (ntest=1112421)
	// Title: TEST CGV · Author: :) · Updated: 2026/01/17
	{
		id: "daypo-cgv-2_001",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la principal diferencia entre el dibujo vectorial y el bitmap?",
		options: [
			"A. El dibujo vectorial se basa en una cuadricula de pixeles",
			"B. El dibujo vetcorial calcula posiciones cercanas a la línea ideal",
			"C. El dibujo bitmap permite un brillo constante en las líneas",
			"D. El dibujo bitmap utiliza ecuaciones matematicas complejas",
		],
		correctAnswer: "b",
		explanation:
			"La diferencia principal radica en cómo se calculan las posiciones de las líneas. En el dibujo vectorial, se calculan las posiciones más próximas a la línea ideal, lo que permite un brillo constante, mayor rapidez y minimiza el efecto escalera. Mientras tanto, el bitmap se basa en una rejilla rígida de píxeles donde la imagen ya está predefinida; al intentar dibujar o escalar elementos, no se recalculan posiciones ideales, lo que suele acentuar el aliasing o efecto escalera al no haber cambios de iluminación suaves entre píxeles",
	},
	{
		id: "daypo-cgv-2_002",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué método de dibujo de líneas busca evitar redondeos y trabajar solo con enteros?",
		options: [
			"A. Punto medio",
			"B. Cálculo de m",
			"C. Incremental",
			"D. Cálculo directo",
		],
		correctAnswer: "a",
		explanation:
			"El método de 'Punto medio' es el que se enfoca en evitar redondeos y valores de punto flotante, utilizando solo enteros y un enfoque incremental para determinar la posición de los píxeles en la línea.",
	},
	{
		id: "daypo-cgv-2_003",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En el método de cálculo incremental, ¿qué se busca minimizar en el proceso de dibujo de líneas?",
		options: [
			"A. La longitud de las líneas dibujadas",
			"B. La precisión en el calculo de m",
			"C. El uso de operaciones complejas y redondeos",
			"D. la cantidad de píxeles utilizados",
		],
		correctAnswer: "c",
		explanation:
			"El cálculo incremental busca minimizar el uso de operaciones complejas y redondeos, trabajando únicamente con enteros y realizando sumas, lo que reduce el error acumulativo en líneas largas.",
	},
	{
		id: "daypo-cgv-2_004",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué fenómeno se describe como 'aliasing' en el contexto del dibujo de primitivas?",
		options: [
			"A. Efecto escalera en el dibujo de primitivas",
			"B. Un error en la representación de píxeles",
			"C. Un método de cálculo de líneas",
			"D. Un tipo de algoritmo de redondeo",
		],
		correctAnswer: "a",
		explanation:
			"El aliasing, también conocido como efecto escalera, ocurre cuando se dibuja una primitiva con píxeles y se presenta como una escalera, debido a la falta de cambios de iluminación entre los píxeles, lo que afecta la suavidad de la línea.",
	},
	{
		id: "daypo-cgv-2_005",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito del supersampling en la multiplicación de resolución?",
		options: [
			"A. Eliminar completamente el aliasing en los bordes",
			"B. Acelerar el proceso de renderizado sin cambios visuales",
			"C. Aumentar la resolucion de los píxeles y mejorar la calidad visual",
			"D. Reducir el numero de píxeles en una imagen",
		],
		correctAnswer: "c",
		explanation:
			"El supersampling se utiliza para aumentar la resolución de los píxeles al dividirlos, lo que permite realizar cálculos más precisos y mejorar la calidad visual al difuminar los bordes. Al multiplicar la resolución por 4 y los cálculos por 16, se logra un",
	},
	{
		id: "daypo-cgv-2_006",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "¿Qué técnica se utiliza para difuminar los bordes en la imagen?",
		options: [
			"A. Muestreo de área sin ponderación",
			"B. Filtering con un kernel de convolución",
			"C. Relleno de polígonos con color sólido",
			"D. Supersampling dividiendo los píxeles",
		],
		correctAnswer: "b",
		explanation:
			"El filtering utiliza un kernel de convolución para difuminar los bordes de una imagen. Esta técnica permite suavizar las transiciones entre colores y reducir el efecto de aliasing, mejorando la apariencia general de la imagen.",
	},
	{
		id: "daypo-cgv-2_007",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En el muestreo de área con ponderación, ¿qué sucede si la línea pasa exactamente por el píxel?",
		options: [
			"A. No tendrá la máxima intensidad",
			"B. No se verá afectado por la línea",
			"C. Tendrá la máxima intensidad",
			"D. Se intensificará solo si está solapado",
		],
		correctAnswer: "a",
		explanation:
			"En el muestreo de área con ponderación, si la línea pasa exactamente por el píxel, este no tendrá la máxima intensidad. Esto se debe a que el área de influencia abarca más superficie que el píxel, lo que permite que el píxel se intensifique incluso si no",
	},
	{
		id: "daypo-cgv-2_008",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el primer paso en el método de barrido para rellenar polígonos?",
		options: [
			"A. Definir el color del píxel",
			"B. Comenzar en ymin",
			"C. Ordenar los bordes en el eje x",
			"D. Calcular la intensidad de los píxele",
		],
		correctAnswer: "b",
		explanation:
			"El primer paso en el método de barrido es comenzar en ymin, que es el valor mínimo en el eje y. Desde allí, se hace una lista de bordes inicial y se procede a aumentar y para determinar las intersecciones y el estado de la línea de barrido con respecto al",
	},
	{
		id: "daypo-cgv-2_009",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el primer paso en el método de inundación según el texto?",
		options: [
			"A. Identificar el punto de inicio (semilla)",
			"B. Decidir el color del fondo",
			"C. Decidir que no hay más puntos",
			"D. Escoger los puntos vecinos",
		],
		correctAnswer: "a",
		explanation:
			"El primer paso en el método de inundación es identificar el punto de inicio, también conocido como la semilla. Este paso es crucial porque establece el punto desde el cual se comenzará a propagar el color elegido. Sin un punto de inicio, el proceso de inu",
	},
	{
		id: "daypo-cgv-2_010",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué tipo de vecindad es más rápida en el proceso de inundación?",
		options: [
			"A. Diez conectada",
			"B. Ocho conectada",
			"C. Seis conectada",
			"D. Cuatro conectada",
		],
		correctAnswer: "b",
		explanation:
			"La vecindad de ocho conectada es más rápida en el proceso de inundación. Esto se debe a que considera más píxeles como vecinos, lo que permite que el color se propague más rápidamente. Sin embargo, esta rapidez puede llevar a que la inundación se salga de",
	},
	{
		id: "daypo-cgv-2_011",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "¿Cuál es una desventaja del algoritmo de inundación recursiva?",
		options: [
			"A. No se puede aplicar a bordes difusos",
			"B. Es más lento que la inundación por barrido",
			"C. No permite cambiar el color de la semilla",
			"D. El número de procesos crece exponencialmente",
		],
		correctAnswer: "d",
		explanation:
			"Una desventaja del algoritmo de inundación recursiva es que el número de procesos crece exponencialmente a medida que se propaga el color, lo que puede saturar el sistema. Esto significa que, aunque es un algoritmo simple, puede volverse ineficiente y con",
	},
	{
		id: "daypo-cgv-2_012",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué se utiliza en la inundación por barrido para recorrer los píxeles?",
		options: [
			"A. Un algoritmo recursivo",
			"B. Un solo punto de inicio",
			"C. Colores de fondo y borde",
			"D. Líneas de barrido y una pila",
		],
		correctAnswer: "d",
		explanation:
			"En la inundación por barrido, se utilizan líneas de barrido y una pila para recorrer los píxeles. Este método permite rellenar los píxeles que cumplen las condiciones de propagación, utilizando los valores de la pila como nuevas semillas. Esto hace que el",
	},
	{
		id: "daypo-cgv-2_013",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la principal diferencia entre los gráficos 3D y 2D según el texto?",
		options: [
			"A. Los gráficos 2D son más realistas que los 3D.",
			"B. Los gráficos 3D no requieren proyecciones.",
			"C. Los gráficos 2D son más complicados que los 3D.",
			"D. Los gráficos 3D requieren más cálculos que los 2D",
		],
		correctAnswer: "d",
		explanation:
			"Los gráficos 3D son más complicados que los 2D porque requieren más cálculos. Esto se debe a que en 3D se necesita realizar proyecciones y trabajar con coordenadas en tres dimensiones, lo que añade complejidad al proceso de modelado y visualización.",
	},
	{
		id: "daypo-cgv-2_014",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "¿Qué es una proyección en el contexto del modelado 3D?",
		options: [
			"A. Es el proceso de transformar puntos de un sistema de coordenadas de n dimensiones a otro de menos de n dimensiones.",
			"B. Es un tipo de cálculo que se realiza en gráficos 2D.",
			"C. Es la creación de un modelo 2D a partir de un objeto 3D",
			"D. Es un método para aumentar la complejidad de los gráficos 2D.",
		],
		correctAnswer: "a",
		explanation:
			"Una proyección es el proceso de transformar puntos de un sistema de coordenadas de n dimensiones a otro de menos de n dimensiones. En el modelado 3D, esto implica generar una vista 3D a partir de un modelo 2D, utilizando elementos como el objeto a proyect",
	},
	{
		id: "daypo-cgv-2_015",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de las siguientes proyecciones se caracteriza por tener el centro de proyección a una distancia finita?",
		options: [
			"A. Proyección ortogonal.",
			"B. Proyección paralela.",
			"C. Proyección perspectiva.",
			"D. Proyección esférica.",
		],
		correctAnswer: "c",
		explanation:
			"La proyección perspectiva se caracteriza por tener el centro de proyección a una distancia finita, lo que la hace visualmente más realista. Sin embargo, no se pueden calcular distancias ni ángulos a menos que sean ángulos en objetos paralelos al plano de",
	},
	{
		id: "daypo-cgv-2_016",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué tipo de proyección se utiliza en ingeniería y se caracteriza por representar líneas paralelas como paralelas?",
		options: [
			"A. Proyección perspectiva.",
			"B. Proyección esférica.",
			"C. Proyección cartográfica.",
			"D. Proyección paralela.",
		],
		correctAnswer: "d",
		explanation:
			"La proyección paralela se utiliza en ingeniería y se caracteriza por representar líneas paralelas como paralelas. Esto permite calcular distancias de manera más precisa, aunque visualmente es considerada peor que la proyección perspectiva.",
	},
	{
		id: "daypo-cgv-2_017",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el ángulo formado entre la dirección de proyección y el plano de proyección en una proyección caballera?",
		options: ["A. 63,4 grados", "B. 45 grados", "C. 90 grados", "D. 30 grados"],
		correctAnswer: "b",
		explanation:
			"En una proyección caballera, la dirección de proyección y el plano de proyección forman un ángulo de 45 grados. Este tipo de proyección es menos realista que la proyección en gabinete, que tiene un ángulo de 63,4 grados.",
	},
	{
		id: "daypo-cgv-2_018",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "Qué representa el punto VRP en el contexto de las proyecciones?",
		options: [
			"A. El punto de vista del objeto",
			"B. El punto de referencia de la cámara",
			"C. El centro de la ventana de proyección",
			"D. El punto de intersección de los eje",
		],
		correctAnswer: "b",
		explanation:
			"El VRP, o View Reference Point, es el punto de origen desde el cual se realiza la proyección. Es esencial para definir la posición de la cámara en el sistema de coordenadas y afecta cómo se visualiza la escena proyectada.",
	},
	{
		id: "daypo-cgv-2_019",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En una proyección en perspectiva, ¿qué forma tiene el volumen de vista?",
		options: [
			"A. Un cubo",
			"B. Un prisma",
			"C. Un cilindro",
			"D. Una pirámide",
		],
		correctAnswer: "d",
		explanation:
			"El volumen de vista en una proyección en perspectiva tiene la forma de una pirámide, con el ápice en el PRP (Projection Reference Point) y los bordes que son proyectores que pasan por las esquinas de la ventana de proyección. Esto contrasta con la proyecc",
	},
	{
		id: "daypo-cgv-2_020",
		examId: "daypo-cgv-2",
		topic: "transformaciones",
		type: "mc",
		points: 1,
		question:
			"¿Qué se entiende por coordenadas homogéneas en el contexto de la generación de vistas en 3D?",
		options: [
			"A. Representar solo puntos en el plano XY",
			"B. Usar solo dos dimensiones para representar puntos",
			"C. Eliminar la componente z de las coordenadas",
			"D. Añadir una componente más a las coordenadas cartesianas",
		],
		correctAnswer: "d",
		explanation:
			"Las coordenadas homogéneas son un sistema que añade una componente adicional a las coordenadas cartesianas, permitiendo representar puntos en 3D de manera más flexible. En 3D, se representan como (x, y, z, W), donde W es una componente que ayuda en la pro",
	},
	{
		id: "daypo-cgv-2_021",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito de definir el COP en el origen de coordenadas en una proyección perspectiva?",
		options: [
			"A. Cambiar la dirección del eje z.",
			"B. Simplificar el cálculo de la proyección de un punto.",
			"C. Aumentar la complejidad de la proyección.",
			"D. Eliminar la necesidad de calcular la matriz de proyección.",
		],
		correctAnswer: "b",
		explanation:
			"Definir el COP (Centro de Proyección) en el origen de coordenadas permite simplificar el cálculo de la proyección de un punto en el espacio tridimensional a un plano bidimensional. Esto se debe a que al tener el COP en el origen, se pueden aplicar directa",
	},
	{
		id: "daypo-cgv-2_022",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"En la visión estereoscópica, ¿cuántos COP se utilizan y qué representan?",
		options: [
			"A. Dos COP, que representan los ojos humanos.",
			"B. Tres COP, que representan diferentes ángulos de visión.",
			"C. Un COP, que representa un solo ojo.",
			"D. Ningún COP, ya que no se necesita en la visión estereoscópica.",
		],
		correctAnswer: "a",
		explanation:
			"En la visión estereoscópica se utilizan dos COP: LCOP (Left Center of Projection) y RCOP (Right Center of Projection). Estos representan los dos ojos humanos, lo que permite crear una percepción de profundidad y volumen en la imagen visualizada, imitando",
	},
	{
		id: "daypo-cgv-2_023",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué se entiende por 'Field of View' (FOV) en el contexto de la proyección?",
		options: [
			"A. Es el ángulo de visión que se puede observar a través de un sistema óptico.",
			"B. Es la distancia entre los dos ojos en la visión estereoscópica",
			"C. Es la medida de la resolución de la imagen proyectada.",
			"D. Es la cantidad de luz que entra en el sistema óptico.",
		],
		correctAnswer: "a",
		explanation:
			"El 'Field of View' (FOV) se refiere al ángulo de visión que se puede observar a través de un sistema óptico. En el contexto de la proyección, especialmente en la visión estereoscópica, un mayor FOV permite una experiencia visual más inmersiva y natural, y",
	},
	{
		id: "daypo-cgv-2_024",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la diferencia principal entre una proyección perspectiva y una proyección paralela?",
		options: [
			"A. En la proyección perspectiva los objetos se ven más pequeños a medida que se alejan.",
			"B. La proyección paralela utiliza un solo COP, mientras que la perspectiva usa dos.",
			"C. Ambas proyecciones son idénticas en su representación de objetos.",
			"D. En la proyección paralela los objetos se ven más grandes a medida que se alejan.",
		],
		correctAnswer: "a",
		explanation:
			"La principal diferencia entre una proyección perspectiva y una proyección paralela radica en cómo se representan los objetos en el espacio tridimensional. En la proyección perspectiva, los objetos se ven más pequeños a medida que se alejan del observador,",
	},
	{
		id: "daypo-cgv-2_025",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la forma más habitual y sencilla de representar objetos en 3D?",
		options: [
			"A. Superficies de polígonos",
			"B. Geometría fractal",
			"C. Modelado de sólidos",
			"D. Representaciones de barrido",
		],
		correctAnswer: "a",
		explanation:
			"La representación de objetos en 3D más común es a través de superficies de polígonos. Esta técnica permite que todas las geometrías se representen utilizando la misma primitiva, lo que simplifica el proceso de modelado y visualización.",
	},
	{
		id: "daypo-cgv-2_026",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué se calcula para determinar la iluminación de una superficie en el modelado 3D?",
		options: [
			"A. El volumen del objeto",
			"B. La normal",
			"C. La textura aplicada",
			"D. El área de la superficie",
		],
		correctAnswer: "b",
		explanation:
			"Para determinar la iluminación de una superficie en el modelado 3D, se calcula la normal, que es un vector perpendicular al plano de la superficie. Esta normal es esencial para calcular cómo la luz interactúa con la superficie, afectando su apariencia vis",
	},
	{
		id: "daypo-cgv-2_027",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica se utiliza para desplazar un área 2D a lo largo de una trayectoria en el modelado 3D?",
		options: [
			"A. Modelado de sólidos",
			"B. Representaciones de barrido",
			"C. División espacial",
			"D. Geometría sólida constructiva",
		],
		correctAnswer: "b",
		explanation:
			"La técnica que se utiliza para desplazar un área 2D a lo largo de una trayectoria se llama representaciones de barrido. Esta técnica permite crear objetos 3D a partir de secciones 2D, lo que es útil para modelar formas complejas.",
	},
	{
		id: "daypo-cgv-2_028",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"En la geometría sólida constructiva, ¿cómo se representan los objetos?",
		options: [
			"A. Como un árbol",
			"B. Como un conjunto de ecuaciones",
			"C. Como una lista de polígonos",
			"D. Como un gráfico de flujo",
		],
		correctAnswer: "a",
		explanation:
			"En la geometría sólida constructiva, los objetos se representan como un árbol, donde las hojas son las primitivas y los nodos son operadores. Esta estructura jerárquica permite realizar operaciones complejas sobre los objetos de manera ordenada y no conmu",
	},
	{
		id: "daypo-cgv-2_029",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué define el fractal de Mandelbrot en el plano de los números complejos?",
		options: [
			"A. El conjunto de Sierpinski",
			"B. El conjunto de Mandelbrot",
			"C. El conjunto de Cantor",
			"D. El conjunto de Julia",
		],
		correctAnswer: "b",
		explanation:
			"El fractal de Mandelbrot define el conjunto de Mandelbrot utilizando la sucesión de Mandelbrot, que se expresa como zn = c. Esto significa que cada punto en el plano complejo se evalúa para determinar si pertenece al conjunto, basándose en la iteración de",
	},
	{
		id: "daypo-cgv-2_030",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué ocurre si un píxel no alcanza un módulo de 2 en 512 iteraciones?",
		options: [
			"A. Se pinta de azul",
			"B. Se ignora y no se pinta",
			"C. Se pinta de negro o del color del fondo",
			"D. Se pinta de rojo",
		],
		correctAnswer: "c",
		explanation:
			"Si un píxel no alcanza un módulo de 2 en 512 iteraciones, se considera que probablemente nunca alcanzará ese valor. Por lo tanto, se pinta de negro o del color del fondo, indicando que ese punto no pertenece al conjunto de Mandelbrot.",
	},
	{
		id: "daypo-cgv-2_031",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es una de las aplicaciones de los fractales mencionadas en el texto?",
		options: [
			"A. Desarrollo de software",
			"B. Creación de música",
			"C. Generación de paisajes",
			"D. Construcción de edificios",
		],
		correctAnswer: "c",
		explanation:
			"Los fractales se utilizan en la generación de paisajes, así como en la creación de objetos frontera como ríos y lagos, y en estructuras biológicas como hojas y árboles. Esto se debe a su capacidad para modelar formas complejas y naturales que se encuentra",
	},
	{
		id: "daypo-cgv-2_032",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué tipo de polinomios se utilizan para construir curvas paramétricas según el texto?",
		options: [
			"A. Polinomios de orden superior",
			"B. Polinomios cúbicos",
			"C. Polinomios lineales",
			"D. Polinomios cuadráticos",
		],
		correctAnswer: "b",
		explanation:
			"Se utilizan polinomios cúbicos para construir curvas paramétricas, ya que ofrecen la flexibilidad necesaria para generar las formas deseadas. Los polinomios de orden inferior no son lo suficientemente flexibles, mientras que los de orden superior requiere",
	},
	{
		id: "daypo-cgv-2_033",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la representación que se utiliza para evitar problemas con funciones explícitas e implícitas al trabajar con curvas?",
		options: [
			"A. Función explícita f(x)",
			"B. Función implícita F(x, y) = 0",
			"C. Representación paramétrica",
			"D. Representación gráfica",
		],
		correctAnswer: "c",
		explanation:
			"La representación paramétrica se utiliza porque resuelve los problemas que presentan las funciones explícitas e implícitas, como la falta de invariancia a la rotación y la dificultad para conocer las tangentes en los extremos. Esto permite un manejo más e",
	},
	{
		id: "daypo-cgv-2_034",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos puntos se necesitan para definir una curva paramétrica cúbica?",
		options: [
			"A. Dos puntos",
			"B. Tres puntos",
			"C. Cinco puntos",
			"D. Cuatro puntos o dos puntos y dos vectores",
		],
		correctAnswer: "d",
		explanation:
			"Para definir una curva paramétrica cúbica se requieren cuatro puntos o dos puntos y dos vectores. Esto es fundamental para construir la matriz que representa la curva y calcular su forma en el espacio",
	},
	{
		id: "daypo-cgv-2_035",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué tipo de continuidad proporciona mayor suavidad en la unión de curvas?",
		options: [
			"A. Continuidad cúbica (Cu)",
			"B. Continuidad geométrica (G)",
			"C. Continuidad paramétrica (C)",
			"D. Continuidad lineal (L)",
		],
		correctAnswer: "c",
		explanation:
			"La continuidad paramétrica (C) proporciona mayor suavidad que la continuidad geométrica (G) al unir segmentos de curvas. Esto se debe a que en la continuidad C, tanto las direcciones como las magnitudes de los vectores tangentes son iguales en el punto de",
	},
	{
		id: "daypo-cgv-2_036",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "¿Cuáles son los parámetros de control de las curvas de Hermite?",
		options: [
			"A. P1, P2, P3, P4",
			"B. P1, P2, R1, R4",
			"C. R1, R2, R3, R4",
			"D. P1, P4, R1, R4",
		],
		correctAnswer: "d",
		explanation:
			"Las curvas de Hermite se definen por cuatro parámetros de control: P1 (punto inicial), P4 (punto final), R1 (vector tangente a la curva en el punto inicial) y R4 (vector tangente a la curva en el punto final). Estos parámetros son esenciales para determin",
	},
	{
		id: "daypo-cgv-2_037",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos puntos de control comparte cada segmento de un spline con sus segmentos vecinos?",
		options: [
			"A. Cuatro puntos de control",
			"B. Dos puntos de control",
			"C. Cinco puntos de control",
			"D. Tres puntos de control",
		],
		correctAnswer: "d",
		explanation:
			"Cada segmento de un spline comparte tres puntos de control con los segmentos vecinos, lo que permite una transición suave entre ellos y mantiene la continuidad de la curva.",
	},
	{
		id: "daypo-cgv-2_038",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "¿Cuál es una desventaja de los splines naturales cúbicos?",
		options: [
			"A. No tienen continuidad C2",
			"B. Son invariantes ante operaciones de rotación",
			"C. La matriz de coeficientes depende de los n puntos de control",
			"D. No interpolan los puntos de control",
		],
		correctAnswer: "c",
		explanation:
			"Una desventaja de los splines naturales cúbicos es que la matriz de coeficientes depende de los n puntos de control, lo que puede complicar el cálculo y la manipulación de la curva. Además, mover un punto de control afecta a toda la curva, lo que puede se",
	},
	{
		id: "daypo-cgv-2_039",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué característica tienen los splines racionales (NURBS) en comparación con las curvas no racionales?",
		options: [
			"A. Son más difíciles de calcular que las curvas no racionales",
			"B. No interpolan suavemente los puntos de control",
			"C. No tienen puntos de control definidos",
			"D. Son invariantes ante operaciones de rotación y traslación",
		],
		correctAnswer: "d",
		explanation:
			"Los splines racionales (NURBS) son invariantes ante operaciones de rotación, traslación, etc., lo que significa que su forma no cambia con estas transformaciones. En contraste, las curvas no racionales no son invariantes a cambios de perspectiva, lo que p",
	},
	{
		id: "daypo-cgv-2_040",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué propiedad tienen los segmentos de un spline uniforme en relación a los puntos de control?",
		options: [
			"A. No tienen continuidad C2",
			"B. Cada segmento comparte tres puntos de control",
			"C. Cada segmento puede tener más de tres puntos de control",
			"D. Cada segmento tiene un solo punto de control",
		],
		correctAnswer: "b",
		explanation:
			"Los segmentos de un spline uniforme tienen la propiedad de que cada segmento comparte tres puntos de control con los vecinos, lo que permite una continuidad C2. Sin embargo, esto también puede llevar a una falta de control sobre los puntos que interpola,",
	},
	{
		id: "daypo-cgv-2_041",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué se puede hacer para modificar un fragmento concreto de una curva en el contexto de los splines?",
		options: [
			"A. Eliminar segmentos de la curva",
			"B. Disminuir el número de puntos de control",
			"C. Reducir la continuidad de la curva",
			"D. Aumentar el grado de la curva",
		],
		correctAnswer: "d",
		explanation:
			"Para modificar un fragmento concreto de una curva, se puede aumentar el grado de la curva, lo que genera más puntos de control que se pueden manipular. Sin embargo, esto también aumenta el nivel de cálculo necesario, lo que puede ser un factor a considera",
	},
	{
		id: "daypo-cgv-2_042",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question: "¿Qué son las superficies paramétricas bicúbicas?",
		options: [
			"A. Son curvas con un solo parámetro.",
			"B. Son una generalización de las curvas paramétricas cúbicas.",
			"C. Son superficies que no se utilizan en animación.",
			"D. Son superficies planas sin parámetros.",
		],
		correctAnswer: "b",
		explanation:
			"Las superficies paramétricas bicúbicas son una generalización de las curvas paramétricas cúbicas y poseen dos parámetros, s y t. Esto permite una mayor flexibilidad y control en la modelación de superficies complejas en gráficos por computadora.",
	},
	{
		id: "daypo-cgv-2_043",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito del modelado basado en físicas en sistemas de partículas?",
		options: [
			"A. Replicar comportamientos del mundo real.",
			"B. Eliminar la necesidad de reglas probabilísticas.",
			"C. Limitar el movimiento de las partículas a un solo eje.",
			"D. Crear partículas sin ningún comportamiento.",
		],
		correctAnswer: "a",
		explanation:
			"El modelado basado en físicas es esencial para replicar comportamientos del mundo real en sistemas de partículas. Esto permite que las partículas evolucionen de manera realista a través de reglas probabilísticas, lo que es fundamental en la animación y si",
	},
	{
		id: "daypo-cgv-2_044",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica se utiliza principalmente para el modelado de ropa en gráficos por computadora?",
		options: [
			"A. Ninguna técnica es necesaria para modelar ropa.",
			"B. Solo geométricas, sin considerar propiedades físicas.",
			"C. Solo físicas, ignorando la geometría.",
			"D. Híbridas, que combinan métodos geométricos y físicos.",
		],
		correctAnswer: "d",
		explanation:
			"La técnica híbrida combina métodos geométricos y físicos para lograr un equilibrio entre realismo visual y eficiencia computacional. Esto permite simular arrugas y pliegues de manera efectiva sin un alto costo computacional, lo que es crucial en la animac",
	},
	{
		id: "daypo-cgv-2_045",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué se debe considerar al modelar vegetación en gráficos por computadora?",
		options: [
			"A. Que no se necesita considerar la física en la vegetación.",
			"B. Que la vegetación no tiene ningún efecto visual en la animación.",
			"C. El movimiento de las hojas y ramas.",
			"D. Que las hojas sean estáticas y no se muevan.",
		],
		correctAnswer: "c",
		explanation:
			"Al modelar vegetación, es importante tener en cuenta el movimiento de las hojas y ramas, así como las físicas que afectan a estos elementos. Esto asegura que la vegetación se vea realista y dinámica en la animación.",
	},
	{
		id: "daypo-cgv-2_046",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito de los niveles de detalle (LOD) en la representación de objetos en un entorno gráfico?",
		options: [
			"A. Aumentar la complejidad de los modelos a medida que se alejan.",
			"B. Eliminar la necesidad de sombras en los objetos lejanos.",
			"C. Optimizar el rendimiento gráfico reduciendo la complejidad de los modelos lejanos.",
			"D. Aumentar el tiempo de cálculo para mejorar la calidad visual.",
		],
		correctAnswer: "c",
		explanation:
			"Los niveles de detalle (LOD) se utilizan para optimizar el rendimiento gráfico al reducir la complejidad de los modelos a medida que se alejan del observador. Esto permite que se mantenga un alto rendimiento en el cálculo y se minimicen problemas como la",
	},
	{
		id: "daypo-cgv-2_047",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Qué método se menciona como una forma directa de obtener la geometría del terreno?",
		options: [
			"A. Restitución fotogramétrica.",
			"B. Digitalización de planos.",
			"C. Altimetría láser.",
			"D. GPS.",
		],
		correctAnswer: "d",
		explanation:
			"El uso de GPS es un método directo para obtener la geometría del terreno, ya que permite medir la altura y otras características del terreno de manera precisa desde el suelo. Este método es fundamental para la creación de modelos topográficos detallados.",
	},
	{
		id: "daypo-cgv-2_048",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"Qué se necesita corregir al trabajar con imágenes realistas (ortofotos) en la representación del terreno?",
		options: [
			"A. Zonas ocultas y sombras.",
			"B. Distorsión perspectiva, distorsión de la lente y zonas ocultas.",
			"C. Solo la distorsión perspectiva.",
			"D. Solo la distorsión de la lente.",
		],
		correctAnswer: "b",
		explanation:
			"Al trabajar con ortofotos, es crucial corregir la distorsión perspectiva, la distorsión de la lente y las zonas ocultas. Estas correcciones aseguran que las imágenes representen con precisión la realidad del terreno, lo que es esencial para la creación de",
	},
	{
		id: "daypo-cgv-2_049",
		examId: "daypo-cgv-2",
		topic: "modelado",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes métodos se considera indirecto para la obtención de la geometría del terreno?",
		options: [
			"A. Restitución fotogramétrica.",
			"B. Digitalización de planos.",
			"C. Altimetría láser.",
			"D. GPS.",
		],
		correctAnswer: "a",
		explanation:
			"La restitución fotogramétrica es un método indirecto que utiliza imágenes del mismo terreno desde diferentes ángulos para reconstruir la geometría del terreno. Este método es útil cuando no se puede acceder directamente al terreno o cuando se requiere una",
	},
	{
		id: "daypo-cgv-2_050",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question: "¿Qué es el recorte en el contexto de gráficos por computadora?",
		options: [
			"A. Ajustar el color de los objetos en la pantalla.",
			"B. Aumentar la calidad de los objetos proyectados.",
			"C. Eliminar todos los objetos de la escena.",
			"D. Seleccionar objetos dentro del volumen de vista.",
		],
		correctAnswer: "d",
		explanation:
			"El recorte es un proceso que consiste en seleccionar los objetos o partes de objetos que se encuentran dentro de un área de visualización específica, conocida como rectángulo de recorte. Este proceso busca mejorar la eficiencia al evitar el procesamiento",
	},
	{
		id: "daypo-cgv-2_051",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Cómo se determina si un punto está dentro del rectángulo de recorte?",
		options: [
			"A. Si x < xmin y y < ymin.",
			"B. Si x > xmax y y > ymax.",
			"C. Si xmin < x < xmax y ymin < y < ymax.",
			"D. Si x = xmin o y = ymin.",
		],
		correctAnswer: "c",
		explanation:
			"Un punto (x, y) se considera que está dentro del rectángulo de recorte si sus coordenadas cumplen con las condiciones xmin < x < xmax y ymin < y < ymax. Esto significa que el punto debe estar dentro de los límites definidos por las coordenadas del rectáng",
	},
	{
		id: "daypo-cgv-2_052",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Qué sucede si ambos vértices de una línea están fuera del rectángulo de recorte?",
		options: [
			"A. Se pinta solo la parte que está fuera del rectángulo.",
			"B. Siempre se pinta la línea completa.",
			"C. Podría no pintarse nada.",
			"D. Se ignora la línea completamente.",
		],
		correctAnswer: "c",
		explanation:
			"Si ambos vértices de una línea están fuera del rectángulo de recorte, puede que no se pinte nada, ya que no hay intersección con el área visible. Sin embargo, es posible que se necesite evaluar si hay alguna parte de la línea que intersecte el rectángulo,",
	},
	{
		id: "daypo-cgv-2_053",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Qué método se utiliza para etiquetar los vértices en el proceso de recorte?",
		options: [
			"A. Se utiliza un código de 4 bits para etiquetar los vértices.",
			"B. No se etiquetan los vértices en absoluto.",
			"C. Se utiliza un código de 2 bits para etiquetar los vértices.",
			"D. Se utilizan colores para identificar los vértices.",
		],
		correctAnswer: "a",
		explanation:
			"En el proceso de recorte, se etiquetan los vértices de la zona de recorte utilizando un código de 4 bits. Esto permite identificar en qué zona se encuentra cada vértice en relación con los bordes del rectángulo de recorte, facilitando el proceso de determ",
	},
	{
		id: "daypo-cgv-2_054",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Qué indica que la operación AND de los vértices es distinta de 0?",
		options: [
			"A. La operación AND no tiene relevancia en este contexto.",
			"B. La línea no necesita ser recortada.",
			"C. Ambos vértices están a un lado de uno de los bordes.",
			"D. Ambos vértices están en lados opuestos del borde.",
		],
		correctAnswer: "c",
		explanation:
			"Cuando la operación AND de los vértices es distinta de 0, significa que ambos vértices están ubicados en el mismo lado de uno de los bordes del rectángulo de recorte. Esto es crucial para determinar cómo se recortará la línea, ya que si ambos vértices est",
	},
	{
		id: "daypo-cgv-2_055",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Qué se necesita para calcular el valor de t en la intersección entre la línea y el borde?",
		options: [
			"A. El área del rectángulo de recorte.",
			"B. Solo el punto P0 de la línea.",
			"C. El vector normal al borde y la línea definida por P0 y P1.",
			"D. Los ángulos de los vértices del polígono.",
		],
		correctAnswer: "c",
		explanation:
			"Para calcular el valor de t, se necesita el vector normal al borde del rectángulo de recorte (Ni) y la línea que se quiere recortar, que está definida por los puntos P0 y P1. El valor de t se obtiene al despejarlo en la ecuación que relaciona estos elemen",
	},
	{
		id: "daypo-cgv-2_056",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question: "¿Qué significa que P(t) esté dentro del rectángulo de recorte?",
		options: [
			"A. El producto escalar es negativo.",
			"B. El producto escalar es positivo.",
			"C. P(t) está fuera del rectángulo de recorte.",
			"D. P(t) está en el borde del rectángulo.",
		],
		correctAnswer: "a",
		explanation:
			"Si P(t) está dentro del rectángulo de recorte, el producto escalar de los vectores Ni y P(t) - PEi es negativo. Esto indica que el punto P(t) se encuentra en el semiplano interior del borde, lo que es importante para determinar cómo se recortará la línea",
	},
	{
		id: "daypo-cgv-2_057",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito del algoritmo mencionado para el recorte de polígonos?",
		options: [
			"A. Calcular el área total del polígono.",
			"B. Determinar la cantidad de vértices en el polígono original.",
			"C. Recortar el polígono con un borde en cada paso.",
			"D. Crear un nuevo polígono sin bordes.",
		],
		correctAnswer: "c",
		explanation:
			"El algoritmo mencionado utiliza la técnica de divide y vencerás para recortar un polígono con un borde en cada paso. Su propósito es examinar cada arista del polígono y determinar cómo se intersecta con el borde de recorte, añadiendo los vértices necesari",
	},
	{
		id: "daypo-cgv-2_058",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question: "¿Qué ocurre en el Caso 1 del proceso de recorte mencionado?",
		options: [
			"A. Se calcula la intersección con otros elementos.",
			"B. Se eliminan del modelo.",
			"C. Se ignoran completamente.",
			"D. Se añaden a una lista.",
		],
		correctAnswer: "d",
		explanation:
			"En el Caso 1, si ambos elementos están dentro del volumen de vista, se añaden a una lista. Esto es un paso básico en el proceso de recorte, donde se considera que los elementos que están completamente dentro son relevantes y deben ser procesados.",
	},
	{
		id: "daypo-cgv-2_059",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la principal diferencia entre el recorte 2D y el recorte 3D?",
		options: [
			"A. El volumen de vista en 3D puede ser complejo y no requiere ecuaciones sencillas.",
			"B. Ambos recortes utilizan el mismo tipo de ecuaciones.",
			"C. El recorte 3D no requiere intersecciones.",
			"D. El recorte 2D es más costoso que el 3D.",
		],
		correctAnswer: "a",
		explanation:
			"La principal diferencia es que en el recorte 3D, el volumen de vista no tiene que tener ecuaciones sencillas, ya que se puede observar el modelo desde cualquier punto. Esto complica las ecuaciones del volumen de vista y aumenta el coste de calcular las in",
	},
	{
		id: "daypo-cgv-2_060",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Qué se utiliza para normalizar el volumen de la vista en el recorte 3D?",
		options: [
			"A. Un conjunto de ecuaciones simples.",
			"B. Un algoritmo de recorte 2D.",
			"C. Una matriz de normalización.",
			"D. Un sistema de coordenadas 2D.",
		],
		correctAnswer: "c",
		explanation:
			"Para normalizar el volumen de la vista en el recorte 3D, se utiliza una matriz de normalización. Dependiendo del tipo de proyección, se emplea Npar para proyección paralela y Nper para proyección perspectiva. Esta normalización es crucial para simplificar",
	},
	{
		id: "daypo-cgv-2_061",
		examId: "daypo-cgv-2",
		topic: "recorte",
		type: "mc",
		points: 1,
		question:
			"¿Cuántos bits se utilizan para la definición de zonas en el algoritmo de recorte 3D?",
		options: ["A. 4 bits.", "B. 2 bits.", "C. 6 bits.", "D. 8 bits."],
		correctAnswer: "c",
		explanation:
			"Se utilizan 6 bits para la definición de zonas, lo que permite dividir el espacio en 27 regiones. Esta segmentación es parte del proceso iterativo que ayuda a gestionar las intersecciones y el etiquetado de los objetos en el volumen de vista.",
	},
	{
		id: "daypo-cgv-2_062",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el objetivo principal de la detección de superficie visible en 3D?",
		options: [
			"A. Calcular el volumen total de la escena",
			"B. Crear un modelo 3D de todos los objetos",
			"C. Eliminar todos los objetos que no son visibles",
			"D. Determinar qué líneas o superficies son visibles de un objeto",
		],
		correctAnswer: "d",
		explanation:
			"El objetivo principal de la detección de superficie visible es determinar qué líneas o superficies de un objeto son visibles desde un volumen de vista, buscando un equilibrio entre realismo y eficiencia. Esto es crucial en gráficos por computadora para re",
	},
	{
		id: "daypo-cgv-2_063",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica se utiliza para eliminar la posibilidad de solapamiento entre objetos en la detección de superficie visible?",
		options: [
			"A. Interpolación",
			"B. Extents y Bounding Volumes",
			"C. Rasterización",
			"D. Culling",
		],
		correctAnswer: "b",
		explanation:
			"La técnica utilizada para eliminar la posibilidad de solapamiento entre objetos es el uso de Extents y Bounding Volumes. Esta técnica implica rodear objetos complejos con un objeto simple y estudiar el solapamiento, lo que permite evitar comprobaciones in",
	},
	{
		id: "daypo-cgv-2_064",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "En el proceso de Culling, ¿qué se asume sobre los objetos?",
		options: [
			"A. AQue son objetos huecos",
			"B. Que son poliedros sólidos",
			"C. Que son esferas",
			"D. Que son planos bidimensionales",
		],
		correctAnswer: "b",
		explanation:
			"En el proceso de Culling se asume que los objetos son poliedros sólidos, lo que significa que no están huecos. Esto permite eliminar las caras que quedan ocultas detrás de otros objetos, optimizando el proceso de renderizado al reducir el número de superf",
	},
	{
		id: "daypo-cgv-2_065",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué optimización se puede hacer si el punto de vista está en el eje z mirando al origen?",
		options: [
			"A. Comprobar solo el signo de la componente x del vector normal",
			"B. Eliminar todas las caras sin comprobaciones",
			"C. Comprobar todas las componentes del vector normal",
			"D. Asumir que todas las caras son visibles",
		],
		correctAnswer: "a",
		explanation:
			"Si el punto de vista está en el eje z mirando al origen, se puede optimizar el proceso de Culling comprobando solo el signo de la componente x del vector normal. Esto simplifica las comprobaciones necesarias, ya que permite determinar rápidamente si una c",
	},
	{
		id: "daypo-cgv-2_066",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Cuál es el objetivo principal del algoritmo del pintor?",
		options: [
			"A. Pintar los objetos del más alejado al más cercano a la cámara.",
			"B. Eliminar los objetos que no son visibles desde la cámara.",
			"C. Pintar los objetos del más cercano al más alejado a la cámara.",
			"D. Ordenar los objetos por su color antes de pintarlos.",
		],
		correctAnswer: "a",
		explanation:
			"El algoritmo del pintor tiene como objetivo pintar los objetos en una escena 3D desde el más alejado al más cercano a la cámara. Esto es crucial para evitar problemas de solapamiento de polígonos y asegurar que los objetos más cercanos se dibujen correcta",
	},
	{
		id: "daypo-cgv-2_067",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué problema principal enfrenta el algoritmo del pintor?",
		options: [
			"A. El solapamiento de los polígonos y el criterio para escoger el más alejado.",
			"B. La cantidad de colores que se pueden usar en la escena.",
			"C. La velocidad de procesamiento de los objetos.",
			"D. La resolución de la pantalla donde se muestra la escena.",
		],
		correctAnswer: "a",
		explanation:
			"El algoritmo del pintor enfrenta el problema del solapamiento de polígonos, donde es necesario determinar cuál objeto es más alejado y cómo resolver ambigüedades causadas por polígonos que se superponen. Esto es fundamental para garantizar que la represen",
	},
	{
		id: "daypo-cgv-2_068",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué se utiliza para determinar qué objeto es visible en cada píxel?",
		options: [
			"A. Buffers de textura y de sombra.",
			"B. Buffers de datos y de control.",
			"C. Buffers de audio y de video.",
			"D. Buffers de color y de profundidad.",
		],
		correctAnswer: "d",
		explanation:
			"Para determinar qué objeto es visible en cada píxel, se utilizan dos buffers: el buffer de color, que almacena el color de cada píxel, y el buffer de profundidad, que almacena la posición z del objeto más cercano. Esto permite realizar comparaciones y dec",
	},
	{
		id: "daypo-cgv-2_069",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué se hace si se detecta que un polígono P oscurece a otro polígono Q?",
		options: [
			"A. Se pintan ambos polígonos al mismo tiempo.",
			"B. Se ignora el polígono P y se continúa con Q.",
			"C. Se cambian los roles y se repite el proceso de prueba.",
			"D. Se elimina el polígono Q de la escena.",
		],
		correctAnswer: "c",
		explanation:
			"Si se detecta que el polígono P oscurece a Q, se cambian los roles de los polígonos y se repite el proceso de prueba para determinar si realmente hay un solapamiento. Esto es parte del proceso de resolución de ambigüedades en el algoritmo de ordenación en",
	},
	{
		id: "daypo-cgv-2_070",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es una de las ventajas del algoritmo mencionado en el texto?",
		options: [
			"A. No provoca aliasing.",
			"B. Permite realizar efectos de superficies transparentes.",
			"C. Requiere menos memoria de buffer.",
			"D. No requiere que los objetos sean polígonos.",
		],
		correctAnswer: "d",
		explanation:
			"El algoritmo mencionado tiene la ventaja de que no requiere que los objetos sean polígonos, lo que permite una mayor flexibilidad en la representación de diferentes formas y estructuras en el espacio 3D. Esto significa que se pueden incluir objetos comple",
	},
	{
		id: "daypo-cgv-2_071",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué se utiliza para calcular el valor z de cada píxel cuando se tiene el valor z de los vértices?",
		options: [
			"A. Listas enlazadas de datos de superficies.",
			"B. Interpolación.",
			"C. Despejar la ecuación del plano.",
			"D. Árbol de división binaria del espacio.",
		],
		correctAnswer: "b",
		explanation:
			"Cuando se tiene el valor z de los vértices, se utiliza la interpolación para calcular el valor z de cada píxel. La interpolación permite estimar valores intermedios basándose en los valores conocidos de los vértices, lo que es fundamental en el proceso de",
	},
	{
		id: "daypo-cgv-2_072",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Cuál es una desventaja del algoritmo mencionado en el texto?",
		options: [
			"A. No es eficiente para grupos estáticos de objetos.",
			"B. No permite la subdivisión de objetos.",
			"C. No permite el promediado de áreas.",
			"D. Requiere el doble de memoria de buffer.",
		],
		correctAnswer: "d",
		explanation:
			"Una de las desventajas del algoritmo es que requiere el doble de memoria de buffer. Esto significa que, aunque el algoritmo puede ofrecer ventajas en términos de calidad de renderizado y flexibilidad, también implica un mayor consumo de recursos, lo que p",
	},
	{
		id: "daypo-cgv-2_073",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué estructura se utiliza para determinar el orden de visibilidad en el algoritmo?",
		options: [
			"A. Lista enlazada de datos de superficies.",
			"B. Árbol de división binaria del espacio.",
			"C. Árbol de decisión.",
			"D. Estructura de datos en forma de tabla.",
		],
		correctAnswer: "b",
		explanation:
			"El algoritmo utiliza una estructura en forma de árbol, específicamente un árbol de división binaria del espacio, para determinar el orden de visibilidad. Esta estructura permite organizar los objetos de manera que se pueda calcular la visibilidad de un gr",
	},
	{
		id: "daypo-cgv-2_074",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el primer paso para equilibrar el árbol en el proceso de dibujado de objetos?",
		options: [
			"A. Pintar el objeto del nodo",
			"B. Generar la tabla de aristas",
			"C. Dibujar el subárbol izquierdo",
			"D. Definir el punto de vista",
		],
		correctAnswer: "d",
		explanation:
			"El primer paso es definir el punto de vista. Esto es crucial porque determina cómo se dibujarán los nodos del árbol, ya que se pinta primero lo que queda al otro lado del punto de vista.",
	},
	{
		id: "daypo-cgv-2_075",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué se utiliza para determinar qué lado se está mirando al procesar los nodos del árbol?",
		options: [
			"A. La suma de vectores",
			"B. El producto escalar",
			"C. La intersección de líneas",
			"D. La distancia euclidiana",
		],
		correctAnswer: "b",
		explanation:
			"Se utiliza el producto escalar para determinar qué lado se está mirando. Esto es importante para decidir el orden en que se pintan los nodos y sus subárboles.",
	},
	{
		id: "daypo-cgv-2_076",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es una ventaja del método de pintado de atrás hacia adelante?",
		options: [
			"A. Menor complejidad algorítmica",
			"B. Mayor velocidad de procesamiento",
			"C. Ahorro de memoria",
			"D. Reducción de errores de visualización",
		],
		correctAnswer: "c",
		explanation:
			"Una ventaja es el ahorro de memoria, ya que se pintan las figuras de atrás hacia adelante, lo que permite manejar la transparencia de los objetos que se superponen.",
	},
	{
		id: "daypo-cgv-2_077",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué se necesita antes de ejecutar el algoritmo de barrido?",
		options: [
			"A. Tabla de sombras y tabla de reflejos",
			"B. Tabla de texturas y tabla de luces",
			"C. Tabla de vértices y tabla de colores",
			"D. Tabla de aristas y tabla de polígonos",
		],
		correctAnswer: "d",
		explanation:
			"Antes de ejecutar el algoritmo, se necesitan dos tablas: la tabla de aristas y la tabla de polígonos. Estas tablas contienen la información necesaria para procesar los objetos correctamente durante el barrido.",
	},
	{
		id: "daypo-cgv-2_078",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué se modifica en cada línea de barrido durante el proceso?",
		options: [
			"A. La tabla de colores",
			"B. La tabla de aristas activas",
			"C. La tabla de polígonos",
			"D. La tabla de vértices",
		],
		correctAnswer: "b",
		explanation:
			"Se modifica la tabla de aristas activas, que contiene las aristas que cruzan la línea de barrido. Esto permite actualizar la información sobre qué polígonos están siendo procesados en cada paso del barrido.",
	},
	{
		id: "daypo-cgv-2_079",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el principal problema que enfrenta el algoritmo mencionado cuando las superficies se solapan?",
		options: [
			"A. Las superficies entran unas dentro de otras o se solapan cíclicamente.",
			"B. Los objetos son siempre de un solo color.",
			"C. Las superficies son siempre planas y no se intersectan.",
			"D. Las superficies son siempre rectangulares.",
		],
		correctAnswer: "a",
		explanation:
			"El algoritmo tiene problemas cuando las superficies entran unas dentro de otras o se solapan cíclicamente. Esto puede complicar la identificación de qué figura se debe pintar, ya que la relación espacial entre los objetos se vuelve confusa.",
	},
	{
		id: "daypo-cgv-2_080",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Qué estrategia sigue el algoritmo de Warnock para subdividir áreas?",
		options: [
			"A. Divide y vencerás.",
			"B. Divide en dos partes iguales y las pinta simultáneamente.",
			"C. Primero pinta todos los objetos y luego los divide.",
			"D. No utiliza ninguna estrategia de división.",
		],
		correctAnswer: "a",
		explanation:
			"El algoritmo de Warnock sigue una estrategia de divide y vencerás, donde se subdivide la ventana de proyección en partes más pequeñas para facilitar el proceso de pintura de los objetos en cada parte.",
	},
	{
		id: "daypo-cgv-2_081",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Cuándo se detiene la subdivisión en el algoritmo de Warnock?",
		options: [
			"A. Cuando se han realizado 10 subdivisiones.",
			"B. Cuando se cumple uno de los cinco criterios o el área tiene el tamaño de un píxel.",
			"C. Cuando el área es más grande que un cuadrado de 10 píxeles.",
			"D. Cuando todos los polígonos han sido pintados.",
		],
		correctAnswer: "b",
		explanation:
			"La subdivisión se detiene cuando se cumple uno de los cinco criterios establecidos, como cuando hay un solo polígono en un área o cuando el área tiene el tamaño de un píxel. Esto asegura que el proceso sea eficiente y que no se realicen subdivisiones inne",
	},
	{
		id: "daypo-cgv-2_082",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la ventaja del algoritmo que divide la ventana de proyección mediante los bordes de los polígonos?",
		options: [
			"A. Realiza menos subdivisiones.",
			"B. Funciona mejor con muchos objetos complejos.",
			"C. Es más fácil de implementar que otros algoritmos.",
			"D. No requiere un algoritmo de recorte.",
		],
		correctAnswer: "a",
		explanation:
			"La ventaja de este algoritmo es que realiza menos subdivisiones, lo que puede ser más eficiente en situaciones donde hay pocos objetos y su contorno es sencillo. Esto permite un procesamiento más rápido y menos complejidad en la gestión de los objetos.",
	},
	{
		id: "daypo-cgv-2_083",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué son los octrees en el contexto del algoritmo descrito?",
		options: [
			"A. Un algoritmo que solo funciona en 2D.",
			"B. Un método para pintar objetos sin subdividir el espacio.",
			"C. Una lista de polígonos ordenados por color.",
			"D. Una división regular y recursiva en 8 cajas.",
		],
		correctAnswer: "d",
		explanation:
			"Los octrees son una estructura de datos que divide el espacio 3D de manera regular y recursiva en 8 cajas. Esto permite organizar y almacenar objetos de manera eficiente, facilitando el proceso de renderizado al ordenar los octantes por profundidad de vis",
	},
	{
		id: "daypo-cgv-2_084",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué representan los nodos del árbol en el contexto descrito?",
		options: [
			"A. Celdas que no tienen relación con el objeto.",
			"B. Celdas que pueden estar dentro, fuera o parcialmente dentro del objeto.",
			"C. Celdas que solo están fuera del objeto.",
			"D. Solo celdas que están completamente dentro del objeto.",
		],
		correctAnswer: "b",
		explanation:
			"Los nodos del árbol representan celdas que pueden estar en diferentes estados respecto al objeto: totalmente dentro, fuera o parcialmente dentro. Esta representación es fundamental para la subdivisión y el análisis del espacio en el que se trabaja.",
	},
	{
		id: "daypo-cgv-2_085",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué sucede cuando un nodo está parcialmente dentro del objeto?",
		options: [
			"A. ¿Qué sucede cuando un nodo está parcialmente dentro del objeto?",
			"B. Se ignora y no se procesa.",
			"C. Se subdivide recursivamente.",
			"D. Se elimina del árbol.",
		],
		correctAnswer: "c",
		explanation:
			"Cuando un nodo está parcialmente dentro del objeto, se subdivide recursivamente. Esto permite un análisis más detallado del espacio y ayuda a determinar el porcentaje de ocupación de cada celda, lo que es crucial para la representación y manipulación de d",
	},
	{
		id: "daypo-cgv-2_086",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito de registrar el porcentaje de ocupación en cada nodo?",
		options: [
			"A. Determinar el color de cada celda en el espacio de imagen.",
			"B. Asignar un valor aleatorio a cada celda.",
			"C. Evaluar cuán lleno está cada espacio en relación con el objeto.",
			"D. Calcular la distancia entre nodos en el árbol.",
		],
		correctAnswer: "c",
		explanation:
			"Registrar el porcentaje de ocupación en cada nodo permite evaluar cuán lleno está cada espacio en relación con el objeto que se está modelando. Esta información es esencial para optimizar el procesamiento y la representación gráfica, ya que ayuda a decidi",
	},
	{
		id: "daypo-cgv-2_087",
		examId: "daypo-cgv-2",
		topic: "superficie-visible",
		type: "mc",
		points: 1,
		question: "¿Qué métodos se mencionan en el espacio de imagen?",
		options: [
			"A. Solo líneas de barrido.",
			"B. Detección y octrees.",
			"C. Subdivisión de áreas y detección de objetos.",
			"D. Líneas de barrido y subdivisión de áreas.",
		],
		correctAnswer: "d",
		explanation:
			"En el espacio de imagen, se utilizan métodos como líneas de barrido y subdivisión de áreas. Estos métodos son fundamentales para el procesamiento de imágenes y permiten una representación eficiente de los datos visuales, facilitando tareas como la detecci",
	},
	{
		id: "daypo-cgv-2_088",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es la principal diferencia entre una distribución uniforme y una logarítmica de niveles de intensidad en luz monocroma?",
		options: [
			"A. La distribución uniforme utiliza un incremento porcentual y la logarítmica usa un incremento absoluto en intensidad.",
			"B. La distribución uniforme reparte los niveles de intensidad de forma equitativa, mientras que la logarítmica incrementa la intensidad en porcentajes iguales consecutivos.",
			"C. La distribución uniforme afecta solo el color, y la logarítmica solo afecta el brillo.",
			"D. La distribución uniforme se usa solo para luz blanca y la logarítmica solo para colores.",
		],
		correctAnswer: "b",
		explanation:
			"La distribución uniforme reparte la intensidad equitativamente pero el ojo no percibe bien los cambios, mientras que la logarítmica mantiene incrementos porcentuales constantes, adaptándose mejor a la percepción humana.",
	},
	{
		id: "daypo-cgv-2_089",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica mejora la iluminación en imágenes digitales tomando múltiples exposiciones para simular el ojo humano?",
		options: [
			"A. Corrección gamma.",
			"B. Halftoning.",
			"C. High Dynamic Range (HDR).",
			"D. Alpha Blending.",
		],
		correctAnswer: "c",
		explanation:
			"El HDR combina varias exposiciones para crear imágenes con valores proporcionales a la irradiación real, imitando cómo el ojo humano percibe la luz.",
	},
	{
		id: "daypo-cgv-2_090",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"En el modelo de reflexión de Phong, ¿cuál es la interacción que depende de la posición del observador?",
		options: [
			"A. La emisión propia de la fuente de luz.",
			"B. La reflexión difusa.",
			"C. La reflexión especular.",
			"D. La reflexión ambiente.",
		],
		correctAnswer: "c",
		explanation:
			"La reflexión especular depende del ángulo entre el observador y el rayo reflejado, variando con la posición del observador.",
	},
	{
		id: "daypo-cgv-2_091",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué tipo de superficie se caracteriza por reflejar la luz en un ángulo igual al ángulo de incidencia?",
		options: ["A. Translúcida.", "B. Difusa.", "C. Opaca.", "D. Especular."],
		correctAnswer: "d",
		explanation:
			"Las superficies especulares reflejan la mayoría de la luz en el ángulo de reflexión igual al de incidencia, como en los espejos.",
	},
	{
		id: "daypo-cgv-2_092",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál de los siguientes métodos de sombreado de polígonos proporciona un gradiente suave y evita las bandas Mach?",
		options: [
			"A. Sombreado de Textura directa.",
			"B. Sombreado plano o constante.",
			"C. Sombreado interpolativo o Gouraud.",
			"D. Sombreado Phong.",
		],
		correctAnswer: "d",
		explanation:
			"El sombreado Phong interpola normales para obtener un sombreado más suave y prácticamente elimina las bandas Mach.",
	},
	{
		id: "daypo-cgv-2_093",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué es la umb ra en el contexto de sombras en computación gráfica?",
		options: [
			"A. El área que recibe luz parcialmente bloqueada.",
			"B. Una técnica para mapear texturas en polígonos.",
			"C. La zona totalmente oculta a las fuentes de luz.",
			"D. La zona que recibe luz directa sin obstrucciones.",
		],
		correctAnswer: "c",
		explanation:
			"La umbra es la parte de la sombra donde ninguna luz de la fuente llega, está totalmente oscura.",
	},
	{
		id: "daypo-cgv-2_094",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué técnica de iluminación global calcula la tasa de energía radiante que sale de superficies perfectamente difusas?",
		options: [
			"A. Alpha Blending.",
			"B. Corrección gamma.",
			"C. Radiosidad.",
			"D. Ray Tracing.",
		],
		correctAnswer: "c",
		explanation:
			"La radiosidad calcula energía emitida y reflejada en superficies difusas, independiente del punto de vista.",
	},
	{
		id: "daypo-cgv-2_095",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es el propósito principal del mapeado de texturas en la computación gráfica?",
		options: [
			"A. Calcular la refracción en superficies transparentes.",
			"B. Generar sombras duras para objetos 3D.",
			"C. Interpolar normales para sombreado suave.",
			"D. Añadir realismo al trasladar una imagen 2D a una superficie 3D.",
		],
		correctAnswer: "d",
		explanation:
			"El mapeado de texturas vincula coordenadas 2D de una imagen con superficies 3D para simular detalles y mejorar realismo visual.",
	},
	{
		id: "daypo-cgv-2_096",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Qué característica define a un color en términos de su tono, saturación y brillo?",
		options: [
			"A. El color es una banda del espectro electromagnético con esas tres propiedades perceptivas.",
			"B. El color depende exclusivamente de la intensidad de la luz blanca.",
			"C. El color sólo se define por la saturación y no tiene relación con el brillo.",
			"D. El color es independiente de la percepción del observador.",
		],
		correctAnswer: "a",
		explanation:
			"El color se define por tono (tipo), saturación (pureza) y brillo (intensidad luminosa), que están relacionados con cómo se percibe la luz.",
	},
	{
		id: "daypo-cgv-2_097",
		examId: "daypo-cgv-2",
		topic: "iluminacion",
		type: "mc",
		points: 1,
		question:
			"¿Cómo define la corrección gamma la apariencia de una imagen en un dispositivo de salida?",
		options: [
			"A. Reduce el color a escala de grises para evitar errores de pantalla.",
			"B. Convierte imágenes RGB en el modelo HSV",
			"C. Aumenta el contraste sin alterar la luminosidad.",
			"D. Compensa el gamma del dispositivo para mostrar la imagen con luminosidad adecuada.",
		],
		correctAnswer: "d",
		explanation:
			"La corrección gamma ajusta la luminosidad de la imagen para compensar las características no lineales del dispositivo y mostrar el original correctamente.",
	},
	{
		id: "daypo-cgv-2_098",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question: "¿Qué abarca principalmente la computación gráfica?",
		options: [
			"A. Desarrollo de software para bases de datos y redes informáticas.",
			"B. La creación exclusiva de gráficos vectoriales para páginas web.",
			"C. El análisis estadístico de grandes volúmenes de datos sin representación gráfica.",
			"D. La generación, manipulación y visualización de gráficos a partir de estructuras 2D y 3D, incluyendo modelado y animación.",
		],
		correctAnswer: "d",
		explanation:
			"La computación gráfica se enfoca en crear y manipular gráficos 2D y 3D, además de aspectos como modelado, texturas, y animación visual.",
	},
	{
		id: "daypo-cgv-2_099",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es una de las diferencias clave entre un monitor CRT y un monitor LCD?",
		options: [
			"A. El CRT es más barato y usa pantallas táctiles, mientras que el LCD no.",
			"B. El CRT utiliza un tubo de rayos catódicos y barrido de electrones; el LCD controla la emisión de luz y tiene resolución fija.",
			"C. El CRT usa tecnología digital y el LCD tecnología analógica.",
			"D. El CRT tiene resolución fija y es más ligero que el LCD.",
		],
		correctAnswer: "b",
		explanation:
			"Los monitores CRT usan un tubo con un haz electrónico para crear la imagen con barridos, mientras que los LCD manejan la luz directamente con píxeles fijos.",
	},
	{
		id: "daypo-cgv-2_100",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué función desempeña una tarjeta gráfica en un sistema de computación gráfica?",
		options: [
			"A. Controla la impresión y escaneo de gráficos en una impresora láser.",
			"B. Es un dispositivo de entrada utilizado para controlar la posición del cursor.",
			"C. Imprime imágenes digitales sobre papel mediante impulsos eléctricos.",
			"D. Gestiona un hardware específico procesando gráficos en paralelo sobre un pipeline dedicado.",
		],
		correctAnswer: "d",
		explanation:
			"Las tarjetas gráficas procesan los datos gráficos usando un pipeline paralelo para renderizar imágenes en tiempo real.",
	},
	{
		id: "daypo-cgv-2_101",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es una característica principal de la realidad aumentada en computación gráfica?",
		options: [
			"A. Superponer imágenes generadas digitalmente sobre imágenes reales visibles a través de dispositivos como gafas transparentes.",
			"B. Generar imágenes digitales sin ningún vínculo con el entorno real del usuario.",
			"C. Sustituir completamente la percepción visual del usuario por un entorno sintético.",
			"D. Usar exclusivamente cascos de RV para inmersión total.",
		],
		correctAnswer: "a",
		explanation:
			"La realidad aumentada mezcla imágenes digitales con el mundo real, generalmente mediante gafas que proyectan información sobre el entorno.",
	},
	{
		id: "daypo-cgv-2_102",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			'¿Cuál es la función principal del "Modelo" en el marco conceptual de un sistema de computación gráfica?',
		options: [
			"A. Crear o modificar el modelo en respuesta a eventos y entradas del usuario.",
			"B. Contener todas las primitivas gráficas a visualizar, con sus atributos, conectividad y posicionamiento.",
			"C. Renderizar la imagen final utilizando técnicas de iluminación y sombreado.",
			"D. Gestionar los dispositivos de entrada y salida del sistema gráfico.",
		],
		correctAnswer: "b",
		explanation:
			"El Modelo almacena las primitivas gráficas, sus propiedades y relaciones, base para la visualización posterior.",
	},
	{
		id: "daypo-cgv-2_103",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Qué problema de hardware gráfico fue mitigado gracias a las GPUs modernas?",
		options: [
			"A. La computación intensiva requerida para el procesamiento gráfico en tiempo real.",
			"B. El alto costo de fabricación de monitores CRT.",
			"C. La complejidad de la estructura de datos en programas de usuario.",
			"D. La falta de portabilidad de las bibliotecas de desarrollo gráfico.",
		],
		correctAnswer: "a",
		explanation:
			"Las GPUs permiten procesamiento paralelo intensivo, reduciendo el problema computacional en gráficos en tiempo real.",
	},
	{
		id: "daypo-cgv-2_104",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			"¿Cuál es un dispositivo de entrada común en sistemas de computación gráfica?",
		options: [
			"A. El casco de RV, utilizado exclusivamente para salida de vídeo.",
			"B. La impresora, para producir copias físicas de imágenes digitales.",
			"C. El ratón, para interactuar y modificar modelos gráficos.",
			"D. El monitor CRT, para mostrar imágenes generadas.",
		],
		correctAnswer: "c",
		explanation:
			"El ratón es un dispositivo de entrada común usado para controlar y modificar modelos en computación gráfica.",
	},
	{
		id: "daypo-cgv-2_105",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			'¿Qué caracteriza a los dispositivos de salida llamados "cuevas" en realidad virtual?',
		options: [
			"A. Son habitaciones con paredes que actúan como ventanas de visualización, ofreciendo inmersión total.",
			"B. Son gafas livianas que muestran imágenes sin impedir la movilidad del usuario.",
			"C. Dispositivos portátiles que proyectan imágenes holográficas en el entorno.",
			"D. Casco con visualización para cada ojo sin soporte espacial del entorno físico.",
		],
		correctAnswer: "a",
		explanation:
			"Las cuevas son habitaciones donde las paredes muestran imágenes envolventes, generando alta inmersión visual.",
	},
	{
		id: "daypo-cgv-2_106",
		examId: "daypo-cgv-2",
		topic: "dibujo",
		type: "mc",
		points: 1,
		question:
			'¿Qué papel juega el "Sistema gráfico" dentro de un sistema de computación gráfica?',
		options: [
			"A. Gestiona la visualización y el proceso de renderizado de la imagen final.",
			"B. Recolecta datos de entrada y modifica el modelo en respuesta a eventos.",
			"C. Controla los dispositivos físicos de entrada como teclado y ratón.",
			"D. Desarrolla el modelo geométrico y las primitivas gráficas a utilizar.",
		],
		correctAnswer: "a",
		explanation:
			"El sistema gráfico se encarga del proceso de renderizado y de mostrar la imagen generada en pantalla o dispositivos de salida.",
	},
];
