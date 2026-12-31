/* What is printed on the sheets and on their controls, in the four languages
   of the site. The texts around the sheets are in the pages themselves. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SHEET_WORDS = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var N = "\u00a0";   // no-break space

  return {
    en: {
      times: "\u00d7", upTo: 12, share: "\u00f7", currencies: ["GBP", "USD", "EUR"],
      name: "Name", date: "Date", solutions: "Answers", sheet: "Sheet", level: "Level",
      ui: { level: "Level", task: "Exercise", cur: "Currency", tables: "Times tables", paper: "Paper", again: "New sheet",
        print: "Print", withSolutions: "Print the answers too", letter: "US Letter", preview: "Your sheet", hint: "Pick at least one table." },
      cur: { GBP: "Pounds", USD: "US dollars", EUR: "Euros" },
      pyramids: {
        title: "Number pyramids",
        base: "Each brick is the sum of the two bricks below it.",
        gaps: "Each brick is the sum of the two bricks below it. Fill in the missing numbers.",
        corners: "Each brick is the sum of the two below it. Which number belongs in the middle of the bottom row?",
        levels: ["up to 10", "up to 20, with gaps", "up to 100", "up to 100, with gaps", "up to 1000, with gaps", "puzzle"]
      },
      clocks: {
        title: "Telling the time",
        tasks: { read: "Read the clock", words: "Write it in words", draw: "Draw the hands", both: "24-hour clock" },
        read: "What time is it?", words: "What time is it? Write it in words.", draw: "Draw the two hands.",
        both: "Use the 24-hour clock. Write the morning time and the time twelve hours later.",
        levels: ["o\u2019clock times", "half past", "quarter past and quarter to", "five-minute steps", "to the minute"]
      },
      money: {
        title: "Counting money",
        tasks: { count: "How much is there?", change: "Give change", make: "Draw the money" },
        count: "How much money is there?", change: "How much change do you get?",
        make: "Draw coins and notes that make the amount. There is often more than one way.",
        makeSolved: "One way for each amount, with as few coins and notes as possible.",
        makeUSD: "Draw coins and bills that make the amount. There is often more than one way.",
        makeSolvedUSD: "One way for each amount, with as few coins and bills as possible.",
        price: "Price", pay: "You pay with", back: "Change",
        levels: ["whole amounts up to 10", "pence or cents only", "notes and coins up to 20", "notes and coins up to 200"],
        levelsUSD: ["whole dollars up to 10", "coins only", "bills and coins up to 20", "bills and coins up to 200"],
        changeLevels: ["from 10", "from 20", "in steps of 0.50", "any amount"]
      },
      tables: {
        title: "Times tables",
        tasks: { times: "Multiply", gap: "Missing number", share: "Divide", mix: "Mixed", grid: "Multiplication grid" },
        times: "Work out the answers.", gap: "Which number is missing?", share: "Work out the answers.", mix: "Work out the answers.",
        grid: "Fill in the grid: each number on the left times each number at the top.",
        levels: ["2, 5 and 10", "3, 4 and 6", "7, 8 and 9", "1 to 10", "11 and 12"]
      }
    },

    de: {
      times: "\u00b7", share: ":", currencies: ["CHF", "EUR"],
      name: "Name", date: "Datum", solutions: "L\u00f6sungen", sheet: "Blatt", level: "Stufe",
      ui: { level: "Stufe", task: "Aufgabe", cur: "Geld", tables: "Reihen", paper: "Papier", again: "Neues Blatt",
        print: "Drucken", withSolutions: "L\u00f6sungen mitdrucken", letter: "US Letter", preview: "Dein Blatt", hint: "W\u00e4hle mindestens eine Reihe." },
      cur: { CHF: "Franken", EUR: "Euro" },
      pyramids: {
        title: "Zahlenmauern",
        base: "Jeder Stein ist die Summe der beiden Steine darunter.",
        gaps: "Jeder Stein ist die Summe der beiden Steine darunter. Welche Zahlen fehlen?",
        corners: "Jeder Stein ist die Summe der beiden darunter. Welche Zahl geh\u00f6rt unten in die Mitte?",
        levels: ["bis 10", "bis 20, mit L\u00fccken", "bis 100", "bis 100, mit L\u00fccken", "bis 1000, mit L\u00fccken", "Knobelmauern"]
      },
      clocks: {
        title: "Die Uhr lesen",
        tasks: { read: "Uhrzeit ablesen", words: "In Worten schreiben", draw: "Zeiger einzeichnen", both: "24 Stunden" },
        read: "Wie sp\u00e4t ist es?", words: "Wie sp\u00e4t ist es? Schreib es in Worten.", draw: "Zeichne die beiden Zeiger ein.",
        both: "Schreib beide Uhrzeiten auf: die vor dem Mittag und die zw\u00f6lf Stunden sp\u00e4ter.",
        levels: ["volle Stunden", "halbe Stunden", "Viertelstunden", "in F\u00fcnferschritten", "auf die Minute genau"]
      },
      money: {
        title: "Rechnen mit Geld",
        tasks: { count: "Wie viel ist das?", change: "R\u00fcckgeld", make: "Geld zeichnen" },
        count: "Wie viel Geld ist das?", change: "Wie viel bekommst du zur\u00fcck?",
        make: "Zeichne M\u00fcnzen und Noten, die zusammen den Betrag ergeben. Oft gibt es mehrere M\u00f6glichkeiten.",
        makeSolved: "Je eine M\u00f6glichkeit mit m\u00f6glichst wenigen M\u00fcnzen und Noten.",
        makeEUR: "Zeichne M\u00fcnzen und Scheine, die zusammen den Betrag ergeben. Oft gibt es mehrere M\u00f6glichkeiten.",
        makeSolvedEUR: "Je eine M\u00f6glichkeit mit m\u00f6glichst wenigen M\u00fcnzen und Scheinen.",
        price: "Preis", pay: "Du bezahlst mit", back: "R\u00fcckgeld",
        levels: ["ganze Franken bis 10", "nur Rappen", "Franken und Rappen", "Noten und M\u00fcnzen"],
        levelsEUR: ["ganze Euro bis 10", "nur Cent", "Euro und Cent", "Scheine und M\u00fcnzen"],
        changeLevels: ["bezahlt mit 10 Franken", "bezahlt mit 20 Franken", "mit halben Franken", "auf den F\u00fcnfer genau"],
        changeLevelsEUR: ["bezahlt mit 10 Euro", "bezahlt mit 20 Euro", "mit halben Euro", "auf den Cent genau"]
      },
      tables: {
        title: "Einmaleins",
        tasks: { times: "Malnehmen", gap: "Fehlende Zahl", share: "Teilen", mix: "Gemischt", grid: "Tafel ausf\u00fcllen" },
        times: "Rechne aus.", gap: "Welche Zahl fehlt?", share: "Rechne aus.", mix: "Rechne aus.",
        grid: "F\u00fclle die Tafel aus: immer die Zahl links mal die Zahl oben.",
        levels: ["2, 5 und 10", "3, 4 und 6", "7, 8 und 9", "1 bis 10", "11 und 12"]
      }
    },

    fr: {
      times: "\u00d7", share: ":", currencies: ["EUR", "CHF"],
      name: "Pr\u00e9nom", date: "Date", solutions: "Solutions", sheet: "Fiche", level: "Niveau",
      ui: { level: "Niveau", task: "Exercice", cur: "Monnaie", tables: "Tables", paper: "Papier", again: "Nouvelle fiche",
        print: "Imprimer", withSolutions: "Imprimer aussi les solutions", letter: "Lettre US", preview: "Votre fiche", hint: "Choisissez au moins une table." },
      cur: { EUR: "Euros", CHF: "Francs suisses" },
      pyramids: {
        title: "Pyramides additives",
        base: "Chaque brique est la somme des deux briques du dessous.",
        gaps: "Chaque brique est la somme des deux briques du dessous. \u00c9cris les nombres manquants.",
        corners: "Chaque brique est la somme des deux du dessous. Quel nombre va au milieu, tout en bas" + N + "?",
        levels: ["jusqu\u2019\u00e0 10", "jusqu\u2019\u00e0 20, \u00e0 trous", "jusqu\u2019\u00e0 100", "jusqu\u2019\u00e0 100, \u00e0 trous", "jusqu\u2019\u00e0 1000, \u00e0 trous", "\u00e9nigmes"]
      },
      clocks: {
        title: "Lire l\u2019heure",
        tasks: { read: "Lire l\u2019heure", words: "\u00c9crire en lettres", draw: "Dessiner les aiguilles", both: "Matin et apr\u00e8s-midi" },
        read: "Quelle heure est-il" + N + "?", words: "Quelle heure est-il" + N + "? \u00c9cris l\u2019heure en lettres.", draw: "Dessine les deux aiguilles.",
        both: "\u00c9cris les deux heures" + N + ": celle du matin et celle de l\u2019apr\u00e8s-midi ou du soir.",
        levels: ["heures pleines", "demi-heures", "quarts d\u2019heure", "de cinq en cinq", "\u00e0 la minute pr\u00e8s"]
      },
      money: {
        title: "La monnaie",
        tasks: { count: "Combien y a-t-il" + N + "?", change: "Rendre la monnaie", make: "Dessiner la somme" },
        count: "Combien d\u2019argent y a-t-il" + N + "?", change: "Combien te rend-on" + N + "?",
        make: "Dessine des pi\u00e8ces et des billets pour obtenir la somme. Il y a souvent plusieurs solutions.",
        makeSolved: "Une solution pour chaque somme, avec le moins de pi\u00e8ces et de billets possible.",
        price: "Prix", pay: "Tu paies avec", back: "Monnaie rendue",
        levels: ["euros entiers jusqu\u2019\u00e0 10", "centimes seulement", "euros et centimes", "billets et pi\u00e8ces"],
        levelsCHF: ["francs entiers jusqu\u2019\u00e0 10", "centimes seulement", "francs et centimes", "billets et pi\u00e8ces"],
        changeLevels: ["sur 10" + N + "\u20ac", "sur 20" + N + "\u20ac", "par pas de 50 centimes", "au centime pr\u00e8s"],
        changeLevelsCHF: ["sur 10" + N + "fr.", "sur 20" + N + "fr.", "par pas de 50 centimes", "par pas de 5 centimes"]
      },
      tables: {
        title: "Tables de multiplication",
        tasks: { times: "Multiplier", gap: "Nombre manquant", share: "Diviser", mix: "M\u00e9lange", grid: "Tableau \u00e0 remplir" },
        times: "Calcule.", gap: "Quel nombre manque" + N + "?", share: "Calcule.", mix: "Calcule.",
        grid: "Remplis le tableau" + N + ": le nombre de gauche fois le nombre du haut.",
        levels: ["2, 5 et 10", "3, 4 et 6", "7, 8 et 9", "de 1 \u00e0 10", "11 et 12"]
      }
    },

    es: {
      times: "\u00d7", share: "\u00f7", currencies: ["EUR", "MXN", "USD"],
      name: "Nombre", date: "Fecha", solutions: "Soluciones", sheet: "Ficha", level: "Nivel",
      ui: { level: "Nivel", task: "Ejercicio", cur: "Moneda", tables: "Tablas", paper: "Papel", again: "Nueva ficha",
        print: "Imprimir", withSolutions: "Imprimir tambi\u00e9n las soluciones", letter: "Carta", preview: "Tu ficha", hint: "Elige al menos una tabla." },
      cur: { EUR: "Euros", MXN: "Pesos mexicanos", USD: "D\u00f3lares" },
      pyramids: {
        title: "Pir\u00e1mides de n\u00fameros",
        base: "Cada bloque es la suma de los dos bloques que tiene debajo.",
        gaps: "Cada bloque es la suma de los dos bloques que tiene debajo. Completa los n\u00fameros que faltan.",
        corners: "Cada bloque es la suma de los dos que tiene debajo. \u00bfQu\u00e9 n\u00famero va en el centro de la base?",
        levels: ["hasta 10", "hasta 20, con huecos", "hasta 100", "hasta 100, con huecos", "hasta 1000, con huecos", "acertijos"]
      },
      clocks: {
        title: "Las horas del reloj",
        tasks: { read: "Leer la hora", words: "Escribirla con palabras", draw: "Dibujar las agujas", both: "24 horas" },
        read: "\u00bfQu\u00e9 hora es?", words: "\u00bfQu\u00e9 hora es? Escr\u00edbela con palabras.", draw: "Dibuja las dos agujas.",
        both: "Escribe las dos horas: la de antes del mediod\u00eda y la de doce horas despu\u00e9s.",
        levels: ["horas en punto", "y media", "cuartos de hora", "de cinco en cinco minutos", "minuto a minuto"]
      },
      money: {
        title: "Contar dinero",
        tasks: { count: "\u00bfCu\u00e1nto hay?", change: "El cambio", make: "Dibujar el dinero" },
        count: "\u00bfCu\u00e1nto dinero hay?", change: "\u00bfCu\u00e1nto te devuelven?",
        make: "Dibuja monedas y billetes que sumen la cantidad. A menudo hay varias maneras.",
        makeSolved: "Una soluci\u00f3n para cada cantidad, con el menor n\u00famero posible de monedas y billetes.",
        price: "Precio", pay: "Pagas con", back: "Cambio",
        levels: ["euros enteros hasta 10", "solo c\u00e9ntimos", "euros y c\u00e9ntimos", "billetes y monedas"],
        levelsMXN: ["pesos hasta 10", "solo monedas, hasta 50 pesos", "pesos y centavos", "billetes y monedas"],
        levelsUSD: ["d\u00f3lares enteros hasta 10", "solo monedas", "billetes y monedas hasta 20", "billetes y monedas hasta 200"],
        changeLevels: ["pagas con 10", "pagas con 20", "precios acabados en 00 o 50", "cualquier precio"]
      },
      tables: {
        title: "Tablas de multiplicar",
        tasks: { times: "Multiplicar", gap: "N\u00famero que falta", share: "Dividir", mix: "Mezclado", grid: "Cuadro para rellenar" },
        times: "Calcula.", gap: "\u00bfQu\u00e9 n\u00famero falta?", share: "Calcula.", mix: "Calcula.",
        grid: "Rellena el cuadro: el n\u00famero de la izquierda por el n\u00famero de arriba.",
        levels: ["2, 5 y 10", "3, 4 y 6", "7, 8 y 9", "del 1 al 10", "11 y 12"]
      }
    }
  };
});
