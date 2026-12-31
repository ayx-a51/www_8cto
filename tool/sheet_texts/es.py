"""Los textos en español de las páginas de fichas. Véase ../sheet_pages.py."""

T = {
    "nav": "Fichas",
    "crumb": "Fichas para imprimir",
    "about": 'Del creador de <a href="{home}">8ctoMath</a>, una carrera de cálculo mental para niños en Google Play.',
    "more": "Más fichas",
    "noscript": "Las fichas se crean en tu navegador y necesitan JavaScript: actívalo para verlas. No se envía nada.",
    "print": "Imprimir",
    "privacy": "Privacidad", "logo": "Logotipo de 8ctoMath", "language": "Idioma: español",
    "tiles": {
        "pyramids": ("Pirámides de números", "Sumas y restas hasta 1000, con huecos y acertijos."),
        "clocks": ("Las horas del reloj", "Leer la hora, escribirla con palabras y dibujar las agujas."),
        "money": ("Contar dinero", "Euros, pesos mexicanos y dólares: contar, dar el cambio, dibujar monedas."),
        "tables": ("Tablas de multiplicar", "Elige las tablas: multiplicar, dividir, completar y rellenar el cuadro."),
        "card": ("Ficha de rincón o estación", "Un rincón de diez minutos sobre las tablas, con una hojita por alumno."),
    },
    "hub": {
        "title": "Fichas de matemáticas para imprimir, gratis y siempre nuevas | 8ctoMath",
        "desc": "Fichas de matemáticas para imprimir: pirámides de números, las horas, el dinero y las tablas de multiplicar. Nuevas en cada clic y con soluciones. Gratis.",
        "h1": "Fichas de matemáticas que no se acaban",
        "intro": "Elige un tema y un nivel, e imprime. Cada clic crea una ficha nueva, con las soluciones en una segunda página. Gratis, sin registro y sin dar tu correo.",
        "sections": [
            ("Cómo funciona", [
                "Abre un tema, elige un nivel y pulsa <strong>Nueva ficha</strong> hasta que salga una que te guste. Después, imprímela en A4 o en papel carta.",
                "Cada ficha lleva un número abajo a la derecha, y su página de soluciones lleva el mismo. Aunque imprimas diez fichas distintas para una clase, siempre sabrás qué soluciones son de cada una.",
                "Los ajustes y el número están en la dirección de la página. Guárdala en tus marcadores y volverá la misma ficha.",
            ]),
            ("Para casa y para la escuela", [
                "Puedes imprimir y fotocopiar las fichas para tu familia o tu clase. Se crean en tu propio navegador: la página no envía nada, no guarda nada y no tiene anuncios.",
                "¿Hay algún error o falta algún tema? Escribe a <a href=\"mailto:hi@8cto.net\">hi@8cto.net</a>.",
            ]),
        ],
    },
    "pyramids": {
        "title": "Pirámides de números para imprimir, gratis y con soluciones | 8ctoMath",
        "desc": "Pirámides numéricas para imprimir en seis niveles: sumas hasta 10, huecos hasta 1000 y acertijos. Cada clic crea una ficha nueva con soluciones. Gratis.",
        "h1": "Pirámides de números para imprimir",
        "intro": "En una pirámide de números, cada bloque es la suma de los dos bloques que tiene debajo. Elige un nivel, crea una ficha e imprímela, con soluciones o sin ellas.",
        "sections": [
            ("Cómo se resuelve", [
                "Se suman dos números vecinos y el resultado va en el bloque de encima: sobre el 3 y el 4 va el 7.",
                "Lo interesante empieza cuando faltan bloques. Si un 12 se apoya en un 5 y en un bloque vacío, ahí tiene que ir 12 − 5 = 7. Así, una sola pirámide sirve para practicar la suma hacia arriba y la resta hacia abajo.",
            ]),
            ("Los seis niveles", [[
                "<strong>Nivel 1:</strong> tres pisos, hasta 10, solo sumas.",
                "<strong>Nivel 2:</strong> tres pisos, hasta 20. Los huecos están en distintos sitios y algunos solo se resuelven restando.",
                "<strong>Nivel 3:</strong> cuatro pisos, hasta 100, solo sumas.",
                "<strong>Nivel 4:</strong> cuatro pisos, hasta 100, con huecos.",
                "<strong>Nivel 5:</strong> cuatro pisos, hasta 1000, con huecos.",
                "<strong>Nivel 6:</strong> tres pisos, hasta 100, en forma de acertijo. Solo se dan la cima y las dos esquinas de la base.",
            ], "Cada pirámide de estas fichas tiene una única solución. En los niveles 1 a 5 se encuentra bloque a bloque, sin adivinar."]),
            ("Para descubrir juntos", [[
                "En una pirámide de tres pisos, suma 1 al número del centro de la base. ¿Qué pasa con la cima? Aumenta en 2, porque el número del centro cuenta dos veces.",
                "Cambia de sitio dos números de la base. ¿La cima sigue igual?",
                "¿Cómo se resuelve el nivel 6? Resta las dos esquinas a la cima y calcula la mitad de lo que queda: es el número del centro de la base.",
            ]]),
        ],
    },
    "clocks": {
        "title": "Aprender las horas del reloj: fichas para imprimir y soluciones | 8ctoMath",
        "desc": "Fichas para aprender las horas: leer el reloj, dibujar las agujas o manecillas y escribir la hora con palabras. Cada clic crea una ficha nueva con soluciones.",
        "h1": "Las horas del reloj: fichas para imprimir",
        "intro": "Doce relojes por página, desde las horas en punto hasta el minuto exacto. Los niños leen la hora, la escriben con palabras o dibujan ellos mismos las agujas o manecillas.",
        "sections": [
            ("Cuatro ejercicios", [[
                "<strong>Leer la hora:</strong> escribirla con cifras, por ejemplo 3:30.",
                "<strong>Escribirla con palabras:</strong> «las tres y media». Este ejercicio llega hasta los pasos de cinco minutos.",
                "<strong>Dibujar las agujas:</strong> la hora está escrita y el reloj no tiene agujas.",
                "<strong>24 horas:</strong> escribir las dos horas que puede marcar un mismo reloj, por ejemplo 3:30 y 15:30.",
            ]]),
            ("Un buen orden", [
                "Primero las horas en punto, luego las medias horas y después los cuartos. Solo entonces llegan los pasos de cinco minutos, más fáciles para quien ya sabe contar de cinco en cinco. Leer minuto a minuto queda para el final.",
                "Al principio ayuda tapar la aguja larga. La corta ya dice mucho: justo después del 3, a medio camino del 4, casi en el 4.",
            ]),
            ("Dónde se equivocan los niños", [[
                "<strong>Confundir las agujas.</strong> La corta marca las horas; la larga, los minutos.",
                "<strong>Leer 4:50 en lugar de 3:50.</strong> A las cuatro menos diez, la aguja corta está casi en el 4, pero todavía no son las cuatro.",
                "<strong>Dibujar la aguja corta justo en el número.</strong> A las tres y media está exactamente entre el 3 y el 4. En estas fichas siempre está donde estaría en un reloj de verdad.",
            ], "Las soluciones dicen «las cuatro menos cuarto» y «las cuatro menos diez». En México y en buena parte de América se dice «cuarto para las cuatro» o «un cuarto para las cuatro», y «diez para las cuatro». Es igual de correcto."]),
        ],
    },
    "money": {
        "title": "Contar dinero: fichas con euros, pesos y dólares, con soluciones | 8ctoMath",
        "desc": "Fichas de monedas y billetes en euros, pesos mexicanos o dólares: contar dinero, calcular el cambio o vuelto y dibujar cantidades. Gratis y con soluciones.",
        "h1": "Contar dinero: fichas para imprimir",
        "intro": "Con euros, pesos mexicanos o dólares, en cuatro niveles. Los niños cuentan monedas y billetes, calculan el cambio o dibujan las monedas y los billetes que suman una cantidad.",
        "sections": [
            ("Tres ejercicios", [[
                "<strong>¿Cuánto hay?</strong> Sumar las monedas y los billetes del recuadro.",
                "<strong>El cambio (o el vuelto):</strong> un precio y el dinero con el que pagas. ¿Cuánto te devuelven?",
                "<strong>Dibujar el dinero:</strong> solo se da la cantidad. A menudo hay varias maneras; la página de soluciones muestra la que usa menos monedas y billetes.",
            ]]),
            ("Contar sin perderse", [
                "Empieza por el valor más grande y sigue de mayor a menor. Tacha cada moneda después de contarla.",
                "Para el cambio, es más fácil contar hacia adelante que restar. De 3,40 € a 5 €: 10 céntimos hasta 3,50 €, otros 50 céntimos hasta 4 € y 1 € más hasta 5 €. En total, te devuelven 1,60 €.",
            ]),
            ("Las trampas de las monedas", [[
                "En las monedas de euro ayudan los colores: las de 1, 2 y 5 céntimos son cobrizas; las de 10, 20 y 50, doradas; las de 1 y 2 euros tienen dos colores.",
                "En las fichas con pesos aparecen las monedas de 50 centavos y de 1, 2, 5 y 10 pesos, y billetes a partir de 20 pesos.",
                "Las monedas de centavos de Estados Unidos no llevan su valor en cifras, solo en palabras. La de diez centavos vale más que la de uno y la de cinco, aunque es más pequeña que las dos. En las fichas, cada moneda lleva escrito su valor.",
            ], "Las monedas de las fichas son dibujos sencillos, no imágenes de las reales, pero sus tamaños guardan la proporción. Para una segunda ronda, usa las monedas de tu bolsillo."]),
        ],
    },
    "tables": {
        "title": "Tablas de multiplicar para imprimir: ejercicios con soluciones | 8ctoMath",
        "desc": "Fichas de las tablas de multiplicar del 1 al 12: multiplicar, dividir, hallar el número que falta o rellenar el cuadro. Siempre nuevas, con soluciones. Gratis.",
        "h1": "Tablas de multiplicar: fichas para imprimir",
        "intro": "Elige una tabla o varias, del 1 al 12. Cuarenta operaciones por página, nuevas en cada clic, o un cuadro vacío para rellenar.",
        "sections": [
            ("Cinco ejercicios", [[
                "<strong>Multiplicar:</strong> 7 × 8 = ?",
                "<strong>Número que falta:</strong> 7 × ? = 56",
                "<strong>Dividir:</strong> 56 ÷ 7 = ?",
                "<strong>Mezclado:</strong> los tres en una misma página.",
                "<strong>Cuadro para rellenar:</strong> tus tablas a la izquierda y los números del 1 al 10 arriba.",
            ]]),
            ("¿Por qué tablas empezar?", [
                "Se suele empezar por las del 2, el 5 y el 10, porque su ritmo se oye enseguida. Después, muchos resultados se deducen de los que el niño ya sabe:",
                [
                    "<strong>4 es el doble de 2:</strong> 2 × 7 = 14, así que 4 × 7 = 28.",
                    "<strong>6 es uno más que 5:</strong> 5 × 7 = 35, y otro 7 da 42.",
                    "<strong>9 es uno menos que 10:</strong> 10 × 7 = 70, quitas 7 y quedan 63.",
                ],
                "Además, casi todos los resultados valen por dos: quien sabe 3 × 8 también sabe 8 × 3. Del 1 al 10 quedan así 55 multiplicaciones por aprender en lugar de 100.",
            ]),
            ("Poco y a menudo", [
                "Cuarenta operaciones de una vez son muchas. Corta la página en sus cuatro columnas y haz una al día. Marca con un círculo las que hayan costado más y, al día siguiente, repite solo esas.",
                'Para la clase hay también una <a href="{card}">ficha de rincón de diez minutos</a>.',
            ]),
        ],
    },
    "card": {
        "title": "Rincón o estación de las tablas de multiplicar, para imprimir | 8ctoMath",
        "desc": "Diez minutos con las tablas de multiplicar, para imprimir: ficha de rincón o estación con objetivo, pasos, una hojita por alumno y una versión sin dispositivo.",
        "h1": "Ficha de rincón: la carrera de las tablas",
        "intro": "Un rincón o estación para la clase: diez minutos, para uno o dos niños con tableta, o para dos sin pantalla. La primera página es la ficha; la segunda trae cuatro hojitas para recortar.",
        "head": "La carrera de las tablas",
        "meta": ["10 minutos", "1 o 2 niños", "Tablas de multiplicar"],
        "aim_h": "Objetivo", "aim": "Practico las tablas y sé cuáles son las tres operaciones que todavía quiero aprender.",
        "need_h": "Necesitas", "need": ["una tableta o un teléfono Android con la aplicación 8ctoMath (basta la versión gratuita)", "una hojita y un lápiz"],
        "steps_h": "Paso a paso",
        "steps": [
            ("1 min", "Abre 8ctoMath y elige solo las tablas de multiplicar."),
            ("5 min", "Haz una carrera a nado: treinta preguntas contra Brainy, el calamar. Si fallas una, la aplicación te muestra la respuesta correcta. Intenta recordarla."),
            ("3 min", "Rellena tu hojita: cuántas has acertado y tres operaciones que quieres recordar, con su resultado."),
            ("1 min", "Busca un truco para una de las tres. Cuéntaselo a un compañero o a una compañera."),
        ],
        "alt_h": "Sin dispositivo",
        "alt": "Se juega en parejas con una ficha de las tablas. Uno tiene la página de soluciones y lee treinta operaciones; el otro responde en voz alta. Se marcan las que han costado más. Al final, quien ha respondido rellena su hojita, y se cambia de turno.",
        "easy_h": "Más fácil o más difícil",
        "easy": "Sin dispositivo, tú eliges las tablas de la ficha: 2, 5 y 10 para empezar, o 7, 8 y 9. En la aplicación, el nivel se adapta a ti por sí solo.",
        "slip_h": "Mi carrera de las tablas", "slip_right": "Respuestas correctas:", "slip_of": "de 30",
        "slip_three": "Tres operaciones que quiero recordar:", "slip_trick": "Mi truco para una de ellas:",
        "sheet_link": "Fichas de las tablas: 8cto.net/es/fichas",
        "sections": [
            ("Para docentes", [
                "La aplicación funciona sin conexión y sin cuenta, sin anuncios ni rastreo. Este rincón solo usa la carrera, que es gratuita y sin límite.",
                "Instala la aplicación antes de la clase y ábrela una vez, para no perder tiempo.",
                'Para la versión sin dispositivo, imprime las <a href="{tables}">fichas de las tablas</a> con sus soluciones. Cada pareja puede recibir una ficha distinta.',
            ]),
        ],
    },
}
