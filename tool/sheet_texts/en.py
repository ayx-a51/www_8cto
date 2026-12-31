"""The English texts of the practice-sheet pages. See ../sheet_pages.py."""

T = {
    "nav": "Worksheets",
    "crumb": "Worksheets",
    "about": 'From the maker of <a href="{home}">8ctoMath</a>, a mental maths race for children on Google Play.',
    "more": "More sheets",
    "noscript": "The sheets are made in your browser, so they need JavaScript. Nothing is sent anywhere.",
    "print": "Print",
    "privacy": "Privacy", "logo": "8ctoMath logo", "language": "Language: English",
    "tiles": {
        "pyramids": ("Number pyramids", "Adding and taking away, from 10 up to 1000, with gaps and puzzles."),
        "clocks": ("Telling the time", "Read the clock, draw the hands, write the time in words."),
        "money": ("Counting money", "Pounds, dollars and euros: count the money, give change, draw the coins."),
        "tables": ("Times tables", "Pick your tables: multiplying, dividing, missing numbers, and a grid."),
        "card": ("Station card for class", "A ten-minute times-table station, with a slip for each child."),
    },
    "hub": {
        "title": "Free printable maths worksheets with answers, always new | 8ctoMath",
        "desc": "Printable maths worksheets: number pyramids, telling the time, counting money and times tables. Every sheet is new and comes with answers. Free, no sign-up.",
        "h1": "Maths worksheets that never run out",
        "intro": "Choose a topic and a level, and print. Each click makes a new sheet, and the answers come on a second page. Free, with no sign-up and no email address.",
        "sections": [
            ("How it works", [
                "Open a topic, pick a level and tap <strong>New sheet</strong> until you like what you see. Then print it, on A4 or US Letter.",
                "Every sheet has a number at the bottom right, and its answer page carries the same one. If you print ten different sheets for a class, you can still tell which answers belong to which.",
                "The settings and the number are in the page’s address. Bookmark it, and the same sheet comes back.",
            ]),
            ("For home and for school", [
                "You may print and copy the sheets for your family or your class. They are made in your own browser: the page sends nothing, stores nothing and has no ads.",
                "Did you find a mistake, or is a topic missing? Write to <a href=\"mailto:hi@8cto.net\">hi@8cto.net</a>.",
            ]),
        ],
    },
    "pyramids": {
        "title": "Number pyramid worksheets: free, printable, with answers | 8ctoMath",
        "desc": "Free number pyramid worksheets in six levels, from sums up to 10 to missing numbers up to 1000 and puzzles. Every click makes a new sheet, with answers.",
        "h1": "Number pyramids to print",
        "intro": "In a number pyramid, or number wall, every brick is the sum of the two bricks below it. Pick a level, make a sheet, print it with or without the answers.",
        "sections": [
            ("How a number pyramid works", [
                "Add two neighbours and write the sum on the brick above them: 3 and 4 make 7.",
                "It gets interesting when bricks are missing. If a 12 sits on a 5 and an empty brick, the empty one must be 12 − 5 = 7. So one pyramid gives practice in adding on the way up and taking away on the way down.",
            ]),
            ("The six levels", [[
                "<strong>Level 1:</strong> three rows, up to 10, adding only.",
                "<strong>Level 2:</strong> three rows, up to 20. Bricks are missing in different places, so some have to be found by taking away.",
                "<strong>Level 3:</strong> four rows, up to 100, adding only.",
                "<strong>Level 4:</strong> four rows, up to 100, with gaps.",
                "<strong>Level 5:</strong> four rows, up to 1000, with gaps.",
                "<strong>Level 6:</strong> three rows, up to 100, as puzzles. Only the top and the two bottom corners are given.",
            ], "Every pyramid on these sheets has exactly one solution. In levels 1 to 5 it can be found one brick at a time, without guessing."]),
            ("Things to find out together", [[
                "Make the middle number in the base of a three-row pyramid bigger by 1. What happens to the top? It grows by 2, because the middle number is counted twice.",
                "Swap two numbers in the base. Does the top stay the same?",
                "How do you crack level 6? Take the two corners away from the top and halve what is left: that is the middle number in the base.",
            ]]),
        ],
    },
    "clocks": {
        "title": "Telling the time worksheets: free, printable, with answers | 8ctoMath",
        "desc": "Free clock worksheets: read the time, draw the hands or write it in words, from o’clock times to the exact minute. Every click makes a new sheet, with answers.",
        "h1": "Telling the time: clock worksheets",
        "intro": "Twelve clocks on a page, from o’clock times to the exact minute. Children read the time, write it in words, or draw the hands themselves.",
        "sections": [
            ("Four exercises", [[
                "<strong>Read the clock:</strong> write the time in digits, such as 3:30.",
                "<strong>Write it in words:</strong> “half past three”. This one goes as far as five-minute steps.",
                "<strong>Draw the hands:</strong> the time is given and the clock face is empty.",
                "<strong>24-hour clock:</strong> write both times a clock can show, such as 03:30 and 15:30.",
            ]]),
            ("A good order", [
                "Start with o’clock times, then half past, then quarter past and quarter to. After that come the five-minute steps, which are easier for children who can already count in fives. Reading to the minute comes last.",
                "It helps to hide the long hand at first. The short hand alone tells you a lot: just past the 3, halfway to the 4, almost at the 4.",
            ]),
            ("Where children slip up", [[
                "<strong>Mixing up the hands.</strong> Say it aloud: the short hand is the hour, the long hand is the minutes.",
                "<strong>Ten to four becomes 4:50.</strong> At 3:50 the short hand is almost at the 4, but the hour is still 3.",
                "<strong>The short hand is drawn pointing straight at the number.</strong> At half past three it should be exactly halfway between 3 and 4. On these sheets it is always where it would be on a real clock.",
            ], "The answers say “quarter past” and “quarter to”. If you say “quarter after” or “quarter of” at home, that is just as right."]),
        ],
    },
    "money": {
        "title": "Counting money worksheets: pounds, dollars, euros, with answers | 8ctoMath",
        "desc": "Free money worksheets in pounds, US dollars or euros: count coins and notes, work out the change, draw the amount. Every click makes a new sheet, with answers.",
        "h1": "Counting money: printable worksheets",
        "intro": "Pounds, US dollars or euros, in four levels. Children count coins and notes, work out the change, or draw the money for an amount.",
        "sections": [
            ("Three exercises", [[
                "<strong>How much is there?</strong> Add up the coins and notes in the box.",
                "<strong>Give change:</strong> a price and the note you pay with. How much do you get back?",
                "<strong>Draw the money:</strong> only the amount is given. There is often more than one way, and the answer page shows the one with the fewest coins and notes.",
            ]]),
            ("How to count without losing track", [
                "Begin with the largest coin or note and go down in size. Cross out each coin once it is counted.",
                "For change, count up instead of taking away. From £3.40 to £5.00: 10p makes £3.50, another 50p makes £4.00, and £1 more makes £5.00. That is £1.60 back.",
            ]),
            ("Coins can be tricky", [[
                "In Britain, bigger does not mean worth more: a 2p coin is larger than a 10p, and the 5p is the smallest of all.",
                "The US penny, nickel, dime and quarter show their value in words only, such as “one dime”, never as a number. The dime is worth more than the nickel and the penny, although it is smaller than both. On the sheets, the value is written on every coin.",
                "Euro cents come in two colours, copper for 1, 2 and 5, gold for 10, 20 and 50. The 1 and 2 euro coins have two colours each.",
            ], "The coins on the sheets are simple drawings. They are the right size compared with each other, but they are not pictures of the real ones. Real coins from your purse make a good second round."]),
        ],
    },
    "tables": {
        "title": "Times tables worksheets: choose your tables, with answers | 8ctoMath",
        "desc": "Free times tables worksheets from 1 to 12: multiply, divide, find the missing number or fill in the grid. Every click makes a new sheet, with answers.",
        "h1": "Times tables worksheets",
        "intro": "Choose one table or several, from 1 to 12, each up to × 12. Forty questions a page, new with every click, or an empty grid to fill in.",
        "sections": [
            ("Five exercises", [[
                "<strong>Multiply:</strong> 7 × 8 = ?",
                "<strong>Missing number:</strong> 7 × ? = 56",
                "<strong>Divide:</strong> 56 ÷ 7 = ?",
                "<strong>Mixed:</strong> all three on one page.",
                "<strong>Multiplication grid:</strong> your tables down the side, 1 to 12 along the top.",
            ]]),
            ("Which tables first?", [
                "The 2, 5 and 10 times tables usually come first, because their patterns are easy to hear. After that, many facts can be worked out from ones a child already knows:",
                [
                    "<strong>4 is double 2:</strong> 2 × 7 = 14, so 4 × 7 = 28.",
                    "<strong>6 is one more than 5:</strong> 5 × 7 = 35, and one more 7 makes 42.",
                    "<strong>9 is one less than 10:</strong> 10 × 7 = 70, take away 7, and you have 63.",
                ],
                "And most facts count twice: a child who knows 3 × 8 also knows 8 × 3. In the tables from 1 to 12 that leaves 78 facts to learn instead of 144.",
            ]),
            ("Little and often", [
                "Forty questions is a lot in one go. Cut the page into its four columns and do one a day. Circle the questions that took a long time, and ask just those again the next day.",
                'For a lesson with a class, there is also a <a href="{card}">ten-minute station card</a>.',
            ]),
        ],
    },
    "card": {
        "title": "Times tables activity for maths stations: printable card | 8ctoMath",
        "desc": "A printable station card for primary classes: a ten-minute times tables activity with an aim, steps, a slip for each child and a version without a device. Free.",
        "h1": "Station card: the times tables race",
        "intro": "One station for a carousel or for independent work: ten minutes, for one child or two with a tablet, or for a pair without one. Page one is the card, page two has four slips to cut out.",
        "head": "Times tables race",
        "meta": ["10 minutes", "1 or 2 children", "Times tables"],
        "aim_h": "Aim", "aim": "I can practise my times tables and say which three questions I still need to work on.",
        "need_h": "You need", "need": ["an Android tablet or phone with the 8ctoMath app (the free version is enough)", "a slip and a pencil"],
        "steps_h": "What to do",
        "steps": [
            ("1 min", "Open 8ctoMath and choose only the times tables."),
            ("5 min", "Swim one race: thirty questions against Brainy the squid. If you get one wrong, the app shows you the right answer. Try to remember it."),
            ("3 min", "Fill in your slip: how many you got right, and three questions you want to remember, with their answers."),
            ("1 min", "Find a trick for one of the three. Share it with a classmate."),
        ],
        "alt_h": "Without a device",
        "alt": "Work in pairs with a times tables sheet. One child holds the answer page and reads out thirty questions, and the other answers aloud. Mark the ones that were hard. Then fill in the slip and swap.",
        "easy_h": "Easier or harder",
        "easy": "Without a device, pick a sheet that suits you: 2, 5 and 10 to begin with, or 7, 8 and 9. In the app, the level adjusts to you by itself.",
        "slip_h": "My times tables race", "slip_right": "Right answers:", "slip_of": "out of 30",
        "slip_three": "Three questions I want to remember:", "slip_trick": "My trick for one of them:",
        "sheet_link": "Times tables sheets: 8cto.net/worksheets",
        "sections": [
            ("For teachers", [
                "The app is for Android, works offline and needs no account. It has no ads and no tracking. This station only uses the race, which is free, with no limit.",
                "Install the app and open it once before the lesson, so that no time is lost.",
                'For the version without a device, print the <a href="{tables}">times tables sheets</a> with their answers. Each pair can get a different sheet.',
            ]),
        ],
    },
}
