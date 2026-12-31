"""Les textes français des pages de fiches. Voir ../sheet_pages.py (qui pose les espaces insécables)."""

T = {
    "nav": "Fiches",
    "crumb": "Fiches d’exercices",
    "about": 'Par le créateur de <a href="{home}">8ctoMath</a>, une course de calcul mental pour enfants sur Google Play.',
    "more": "D’autres fiches",
    "noscript": "Les fiches sont créées dans votre navigateur : activez JavaScript pour les afficher. Rien n’est envoyé.",
    "print": "Imprimer",
    "privacy": "Confidentialité", "logo": "Logo de 8ctoMath", "language": "Langue : français",
    "tiles": {
        "pyramids": ("Pyramides additives", "Additions et soustractions jusqu’à 10, 100 ou 1000, pyramides à trous et énigmes."),
        "clocks": ("Lire l’heure", "Lire le cadran, dessiner les aiguilles, écrire l’heure en lettres."),
        "money": ("La monnaie", "Euros et francs suisses : compter, rendre la monnaie, dessiner la somme."),
        "tables": ("Tables de multiplication", "Choisir ses tables : multiplier, diviser, compléter, remplir le tableau."),
        "card": ("Fiche d’atelier pour la classe", "Un atelier de dix minutes sur les tables, avec un ticket par élève."),
    },
    "hub": {
        "title": "Fiches de maths gratuites à imprimer, avec corrigé | 8ctoMath",
        "desc": "Fiches de calcul à imprimer : pyramides additives, lecture de l’heure, monnaie, tables de multiplication. Une nouvelle fiche à chaque clic, avec son corrigé.",
        "h1": "Des fiches de maths à volonté",
        "intro": "Choisissez un thème et un niveau, puis imprimez. Chaque clic crée une nouvelle fiche, avec les solutions sur une deuxième page. C’est gratuit, sans inscription et sans adresse e-mail.",
        "sections": [
            ("Comment ça marche", [
                "Ouvrez un thème, choisissez un niveau et cliquez sur <strong>Nouvelle fiche</strong> jusqu’à ce que la fiche vous plaise. Il ne reste plus qu’à l’imprimer.",
                "Chaque fiche porte un numéro en bas à droite, et la page des solutions porte le même. Même avec dix fiches différentes pour une classe, vous retrouvez toujours le bon corrigé.",
                "Les réglages et le numéro figurent dans l’adresse de la page. Ajoutez-la à vos favoris, et la même fiche reviendra.",
            ]),
            ("À la maison et en classe", [
                "Vous pouvez imprimer et photocopier les fiches pour votre famille ou votre classe. Elles sont créées dans votre navigateur : la page n’envoie rien, n’enregistre rien et n’affiche aucune publicité.",
                "Vous avez trouvé une erreur, ou il manque un thème ? Écrivez à <a href=\"mailto:hi@8cto.net\">hi@8cto.net</a>.",
            ]),
        ],
    },
    "pyramids": {
        "title": "Pyramides additives : fiches gratuites à imprimer, avec corrigé | 8ctoMath",
        "desc": "Pyramides additives à imprimer en six niveaux : sommes jusqu’à 10, pyramides à trous jusqu’à 1000, énigmes. Une nouvelle fiche à chaque clic, avec les solutions.",
        "h1": "Pyramides additives à imprimer",
        "intro": "Dans une pyramide additive, chaque brique est la somme des deux briques du dessous. Choisissez un niveau, créez une fiche et imprimez-la, avec ou sans les solutions.",
        "sections": [
            ("Le principe", [
                "On additionne deux briques voisines et on écrit la somme sur la brique du dessus : au-dessus de 3 et 4, on écrit 7.",
                "Tout devient plus intéressant quand il manque des briques. Si un 12 repose sur un 5 et une brique vide, celle-ci vaut forcément 12 − 5 = 7. Une seule pyramide fait donc travailler l’addition en montant et la soustraction en descendant.",
            ]),
            ("Les six niveaux", [[
                "<strong>Niveau 1 :</strong> trois étages, jusqu’à 10, uniquement des additions.",
                "<strong>Niveau 2 :</strong> trois étages, jusqu’à 20. Des briques manquent un peu partout, et certaines se calculent par une soustraction.",
                "<strong>Niveau 3 :</strong> quatre étages, jusqu’à 100, uniquement des additions.",
                "<strong>Niveau 4 :</strong> quatre étages, jusqu’à 100, à trous.",
                "<strong>Niveau 5 :</strong> quatre étages, jusqu’à 1000, à trous.",
                "<strong>Niveau 6 :</strong> trois étages, jusqu’à 100, sous forme d’énigmes. Seuls le sommet et les deux coins du bas sont donnés.",
            ], "Chaque pyramide de ces fiches a une seule solution. Aux niveaux 1 à 5, on la trouve brique par brique, sans deviner."]),
            ("À découvrir ensemble", [[
                "Dans une pyramide à trois étages, augmentez de 1 le nombre du milieu, en bas. Que devient le sommet ? Il augmente de 2, car le nombre du milieu compte deux fois.",
                "Échangez deux nombres du bas. Le sommet reste-t-il le même ?",
                "Comment résoudre le niveau 6 ? Du nombre du sommet, soustrayez les deux nombres des coins, puis prenez la moitié du résultat : c’est le nombre du milieu, en bas.",
            ]]),
        ],
    },
    "clocks": {
        "title": "Lire l’heure : fiches gratuites à imprimer, avec corrigé | 8ctoMath",
        "desc": "Apprendre à lire l’heure : lire le cadran, dessiner les aiguilles, écrire l’heure en lettres. Une nouvelle fiche à chaque clic, avec les solutions.",
        "h1": "Apprendre à lire l’heure : fiches à imprimer",
        "intro": "Douze horloges par page, de l’heure pleine à la minute près. Les enfants lisent l’heure, l’écrivent en lettres ou dessinent eux-mêmes les aiguilles.",
        "sections": [
            ("Quatre exercices", [[
                "<strong>Lire l’heure :</strong> l’écrire en chiffres, par exemple 3 h 30.",
                "<strong>Écrire en lettres :</strong> « trois heures et demie ». Cet exercice s’arrête au niveau 4, de cinq en cinq minutes.",
                "<strong>Dessiner les aiguilles :</strong> l’heure est donnée, le cadran est vide.",
                "<strong>Matin et après-midi :</strong> écrire les deux heures qu’une même horloge peut indiquer, par exemple 3 h 30 et 15 h 30.",
            ]]),
            ("Dans quel ordre ?", [
                "D’abord les heures pleines, puis les demi-heures, puis les quarts d’heure. Ensuite seulement viennent les intervalles de cinq minutes, plus faciles pour un enfant qui sait déjà compter de cinq en cinq. La lecture à la minute près vient en dernier.",
                "Au début, cachez la grande aiguille. La petite en dit déjà long : juste après le 3, à mi-chemin du 4, presque sur le 4.",
            ]),
            ("Les erreurs fréquentes", [[
                "<strong>Confondre les deux aiguilles.</strong> La petite montre les heures, la grande les minutes.",
                "<strong>Lire 4 h 50 au lieu de 3 h 50.</strong> À quatre heures moins dix, la petite aiguille est presque sur le 4, mais il n’est pas encore quatre heures.",
                "<strong>Dessiner la petite aiguille pile sur le chiffre.</strong> À trois heures et demie, elle est exactement entre le 3 et le 4. Sur ces fiches, elle est toujours placée comme sur une vraie horloge.",
            ], "On dit « et quart », « et demie » ou « moins le quart » avec les heures de 1 à 11, ainsi qu’avec midi et minuit. En revanche, 15 h 30 se lit « quinze heures trente ». Après « midi » et « minuit », « demi » s’écrit sans e : « midi et demi ». Pour douze heures, le corrigé écrit « midi » ; « minuit » est tout aussi juste."]),
        ],
    },
    "money": {
        "title": "Compter et rendre la monnaie : fiches à imprimer, euros et francs | 8ctoMath",
        "desc": "Compter pièces et billets, rendre la monnaie, dessiner une somme, en euros ou en francs suisses. Une nouvelle fiche à chaque clic, avec les solutions.",
        "h1": "La monnaie : fiches à imprimer",
        "intro": "En euros ou en francs suisses, en quatre niveaux. Les enfants comptent des pièces et des billets, calculent la monnaie à rendre ou dessinent une somme.",
        "sections": [
            ("Trois exercices", [[
                "<strong>Combien y a-t-il ?</strong> Additionner les pièces et les billets de la case.",
                "<strong>Rendre la monnaie :</strong> un prix et ce que l’on donne pour payer. Combien faut-il rendre ?",
                "<strong>Dessiner la somme :</strong> seul le montant est donné. Il y a souvent plusieurs solutions ; le corrigé montre celle qui demande le moins de pièces et de billets.",
            ]]),
            ("Compter sans se perdre", [
                "Commencez par la plus grande valeur et descendez dans l’ordre. Barrez chaque pièce une fois comptée.",
                "Pour rendre la monnaie, comptez en avançant à partir du prix, au lieu de soustraire. De 3,40 € à 5 € : 10 centimes jusqu’à 3,50 €, encore 50 centimes jusqu’à 4 €, encore 1 € jusqu’à 5 €. On rend donc 1,60 €.",
            ]),
            ("Les pièges des pièces", [[
                "En euros, les couleurs aident : les pièces de 1, 2 et 5 centimes sont cuivrées, celles de 10, 20 et 50 centimes sont dorées, et celles de 1 et 2 euros ont deux couleurs.",
                "La pièce suisse de 50 centimes ne porte pas le nombre 50, mais « 1/2 Fr. ». Sur les fiches, elle porte « ½ Fr. ». Elle est plus petite que celle de 20 centimes, alors qu’elle vaut plus.",
                "En Suisse, la plus petite pièce est celle de 5 centimes. Les prix des fiches en francs se terminent donc toujours par 0 ou 5.",
            ], "Les pièces des fiches sont de simples dessins, pas des images des vraies pièces. Leurs tailles sont justes les unes par rapport aux autres. Pour continuer, prenez les vraies pièces de votre porte-monnaie."]),
        ],
    },
    "tables": {
        "title": "Tables de multiplication à imprimer : choisissez vos tables | 8ctoMath",
        "desc": "Tables de multiplication de 1 à 12 : multiplier, diviser, trouver le nombre manquant, remplir le tableau. Une nouvelle fiche à chaque clic, avec les solutions.",
        "h1": "Tables de multiplication : fiches à imprimer",
        "intro": "Choisissez une ou plusieurs tables, de 1 à 12. Quarante calculs par page, nouveaux à chaque clic, ou un tableau vide à remplir.",
        "sections": [
            ("Cinq exercices", [[
                "<strong>Multiplier :</strong> 7 × 8 = ?",
                "<strong>Nombre manquant :</strong> 7 × ? = 56",
                "<strong>Diviser :</strong> 56 : 7 = ?",
                "<strong>Mélange :</strong> les trois sur une même page.",
                "<strong>Tableau à remplir :</strong> vos tables à gauche, les nombres de 1 à 10 en haut.",
            ]]),
            ("Par quelles tables commencer ?", [
                "On commence en général par les tables de 2, de 5 et de 10, car leur régularité s’entend bien. Ensuite, beaucoup de résultats se déduisent de ceux que l’enfant connaît déjà :",
                [
                    "<strong>4, c’est le double de 2 :</strong> 2 × 7 = 14, donc 4 × 7 = 28.",
                    "<strong>6, c’est un de plus que 5 :</strong> 5 × 7 = 35, et encore un 7 donne 42.",
                    "<strong>9, c’est un de moins que 10 :</strong> 10 × 7 = 70, on retire 7 et il reste 63.",
                ],
                "Et chaque résultat sert deux fois : qui connaît 3 × 8 connaît aussi 8 × 3. De 1 à 10, il ne reste ainsi que 55 résultats à apprendre au lieu de 100.",
            ]),
            ("Peu, mais souvent", [
                "Quarante calculs d’un coup, c’est beaucoup. Découpez la page en quatre colonnes et faites-en une par jour. Entourez les calculs qui ont pris du temps et redemandez seulement ceux-là le lendemain.",
                'Pour la classe, il existe aussi une <a href="{card}">fiche d’atelier de dix minutes</a>.',
            ]),
        ],
    },
    "card": {
        "title": "Atelier tables de multiplication : dix minutes, à imprimer | 8ctoMath",
        "desc": "Fiche d’atelier à imprimer : dix minutes sur les tables, avec objectif, déroulement, ticket pour chaque élève et variante sans écran. Gratuit.",
        "h1": "Fiche d’atelier : la course des tables",
        "intro": "Un atelier tournant ou en autonomie : dix minutes, pour un ou deux élèves avec une tablette, ou pour deux élèves sans écran. La première page est la fiche, la deuxième contient quatre tickets à découper.",
        "head": "La course des tables",
        "meta": ["10 minutes", "1 ou 2 élèves", "Tables de multiplication"],
        "aim_h": "Objectif", "aim": "Je m’entraîne aux tables et je repère trois calculs que je veux encore apprendre.",
        "need_h": "Il te faut", "need": ["une tablette ou un téléphone Android avec l’application 8ctoMath (la version gratuite suffit)", "un ticket et un crayon"],
        "steps_h": "Déroulement",
        "steps": [
            ("1 min", "Ouvre 8ctoMath et choisis seulement les tables de multiplication."),
            ("5 min", "Nage une course : trente questions contre Brainy le calmar. Si tu te trompes, l’application te montre la bonne réponse. Essaie de la retenir."),
            ("3 min", "Remplis ton ticket : le nombre de bonnes réponses et trois calculs que tu veux retenir, avec leur résultat."),
            ("1 min", "Trouve une astuce pour l’un des trois. Explique-la à un autre élève."),
        ],
        "alt_h": "Sans écran",
        "alt": "Travaillez à deux avec une fiche de tables. L’un tient la page des solutions et lit trente calculs, l’autre répond à voix haute. Faites une marque à côté des calculs difficiles. Remplissez ensuite le ticket, puis échangez les rôles.",
        "easy_h": "Plus facile ou plus difficile",
        "easy": "Sans écran, tu choisis toi-même les tables de la fiche : 2, 5 et 10 pour commencer, ou 7, 8 et 9. Dans l’application, le niveau s’adapte tout seul.",
        "slip_h": "Ma course des tables", "slip_right": "Bonnes réponses :", "slip_of": "sur 30",
        "slip_three": "Trois calculs que je veux retenir :", "slip_trick": "Mon astuce pour l’un d’eux :",
        "sheet_link": "Fiches de tables : 8cto.net/fr/fiches",
        "sections": [
            ("Pour l’enseignant", [
                "L’application fonctionne sans connexion et sans compte, sans publicité ni pistage. Cet atelier n’utilise que la course, gratuite et sans limite.",
                "Installez l’application avant l’atelier et ouvrez-la une fois, pour ne pas perdre de temps.",
                'Pour la variante sans écran, imprimez les <a href="{tables}">fiches de tables</a> avec leurs solutions. Chaque binôme peut recevoir une fiche différente.',
            ]),
        ],
    },
}
