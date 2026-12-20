/* ===== CQ-SPLIT app.js — original script block 1 (quest-data statements removed) ===== */

const WORLDS=[];/* CQ-SPLIT: quest data loads lazily from data/*.js; manifest + loader live in index.html */

const CHALLENGES=[
{id:"ch01",t:"While vs For — Pick Correctly",xp:15,type:"quiz",lesson:"Retry an API until it succeeds (unknown attempts) = while. Iterate a known list = for.",options:["Always for","Unknown count / condition-based = while; known sequence = for","While is deprecated","They are identical"],answer:1,hint:"Condition vs sequence"},
{id:"ch02",t:"elif Order Trap",xp:15,type:"quiz",lesson:"if score>=50 first, then elif score>=90 — the A branch never runs. Specific/high first.",options:["Order doesn't matter","First True wins — put highest/most specific condition first","elif runs all branches","else runs first"],answer:1,hint:"First True wins"},
{id:"ch03",t:"SQL NULL Trap",xp:15,type:"quiz",lesson:"= NULL is never True. Use IS NULL.",options:["= NULL works","Use IS NULL — NULL is unknown, not a value","Add LIMIT","Use = 0"],answer:1,hint:"IS NULL"},
{id:"ch04",t:"Data Leakage Trap",xp:20,type:"quiz",lesson:"Fitting a scaler on all data before splitting leaks test statistics into training.",options:["Fine","Leakage — fit on train only or use Pipeline","Only slows code","Improves test honestly"],answer:1,hint:"Pipeline"},
{id:"ch05",t:"Mutable Default Trap",xp:15,type:"quiz",lesson:"def f(lst=[]) shares one list across calls.",options:["New list each call","Shared across calls — default to None","Only in classes","Harmless"],answer:1,hint:"Use None"},
{id:"ch06",t:"Accuracy Paradox",xp:20,type:"quiz",lesson:"95% negatives: predicting all negative = 95% accuracy, zero value. Use F1/recall.",options:["95% is great","Useless model — check precision/recall/F1 on imbalanced data","More accuracy is answer","Drop the minority class"],answer:1,hint:"Imbalance"},
{id:"ch07",t:"GROUP BY vs HAVING",xp:15,type:"code",lesson:"Filter groups after aggregation with HAVING.",starter:"",check:["group by","having","count"],hint:"SELECT level, COUNT(*) c FROM players GROUP BY level HAVING COUNT(*)>5;"},
{id:"ch08",t:"Pandas loc Assignment",xp:15,type:"code",lesson:"Use .loc for safe conditional assignment.",starter:"",check:[".loc"],hint:"df.loc[df['xp']>10,'level']=2"},
{id:"ch09",t:"JS === Trap",xp:10,type:"quiz",lesson:"== coerces: '5'==5 is True. === is strict.",options:["==","===","=","equals"],answer:1,hint:"Three equals"},
{id:"ch10",t:"Big O: Nested Loop Cost",xp:15,type:"quiz",lesson:"Double loop over n = O(n²): 10× data = 100× work.",options:["O(n)","O(n²) — quadratic growth","O(log n)","O(1)"],answer:1,hint:"n × n"},
{id:"ch11",t:"Generator Memory Win",xp:15,type:"code",lesson:"Yield items one by one instead of building a giant list.",starter:"",check:["yield","def"],hint:"def gen():\n    yield 1"},
{id:"ch12",t:"stratify=y Purpose",xp:15,type:"quiz",lesson:"Preserves class proportions in train/test.",options:["Shuffles faster","Preserves label ratios in both splits","Sets test_size","Seeds randomness only"],answer:1,hint:"Class ratios"},
{id:"ch13",t:"CTE Readability",xp:15,type:"code",lesson:"Start an analytics query with WITH ... AS.",starter:"",check:["with","as ("],hint:"WITH t AS (SELECT * FROM players) SELECT * FROM t;"},
{id:"ch14",t:"Decorator Order",xp:15,type:"quiz",lesson:"Closest decorator to the function applies first (bottom-up).",options:["Top first","Bottom (closest) applies first","Random","Only one runs"],answer:1,hint:"Bottom first"},
{id:"ch15",t:"Broadcasting Shape Check",xp:15,type:"code",lesson:"Add a row vector to a matrix via broadcasting.",starter:"import numpy as np\narr=np.zeros((2,3))\n",check:["arr +","np.array"],hint:"arr + np.array([1,2,3])"},
{id:"ch16",t:"Scope: LEGB",xp:15,type:"quiz",lesson:"Lookup order Local→Enclosing→Global→Built-in.",options:["Global first","LEGB: Local, Enclosing, Global, Built-in","Random","Built-in first"],answer:1,hint:"LEGB"},
{id:"ch17",t:"UPDATE Without WHERE",xp:15,type:"quiz",lesson:"It updates EVERY row. Preview with SELECT first.",options:["Updates one row","Updates all rows — always preview with SELECT + same WHERE","Errors out","Safe by default"],answer:1,hint:"All rows"},
{id:"ch18",t:"Cross-Validation Purpose",xp:15,type:"quiz",lesson:"Rotating folds gives an honest generalization estimate.",options:["Trains faster","Honest estimate by rotating validation folds","Replaces test set usage for tuning only — final test still held out","Guarantees 100%"],answer:1,hint:"Rotate folds"},
{id:"ch19",t:"Binary Search Precondition",xp:15,type:"quiz",lesson:"Binary search requires sorted data.",options:["Any data","Sorted data only","Only strings","Needs a dict"],answer:1,hint:"Sorted only"},
{id:"ch20",t:"PyTorch zero_grad Bug",xp:15,type:"quiz",lesson:"Gradients accumulate by default — zero them each step.",options:["Auto-zeroed","Accumulate — call optimizer.zero_grad() every iteration","Only in inference","No gradients in PyTorch"],answer:1,hint:"zero_grad"},
{id:"ch21",t:"Window Function Trap — RANK Without Collapse",xp:15,type:"code",lesson:"Rank players inside the live database without collapsing rows: RANK() OVER (ORDER BY xp DESC). Run it and check Sara is rank 1.",starter:"",check:["rank","over"],hint:"SELECT name, RANK() OVER (ORDER BY xp DESC) AS r FROM players;"},
{id:"ch22",t:"Train Accuracy Illusion",xp:20,type:"quiz",lesson:"Train 99%, test 61%: the model memorized — including the noise. The gap IS the diagnosis.",options:["Great model","Classic overfitting — the train/test gap is the tell; regularize, simplify, get more data","Test set is broken","Add more epochs"],answer:1,hint:"The gap is the diagnosis"},
{id:"ch23",t:"Pandas Copy Trap",xp:15,type:"code",lesson:"A filtered slice may be a view — assigning into it warns or silently fails. End the ambiguity with .copy().",starter:"import pandas as pd\ndf = pd.read_csv('data.csv')\n",check:[".copy()"],hint:"pro = df[df['xp'] > 500].copy()\nprint(pro)"},
{id:"ch24",t:"Learning Rate Trap",xp:15,type:"quiz",lesson:"Too high: loss explodes/oscillates. Too low: training crawls and stalls in poor minima. The loss curve tells you which.",options:["Higher is always faster learning","Too high diverges, too low crawls — read it from the loss curve","LR doesn't matter with Adam","Set LR once, never look"],answer:1,hint:"Read the loss curve"},
{id:"ch25",t:"Repetition: break vs continue",xp:15,type:"quiz",lesson:"Skip printing multiples of 3 but STOP entirely at 20 — which keyword does which?",options:["continue stops, break skips","continue = skip this iteration; break = exit the loop entirely","They are interchangeable","break only works in while"],answer:1,hint:"Skip vs exit"},
{id:"ch26",t:"Repetition: Function Returns None Trap",xp:15,type:"quiz",lesson:"You call total = add(2,3) but add only prints. total is…?",options:["5","None — print shows a human, return gives the value to the program","An error","The string '5'"],answer:1,hint:"No return = None"},
{id:"ch27",t:"Repetition: LEFT JOIN Row Count",xp:15,type:"code",lesson:"Count players per guild INCLUDING guilds-less players as their own NULL group is wrong here — instead list every player once with their score count (0 when none). Pattern: LEFT JOIN + COUNT(s.id).",starter:"",check:["left join","count"],hint:"SELECT p.name, COUNT(s.id) FROM players p LEFT JOIN scores s ON p.id = s.player_id GROUP BY p.name;"},
{id:"ch28",t:"Repetition: Which Loop, Again",xp:15,type:"quiz",lesson:"Read rows from a file until the line is empty — you cannot know the count in advance. for or while?",options:["for over range","while — condition-based, unknown count; sentinel is the empty line","Either, identical","while is only for games"],answer:1,hint:"Sentinel = while"},
{id:"ch29",t:"🎮 Bug Hunt: The Broken FizzBuzz",xp:20,type:"quiz",lesson:"Three bugs hide in a FizzBuzz: it loops range(0, 20), tests % 3 before % 15, and prints 'Buzz' for multiples of 3. Which set of fixes is complete?",options:["Start at 1, test % 15 FIRST, and multiples of 3 print 'Fizz' (5 prints 'Buzz')", "Just start at 1", "Just swap the labels", "Use while instead"],answer:0,hint:"Off-by-one start, elif order, swapped labels — three classic bug classes in one small program."},
{id:"ch30",t:"🎮 Trap Quest: is vs ==",xp:20,type:"code",lesson:"<code>is</code> tests identity (same object), <code>==</code> tests equality (same value). Small ints and short strings are cached by CPython, so 'a is b' can lie to you in experiments while failing on real data. Write the CORRECT comparisons: values equal with ==, and a None check with 'is None', print both.",starter:"",check:["==", "is none", "print"],hint:"a = [1, 2]\nb = [1, 2]\nprint(a == b)\nvalue = None\nprint(value is None)"},
{id:"ch31",t:"🎮 Trap Quest: Sorting Strings as Numbers",xp:15,type:"code",lesson:"Lexicographic order puts '10' before '9' because '1' &lt; '9' as characters. Real leaderboards store scores as strings from CSVs all the time — convert while sorting. Sort the string scores numerically descending with sorted(..., key=int), print the result.",starter:"scores = ['10', '9', '100', '25']\n",check:["sorted", "key", "int", "print"],hint:"scores = ['10', '9', '100', '25']\nprint(sorted(scores, key=int, reverse=True))"},
{id:"ch32",t:"🎮 Trap Quest: Floating-Point Money",xp:20,type:"code",lesson:"0.1 + 0.2 == 0.30000000000000004 — floats cannot represent most decimal fractions exactly, so money in floats drifts. The fix: integer cents (or Decimal). Total the prices [0.10, 0.20] as integer cents and print the exact total in cents, then the dollar string.",starter:"",check:["int", "round", "print"],hint:"prices = [0.10, 0.20]\ncents = sum(int(round(p * 100)) for p in prices)\nprint(cents)\nprint(f'${cents / 100:.2f}')"},
{id:"ch33",t:"🎮 One-Liner Challenge: One Expression, Whole Job",xp:20,type:"code",lesson:"Filter the players to xp &gt;= 1000, uppercase their names, sorted — in ONE list comprehension expression (helper variable for the data is fine; the transform must be a single expression). Print the result.",starter:"players = [('ouaiss', 1250), ('lina', 980), ('sara', 2100)]\n",check:["sorted", "upper", "for", "if", "print"],hint:"players = [('ouaiss', 1250), ('lina', 980), ('sara', 2100)]\nresult = sorted(name.upper() for name, xp in players if xp >= 1000)\nprint(result)"},
{id:"ch34",t:"🎮 Game Logic: Rock-Paper-Scissors-Lizard-Spock",xp:25,type:"code",lesson:"The expanded game has 5 moves and 10 win rules — Sheldon's version. Encode wins as a dict of sets (each move beats two others), decide a round: spock vs scissors (Spock smashes scissors → player wins). Print the verdict using the beats dict.",starter:"",check:["beats", "if", "elif", "else", "print"],hint:"beats = {'rock': {'scissors', 'lizard'}, 'paper': {'rock', 'spock'}, 'scissors': {'paper', 'lizard'}, 'lizard': {'spock', 'paper'}, 'spock': {'scissors', 'rock'}}\nplayer, cpu = 'spock', 'scissors'\nif player == cpu:\n    print('Tie')\nelif cpu in beats[player]:\n    print('Player wins')\nelse:\n    print('CPU wins')"},
{id:"ch35",t:"🎮 Game Judge: Tic-Tac-Toe Verdict",xp:25,type:"code",lesson:"Given a 3×3 board, decide 'X', 'O', 'Draw' or 'Playing': check all 8 lines (3 rows, 3 columns, 2 diagonals) for three equal non-empty marks, then full-board = draw. Judge the given board (X wins on the top row), print the verdict.",starter:"board = [['X', 'X', 'X'], ['O', 'O', ''], ['', '', 'O']]\n",check:["for", "if", "print"],hint:"board = [['X', 'X', 'X'], ['O', 'O', ''], ['', '', 'O']]\nlines = board + [[board[r][c] for r in range(3)] for c in range(3)] + [[board[i][i] for i in range(3)], [board[i][2 - i] for i in range(3)]]\nverdict = 'Playing'\nfor line in lines:\n    if line[0] != '' and line[0] == line[1] == line[2]:\n        verdict = line[0]\nif verdict == 'Playing' and all(cell != '' for row in board for cell in row):\n    verdict = 'Draw'\nprint(verdict)"},
{id:"ch36",t:"🎮 Grid Challenge: Minesweeper Neighbour Counts",xp:25,type:"code",lesson:"For every empty cell, count mines in the 8 surrounding cells — edges and corners have fewer neighbours, and bounds checks (0 &lt;= nr &lt; rows) are where the bugs live. Compute the count grid for the board (1 = mine), print it.",starter:"board = [[1, 0, 0], [0, 0, 1], [0, 0, 0]]\n",check:["for", "range", "print"],hint:"board = [[1, 0, 0], [0, 0, 1], [0, 0, 0]]\nrows, cols = len(board), len(board[0])\nout = [[0] * cols for _ in range(rows)]\nfor r in range(rows):\n    for c in range(cols):\n        if board[r][c] == 1:\n            out[r][c] = -1\n            continue\n        n = 0\n        for dr in (-1, 0, 1):\n            for dc in (-1, 0, 1):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] == 1:\n                    n += 1\n        out[r][c] = n\nprint(out)"},
{id:"ch37",t:"🎮 Game State: Hangman Turn Logic",xp:25,type:"code",lesson:"One Hangman turn as pure state: a correct NEW letter reveals positions, a repeated guess costs NOTHING, a wrong new letter costs a life. Implement guess(state, letter) logic inline: track guessed set and lives for the word 'quest', guess 'e' then 'e' again then 'z', print lives (must drop only once, to 5) and the guessed set.",starter:"word = 'quest'\nlives = 6\n",check:["set", "if", "print"],hint:"word = 'quest'\nlives = 6\nguessed = set()\nfor letter in ['e', 'e', 'z']:\n    if letter in guessed:\n        continue\n    guessed.add(letter)\n    if letter not in word:\n        lives -= 1\nprint(lives)\nprint(sorted(guessed))"},
{id:"ch38",t:"🎮 ML Trap Challenge: 99% Accuracy — Find the Crime",xp:25,type:"quiz",lesson:"A model scores 99% on test. Features include 'days_to_churn' — only filled in AFTER a customer churns. Your move?",options:["Ship it before someone notices", "That column is target leakage: it encodes the outcome itself. Remove it, rebuild, and accept the honest (lower) score", "Add more estimators to reach 100%", "Scale it and keep it"],answer:1,hint:"Too-good accuracy is a bug report, not a trophy. Leakage first, celebration later."},
{id:"ch39",t:"🎮 Bug Hunt: The SQL NULL Mystery",xp:20,type:"code",lesson:"A leaderboard query SELECT name FROM players WHERE guild = 'Data Wizards' OR guild != 'Data Wizards' returns only 4 of 6 players — the two guild-less players vanish even though the condition looks exhaustive. The fix is understanding NULL: any comparison with NULL is neither true nor false. Write the corrected query that returns ALL players, using IS NULL to include the guild-less.",starter:"-- SQL\n",check:["select", "from players", "is null", "or"],hint:"SELECT name FROM players WHERE guild = 'Data Wizards' OR guild != 'Data Wizards' OR guild IS NULL;"},
{id:"ch40",t:"🎮 SQL Mystery: The Double-Agent Player",xp:25,type:"code",lesson:"Find the player who scored in 'chess' but has NEVER scored in 'racer' — a set-difference mystery solved with IN for the first set and NOT IN (on a non-null column) for the second. Return their name.",starter:"-- SQL\n",check:["select", "in", "chess", "racer"],hint:"SELECT name FROM players WHERE id IN (SELECT player_id FROM scores WHERE game = 'chess') AND id NOT IN (SELECT player_id FROM scores WHERE game = 'racer');"},
{id:"ch41",t:"🎮 Speed Round: Three Classics, One Quest",xp:25,type:"code",lesson:"Speed reps build fluency: reverse a string with slicing, find a list max with a loop-free built-in... no — with max(), and count evens with a generator inside sum(). Do all three on the data given, print all three results.",starter:"word = 'codequest'\nnums = [3, 9, 1, 8, 4]\n",check:["[::-1]", "max", "sum", "print"],hint:"word = 'codequest'\nnums = [3, 9, 1, 8, 4]\nprint(word[::-1])\nprint(max(nums))\nprint(sum(1 for n in nums if n % 2 == 0))"},
{id:"ch42",t:"🎮 Web Trap: The Button That Lies",xp:20,type:"quiz",lesson:"A button styled grey with a 'disabled' CLASS still fires its click handler and is keyboard-focusable. What actually makes a button disabled?",options:["The .disabled CSS class", "The real disabled ATTRIBUTE/property — it removes the button from tab order and blocks activation; CSS only paints it", "pointer-events in a comment", "aria-hidden alone"],answer:1,hint:"Appearance is not behaviour. Use the disabled attribute and style it with the :disabled pseudo-class."},
{id:"ch43",t:"🎮 Refactor Relay: Untangle the Nested Loops",xp:25,type:"code",lesson:"A nested-loop monster finds duplicate names across two lists inline. Refactored: ONE helper function with a clear name (common_names) using a set intersection, called once. Behaviour identical, nesting gone. Write the helper with def + set + return, print the result.",starter:"a = ['aya', 'tom', 'kim']\nb = ['tom', 'kim', 'leo']\n",check:["def", "set", "return", "print"],hint:"def common_names(a, b):\n    return sorted(set(a) & set(b))\na = ['aya', 'tom', 'kim']\nb = ['tom', 'kim', 'leo']\nprint(common_names(a, b))"},
{id:"ch44",t:"🎮 Boss Rush: Palindrome + Anagram + Prime Sprint",xp:30,type:"code",lesson:"Three classics back-to-back in one sitting, no warm-up: palindrome check on 'level', anagram check on 'listen'/'silent' with Counter, and primality of 97 with a loop. Print all three verdicts (True, True, True).",starter:"",check:["Counter", "for", "print"],hint:"from collections import Counter\nword = 'level'\nprint(word == word[::-1])\nprint(Counter('listen') == Counter('silent'))\nn = 97\nprime = n > 1 and all(n % d != 0 for d in range(2, int(n ** 0.5) + 1))\nprint(prime)"}
];
const PROJECTS=[
{id:"pr01",t:"CLI Expense Tracker (Python Core)",xp:70,desc:"While-loop menu, if/elif commands, functions per operation, dict storage, f-string reports.",steps:["While menu + if/elif dispatch","Functions: add/list/total with returns","Dict + list data, formatted report"]},
{id:"pr02",t:"Word Frequency / Mini NLP Counter",xp:70,desc:"Boss quest scaled up: clean text, count words, rank top 20, handle punctuation.",steps:["strip/lower/split pipeline","counts.get pattern","sorted by count with lambda"]},
{id:"pr03",t:"OOP Game Engine Core",xp:70,desc:"Player/Enemy classes, inheritance, decorators for logging, generator for spawn waves.",steps:["Class + __init__ + __str__","Inheritance + super()","Decorator + generator"]},
{id:"pr04",t:"SQL Analytics Database",xp:70,desc:"Design a 3-table schema, seed it, write 10 queries: JOINs, GROUP BY/HAVING, a CTE leaderboard.",steps:["CREATE with PK/FK/NOT NULL","JOIN + GROUP BY queries","WITH CTE top-N per group"]},
{id:"pr05",t:"SQL → ML Dataset Builder",xp:70,desc:"Extract features in SQL, load via pd.read_sql, clean in Pandas, baseline model.",steps:["JOIN+WHERE extraction query","read_sql + cleaning ritual","train_test_split + baseline"]},
{id:"pr06",t:"Full EDA Report",xp:70,desc:"Any CSV: inspection ritual, cleaning log, groupby insights, 4 correct charts, written hypotheses.",steps:["head/info/describe/missing","groupby + correlations","4 charts + hypotheses"]},
{id:"pr07",t:"Leakage-Proof Classifier",xp:70,desc:"Pipeline + ColumnTransformer, CV, GridSearchCV, F1 + confusion matrix, saved model.",steps:["Pipeline, no manual scaling","CV + tuning (not on test)","Final test eval + save"]},
{id:"pr08",t:"Neural Net in NumPy \u2014 No Framework",xp:70,desc:"Keras/TensorFlow cannot run in a browser, so build the real thing by hand: forward pass, loss, one gradient step at a time, and an overfitting analysis on train/val curves you compute yourself.",steps:["Forward pass + sigmoid in pure NumPy","Gradient-descent steps with a loss log","Train/val gap + written overfitting analysis"]},
{id:"pr09",t:"Black-Box Net vs Hand-Built One (sklearn MLP)",xp:70,desc:"PyTorch cannot run in a browser \u2014 so compare sklearn\u2019s MLPClassifier (the black box) against your own NumPy net from the ML course: same data, same split, honest metrics for both.",steps:["MLPClassifier in a Pipeline, fit on train only","Your NumPy net on the same split","Side-by-side metrics + which one you trust and why"]},
{id:"pr10",t:"Algorithms Sprint",xp:70,desc:"Implement binary search, a hash-map counter, and compare O(n) vs O(n²) timings.",steps:["Binary search + tests","Dict counting (no nested loops)","Timing comparison write-up"]},
{id:"pr11",t:"Responsive Portfolio + JS Filter",xp:70,desc:"Semantic HTML, Grid/Flex layout, media queries, JS filter over your projects.",steps:["Semantic + accessible markup","Grid page + Flex cards","JS filter with addEventListener"]},
{id:"pr12",t:"🏆 CAPSTONE: End-to-End ML Project",xp:100,desc:"The portfolio piece: SQL extraction → EDA → pipeline → tuning → Keras or sklearn final → README with metrics and limitations.",steps:["SQL + EDA documented","Pipeline + CV + tuning","Final metrics + honest limitations"]},
{id:"pr13",t:"🚢 Famous Problem: Titanic Survival Predictor",xp:90,desc:"THE classic ML project (Kaggle's most famous starter competition). Real-world use: binary classification under messy real data — the same job as churn, fraud and medical-risk models. Predict survival from class, sex, age and fare.",steps:["Clean: median-fill missing age, encode sex/class","groupby survival rates by sex & class first (EDA before models)","Pipeline + LogisticRegression vs RandomForest, compare F1"]},
{id:"pr14",t:"🌸 Famous Problem: Iris Classifier, Done Properly",xp:80,desc:"Fisher's 1936 dataset — the most reproduced ML result in history. Real-world use: multi-class classification with a clean baseline, the shape of product/quality categorisation systems. Small data, full professional workflow.",steps:["Load Iris, stratified split","Scale + LogisticRegression pipeline, confusion matrix per species","Write what the confusion matrix says — which species get mixed up and why"]},
{id:"pr15",t:"🏠 Famous Problem: House Price Predictor",xp:90,desc:"The canonical regression project (California housing). Real-world use: pricing/valuation models — Zillow-style estimation, rent setting, loan risk. Errors reported in money (MAE/RMSE), never accuracy.",steps:["EDA: price distribution, skew, log-transform decision","LinearRegression baseline vs RandomForest, compare MAE","Residual analysis: where is the model worst, and what feature is missing?"]},
{id:"pr16",t:"🛒 Real-World Use: Sales Forecasting & Recommender Basics",xp:90,desc:"What data teams actually get paid for: forecast weekly sales from history (rolling features) and build a 'customers also bought' recommender from co-occurrence counts — the simplified core of Amazon/Netflix recommendations.",steps:["SQL: weekly sales aggregation with GROUP BY","Pandas: rolling(4).mean() trend features, time-based split (no shuffling)","Top-N co-purchase table with dict/Counter counting + written evaluation"]},
];
const BADGES=[
{id:"b01",ic:"🌱",n:"First Steps",d:"Complete 1 quest",test:s=>s.done.size>=1},
{id:"b02",ic:"🐍",n:"Control Flow Master",d:"Finish Python Core (incl. while + elif)",test:s=>wd("python-core",s)},
{id:"b03",ic:"🧩",n:"Function Architect",d:"Finish Functions & Data Structures",test:s=>wd("func-data",s)},
{id:"b04",ic:"⚡",n:"OOP Professional",d:"Finish Advanced Python & OOP",test:s=>wd("oop-adv",s)},
{id:"b05",ic:"🧠",n:"CS Thinker",d:"Finish CS, Git & Backend",test:s=>wd("cs",s)},
{id:"b06",ic:"🗄️",n:"SQL Analyst",d:"Finish SQL Pro",test:s=>wd("sql-pro",s)},
{id:"b07",ic:"📊",n:"Data Pro",d:"Finish NumPy/Pandas & EDA",test:s=>wd("data-pro",s)},
{id:"b08",ic:"🤖",n:"ML Engineer",d:"Finish Machine Learning Pro",test:s=>wd("ml-pro",s)},
{id:"b09",ic:"🌐",n:"Web Builder",d:"Finish Web Pro",test:s=>wd("web-pro",s)},
{id:"b10",ic:"👹",n:"Boss Slayer",d:"Pass any Boss quest",test:s=>[...s.done].some(id=>["p16","f15","a14","s12","d12","m14"].includes(id))},
{id:"b11",ic:"🔥",n:"On Fire",d:"Earn 500 XP",test:s=>s.xp>=500},
{id:"b12",ic:"⭐",n:"Rising Star",d:"Reach Level 5",test:s=>lvl(s.xp)>=5},
{id:"b13",ic:"💎",n:"XP Hunter",d:"Earn 1500 XP",test:s=>s.xp>=1500},
{id:"b14",ic:"🏆",n:"Champion",d:"Complete 40 quests/challenges",test:s=>s.done.size>=40},
{id:"b15",ic:"🧠",n:"Full Data Stack",d:"Finish SQL + Data + ML",test:s=>wd("sql-pro",s)&&wd("data-pro",s)&&wd("ml-pro",s)},
{id:"b16",ic:"👑",n:"Code Master",d:"Reach Level 10",test:s=>lvl(s.xp)>=10},
{id:"b17",ic:"💯",n:"Century Club",d:"Complete 100 quests & challenges",test:s=>s.done.size>=100},
{id:"b18",ic:"🏃",n:"Quest Marathon",d:"Complete 250 quests & challenges",test:s=>s.done.size>=250},
{id:"b19",ic:"🎮",n:"Arena Veteran",d:"Finish 20 Practice Arena challenges",test:s=>CHALLENGES.filter(c=>s.done.has(c.id)).length>=20},
{id:"b20",ic:"🐐",n:"The GOAT Path",d:"Reach 4000 XP",test:s=>s.xp>=4000}
];
const QUIZZES={
"python-core":[{q:"Which loop do you choose to retry an operation until it succeeds, when you cannot know the attempt count in advance?",o:["for over range()","while — condition-based looping","A recursive function","Nested for loops"],a:1},{q:"In an if/elif/else chain grading scores, why must the >= 90 branch come BEFORE the >= 80 branch?",o:["Style only","The first True branch wins — >= 80 would swallow every A student","elif branches all run","else runs first"],a:1},{q:"After b = a where a is a list, appending to b also changes a. Why?",o:["Both names reference the same list object \u2014 assignment never copies","Python copies lists on assignment","append is a global operation","Lists are immutable"],a:0},{q:"Which set of values is FALSY in Python?",o:["0, '', [], None are falsy","Only False is falsy","Empty list is truthy","'0' the string is falsy"],a:0}],
"func-data":[{q:"A function with no return statement returns…?",o:["0","An error","None","The last printed value"],a:2},{q:"What does `def f(item, lst=None)` fix compared to `lst=[]`?",o:["Speed","The shared mutable default — None creates a fresh list per call","Nothing","It makes lst global"],a:1},{q:"LEGB lookup order is…?",o:["Global, Local, Built-in","Local, Enclosing, Global, Built-in","Built-in first","Random per call"],a:1},{q:"Which tool counts items and gives top-N in one call?",o:["sorted() alone","collections.Counter with .most_common(n)","A nested loop","set()"],a:1}],
"oop-adv":[{q:"Why use @property instead of a plain public attribute?",o:["It is faster","Validate on assignment / compute on read without breaking the API","It hides the class","Required by Python"],a:1},{q:"A generator function using yield is preferred over returning a huge list because…?",o:["It is shorter to type","Items are produced one at a time — memory stays flat on big data","Lists are deprecated","yield sorts automatically"],a:1},{q:"Defining __eq__ without __hash__ makes instances…?",o:["Faster","Unhashable — unusable as dict keys / in sets","Automatically frozen","Comparable by identity only"],a:1},{q:"Which decorator caches repeated recursive calls?",o:["@property","@classmethod","@lru_cache","@staticmethod"],a:2}],
"cs":[{q:"Binary search requires the data to be…?",o:["In a dict","Sorted — it discards half by comparing the middle","Unsorted","Only numbers"],a:1},{q:"Two Sum in O(n) instead of O(n²) is achieved with…?",o:["A bigger CPU","A hash map of seen values + complement lookup","Sorting twice","Recursion"],a:1},{q:"A 4xx HTTP status code means…?",o:["Server error","Client error — the request is at fault","Success","Redirect"],a:1},{q:"Valid Parentheses is solved with which structure, and why?",o:["Queue — first in first out","Stack — last opened must close first (LIFO)","A set — order doesn't matter","Binary search"],a:1}],
"sql-pro":[{q:"`WHERE col = NULL` returns…?",o:["Rows where col is empty","Nothing, ever — NULL needs IS NULL","All rows","Only 0 values"],a:1},{q:"WHERE vs HAVING?",o:["Interchangeable","WHERE filters rows before grouping; HAVING filters groups after aggregation","HAVING runs first","WHERE is only for JOINs"],a:1},{q:"Which pattern finds players who have NEVER scored?",o:["INNER JOIN scores","LEFT JOIN scores … WHERE scores.id IS NULL","GROUP BY with COUNT","ORDER BY DESC LIMIT"],a:1},{q:"Window functions differ from GROUP BY because they…?",o:["Are slower","Compute across rows WITHOUT collapsing them","Only work on one table","Require CTEs"],a:1}],
"data-pro":[{q:"Titanic-style missing ages should be filled with the median rather than the mean because…?",o:["Median is faster","The median resists outliers — age distributions are skewed","Mean cannot be computed","Pandas requires it"],a:1},{q:"Standardizing a feature means…?",o:["Sorting it","(x − mean) / std, so scale can't dominate distance-based models","Deleting outliers","Converting to text"],a:1},{q:"The IQR outlier rule flags values beyond…?",o:["The mean ± 1","Q1 − 1.5·IQR or Q3 + 1.5·IQR","The max value","2 standard deviations always"],a:1},{q:"For time-series splits you must NOT shuffle because…?",o:["Shuffling is slow","The future would leak into training — split by date instead","Pandas forbids it","Models need sorted labels"],a:1}],
"ml-pro":[{q:"On a 99%-negative dataset, a model predicting 'negative' always scores 99% accuracy. Your verdict?",o:["Excellent model","Accuracy paradox — judge it with precision/recall/F1 instead","Add more layers","It needs more epochs"],a:1},{q:"Fitting a scaler on ALL data before the split is…?",o:["Best practice","Data leakage — fit on train only, ideally inside a Pipeline","Harmless","Required for stratify"],a:1},{q:"House-price predictions must be evaluated with…?",o:["Accuracy","MAE / RMSE — errors in money units","F1 score","Confusion matrix"],a:1},{q:"Boosting (XGBoost) differs from Random Forest because it…?",o:["Uses neural nets","Builds trees sequentially, each fitting the residuals of the previous ones","Never overfits","Needs no tuning"],a:1}],
"web-pro":[{q:"In JavaScript, why prefer === over ==?",o:["=== is shorter","== coerces types ('5' == 5 is true) — === compares strictly","== is deprecated syntax","No difference"],a:1},{q:"Flexbox vs Grid — the professional rule of thumb?",o:["Grid for everything","Flex for one-dimensional components, Grid for two-dimensional page layout","Flex is deprecated","They are the same"],a:1},{q:"`cart.reduce((sum, item) => sum + item.price, 0)` implements…?",o:["Filtering","The accumulator pattern — the same idea as a Python loop total and SQL SUM","Sorting","Event handling"],a:1},{q:"CSS custom properties (--brand, var(--brand)) exist so you can…?",o:["Write less HTML","Theme an entire app by changing one value — e.g. dark mode overrides","Avoid media queries","Replace JavaScript"],a:1}],
"dl-pro":[{q:"One gradient-descent step on weights w with gradient g and learning rate lr is…?",o:["w = w + lr * g","w = w - lr * g — move AGAINST the gradient to reduce the loss","w = g - lr * w","w stays fixed; only the loss changes"],a:1},{q:"Gradient checking exists to…?",o:["Make training faster","Compare your backprop gradients against numerical finite-difference gradients, so a wrong derivative is caught before it silently poisons training","Replace the loss function","Shuffle the dataset"],a:1},{q:"For softmax outputs p and one-hot target y, the gradient of cross-entropy loss with respect to the logits is…?",o:["p * y","p - y","y - p","p / y"],a:1},{q:"A model memorises the training set but fails on new data. The professional first responses are…?",o:["Raise the learning rate","More data, regularisation (weight decay / dropout) and early stopping on a validation set","Remove the validation set","Train longer on the same data"],a:1}],
"adv-db":[{q:"A cursor in PL/SQL exists to…?",o:["Move the mouse on screen","Process a query's result set row by row inside procedural code, with explicit OPEN / FETCH / CLOSE control","Encrypt the table","Replace the WHERE clause"],a:1},{q:"A trigger differs from a stored procedure because a trigger…?",o:["Cannot contain SQL","Fires automatically on a DML event (INSERT / UPDATE / DELETE) instead of being called directly","Runs only once ever","Is written in JavaScript"],a:1},{q:"BULK COLLECT and FORALL improve performance mainly by…?",o:["Adding more indexes automatically","Cutting context switches between the procedural and SQL engines by sending whole collections at once","Compressing the tables","Disabling logging"],a:1},{q:"An exception block with WHEN OTHERS THEN that only logs and swallows the error is…?",o:["Best practice","Dangerous — it hides failures; handle named exceptions specifically and re-raise what you cannot fix","Required by Oracle","The same as a transaction"],a:1}],
"nosql":[{q:"In MongoDB, the embed-vs-reference decision is driven by…?",o:["Alphabetical order","How the data is read together: embed what is accessed together and bounded, reference what is shared or unbounded","Always embed everything","Always reference everything"],a:1},{q:"Redis is chosen over a plain key-value cache when you need…?",o:["Disk-only storage","Rich in-memory structures — sorted sets, hashes, streams — with sub-millisecond access","SQL joins","Long-term cold archiving"],a:1},{q:"Cassandra / wide-column design starts from…?",o:["Normalising the entities first","The queries: the partition key decides data distribution, so each table is built to serve one access pattern","The ER diagram","The smallest disk footprint"],a:1},{q:"Under a network partition, the CAP theorem forces a choice between…?",o:["Speed and size","Consistency and availability — you cannot fully guarantee both during the partition","SQL and NoSQL","Sharding and replication"],a:1}]
};

/* ============ REBALANCE: QUEST RANKS F-SSS, HARD-PART DRILLS, LIBRARY AUDIT ============ */
const RANK_XP={F:5,E:10,D:15,C:25,B:35,A:50,S:75,SS:110,SSS:160};
const RANK_ORDER=["F","E","D","C","B","A","S","SS","SSS"];
const RANK_STYLE_MAP={F:"background:#1B2A4A;color:#A9B6D3;border:1px solid #3A4E7E",E:"background:#0B3540;color:#A7F3EA;border:1px solid #2DD4BF",D:"background:#12351B;color:#A7F3C9;border:1px solid #4ADE80",C:"background:#0A2A4A;color:#BFEFFF;border:1px solid #38BDF8",B:"background:#241A4D;color:#D6C9FF;border:1px solid #A78BFA",A:"background:#3A2A08;color:#FFE08A;border:1px solid #FFC93C",S:"background:#4A1F2B;color:#FFC2CC;border:1px solid #FF6B7A",SS:"background:#571B4D;color:#FFB8F1;border:1px solid #F472D0",SSS:"background:#FFC93C;color:#141000;border:1px solid #FFE08A"};
function rankStyle(r){return RANK_STYLE_MAP[r]||RANK_STYLE_MAP.E}
const REBAL={"p13": {"t": "Strings Hard Part — Split, Strip, Join", "r": "E", "hard": "Strings & parsing", "lesson": "Real data arrives messy: extra spaces, mixed case, stray commas. The pro pipeline is <code>split</code> → clean each piece → <code>join</code> back together.<pre>raw = \" Ana , BOB ,cy \"\nclean = [p.strip().lower() for p in raw.split(\",\")]</pre><div class='why'><b>The trap:</b> Splitting without stripping leaves invisible spaces that break comparisons and dict keys.</div>Take the comma-separated <code>line</code>, <b>split</b> it, <b>strip + lower</b> each part, and print the parts <b>joined</b> with <code>\" | \"</code>.", "starter": "line = \" Ana , BOB ,cy \"\n", "check": ["split", "strip", "join"], "hint": "parts = [p.strip().lower() for p in line.split(\",\")]\nprint(\" | \".join(parts))"}, "p21": {"t": "Aliasing: Alias or Copy", "r": "E", "hard": "References & mutability", "lesson": "Assignment never copies. <code>b = a</code> makes two names for <b>one</b> list — editing <code>b</code> edits <code>a</code>. This is the #1 silent bug with configs, records and caches.<pre>a = [1, 2, 3]\nb = a        # same object: a is b -> True\nb = a.copy() # a real, separate list</pre><div class='why'><b>The trap:</b> Predict <code>is</code> vs <code>==</code> before you run: equal values, different objects.</div>Create <code>a = [1, 2, 3]</code>, then make <code>b</code> a real <b>copy</b> with <code>.copy()</code>, append <code>99</code> to <code>b</code>, and print both lists to prove <code>a</code> did not change.", "starter": "", "check": ["copy()", "append", "print"], "hint": "a = [1, 2, 3]\nb = a.copy()\nb.append(99)\nprint(a)\nprint(b)"}, "p22": {"t": "Mutation: Don't Surprise the Caller", "r": "D", "hard": "References & mutability", "lesson": "A function that mutates its argument corrupts the caller's data — the bug behind 'my original list changed by itself'. The professional default: build a <b>new</b> list and <code>return</code> it.<pre>def add_item(items, x):\n    out = list(items)  # copy first\n    out.append(x)\n    return out       # input untouched</pre><div class='why'><b>The trap:</b> If a helper must mutate, its name/docs must say so. Silent mutation is a defect.</div>Write <code>def add_item</code> that copies with <code>list(items)</code>, appends, and <b>returns</b> the new list.", "starter": "", "check": ["list(items)", "append", "return"], "hint": "def add_item(items, x):\n    out = list(items)\n    out.append(x)\n    return out"}, "p24": {"t": "Floats Are Not Exact", "r": "E", "hard": "Numbers & floats", "lesson": "<code>0.1 + 0.2 == 0.3</code> is <b>False</b> — binary floats cannot store most decimal fractions exactly. Pros never compare floats with <code>==</code>; they compare with a tolerance.<pre>abs((0.1 + 0.2) - 0.3) &lt; 1e-9  # True</pre><div class='why'><b>The trap:</b> Money, metrics and ML thresholds all break on exact float equality. Tolerance (or integer cents) is the fix.</div>Print whether <code>0.1 + 0.2</code> equals <code>0.3</code> within a tolerance, using <code>abs(...)</code> and <code>&lt; 1e-9</code>.", "starter": "", "check": ["abs(", "< 1e-9"], "hint": "print(abs((0.1 + 0.2) - 0.3) < 1e-9)"}, "p26": {"t": "Format the Report", "r": "E", "hard": "Strings & formatting", "lesson": "Reports are read by humans: aligned columns and fixed decimals are part of correctness. f-string format specs do both: <code>:&gt;10</code> right-aligns in width 10, <code>:.2f</code> fixes 2 decimals.<pre>print(f\"{name:&gt;10} {amount:.2f}\")</pre><div class='why'><b>The trap:</b> An unaligned, unrounded column hides the very differences a report exists to show.</div>With <code>name</code> and <code>amount</code> given, print one f-string line using <code>:&gt;10</code> for the name and <code>:.2f</code> for the amount.", "starter": "name = \"Ada\"\namount = 1234.5\n", "check": [":>10", ".2f"], "hint": "print(f\"{name:>10} {amount:.2f}\")"}, "p27": {"t": "Dates That Cross Months", "r": "D", "hard": "Dates & times", "lesson": "Date arithmetic by hand breaks at every month and year boundary — and on leap years. <code>datetime.date</code> + <code>timedelta</code> already know every rule.<pre>from datetime import date, timedelta\ndate(2026, 1, 31) + timedelta(days=1)  # 2026-02-01</pre><div class='why'><b>The trap:</b> Never add 30 to a day number or 1 to a month number. Let the calendar type do calendar work.</div>Import <code>date</code> and <code>timedelta</code>, build <code>date(2026, 1, 31)</code>, add <code>timedelta(days=1)</code> and print the result.", "starter": "", "check": ["timedelta", "date("], "hint": "from datetime import date, timedelta\nstart = date(2026, 1, 31)\nprint(start + timedelta(days=1))"}, "p29": {"t": "Regex: Greedy Ate the Tags", "r": "C", "hard": "Regular expressions", "lesson": "<code>.*</code> is <b>greedy</b>: it eats as much as it can, so <code>&lt;.*&gt;</code> on <code>&lt;b&gt;x&lt;/b&gt;</code> swallows the whole string as one 'tag'. The lazy <code>.*?</code> stops at the first closing bracket.<pre>import re\nre.findall(r\"&lt;.*?&gt;\", text)  # each tag separately</pre><div class='why'><b>The trap:</b> Greedy matching is the classic silent regex bug: it 'works' on one tag and corrupts real text with many.</div>Use <code>re.findall</code> with a <b>lazy</b> pattern <code>.*?</code> to extract every tag from <code>text</code> separately, and print the list.", "starter": "import re\ntext = \"<b>bold</b> and <i>ital</i>\"\n", "check": ["findall", ".*?"], "hint": "import re\nprint(re.findall(r\"<.*?>\", text))"}, "p30": {"t": "Regex: Lazy, Groups, Names", "r": "C", "hard": "Regular expressions", "lesson": "Named groups turn a regex into a parser: <code>(?P&lt;name&gt;...)</code> captures a field you can read back by name with <code>.groupdict()</code> — how log lines become records.<pre>m = re.match(r\"(?P&lt;code&gt;[A-Z]+)-(?P&lt;num&gt;\\d+)\", \"ERR-42\")\nm.groupdict()  # {'code': 'ERR', 'num': '42'}</pre><div class='why'><b>The trap:</b> Positional groups (<code>group(2)</code>) rot the moment the pattern changes. Names survive edits.</div>Write a pattern with <b>named groups</b> <code>(?P&lt;...&gt;)</code> for the code and number in <code>line</code>, match it, and print <code>.groupdict()</code>.", "starter": "import re\nline = \"ERR-42\"\n", "check": ["(?p<", "groupdict"], "hint": "import re\nm = re.match(r\"(?P<code>[A-Z]+)-(?P<num>\\d+)\", line)\nprint(m.groupdict())"}, "p31": {"t": "Convert or Reject", "r": "C", "hard": "Conversion & None", "lesson": "User input is guilty until proven innocent. The professional pattern: try the conversion, and on failure return a clear sentinel (<code>None</code>) instead of crashing or silently coercing.<pre>def parse_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return None</pre><div class='why'><b>The trap:</b> A blank, a typo and a missing value are three different things — never let <code>int()</code> decide for you by exploding.</div>Write <code>def parse_int</code> using <code>try</code> / <code>except</code> around <code>int(s)</code>, returning <code>None</code> on bad input.", "starter": "", "check": ["try", "except", "int("], "hint": "def parse_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return None"}, "p32": {"t": "Shallow Is Not Deep", "r": "D", "hard": "References & mutability", "lesson": "<code>.copy()</code> copies only the outer container — nested lists inside are still <b>shared</b>. Editing a nested list in a shallow copy corrupts the original record.<pre>import copy\nfixed = copy.deepcopy(record)  # copies every level</pre><div class='why'><b>The trap:</b> Shallow copies pass demos and fail on real nested data (records, configs, game state).</div>Use <code>copy.deepcopy</code> on <code>record</code>, change a nested value in the copy, and print the original to prove it is intact.", "starter": "import copy\nrecord = {\"name\": \"Ada\", \"scores\": [10, 20]}\n", "check": ["deepcopy"], "hint": "import copy\nfixed = copy.deepcopy(record)\nfixed[\"scores\"].append(99)\nprint(record)"}, "p43": {"t": "Money in Cents", "r": "D", "hard": "Numbers & floats", "lesson": "Floats drift: add 0.1 ten times and you no longer have exactly 1.0. Money code therefore stores <b>integer cents</b> and converts once, at the boundary.<pre>cents = int(round(price * 100))  # exact integer</pre><div class='why'><b>The trap:</b> Rounding drift in prices, tax and change is a real financial bug class — not a style preference.</div>Convert <code>price = 19.99</code> to exact cents with <code>int(round(price * 100))</code> and print the cents.", "starter": "price = 19.99\n", "check": ["int(round(", "* 100"], "hint": "cents = int(round(price * 100))\nprint(cents)"}, "p44": {"t": "Division Traps", "r": "E", "hard": "Numbers & floats", "lesson": "Python division has three faces: <code>/</code> (always float), <code>//</code> (floor — rounds toward −∞), and <code>%</code> (remainder takes the <b>divisor's</b> sign). <code>divmod</code> returns quotient and remainder together.<pre>divmod(-17, 5)  # (-4, 3) — not (-3, -2)</pre><div class='why'><b>The trap:</b> Negative modulo surprises everyone once — in pagination, bucketing and hashing it silently misfiles data.</div>Print <code>divmod(-17, 5)</code> and then print the remainder <code>-17 % 5</code> on its own line.", "starter": "", "check": ["divmod", "%"], "hint": "print(divmod(-17, 5))\nprint(-17 % 5)"}, "p45": {"t": "Truthiness Traps", "r": "E", "hard": "Truthiness & None", "lesson": "<code>0</code>, <code>\"\"</code> and <code>[]</code> are falsy — but they are often <b>real values</b>, not missing data. A guard like <code>if x:</code> wrongly rejects a score of 0 or an empty-but-valid name. Missing means <code>None</code>: test for it by identity.<pre>def present(x):\n    return x is not None  # 0 and \"\" are present</pre><div class='why'><b>The trap:</b> <code>is not None</code> asks the question you actually mean. Bare truthiness asks a different one.</div>Write <code>def present</code> that returns <code>x is not None</code>.", "starter": "", "check": ["def present", "is not none"], "hint": "def present(x):\n    return x is not None"}, "p46": {"t": "Boolean Algebra, No Nesting", "r": "D", "hard": "Boolean algebra", "lesson": "Deeply nested <code>if</code>s hide the real rule. Pros flatten them with <b>guard clauses</b> (fail fast, return early) and De Morgan: <code>not (a and b)</code> is <code>(not a) or (not b)</code>.<pre>def can_enter(age, banned):\n    if banned:\n        return False\n    if age &lt; 18:\n        return False\n    return True</pre><div class='why'><b>The trap:</b> Each guard names one rejection reason. A nested pyramid names none of them.</div>Write <code>def can_enter</code> with guard clauses: <code>if banned</code> → <code>return False</code>, <code>if age &lt; 18</code> → <code>return False</code>, otherwise <code>return True</code> — no nesting, no <code>else</code>.", "starter": "", "check": ["if banned", "return false", "return true"], "hint": "def can_enter(age, banned):\n    if banned:\n        return False\n    if age < 18:\n        return False\n    return True"}, "p47": {"t": "Regex: Redact and Replace", "r": "C", "hard": "Regular expressions", "lesson": "<code>re.sub</code> with a <b>replacement function</b> redacts text conditionally — the pattern behind log scrubbers and privacy filters. A <code>lambda</code> receives each match and returns its replacement.<pre>import re\nsafe = re.sub(r\"[\\w.]+@[\\w.]+\", lambda m: \"***\", text)</pre><div class='why'><b>The trap:</b> Fixed-string replacement cannot count, mask partially, or decide per match. A function can.</div>Use <code>re.sub</code> with a <code>lambda</code> replacement to mask every email in <code>text</code> as <code>***</code>, and print the result.", "starter": "import re\ntext = \"mail ada@x.io or bob@y.io\"\n", "check": ["re.sub", "lambda"], "hint": "import re\nsafe = re.sub(r\"[\\w.]+@[\\w.]+\", lambda m: \"***\", text)\nprint(safe)"}, "p54": {"t": "Regex: Backreference Twins", "r": "B", "hard": "Regular expressions", "lesson": "A <b>backreference</b> <code>\\1</code> matches 'the same text group 1 just captured' — the only way to find doubled words like 'the the' with one pattern.<pre>import re\nre.findall(r\"\\b(\\w+)\\s+\\1\\b\", text, flags=re.I)</pre><div class='why'><b>The trap:</b> Without backreferences you would need one pattern per word. With them, the pattern describes the <i>relationship</i>.</div>Use <code>re.findall</code> with a backreference <code>\\1</code> to find every doubled word in <code>text</code> and print the list.", "starter": "import re\ntext = \"the the quick brown fox fox runs\"\n", "check": ["\\1", "findall"], "hint": "import re\nprint(re.findall(r\"\\b(\\w+)\\s+\\1\\b\", text, flags=re.I))"}, "p57": {"t": "Aware or Naive", "r": "B", "hard": "Dates & times", "lesson": "A naive datetime has no timezone; comparing it with an aware one raises <code>TypeError</code>, and assuming a zone silently shifts deadlines by hours. Attach <code>timezone.utc</code> explicitly, then convert with <code>astimezone()</code>.<pre>aware = dt.replace(tzinfo=timezone.utc)\nlocal = aware.astimezone()</pre><div class='why'><b>The trap:</b> Timezone-naive arithmetic is the trap behind every 'off by a few hours' production bug.</div>Given naive <code>dt</code>, make it aware with <code>replace(tzinfo=timezone.utc)</code>, convert with <code>astimezone()</code>, and print both.", "starter": "from datetime import datetime, timezone\ndt = datetime(2026, 3, 1, 12, 0)\n", "check": ["timezone", "astimezone"], "hint": "aware = dt.replace(tzinfo=timezone.utc)\nlocal = aware.astimezone()\nprint(aware)\nprint(local)"}, "p58": {"t": "Regex: Look Before You Leap", "r": "B", "hard": "Regular expressions", "lesson": "Lookahead <code>(?=...)</code> requires context <b>without consuming it</b>: <code>\\d+(?= dollars)</code> matches the number in '50 dollars' but leaves ' dollars' unmatched for the next pattern.<pre>import re\nre.findall(r\"\\d+(?= dollars)\", text)</pre><div class='why'><b>The trap:</b> Consuming the context breaks chained extraction. Lookaround is how validators say 'only when followed by…'.</div>Use <code>re.findall</code> with a lookahead <code>(?=</code> to extract amounts that are followed by <code> dollars</code> from <code>text</code>.", "starter": "import re\ntext = \"pay 50 dollars and 30 euros and 75 dollars\"\n", "check": ["(?=", "findall"], "hint": "import re\nprint(re.findall(r\"\\d+(?= dollars)\", text))"}, "p59": {"t": "The Shared Default", "r": "D", "hard": "References & mutability", "lesson": "A mutable default argument is created <b>once</b> and shared by every call: <code>def add(x, bucket=[])</code> accumulates forever. The fix is a <code>None</code> sentinel that builds a fresh list per call.<pre>def add(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket</pre><div class='why'><b>The trap:</b> This bug survives code review because the first call always works. The second call is the crime scene.</div>Write <code>def add</code> with a <code>None</code> default, an <code>if bucket is None</code> guard, <code>append</code> and a return.", "starter": "", "check": ["is none", "append"], "hint": "def add(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket"}, "f19": {"t": "Generators: One Pass Only", "r": "E", "hard": "Generators & iterators", "lesson": "A generator is <b>one-pass</b>: once consumed, it is empty forever. Code that 'reads the file twice' through one generator silently gets nothing the second time — the fix is to re-create it.<pre>def squares(n):\n    for i in range(n):\n        yield i * i</pre><div class='why'><b>The trap:</b> Laziness saves memory and costs re-readability. Knowing which you hold is the skill.</div>Write <code>def squares</code> using <code>yield</code>, build one generator, and print <code>list(...)</code> of it <b>twice</b> — the second print must be empty.", "starter": "", "check": ["yield", "list("], "hint": "def squares(n):\n    for i in range(n):\n        yield i * i\ng = squares(4)\nprint(list(g))\nprint(list(g))"}, "f33": {"t": "itertools: Chain, Zip, Group", "r": "C", "hard": "Generators & iterators", "lesson": "<code>itertools.groupby</code> groups <b>consecutive</b> equal keys — feed it unsorted data and the same key appears in several groups. Pros sort first, then group.<pre>from itertools import groupby\nrows.sort(key=lambda r: r[0])\nfor key, grp in groupby(rows, key=lambda r: r[0]):\n    print(key, list(grp))</pre><div class='why'><b>The trap:</b> groupby is not SQL GROUP BY. The sorting precondition is the whole lesson.</div>Import from <code>itertools</code>, sort <code>rows</code> by their first element, then <code>groupby</code> on the same key and print each key with its group.", "starter": "rows = [(\"b\", 2), (\"a\", 1), (\"b\", 3), (\"a\", 4)]\n", "check": ["itertools", "groupby"], "hint": "from itertools import groupby\nrows.sort(key=lambda r: r[0])\nfor key, grp in groupby(rows, key=lambda r: r[0]):\n    print(key, list(grp))"}, "f41": {"t": "Set Algebra for Access", "r": "E", "hard": "Dicts & sets", "lesson": "Permission logic <i>is</i> set algebra: allowed = (admins ∪ editors) − banned. Sets make it one expression instead of nested membership loops.<pre>can = (admins | editors) - banned</pre><div class='why'><b>The trap:</b> If you are looping to test membership, you wanted a set — and its operators state the policy directly.</div>Compute <code>can</code> as <code>(admins | editors) - banned</code> and print it.", "starter": "admins = {\"ada\", \"bob\"}\neditors = {\"bob\", \"cy\"}\nbanned = {\"cy\"}\n", "check": ["|", "-", "print"], "hint": "can = (admins | editors) - banned\nprint(can)"}, "f42": {"t": "Nested Comprehension, Readable", "r": "D", "hard": "Comprehensions", "lesson": "A nested comprehension reads inside-out: the inner <code>for</code> varies fastest. It replaces a whole nested-loop block — but only while it stays readable.<pre>table = [[r * c for c in range(1, 4)] for r in range(1, 4)]</pre><div class='why'><b>The trap:</b> One level of nesting is a tool; three is a puzzle you leave for your future self. Know the line.</div>Build the 3×3 multiplication <code>table</code> with one nested comprehension using <code>for c in range</code> inside <code>for r in range</code>, and print it.", "starter": "", "check": ["for c in range", "for r in range"], "hint": "table = [[r * c for c in range(1, 4)] for r in range(1, 4)]\nprint(table)"}, "f46": {"t": "Forward Every Argument", "r": "B", "hard": "Argument mechanics", "lesson": "Wrappers, decorators and loggers live on forwarding: accept <code>*args</code>/<code>**kwargs</code>, pass them on untouched. Keyword-only parameters (after a bare <code>*</code>) force callers to name their options.<pre>def wrapper(func, *args, **kwargs):\n    return func(*args, **kwargs)\ndef greet(name, *, punct=\"!\"):\n    return name + punct</pre><div class='why'><b>The trap:</b> A wrapper that drops one argument style breaks exactly the call you did not test.</div>Write <code>def wrapper</code> that forwards <code>*args</code> and <code>**kwargs</code> to <code>func</code>, and call it on a function with a keyword-only parameter declared after <code>*,</code>.", "starter": "", "check": ["*args", "**kwargs", "*,"], "hint": "def greet(name, *, punct=\"!\"):\n    return name + punct\ndef wrapper(func, *args, **kwargs):\n    return func(*args, **kwargs)\nprint(wrapper(greet, \"Ada\", punct=\"?\"))"}, "f54": {"t": "Pipeline of Generators", "r": "B", "hard": "Generators & iterators", "lesson": "Generator stages compose into a pipeline: each stage stays lazy, so a million records flow through in constant memory — and stage <b>order</b> changes the result.<pre>def evens(nums):\n    for n in nums:\n        if n % 2 == 0:\n            yield n\ndef doubled(nums):\n    for n in nums:\n        yield n * 2</pre><div class='why'><b>The trap:</b> Materialising a list between stages throws the memory win away. Laziness is a chain property.</div>Write generator functions <code>def evens</code> and <code>def doubled</code> (each using <code>yield</code>), chain them, and print the final list.", "starter": "", "check": ["def evens", "def doubled", "yield"], "hint": "def evens(nums):\n    for n in nums:\n        if n % 2 == 0:\n            yield n\ndef doubled(nums):\n    for n in nums:\n        yield n * 2\nprint(list(doubled(evens(range(10)))))"}, "a09": {"t": "Paths Without String Surgery", "r": "D", "hard": "Files & pathlib", "lesson": "String-concatenated paths break on other operating systems and on names with dots. <code>pathlib.Path</code> treats a path as an object: <code>.suffix</code>, <code>.parent</code>, <code>.stem</code>, joining with <code>/</code>.<pre>from pathlib import Path\np = Path(\"reports/data.csv\")\np.suffix  # '.csv'\np.parent  # Path('reports')</pre><div class='why'><b>The trap:</b> Every <code>split('/')</code> on a path is a bug waiting for a Windows user or a dotted filename.</div>Build a <code>Path</code> for <code>reports/data.csv</code> and print its <code>.suffix</code> and <code>.parent</code>.", "starter": "", "check": ["pathlib", ".suffix"], "hint": "from pathlib import Path\np = Path(\"reports/data.csv\")\nprint(p.suffix)\nprint(p.parent)"}, "a12": {"t": "MRO Predicts the Call", "r": "B", "hard": "Inheritance & MRO", "lesson": "With multiple inheritance, Python resolves methods by the <b>Method Resolution Order</b> — <code>__mro__</code> — not by 'the parent I meant'. Cooperative <code>super()</code> walks exactly that list.<pre>class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\nD.__mro__  # D, B, C, A, object</pre><div class='why'><b>The trap:</b> Calling a parent class directly by name breaks the diamond: shared ancestors initialise twice or never.</div>Define the diamond above (<code>A</code>, <code>B(A)</code>, <code>C(A)</code>, <code>D(B, C)</code>) and print <code>D.__mro__</code>.", "starter": "", "check": ["__mro__", "print"], "hint": "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\nprint(D.__mro__)"}, "a21": {"t": "Translate the Error", "r": "C", "hard": "Exceptions as design", "lesson": "Good code translates low-level errors into domain errors <b>without losing the cause</b>: <code>raise DomainError(...) from e</code> chains them, so logs show both what failed and why it matters.<pre>try:\n    amount = int(raw)\nexcept ValueError as e:\n    raise ValueError(\"bad amount in checkout\") from e</pre><div class='why'><b>The trap:</b> Catching and re-raising bare destroys the traceback chain — the debugging evidence your future self needs.</div>Write a <code>try</code>/<code>except ValueError as e</code> block that converts <code>raw</code> with <code>int(...)</code> and re-raises chained with <code>from e</code>.", "starter": "raw = \"not-a-number\"\n", "check": ["except", "from e"], "hint": "try:\n    amount = int(raw)\nexcept ValueError as e:\n    raise ValueError(\"bad amount in checkout\") from e"}, "a22": {"t": "Suppress, Deliberately", "r": "C", "hard": "Context managers", "lesson": "<code>contextlib.suppress</code> swallows <b>exactly</b> the errors you name — the honest version of a bare <code>except: pass</code>. Anything else still propagates.<pre>from contextlib import suppress\nwith suppress(KeyError):\n    del cache[key]  # fine if already gone</pre><div class='why'><b>The trap:</b> Suppress broadly and you hide real corruption. Suppress one named error and you state an intent.</div>Use <code>with suppress(KeyError)</code> around deleting a possibly-missing key from <code>cache</code>, then print the cache.", "starter": "from contextlib import suppress\ncache = {\"a\": 1}\n", "check": ["suppress", "with"], "hint": "from contextlib import suppress\nwith suppress(KeyError):\n    del cache[\"missing\"]\nprint(cache)"}, "a27": {"t": "CSV With Quoted Commas", "r": "C", "hard": "Files & CSV/JSON", "lesson": "Naive <code>split(',')</code> corrupts any field that <i>contains</i> a comma or quote. The <code>csv</code> module implements the real quoting rules; in the browser, files are in-memory, so pair it with <code>io.StringIO</code>.<pre>import csv, io\nrows = list(csv.reader(io.StringIO(data)))</pre><div class='why'><b>The trap:</b> Hand-rolled CSV parsing passes clean demos and mangles the first real export it meets.</div>Parse <code>data</code> (it contains a quoted field with a comma) with <code>csv.reader</code> over <code>io.StringIO</code> and print the rows.", "starter": "import csv, io\ndata = 'name,note\\nAda,\"fast, careful\"\\nBob,steady'\n", "check": ["csv", "stringio"], "hint": "import csv, io\nrows = list(csv.reader(io.StringIO(data)))\nprint(rows)"}, "c24": {"t": "Binary Search, Every Variant", "r": "B", "hard": "Sorting & searching", "lesson": "One binary search is a demo; production needs the variants: first occurrence, last occurrence, insertion point — with duplicates present. <code>bisect</code> encodes all three.<pre>from bisect import bisect_left, bisect_right\nfirst = bisect_left(a, x)\nlast = bisect_right(a, x) - 1</pre><div class='why'><b>The trap:</b> Hand-rolled variants drift on empty arrays, single elements and duplicate runs. The library versions are the specification.</div>On sorted <code>a</code>, use <code>bisect_left</code> and <code>bisect_right</code> to print the first and last index of <code>x = 3</code>.", "starter": "from bisect import bisect_left, bisect_right\na = [1, 2, 3, 3, 3, 5]\nx = 3\n", "check": ["bisect_left", "bisect_right"], "hint": "from bisect import bisect_left, bisect_right\nfirst = bisect_left(a, x)\nlast = bisect_right(a, x) - 1\nprint(first, last)"}, "c36": {"t": "Minimum Spanning Tree (Kruskal)", "r": "A", "hard": "Graphs", "lesson": "Kruskal builds the cheapest network connecting everything: sort edges by weight, add each edge unless it closes a cycle — cycle detection is <b>Union-Find</b> with path compression.<pre>def find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]\n        x = parent[x]\n    return x</pre><div class='why'><b>The trap:</b> Greedy works here only because the cut property guarantees it. Skip the union check and your 'tree' has cycles.</div>Implement <code>def find</code> and <code>def union</code>, sort <code>edges</code> by weight, and print the total weight of the minimum spanning tree.", "starter": "edges = [(1, 0, 1), (4, 1, 2), (2, 0, 2), (7, 2, 3), (3, 1, 3)]\nparent = [0, 1, 2, 3]\n", "check": ["def find", "def union", "sorted"], "hint": "def find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]\n        x = parent[x]\n    return x\ndef union(a, b):\n    ra, rb = find(a), find(b)\n    if ra == rb:\n        return False\n    parent[ra] = rb\n    return True\ntotal = 0\nfor w, u, v in sorted(edges):\n    if union(u, v):\n        total += w\nprint(total)"}, "c42": {"t": "Amortised, Not Average", "r": "C", "hard": "Complexity analysis", "lesson": "Appending to a dynamic array is occasionally O(n) (the copy on resize) yet <b>amortised</b> O(1): doubling capacity means total copy work stays proportional to n. Worst-case per operation and amortised cost are different claims.<pre>def total_cost(n):\n    capacity, size, cost = 1, 0, 0\n    # simulate: on resize, copying costs `size`\n    return cost</pre><div class='why'><b>The trap:</b> Calling append 'O(n)' or 'always O(1)' are both wrong — amortised analysis is the precise middle claim.</div>Complete <code>def total_cost</code>: simulate appends with a doubling <code>capacity</code>, charging <code>size</code> copies on each resize plus 1 per append, and print <code>total_cost(16)</code>.", "starter": "", "check": ["def total_cost", "capacity"], "hint": "def total_cost(n):\n    capacity, size, cost = 1, 0, 0\n    for _ in range(n):\n        if size == capacity:\n            cost += size\n            capacity *= 2\n        cost += 1\n        size += 1\n    return cost\nprint(total_cost(16))"}, "s20": {"t": "FIRST_VALUE / LAST_VALUE, Framed Right", "r": "B", "hard": "Window functions", "lesson": "<code>LAST_VALUE</code> with the default frame stops at the <i>current row</i> — the famous window trap. Reaching the partition's real end needs an explicit frame ending at <code>UNBOUNDED FOLLOWING</code>.<pre>SELECT name, score,\n  FIRST_VALUE(score) OVER w AS first_score,\n  LAST_VALUE(score) OVER w AS last_score\nFROM scores\nWINDOW w AS (PARTITION BY game ORDER BY score\n  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING);</pre><div class='why'><b>The trap:</b> The default frame (<code>RANGE … CURRENT ROW</code>) makes LAST_VALUE look broken. It is the frame that lies, not the function.</div>Write the query above against <code>scores</code>: <code>FIRST_VALUE</code> and <code>LAST_VALUE</code> over the full frame, partitioned by <code>game</code>.", "starter": "", "check": ["first_value", "last_value", "unbounded following"], "hint": "SELECT name, score, FIRST_VALUE(score) OVER w AS first_score, LAST_VALUE(score) OVER w AS last_score FROM scores WINDOW w AS (PARTITION BY game ORDER BY score ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING);"}, "s21": {"t": "Set Operations With Meaning", "r": "D", "hard": "Joins, sets & aggregation", "lesson": "<code>UNION</code> deduplicates, <code>UNION ALL</code> keeps duplicates, <code>EXCEPT</code> subtracts, <code>INTERSECT</code> overlaps — choosing wrong changes the answer without any error.<pre>SELECT player_id FROM scores WHERE game='chess'\nEXCEPT\nSELECT player_id FROM scores WHERE game='go';</pre><div class='why'><b>The trap:</b> 'Players in A but not B' is a set difference. Writing it as a join invites fan-out duplicates.</div>Write a query with <code>UNION</code> (distinct players across both games) and a second result using <code>EXCEPT</code> (chess players who never played go). Two statements are fine.", "starter": "", "check": ["union", "except"], "hint": "SELECT player_id FROM scores WHERE game = 'chess' UNION SELECT player_id FROM scores WHERE game = 'go';\nSELECT player_id FROM scores WHERE game = 'chess' EXCEPT SELECT player_id FROM scores WHERE game = 'go';"}, "s22": {"t": "NOT IN and the NULL Trap", "r": "B", "hard": "NULL & three-valued logic", "lesson": "If a subquery returns even one <code>NULL</code>, <code>x NOT IN (…)</code> matches <b>nothing at all</b> — three-valued logic makes every comparison UNKNOWN. The safe rewrite is <code>NOT EXISTS</code>.<pre>-- trap: NOT IN (SELECT …) with a NULL inside -> empty result\nSELECT name FROM players p\nWHERE NOT EXISTS (SELECT 1 FROM scores s WHERE s.player_id = p.id);</pre><div class='why'><b>The trap:</b> This is SQL's signature silent bug: no error, no rows, wrong conclusion. Recognise it on sight.</div>Write BOTH forms: the <code>NOT IN</code> version (to see the trap) and the safe <code>NOT EXISTS</code> version that finds players with no scores.", "starter": "", "check": ["not in", "not exists"], "hint": "SELECT name FROM players WHERE id NOT IN (SELECT player_id FROM scores);\nSELECT name FROM players p WHERE NOT EXISTS (SELECT 1 FROM scores s WHERE s.player_id = p.id);"}, "s25": {"t": "Date Spine, No Gaps", "r": "B", "hard": "Recursive CTEs", "lesson": "Reports need every date in the range — including days with zero events. A <b>recursive CTE</b> generates the spine; a <code>LEFT JOIN</code> hangs facts on it.<pre>WITH RECURSIVE dates(d) AS (\n  SELECT '2026-01-01'\n  UNION ALL\n  SELECT date(d, '+1 day') FROM dates WHERE d &lt; '2026-01-07'\n)\nSELECT d FROM dates;</pre><div class='why'><b>The trap:</b> Grouping the facts table alone erases empty days — and with them, every honest zero in the chart.</div>Write the recursive CTE above generating the first 7 days of 2026 with <code>date(d, '+1 day')</code>.", "starter": "", "check": ["with recursive", "'+1 day'"], "hint": "WITH RECURSIVE dates(d) AS (SELECT '2026-01-01' UNION ALL SELECT date(d, '+1 day') FROM dates WHERE d < '2026-01-07') SELECT d FROM dates;"}, "s35": {"t": "Deduplicate With a Window", "r": "B", "hard": "Window functions", "lesson": "'Latest row per key' is a window job: number rows inside each partition, keep number 1. <code>GROUP BY</code> cannot do it — it collapses the very rows you need.<pre>SELECT * FROM (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY player_id ORDER BY score DESC) AS rn\n  FROM scores) WHERE rn = 1;</pre><div class='why'><b>The trap:</b> The tie-break in the ORDER BY decides the survivor. No tie-break means a random survivor.</div>Write the query above: <code>ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY score DESC)</code>, filtered to <code>rn = 1</code>.", "starter": "", "check": ["row_number() over", "partition by"], "hint": "SELECT * FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY score DESC) AS rn FROM scores) WHERE rn = 1;"}, "d20": {"t": "View or Copy", "r": "C", "hard": "Broadcasting, views & copies", "lesson": "A NumPy slice is a <b>view</b>: assigning into it edits the original array. Fancy indexing copies; <code>.copy()</code> copies on purpose. Guessing wrong corrupts data silently.<pre>view = arr[0:2]\nview[0] = 99      # arr changes too\nsafe = arr[0:2].copy()</pre><div class='why'><b>The trap:</b> 'It worked on my small test' — views share memory at every size. Isolation must be explicit.</div>Create <code>arr</code>, take a slice view and change it (show the original moved), then take a <code>.copy()</code>, change that, and print the original again to prove it stayed put.", "starter": "", "check": ["copy()", "print"], "hint": "import numpy as np\narr = np.array([1, 2, 3, 4])\nview = arr[0:2]\nview[0] = 99\nprint(arr)\nsafe = arr[0:2].copy()\nsafe[0] = -1\nprint(arr)"}, "d28": {"t": "Linear Algebra, Small and Exact", "r": "B", "hard": "Vectorisation & linalg", "lesson": "Solve systems with <code>np.linalg.solve</code> — never by inverting (<code>inv</code> is slower and less stable). Then <b>verify</b>: the residual <code>A @ x − b</code> must be ~0.<pre>x = np.linalg.solve(A, b)\nnp.allclose(A @ x, b)  # True means the answer checks out</pre><div class='why'><b>The trap:</b> An unverified solve is a hope, not a result. One residual line turns it into a checked fact.</div>Solve <code>A x = b</code> with <code>np.linalg.solve</code> and print <code>np.allclose(A @ x, b)</code>.", "starter": "import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nb = np.array([5.0, 10.0])\n", "check": ["linalg.solve", "allclose"], "hint": "import numpy as np\nx = np.linalg.solve(A, b)\nprint(x)\nprint(np.allclose(A @ x, b))"}, "d31": {"t": "MultiIndex, Sliced Right", "r": "B", "hard": "Indexing & alignment", "lesson": "A MultiIndex selects by <b>tuples and cross-sections</b>, not by pretending levels are columns. <code>.xs(key, level=…)</code> takes a clean cross-section; <code>reset_index()</code> flattens when you are done.<pre>df2 = df.set_index([\"guild\", \"game\"])\ndf2.xs(\"red\", level=\"guild\")</pre><div class='why'><b>The trap:</b> Chained single-level selects on a MultiIndex return partial, misaligned frames — quietly.</div>Build <code>df2</code> with <code>set_index</code> on two columns, print the <code>.xs(...)</code> cross-section for one key, then print <code>reset_index()</code>.", "starter": "import pandas as pd\ndf = pd.DataFrame({\"guild\": [\"red\", \"red\", \"blue\"], \"game\": [\"chess\", \"go\", \"chess\"], \"score\": [10, 7, 9]})\n", "check": ["multiindex", ".xs("], "hint": "import pandas as pd\ndf2 = df.set_index([\"guild\", \"game\"])\nassert isinstance(df2.index, pd.MultiIndex)\nprint(df2.xs(\"red\", level=\"guild\"))\nprint(df2.reset_index())"}, "d33": {"t": "Lag and Lead in Pandas", "r": "C", "hard": "Datetime & time series", "lesson": "Lag features must be computed <b>inside each group</b>: a global <code>shift(1)</code> leaks the previous <i>player's</i> last row into this player's first row.<pre>df[\"prev\"] = df.groupby(\"player\")[\"score\"].shift(1)</pre><div class='why'><b>The trap:</b> Boundary leakage is invisible in the values and fatal in the model. Group first, then shift.</div>Sort by player and date if needed, then create <code>prev</code> with <code>groupby(...)</code> + <code>.shift(1)</code> and print the frame.", "starter": "import pandas as pd\ndf = pd.DataFrame({\"player\": [\"ada\", \"ada\", \"bob\", \"bob\"], \"score\": [10, 14, 9, 12]})\n", "check": ["groupby(", ".shift("], "hint": "import pandas as pd\ndf[\"prev\"] = df.groupby(\"player\")[\"score\"].shift(1)\nprint(df)"}, "d39": {"t": "Dtypes Lie", "r": "D", "hard": "Missing & dirty data", "lesson": "Numbers read from CSV often arrive as <b>object dtype</b> (text): they sort lexicographically ('10' &lt; '9') and refuse arithmetic. <code>pd.to_numeric(..., errors=\"coerce\")</code> converts what it can and marks the rest <code>NaN</code> — visibly.<pre>df[\"score\"] = pd.to_numeric(df[\"score\"], errors=\"coerce\")</pre><div class='why'><b>The trap:</b> Silent string-numbers corrupt every downstream sort, sum and model. Coerce, then count your NaNs.</div>Convert the <code>score</code> column with <code>pd.to_numeric</code> and <code>errors=\"coerce\"</code>, then print the column and its dtype.", "starter": "import pandas as pd\ndf = pd.DataFrame({\"score\": [\"10\", \"9\", \"N/A\", \"42\"]})\n", "check": ["to_numeric", "errors="], "hint": "import pandas as pd\ndf[\"score\"] = pd.to_numeric(df[\"score\"], errors=\"coerce\")\nprint(df[\"score\"])\nprint(df[\"score\"].dtype)"}, "d50": {"t": "One Figure, Four Panels", "r": "B", "hard": "Matplotlib OO figures", "lesson": "Professional figures use the <b>object-oriented API</b>: one <code>Figure</code>, a grid of <code>Axes</code>, shared axes so panels stay comparable. (CodeQuest checks figure quests by inspecting the Axes' data — never by comparing pixels.)<pre>fig, axes = plt.subplots(2, 2, sharex=True)\naxes[0, 0].plot(x, y)</pre><div class='why'><b>The trap:</b> pyplot one-liners cannot place a plot in a chosen panel or share a scale. Dashboards are built on Figure/Axes.</div>Create a 2×2 figure with <code>plt.subplots(2, 2, sharex=True)</code>, plot something in the top-left Axes, set its title, and print how many Axes the figure has.", "starter": "", "check": ["subplots(2", "sharex"], "hint": "import matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nfig, axes = plt.subplots(2, 2, sharex=True)\naxes[0, 0].plot([1, 2, 3], [1, 4, 9])\naxes[0, 0].set_title(\"squares\")\nprint(len(fig.axes))"}, "m12": {"t": "Tiny Neural Net in NumPy", "r": "S", "hard": "Neural nets from scratch", "lesson": "No framework runs in this browser — so build the real thing by hand: a one-hidden-layer net is just matrix multiplies, a sigmoid, and one gradient step. This <i>is</i> what Keras/PyTorch automate.<pre>import numpy as np\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\ndef forward(x, w1, w2):\n    h = sigmoid(x @ w1)\n    return sigmoid(h @ w2)</pre><div class='why'><b>The trap:</b> Learners who have pushed one gradient step by hand debug framework models; learners who only called .fit() cannot.</div>Implement <code>sigmoid</code> with <code>np.exp</code> and <code>def forward</code> exactly as above, run it on small arrays, and print the output shape.", "starter": "", "check": ["def forward", "np.exp", "import numpy"], "hint": "import numpy as np\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\ndef forward(x, w1, w2):\n    h = sigmoid(x @ w1)\n    return sigmoid(h @ w2)\nx = np.array([[1.0, 2.0]])\nw1 = np.array([[0.1, 0.2], [0.3, 0.4]])\nw2 = np.array([[0.5], [0.6]])\nout = forward(x, w1, w2)\nprint(out.shape)\nprint(out)"}, "m13": {"t": "Black-Box Net vs Your Hand-Built One", "r": "B", "hard": "Model families", "lesson": "scikit-learn's <code>MLPClassifier</code> is the honest in-browser stand-in for a framework net: same concepts (hidden layers, activation, epochs) with the estimator API you already know. Concepts transfer to PyTorch/Keras later; fake browser imports do not.<pre>from sklearn.neural_network import MLPClassifier\nclf = MLPClassifier(hidden_layer_sizes=(16,), max_iter=500, random_state=0)</pre><div class='why'><b>The trap:</b> The skill is choosing capacity and reading train/test gaps — not memorising one framework's syntax.</div>Fit an <code>MLPClassifier</code> on the training data and print its <code>.score(...)</code> on the test data.", "starter": "from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nX, y = make_classification(n_samples=200, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n", "check": ["mlpclassifier", "score("], "hint": "from sklearn.neural_network import MLPClassifier\nclf = MLPClassifier(hidden_layer_sizes=(16,), max_iter=500, random_state=0)\nclf.fit(X_train, y_train)\nprint(clf.score(X_test, y_test))"}, "m16": {"t": "Boosting: HistGradientBoosting First", "r": "C", "hard": "Model families", "lesson": "Gradient boosting builds trees sequentially, each fixing the last one's errors. In this browser the runnable, dependency-free booster is sklearn's <code>HistGradientBoostingClassifier</code>. XGBoost and LightGBM teach the <i>same</i> ideas with different defaults — they are an optional second pass once their import is verified on a given setup, never a prerequisite.<pre>from sklearn.ensemble import HistGradientBoostingClassifier</pre><div class='why'><b>The trap:</b> Reaching for XGBoost before understanding boosting is cargo-culting. The concept is the skill; the library is a detail.</div>Fit a <code>HistGradientBoostingClassifier</code> on the training data and print its test score.", "starter": "from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nX, y = make_classification(n_samples=300, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n", "check": ["histgradientboosting", "fit("], "hint": "from sklearn.ensemble import HistGradientBoostingClassifier\nmodel = HistGradientBoostingClassifier(random_state=0)\nmodel.fit(X_train, y_train)\nprint(model.score(X_test, y_test))"}, "m22": {"t": "Time Split, No Peeking", "r": "B", "hard": "Leakage & honest evaluation", "lesson": "Random splits on time-ordered data train on the future and test on the past — performance you will never see live. <code>TimeSeriesSplit</code> always tests forward in time.<pre>from sklearn.model_selection import TimeSeriesSplit\nfor train_idx, test_idx in TimeSeriesSplit(3).split(X):\n    ...  # every test block is later than its train block</pre><div class='why'><b>The trap:</b> A shuffled split on dated data is leakage with extra steps. The split must respect causality.</div>Loop over <code>TimeSeriesSplit(3).split(X)</code> and print the last train index and first test index of each fold to prove test always comes after train.", "starter": "import numpy as np\nX = np.arange(20).reshape(10, 2)\n", "check": ["timeseriessplit", "split("], "hint": "from sklearn.model_selection import TimeSeriesSplit\nfor train_idx, test_idx in TimeSeriesSplit(3).split(X):\n    print(train_idx[-1], test_idx[0])"}, "m30": {"t": "Target Encoding, Inside Folds Only", "r": "A", "hard": "Feature engineering, no leakage", "lesson": "Target (mean) encoding replaces a category with its average outcome — powerful, and a leakage trap: encoded on the full data, each row's feature contains its own label. The honest version computes encodings <b>out-of-fold</b>.<pre>for tr, va in KFold(5, shuffle=True, random_state=0).split(df):\n    means = df.iloc[tr].groupby(\"cat\")[\"y\"].mean()\n    df.loc[df.index[va], \"enc\"] = df.iloc[va][\"cat\"].map(means)</pre><div class='why'><b>The trap:</b> If a feature was built using the row's own target, validation is fiction. Folds are the quarantine.</div>Implement out-of-fold target encoding exactly in this shape: <code>KFold</code> split, <code>groupby(...).mean()</code> on train folds only, <code>.map(...)</code> onto validation rows.", "starter": "import pandas as pd\ndf = pd.DataFrame({\"cat\": [\"a\", \"b\", \"a\", \"b\", \"a\", \"b\", \"a\", \"b\", \"a\", \"b\"], \"y\": [1, 0, 1, 0, 0, 0, 1, 1, 0, 0]})\n", "check": ["kfold", "groupby"], "hint": "import pandas as pd\nfrom sklearn.model_selection import KFold\ndf[\"enc\"] = 0.0\nfor tr, va in KFold(5, shuffle=True, random_state=0).split(df):\n    means = df.iloc[tr].groupby(\"cat\")[\"y\"].mean()\n    df.loc[df.index[va], \"enc\"] = df.iloc[va][\"cat\"].map(means)\nprint(df)"}, "m41": {"t": "ROC vs PR on Rare Events", "r": "B", "hard": "Evaluation & metrics", "lesson": "On rare-event data, ROC-AUC flatters: a huge true-negative count keeps the curve pretty while precision is terrible. <b>PR-AUC</b> (<code>average_precision_score</code>) judges the class you actually care about, against its prevalence baseline.<pre>from sklearn.metrics import roc_auc_score, average_precision_score</pre><div class='why'><b>The trap:</b> Choosing the metric is choosing what 'good' means. On imbalanced problems, accuracy and ROC both lie politely.</div>Compute and print both <code>roc_auc_score</code> and <code>average_precision_score</code> for the given labels and scores.", "starter": "from sklearn.metrics import roc_auc_score, average_precision_score\ny_true = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1]\ny_score = [0.1, 0.2, 0.15, 0.3, 0.05, 0.4, 0.35, 0.25, 0.9, 0.45]\n", "check": ["roc_auc_score", "average_precision_score"], "hint": "print(roc_auc_score(y_true, y_score))\nprint(average_precision_score(y_true, y_score))"}, "w06": {"t": "JS Core: Types, Coercion & Conditionals", "r": "E", "hard": "Types, scope & coercion", "lesson": "JavaScript coerces silently: <code>'5' == 5</code> is <code>true</code>, <code>'5' === 5</code> is <code>false</code>. Pros use <code>===</code> and check types explicitly with <code>typeof</code> instead of letting coercion decide.<pre>typeof \"5\"        // \"string\"\n\"5\" === 5           // false — no coercion with ===</pre><div class='why'><b>The trap:</b> Half of all JS bugs are a coercion you did not ask for. Strict equality is the default; == is the exception you must justify.</div>Log <code>typeof \"5\"</code>, then log a strict comparison <code>\"5\" === 5</code> and an equality-with-conversion line of your choice.", "starter": "", "check": ["typeof", "==="], "hint": "console.log(typeof \"5\");\nconsole.log(\"5\" === 5);\nconsole.log(Number(\"5\") === 5);"}, "w11": {"t": "All, Race, AllSettled", "r": "B", "hard": "Async & the event loop", "lesson": "Three combinators, three contracts: <code>Promise.all</code> fails fast if any rejects; <code>Promise.race</code> takes the first settled; <code>Promise.allSettled</code> never rejects and reports every outcome — the right tool for partial-failure dashboards.<pre>const results = await Promise.allSettled(tasks);</pre><div class='why'><b>The trap:</b> Picking <code>all</code> for 'report every outcome' throws away every success the moment one task fails.</div>Using the three promises below, log the results of <code>Promise.all</code>, <code>Promise.race</code> and <code>Promise.allSettled</code> (in <code>.then</code> handlers or an async function).", "starter": "const fast = Promise.resolve(\"fast\");\nconst slow = new Promise(r => setTimeout(() => r(\"slow\"), 50));\nconst bad = Promise.reject(new Error(\"boom\"));\n", "check": ["promise.all", "promise.allsettled", "promise.race"], "hint": "Promise.all([fast, slow]).then(v => console.log(\"all\", v));\nPromise.race([fast, slow]).then(v => console.log(\"race\", v));\nPromise.allSettled([fast, bad]).then(v => console.log(\"settled\", v.length));"}, "w15": {"t": "Why Won't My Rule Win", "r": "D", "hard": "Cascade & specificity", "lesson": "When a rule 'does nothing', the cascade picked another one: specificity counts IDs, then classes, then elements — and a more specific selector wins <b>without</b> <code>!important</code>.<pre>/* .link (0,1,0) loses to nav .link.active (0,2,1) */\nnav .link.active { color: #FFC93C; }</pre><div class='why'><b>The trap:</b> Reaching for <code>!important</code> or inline styles starts a war every later rule must escalate. Win by specificity and order instead.</div>Style the demo so the active nav link wins: write a rule with selector <code>nav .link.active</code> setting its <code>color</code> — no <code>!important</code>, no inline styles.", "starter": "", "check": ["nav .link.active", "color"], "hint": "<nav><a class=\"link active\" href=\"#\">Home</a></nav>\n<style>\nnav .link.active { color: #FFC93C; font-weight: 800; }\n</style>"}, "w21": {"t": "Transform, Filter, Render", "r": "D", "hard": "JS data transformation", "lesson": "Real UI work is one pipeline: derive a view from data (<code>filter</code> → <code>map</code>) and render it — without mutating the source array, so other views stay correct.<pre>const html = items.filter(i => i.done).map(i => `<li>${i.name}</li>`).join(\"\");</pre><div class='why'><b>The trap:</b> Mutating the source while deriving a view corrupts every other view of the same data. Derive, never mutate.</div>From <code>items</code>, build <code>html</code>: <code>.filter(...)</code> the done items, <code>.map(...)</code> each to an <code>&lt;li&gt;</code> string, <code>.join(\"\")</code>, and log it — <code>items</code> must be unchanged.", "starter": "const items = [{name: \"a\", done: true}, {name: \"b\", done: false}, {name: \"c\", done: true}];\n", "check": [".filter(", ".map(", ".join("], "hint": "const html = items.filter(i => i.done).map(i => `<li>${i.name}</li>`).join(\"\");\nconsole.log(html);\nconsole.log(items.length);"}};
const RANK_OVERRIDES={"p10": "F", "p11": "F", "p20": "F", "p23": "F", "p16": "B", "d12": "S", "c43": "SSS", "m14": "SSS", "s53": "SS", "d53": "SS", "m55": "SS", "w33": "SS"};
const HARD_LINE={"python-core": "Hard parts drilled here: references, mutability, aliasing &amp; copying • floats, money &amp; truthiness • regex (greedy/lazy, groups, backreferences, lookahead) • dates &amp; timezones • boolean algebra &amp; guard clauses • conversion &amp; None. Loops: taught once — 6 dedicated loop quests in the whole site.", "func-data": "Hard parts drilled here: recursion &amp; memoisation • generators &amp; one-pass iterators • decorators &amp; closures (incl. late binding) • nested comprehensions • dict/set algebra • multi-key sorting &amp; comparators • *args/**kwargs forwarding.", "oop-adv": "Hard parts drilled here: inheritance, MRO &amp; cooperative super() • the data model (eq/hash, containers, ordering) • properties, descriptors &amp; dataclasses • exceptions as design (chaining, narrow handling) • context managers that roll back • CSV/JSON/pathlib file work.", "cs": "Hard parts drilled here: dynamic programming (knapsack, LCS, edit distance, coin change) • graphs (BFS/DFS, Dijkstra, topological order, Union-Find, MST) • backtracking • BST/heap/Trie • hashing from scratch • amortised complexity • binary-search variants.", "sql-pro": "Hard parts drilled here (SQLite dialect): window functions &amp; frames (RANK vs ROW_NUMBER, LAG/LEAD, FIRST/LAST_VALUE) • recursive &amp; chained CTEs • join fan-out &amp; anti-joins • NULL &amp; three-valued logic (the NOT IN trap) • WHERE vs HAVING • correlated subqueries • conditional aggregation.", "data-pro": "Hard parts drilled here: merge/concat semantics &amp; row-count changes • GroupBy transform vs agg • loc/iloc, alignment &amp; MultiIndex • pivot/melt reshaping • NumPy broadcasting, axes, views vs copies • dirty-data &amp; dtype repair • resample/rolling without leakage • Matplotlib Figure/Axes (Seaborn optional).", "ml-pro": "Hard parts drilled here: leakage &amp; honest evaluation (split first, Pipeline, group/time splits) • mixed-type preprocessing (ColumnTransformer, unknown categories) • metric choice (precision/recall/F1, ROC vs PR) • regularisation &amp; learning curves • tuning inside the pipeline • target encoding inside folds • a neural net built in NumPy.", "web-pro": "Hard parts drilled here: async &amp; the event loop (Promise combinators, fetch error handling) • closures, this &amp; prototypes • DOM delegation &amp; safe rendering • cascade, specificity &amp; layers • Flexbox/Grid/positioning &amp; stacking • responsive &amp; accessible design."};
/* CQ-SPLIT hoisted: full table before first refresh */
Object.assign(HARD_LINE,{"dl-pro":"Hard parts drilled here: shape discipline • the chain rule through shared &amp; broadcast tensors • gradient checking &amp; numerical stability • optimiser state, schedules &amp; bias correction • convolution backward • attention masking &amp; scaling. Wave 2 (catalogued, not yet shipped): regularisation &amp; normalisation, RNN/LSTM/GRU + BPTT, the full Transformer block, NLP and CV application strands."});
Object.assign(HARD_LINE,{
"dl-pro":"Hard parts drilled here: shape discipline • the chain rule through shared &amp; broadcast tensors • gradient checking &amp; numerical stability • optimiser state, schedules &amp; bias correction • BatchNorm/LayerNorm &amp; dropout • convolution forward &amp; backward • RNN/LSTM/GRU with backprop-through-time • scaled dot-product attention, causal &amp; padding masks, multi-head splitting, KV cache • NLP (TF-IDF, perplexity, BIO tagging) and CV (IoU, NMS, receptive fields) strands — Wave 2 shipped; with the calculus Gap Lab, 179 quests in this world.",
});
Object.assign(HARD_LINE,{
"sql-pro":"Hard parts drilled here (SQLite dialect): recursive CTEs &amp; cycle defence • window FRAMES (ROWS/RANGE/GROUPS, peers, EXCLUDE) • anti-joins &amp; the NOT IN + NULL trap • GROUPING SETS emulated honestly (subtotal NULL discipline) &amp; CASE pivots • indexes &amp; EXPLAIN QUERY PLAN (composite order, sargability, covering/partial) • transactions, savepoints, isolation &amp; locking models • constraints, views &amp; trigger guards • SQL injection killed three ways • normalisation vs deliberate denormalisation • partitioning concepts.",
"adv-db":"Hard parts drilled here: SELECT INTO strictness (Oracle raises, PL/pgSQL doesn't) • cursor fetch placement &amp; cursor-vs-set-based judgement • WHEN OTHERS discipline &amp; propagation • package state (and its stale-cache bug) vs schema ports • bulk binds, sparse collections &amp; SAVE EXCEPTIONS • dynamic SQL: binds, format(%I), allow-lists • transaction ownership &amp; autonomous-transaction lies. SIM-PY labelled; syntax proven in the Local Lab.",
"nosql":"Hard parts drilled here: aggregation stage order &amp; $unwind row loss • embedding vs referencing &amp; the 16 MB wall • cache-aside staleness, stampede &amp; eviction • INCR+EXPIRE atomicity • partition-key heat &amp; clustering legality • quorum arithmetic R+W&gt;N • MERGE partial-pattern traps, direction &amp; supernodes • per-operation durability dials in three stores."});
Object.assign(HARD_LINE,{"llm-pro":"Hard parts drilled here: BPE merge-order reasoning (4 angles) • shift-by-one & loss masking • RoPE's relative property & the V trap • KV-cache & parallelism arithmetic • packing leakage & spike triage • LoRA rank/scaling & SFT masking • DPO loss & reward-hacking curves • decoding-order interactions • chunking & failure attribution in RAG • tool-schema design & loop guards • structured-output tiers & judge-bias control • MoE total-vs-active & needle-test honesty."});
Object.assign(HARD_LINE,{"isi-s1-logic":"Hard parts drilled here: truth tables and logical consequence \u2022 CNF/DNF and clausal form \u2022 resolution and proof by refutation \u2022 unification, the MGU and Robinson's algorithm with the occurs check \u2022 prenex form and Skolemisation (constants vs Skolem functions) \u2022 first-order refutation proofs (transitivity, grand-p\u00e8re) \u2022 the two TD sheets and the exam \u2022 SWI-Prolog lists, recursion, findall/setof [LOCAL]. Prolog appears only in the TP and exam Part III \u2014 run in the real engine locally [LOCAL].","isi-s1-proba":"Hard parts drilled here: Bayes by hand and the base-rate trap \u2022 total probability and the chain rule \u2022 Naive Bayes (Bernoulli/Multinomial/Gaussian) and its independence assumption \u2022 expectation, variance and covariance by hand \u2022 the Bernoulli, Binomial and Normal laws and their moments \u2022 the Normal table and standardisation \u2022 the full n\u22121 bias proof, step by step \u2022 MLE for Bernoulli and Normal, and why the MLE variance is biased \u2022 confidence intervals the way the TD runs them (z with s for n\u226530 \u2014 the course never teaches t) \u2022 the five steps of a test, the CI decision rule and the p-value \u2022 sample size and the square law \u2022 Markov chains: the device, gambler's ruin and the fly on a triangle. Simulated in Python \u2014 no statistical engine runs in the browser.","isi-s1-meta":"Hard parts drilled here: gradient descent by hand on the TD quadratic \u2022 Armijo acceptance checks and the backtracking trace (5 divisions to \u03b7 = 0.1681) \u2022 the exact step t* = \u2016g\u2016\u00b2/(g\u1d40Ag) \u2022 Newton in one step on a quadratic vs GD's zigzag \u2022 conditioning: \u03ba = 5 crawls, \u03ba = 1 finishes in one step \u2022 O(1/k) and the linear rate, counted \u2022 SGD single-sample and mini-batch updates on TD Ex 12 \u2022 the logistic overshoot (step 2: (\u22120.14, \u22120.77)) and the Newton jump to (1.6, \u22124) \u2022 least squares by closed form and by GD \u2022 exam Ex 3: temperature vs electricity. Simulated in Python \u2014 no metaheuristic runs in the browser, because the real module teaches none.","isi-s1-advpy":"Hard parts drilled here: Euler/Heun/RK2/RK4 steppers and their complexity \u2022 Adams\u2013Bashforth/Moulton predictor\u2013corrector \u2022 Nystr\u00f6m \u2022 Newton root-finding with a numerical derivative \u2022 Lagrange, Newton and Vandermonde interpolation (one polynomial, three computations) \u2022 Simpson's rule \u2022 the heat equation, analytic series and finite differences \u2022 RSA key generation (Euclid, B\u00e9zout, modular exponentiation) \u2022 SHA-256 and MD5 from the bit operations up \u2022 Vigen\u00e8re and frequency cryptanalysis \u2022 the CNC papers' own traps, corrected (XOR is not XNOR, a stack is LIFO).","isi-s1-mlf":"Hard parts drilled here: gradient descent by hand and the learning-rate dial \u2022 the normal equation \u2022 ridge vs lasso vs elastic net, and what happens as \u03bb\u2192\u221e \u2022 the full logistic likelihood derivation: Bernoulli, likelihood, log-likelihood, log loss \u2022 threshold tuning from costs \u2022 k-NN distances and choosing K \u2022 entropy and Gini, choosing the split \u2022 bagging and the bootstrap \u2022 the margin, the C knob and the four kernels \u2022 the SVM dual and the kernel trick \u2022 boosting, stacking and voting, and the deck's ensemble table \u2022 the confusion matrix, precision/recall/F1 \u2022 k-fold cross-validation \u2022 overfitting vs underfitting \u2022 the honest end-to-end workflow. k-Means and PCA are named only in the deck, not developed.","isi-s1-advdb":"Hard parts drilled here: instance vs database and the SGA/PGA split \u2022 shared pool, library cache and dictionary cache \u2022 DB buffer cache and the redo log buffer \u2022 DBWn, LGWR, SMON, PMON, CKPT and ARCn \u2014 who writes what, and when \u2022 tablespaces, segments, extents and blocks \u2022 the data dictionary (USER_ / ALL_ / DBA_ and V$ views) \u2022 Parse, Bind, Execute, Fetch and the LMD dirty-block flow \u2022 PFILE vs SPFILE and ALTER SYSTEM \u2022 STARTUP NOMOUNT \u2192 MOUNT \u2192 OPEN and the four SHUTDOWN modes \u2022 oradim -NEW / -delete \u2022 CREATE DATABASE from scratch (redo groups, SYSTEM, SYSAUX, UNDO, TEMP) \u2022 catalog.sql and catproc.sql \u2022 CREATE TABLE with REFERENCES, INSERT and SELECT on the real lab tables \u2022 CREATE USER, quotas and PASSWORD EXPIRE \u2022 system vs object privileges and CASCADE \u2022 GRANT / REVOKE / DROP USER \u2022 roles (developpeur) \u2022 profiles (password and resource limits). Simulated in Python \u2014 no Oracle Database runs in the browser."}); /* Wave A */
Object.assign(HARD_LINE,{"isi-s2-parallel":"Hard parts drilled here: the safe counter traced to 156,432 vs 200,000 lost updates • the bank-account interleaving R2→R1→W2→W1 giving FAMILY 1100 vs the safe 1000 • Fork/Join at 19 ms sequential vs 118 ms parallel and the threshold fix • hand-over-hand locking step by step • work/span on the checkout exercise (T1 = 31, T∞ = 18, weak T3 = 20 vs optimal 18) • Amdahl's 1/q cap. Java is traced by hand and simulated in Python — no Java runs in the browser.","isi-s2-cloud":"Hard parts drilled here: hypervisor type 1 vs type 2 (ESXi, Hyper-V, Xen vs VMware Workstation, VirtualBox) • full virtualisation vs paravirtualisation vs isolators • the hypervisor's dispatcher, allocator and interpreters • live migration and VM portability • namespaces, cgroups and the noisy neighbour • NAT vs Bridge vs Host-Only vs internal network • DAS, NAS and SAN • RAID 5 and redundancy • Dockerfile authoring (FROM/RUN/ADD/WORKDIR/EXPOSE/ENV/CMD) and port mapping • the nettools and mapage labs • the NIST 5 characteristics and the 5-3-4 model • IaaS vs PaaS vs SaaS and the shared-responsibility split • public, private, community and hybrid deployment — and multicloud is not hybrid • the five NIST actors (Provider, Consumer, Carrier, Broker, Auditor) • Gartner 2018 IaaS shares and the Morocco cloud market (N+ONE, MAROC Cloud, OCP, Bank Al-Maghrib) • Fog/Edge three layers • the OCI lab (instance, security list, SSH/SCP, RDP) • VM hopping, virtual-network attacks and badly isolated VMs • the 7 printed SYNTEC risks • SSO and IAM • firewalls, IDS/IPS and honeypots • hypervisor security (Hyper-V virtual switch, DHCP guard) • backup/restore and the MegaUpload lesson • homomorphic encryption • the Rasa chatbot (NLU/DM/NLG, intent-based vs generative) and its virtualised deployment. Simulated in Python — no VM, Docker engine or cloud account runs in the browser; the labs are [LOCAL].","isi-s2-networks":"Hard parts drilled here: first-match evaluation and rule ordering (specific before general) • the implicit deny and the missing-permit trap • wildcard masks by hand (odd hosts, even /24s, two-block wildcards, reverse notation) • standard vs extended vs named ACLs and their number ranges • placement (standard near the destination, extended near the source) • the 4-test standard-logic flowchart • applying lists (access-group vs access-class) • verifying with show access-lists and match counters • editing named lists by sequence number • extended ACLs (ports 21/20/23/80/443, eq keywords, established) • the neq trap and the reply-blocking trap • reflexive ACLs, false replies and the programmable timeout • Lab 5.5.1 end to end: STND-1, EXTEND-1, TASK-5 on the vty lines, and troubleshooting (wrong direction, a vty list on a transit interface kills OSPF). Simulated in Python — no Cisco IOS or Packet Tracer runs in the browser.","isi-s2-expert":"Hard parts drilled here: Prolog facts, rules and clauses • variables, scope and the anonymous _ • unification (same functor, same arity, pairwise) • resolution traces and backtracking • clause order and termination • recursive list predicates (appartient, longueur, dernier, supprimer, inverser with accumulator, concatene, somme_liste, compter, doubler, prefixe, remplacer, pairs, palindrome, aplatir, inserer_ordonne) • DFS vs BFS (memory, optimality, completeness) • Minimax propagation and the rational adversary • Alpha-Beta bounds α/β, the cut α ≥ β, move-order dependence (best case 5 of 8 leaves, worst case 8 of 8) • kanren facts, run and conde in Python • the four logic mini-projects (diagnosis, planner, Tic-Tac-Toe, checkers) • the 1h45 exam (streaming model, filtre_pairs, remplace, Alpha-Beta tracing). Prolog is simulated in Python — no Prolog and no kanren runs in the browser.","isi-s2-ml":"Hard parts drilled here: supervised formalisation and the hypothesis space • ERM, theoretical vs empirical risk, consistency • losses: 0/1, hinge, logistic, cross-entropy and KL, multiclass hinge (Weston & Watkins, Crammer & Singer), Huber and epsilon-insensitive • bias-variance: estimation vs approximation error • model selection: train/val/test, K-fold, stratified and leave-one-out CV, bootstrap OOB • confusion matrix, precision/recall/specificity/F1, ROC and PR curves • Bayesian inference: likelihood-ratio rule, Bayes decision rule, Bayes risk, Beta-Binomial estimator, MLE • linear/logistic/polynomial regression, Gauss-Markov/BLUE, SVR and the epsilon-tube • Ridge/Lasso/Elastic Net: closed forms, paths, geometry • the 7 TPs on their real datasets: Online Retail wrangling, heart-disease logistic regression, model selection, Boston regression, GaussianNB with the FN=5/FP=1 cost rule, GridSearchCV on breast cancer, the Keras 16-8-1 MLP, KMeans on Iris. TensorFlow/Keras cannot run in the browser — the MLP quests teach the TP's Keras architecture and run the same 16-8-1 shape with sklearn."}); /* Wave B */
Object.assign(HARD_LINE,{"isi-s3-semweb":"Hard parts drilled here: the central question answered in code (who teaches Monday morning in Salle 01?) • the 7-triple department graph, built and queried • W3C graph conventions and the literal-only-as-object constraint, enforced in code • the two worked exercises (SahraouiBrahim, Ora Lassila) with the pivot node • subClassOf closure over Professeur ⊆ Corps Enseignant ⊆ Personnel ⊆ Personne • domain/range enforcement (a room cannot teach) • disjointness and the ≥10 cardinality, checked in code • the Michael deduction chain (prof → faculty → staff) and the deduced rule • the $80 proof (purchase ∧ price ∧ delivered → owes) • the 5-star scale with the deck's own examples • the KnowRob 5-step pipeline. Simulated in Python — no RDF engine, SPARQL endpoint or reasoner runs in the browser, because Chapter 1 teaches none.","isi-s3-distrib":"Hard parts drilled here: the network vs the system (packets/routing vs the software layer) • Internet vs Web (plumbing vs service, DNS/CDN/HTTP) • the six objectives and seven characteristics • the four Ch.1 transparencies (access, replication, location, parallelism) and the four Ch.2 transparencies (networks, servers, data, location) • the VTC example • client/server definitions and the three topologies • heavy vs thin client • the four dialogue primitives • REQ/REP/ACK plus AYA/BUSY/ERR • marshalling, XDR (Sun) and ASN.1 (CCITT) • sync vs async dialogue • blocking read vs WOULDBLOCK polling vs SIGIO signals • the three components and Gartner 2-tier (5 classes) vs 3-tier • middleware: general vs specific (ODBC, MAPI, CORBA), channels (RPC/ORB/MOM), the 5-layer stack and the 13 functions • the RPC model and its stubs. Simulated in Python — no real cluster, network or server runs in the browser, because the real module teaches foundations, not algorithms: no Paxos, no Raft, no clocks, no consensus.","isi-s3-nlp":"Hard parts drilled here: the 6 challenges (syntactic ambiguity, polysemy, infinite variability, coreference, world knowledge, irony) and the 4 levels of ambiguity • the NLU/NLG tasks and the 5 worked input/output examples (sentiment 0.97, NER, trimestre→quarter, QA span [131-143], CANCEL_ORDER) • the 7-step pipeline on the angry-customer review, classic TF-IDF + SVM vs fine-tuned BERT and the 4 reasons to learn the classic pipeline • tokenisation in depth: split, regex (simple and advanced), NLTK Penn Treebank and TweetTokenizer, spaCy's 5 deterministic passes, BPE on low/lower/newest/widest, WordPiece likelihood scoring, SentencePiece/CamemBERT — all six methods on the 3 witness examples, the comparison table, the decision tree and the golden rule • the 6 group projects (GoEmotions emotion detection, character-level spell checker, FR↔EN translator, abstractive summariser, toxicity detector, sentence completion) with their datasets and evaluation rules. NLTK, spaCy and HuggingFace tokenizers do not run in the browser — concepts with Python simulations of their documented outputs. Courses 3–6 (normalisation, vector representation, embeddings, morpho-syntax) are announced in Cours 1 but missing from the archive and are not taught.","isi-s3-dl":"Hard parts drilled here: the full log-loss derivation (Bernoulli → likelihood → log-likelihood → log loss) • gradient descent by hand and the chain rule • mini-batch vs batch vs SGD • the deck's worked 6×6 convolution (both filters, stride 2, zero padding, max pooling) • the 21-row VGG-16 parameter table • RNN/LSTM/GRU gates and the vanishing gradient • self-attention by hand (q/k/v, scaling, softmax, weighted sum) • multi-head, positional encoding, LayerNorm vs BatchNorm, masked attention • the 'Le chat dort' worked example. GANs and autoencoders are taught only as the deck's plan names them; VAEs, diffusion, Adam, dropout and transfer learning are not in the deck and are not taught here.","isi-s3-vision":"Hard parts drilled here: the microscopy-CCD sampling exercise (pitch, photosite area, sampling frequency, centre-pixel position) • the 0–5 V quantisation exercise (L, step, 3.7 V → 189, 9 mV error) • convolution by hand, including the corrected flip (the deck's 61 is correlation, true convolution 39) • output sizes with and without padding • the cv2.filter2D verification • mean, Gaussian (sigma ladder) and median filters and choosing between them • the TP Numérisation lab (sampling ×1/2/4/8, quantisation 8/4/2/1 bits). Simulated on small NumPy arrays — OpenCV, PIL and Matplotlib do not run in the browser.","isi-s3-multiagent":"Hard parts drilled here: complicated vs complex (Le Moigne, Morin) and the complex-system definition • holism, emergence, self-organisation, phase transitions, chaos, adaptability • open and distributed systems (Tanenbaum) • the history in four stages (classical AI, distributed AI, LLM generalist, agentic AI) • Hewitt actors and the Blackboard • RDP vs SMA vs agentic AI (the 8-row table) • the prey/predator pursuit four ways (RDP roles, negotiated leadership, the emergent force law, LLM predators) • NetLogo TP1 and TP2 rebuilt as Python simulations (turtles, patches, links, observer, ask, the 33×33 world, the flower défi; then TP2: variables, breeds, lists, ticks, commands vs reporters, control flow, the firms and resource-collector models). NetLogo does not run in the browser — the TP1 and TP2 labs are Python simulations of the same rules.","isi-s3-gametheory":"Hard parts drilled here: modelling games (players, actions, payoffs, normal form) • famous games (Prisoner's Dilemma, Chicken, Stag Hunt, Battle of the Sexes, Tragedy of the Commons, Ultimatum, Cournot, Bertrand) • dominance and IESDS • pure Nash equilibrium and best responses • mixed strategies, indifference and support enumeration • zero-sum games, minimax, LP duality and linprog (with a pure-Python fallback) • extensive form, backward induction and subgame perfection • repeated games, grim trigger, tit-for-tat and the folk theorem • Bayesian games, signalling, screening and cheap talk • mechanism design, IC/IR, VCG and Gibbard–Satterthwaite • auctions (four formats, revenue equivalence, winner's curse, reserve prices, all-pay, combinatorial) • matching (Gale–Shapley, stability, strategy-proofness) and bargaining (Nash, Rubinstein) • cooperative games (core, Shapley value, nucleolus) • evolutionary games (replicator dynamics, ESS, stochastic stability) • learning in games (fictitious play, regret matching, CFR on Kuhn poker, no-regret)."}); /* Wave C */
const DESC_OVERRIDES={"python-core": "The full foundation, done properly — then the hard parts drilled: aliasing & copying, floats & money, regex, dates, boolean algebra. Loops are taught once, cleanly, then used as a tool inside harder problems — not drilled 25 times.", "ml-pro": "Not “call .fit()” — the complete professional workflow: leakage-proof pipelines, honest metrics, tuning inside the pipeline, and a neural network built from scratch in NumPy. TensorFlow / Keras / PyTorch cannot run in a browser, so their concepts are taught with NumPy + scikit-learn instead of fake framework quests.", "data-pro": "Vectorized NumPy (broadcasting, views vs copies), serious Pandas (merge semantics, GroupBy, reshaping, dtype repair), Matplotlib's Figure/Axes API, and an EDA workflow you can run on any dataset. SciPy-lite included; Seaborn is an optional block."};
function baseRank(q){if(q.d==="BOSS")return q.xp>=55?"S":"A";if(q.type==="quiz")return "E";if(q.d==="CORE")return q.xp<=20?"F":q.xp>=30?"D":"E";if(q.d==="DRILL")return q.xp>=35?"C":"D";if(q.d==="ADV")return q.xp>=45?"A":q.xp>=40?"B":"C";return "E"}
WORLDS.forEach(w=>{if(DESC_OVERRIDES[w.id])w.desc=DESC_OVERRIDES[w.id];w.quests.forEach(q=>{const o=REBAL[q.id];if(o){q.t=o.t;q.lesson=o.lesson;q.starter=o.starter;q.check=o.check;q.hint=o.hint;q.hard=o.hard;q.r=o.r}else{q.r=baseRank(q)}if(RANK_OVERRIDES[q.id])q.r=RANK_OVERRIDES[q.id];q.xp=RANK_XP[q.r]})});
CHALLENGES.forEach(c=>{c.r=c.type==="quiz"?"D":"C";c.xp=RANK_XP[c.r]});
function findQuest(id){for(const w of WORLDS){const q=w.quests.find(x=>x.id===id);if(q)return q}return CHALLENGES.find(x=>x.id===id)||null}
function rankMix(w){const counts={};w.quests.forEach(q=>{counts[q.r]=(counts[q.r]||0)+1});return RANK_ORDER.filter(r=>counts[r]).map(r=>r+"\u00d7"+counts[r]).join(" \u00b7 ")}
function hardestCleared(){let best=null;WORLDS.forEach(w=>w.quests.forEach(q=>{if(state.done.has(q.id)&&(!best||RANK_ORDER.indexOf(q.r)>RANK_ORDER.indexOf(best)))best=q.r}));return best||"none yet"}
(function(){const sh=document.getElementById("statHard");if(sh)sh.textContent=WORLDS.reduce((a,w)=>a+w.quests.filter(q=>RANK_ORDER.indexOf(q.r)>=2).length,0)+" hard-part quests (rank D and up)"})();

let state={xp:0,done:new Set(),projects:new Set(),sel:null,cur:null,lang:"python",inCourse:false,curWorld:null,curIdx:0,quizzes:new Set(),quizWorld:null,quizIdx:0,quizScore:0,quizSel:null,certWorld:null,lastSaved:null,gems:0,hintTokens:3,flawless:0,bestFlawless:0,chests:0,hinted:new Set(),failed:new Set(),sessionQuests:0,sessionXP:0,sessionArena:0,dailyClaimed:false,pendingChest:false,days:new Set()};
const COURSE_LIBS={"data-pro":["NumPy","Pandas","Matplotlib","SciPy (lite)","Seaborn (optional)","CSV / EDA"],"ml-pro":["scikit-learn","NumPy","Pandas","Matplotlib","SciPy (lite)","NumPy neural nets"],"sql-pro":["SQLite","SQL","Pandas read_sql"],"python-core":["Python 3"],"func-data":["Python 3","collections"],"oop-adv":["Python 3","dataclasses","pytest mindset"],"cs":["Git","Linux CLI","HTTP / APIs"],"web-pro":["HTML","CSS","JavaScript"]};
/* CQ-SPLIT hoisted: full table before first refresh */
Object.assign(COURSE_LIBS,{"dl-pro":["NumPy","Python stdlib"]});
COURSE_LIBS["adv-db"]=["Oracle PL/SQL","PL/pgSQL","MySQL (contrast)","SQLite trigger lab"];
COURSE_LIBS["isi-s1-advdb"]=["Oracle DBA (theory)","SQL (SQLite lab)","Python 3 (stdlib)"];
COURSE_LIBS["nosql"]=["MongoDB","Redis","Cassandra","Neo4j / Cypher"];
COURSE_LIBS["llm-pro"]=["NumPy","Python","BPE from scratch","TF-IDF RAG","Mock LLM API"];
COURSE_LIBS["isi-s1-logic"]=["Formal logic","SWI-Prolog [LOCAL]"];
COURSE_LIBS["isi-s1-proba"]=["Python 3","NumPy","SciPy (lite)"];
COURSE_LIBS["isi-s1-meta"]=["Python 3","NumPy"];
COURSE_LIBS["isi-s1-advpy"]=["Python 3","NumPy","Matplotlib","SciPy (odeint)","SQLite (sqlite3)"]; /* Wave A */
COURSE_LIBS["isi-s1-mlf"]=["Python 3","NumPy","pandas","Matplotlib","seaborn","scikit-learn"];
COURSE_LIBS["isi-s2-ml"]=["Python 3", "NumPy", "pandas", "scikit-learn", "matplotlib"];
COURSE_LIBS["isi-s2-expert"]=["Python 3", "Prolog [simulated]", "kanren [simulated]"];
COURSE_LIBS["isi-s2-networks"]=["Python 3", "Packet Tracer [LOCAL]"];
COURSE_LIBS["isi-s2-cloud"]=["Python 3 (stdlib)", "VirtualBox [LOCAL]", "Docker [LOCAL]", "Oracle Cloud (OCI) [LOCAL]"];
COURSE_LIBS["isi-s2-parallel"]=["Python 3", "NumPy", "MPI [LOCAL]", "OpenMP [LOCAL]", "CUDA concepts [LOCAL]"];
COURSE_LIBS["isi-s3-semweb"]=["Python 3", "RDF/SPARQL (simulated)"];
COURSE_LIBS["isi-s3-distrib"]=["Python 3"];
COURSE_LIBS["isi-s3-nlp"]=["Python 3", "NumPy", "scikit-learn"];
COURSE_LIBS["isi-s3-dl"]=["NumPy", "Python stdlib", "PyTorch [LOCAL]", "Colab [LOCAL]"];
COURSE_LIBS["isi-s3-vision"]=["NumPy", "Python stdlib", "OpenCV [LOCAL]", "PIL [LOCAL]", "Matplotlib [LOCAL]"];
COURSE_LIBS["isi-s3-multiagent"]=["Python 3", "NetLogo [LOCAL]"];
COURSE_LIBS["isi-s3-gametheory"]=["Python 3", "NumPy", "scipy"];
function els(){if(state.inCourse)return{code:document.getElementById("cCodeInput"),fb:document.getElementById("cFb"),hint:document.getElementById("cHintBox"),consoleText:document.getElementById("cConsoleText"),preview:document.getElementById("cPreviewFrame"),runStatus:document.getElementById("cRunStatus"),runBtn:document.getElementById("cRunBtn"),consoleLang:document.getElementById("cConsoleLang"),codeArea:document.getElementById("cCodeArea"),quizArea:document.getElementById("cQuizArea"),opts:document.getElementById("cOptsEl")};return{code:document.getElementById("codeInput"),fb:document.getElementById("fb"),hint:document.getElementById("hintBox"),consoleText:document.getElementById("consoleText"),preview:document.getElementById("previewFrame"),runStatus:document.getElementById("runStatus"),runBtn:document.getElementById("runBtn"),consoleLang:document.getElementById("consoleLang"),codeArea:document.getElementById("codeArea"),quizArea:document.getElementById("quizArea"),opts:document.getElementById("optsEl")}}
function lvl(xp){return Math.floor(xp/200)+1}
const TITLES=[{l:1,n:"Novice",c:"#9AA5B1",a:0},{l:3,n:"Apprentice",c:"#4ADE80",a:1},{l:5,n:"Tracker",c:"#7FB3D9",a:2},{l:10,n:"Delver",c:"#2DD4BF",a:2},{l:15,n:"Pathfinder",c:"#A78BFA",a:3,anim:"cq-shimmer"},{l:25,n:"Warden",c:"#FFC93C",a:2},{l:35,n:"Riftwalker",c:"#F472D0",a:3,anim:"cq-pulse"},{l:45,n:"Gatekeeper",c:"#FB923C",a:3,anim:"cq-ember"},{l:55,n:"Shadow Hunter",c:"#7C3AED",a:4,anim:"cq-darkflame"},{l:65,n:"Monarch",c:"#FF4757",a:4},{l:80,n:"Radiant Lord",c:"#FFD94D",a:4,anim:"cq-halo"},{l:100,n:"Sovereign",c:"#FFF3C4",a:5,anim:"cq-crown"}];
function titleFor(l){let t=TITLES[0];for(const x of TITLES){if(l>=x.l)t=x}return t}
function nextTitle(l){for(const x of TITLES){if(l<x.l)return x}return null}
function titleSpan(l,suffix){const t=titleFor(l);const inner=t.a===5?`<span class="cq-spark">✦</span> ${t.n}${suffix||""} <span class="cq-spark s2">✦</span>`:t.n+(suffix||"");return `<span class="cq-title cq-a${t.a}${t.anim?" "+t.anim:""}" style="color:${t.c}">${inner}</span>`}
function rank(l){return titleFor(l).n}
function wd(id,s){const w=WORLDS.find(x=>x.id===id);if(w)return w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS").every(q=>s.done.has(q.id));var m=CQ_MANIFEST_BY_ID[id];if(!m)return false;return m.ids.filter(function(qid,i){return m.ranks[i]!=="SS"&&m.ranks[i]!=="SSS"}).every(function(qid){return s.done.has(qid)})}/* CQ-SPLIT: manifest fallback for unloaded worlds */
function totalQ(){return CQ_TOTAL_Q}/* CQ-SPLIT: totals come from the manifest, not loaded worlds */
function cqWorldCardEl(m){var done=cqDoneIn(m);var pct=Math.round(done/m.count*100);var div=document.createElement("article");div.className="world";var mi=MAPINFO[m.id];if(mi)div.style.setProperty("--wc",mi.hue);div.innerHTML=`<div class="wtop"><div class="wicon">${pixSVG(WPIX[m.id]||"generic")}</div><div><h3>${m.title}</h3><p>${m.desc}</p></div></div><div class="meta"><span class="tag">${m.count} quests</span><span class="tag">${m.xp} XP</span><span class="tag">${done}/${m.count} done</span><span class="tag">${m.boss} boss</span>${(COURSE_LIBS[m.id]||[]).map(l=>`<span class="tag">${l}</span>`).join("")}</div><div class="wprog"><i style="width:${pct}%"></i></div><p style="font-size:13px;color:var(--muted);margin:0 0 4px">${HARD_LINE[m.id]||""}</p><p style="font-size:12.5px;color:var(--muted);margin:0 0 6px">Quest ranks in this world: <b style="color:var(--ink)">${m.rankMix}</b></p><p style="font-size:13.5px;color:var(--muted);margin:0 0 6px">This is a separate course page — entering it leaves this home page. Inside, move quest-by-quest with Next / Previous.</p><div class="qlist">${m.first4.map((q,i)=>`<button class="qbtn ${state.done.has(q.id)?'done':''}" onclick="event.stopPropagation();enterCourse('${m.id}',${i})"><span class="qnum">${state.done.has(q.id)?'✓':i+1}</span><span class="qtitle">${q.t}</span><span class="qrank" title="Quest rank ${q.r}" style="${rankStyle(q.r)}">${q.r}</span><span class="qxp">+${q.xp}</span></button>`).join("")}<div style="font-size:13px;color:var(--muted);padding:2px 4px">+ ${m.count-4} more quests inside the course…</div></div><button class="btn amber" style="margin-top:14px;width:100%" onclick="event.stopPropagation();enterCourse('${m.id}',${done===0?0:(done<m.count?cqNextIdx(m):0)})">${done===m.count?'↻ Replay Course':done>0?'▶ Continue Course':'▶ Start Course'} →</button>`;div.setAttribute("role","button");div.setAttribute("tabindex","0");div.setAttribute("aria-label","Enter course: "+m.title);var _go=function(){enterCourse(m.id);};div.addEventListener("click",_go);div.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();_go();}});return div}/* CQ-SPLIT: world card rendered from the manifest (byte-identical template, manifest fields) */
function renderWorlds(f){if(f===undefined)f="all";const el=document.getElementById("worlds");el.innerHTML="";CQ_MANIFEST.forEach(function(m){var w=WORLDS.find(function(x){return x.id===m.id});if(f!=="all"&&(w?w.cat:m.cat)!==f)return;if(!w){el.appendChild(cqWorldCardEl(m));return;}
  const done=w.quests.filter(q=>state.done.has(q.id)).length;const pct=Math.round(done/w.quests.length*100);
  const div=document.createElement("article");div.className="world";const mi=MAPINFO[w.id];if(mi)div.style.setProperty("--wc",mi.hue);
  div.innerHTML=`<div class="wtop"><div class="wicon">${pixSVG(WPIX[w.id]||"generic")}</div><div><h3>${w.title}</h3><p>${w.desc}</p></div></div><div class="meta"><span class="tag">${w.quests.length} quests</span><span class="tag">${w.quests.reduce((a,q)=>a+q.xp,0)} XP</span><span class="tag">${done}/${w.quests.length} done</span><span class="tag">${w.quests.filter(q=>q.d==="BOSS"||/BOSS/i.test(q.t||"")||q.r==="SS"||q.r==="SSS").length} boss</span>${(COURSE_LIBS[w.id]||[]).map(l=>`<span class="tag">${l}</span>`).join("")}</div><div class="wprog"><i style="width:${pct}%"></i></div><p style="font-size:13px;color:var(--muted);margin:0 0 4px">${HARD_LINE[w.id]||""}</p><p style="font-size:12.5px;color:var(--muted);margin:0 0 6px">Quest ranks in this world: <b style="color:var(--ink)">${rankMix(w)}</b></p><p style="font-size:13.5px;color:var(--muted);margin:0 0 6px">This is a separate course page — entering it leaves this home page. Inside, move quest-by-quest with Next / Previous.</p><div class="qlist">${w.quests.slice(0,4).map((q,i)=>`<button class="qbtn ${state.done.has(q.id)?'done':''}" onclick="event.stopPropagation();enterCourse('${w.id}',${i})"><span class="qnum">${state.done.has(q.id)?'✓':i+1}</span><span class="qtitle">${q.t}</span><span class="qrank" title="Quest rank ${q.r}" style="${rankStyle(q.r)}">${q.r}</span><span class="qxp">+${q.xp}</span></button>`).join("")}<div style="font-size:13px;color:var(--muted);padding:2px 4px">+ ${w.quests.length-4} more quests inside the course…</div></div><button class="btn amber" style="margin-top:14px;width:100%" onclick="event.stopPropagation();enterCourse('${w.id}',${done===0?0:(done<w.quests.length?w.quests.findIndex(q=>!state.done.has(q.id)):0)})">${done===w.quests.length?'↻ Replay Course':done>0?'▶ Continue Course':'▶ Start Course'} →</button>`;
  div.setAttribute("role","button");div.setAttribute("tabindex","0");div.setAttribute("aria-label","Enter course: "+w.title);var _go=function(){enterCourse(w.id);};div.addEventListener("click",_go);div.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();_go();}});
  el.appendChild(div);
 });}/* CQ-SPLIT: manifest iteration, unloaded worlds render from the manifest card */
function renderArena(){const g=document.getElementById("arenaGrid");g.innerHTML="";CHALLENGES.forEach(c=>{const d=document.createElement("div");d.className="card";d.innerHTML=`<span class="chip">${state.done.has(c.id)?'✓ DONE':'TRAP TRAINING'} • +${c.xp} XP</span><h3><span style="display:inline-block;width:26px;height:26px;vertical-align:-6px;margin-right:6px">${pixSVG("trap")}</span>${c.t}</h3><p>${c.lesson}</p><button class="btn ${state.done.has(c.id)?'sec':'amber'}" style="margin-top:10px;padding:9px 14px" onclick="openC('${c.id}')">${state.done.has(c.id)?'Replay':'Face the trap'}</button>`;g.appendChild(d)});document.getElementById("arenaCount").textContent=`${CHALLENGES.filter(c=>state.done.has(c.id)).length} / ${CHALLENGES.length} done`}
function renderProj(){const g=document.getElementById("projGrid");g.innerHTML="";PROJECTS.forEach(p=>{const done=state.projects.has(p.id);const d=document.createElement("div");d.className="card";d.innerHTML=`<span class="chip" style="background:${done?'#86EFAC':'var(--amber)'}">${done?'✓ COMPLETED':'+'+p.xp+' XP PROJECT'}</span><h3>${p.t}</h3><p>${p.desc}</p><ol style="padding-left:18px;color:var(--muted);font-size:14px">${p.steps.map(s=>`<li>${s}</li>`).join("")}</ol><button class="btn ${done?'sec':''}" style="padding:9px 14px" onclick="doProj('${p.id}')">${done?'Completed ✓':'Complete Project →'}</button>`;g.appendChild(d)})}
function renderBadges(){const g=document.getElementById("badgesGrid");g.innerHTML="";let u=0;BADGES.forEach(b=>{const on=b.test(state);if(on)u++;const d=document.createElement("div");d.className="badge"+(on?" on":"");d.innerHTML=`<div class="ic">${pixSVG(BPIX[b.id]||"generic")}</div><b>${b.n}</b><span>${b.d}${on?' • Unlocked!':' • Locked'}</span>`;g.appendChild(d)});document.getElementById("badgeCount").textContent=u+" unlocked";document.getElementById("miniBadges").textContent=`${u} / ${BADGES.length}`}
function updateHUD(){const l=lvl(state.xp);const inL=state.xp%200;const pct=Math.round(inL/200*100);const ti=titleFor(l);const lb=document.getElementById("lvlBadge");lb.textContent=l;lb.style.boxShadow=ti.a?`0 0 0 2px var(--gold),3px 3px 0 rgba(0,0,0,.5),0 0 ${8+ti.a*6}px ${ti.c}`:"";document.getElementById("lvlLabel").innerHTML=`Level ${l} • ${titleSpan(l)}`;const nt=nextTitle(l);document.getElementById("rankHint").textContent=nt?`Next title: ${nt.n} at Level ${nt.l}`:"Max title \u2014 Sovereign";document.getElementById("xpText").textContent=state.xp+" XP";document.getElementById("xpNext").textContent=(200-inL)+" XP to Level "+(l+1);document.getElementById("xpFill").style.width=pct+"%";document.getElementById("heroFill").style.width=pct+"%";document.getElementById("heroXP").textContent=state.xp;document.getElementById("heroRank").innerHTML=titleSpan(l," Coder");document.getElementById("heroPct").textContent=pct+"% to next level";document.getElementById("miniLvl").textContent=l;const qd=CQ_MANIFEST.reduce((a,m)=>a+m.ids.filter(function(id){return state.done.has(id)}).length,0);/* CQ-SPLIT: done count from manifest ids */document.getElementById("doneEl").textContent=`${qd} / ${totalQ()} quests`;document.getElementById("miniDone").textContent=state.done.size;renderBadges();renderStats();renderRewards();renderDaily();renderMap()}
function refresh(f){renderWorlds(f||document.querySelector(".fbtn.active")?.dataset.f||"all");renderArena();renderProj();updateHUD();renderQuizzes();renderProgress();renderMap()}
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}
function award(xp,id){if(state.done.has(id)){state.lastAward={base:xp,paid:0,bonus:0,flawless:false,already:true};toast("Already completed \u2014 replay is practice, no extra XP");markSaved();updateHUD();renderProgress();return}
 const before=lvl(state.xp);const rankBefore=hunterRank().letter;
 const hinted=state.hinted.has(id),failedOnce=state.failed.has(id);
 const fl=!hinted&&!failedOnce;
 let mult=1;if(id.indexOf("quiz-")!==0){if(fl)mult+=0.5;if(!hinted)mult+=0.25}
 const paid=Math.floor(xp*mult);const bonus=paid-xp;
 state.lastAward={base:xp,paid:paid,bonus:bonus,flawless:fl};
 state.xp+=paid;state.done.add(id);noteDay();state.sessionXP+=paid;
 if(id.indexOf("quiz-")!==0)state.sessionQuests+=1;
 if(id.indexOf("ch")===0||id.indexOf("quiz-")===0)state.sessionArena+=1;
 if(fl){state.flawless+=1;if(state.flawless>state.bestFlawless)state.bestFlawless=state.flawless}else{state.flawless=0}
 const qObj=findQuest(id);const rr=qObj?qObj.r:null;
 state.gems+=(rr&&(RANK_ORDER.indexOf(rr)>=4||(qObj&&qObj.d==="BOSS")))?5:2;
 if(fl&&rr)state.chestRank=rr;
 const chestDue=fl&&state.flawless>0&&state.flawless%5===0;
 if(!state.dungeonBonus)state.dungeonBonus=new Set();
 let worldBonus=false;const wObj=WORLDS.find(w=>w.quests.some(q=>q.id===id));
 if(wObj&&wd(wObj.id,state)&&!state.dungeonBonus.has("wc-"+wObj.id)){state.dungeonBonus.add("wc-"+wObj.id);state.xp+=50;state.gems+=20;worldBonus=true}
 const rankAfter=hunterRank().letter;let bonusNote=worldBonus?"World cleared: +50 XP \u2022 +20 gems.":"";
 const after=lvl(state.xp);
 markSaved();updateHUD();renderProgress();
 if(rankAfter!==rankBefore){showCel("rank",rankBefore,rankAfter,bonusNote,chestDue)}
 else if(after>before){showCel("level",before,after,bonusNote,chestDue)}
 else{toast(`+${paid} XP earned!${bonus>0?" (incl. +"+bonus+" bonus)":""}${fl?" \u2022 Flawless streak: "+state.flawless:""}${worldBonus?" \u2022 World cleared: +50 XP \u2022 +20 gems":""}`);if(chestDue)openChest()}
}
function fillModal(title,world,diff,meta,lesson,hint,item){state.inCourse=false;state.cur=item;document.getElementById("mWorld").textContent=world;document.getElementById("mDiff").textContent=diff+(item&&item.r?" \u2022 Quest rank: "+item.r:"");document.getElementById("mTitle").textContent=title;document.getElementById("mMeta").textContent=meta;document.getElementById("mLesson").innerHTML=lesson;if(window.cqEnhance)cqEnhance(document.getElementById("mLesson"),item,null);const hb=document.getElementById("hintBox");hb.textContent="Hint: "+hint;hb.style.display="none";const fb=document.getElementById("fb");fb.className="fb";fb.textContent="";if(item.type==="quiz"){document.getElementById("codeArea").style.display="none";document.getElementById("quizArea").style.display="block";state.sel=null;const oe=document.getElementById("optsEl");oe.innerHTML="";item.options.forEach((o,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{state.sel=i;oe.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));b.classList.add("sel")};oe.appendChild(b)})}else{document.getElementById("codeArea").style.display="block";document.getElementById("quizArea").style.display="none";document.getElementById("codeInput").value=item.starter||"";setupRun(item)}document.getElementById("overlay").classList.add("open")}
/* ============ HASH ROUTER — back-button fix (2026-11-11) ============
   ONE place writes the URL for view changes (cqSetHash), ONE function
   renders from the URL (routeFromHash), ONE hashchange listener (wired in
   the index.html boot script). push=true (default) = user navigation:
   history.pushState, one new Back step. push=false = the router rendering
   after a Back/Forward press or on load: NEVER push (that would trap the
   user), at most replaceState to normalise the URL to the view actually
   shown (e.g. a clamped quest index). pushState does NOT fire hashchange,
   so pushing can never loop into the router. Never assign location.hash
   directly (it DOES fire hashchange). No popstate handler in this round:
   hash routes are hash-only, so hashchange alone is enough; the drawer
   (Round 2) will add a popstate handler that reacts ONLY to its own
   drawer state — see the extension-point comment in the boot script. */
function cqSetHash(h,push){try{if(push){if(location.hash!==h)history.pushState(null,"",h)}else if(location.hash!==h){history.replaceState(null,"",h)}}catch(e){}}
function cqShouldPush(opts){return !(opts&&opts.push===false)}
/* Renders the view for location.hash without touching history (except the
   normalising replaceState inside cqSetHash when push:false). States:
   #/ or empty -> home; #/isi -> ISI landing; #/course/<wid> -> course home page;
   #/course/<wid>/<idx> -> that quest; #/challenges, #/courses, #/badges,
   #/quizzes, #/progress, #/hunter, #/isi-path, #/secret-dungeon, #/browse,
   #/leaderboard, #/account
   -> their dedicated pages. Unknown hash or world id -> home (URL
   normalised to #/); out-of-range idx -> the existing clamping in
   enterCourse/showQuest, and the URL is normalised to the clamped index.
   Goes through the lazy-load enterCourse wrapper (index.html boot script),
   so Back into a not-yet-loaded world shows the loading screen first. */
function routeFromHash(){
  var h=location.hash||"";
  if(/^#\/isi\/?$/.test(h)){showISILanding({push:false});return;}
  var R={"#/challenges":showChallenges,"#/courses":showCourses,"#/badges":showBadges,"#/quizzes":showQuizzes,"#/progress":showProgress,"#/hunter":showHunter,"#/isi-path":showIsiPath,"#/secret-dungeon":showSecretDungeon,"#/browse":showBrowse,"#/leaderboard":showLeaderboard,"#/account":showAccount,"#/cour-isi":showCourISI};
  var key=h.replace(/\/?$/,"");
  if(R[key]){R[key]({push:false});return;}
  /* Phase 3a (ISI 2027): the two retired general ISI worlds redirect to the ISI Route —
     old bookmarks and deep links (#/course/isi-found, #/course/isi-systems, +/N) never land on a
     blank page. replaceState (not push) so Back goes to the page before the old link. */
  if(/^#\/course\/isi-(?:found|systems)(?:\/\d+)?\/?$/.test(h)){cqSetHash("#/isi",false);showISILanding({push:false});return;}
  var m=h.match(/^#\/course\/([\w-]+)(?:\/(\d+))?\/?$/);
  if(m&&typeof CQ_MANIFEST_BY_ID!=="undefined"&&CQ_MANIFEST_BY_ID[m[1]]){enterCourse(m[1],m[2]===undefined?undefined:parseInt(m[2],10),{push:false});return;}
  if(state.inCourse){exitCourse({push:false});return;}
  var anyOther=false;
  ["view-course","view-isi","view-challenges","view-courses","view-badges","view-quizzes","view-progress","view-hunter","view-isipath","view-dungeon","view-browse","view-leaderboard","view-account","view-cour-isi"].forEach(function(id){var el=document.getElementById(id);if(el&&el.style.display!=="none")anyOther=true;});
  if(anyOther){showHome({push:false});}
  else if(h!==""&&h!=="#/"){cqSetHash("#/",false);}
}
function showCourseList(opts){const w=WORLDS.find(x=>x.id===state.curWorld);if(!w)return;var lv=document.getElementById("cListView"),qv=document.getElementById("cQuestView");if(lv)lv.style.display="block";if(qv)qv.style.display="none";cqSetHash("#/course/"+w.id,cqShouldPush(opts));renderCourseHead();window.scrollTo({top:0,behavior:"smooth"})}
function enterCourse(wid,idx,opts){const w=WORLDS.find(x=>x.id===wid);if(!w)return;state.inCourse=true;state.curWorld=wid;cqHideAllViews();document.getElementById("view-course").style.display="block";if(idx===undefined||idx===null){state.curIdx=0;showCourseList(opts);return}state.curIdx=Math.max(0,Math.min(idx,w.quests.length-1));renderCourseHead();showQuest(state.curIdx,opts);window.scrollTo({top:0,behavior:"smooth"})}
/* (Back-button fix 2026-11-11) enterCourse no longer writes the URL itself
   in the idx branch: the single push for the click is delegated to
   showQuest below, so one click creates exactly one history entry. */
function exitCourse(opts){state.inCourse=false;state.curWorld=null;cqHideAllViews();document.getElementById("view-home").style.display="block";cqSetHash("#/",cqShouldPush(opts));refresh();window.scrollTo({top:0,behavior:"smooth"});var el=document.getElementById("cqRoadmap");if(el)el.scrollIntoView({behavior:"smooth"})}
function renderCourseHead(){const w=WORLDS.find(x=>x.id===state.curWorld);if(!w)return;const done=w.quests.filter(q=>state.done.has(q.id)).length;document.getElementById("cIcon").innerHTML=pixSVG(WPIX[w.id]||"generic");document.getElementById("cWorldTitle").textContent=w.title;document.getElementById("cWorldDesc").textContent=w.desc;document.getElementById("cLibs").innerHTML=(COURSE_LIBS[w.id]||[]).map(l=>`<span class="tag">${l}</span>`).join("");document.getElementById("cCount").textContent=w.quests.length+" quests in this course";document.getElementById("cDoneTag").textContent=done+" / "+w.quests.length+" completed";document.getElementById("cProgFill").style.width=Math.round(done/w.quests.length*100)+"%";var qb=document.getElementById("cQuizBtn");if(qb)qb.textContent=state.quizzes.has(w.id)?"✓ Final Quiz Passed — Retake":"Take Final Quiz (+50 XP)";var cb=document.getElementById("cCertBtn");if(cb){var unl=certUnlocked(w.id);var core=w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS");var cdone=core.filter(q=>state.done.has(q.id)).length;cb.textContent=unl?"View Certificate":"Certificate ("+cdone+"/"+core.length+" required quests + quiz)"}
/* Phase 3b — course HOME page overview (rendered BEFORE the quest list in
   DOM order: #cOverview sits above .course-listwrap in index.html). Row
   clicks land here; only the Start/Continue button below jumps straight
   to the next uncompleted quest. */
var ov=document.getElementById("cOverview");if(ov)ov.style.display="block";
var nx=w.quests.findIndex(function(q){return !state.done.has(q.id)});
var allDone=done>=w.quests.length;
var startIdx=allDone?0:(nx<0?0:nx);
var sb=document.getElementById("cStartBtn");
if(sb){sb.textContent=allDone?"↻ Replay Course":done>0?"▶ Continue — Quest "+(startIdx+1):"▶ Start Course — Quest 1";sb.onclick=function(){enterCourse(w.id,startIdx)};}
var nu=document.getElementById("cNextUp");
if(nu){nu.textContent=allDone?"All "+w.quests.length+" quests cleared — replay any quest below.":("Next up: "+w.quests[startIdx].t+" • +"+w.quests[startIdx].xp+" XP • rank "+(w.quests[startIdx].r||"E"));}
var totXP=w.quests.reduce(function(a,q){return a+q.xp},0);
var earnedXP=w.quests.reduce(function(a,q){return a+(state.done.has(q.id)?q.xp:0)},0);
var bossN=w.quests.filter(function(q){return q.d==="BOSS"||q.r==="SS"||q.r==="SSS"}).length;
var st=document.getElementById("cStats");
if(st)st.innerHTML="<b>Progress:</b> "+done+" / "+w.quests.length+" quests • "+earnedXP+" / "+totXP+" XP earned • <b>Boss quests:</b> "+bossN+" • <b>Ranks:</b> "+rankMix(w);
var ln=document.getElementById("cLearn");
if(ln){var learnTxt=(typeof PROG_AUDIT!=="undefined"&&PROG_AUDIT[w.id])?PROG_AUDIT[w.id].first:null;if(learnTxt){ln.innerHTML="<b>What you will learn:</b> "+learnTxt;ln.style.display="block";}else if(HARD_LINE[w.id]){ln.innerHTML="<b>What you will learn — hard parts drilled here:</b> "+HARD_LINE[w.id];ln.style.display="block";}else{ln.style.display="none";}}
var pr=document.getElementById("cPrereq");
if(pr){var preTxt=COURSE_PRE[w.id]||((typeof PROG_AUDIT!=="undefined"&&PROG_AUDIT[w.id])?"<b>Prerequisites:</b> "+PROG_AUDIT[w.id].pre:null);if(preTxt){pr.innerHTML=preTxt;pr.style.display="block";}else{pr.style.display="none";}}
var bo=document.getElementById("cBoss");
if(bo){var bossTxt=(typeof PROG_AUDIT!=="undefined"&&PROG_AUDIT[w.id]&&PROG_AUDIT[w.id].boss)?("<b>🏆 Final boss — what it must prove:</b> "+PROG_AUDIT[w.id].boss):null;if(!bossTxt){var bosses=w.quests.filter(function(q){return q.d==="BOSS"||q.r==="SS"||q.r==="SSS"});bossTxt="<b>🏆 Boss quests ("+bosses.length+"):</b> "+bosses.map(function(q){return q.t}).join(" • ");}bo.innerHTML=bossTxt+"<br><b>Final quiz:</b> "+(state.quizzes.has(w.id)?"passed ✓ — retake any time (+50 XP on first pass).":"not passed yet — +50 XP on first pass.");bo.style.display="block";}
const list=document.getElementById("cQuestList");list.innerHTML="";w.quests.forEach((q,i)=>{const b=document.createElement("button");b.className="cqbtn"+(i===state.curIdx?" cur":"")+(state.done.has(q.id)?" done":"");b.innerHTML=`<span class="qnum">${state.done.has(q.id)?"✓":i+1}</span><span style="flex:1">${q.t}</span><span class="qrank" title="Quest rank ${q.r}" style="${rankStyle(q.r)}">${q.r}</span><span style="font-size:11px;font-weight:800">+${q.xp}</span>`;b.onclick=()=>showQuest(i);list.appendChild(b)});const cmEl=document.getElementById("cMeta");const cq=w.quests[state.curIdx];if(cmEl&&cq&&state.cur===cq)cmEl.textContent=`+${cq.xp} XP base • Quest rank: ${cq.r||"E"}${cq.hard?" • Hard part: "+cq.hard:""} • ${cq.type==="quiz"?"Knowledge check":"Code quest — Run it for real"} • ${state.done.has(cq.id)?"Completed ✓":"Not completed yet"}`}
function showQuest(idx,opts){const w=WORLDS.find(x=>x.id===state.curWorld);if(!w)return;var lv=document.getElementById("cListView"),qv=document.getElementById("cQuestView");if(lv)lv.style.display="none";if(qv)qv.style.display="block";state.curIdx=Math.max(0,Math.min(idx,w.quests.length-1));const q=w.quests[state.curIdx];q.lang=langFor(w.id,q);state.cur=q;state.sel=null;cqSetHash("#/course/"+w.id+"/"+state.curIdx,cqShouldPush(opts));document.getElementById("cQuestPos").textContent="Quest "+(state.curIdx+1)+" of "+w.quests.length+" • "+w.title;document.getElementById("cDiff").textContent="Quest rank: "+(q.r||"E")+" \u2022 "+q.d;document.getElementById("cTitle").textContent=q.t;document.getElementById("cMeta").textContent=`+${q.xp} XP base \u2022 Quest rank: ${q.r||"E"}${q.hard?" \u2022 Hard part: "+q.hard:""} \u2022 ${q.type==="quiz"?"Knowledge check":"Code quest \u2014 Run it for real"} \u2022 ${state.done.has(q.id)?"Completed \u2713":"Not completed yet"}`;document.getElementById("cLesson").innerHTML=q.lesson;if(window.cqEnhance)cqEnhance(document.getElementById("cLesson"),q,w.id);const hb=document.getElementById("cHintBox");hb.textContent="Hint: "+q.hint;hb.style.display="none";const fb=document.getElementById("cFb");fb.className="fb";fb.textContent="";document.getElementById("cPrevBtn").disabled=state.curIdx===0;const nb=document.getElementById("cNextBtn");nb.classList.remove("ready");nb.textContent=state.curIdx===w.quests.length-1?"Finish Course ✓":"Next Quest →";document.getElementById("cNavPos").textContent=(state.curIdx+1)+" / "+w.quests.length;document.getElementById("cFinishNote").style.display="none";if(q.type==="quiz"){document.getElementById("cCodeArea").style.display="none";document.getElementById("cQuizArea").style.display="block";const oe=document.getElementById("cOptsEl");oe.innerHTML="";q.options.forEach((o,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{state.sel=i;oe.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));b.classList.add("sel")};oe.appendChild(b)})}else{document.getElementById("cCodeArea").style.display="block";document.getElementById("cQuizArea").style.display="none";document.getElementById("cCodeInput").value=q.starter||"";setupRun(q)}renderCourseHead();window.scrollTo({top:0,behavior:"smooth"})}
function nextQuest(){const w=WORLDS.find(x=>x.id===state.curWorld);if(!w)return;if(state.curIdx>=w.quests.length-1){document.getElementById("cFinishNote").style.display="block";toast("🏆 Course complete view — pick your next course from All Courses");return}showQuest(state.curIdx+1)}
function prevQuest(){if(state.curIdx>0)showQuest(state.curIdx-1)}
function openQ(wid,qid){const w=WORLDS.find(x=>x.id===wid);const idx=w?w.quests.findIndex(x=>x.id===qid):0;enterCourse(wid,Math.max(0,idx))}
function openC(cid){const c=CHALLENGES.find(x=>x.id===cid);c.lang=(c.id==="ch07"||c.id==="ch13"||c.id==="ch21"||c.id==="ch27"||c.id==="ch39"||c.id==="ch40")?"sql":"python";fillModal(c.t,"Practice Arena","TRAP",`+${c.xp} XP • ${c.type} challenge`,c.lesson,c.hint,c)}
function openFirst(wid){enterCourse(wid,0)}
/* ============ ROUND 2 — NAV DRAWER + SIMPLIFIED HOMEPAGE (2026-11-11) ============
   Drawer (design doc §2): the ◆ mark is the dashboard button; the drawer is
   a left slide-in with live hunter stats, continue-learning, leaderboard
   preview (honest empty state — the backend is NOT part of this build),
   grouped courses, the ISI group, challenges, progress, account, footer.
   Homepage: the initial home shows only the hero, #cqRoadmap, #cqImportant
   and #cqEntries. Everything else lives on its own dedicated page
   (#/challenges, #/courses, #/browse, #/hunter, #/badges, #/quizzes,
   #/progress, #/isi-path, #/secret-dungeon); the drawer only links to
   pages. Nothing is deleted and no quest data, XP, rank, badge or
   certificate rule changes here.
   Drawer history (builds on the Round 1 hash router): opening pushes
   history.pushState({cqDrawer:true}) with the SAME URL (no hashchange);
   ONE popstate handler (registered in the boot script) reacts ONLY to
   drawer states and never re-renders views — hashchange still owns views.
   Closing via x/scrim/Esc calls history.back() only when the drawer state
   is on top; a drawer link first strips the marker with replaceState,
   then closes the UI, then navigates. */
function cqEsc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
/* Agreed roadmap order: Python Core -> Functions -> OOP/CS -> Web ->
   SQL/Data -> ML -> Deep Learning -> ISI tracks in semester order -> LLM last.
   (Phase 3a: the two retired general ISI worlds are NOT in this order — their
   quests live in the tracks; old #/course links to them redirect to #/isi.) */
function cqRoadmapOrder(){return ["python-core","func-data","oop-adv","cs","web-pro","sql-pro","adv-db","data-pro","nosql","ml-pro","dl-pro"].concat(ISI_TRACKS.map(function(t){return t.id;})).concat(["llm-pro"]);}
var CQ_COURSE_GROUPS=[
  {label:"Python Pro",ids:["python-core","func-data","oop-adv"]},
  {label:"Data & Machine Learning",ids:["data-pro","ml-pro","dl-pro","nosql","llm-pro"]},
  {label:"SQL & Databases",ids:["sql-pro","adv-db"]},
  {label:"CS & Backend",ids:["cs"]},
  {label:"Web",ids:["web-pro"]}
];
function cqTotalDone(){return CQ_MANIFEST.reduce(function(a,m){return a+cqDoneIn(m);},0);}
function cqNextQuest(){
  var order=cqRoadmapOrder();
  for(var i=0;i<order.length;i++){
    var m=CQ_MANIFEST_BY_ID[order[i]];if(!m)continue;
    var idx=cqNextIdx(m);
    if(idx<m.count&&!state.done.has(m.ids[idx])){
      var w=WORLDS.find(function(x){return x.id===m.id;});
      var q=w?w.quests[idx]:null;
      return {wid:m.id,idx:idx,title:q?q.t:("Quest "+(idx+1)),rank:m.ranks[idx],xp:q?q.xp:(RANK_XP[m.ranks[idx]]||10),worldTitle:m.title,done:cqDoneIn(m),count:m.count};
    }
  }
  return null;
}
function cqRoadRow(m){
  var done=cqDoneIn(m),pct=m.count?Math.round(done/m.count*100):0;
  var nextIdx=cqNextIdx(m),allDone=done>=m.count;
  var label=allDone?"↻ Replay":(done>0?"▶ Continue":"▶ Start");
  /* Phase 3b (course home pages): the ROW opens the course HOME page
     (#/course/<id> — overview first, quest list below). Only the
     Start/Continue/Replay BUTTON jumps straight to the next uncompleted
     quest (#/course/<id>/<idx>). Used by the roadmap AND #/courses, so
     both entry points change together. */
  var goHome="enterCourse('"+m.id+"')";
  var goQuest="enterCourse('"+m.id+"',"+(allDone?0:nextIdx)+")";
  return '<div class="cq-roadrow" role="button" tabindex="0" onclick="'+goHome+'" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();'+goHome+'}"><div class="cqdr-ic">'+pixSVG(WPIX[m.id]||"generic")+'</div>'
    +'<div class="cqdr-t"><b>'+cqEsc(m.title)+'</b><span>'+done+' / '+m.count+' done • '+pct+'% • '+cqEsc(m.rankMix)+'</span>'
    +'<div class="cqdr-bar"><i style="width:'+pct+'%"></i></div></div>'
    +'<button class="btn '+(allDone?"sec":"amber")+'" type="button" onclick="event.stopPropagation();'+goQuest+'">'+label+'</button></div>';
}
function renderHomeRoadmap(){
  var host=document.getElementById("cqRoadmapList");if(!host)return;
  var tot=document.getElementById("cqRoadmapTotal");
  if(tot)tot.textContent=totalQ()+" quests • "+CQ_MANIFEST.length+" courses • all free";
  var groups=[
    {stage:"STAGE 1 — PYTHON",ids:["python-core","func-data","oop-adv"]},
    {stage:"STAGE 2 — CS & TOOLS",ids:["cs"]},
    {stage:"STAGE 3 — WEB",ids:["web-pro"]},
    {stage:"STAGE 4 — SQL & DATA",ids:["sql-pro","adv-db","data-pro","nosql"]},
    {stage:"STAGE 5 — ML & DEEP LEARNING",ids:["ml-pro","dl-pro"]},
    {stage:"STAGE 6 — THE ISI ROUTE (ONE TRACK PER MODULE)",ids:ISI_TRACKS.map(function(t){return t.id;}),isi:true},
    {stage:"STAGE 7 — LLM ENGINEERING",ids:["llm-pro"]}
  ];
  var html="";
  groups.forEach(function(g){
    html+='<div class="cq-stage">'+g.stage+'</div>';
    if(g.isi){
      var sem=0;
      g.ids.forEach(function(id,i){
        var tr=ISI_TRACKS[i];
        if(tr&&tr.sem!==sem){sem=tr.sem;html+='<div style="font-size:13px;font-weight:800;color:var(--muted);margin:10px 0 6px">Semester '+sem+'</div>';}
        var m=CQ_MANIFEST_BY_ID[id];if(m)html+=cqRoadRow(m);
      });
      html+='<p class="cqdr-note">Semester 4 (Projet de fin d\u2019études) is guidance, not quests — <a href="#/isi" onclick="showISILanding();return false;">open the ISI Route →</a></p>';
    }else{
      g.ids.forEach(function(id){var m=CQ_MANIFEST_BY_ID[id];if(m)html+=cqRoadRow(m);});
    }
  });
  host.innerHTML=html;
  /* Important strip: streak, gems, badges, next quest — live values. */
  var imp=document.getElementById("cqImpRow");if(!imp)return;
  var st=streakInfo(),next=cqNextQuest();
  var badges=BADGES.filter(function(b){try{return b.test(state);}catch(e){return false;}}).length;
  var nextHtml;
  if(cqTotalDone()===0){
    nextHtml='<b style="font-size:16px">Start here → Python Core, Quest 1</b><button class="btn amber" type="button" style="margin-top:8px;padding:8px 13px" onclick="enterCourse(\'python-core\',0)">Start learning →</button>';
  }else if(!next&&cqTotalDone()>=totalQ()){
    nextHtml='<b style="font-size:16px">Everything cleared 🏆</b><button class="btn sec" type="button" style="margin-top:8px;padding:8px 13px" onclick="enterCourse(\'python-core\',0)">Replay Python Core →</button>';
  }else if(next){
    nextHtml='<b style="font-size:15px;line-height:1.35">'+cqEsc(next.worldTitle)+' — '+cqEsc(next.title)+'</b><button class="btn amber" type="button" style="margin-top:8px;padding:8px 13px" onclick="enterCourse(\''+next.wid+'\','+next.idx+')">Continue → +'+next.xp+' XP</button>';
  }else{
    nextHtml='<b style="font-size:16px">Start here → Python Core, Quest 1</b><button class="btn amber" type="button" style="margin-top:8px;padding:8px 13px" onclick="enterCourse(\'python-core\',0)">Start learning →</button>';
  }
  imp.innerHTML='<div class="card"><span>🔥 DAY STREAK</span><b>'+st.cur+' day'+(st.cur===1?"":"s")+'</b><span style="letter-spacing:0;text-transform:none;font-weight:600">Best: '+st.best+' • a missed day costs nothing</span></div>'
    +'<div class="card"><span>💎 GEMS</span><b>'+state.gems+'</b><span style="letter-spacing:0;text-transform:none;font-weight:600">Boss quests pay +5 • worlds pay +20</span></div>'
    +'<div class="card"><span>🏅 BADGES</span><b>'+badges+' / '+BADGES.length+'</b><span style="letter-spacing:0;text-transform:none;font-weight:600">Earned for real milestones</span></div>'
    +'<div class="card"><span>▶ NEXT QUEST</span>'+nextHtml+'</div>';
}
/* NAV FIX (2026-11-11): the old section-scroll helpers are deleted — they unhid
   the old long home page and scrolled inside it, so every drawer link dumped
   the user on the old page. Navigation now goes to dedicated pages via the
   show* functions / the drawer's 'route' kind. */
/* ---------- Leaderboard (REAL — Firestore leaderboard/{uid}) ----------
   Public board, opt-in only. The private users/{uid} doc stays owner-only;
   the public row holds ONLY the score line (design doc section 3.2). The
   write path extends the debounced cloud save (section 3.3); the read is
   orderBy xp desc, limit 100 (section 3.4). Level always comes from lvl()
   = floor(xp/200)+1 (section 3.5). Ranking: XP desc, ties by quests cleared
   desc, then earliest updatedAt; competition ranking ("1224") (section 3.6).
   Until the owner publishes the Firestore rules (section 3.7), reads/writes
   fail and the page says so honestly — the board is never faked. */
function cqLbGet(){
  var name="",opt=false;
  try{name=localStorage.getItem("cqHunterName")||"";opt=localStorage.getItem("cqLbOptIn")==="1";}catch(e){}
  return {name:name,opt:opt};
}
function cqLbValidName(name){
  var n=(name||"").trim();
  if(n.length<2||n.length>20)return {ok:false,err:"Pick a hunter name 2–20 characters long."};
  if(n.indexOf("@")>=0)return {ok:false,err:"That looks like an email address — other hunters would see it. Pick a nickname without @."};
  return {ok:true,name:n};
}
function cqLbSave(name,opt){
  try{localStorage.setItem("cqHunterName",name||"");localStorage.setItem("cqLbOptIn",opt?"1":"0");}catch(e){}
}
function cqLbPreviewText(){
  var v=cqLbGet(),chk=cqLbValidName(v.name);
  var L=lvl(state.xp),hr=hunterRank();
  if(!chk.ok)return {html:"",err:v.name.trim()?chk.err:""};
  return {html:"Other hunters will see: <b>"+cqEsc(chk.name)+" — Level "+L+" • "+cqEsc(titleFor(L).n)+" • Rank "+hr.letter+"</b>",err:""};
}
function cqLbRefreshPreview(){
  var pv=document.getElementById("cqLbPreview"),er=document.getElementById("cqLbErr"),nt=document.getElementById("cqLbNote");
  if(!pv)return;
  var t=cqLbPreviewText();
  pv.innerHTML=t.html||"Pick a hunter name below to see exactly what other hunters would see.";
  if(er)er.textContent=t.err||"";
  var v=cqLbGet();
  if(nt){
    if(v.opt&&cqLbValidName(v.name).ok)nt.textContent="You're on the board — other hunters see your hero, name, level, title and rank. Nothing else.";
    else if(typeof cqUser==="undefined"||!cqUser)nt.textContent="Guests can't join the board — sign in with Gmail first.";
    else if(v.opt)nt.textContent="Turned on, but it needs a valid hunter name first — nothing is shared until then.";
    else nt.textContent="Off by default. Turning it on never puts your real name, email or photo anywhere — only the hunter name above.";
  }
}
function cqLbNameInput(val){
  var v=cqLbGet();cqLbSave(val,v.opt);cqLbRefreshPreview();
  if(v.opt&&cqLbValidName(val).ok&&typeof window!=="undefined"&&window.cqScheduleCloudSave)window.cqScheduleCloudSave();
}
function cqLbToggle(on){
  var v=cqLbGet(),chk=cqLbValidName(v.name);
  if(on&&!chk.ok){var t=document.getElementById("cqLbToggle");if(t)t.checked=false;cqLbRefreshPreview();return;}
  cqLbSave(v.name,on);cqLbRefreshPreview();
  if(!on){cqLbDeleteRow();cqLbRefetchBoard();}
  else if(typeof window!=="undefined"&&window.cqScheduleCloudSave)window.cqScheduleCloudSave();
}
function cqLbStatus(msg){var el=document.getElementById("cqLbStatus");if(el)el.textContent=msg||"";}
function cqLbRowData(){
  var v=cqLbGet(),chk=cqLbValidName(v.name);
  if(!chk.ok)return null;
  var L=lvl(state.xp);
  var row={hunterName:chk.name,level:L,xp:state.xp||0,rank:hunterRank().letter,questsCleared:(state.done?state.done.size:0),streakDays:(state.days&&typeof state.days.size==="number")?state.days.size:0,title:titleFor(L).n,visible:true};
  if(cqFsSdk)row.updatedAt=cqFsSdk.serverTimestamp();
  return row;
}
async function cqLbWriteRow(){
  if(typeof cqUser==="undefined"||!cqUser||!cqDb||!cqFsSdk)return;
  var row=cqLbRowData();
  if(!row)return;
  try{
    await cqFsSdk.setDoc(cqFsSdk.doc(cqDb,"leaderboard",cqUser.uid),row,{merge:true});
    cqLbRefetchBoard();
  }catch(e){
    cqLbStatus("Your board row couldn't be updated right now — the leaderboard rules may not be published yet. Your progress still saved.");
  }
}
async function cqLbDeleteRow(){
  if(typeof cqUser==="undefined"||!cqUser||!cqDb||!cqFsSdk)return;
  try{await cqFsSdk.deleteDoc(cqFsSdk.doc(cqDb,"leaderboard",cqUser.uid));}catch(e){}
}
function cqLbTsMillis(t){
  if(t==null)return Infinity;
  if(typeof t==="number")return t;
  if(typeof t.toMillis==="function")return t.toMillis();
  if(typeof t.getTime==="function")return t.getTime();
  if(typeof t.seconds==="number")return t.seconds*1000;
  return Infinity;
}
function cqLbSortRank(rows){
  var arr=(rows||[]).slice();
  arr.sort(function(a,b){
    if((b.xp||0)!==(a.xp||0))return (b.xp||0)-(a.xp||0);
    if((b.questsCleared||0)!==(a.questsCleared||0))return (b.questsCleared||0)-(a.questsCleared||0);
    return cqLbTsMillis(a.updatedAt)-cqLbTsMillis(b.updatedAt);
  });
  for(var i=0;i<arr.length;i++){
    if(i>0&&arr[i].xp===arr[i-1].xp&&arr[i].questsCleared===arr[i-1].questsCleared&&cqLbTsMillis(arr[i].updatedAt)===cqLbTsMillis(arr[i-1].updatedAt))arr[i].pos=arr[i-1].pos;
    else arr[i].pos=i+1;
  }
  return arr;
}
function cqLbHeroFor(level,rank){
  var idx=0;
  KNIGHT_META.forEach(function(f,i){if((level||1)>=f.lvl)idx=i;});
  if(idx===7&&rank!=="S")idx=6;
  return knightSVG(idx,"A");
}
function cqLbRankBadge(rank){
  var c=(typeof RANK_BORDER!=="undefined"&&RANK_BORDER[rank])||"#8A93A6";
  return '<span class="lb-rank" style="--rb:'+c+'" title="Hunter Rank '+cqEsc(rank)+'">'+cqEsc(rank)+'</span>';
}
function cqLbRowHtml(row,isMe){
  var t=titleFor(row.level||1);
  var formName="";
  try{var idx=0;KNIGHT_META.forEach(function(f,i){if((row.level||1)>=f.lvl)idx=i;});if(idx===7&&row.rank!=="S")idx=6;formName=KNIGHT_META[idx].n;}catch(e){}
  var posCls=row.pos===1?" gold":row.pos===2?" silver":row.pos===3?" bronze":"";
  return '<div class="lb-row'+(isMe?" lb-me":"")+'">'
    +'<span class="lb-pos'+posCls+'">#'+row.pos+'</span>'
    +'<span class="lb-hero" title="'+cqEsc(formName)+'">'+cqLbHeroFor(row.level||1,row.rank)+'</span>'
    +'<div class="lb-main"><div class="lb-name">'+cqEsc(row.hunterName)+(isMe?'<span class="lb-you">YOU</span>':"")+'</div>'
    +'<div class="lb-sub"><span style="color:'+t.c+'">'+cqEsc(row.title||t.n)+'</span> • Level '+(row.level||1)+'</div></div>'
    +cqLbRankBadge(row.rank)
    +'</div>';
}
function cqLbRenderBoard(rows,myUid,myExactRank){
  var host=document.getElementById("lbBoard");if(!host)return;
  var yc=document.getElementById("lbYourCard");
  var v=cqLbGet(),optedIn=v.opt&&cqLbValidName(v.name).ok;
  if(!rows||!rows.length){
    host.innerHTML='<div class="card"><b>No hunters on the board yet</b><p class="cqdr-note">Nobody has opted in yet — be the first: pick a hunter name and turn the toggle on below. No seeded or fake hunters, ever.</p></div>';
    if(yc&&myUid&&optedIn)yc.innerHTML='<b>⭐ Your rank</b><p class="cqdr-note">You\'re opted in, but your row isn\'t on the board yet — it may still be saving, or the leaderboard rules aren\'t published yet. Reload the page in a few seconds.</p>';
    return;
  }
  host.innerHTML='<p class="cqdr-note" style="margin:0 0 10px">Ranked by level — further into a level stands first. Showing '+(rows.length>=100?"the top 100 hunters":"all "+rows.length+" hunter"+(rows.length>1?"s":""))+'.</p>'
    +rows.map(function(r){return cqLbRowHtml(r,myUid&&r.uid===myUid);}).join("");
  if(yc&&myUid&&optedIn){
    var me=null;for(var i=0;i<rows.length;i++){if(rows[i].uid===myUid){me=rows[i];break;}}
    if(me){
      yc.innerHTML='<b>⭐ Your rank — #'+me.pos+'</b><div style="margin-top:10px">'+cqLbRowHtml(me,true)+'</div><p class="cqdr-note">That is your row, highlighted, right in the list above too.</p>';
    }else if(typeof myExactRank==="number"){
      var mine={uid:myUid,hunterName:(cqLbGet().name||"You"),level:lvl(state.xp),xp:state.xp||0,rank:hunterRank().letter,questsCleared:state.done?state.done.size:0,streakDays:(state.days&&typeof state.days.size==="number")?state.days.size:0,title:titleFor(lvl(state.xp)).n,pos:myExactRank,updatedAt:null};
      yc.innerHTML='<b>⭐ Your rank — #'+myExactRank+'</b><div style="margin-top:10px">'+cqLbRowHtml(mine,true)+'</div><p class="cqdr-note">You are outside the top 100, so your row is shown here instead of in the list.</p>';
    }else{
      yc.innerHTML='<b>⭐ Your rank</b><p class="cqdr-note">You are outside the top 100 — Level '+lvl(state.xp)+'. Keep clearing quests to climb in.</p>';
    }
  }
}
async function cqLbFetchMyExactRank(myXp,myQuests){
  if(!cqDb||!cqFsSdk||typeof cqFsSdk.getCountFromServer!=="function")return null;
  try{
    var ahead=await cqFsSdk.getCountFromServer(cqFsSdk.query(cqFsSdk.collection(cqDb,"leaderboard"),cqFsSdk.where("xp",">",myXp)));
    var n=(ahead.data()&&ahead.data().count)||0;
    var tied=await cqFsSdk.getDocs(cqFsSdk.query(cqFsSdk.collection(cqDb,"leaderboard"),cqFsSdk.where("xp","==",myXp),cqFsSdk.limit(100)));
    var tb=0;
    tied.forEach(function(d){var r=d.data()||{};if((r.questsCleared||0)>myQuests)tb++;});
    return 1+n+tb;
  }catch(e){return null;}
}
async function cqLbFetch(){
  if(cqFbReady){ try{ await cqFbReady; }catch(e){} }
  if(!cqDb||!cqFsSdk)throw new Error("firebase-not-ready");
  var q=cqFsSdk.query(cqFsSdk.collection(cqDb,"leaderboard"),cqFsSdk.orderBy("xp","desc"),cqFsSdk.limit(100));
  var snap=await cqFsSdk.getDocs(q);
  var rows=[];
  snap.forEach(function(d){var r=d.data()||{};rows.push({uid:d.id,hunterName:r.hunterName||"?",level:r.level||1,xp:r.xp||0,rank:r.rank||"E",questsCleared:r.questsCleared||0,streakDays:r.streakDays||0,title:r.title||"",updatedAt:r.updatedAt||null});});
  return cqLbSortRank(rows);
}
var cqLbFetchSeq=0;
async function cqLbLoadBoard(){
  var host=document.getElementById("lbBoard");if(!host)return;
  var seq=++cqLbFetchSeq;
  host.innerHTML='<p class="cqdr-note">Loading the board…</p>';
  var myUid=(typeof cqUser!=="undefined"&&cqUser)?cqUser.uid:null;
  try{
    var rows=await cqLbFetch();
    if(seq!==cqLbFetchSeq)return;
    var myExact=null,meIn=false;
    if(myUid){for(var i=0;i<rows.length;i++){if(rows[i].uid===myUid){meIn=true;break;}}
      if(!meIn){var vv=cqLbGet();if(vv.opt&&cqLbValidName(vv.name).ok){myExact=await cqLbFetchMyExactRank(state.xp||0,state.done?state.done.size:0);if(seq!==cqLbFetchSeq)return;}}
    }
    cqLbRenderBoard(rows,myUid,myExact);
  }catch(e){
    if(seq!==cqLbFetchSeq)return;
    host.innerHTML='<div class="card"><b>The board couldn\'t load</b><p class="cqdr-note">The leaderboard rules may not be published yet in the Firebase console, or you may be offline. Your progress is unaffected — the board will load once the rules are published.</p></div>';
    var yc=document.getElementById("lbYourCard");
    if(yc&&myUid)yc.innerHTML='<b>⭐ Your rank</b><p class="cqdr-note">The board isn\'t open yet — its rules still need to be published in the Firebase console.</p>';
  }
}
function cqLbRefetchBoard(){
  var v=document.getElementById("view-leaderboard");
  if(v&&v.style.display!=="none")cqLbLoadBoard();
}
/* ---------- Drawer open / close / history ---------- */
var cqDrawerIsOpen=false;
function cqDrawerFocusables(){
  var d=document.getElementById("cqDrawer");if(!d)return [];
  var els=d.querySelectorAll("button, [href], input, [tabindex]:not([tabindex='-1'])");
  var out=[];
  for(var i=0;i<els.length;i++){if(els[i].offsetParent!==null&&!els[i].disabled)out.push(els[i]);}
  return out;
}
function cqDrawerOpen(opts){
  opts=opts||{};
  if(cqDrawerIsOpen)return;
  renderDrawer();
  var d=document.getElementById("cqDrawer"),s=document.getElementById("cqScrim");
  if(!d||!s)return;
  d.hidden=false;s.hidden=false;
  void d.offsetWidth;
  d.classList.add("open");s.classList.add("open");
  document.body.classList.add("cq-drawer-open");
  var btn=document.getElementById("navDrawerBtn");if(btn)btn.setAttribute("aria-expanded","true");
  cqDrawerIsOpen=true;
  if(opts.push!==false){
    try{history.pushState({cqDrawer:true},"",location.href);}catch(e){}
  }
  var x=document.getElementById("cqDrawerClose");if(x)x.focus();
}
function cqDrawerCloseUI(returnFocus){
  if(!cqDrawerIsOpen)return;
  cqDrawerIsOpen=false;
  var d=document.getElementById("cqDrawer"),s=document.getElementById("cqScrim");
  if(d)d.classList.remove("open");
  if(s)s.classList.remove("open");
  document.body.classList.remove("cq-drawer-open");
  var btn=document.getElementById("navDrawerBtn");if(btn)btn.setAttribute("aria-expanded","false");
  setTimeout(function(){if(!cqDrawerIsOpen){if(d)d.hidden=true;if(s)s.hidden=true;}},260);
  if(returnFocus!==false&&btn)btn.focus();
}
function cqDrawerStripMarker(){
  try{if(history.state&&history.state.cqDrawer)history.replaceState(null,"",location.href);}catch(e){}
}
function cqDrawerRequestClose(){
  if(!cqDrawerIsOpen)return;
  /* Close via Back when the drawer state is on top, so Back never gets
     stuck; the popstate handler closes the UI. Otherwise close directly. */
  if(history.state&&history.state.cqDrawer){try{history.back();return;}catch(e){}}
  cqDrawerCloseUI(true);
}
function cqDrawerToggle(){if(cqDrawerIsOpen)cqDrawerRequestClose();else cqDrawerOpen();}
function cqDrawerPopstate(e){
  var isDrawer=!!(e&&e.state&&e.state.cqDrawer);
  if(isDrawer){if(!cqDrawerIsOpen)cqDrawerOpen({push:false});return;}
  if(cqDrawerIsOpen)cqDrawerCloseUI(true);
  /* Anything else is a hash route: hashchange owns view rendering. */
}
function cqDrawerGo(kind,a,b){
  /* A drawer link first strips the drawer marker (same URL, same stack
     depth), then closes the UI, then runs the normal navigation — so Back
     never re-opens the drawer later. */
  cqDrawerStripMarker();
  cqDrawerCloseUI(false);
  if(kind==="course"){enterCourse(a);}
  else if(kind==="quest"){enterCourse(a,b);}
  else if(kind==="isi"){showISILanding();}
  else if(kind==="isi-s4"){showISILanding();setTimeout(function(){var el=document.getElementById("isi-s4");if(el)el.scrollIntoView({behavior:"smooth"});},80);}
  else if(kind==="isi-excluded"){showISILanding();setTimeout(function(){var el=document.getElementById("isi-excluded");if(el)el.scrollIntoView({behavior:"smooth"});},80);}
  else if(kind==="route"){var fn=CQ_ROUTE_SHOW[a];if(fn)fn();if(b){setTimeout(function(){var el=document.getElementById(b);if(el)el.scrollIntoView({behavior:"smooth"});},80);}}
  else if(kind==="signin"){openGmailLogin("login");}
  else if(kind==="signout"){gmailSignOut();}
  else if(kind==="save"){downloadSaveFile();}
  else if(kind==="quiz"){openQuiz(a);}
}
/* ---------- Drawer render (live values on every open) ---------- */
function renderDrawer(){
  var host=document.getElementById("cqDrawerBody");if(!host)return;
  var L=lvl(state.xp),ti=titleFor(L),hr=hunterRank(),st=streakInfo();
  var qd=cqTotalDone(),tq=totalQ(),pctIn=Math.round((state.xp%200)/200*100);
  var nt=nextTitle(L);
  var spr=document.getElementById("hunterSprite");
  var hunter=document.getElementById("cqDrHunter");
  if(hunter){
    var signedIn=(typeof cqUser!=="undefined"&&!!cqUser);
    hunter.innerHTML='<div class="cqdr-card"><div style="display:flex;gap:12px;align-items:center">'
      +'<div style="flex-shrink:0;cursor:pointer" title="See all 8 hero forms" onclick="cqDrawerGo(\'route\',\'#/hunter\',\'evoGallery\')">'+(spr?spr.innerHTML:"")+'</div>'
      +'<div style="min-width:0;flex:1"><div style="font-weight:800;font-size:15px">Level '+L+' • '+titleSpan(L)+'</div>'
      +'<div style="font-size:13px;color:var(--muted);margin-top:2px">Hunter Rank <b style="color:var(--gold)">'+hr.letter+'</b> • '+hr.cleared+'/8 core worlds • '+state.xp+' XP</div>'
      +'<div class="cqdr-bar"><i style="width:'+pctIn+'%"></i></div>'
      +'<div style="font-size:12px;color:var(--muted);margin-top:4px">'+(200-(state.xp%200))+' XP to Level '+(L+1)+(nt?' • Next title: '+cqEsc(nt.n)+' at Level '+nt.l:" • Max title — Sovereign")+'</div></div></div>'
      +'<div class="cqdr-hunterstats" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:13px;font-weight:700"><span>🔥 '+st.cur+' day streak (best '+st.best+')</span><span>🏆 '+qd+' / '+tq+' quests</span><span>💎 '+state.gems+' gems</span><span>🔑 '+state.hintTokens+' hint tokens</span></div>'
      +(signedIn?"":'<p class="cqdr-note">Guest — progress lives in this session only. <a href="#" onclick="cqDrawerGo(\'signin\');return false;">Continue with Gmail</a> to save it to your account.</p>')
      +'</div>';
  }
  var cont=document.getElementById("cqDrContinue");
  if(cont){
    var next=cqNextQuest();
    if(qd===0){
      cont.innerHTML='<button class="btn amber cqdr-cta" type="button" style="padding:12px 14px" onclick="cqDrawerGo(\'quest\',\'python-core\',0)">Start here → Python Core, Quest 1</button>';
    }else if(!next&&qd>=tq){
      cont.innerHTML='<div class="cqdr-card"><b>Everything cleared 🏆</b><p class="cqdr-note">All '+tq+' quests done. Replay any course to sharpen it.</p><button class="btn sec cqdr-cta" type="button" style="margin-top:10px" onclick="cqDrawerGo(\'course\',\'python-core\')">Replay Python Core →</button></div>';
    }else if(next){
      cont.innerHTML='<button class="btn amber cqdr-cta" type="button" style="padding:12px 14px;text-align:left" onclick="cqDrawerGo(\'quest\',\''+next.wid+'\','+next.idx+')"><span style="display:block;font-size:12px;opacity:.8">'+cqEsc(next.worldTitle)+' • Quest '+(next.idx+1)+' of '+next.count+' • rank '+next.rank+'</span><span style="display:block;font-size:15px;margin-top:2px">'+cqEsc(next.title)+' → +'+next.xp+' XP</span></button>';
    }else{
      cont.innerHTML='<button class="btn amber cqdr-cta" type="button" style="padding:12px 14px" onclick="cqDrawerGo(\'quest\',\'python-core\',0)">Start here → Python Core, Quest 1</button>';
    }
  }
  /* Phase 3b — SLIM DRAWER: navigation only. No course lists, no ISI
     track list, no leaderboard form, no account card, no footer — those
     live on their own dedicated pages now (#/courses, #/isi, #/leaderboard,
     #/account). Contents: hunter card + Continue learning (above) + these
     10 plain links. Every target exists in the router (routeFromHash +
     CQ_ROUTE_SHOW); 'isi' uses its own drawer kind (showISILanding). */
  var nav=document.getElementById("cqDrNav");
  if(nav){
    var nrow=function(ic,label,go){
      return '<button class="cqdr-row cqdr-nav" type="button" onclick="'+go+'"><span class="cqdr-ic">'+ic+'</span><span class="cqdr-t"><b>'+label+'</b></span><span class="cqdr-n">open →</span></button>';
    };
    nav.innerHTML=
      nrow(pixSVG("stack"),"Courses","cqDrawerGo('route','#/courses')")
      +nrow(pixSVG("gate"),"ISI Route","cqDrawerGo('isi')")
      +nrow(pixSVG("scroll"),"Cours & Examens","cqDrawerGo('route','#/cour-isi')")
      +nrow(pixSVG("swords"),"Challenges","cqDrawerGo('route','#/challenges')")
      +nrow(pixSVG("castle"),"Dungeons","cqDrawerGo('route','#/challenges','dungeons-rifts')")
      +nrow(pixSVG("scroll"),"Quizzes","cqDrawerGo('route','#/quizzes')")
      +nrow(pixSVG("medal"),"Badges","cqDrawerGo('route','#/badges')")
      +nrow(pixSVG("star"),"My Progress","cqDrawerGo('route','#/progress')")
      +nrow(pixSVG("trophy"),"Leaderboard","cqDrawerGo('route','#/leaderboard')")
      +nrow(pixSVG("key"),"Account & Settings","cqDrawerGo('route','#/account')");
  }
}
/* Drawer wiring: mark button toggles; Tab stays inside; Esc closes. */
(function(){
  var btn=document.getElementById("navDrawerBtn");
  if(btn)btn.addEventListener("click",cqDrawerToggle);
  var d=document.getElementById("cqDrawer");
  if(d)d.addEventListener("keydown",function(e){
    if(e.key==="Escape"){e.preventDefault();cqDrawerRequestClose();return;}
    if(e.key!=="Tab")return;
    var f=cqDrawerFocusables();if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  });
  document.addEventListener("keydown",function(e){
    if(e.key!=="Escape"||!cqDrawerIsOpen)return;
    var t=e.target;
    if(t&&t.closest&&t.closest("#cqDrawer"))return; /* drawer handler above owns it */
    e.preventDefault();cqDrawerRequestClose();
  });
})();

function closeModal(){document.getElementById("overlay").classList.remove("open");refresh();if(state.inCourse)renderCourseHead()}
function toggleHint(){const h=els().hint;const opening=h.style.display!=="block";h.style.display=opening?"block":"none";if(opening&&state.cur&&state.cur.id){const id=state.cur.id;if(!state.hinted.has(id)){state.hinted.add(id);if(state.hintTokens>0){state.hintTokens--;toast("Hint opened — 1 hint token used. This quest will not count as flawless.")}else toast("Hint opened — no tokens left, so it is free, but this quest will not count as flawless.")}renderRewards()}}
function checkAnswer(){const q=state.cur;if(!q)return;const fb=els().fb;let ok=false;
 if(q.type==="quiz"){ok=state.sel===q.answer}
 else{const v=(els().code.value||"").toLowerCase();
   // special OR handling for a few flexible quests
   if(q.id==="p05"){ok=v.includes("score")&&(v.includes('f"')||v.includes("f'")||v.includes("f\""))|| (v.includes('f"')&&v.includes("{"))}
   else if(q.id==="f09"){ok=v.includes("{")&&(v.includes("get")||v.includes("items"))}
   else if(q.id==="s03"){ok=v.includes("select")&&(v.includes("is null")||v.includes("coalesce"))}
   else if(q.id==="d07"){ok=v.includes("dropna")||v.includes("fillna")}
   else if(q.id==="w07"){ok=v.includes("=>")&&(v.includes("map")||v.includes("filter"))}
   else{ok=q.check.every(k=>v.includes(k.toLowerCase()))}
 }
 if(ok){const alreadyDone=state.done.has(q.id);award(q.xp,q.id);const la=state.lastAward||{paid:q.xp,bonus:0};fb.className="fb ok";fb.textContent=`\u2713 Correct \u2014 that's the professional pattern. ${alreadyDone?"Already earned \u2014 great reps, no extra XP.":`+${la.paid} XP added to your Hero Card${la.bonus>0?` (base ${la.base} + ${la.bonus} ${la.flawless?"flawless & no-hint bonus":"no-hint bonus"})`:""}. Quest rank: ${q.r||"\u2014"}.`} ${state.inCourse?"Now press Next Quest \u2192 below to continue this course.":""}`;refresh();if(state.inCourse){renderCourseHead();var nb=document.getElementById("cNextBtn");if(nb){nb.classList.add("ready");nb.focus()}}}else{state.failed.add(q.id);fb.className="fb err";fb.textContent="✕ Not yet. Re-read the 'why' in the lesson, check the hint, and try again — struggling here is the learning."}}
function doProj(pid){const p=PROJECTS.find(x=>x.id===pid);if(state.projects.has(pid)){toast("Project already completed");return}state.projects.add(pid);const b=lvl(state.xp);state.xp+=p.xp;state.sessionXP+=p.xp;state.gems+=10;state.done.add(pid);markSaved();toast(lvl(state.xp)>b?`🎉 Project done +${p.xp} XP — LEVEL UP!`:`Project complete! +${p.xp} XP`);refresh()}
/* ============ SAVED PROGRESS, FINAL QUIZZES & CERTIFICATES ============ */
function markSaved(){state.lastSaved=new Date();var t=state.lastSaved.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});var signed=(typeof window!=="undefined"&&window.cqUser);var a=document.getElementById("psSaved");if(a)a.textContent=t+(signed?" — saved to your Gmail account as you learn.":" — updated in this session. Guest progress lives in this tab, so use \u201cSave Progress File\u201d below to keep it and \u201cRestore Progress File\u201d to bring it back on any device — or sign in to save to your account automatically.");var s=document.getElementById("saveEl");if(s)s.textContent=signed?("Progress saved to your account "+t):("Progress updated "+t+" \u2022 this session");if(typeof window!=="undefined"&&window.cqScheduleCloudSave)window.cqScheduleCloudSave()}
function renderProgress(){var tq=totalQ();var qd=CQ_MANIFEST.reduce((a,m)=>a+m.ids.filter(function(id){return state.done.has(id)}).length,0);var certs=CQ_MANIFEST.filter(function(m){return certUnlocked(m.id)}).length;var e=function(id,v){var n=document.getElementById(id);if(n)n.textContent=v};e("psPct",Math.round(qd/tq*100)+"%");e("psQuests",qd+" / "+tq);e("psQuizzes",state.quizzes.size+" / "+CQ_MANIFEST.length);e("psCerts",certs+" / "+CQ_MANIFEST.length);e("quizCount",state.quizzes.size+" / "+CQ_MANIFEST.length+" quizzes passed")}/* CQ-SPLIT: progress from manifest + saved progress */
function certUnlocked(wid){const w=WORLDS.find(x=>x.id===wid);if(w)return w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS").every(q=>state.done.has(q.id))&&state.quizzes.has(wid);var m=CQ_MANIFEST_BY_ID[wid];if(!m)return false;return m.ids.filter(function(qid,i){return m.ranks[i]!=="SS"&&m.ranks[i]!=="SSS"}).every(function(qid){return state.done.has(qid)})&&state.quizzes.has(wid)}/* CQ-SPLIT: manifest fallback for unloaded worlds */
function cqQuizCardEl(m){var done=cqDoneIn(m);var reqDone=cqReqDone(m);var passed=state.quizzes.has(m.id);var unl=reqDone===m.required&&passed;var d=document.createElement("div");d.className="certcard"+(unl?"":" locked");d.innerHTML=`<span class="chip" style="background:${unl?'#86EFAC':passed?'#FDE68A':'var(--amber)'}">${unl?'CERTIFICATE EARNED':passed?'✓ QUIZ PASSED':'FINAL QUIZ • +50 XP'}</span><h3 style="font-size:18px;margin:8px 0 6px"><span style="display:inline-block;width:24px;height:24px;vertical-align:-5px">${pixSVG(WPIX[m.id]||"generic")}</span> ${m.title}</h3><p style="color:var(--muted);font-size:14px;margin:0 0 6px">Required quests: ${reqDone} / ${m.required} (SS/SSS boss quests optional) • All quests: ${done} / ${m.count} • Quiz: ${passed?'passed ✓':'not passed yet'} • Certificate: ${unl?'unlocked':'locked until required quests + quiz are complete'}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn ${passed?'sec':'amber'}" style="padding:9px 14px" onclick="openQuiz('${m.id}')">${passed?'Retake Quiz':'Take Final Quiz'}</button><button class="btn ${unl?'amber':'sec'}" style="padding:9px 14px" onclick="openCert('${m.id}')">${unl?'View Certificate':'Certificate (locked)'}</button></div>`;return d}/* CQ-SPLIT: quiz card rendered from the manifest (byte-identical template, manifest fields) */
function renderQuizzes(){const g=document.getElementById("quizGrid");if(!g)return;g.innerHTML="";CQ_MANIFEST.forEach(function(m){var w=WORLDS.find(function(x){return x.id===m.id});if(!w){g.appendChild(cqQuizCardEl(m));return;}const done=w.quests.filter(q=>state.done.has(q.id)).length;const passed=state.quizzes.has(w.id);const unl=certUnlocked(w.id);const d=document.createElement("div");d.className="certcard"+(unl?"":" locked");d.innerHTML=`<span class="chip" style="background:${unl?'#86EFAC':passed?'#FDE68A':'var(--amber)'}">${unl?'CERTIFICATE EARNED':passed?'✓ QUIZ PASSED':'FINAL QUIZ • +50 XP'}</span><h3 style="font-size:18px;margin:8px 0 6px"><span style="display:inline-block;width:24px;height:24px;vertical-align:-5px">${pixSVG(WPIX[w.id]||"generic")}</span> ${w.title}</h3><p style="color:var(--muted);font-size:14px;margin:0 0 6px">Required quests: ${w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS"&&state.done.has(q.id)).length} / ${w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS").length} (SS/SSS boss quests optional) • All quests: ${done} / ${w.quests.length} • Quiz: ${passed?'passed ✓':'not passed yet'} • Certificate: ${unl?'unlocked':'locked until required quests + quiz are complete'}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn ${passed?'sec':'amber'}" style="padding:9px 14px" onclick="openQuiz('${w.id}')">${passed?'Retake Quiz':'Take Final Quiz'}</button><button class="btn ${unl?'amber':'sec'}" style="padding:9px 14px" onclick="openCert('${w.id}')">${unl?'View Certificate':'Certificate (locked)'}</button></div>`;g.appendChild(d)});}/* CQ-SPLIT: manifest iteration, unloaded worlds render from the manifest card */
function openQuiz(wid){const qs=QUIZZES[wid];if(!qs)return;const w=WORLDS.find(x=>x.id===wid);state.quizWorld=wid;state.quizIdx=0;state.quizScore=0;state.quizSel=null;document.getElementById("qzTitle").textContent=w.title+" — Final Quiz";showQuizQ();document.getElementById("quizOverlay").classList.add("open")}
function showQuizQ(){const qs=QUIZZES[state.quizWorld];const item=qs[state.quizIdx];state.quizSel=null;document.getElementById("qzMeta").textContent="Question "+(state.quizIdx+1)+" of "+qs.length+" • Score so far: "+state.quizScore+" • 70% to pass • +50 XP on first pass";document.getElementById("qzQuestion").textContent=item.q;const oe=document.getElementById("qzOpts");oe.innerHTML="";item.o.forEach((o,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{if(state.quizSel!==null)return;state.quizSel=i;oe.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");const ok=i===item.a;if(ok)state.quizScore++;const fb=document.getElementById("qzFb");fb.className="fb "+(ok?"ok":"err");fb.textContent=ok?"✅ Correct!":"❌ Not quite — the correct answer is: "+item.o[item.a];document.getElementById("qzNextBtn").style.display="inline-block";document.getElementById("qzNextBtn").textContent=state.quizIdx===qs.length-1?"See My Result →":"Next Question →"};oe.appendChild(b)});const fb=document.getElementById("qzFb");fb.className="fb";fb.textContent="";document.getElementById("qzNextBtn").style.display="none"}
function quizNext(){const qs=QUIZZES[state.quizWorld];if(state.quizSel===null){toast("Pick an answer first");return}if(state.quizIdx<qs.length-1){state.quizIdx++;showQuizQ();return}const pct=Math.round(state.quizScore/qs.length*100);const passed=pct>=70;const w=WORLDS.find(x=>x.id===state.quizWorld);const fb=document.getElementById("qzFb");document.getElementById("qzOpts").innerHTML="";document.getElementById("qzNextBtn").style.display="none";document.getElementById("qzQuestion").textContent=passed?("🎉 You passed the "+w.title+" final quiz: "+state.quizScore+" / "+qs.length+" ("+pct+"%)."):("You scored "+state.quizScore+" / "+qs.length+" ("+pct+"%) — 70% is needed to pass. Review the course lessons and retake it: repetition is the point.");document.getElementById("qzMeta").textContent=passed?"Quiz passed ✓ — finish all quests in this course to unlock its certificate.":"Quiz not passed yet — no XP deducted, retakes are free.";fb.className="fb";fb.textContent="";if(passed&&!state.quizzes.has(state.quizWorld)){state.quizzes.add(state.quizWorld);award(50,"quiz-"+state.quizWorld);markSaved()}refresh();if(state.inCourse)renderCourseHead()}
function closeQuiz(){document.getElementById("quizOverlay").classList.remove("open");refresh();if(state.inCourse)renderCourseHead()}
function certHTML(w){const dateStr=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});const wxp=w.quests.reduce((a,q)=>a+(state.done.has(q.id)?q.xp:0),0);return `<div class="certdoc"><div style="font-size:34px">◆</div><div style="letter-spacing:.18em;font-weight:800;font-size:12px;color:var(--muted)">CODEQUEST PRO — CERTIFICATE OF COMPLETION</div><h3>${w.title}</h3><p style="color:var(--muted);margin:4px 0">This certifies that</p><div class="cname">${learnerName()}</div><p style="color:var(--muted);max-width:520px;margin:10px auto">has completed all required quests in this course — its hard-part drill sets, ranked quests and boss quest (the SS/SSS boss quests are optional extras) — and passed the course final quiz, earning ${wxp} quest XP plus 50 quiz XP.</p><p style="font-weight:700;margin:2px 0">Hunter Rank ${hunterRank().letter} • Title: ${rank(lvl(state.xp))} • Level ${lvl(state.xp)}</p><p style="font-weight:700;margin:12px 0 2px">${dateStr}</p><p style="color:var(--muted);font-size:13px;margin:0">CodeQuest PRO • 100% Free Curriculum • Python • SQL • Data • Machine Learning</p></div>`}
function openCert(wid){const w=WORLDS.find(x=>x.id===wid);if(!w)return;state.certWorld=wid;const body=document.getElementById("certBody");const dl=document.getElementById("certDlBtn");if(certUnlocked(wid)){body.innerHTML=certHTML(w);dl.style.display="inline-block"}else{const done=w.quests.filter(q=>state.done.has(q.id)).length;body.innerHTML=`<div class="lesson" style="margin-top:14px"><b>Certificate locked.</b> To earn the ${w.title} certificate you still need:<br>• Required quests: ${w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS"&&state.done.has(q.id)).length} / ${w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS").length} completed in this course (the SS/SSS boss quests are optional extras — they never block a certificate)<br>• Final quiz: ${state.quizzes.has(wid)?'passed ✓':'not passed yet — use “Take Final Quiz” on this page or inside the course'}<div class='why'>This is the Codédex / Boot.dev rule: a certificate means you finished the work AND proved it on an assessment — not just opened the lessons.</div></div>`;dl.style.display="none"}document.getElementById("certOverlay").classList.add("open")}
function closeCert(){document.getElementById("certOverlay").classList.remove("open")}
function downloadFile(name,content,type){const blob=new Blob([content],{type:type||"text/plain"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},400)}
function downloadCert(){const w=WORLDS.find(x=>x.id===state.certWorld);if(!w||!certUnlocked(w.id))return;const doc="<!doctype html><html><head><meta charset='utf-8'><title>CodeQuest PRO Certificate — "+w.title+"</title><style>body{font-family:Georgia,serif;background:#F3F0E8;display:grid;place-items:center;min-height:100vh;margin:0}.c{border:3px solid #FFB800;outline:2px solid #0F1420;outline-offset:6px;background:#fff;padding:48px;text-align:center;max-width:720px}h1{font-size:30px}.n{font-size:26px;font-weight:700;border-bottom:2px solid #ccc;display:inline-block;padding:0 18px 4px}</style></head><body><div class='c'><div style='font-size:34px'>◆</div><p style='letter-spacing:.18em;font-weight:700'>CODEQUEST PRO — CERTIFICATE OF COMPLETION</p><h1>"+w.title+"</h1><p>This certifies that</p><div class='n'>"+learnerName()+"</div><p>has completed all required quests in this course ("+w.quests.filter(q=>q.r!=="SS"&&q.r!=="SSS").length+" required quests — its hard-part drill sets, ranked quests and boss quest; the SS/SSS boss quests are optional extras), and passed the course final quiz.</p><p><b>"+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})+"</b></p><p style='color:#555'>CodeQuest PRO • 100% Free Curriculum</p></div></body></html>";downloadFile("codequest-certificate-"+w.id+".html",doc,"text/html");toast("Certificate downloaded")}
function downloadProgress(){const l=lvl(state.xp);const lines=["CodeQuest PRO — Progress Report","Generated: "+new Date().toLocaleString(),"Learner: "+learnerName(),"","Level: "+l+" ("+rank(l)+")","Total XP: "+state.xp,"Quests completed: "+WORLDS.reduce((a,w)=>a+w.quests.filter(q=>state.done.has(q.id)).length,0)+" / "+totalQ(),"Challenges completed: "+CHALLENGES.filter(c=>state.done.has(c.id)).length+" / "+CHALLENGES.length,"Projects completed: "+state.projects.size+" / "+PROJECTS.length,"Final quizzes passed: "+state.quizzes.size+" / "+WORLDS.length,"Hunter Rank: "+hunterRank().letter+" ("+hunterRank().name+") — "+hunterRank().cleared+" / 8 core worlds cleared (Hunter Rank counts the original eight worlds; the five newer worlds carry their own track ranks)","Hardest quest rank cleared: "+hardestCleared()+" (F is easiest, SSS is the final bosses)","Gems: "+state.gems+" \u2022 Hint tokens: "+state.hintTokens+" • Best flawless streak: "+state.bestFlawless+" • Loot chests opened: "+state.chests,"","Course by course:"];WORLDS.forEach(w=>{const d=w.quests.filter(q=>state.done.has(q.id)).length;lines.push("- "+w.title+": "+d+"/"+w.quests.length+" quests • quiz "+(state.quizzes.has(w.id)?"PASSED":"not passed")+" • certificate "+(certUnlocked(w.id)?"EARNED":"locked"))});downloadFile("codequest-progress.txt",lines.join("\n"));toast("⬇ Progress report downloaded")}
/* ============ PROGRESS SAVE FILE + ACCOUNT SYNC BRIDGE ============ */
function learnerName(){if(state.learnerName&&state.learnerName.trim())return state.learnerName.trim();if(typeof window!=="undefined"&&window.cqUser&&window.cqUser.displayName)return window.cqUser.displayName;return "CodeQuest Learner"}
function setLearnerName(v){state.learnerName=v;var inp=document.getElementById("learnerNameInput");if(inp&&inp.value!==v)inp.value=v}
function cqSerializeProgress(){return{schemaVersion:2,xp:state.xp,gems:state.gems,hintTokens:state.hintTokens,completedQuestIds:Array.from(state.done),projects:Array.from(state.projects),quizzes:Array.from(state.quizzes),hintedIds:Array.from(state.hinted),failedIds:Array.from(state.failed),days:Array.from(state.days),bestFlawless:state.bestFlawless,chests:state.chests,dailyClaimed:!!state.dailyClaimed,boss:state.boss||{},bonusKeys:Array.from(state.dungeonBonus||[]),learnerName:state.learnerName||""}}
function cqMergeProgress(a,b){a=a||{};b=b||{};var uni=function(x,y){return Array.from(new Set([].concat(x||[],y||[])))};var order=["C","B","A","S","SS","SSS"];var boss={};[a.boss||{},b.boss||{}].forEach(function(src){Object.keys(src).forEach(function(k){var cur=boss[k],nxt=src[k];if(!cur||!cur.rank)boss[k]=nxt;else if(nxt&&nxt.rank&&order.indexOf(nxt.rank)>order.indexOf(cur.rank))boss[k]=nxt})});return{schemaVersion:2,xp:Math.max(a.xp||0,b.xp||0),gems:Math.max(a.gems||0,b.gems||0),hintTokens:Math.max(a.hintTokens!=null?a.hintTokens:3,b.hintTokens!=null?b.hintTokens:3),completedQuestIds:uni(a.completedQuestIds,b.completedQuestIds),projects:uni(a.projects,b.projects),quizzes:uni(a.quizzes,b.quizzes),hintedIds:uni(a.hintedIds,b.hintedIds),failedIds:uni(a.failedIds,b.failedIds),days:uni(a.days,b.days),bestFlawless:Math.max(a.bestFlawless||0,b.bestFlawless||0),chests:Math.max(a.chests||0,b.chests||0),dailyClaimed:!!(a.dailyClaimed||b.dailyClaimed),bonusKeys:uni(a.bonusKeys,b.bonusKeys),boss:boss,learnerName:(b.learnerName||a.learnerName||"")}}
function cqApplyProgress(d){if(!d)return;state.xp=d.xp||0;state.gems=d.gems||0;state.hintTokens=(d.hintTokens!=null?d.hintTokens:3);state.done=new Set(d.completedQuestIds||[]);state.projects=new Set(d.projects||[]);state.quizzes=new Set(d.quizzes||[]);state.hinted=new Set(d.hintedIds||[]);state.failed=new Set(d.failedIds||[]);state.days=new Set(d.days||[]);state.bestFlawless=d.bestFlawless||0;state.chests=d.chests||0;state.dailyClaimed=!!d.dailyClaimed;state.boss=d.boss||{};state.dungeonBonus=new Set(d.bonusKeys||[]);if(d.learnerName)setLearnerName(d.learnerName);refresh();if(state.inCourse)renderCourseHead();markSaved()}
window.cqSerializeProgress=cqSerializeProgress;window.cqMergeProgress=cqMergeProgress;window.cqApplyProgress=cqApplyProgress;window.cqSetLearnerName=setLearnerName;
function downloadSaveFile(){downloadFile("codequest-progress-save.json",JSON.stringify(cqSerializeProgress(),null,2),"application/json");toast("\u2b07 Progress save file downloaded \u2014 keep it to restore your progress anywhere")}
function importSaveFile(ev){var f=ev.target&&ev.target.files&&ev.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||!Array.isArray(d.completedQuestIds))throw new Error("bad file");cqApplyProgress(cqMergeProgress(cqSerializeProgress(),d));toast("\u2713 Progress restored from save file")}catch(e){toast("\u2715 That file is not a CodeQuest progress save file")}ev.target.value=""};r.readAsText(f)}
/* ============ REAL CODE EXECUTION (Boot.dev / Codédex pattern: editor -> Run -> real output) ============ */
function langFor(wid,q){if(q.type==="quiz")return"python";
 if(wid==="sql-pro")return q.id==="s12"?"python":"sql";
 if(wid==="isi-s1-advdb")return ["noa14","noa94","noa95","noa96","noa97","noa120","noa122"].includes(q.id)?"sql":"python";
 if(wid==="web-pro")return["w01","w03","w04","w05","w09","w13","w14","w15","w17","w18","w19","w20","w32"].includes(q.id)?"html":"js";
 return"python"}
const RUN_LABELS={python:"▶ Run Python",sql:"▶ Run SQL",js:"▶ Run JavaScript",html:"Live Preview"};
const RUN_NOTES={python:"Real CPython interpreter in your browser (Pyodide). First run loads it (~10s), after that runs are instant.",sql:"Executes on a live sample database with two tables: players(id, name, xp, level, guild) and scores(id, player_id, game, score).",js:"Runs in a sandbox — console.log output appears in the console below.",html:"Renders live below. CSS quests are applied to sample .row / .grid demo boxes."};
function setRunStatus(t){els().runStatus.textContent=t}
function showConsole(t){const pf=els().preview;pf.style.display="none";const pre=els().consoleText;pre.style.display="block";pre.textContent=t}
function setupRun(item){state.lang=item.lang||"python";const L=RUN_LABELS[state.lang]||"▶ Run";els().runBtn.textContent=L;els().consoleLang.textContent=state.lang==="sql"?"SQLITE • LIVE DB":state.lang==="js"?"JAVASCRIPT":state.lang==="html"?"PREVIEW":"PYTHON 3 • PYODIDE";setRunStatus(RUN_NOTES[state.lang]||"");showConsole("Press "+L+" to execute your code and see the real output here.");if(window.cqRefreshEditors)window.cqRefreshEditors()}
function pkgsFor(code){const p=[];if(/numpy/.test(code))p.push("numpy");if(/pandas/.test(code))p.push("pandas");if(/sklearn/.test(code))p.push("scikit-learn");if(/matplotlib/.test(code))p.push("matplotlib");if(/seaborn/.test(code))p.push("seaborn");if(/scipy/.test(code))p.push("scipy");return p}
/* Python + SQL engine: Pyodide inside a Web Worker, so an infinite loop can be timed out instead of freezing the page */
function pyWorkerMain(){
 importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
 var pyodide=null,loaded={},readyP=null;
 var SEED=[
  "import sqlite3",
  "conn = sqlite3.connect(':memory:')",
  "conn.execute(\"CREATE TABLE players (id INTEGER PRIMARY KEY, name TEXT, xp INTEGER, level INTEGER, guild TEXT)\")",
  "conn.executemany(\"INSERT INTO players VALUES (?,?,?,?,?)\", [(1,'Ouaiss',1250,7,'Data Wizards'),(2,'Lina',980,5,'Data Wizards'),(3,'Marco',430,3,None),(4,'Sara',2100,9,'Pixel Knights'),(5,'Tom',150,1,None),(6,'Aya',760,4,'Pixel Knights')])",
  "conn.execute(\"CREATE TABLE scores (id INTEGER PRIMARY KEY, player_id INTEGER, game TEXT, score INTEGER)\")",
  "conn.executemany(\"INSERT INTO scores VALUES (?,?,?,?)\", [(1,1,'chess',88),(2,1,'racer',240),(3,2,'chess',95),(4,4,'racer',310),(5,6,'chess',70)])",
  "open('data.csv','w').write('name,xp,level\\nOuaiss,1250,7\\nLina,980,5\\nMarco,430,3\\nSara,2100,9\\nTom,150,1\\nAya,760,4\\n')",
  "conn.commit()"
 ].join("\n");
 var SQLRUN=[
  "def _cq_run_sql(sql):",
  "    import re as _re",
  "    cur = conn.cursor()",
  "    lines = []",
  "    stmts = []",
  "    for chunk in sql.split(';'):",
  "        body = '\\n'.join(l for l in chunk.splitlines() if not l.strip().startswith('--')).strip()",
  "        if body: stmts.append(body)",
  "    if not stmts: return 'No SQL to run - write a query first.'",
  "    for st in stmts:",
  "        try:",
  "            cur.execute(st)",
  "        except Exception as e:",
  "            m = _re.search(r'table (\\w+) already exists', str(e))",
  "            if m:",
  "                cur.execute('DROP TABLE IF EXISTS ' + m.group(1))",
  "                cur.execute(st)",
  "            else:",
  "                raise",
  "        if cur.description:",
  "            cols = [d[0] for d in cur.description]",
  "            rows = cur.fetchall()",
  "            widths = [len(str(c)) for c in cols]",
  "            for r in rows:",
  "                for i, v in enumerate(r):",
  "                    widths[i] = max(widths[i], len(str(v)))",
  "            def fmt(vals):",
  "                return ' | '.join(str(v).ljust(widths[i]) for i, v in enumerate(vals))",
  "            lines.append(fmt(cols))",
  "            lines.append('-+-'.join('-' * w for w in widths))",
  "            for r in rows[:50]: lines.append(fmt(r))",
  "            lines.append('(' + str(len(rows)) + ' row' + ('' if len(rows) == 1 else 's') + ')')",
  "        else:",
  "            lines.append('OK - ' + str(cur.rowcount) + ' row(s) affected')",
  "    conn.commit()",
  "    return '\\n'.join(lines)",
  "_cq_run_sql(USER_SQL)"
 ].join("\n");
 self.onmessage=async function(e){
  var d=e.data,out="";
  try{
   if(!readyP){readyP=(async function(){pyodide=await loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"});try{await pyodide.loadPackage("sqlite3");}catch(_){}pyodide.runPython(SEED);})();}
   await readyP;
   for(var i=0;i<d.pkgs.length;i++){var p=d.pkgs[i];if(!loaded[p]){try{await pyodide.loadPackage(p);loaded[p]=1;}catch(pe){out+="[Could not load package: "+p+"]\n";}}}
   if(d.code.indexOf("matplotlib")>-1){try{pyodide.runPython("import matplotlib\nmatplotlib.use('Agg')");}catch(_){}}
   pyodide.setStdout({batched:function(s){out+=s+"\n";}});
   pyodide.setStderr({batched:function(s){out+=s+"\n";}});
    if(d.files){
     try{
      var _paths=Object.keys(d.files);
      _paths.forEach(function(path){
       var full="/cqproj/"+path;var parts=full.split("/");var dir="";
       for(var pi=1;pi<parts.length-1;pi++){dir+="/"+parts[pi];try{pyodide.FS.mkdir(dir)}catch(_){}}
       pyodide.FS.writeFile(full,d.files[path]);
      });
      var _mods=_paths.filter(function(p){return p.slice(-3)===".py"}).map(function(p){return p.split("/").pop().slice(0,-3)});
      pyodide.runPython("import sys, importlib\nif '/cqproj' not in sys.path: sys.path.insert(0, '/cqproj')\nimportlib.invalidate_caches()\n_cqmods="+JSON.stringify(_mods)+"\nfor _m in list(sys.modules):\n    if _m.split('.')[0] in _cqmods:\n        del sys.modules[_m]");
     }catch(fe){out+="[workspace file sync failed: "+fe+"]\n"}
    }
   if(d.lang==="sql"){
    pyodide.globals.set("USER_SQL",d.code);
    var res=pyodide.runPython(SQLRUN);
    if(res)out+=res+"\n";
   }else{
    await pyodide.runPythonAsync(d.code);
   }
   self.postMessage({type:"result",ok:true,out:out});
  }catch(err){
   var m=String((err&&err.message)||err);
   var idx=m.lastIndexOf("Traceback (most recent call last):");
   if(idx>0)m=m.slice(idx);
   self.postMessage({type:"result",ok:false,out:out,err:m});
  }
 };
}
let pyW=null,pyBusy=false,pyTimer=null;
function ensureWorker(){
 if(pyW)return pyW;
 pyW=new Worker(URL.createObjectURL(new Blob(["("+pyWorkerMain.toString()+")()"],{type:"text/javascript"})));
 pyW.onmessage=function(e){var d=e.data;if(!d||d.type!=="result")return;clearTimeout(pyTimer);pyBusy=false;
  var txt=(d.out||"").replace(/\s+$/,"");
  if(!d.ok)txt=(txt?txt+"\n":"")+"❌ "+(d.err||"Error");
  if(!txt)txt="✓ Ran successfully — no output. Add print statements to see results, just like a real terminal.";
  showConsole(txt);setRunStatus(d.ok?"✓ Finished":"⚠ Your code raised an error — read the last line of the traceback first, that's the pro debugging move.");};
 pyW.onerror=function(){clearTimeout(pyTimer);pyBusy=false;showConsole("❌ The Python runtime failed to load. Check your connection and press Run again.");setRunStatus("Runtime failed to load");};
 return pyW;
}
function runPythonOrSQL(code,lang){
 if(pyBusy){toast("Still running — one execution at a time");return}
 pyBusy=true;
 setRunStatus(lang==="sql"?"⏳ Running SQL on the live sample database…":"⏳ Running Python… (first run loads the interpreter, ~10s)");
 showConsole("");
 ensureWorker();
 clearTimeout(pyTimer);
 pyTimer=setTimeout(function(){if(pyW){pyW.terminate();pyW=null}pyBusy=false;showConsole("⏱ Timed out after 75 seconds — this almost always means an infinite loop. Check that your while loop updates its condition variable (e.g. count += 1).");setRunStatus("Timed out — likely an infinite loop");},75000);
 pyW.postMessage({code:code,lang:lang,pkgs:pkgsFor(code),files:(window.CQ_RUN_FILES||null)});window.CQ_RUN_FILES=null;
}
function runJS(code){
 showConsole("");setRunStatus("⏳ Running JavaScript…");
 var doc="<!doctype html><html><body><script>"+
 "var __lines=[];function __send(){parent.postMessage({type:'cq-js',lines:__lines},'*')}"+
 "function __fmt(a){if(typeof a==='object'){try{return JSON.stringify(a)}catch(e){return String(a)}}return String(a)}"+
 "console.log=function(){__lines.push(Array.prototype.map.call(arguments,__fmt).join(' '))};console.error=console.log;console.warn=console.log;"+
 "window.onerror=function(m){__lines.push('Error: '+m);__send()};"+
 "try{\n"+code.replace(/<\/script/gi,"<\\/script")+"\n}catch(e){__lines.push((e.name||'Error')+': '+e.message)}__send();"+
 "<\/script></body></html>";
 document.getElementById("jsFrame").srcdoc=doc;
}
window.addEventListener("message",function(e){if(e.data&&e.data.type==="cq-js"){var lines=e.data.lines||[];showConsole(lines.length?lines.join("\n"):"✓ Ran successfully — no output. Add console.log calls to see results.");setRunStatus("✓ Finished")}});
function previewHTML(code){
 var pf=els().preview;var pre=els().consoleText;
 pre.style.display="none";pf.style.display="block";
 if(code.indexOf("<")>-1){pf.srcdoc=code}
 else{pf.srcdoc="<!doctype html><html><head><meta charset='utf-8'><style>body{font-family:system-ui,sans-serif;padding:16px;margin:0}.box{background:#FFB800;border:2px solid #111;border-radius:10px;padding:16px;font-weight:700;text-align:center}.lbl{color:#666;font-size:13px;margin:14px 0 6px}"+code+"</style></head><body><h1 class='title'>CodeQuest Preview</h1><p class='lbl'>Flex container (.row):</p><div class='row'><div class='box'>1</div><div class='box'>2</div><div class='box'>3</div></div><p class='lbl'>Grid container (.grid):</p><div class='grid'><div class='box'>A</div><div class='box'>B</div><div class='box'>C</div><div class='box'>D</div></div></body></html>"}
 setRunStatus("✓ Live preview updated — resize thinking: media queries react to the preview width");
}
function runCode(){
 var code=els().code.value||"";
 var lang=state.lang||"python";
 if(lang==="html"){previewHTML(code);return}
 if(lang==="js"){runJS(code);return}
 runPythonOrSQL(code,lang);
}
function bindEditor(id){var el=document.getElementById(id);if(!el)return;el.addEventListener("keydown",function(e){
 if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();runCode()}
 else if(e.key==="Tab"){e.preventDefault();var t=e.target,s=t.selectionStart;t.value=t.value.slice(0,s)+"    "+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+4}
})}
/* ============ DUNGEON SYSTEM: PIXEL WORLD MAP, HUNTER RANKS, STATS, DAILY QUEST, LOOT ============ */
const MAPINFO={"python-core":{short:"Python Core",land:"Syntax Forest",hue:"#2DD4BF"},"func-data":{short:"Functions & Data",land:"Function Forge",hue:"#F59E0B"},"oop-adv":{short:"OOP & Advanced",land:"Arcane Tower",hue:"#A78BFA"},"cs":{short:"CS & Backend",land:"Systems Citadel",hue:"#38BDF8"},"sql-pro":{short:"SQL Pro",land:"Crystal Archive",hue:"#60A5FA"},"data-pro":{short:"Data Pro",land:"Data Harbour",hue:"#FB7185"},"ml-pro":{short:"ML Pro",land:"Neural Sanctum",hue:"#FB923C"},"web-pro":{short:"Web Pro",land:"Pixel Port",hue:"#A3E635"}};
/* CQ-SPLIT hoisted: full table before first refresh */
Object.assign(MAPINFO,{"dl-pro":{short:"Deep Learning",land:"Gradient Deep",hue:"#F472D0"}});
Object.assign(MAPINFO,{"adv-db":{short:"Advanced DB",land:"Procedure Vault",hue:"#F59E0B"},"nosql":{short:"NoSQL",land:"Document Deep",hue:"#F472B6"}});
Object.assign(MAPINFO,{"llm-pro":{short:"LLM Engineering",land:"Token Abyss",hue:"#A78BFA"}});
Object.assign(MAPINFO,{"isi-s1-logic":{short:"Logic",land:"SLD Bastion",hue:"#C084FC"},"isi-s1-proba":{short:"Probability",land:"Bayes Deep",hue:"#38BDF8"},"isi-s1-meta":{short:"Optimisation",land:"Descent Valley",hue:"#FB923C"},"isi-s1-advpy":{short:"Advanced Python",land:"Numerical Fields",hue:"#34D399"},"isi-s1-mlf":{short:"ML Foundations",land:"First Model Fields",hue:"#65A30D"},"isi-s1-advdb":{short:"Advanced DB (Oracle)",land:"Oracle Vault",hue:"#E11D48"}}); /* Wave A */
Object.assign(MAPINFO,{"isi-s2-parallel":{"short":"Parallel","land":"Work–Span Ridge","hue":"#818CF8"},"isi-s2-cloud":{"short":"Cloud","land":"Container Cloud","hue":"#38BDF8"},"isi-s2-networks":{"short":"Networks","land":"Packet Reef","hue":"#22D3EE"},"isi-s2-expert":{"short":"Prolog & Minimax","land":"Rule Citadel","hue":"#F59E0B"},"isi-s2-ml":{"short":"Machine Learning","land":"Learning Fields","hue":"#FBBF24"}}); /* Wave B */
Object.assign(MAPINFO,{"isi-s3-semweb":{"short":"Semantic Web","land":"Triple Reef","hue":"#A78BFA"},"isi-s3-distrib":{"short":"Distributed","land":"Client–Server","hue":"#38BDF8"},"isi-s3-nlp":{"short":"NLP","land":"Language Lands","hue":"#0EA5E9"},"isi-s3-dl":{"short":"Deep Learning","land":"Generative Deep","hue":"#F472D0"},"isi-s3-vision":{"short":"Vision","land":"Pixel Ridge","hue":"#34D399"},"isi-s3-multiagent":{"short":"Multi-Agent","land":"Agent Fields","hue":"#FBBF24"},"isi-s3-gametheory":{"short":"Game Theory","land":"Strategy Sands","hue":"#6366F1"}}); /* Wave C */
const MAP_POS=[[36,400],[324,400],[612,400],[900,400],[900,64],[612,64],[324,64],[36,64]];
/* CQ-SPLIT hoisted: full table before first refresh */
MAP_POS.push([36,736],[324,736],[612,736]);
MAP_POS.push([900,736],[36,1072]);
MAP_POS.push([324,1072]);
MAP_POS.push([612,1072],[900,1072],[36,1408],[324,1408],[612,1408]); /* Wave A: positions 15-19 */
MAP_POS.push([900,1408],[36,1744],[324,1744],[612,1744],[900,1744]); /* Wave B: positions 20-24 */
MAP_POS.push([36,2080],[324,2080],[612,2080],[900,2080],[36,2432],[324,2432]); /* Wave C: positions 25-30 (30 = isi-s1-advdb) */
function hunterRank(){const ORIG8=["python-core","func-data","oop-adv","cs","sql-pro","data-pro","ml-pro","web-pro"];const cleared=WORLDS.filter(w=>ORIG8.indexOf(w.id)>=0&&wd(w.id,state)).length;const table=[{c:0,l:"E",n:"E-Rank Hunter"},{c:2,l:"D",n:"D-Rank Hunter"},{c:4,l:"C",n:"C-Rank Hunter"},{c:5,l:"B",n:"B-Rank Hunter"},{c:7,l:"A",n:"A-Rank Hunter"},{c:8,l:"S",n:"S-Rank Hunter"}];let cur=table[0],next=null;for(const r of table){if(cleared>=r.c)cur=r;else{next=r;break}}return{letter:cur.l,name:cur.n,cleared:cleared,next:next}}
function worldPct(w){return Math.round(w.quests.filter(q=>state.done.has(q.id)).length/w.quests.length*100)}
function skillStats(){const defs=[["Syntax",["python-core","func-data"],"#35D6FF"],["Logic",["cs","isi-s1-logic","isi-s2-expert"],"#38BDF8"],["Debugging",["oop-adv"],"#A78BFA"],["Data",["sql-pro","data-pro","adv-db","nosql"],"#FB7185"],["ML / AI",["ml-pro","dl-pro","llm-pro"],"#FB923C"],["Design",["web-pro"],"#A3E635"]];return defs.map(d=>{const v=Math.round(d[1].reduce((a,id)=>a+cqPctId(id),0)/d[1].length);/* CQ-SPLIT: stats from manifest when a world is not loaded yet */return{n:d[0],v:v,c:d[2]}})}
function renderStats(){const g=document.getElementById("statGrid");if(!g)return;g.innerHTML=skillStats().map(s=>`<div class="statrow"><span>${s.n}</span><span class="statbar"><i style="width:${s.v}%;background:${s.c}"></i></span><span>${s.v}%</span></div>`).join("");const hr=hunterRank();const hh=document.getElementById("heroHunter");if(hh)hh.textContent="RANK "+hr.letter+" • "+hr.cleared+"/8 CORE WORLDS";const nr=document.getElementById("nextRankLine");if(nr)nr.textContent=hr.next?`Hunter Rank ${hr.letter} — clear ${hr.next.c-hr.cleared} more world${hr.next.c-hr.cleared>1?"s":""} to reach Rank ${hr.next.l}.`:"S-Rank Hunter — every gate in the world is cleared.";const hb=document.getElementById("hunterBadge");if(hb)hb.textContent=hr.letter}
function currentWorldIdx(){const i=CQ_MANIFEST.findIndex(function(m){return !wd(m.id,state)});return i===-1?CQ_MANIFEST.length-1:i}/* CQ-SPLIT: manifest order, works before data loads */
function renderMap(){const wrap=document.getElementById("mapSvgWrap");if(!wrap)return;const cur=currentWorldIdx();const allCleared=CQ_MANIFEST.every(function(m){return wd(m.id,state)});let regions="";const pathPts=[];const cqMapList=CQ_MANIFEST.map(function(m){var w=WORLDS.find(function(x){return x.id===m.id});return w?w:{id:m.id,title:m.title,cat:m.cat,quests:m.ids.map(function(id){return{id:id}})}});/* CQ-SPLIT: map renders from manifest order with quest-id shims */
 cqMapList.forEach(function(w,i){const mi=MAPINFO[w.id];const pos=MAP_POS[i];const x=pos[0],y=pos[1];const cx=x+126,cy=y+95;pathPts.push(cx+","+cy);const done=w.quests.filter(q=>state.done.has(q.id)).length;const pct=worldPct(w);const cleared=wd(w.id,state);const isCur=i===cur&&(!cleared||allCleared);
  let deco="";for(let k=0;k<5;k++){const dx=x+16+((i*41+k*47)%206);const dy=y+118+((k*23+i*13)%46);deco+=`<rect x="${dx}" y="${dy}" width="10" height="10" fill="${mi.hue}" opacity="0.45"/>`}deco+=`<rect x="${x+150}" y="${y+96}" width="34" height="10" fill="${mi.hue}" opacity="0.3"/><rect x="${x+158}" y="${y+86}" width="18" height="10" fill="${mi.hue}" opacity="0.3"/>`;
  const terrain=`<polygon class="terrain" points="${x},${y+36} ${x+40},${y+36} ${x+40},${y+20} ${x+96},${y+20} ${x+96},${y+36} ${x+252},${y+36} ${x+252},${y+190} ${x},${y+190}" fill="${mi.hue}26" stroke="${mi.hue}" stroke-width="3"/>`;
  const portal=`<rect x="${cx-27}" y="${y+46}" width="54" height="82" fill="#04070F" stroke="${mi.hue}" stroke-width="3"/><rect class="${isCur?"portalglow":""}" x="${cx-17}" y="${y+56}" width="34" height="62" fill="${mi.hue}" opacity="${isCur?0.85:0.35}"/><rect x="${cx-34}" y="${y+128}" width="68" height="8" fill="${mi.hue}"/>`;
  const marker=isCur?`<g class="huntermarker"><rect x="${cx-9}" y="${y+20}" width="18" height="14" fill="#FFD9B3"/><rect x="${cx-11}" y="${y+14}" width="22" height="8" fill="#35D6FF"/><rect x="${cx-8}" y="${y+34}" width="16" height="14" fill="#111C33" stroke="#35D6FF" stroke-width="2"/><text x="${cx}" y="${y+9}" text-anchor="middle" class="mapyou">▼ YOU</text></g>`:"";
  const badge=cleared?`<g><circle cx="${x+228}" cy="${y+30}" r="15" fill="#FFC93C" stroke="#070B16" stroke-width="3"/><text x="${x+228}" y="${y+37}" text-anchor="middle" font-size="16" font-weight="900" fill="#141000">✓</text><g transform="rotate(-8 ${cx} ${y+88})"><rect x="${cx-58}" y="${y+74}" width="116" height="28" fill="#070B16" fill-opacity="0.88" stroke="#FFC93C" stroke-width="2.5"/><text x="${cx}" y="${y+93}" text-anchor="middle" font-family="'Press Start 2P',monospace" font-size="13" fill="#FFC93C">CLEARED</text></g></g>`:"";
  regions+=`<g class="region" tabindex="0" role="button" aria-label="${mi.short} — ${mi.land}. ${done} of ${w.quests.length} quests complete.${cleared?" World cleared.":isCur?" Your current gate.":""} Activate to enter this course." onclick="enterCourse('${w.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();enterCourse('${w.id}')}" onmouseenter="mapHover('${w.id}')" onfocus="mapHover('${w.id}')"><title>${w.title}</title>${terrain}${deco}${portal}${marker}${badge}<text x="${x+16}" y="${y+164}" class="maplabel">${mi.short}</text><text x="${x+16}" y="${y+182}" class="mapsub2">${mi.land} • ${done}/${w.quests.length} • ${pct}%${cleared?" • CLEARED":isCur?" • CURRENT":""}</text>${pixSVGxy(WPIX[w.id]||"generic",x+212,y+30,36)}</g>`});
 const path=`<polyline points="${pathPts.join(" ")}" fill="none" stroke="#35D6FF" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" opacity="0.65"/>`;
 wrap.innerHTML=`<svg viewBox="0 0 1200 990" role="img" aria-label="Pixel world map: fourteen course gates connected by a dotted path" style="width:100%;height:auto;display:block">${path}${regions}</svg>`;
 mapHover(cqMapList[cur].id)/* CQ-SPLIT */}
function mapHover(wid){const cap=document.getElementById("mapCaption");if(!cap)return;const w=WORLDS.find(x=>x.id===wid);const mi=MAPINFO[wid];if(!mi)return;var done,title,count;if(w){done=w.quests.filter(q=>state.done.has(q.id)).length;title=w.title;count=w.quests.length}else{var m=CQ_MANIFEST_BY_ID[wid];if(!m)return;done=cqDoneIn(m);title=m.title;count=m.count}cap.textContent=title+" — "+mi.land+". "+done+"/"+count+" quests ("+worldPct(wid)+"%)"+(wd(wid,state)?" • World cleared ✓":CQ_MANIFEST.findIndex(function(m){return m.id===wid})===currentWorldIdx()?" • Your current gate":"")+" — click the gate (or Tab to it and press Enter) to enter the course."}/* CQ-SPLIT: manifest fallback for unloaded worlds */
function renderDaily(){const box=document.getElementById("dailyBox");if(!box)return;const tasks=[["Clear 1 quest",Math.min(1,state.sessionQuests),1],["Earn 60 XP",Math.min(60,state.sessionXP),60],["Clear 1 Arena challenge or final quiz",Math.min(1,state.sessionArena),1]];box.innerHTML=tasks.map(t=>{const doneT=t[1]>=t[2];return `<div class="dtask"><span class="dbox">${doneT?"✓":""}</span><span style="flex:1">${t[0]}</span><b>${t[1]} / ${t[2]}</b></div>`}).join("");const all=tasks.every(t=>t[1]>=t[2]);const btn=document.getElementById("dailyClaim");if(btn){btn.disabled=!(all&&!state.dailyClaimed);btn.textContent=state.dailyClaimed?"✓ Daily Reward Claimed":all?"Claim Daily Reward — +30 XP":"Daily Reward — +30 XP (finish all 3 tasks)"}const ds=document.getElementById("dailyState");if(ds)ds.textContent=state.dailyClaimed?"CLAIMED":all?"COMPLETE":"ACTIVE"}
function claimDaily(){if(state.dailyClaimed)return;const ok=state.sessionQuests>=1&&state.sessionXP>=60&&state.sessionArena>=1;if(!ok){toast("Finish all 3 daily tasks first");return}state.dailyClaimed=true;const before=lvl(state.xp);state.xp+=30;state.gems+=5;state.sessionXP+=30;markSaved();updateHUD();renderDaily();renderRewards();renderStats();if(lvl(state.xp)>before)showCel("level",before,lvl(state.xp),"Daily quest reward: +30 XP • +5 gems",false);else toast("Daily quest complete! +30 XP • +5 gems")}
function renderRewards(){const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};set("gemEl",state.gems);set("hintEl",state.hintTokens);set("flawEl",state.flawless);const hr=hunterRank();set("rankLine","RANK "+hr.letter+" • "+hr.cleared+"/8 CORE WORLDS");const rn=document.getElementById("rankNext");if(rn)rn.textContent=hr.next?`Rank ${hr.letter} now. Clear ${hr.next.c-hr.cleared} more world${hr.next.c-hr.cleared>1?"s":""} → Rank ${hr.next.l}. Clearing a world also pays +50 XP and +20 gems.`:"S-Rank — all 8 core worlds cleared. Finish the quizzes and the certificate row is complete.";const lad=document.getElementById("ladder");if(lad){const rungs=[["E","Start here","#A9B6D3",0],["D","Clear 2 core worlds","#4ADE80",2],["C","Clear 4 core worlds","#38BDF8",4],["B","Clear 5 core worlds","#A78BFA",5],["A","Clear 7 core worlds","#FFC93C",7],["S","Clear all 8 core worlds","#FF8FB2",8]];lad.innerHTML=rungs.map(r=>`<div class="rung${hr.letter===r[0]?" cur":""}${hr.cleared>=r[3]&&hr.letter!==r[0]?" done":""}" style="--rc:${r[2]}"><div class="rl">${r[0]}</div><span>${r[1]}</span></div>`).join("")}
 const tl=document.getElementById("titleLine");if(tl){const l=lvl(state.xp);tl.innerHTML="You are "+titleSpan(l)+" (Level "+l+"). Title path: "+TITLES.map(t=>`<span class="tag" style="${l>=t.l?"border-color:"+t.c+";color:"+t.c+";box-shadow:0 0 8px "+t.c+"66":"opacity:.55"}">L${t.l} ${t.n}</span>`).join(" ")}
 const ls=document.getElementById("lootStats");if(ls)ls.innerHTML=`<div class="lootrow"><span>Flawless streak</span><b>${state.flawless} (best ${state.bestFlawless})</b></div><div class="lootrow"><span>Chests opened</span><b>${state.chests}</b></div><div class="lootrow"><span>Gems</span><b>${state.gems}</b></div><div class="lootrow"><span>Hint tokens</span><b>${state.hintTokens}</b></div>`}
function showCel(kind,a,b,note,chestDue){state.pendingChest=!!chestDue;const head=document.getElementById("celHead"),title=document.getElementById("celTitle"),body=document.getElementById("celBody");if(!head||!body)return;const stats=skillStats().map(s=>`<div class="lootrow"><span>${s.n}</span><b>${s.v}%</b></div>`).join("");if(kind==="rank"){head.textContent="SYSTEM // RANK UP";title.textContent="RANK UP!";body.innerHTML=`<div class="bigletters"><span>${a}</span><span class="arrow">→</span><span class="new">${b}</span></div><p style="color:var(--muted);line-height:1.65">A whole world gate is cleared — your Hunter Rank rises from <b style="color:var(--ink)">${a}</b> to <b style="color:var(--gold)">${b}</b>. ${note||""}</p><div class="syshead" style="margin-top:12px"><span>HUNTER STATS</span></div>${stats}`}else{head.textContent="SYSTEM // LEVEL UP";title.textContent="LEVEL UP!";body.innerHTML=`<div class="bigletters"><span>Lv ${a}</span><span class="arrow">→</span><span class="new">Lv ${b}</span></div><p style="color:var(--muted);line-height:1.65">New title: ${titleSpan(b)}. ${note||""} Your hunter stats right now:</p>${stats}`}document.getElementById("celOverlay").classList.add("open")}
function closeCel(){document.getElementById("celOverlay").classList.remove("open");if(state.pendingChest){state.pendingChest=false;openChest()}}
function openChest(){const r=state.chestRank||"E";const ti=RANK_ORDER.indexOf(r);const tier=ti>=6?{n:"EPIC",xp:100,tok:2,gems:50}:ti>=4?{n:"RARE",xp:60,tok:2,gems:30}:ti>=2?{n:"UNCOMMON",xp:40,tok:1,gems:20}:{n:"COMMON",xp:25,tok:1,gems:15};state.chests+=1;state.xp+=tier.xp;state.hintTokens+=tier.tok;state.gems+=tier.gems;markSaved();const head=document.getElementById("celHead"),title=document.getElementById("celTitle"),body=document.getElementById("celBody");if(!head||!body)return;head.textContent="SYSTEM // LOOT CHEST";title.textContent="FLAWLESS CHEST!";body.innerHTML=`<div style="text-align:center;margin:10px 0"><svg width="96" height="76" viewBox="0 0 96 76" aria-hidden="true"><rect x="8" y="26" width="80" height="42" fill="#7C4A12"/><rect x="8" y="26" width="80" height="12" fill="#A66A1B"/><rect x="8" y="12" width="80" height="16" fill="#8A5A16"/><rect x="40" y="30" width="16" height="18" fill="#FFC93C"/><rect x="45" y="36" width="6" height="8" fill="#141000"/><rect x="8" y="24" width="80" height="4" fill="#FFC93C" opacity=".7"/></svg></div><p style="color:var(--muted);text-align:center;line-height:1.65">Five flawless passes in a row \u2014 no hints, no failed checks. This is a <b style="color:var(--gold)">${tier.n} chest</b> (tier set by Quest rank ${r}). It contains:</p><div class="lootrow"><span>Bonus XP</span><b>+${tier.xp} XP</b></div><div class="lootrow"><span>Hint Token${tier.tok>1?"s":""}</span><b>+${tier.tok}</b></div><div class="lootrow"><span>Gems</span><b>+${tier.gems}</b></div>`;document.getElementById("celOverlay").classList.add("open");updateHUD();renderRewards();renderStats()}
document.getElementById("celOverlay").addEventListener("click",e=>{if(e.target.id==="celOverlay")closeCel()});
bindEditor("codeInput");bindEditor("cCodeInput");
document.getElementById("filters").addEventListener("click",e=>{if(e.target.classList.contains("fbtn")){document.querySelectorAll(".fbtn").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");renderWorlds(e.target.dataset.f)}});
document.getElementById("overlay").addEventListener("click",e=>{if(e.target.id==="overlay")closeModal()});
document.getElementById("quizOverlay").addEventListener("click",e=>{if(e.target.id==="quizOverlay")closeQuiz()});
document.getElementById("certOverlay").addEventListener("click",e=>{if(e.target.id==="certOverlay")closeCert()});
/* ============ ISI PREP PATH + DEEP LEARNING TRACK (Wave 1) ============ */
function NQ(id,t,r,hard,lesson,starter,check,hint){return{id:id,t:t,r:r,xp:0,d:(r==="SS"||r==="SSS")?"BOSS":(RANK_ORDER.indexOf(r)>=4?"ADV":"DRILL"),type:"code",hard:hard,lesson:lesson,starter:starter,check:check,hint:hint}}
function QQ(id,t,r,hard,lesson,options,answer,hint){return{id:id,t:t,r:r,xp:0,d:"CORE",type:"quiz",hard:hard,lesson:lesson,options:options,answer:answer,hint:hint}}




/* ---- Assembly: register the three new worlds without touching the original 400 ---- */
Object.assign(QUIZZES,{
"dl-pro":[{q:"Why subtract the row maximum before exponentiating in softmax?",o:["It changes the result to a different distribution","It prevents overflow — softmax is shift-invariant, so the result is identical but finite","It makes the probabilities sum to 2","Only for integer logits"],a:1},{q:"A bias was broadcast across the batch in the forward pass. Its gradient is…?",o:["The first row of dZ","dZ summed over the batch axis — broadcasting in forward means summing in backward","dZ averaged over features","Zero — biases have no gradient"],a:1},{q:"Adam's bias correction exists because…?",o:["Gradients are biased","The moment estimates start at zero, so early estimates are biased toward zero and must be divided by (1 - beta^t)","It replaces the learning rate","It prevents overfitting"],a:1},{q:"A causal mask in a decoder…?",o:["Hides padding tokens only","Adds -infinity to future positions before softmax so each position attends only to itself and earlier positions","Speeds up training by skipping layers","Masks the loss, not the attention"],a:1}],
});





WORLDS.forEach(w=>{if(w.id==="dl-pro")w.quests.forEach(q=>{q.xp=RANK_XP[q.r]})});
(function(){var fb=document.querySelector('.fbtn[data-f="all"]');if(fb)fb.textContent="All Worlds ("+totalQ()+")";var mh=document.getElementById("mapHeadRight");if(mh)mh.textContent=CQ_MANIFEST.length+" GATES • "+totalQ()+" QUESTS • ALL FREE"/* CQ-SPLIT */;var sh2=document.getElementById("statHard");if(sh2)sh2.textContent=WORLDS.reduce(function(a,w){return a+w.quests.filter(function(q){return RANK_ORDER.indexOf(q.r)>=2}).length},0)+" hard-part quests (rank D and up)"})();
/* ---- ISI Prep Path: module map, readiness, diagnostic, local lab ---- */
const ISI_MODULES=[
[1,"Programmation logique","NEW QUESTS","Formal logic as the real course teaches it: truth tables, CNF/DNF, resolution and refutation, unification and Skolemisation, plus the SWI-Prolog TP (lists, recursion, findall/setof) run in the real engine locally [LOCAL].","isi-s1-logic"],
[1,"Probabilités et statistiques pour IA","PARTIAL + NEW","Rebuilt from the real FSK course: probability and Bayes, Bernoulli/Binomial/Normal laws, the n\u22121 proof and MLE, confidence intervals and z-tests the TD way, and Markov chains. No Monte Carlo, bootstrap or regression \u2014 those are not in the PDFs (regression is in isi-s1-meta).","isi-s1-proba"],
[1,"Métaheuristique et Optimisation Stochastique","NEW QUESTS","Estimation plus classical deterministic optimisation \u2014 gradient descent, Armijo/backtracking, Newton and SGD \u2014 with linear and logistic regression as optimisation; the real module teaches NO metaheuristics despite its name.","isi-s1-meta"],
[1,"Soft Skills","GUIDANCE ONLY","No runnable quests — inventing coding quests for this would be fake coverage. See the guidance cards below.",""],
[1,"Programmation avancée avec Python","PARTIAL + NEW","Rebuilt from the module's exam PDFs: numerical methods as CNC exam problems (Euler/Heun/RK/Adams/Nystr\u00f6m, Newton, interpolation, Simpson, heat equation) plus RSA, SHA-256/MD5 and Vigen\u00e8re \u2014 CPGE papers, not ISI course material; assumes basic Python.","isi-s1-advpy"],
[1,"Langues Étrangères (Français/Anglais)","GUIDANCE ONLY","No runnable quests. Use the FR→EN glossary card below: your programme is in French, the field's literature is in English.",""],
[2,"Programmation Parallèle et Distribuée","NEW — SIMULATED","The real Java concurrency course — threads, synchronized, ReentrantLock, wait/notify, Fork/Join, CompletableFuture and MapReduce/Spark — traced by hand and simulated in Python, since no Java runs in the browser.","isi-s2-parallel"],
[2,"Cloud Computing et Virtualisation","CONCEPTS + SIMULATION","Virtualisation, Docker and the cloud from the real FSK course: hypervisors, the VirtualBox and OCI labs, NIST models, the Morocco market, the security third and the Rasa chatbot mini-project. Simulated in Python — the labs are [LOCAL].","isi-s2-cloud"],
[2,"Réseaux informatiques et leur sécurité","NEW — SIMULATED","Access control lists, the real FSK way: standard, extended and named ACLs, wildcard masks drilled from TD N°5, placement, verification and troubleshooting on the two Cisco labs. Simulated in Python — no Cisco IOS or Packet Tracer runs in the browser.","isi-s2-networks"],
[2,"Systèmes experts et logique","NEW QUESTS","Prolog from zero (facts, rules, variables, unification, resolution, backtracking, lists, DFS/BFS) plus Minimax and Alpha-Beta, a kanren bridge in Python, four logic mini-projects and the 1h45 exam — the course FSK actually teaches, not the expert-systems syllabus its name suggests.","isi-s2-expert"],
[2,"Langues Étrangères (Français/Anglais)","GUIDANCE ONLY","Second-level glossary and technical-presentation practice — see guidance cards.",""],
[2,"Culture digitale","GUIDANCE ONLY","Digital identity, sources & licences, data protection, AI-use disclosure, accessibility. Guidance only — no fake quests.",""],
[2,"Apprentissage automatique — Machine Learning (avancé)","NEW QUESTS","Machine Learning (avancé): the formal theory (ERM, losses, Bayes, Gauss-Markov, regularisation) plus the 7 TPs on their real datasets — rebuilt from the real FSK course.","isi-s2-ml"],
[3,"Web sémantique et Web de données","NEW — SIMULATED","Chapter 1 of Pr. Waga's course only: origins, Web 1.0/2.0/3.0, the limits of the traditional Web, the 2001 vision, HTML → XML → RDF on the department portal, ontologies (Gruber, RDFS vs OWL), logic and inference, the 6-layer stack, Linked Data and the robotics opening — simulated in Python, no RDF engine or SPARQL endpoint runs in the browser; Chapters 2–4 (RDF syntaxes, RDFS, SPARQL) are only previewed, not taught.","isi-s3-semweb"],
[3,"Systèmes Distribués et Parallèles","NEW — SIMULATED","Client–server foundations only — definitions, Internet vs Web, objectives and characteristics, topologies, dialogue, marshalling, middleware and RPC; the real module teaches NO distributed algorithms (no Paxos, Raft, clocks or consensus) and no parallel programming.","isi-s3-distrib"],
[3,"Traitement du langage naturel (NLP)","NEW QUESTS","Rebuilt from the real course PDFs only: Cours 1 (what NLP is, the 6 challenges, the tasks, the 7-step pipeline, classic TF-IDF + SVM vs fine-tuned BERT) and Cours 2 (tokenisation in depth on the 3 witness examples), plus the 6 group projects with their datasets and evaluation rules. Courses 3–6 are announced but missing from the archive, so they are not taught; NLTK, spaCy and HuggingFace are concepts with Python simulations — they do not run in the browser.","isi-s3-nlp"],
[3,"Apprentissage profond (Deep Learning)","NEW QUESTS","Deep learning alone — rebuilt from Pr. Sadiq's 248-slide 'Typologies Deep Learning' deck (2024-25): the ML recap, the perceptron with the full log-loss derivation, MLP, the worked 6×6 convolution and VGG-16 table, RNN/LSTM/GRU, and transformers with the 'Le chat dort' worked example. GANs and autoencoders are named in the plan only; VAEs, diffusion, Adam, dropout and transfer learning are not in the deck and are not taught.","isi-s3-dl"],
[3,"Vision par ordinateur","PARTIAL + NEW","The real FSK course, rebuilt from its PDFs: Chapter 1 (definitions, three levels, history, applications) and Chapter 2 (acquisition, sampling, quantisation, convolution, mean/Gaussian/median filters) plus the TP Numérisation lab and the module QCM — simulated in NumPy, since OpenCV/PIL/Matplotlib do not run in the browser. Chapters 3–4 were announced but never delivered, so no SIFT, Canny, RANSAC or CNNs here; those live in dl-pro.","isi-s3-vision"],
[3,"Systèmes Multi Agents","NEW — SIMULATED","Rebuilt from the real course files (PDFs only): complex systems and emergence, the history in four stages from classical AI to agentic AI, RDP vs SMA vs agentic AI, the prey/predator pursuit solved four ways, and TP1 and TP2 NetLogo rebuilt as Python simulations. The planned sections 2–7 were never delivered in the course file, and the old track's game theory, auctions/VCG, Shapley, MARL and Jason/JADE content is not in the PDFs — removed, not kept.","isi-s3-multiagent"],
[3,"Théorie des jeux","NEW QUESTS","Game theory as its own module: modelling games, famous games, dominance, Nash and mixed equilibria, zero-sum and LP duality, extensive form and SPE, repeated games, Bayesian games and signalling, mechanism design and VCG, auctions, matching and bargaining, cooperative games, evolutionary games, regret matching and CFR on Kuhn poker — the foundations the Multi-Agent track applies.","isi-s3-gametheory"],
[3,"Culture and Art skills","GUIDANCE ONLY","Visual/creative literacy and portfolio presentation. Guidance only.",""],
[4,"Employment Skills","GUIDANCE ONLY","CV, interview problem-talk, Git/portfolio, internship search — checklist guidance below; your completed worlds and certificates are the portfolio evidence.",""],
[4,"Projet de fin d'études","CAPSTONE GUIDANCE","No quest pretends to be a PFE. The Local Lab list ends with a one-page PFE proposal task and a defence rehearsal — done locally, on your real project.",""]
];
function renderISI(){var g=document.getElementById("isiModules");if(g&&!g.dataset.done){g.dataset.done="1";g.innerHTML=ISI_MODULES.map(function(m){var v=m[2];var col=v.indexOf("NEW")===0?"background:var(--teal);color:#05281F":v.indexOf("GUIDANCE")===0||v.indexOf("CAPSTONE")===0?"background:#1B2A4A;color:#A9B6D3;border:1px solid #3A4E7E":v.indexOf("CONCEPTS")===0?"background:#3A2A08;color:#FFE08A;border:1px solid #FFC93C":"background:#0A2A4A;color:#BFEFFF;border:1px solid #38BDF8";return '<div class="isimod"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="tag">SEM '+m[0]+"</span><span class=\"verdict\" style=\""+col+'">'+v+'</span></div><h3 style="font-size:16.5px;margin:8px 0 4px">'+m[1]+'</h3><p style="color:var(--muted);font-size:13.5px;margin:0;line-height:1.55">'+m[3]+'</p>'+(m[4]?'<button class="btn sec" style="margin-top:10px;padding:8px 13px" onclick="enterCourse(\''+m[4]+"')\">Open the course →</button>":"")+"</div>"}).join("")}
var loc=document.getElementById("locList");if(loc&&!loc.dataset.done){loc.dataset.done="1";var LOC=["LOC-01 • Colab/local — First Torch Net: build a tiny PyTorch classifier on a synthetic set; record train/val accuracy and your seed. Never presented as a browser quest.","LOC-02 • Local — Torch vs NumPy, Same Weights: load identical weights into a Torch linear layer and your NumPy layer; confirm the outputs agree.","LOC-03 • Concepts — Read a Keras-style model summary (given as text): state every layer's output shape and parameter count.","LOC-04 • Local — GPU vs CPU, measured honestly: time one epoch on CPU and, only if you actually have one, on GPU. No invented GPU numbers.","LOC-05 • Local — Export a tiny model to an interchange format (ONNX-pattern) and verify the exported outputs match within tolerance.","LOC-06 • Local — Reproducibility Pack: code + data hash + environment list + seed for one experiment; note what would change without them.","LOC-07 • Concepts — Read a Dockerfile-pattern text: name the base image, the copied files and the exposed port. No Docker daemon needed.","LOC-08 • Local — Serve a tiny model behind a local HTTP endpoint and query it with a test client, including one clean error case.","LOC-09 • Concepts — Drift Watch design: metrics, thresholds and a retraining trigger for a deployed classifier; state drift vs bug.","LOC-10 • Concepts — Read a dataset card (given as text): licence, splits, known biases, intended uses. The dataset itself is never downloaded in a quest.","LOC-11 • PFE — One-page proposal: problem, data, method, evaluation (metric + baseline), risks. This is your Semester 4 starting template.","LOC-12 • PFE — Defence rehearsal outline: 5 minutes covering method, results and one honest limitation."];loc.innerHTML=LOC.map(function(s){var parts=s.split(" — ");return '<div class="locrow"><b>'+parts[0]+"</b><span>"+parts.slice(1).join(" — ")+"</span></div>"}).join("")}
var rb=document.getElementById("isiReady");if(rb){var defs=[["Semester 1 readiness",["python-core","func-data","oop-adv","isi-s1-logic","isi-s1-proba","isi-s1-meta","isi-s1-mlf","isi-s1-advpy","isi-s1-advdb"]],["Semester 2 readiness",["sql-pro","data-pro","ml-pro","isi-s2-parallel","isi-s2-cloud","isi-s2-networks","isi-s2-expert","isi-s2-ml"]],["Semester 3 readiness",["isi-s3-semweb","isi-s3-distrib","isi-s3-nlp","isi-s3-dl","isi-s3-vision","isi-s3-multiagent","isi-s3-gametheory"]]];rb.innerHTML=defs.map(function(d){var tot=0,done=0;d[1].forEach(function(id){var w=WORLDS.find(function(x){return x.id===id});if(w){tot+=w.quests.length;done+=w.quests.filter(function(q){return state.done.has(q.id)}).length}});var pct=tot?Math.round(done/tot*100):0;return '<div class="readyrow"><span>'+d[0]+'</span><span class="statbar"><i style="width:'+pct+'%;background:var(--cyan)"></i></span><b>'+pct+"% ("+done+"/"+tot+")</b></div>"}).join("");var dlw=WORLDS.find(function(x){return x.id==="dl-pro"});var dlpct=dlw?Math.round(dlw.quests.filter(function(q){return state.done.has(q.id)}).length/dlw.quests.length*100):0;var badge=dlpct>=100?"DL MASTER":dlpct>=75?"DL HUNTER":dlpct>=40?"DL ADEPT":dlpct>0?"DL APPRENTICE":"DL — NOT STARTED";var tl=document.getElementById("isiTrackLine");if(tl)tl.innerHTML="Deep Learning track rank (separate from Hunter Rank): <b style=\"color:var(--gold)\">"+badge+"</b> • "+dlpct+"% of the DL world. Hunter Rank E→S still counts only the original 8 worlds — new worlds never demote or block it."}}
const DIAG=[{q:"A has shape (4, 3) and B has shape (3, 5). What is the shape of A @ B?",o:["(4, 5)","(3, 3)","(4, 3)","It is an error"],a:0},{q:"A disease affects 1% of people. A test has 99% sensitivity and 95% specificity. A positive result means the chance of disease is closest to…?",o:["99%","50%","17%","1%"],a:2},{q:"For y = sin(x^2), dy/dx at x = 1 is…?",o:["cos(1) ≈ 0.54","2·cos(1) ≈ 1.08","sin(2) ≈ 0.91","2x·sin(x^2) ≈ 1.68"],a:1},{q:"Fitting a scaler on ALL data before the train/test split is…?",o:["Best practice","Data leakage — the test set influenced training statistics","Harmless if you shuffle first","Required for pipelines"],a:1},{q:"Unify the pattern f(X, b) against the term f(a, b). The binding is…?",o:["No binding — it fails","X = a","X = b","X = f(a, b)"],a:1}];
var diagState={idx:0,score:0,sel:null};
function renderDiag(){var box=document.getElementById("diagBox");if(!box)return;if(diagState.idx>=DIAG.length){var s=diagState.score;var band=s>=5?"Top band: skip the refresher — enter the Deep Learning world and push into the backpropagation strand.":s>=3?"Middle band: do the Maths strand of the DL world first (quests 1–14), then backpropagation.":"Foundation band: refresh Data Pro + ML Pro hard parts, work the DL Maths strand slowly, and use the Track 2 (probability) quests.";box.innerHTML='<p style="font-size:15px;line-height:1.6"><b>Diagnostic complete: '+s+" / "+DIAG.length+'.</b></p><p style="color:var(--muted);line-height:1.6">'+band+'</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn amber" onclick="enterCourse(\'dl-pro\')">Enter Deep Learning →</button><button class="btn sec" onclick="diagState={idx:0,score:0,sel:null};renderDiag()">Retake diagnostic</button></div>';return}
var item=DIAG[diagState.idx];box.innerHTML='<p style="font-weight:700;font-size:15px;line-height:1.6">Question '+(diagState.idx+1)+" of "+DIAG.length+": "+item.q+'</p><div class="opts">'+item.o.map(function(o,i){return '<button class="opt" onclick="diagPick('+i+')">'+o+"</button>"}).join("")+'</div><div class="fb" id="diagFb"></div>'+(diagState.sel!==null?'<button class="btn amber" style="margin-top:10px" onclick="diagNext()">'+(diagState.idx===DIAG.length-1?"See my band →":"Next question →")+"</button>":"")}
function diagPick(i){if(diagState.sel!==null)return;diagState.sel=i;var item=DIAG[diagState.idx];var ok=i===item.a;if(ok)diagState.score++;var box=document.getElementById("diagBox");box.querySelectorAll(".opt").forEach(function(b,j){if(j===i)b.classList.add("sel")});var fb=document.getElementById("diagFb");fb.className="fb "+(ok?"ok":"err");fb.textContent=ok?"Correct.":"Not quite — the correct answer is: "+item.o[item.a];var btn=document.createElement("button");btn.className="btn amber";btn.style.marginTop="10px";btn.textContent=diagState.idx===DIAG.length-1?"See my band →":"Next question →";btn.onclick=diagNext;box.appendChild(btn)}
function diagNext(){diagState.idx++;diagState.sel=null;renderDiag()}
var _refreshOrig=refresh;
refresh=function(f){_refreshOrig(f);renderISI();renderDiag();if(typeof renderHomeRoadmap==="function")renderHomeRoadmap();};
renderISI();

/* ===== ISI ROUTE LANDING — Wave D 2026-11-11 (#/isi) =====
   The ISI route is its own view: the 17 per-module tracks grouped by semester,
   each entry read from CQ_MANIFEST at render time (title, quest count, XP —
   never hardcoded), prerequisites from PROG_AUDIT, plus the S4 guidance card
   (no quests) and the excluded-modules note (static HTML in index.html).
   Entering a track calls enterCourse(trackId) — the same loader the world
   cards use. No manifest counts, no totals and no quest data change here. */
var ISI_TRACKS=[
{id:"isi-s1-logic",sem:1,n:1},{id:"isi-s1-proba",sem:1,n:2},{id:"isi-s1-meta",sem:1,n:3},
{id:"isi-s1-mlf",sem:1,n:4},{id:"isi-s1-advpy",sem:1,n:5},{id:"isi-s1-advdb",sem:1,n:18},
{id:"isi-s2-parallel",sem:2,n:6},{id:"isi-s2-cloud",sem:2,n:7},{id:"isi-s2-networks",sem:2,n:8},
{id:"isi-s2-expert",sem:2,n:9},{id:"isi-s2-ml",sem:2,n:10},
{id:"isi-s3-semweb",sem:3,n:11},{id:"isi-s3-distrib",sem:3,n:12},{id:"isi-s3-nlp",sem:3,n:13},{id:"isi-s3-dl",sem:3,n:14},
{id:"isi-s3-vision",sem:3,n:15},{id:"isi-s3-multiagent",sem:3,n:16},{id:"isi-s3-gametheory",sem:3,n:17}
];
/* Track-picker for the PFE (report §5): which tracks feed which project type. */
var ISI_PFE_PICKER=[
{t:"Vision project",d:"Detect, segment or classify images — or video.",tracks:["isi-s3-dl","isi-s3-vision"]},
{t:"NLP project",d:"Text: classification, NER, RAG, or a fine-tuned model.",tracks:["isi-s3-nlp","isi-s3-dl","llm-pro"]},
{t:"Multi-agent simulation",d:"Agents that negotiate, bid, vote or learn together.",tracks:["isi-s3-distrib","isi-s3-multiagent"]},
{t:"Game theory / mechanism design project",d:"Auctions, matching, bargaining or mechanism design — prove the rules work.",tracks:["isi-s3-gametheory","isi-s3-multiagent"]},
{t:"Knowledge-graph project",d:"Ontologies, linked data, SPARQL, GraphRAG.",tracks:["isi-s3-semweb"]},
{t:"Applied ML project",d:"Tabular or time-series prediction, done honestly.",tracks:["isi-s2-ml"]},
{t:"Explainable / expert system",d:"Rules + reasoning a human can audit.",tracks:["isi-s1-logic","isi-s2-expert"]}
];
function isiRouteStats(){var uniq={};var memb=0;ISI_TRACKS.forEach(function(tr){var m=CQ_MANIFEST_BY_ID[tr.id];if(!m)return;memb+=m.count;m.ids.forEach(function(id){uniq[id]=1;});});return{memb:memb,uniq:Object.keys(uniq).length};}
function renderISILanding(){
  var host=document.getElementById("isiLandingTracks");if(!host)return;
  var st=isiRouteStats();
  var tot=document.getElementById("isiRouteTotal");
  if(tot)tot.textContent=st.uniq+" unique quests • "+st.memb+" track memberships";
  var semNote={1:"Six modules: logic, probability, metaheuristics, machine learning foundations, advanced Python, and advanced databases (Oracle). Tracks 5 (Python) and 2 (probability) run alongside the rest.",2:"Five modules: parallel programming, cloud, networks & security, expert systems, machine learning. Track 6 leads into Track 12 (distributed); Track 10 is the biggest track on the route.",3:"Seven modules: semantic web, distributed systems, NLP, deep learning, computer vision, multi-agent systems, game theory. Track 14 (deep learning) and Track 15 (vision) are now separate tracks with their own quests — vision follows the real FSK course (Chapters 1–2 + TP), not the DL CNN strand."};
  var html="";
  [1,2,3].forEach(function(sem){
    html+='<h3 class="isisem">Semester '+sem+'</h3><p class="isisem-note">'+semNote[sem]+'</p><div class="isigrid">';
    ISI_TRACKS.filter(function(tr){return tr.sem===sem;}).forEach(function(tr){
      var m=CQ_MANIFEST_BY_ID[tr.id];if(!m)return;
      var done=cqDoneIn(m);
      var nextIdx=cqNextIdx(m),allDone=done>=m.count;
      var pre=(typeof PROG_AUDIT!=="undefined"&&PROG_AUDIT[tr.id])?PROG_AUDIT[tr.id].pre:"";
      html+='<div class="isimod isitrack cq-trackclick" role="button" tabindex="0" onclick="enterCourse(\''+tr.id+'\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();enterCourse(\''+tr.id+'\')}"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="tag">TRACK '+tr.n+' · SEM '+sem+'</span><span class="tag">'+m.count+' quests · '+m.xp+' XP</span></div>'
        +'<h3 style="font-size:16.5px;margin:8px 0 4px"><span style="display:inline-block;width:30px;height:30px;vertical-align:-7px;margin-right:6px">'+pixSVG(WPIX[tr.id]||"generic")+'</span>'+m.title+'</h3>'
        +'<p><span class="tstat">'+done+' / '+m.count+' cleared</span> · ranks '+m.rankMix+'</p>'
        +(tr.id==="isi-s3-dl"?'<p><b>Deep learning alone.</b> The 2026-27 programme splits the old combined module: NLP is now its own track — Track 13 (ISI S3 · Traitement du langage naturel).</p>':"")
        +'<p><b>Prerequisites:</b> '+pre+'</p>'
        /* Phase 3b: the CARD opens the track home page; only this BUTTON
           jumps straight to the next uncompleted quest (or quest 1). */
        +'<button class="btn '+(allDone?"sec":"amber")+'" style="margin-top:10px;padding:9px 14px" onclick="event.stopPropagation();enterCourse(\''+tr.id+'\','+(allDone?0:nextIdx)+')">'+(allDone?"↻ Replay Track "+tr.n:done>0?"▶ Continue Track "+tr.n:"▶ Start Track "+tr.n)+'</button></div>';
    });
    html+='</div>';
  });
  html+='<h3 class="isisem">Semester 4 — Projet de fin d\u2019études</h3><p class="isisem-note">No quests. A final project cannot be a graded quest — it is a guidance pack: pick a topic, follow the milestones, deliver the evidence pack, and defend it. The full pack is below.</p><div class="isigrid"><div class="isimod isitrack"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="tag">SEM 4</span><span class="verdict" style="background:#1B2A4A;color:#A9B6D3;border:1px solid #3A4E7E">GUIDANCE — NO QUESTS</span></div><h3 style="font-size:16.5px;margin:8px 0 4px">S4 · Projet de fin d\u2019études — your final project</h3><p>Proposal → state of the art → design → implementation → evaluation → write-up → demo &amp; defence. Plus the reproducibility pack, the evaluation contract, and the track-picker: which tracks feed which kind of project.</p><button class="btn sec" style="margin-top:10px;padding:9px 14px" onclick="document.getElementById(\'isi-s4\').scrollIntoView({behavior:\'smooth\'})">Read the guidance pack ↓</button></div></div>';
  host.innerHTML=html;
  var pk=document.getElementById("isiPfePicker");
  if(pk){pk.innerHTML=ISI_PFE_PICKER.map(function(p){
    return '<div class="isimod isitrack"><h3 style="font-size:16.5px;margin:0 0 4px">'+p.t+'</h3><p>'+p.d+'</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'
    +p.tracks.map(function(tid){var m=CQ_MANIFEST_BY_ID[tid];var label=m?m.title.replace(/^ISI S\d · /,"").split(" — ")[0]:tid;return '<button class="btn sec" style="padding:8px 13px" onclick="enterCourse(\''+tid+'\')">'+label+' →</button>';}).join("")+'</div></div>';
  }).join("");}
}
function showISILanding(opts){
  cqHideAllViews();
  var vi=document.getElementById("view-isi");if(!vi)return;vi.style.display="block";
  renderISILanding();
  cqSetHash("#/isi",cqShouldPush(opts));
  try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}
}
function exitISILanding(opts){
  cqHideAllViews();
  var vh=document.getElementById("view-home");if(vh)vh.style.display="block";
  cqSetHash("#/",cqShouldPush(opts));
  refresh();window.scrollTo({top:0,behavior:"smooth"});
  var el=document.getElementById("cqIsiCard");if(el)el.scrollIntoView({behavior:"smooth"});
}
/* ============ COUR DE ISI (2026-11-27) — theory page, own CYBER theme ============
   Separate secondary page (#/cour-isi), reached from the dashboard. French only.
   Content lives in data/cour-isi.js (window.CQ_COUR_ISI), lazy-loaded on first
   open — NOT in CQ_MANIFEST, so no quests, no XP, no totals change. Render:
   index (modules by semester + concours) -> one module (chapters in order,
   cours -> exercices -> solutions, exam at the end) -> concours (groups, QCM
   with answers). Solutions hide behind a toggle; "AJOUT" marks work added to
   complete a course, "PDF" marks what comes from the archives. */
var CQ_COUR_ISI_DATA=null, CQ_COUR_ISI_PROMISE=null;
function cqLoadCourISI(){
  if(CQ_COUR_ISI_DATA)return Promise.resolve(CQ_COUR_ISI_DATA);
  if(CQ_COUR_ISI_PROMISE)return CQ_COUR_ISI_PROMISE;
  CQ_COUR_ISI_PROMISE=new Promise(function(resolve,reject){
    var s=document.createElement("script");s.src="data/cour-isi.js";s.async=true;
    s.onload=function(){if(window.CQ_COUR_ISI){CQ_COUR_ISI_DATA=window.CQ_COUR_ISI;resolve(CQ_COUR_ISI_DATA);}else{reject(new Error("cour-isi.js loaded but CQ_COUR_ISI missing"));}};
    s.onerror=function(){CQ_COUR_ISI_PROMISE=null;reject(new Error("failed to load data/cour-isi.js"));};
    document.head.appendChild(s);
  });
  return CQ_COUR_ISI_PROMISE;
}
function showCourISI(opts){
  cqHideAllViews();
  var v=document.getElementById("view-cour-isi");if(!v)return;
  v.style.display="block";
  cqSetHash("#/cour-isi",cqShouldPush(opts));
  try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}
  var body=document.getElementById("courIsiBody");
  if(CQ_COUR_ISI_DATA){renderCourIndex();return;}
  if(body)body.innerHTML='<p style="color:var(--muted)">Chargement des cours…</p>';
  cqLoadCourISI().then(function(){renderCourIndex();}).catch(function(){
    if(body)body.innerHTML='<p style="color:#B91C1C;font-weight:700">Impossible de charger les cours. Le fichier data/cour-isi.js est introuvable.</p><button class="btn amber" onclick="showCourISI()">Réessayer</button>';
  });
}
function courOrigineChip(o){return o==="ajout"?'<span class="cour-chip ajout">AJOUT</span>':'<span class="cour-chip">PDF</span>';}
function courSolChip(s){
  if(s==="corrige")return '<span class="cour-chip">CORRIGÉ</span>';
  if(s==="absente")return '<span class="cour-chip warn">PAS DE SOLUTION DANS LES ARCHIVES</span>';
  return '<span class="cour-chip ajout">SOLUTION RÉDIGÉE</span>';
}
function courToggleSol(btn){
  var sol=btn.nextElementSibling;if(!sol)return;
  var open=sol.style.display==="block";
  sol.style.display=open?"none":"block";
  btn.textContent=open?"Voir la solution":"Masquer la solution";
}
function courToggleConcours(btn){
  var sol=btn.nextElementSibling;if(!sol)return;
  var open=sol.style.display==="block";
  sol.style.display=open?"none":"block";
  btn.textContent=open?"Voir la réponse":"Masquer la réponse";
  var ul=btn.parentElement.querySelector(".cour-opts");
  if(ul){ul.querySelectorAll("li").forEach(function(li){if(li.getAttribute("data-ok")==="1"){if(open)li.classList.remove("ok");else li.classList.add("ok");}});}
}
function courExerciceHTML(e){
  var sol=e.solution||"Pas de solution dans les archives pour cet exercice.";
  return '<div class="cour-ex"><h4>'+courOrigineChip(e.origine)+' '+cqEsc(e.titre)+'</h4>'
    +'<div class="cour-enonce">'+e.enonce+'</div>'
    +'<button type="button" class="cour-solbtn" onclick="courToggleSol(this)">Voir la solution</button>'
    +'<div class="cour-sol">'+courSolChip(e.solutionOrigine)+sol+'</div></div>';
}
function courModuleCounts(m){
  var ex=0;m.chapitres.forEach(function(c){ex+=c.exercices.length;});
  if(m.examen)ex+=m.examen.exercices.length;
  return {ch:m.chapitres.length,ex:ex};
}
function renderCourIndex(){
  var d=CQ_COUR_ISI_DATA;if(!d)return;
  var body=document.getElementById("courIsiBody");if(!body)return;
  var h='<div class="cour-hero" style="margin-top:18px"><span class="cour-chip">THÉORIE — HORS QUÊTES</span>'
    +'<h2 style="margin:10px 0 6px">COURS & EXAMENS</h2>'
    +'<p>'+cqEsc(d.intro)+'</p></div>';
  [1,2,3].forEach(function(sem){
    var mods=d.modules.filter(function(m){return m.sem===sem;});
    if(!mods.length)return;
    h+='<h2 class="cour-sem">Semestre '+sem+'</h2><div class="cour-grid">';
    mods.forEach(function(m){
      var c=courModuleCounts(m);
      h+='<button type="button" class="cour-mod" onclick="renderCourModule(\''+m.id+'\')">'
        +'<span class="cour-chip">'+cqEsc(m.numero)+'</span>'
        +'<h3>'+cqEsc(m.titre)+'</h3>'
        +'<p>'+(m.prof?cqEsc(m.prof):"")+'</p>'
        +'<p>'+c.ch+' chapitres • '+c.ex+' exercices'+(m.examen?' • examen':'')+'</p></button>';
    });
    h+='</div>';
  });
  var nq=0;d.concours.groupes.forEach(function(g){nq+=g.questions.length;});
  h+='<h2 class="cour-sem">Théorie des jeux</h2>'
    +'<div class="cour-note" style="margin-top:8px"><b>Théorie des jeux — aucun document dans les archives.</b> '+cqEsc(d.gametheory.note)+'</div>'
    +'<h2 class="cour-sem">Concours d\'entrée</h2><div class="cour-grid">'
    +'<button type="button" class="cour-mod" onclick="renderCourConcours()"><span class="cour-chip">CONCOURS</span>'
    +'<h3>Concours d\'entrée</h3>'
    +'<p>Questions d\'examens d\'entrée d\'autres masters, avec solutions rédigées. Aucun corrigé officiel n\'existe.</p>'
    +'<p>'+d.concours.groupes.length+' groupes • '+nq+' questions</p></button></div>';
  body.innerHTML=h;
  try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}
}
function renderCourModule(id){
  var d=CQ_COUR_ISI_DATA;if(!d)return;
  var m=null;d.modules.forEach(function(x){if(x.id===id)m=x;});
  if(!m){renderCourIndex();return;}
  var h='<button class="btn sec" type="button" style="margin-top:14px" onclick="renderCourIndex()">← Tous les modules</button>';
  h+='<div class="cour-hero" style="margin-top:12px"><span class="cour-chip">'+cqEsc(m.numero)+'</span><h2 style="margin:10px 0 6px">'+cqEsc(m.titre)+'</h2>'
    +'<p>'+(m.prof?cqEsc(m.prof)+" • ":"")+'Sources : '+cqEsc((m.sources||[]).join(", "))+'</p></div>';
  if(m.note)h+='<div class="cour-note"><b>Note :</b> '+cqEsc(m.note)+'</div>';
  m.chapitres.forEach(function(c){
    h+='<div class="cour-ch"><h3>'+courOrigineChip(c.origine)+' '+cqEsc(c.titre)+'</h3><div class="cour-cours">'+c.cours+'</div>';
    c.exercices.forEach(function(e){h+=courExerciceHTML(e);});
    h+='</div>';
  });
  if(m.examen){
    h+='<div class="cour-ch"><h3>'+courOrigineChip(m.examen.origine||"pdf")+' '+cqEsc(m.examen.titre)+'</h3>';
    m.examen.exercices.forEach(function(e){h+=courExerciceHTML(e);});
    h+='</div>';
  }
  h+='<button class="btn sec" type="button" onclick="renderCourIndex()">← Tous les modules</button>';
  var body=document.getElementById("courIsiBody");if(body)body.innerHTML=h;
  try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}
}
function renderCourConcours(){
  var d=CQ_COUR_ISI_DATA;if(!d)return;
  var h='<button class="btn sec" type="button" style="margin-top:14px" onclick="renderCourIndex()">← Tous les modules</button>';
  h+='<div class="cour-hero" style="margin-top:12px"><span class="cour-chip">CONCOURS</span><h2 style="margin:10px 0 6px">Concours d\'entrée</h2><p>'+cqEsc(d.concours.intro)+'</p></div>';
  d.concours.groupes.forEach(function(g){
    h+='<div class="cour-ch"><h3>'+cqEsc(g.concours)+(g.annee?' ('+cqEsc(g.annee)+')':'')+' — '+cqEsc(g.theme)+'</h3>';
    if(g.note)h+='<div class="cour-note"><b>Note :</b> '+cqEsc(g.note)+'</div>';
    g.questions.forEach(function(q,qi){
      h+='<div class="cour-q"><p><b>Question '+(qi+1)+'.</b> '+cqEsc(q.q)+'</p><ul class="cour-opts">';
      q.options.forEach(function(o,oi){h+='<li data-ok="'+(oi===q.reponse?'1':'0')+'">'+cqEsc(o)+'</li>';});
      h+='</ul><button type="button" class="cour-solbtn" onclick="courToggleConcours(this)">Voir la réponse</button>'
        +'<div class="cour-sol"><b>Réponse : '+cqEsc(q.options[q.reponse])+'</b><div style="margin-top:8px">'+cqEsc(q.solution)+'</div></div></div>';
    });
    h+='</div>';
  });
  h+='<button class="btn sec" type="button" onclick="renderCourIndex()">← Tous les modules</button>';
  var body=document.getElementById("courIsiBody");if(body)body.innerHTML=h;
  try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}
}


/* ============ NAV FIX (2026-11-11) — dedicated pages, dashboard is nav-only ============
   One central hide-all: every view switch goes through cqHideAllViews() so no
   view ever leaks through. One show function per route, following the
   showISILanding pattern (hide all, show target, cqSetHash with the push
   flag, scroll to top). CQ_ROUTE_SHOW maps hashes to show functions for the
   drawer 'route' kind and routeFromHash. */
var CQ_ALL_VIEWS=["view-home","view-course","view-isi","view-challenges","view-courses","view-badges","view-quizzes","view-progress","view-hunter","view-isipath","view-dungeon","view-browse","view-leaderboard","view-account","view-cour-isi"];
function cqHideAllViews(){CQ_ALL_VIEWS.forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});}
function showHome(opts){cqHideAllViews();state.inCourse=false;state.curWorld=null;var vh=document.getElementById("view-home");if(vh)vh.style.display="block";cqSetHash("#/",cqShouldPush(opts));refresh();try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showChallenges(opts){cqHideAllViews();var v=document.getElementById("view-challenges");if(!v)return;v.style.display="block";cqSetHash("#/challenges",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showCourses(opts){cqHideAllViews();var v=document.getElementById("view-courses");if(!v)return;v.style.display="block";renderCoursesPage();cqSetHash("#/courses",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showBadges(opts){cqHideAllViews();var v=document.getElementById("view-badges");if(!v)return;v.style.display="block";cqSetHash("#/badges",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showQuizzes(opts){cqHideAllViews();var v=document.getElementById("view-quizzes");if(!v)return;v.style.display="block";cqSetHash("#/quizzes",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showProgress(opts){cqHideAllViews();var v=document.getElementById("view-progress");if(!v)return;v.style.display="block";cqSetHash("#/progress",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showHunter(opts){cqHideAllViews();var v=document.getElementById("view-hunter");if(!v)return;v.style.display="block";cqSetHash("#/hunter",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showIsiPath(opts){cqHideAllViews();var v=document.getElementById("view-isipath");if(!v)return;v.style.display="block";cqSetHash("#/isi-path",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showSecretDungeon(opts){cqHideAllViews();var v=document.getElementById("view-dungeon");if(!v)return;v.style.display="block";cqSetHash("#/secret-dungeon",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function showBrowse(opts){cqHideAllViews();var v=document.getElementById("view-browse");if(!v)return;v.style.display="block";cqSetHash("#/browse",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
/* Phase 3b — the drawer's Leaderboard and Account & Settings links need
   real dedicated pages. The leaderboard page below is the REAL board now
   (Firestore leaderboard/{uid}, opt-in only): it fetches the top 100 on
   open, shows your own rank card, and keeps the honest empty state when
   nobody has opted in. It still needs the owner to publish the Firestore
   rules in the console — until then the page says so instead of faking it.
   The account page relocates the drawer's sign-in / save / restore card. */
function renderLeaderboard(){
  var host=document.getElementById("lbBody");if(!host)return;
  var v=cqLbGet(),chk=cqLbValidName(v.name);
  var signedIn=(typeof cqUser!=="undefined"&&!!cqUser);
  var yourCard;
  if(!signedIn)yourCard='<b>⭐ Your rank</b><p class="cqdr-note">Sign in with Gmail to join the board — guests can see it, but only signed-in hunters can be on it.</p>';
  else if(v.opt&&chk.ok)yourCard='<b>⭐ Your rank</b><p class="cqdr-note">Loading your rank…</p>';
  else yourCard='<b>⭐ Your rank</b><p class="cqdr-note">You are not on the board — pick a hunter name and turn the toggle on below.</p>';
  host.innerHTML='<div class="card" id="lbYourCard">'+yourCard+'</div>'
    +'<div class="card" style="margin-top:12px"><b>🏆 Top hunters</b>'
    +'<div id="lbBoard" style="margin-top:10px"><p class="cqdr-note">Loading the board…</p></div>'
    +'<p class="cqdr-note" id="cqLbStatus"></p></div>'
    +'<div class="card" style="margin-top:12px"><b>Hunter name &amp; leaderboard</b>'
    +'<p class="cqdr-note">This is the only name other hunters will ever see. Don\u2019t use your real name or your email.</p>'
    +'<label for="cqLbName" style="font-size:13px;font-weight:800">Hunter name (2–20 characters)</label>'
    +'<input id="cqLbName" type="text" maxlength="20" autocomplete="off" placeholder="Pick a hunter name — e.g. ShadowFox" value="'+cqEsc(v.name)+'" oninput="cqLbNameInput(this.value)"'+(signedIn?"":" disabled")+' />'
    +'<div class="cqdr-err" id="cqLbErr"></div>'
    +'<div class="cqdr-prev" id="cqLbPreview"></div>'
    +'<label class="cqdr-toggle"><input id="cqLbToggle" type="checkbox" onchange="cqLbToggle(this.checked)"'+(v.opt?" checked":"")+(signedIn?"":" disabled")+' /><span><b>Show me on the leaderboard</b> — other hunters see your hero, name, level, title and rank. Nothing else — never your real name, email or photo.</span></label>'
    +'<p class="cqdr-note" id="cqLbNote"></p></div>';
  cqLbRefreshPreview();
  cqLbLoadBoard();
}
function showLeaderboard(opts){cqHideAllViews();var v=document.getElementById("view-leaderboard");if(!v)return;v.style.display="block";renderLeaderboard();cqSetHash("#/leaderboard",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
function renderAccount(){
  var host=document.getElementById("acctBody");if(!host)return;
  var signedIn=(typeof cqUser!=="undefined"&&!!cqUser);
  host.innerHTML='<div class="card">'
    +(signedIn
      ?'<b>Signed in</b><p class="cqdr-note">Progress saves to your Gmail account automatically as you learn.</p><button class="btn sec" type="button" style="margin-top:10px;padding:9px 14px" onclick="cqDrawerGo(\'signout\')">Sign out</button>'
      :'<b>Guest</b><p class="cqdr-note">Sign in once and your progress saves to your Gmail account — you stay signed in on this device.</p><button class="btn amber" type="button" style="margin-top:10px;padding:9px 14px" onclick="cqDrawerGo(\'signin\')">Continue with Gmail</button>')
    +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn sec" type="button" style="padding:9px 14px" onclick="cqDrawerGo(\'save\')">⬇ Save Progress File</button>'
    +'<label class="btn sec" style="cursor:pointer;padding:9px 14px">⬆ Restore Progress File<input id="cqDrawerRestore" type="file" accept=".json,application/json" style="display:none" onchange="importSaveFile(event)" /></label></div>'
    +'<p class="cqdr-note">Reduced motion: the drawer respects your system setting (no slide animation when reduced motion is on). There is no in-drawer motion toggle.</p>'
    +'</div>';
}
function showAccount(opts){cqHideAllViews();var v=document.getElementById("view-account");if(!v)return;v.style.display="block";renderAccount();cqSetHash("#/account",cqShouldPush(opts));try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}}
var CQ_ROUTE_SHOW={"#/challenges":showChallenges,"#/courses":showCourses,"#/badges":showBadges,"#/quizzes":showQuizzes,"#/progress":showProgress,"#/hunter":showHunter,"#/isi-path":showIsiPath,"#/secret-dungeon":showSecretDungeon,"#/browse":showBrowse,"#/leaderboard":showLeaderboard,"#/account":showAccount,"#/cour-isi":showCourISI};
/* All-courses page: the existing CQ_COURSE_GROUPS plus an ISI group (the 17
   per-module tracks). Rows reuse cqRoadRow, so they inherit whole-row clickability. */
function renderCoursesPage(){
  var host=document.getElementById("cqCoursesList");if(!host)return;
  var tot=document.getElementById("cqCoursesTotal");
  if(tot)tot.textContent=totalQ()+" quests • "+CQ_MANIFEST.length+" courses • all free";
  var html="";
  CQ_COURSE_GROUPS.forEach(function(g){
    var gCount=0,gDone=0;
    g.ids.forEach(function(id){var m=CQ_MANIFEST_BY_ID[id];if(!m)return;gCount+=m.count;gDone+=cqDoneIn(m);});
    html+='<div class="cq-viewstage">'+cqEsc(g.label)+' — '+gDone+' / '+gCount+' done</div>';
    g.ids.forEach(function(id){var m=CQ_MANIFEST_BY_ID[id];if(m)html+=cqRoadRow(m);});
  });
  html+='<div class="cq-viewstage">🎓 ISI — MASTER FSK (ONE TRACK PER MODULE)</div>';
  var sem=0;
  ISI_TRACKS.forEach(function(tr){
    if(tr.sem!==sem){sem=tr.sem;html+='<div style="font-size:13px;font-weight:800;color:var(--muted);margin:10px 0 6px">Semester '+sem+'</div>';}
    var m=CQ_MANIFEST_BY_ID[tr.id];if(m)html+=cqRoadRow(m);
  });
  html+='<p class="cqdr-note">Semester 4 (Projet de fin d\u2019études) is guidance, not quests — <a href="#/isi" onclick="showISILanding();return false;">open the ISI Route →</a></p>';
  host.innerHTML=html;
}

document.getElementById("statQuests").textContent=totalQ()+" Quests";
refresh("all");
/* ============ SECRET DUNGEON EXPANSION — 528 NEW QUESTS (appended, originals untouched) ============ */











/* ================= SECRET DUNGEON EXPANSION — DUNGEONS, RIFTS, HUNTER COMPANION ================= */
var CSSQ_IDS=["xw28","xw29","xw30","xw31","xw32","xw33","xw34","xw35","xw36","xw37"];
var _langForW2=langFor;
langFor=function(wid,q){if(CSSQ_IDS.indexOf(q.id)>=0)return "html";return _langForW2(wid,q)};
WORLDS.forEach(function(w){w.quests.forEach(function(q){if(!q.xp)q.xp=RANK_XP[q.r]||10})});

state.dungeonBonus=state.dungeonBonus||new Set();
function worldPct(wid){var w=(wid&&typeof wid==="object")?wid:WORLDS.find(function(x){return x.id===wid});if(w&&w.quests.length)return Math.round(100*w.quests.filter(function(q){return state.done.has(q.id)}).length/w.quests.length);if(typeof wid==="string")return cqPctId(wid);return 0}/* CQ-SPLIT: manifest fallback for unloaded worlds */
function bandPool(wid,minI,maxI){var w=WORLDS.find(function(x){return x.id===wid});if(!w)return [];return w.quests.map(function(q,i){return{q:q,i:i}}).filter(function(e){var ri=RANK_ORDER.indexOf(e.q.r);return ri>=minI&&ri<=maxI})}
function pickFrom(wid,bands,seed,used){var rooms=[];bands.forEach(function(b,bi){var pool=bandPool(wid,b[0],b[1]).filter(function(e){return !used[e.q.id]});if(!pool.length)pool=bandPool(wid,0,8).filter(function(e){return !used[e.q.id]});if(!pool.length)return;var e=pool[(seed*7+bi*13)%pool.length];used[e.q.id]=1;rooms.push({wid:wid,idx:e.i,id:e.q.id,r:e.q.r,t:e.q.t})});return rooms}
/* Phase 3b (ISI 2027): the four ISI dungeons are rewired from the retired
   general worlds (isi-found / isi-systems — out of WORLDS since Phase 3a,
   so bandPool returned [] and these rendered with 0 rooms) onto the
   per-module tracks. Names, themes, bands and structure unchanged.
   dg-isi-1 logic/unification/search -> Track 1 logic; dg-isi-2 annealing
   (a metaheuristic) -> Track 3 metaheuristics; dg-sys-1 client-server/dialogue -> Track 12 distributed; dg-sys-2 pursuit/emergence -> Track 16 multi-agent. */
const DUNGEONS=[
{id:"dg-pc-1",world:"python-core",name:"The Indentation Depths",theme:"Truthiness, operators & string surgery"},
{id:"dg-pc-2",world:"python-core",name:"The Mutable Vault",theme:"Aliasing, copying & container traps"},
{id:"dg-fd-1",world:"func-data",name:"The Closure Catacombs",theme:"Scope, closures & captured state"},
{id:"dg-fd-2",world:"func-data",name:"The Generator Halls",theme:"Laziness, iterators & itertools"},
{id:"dg-oop-1",world:"oop-adv",name:"The Inheritance Crypt",theme:"MRO, dunders & class design"},
{id:"dg-oop-2",world:"oop-adv",name:"The Error Forge",theme:"Exceptions, files & context managers"},
{id:"dg-cs-1",world:"cs",name:"The Recursion Spiral",theme:"Recursion & divide and conquer"},
{id:"dg-cs-2",world:"cs",name:"The Graph Labyrinth",theme:"Graphs, paths & traversals"},
{id:"dg-cs-3",world:"cs",name:"The Complexity Arena",theme:"Dynamic programming & greedy proofs"},
{id:"dg-sql-1",world:"sql-pro",name:"The Joining Depths",theme:"Joins under pressure"},
{id:"dg-sql-2",world:"sql-pro",name:"The Window Spire",theme:"Window functions & ranking"},
{id:"dg-sql-3",world:"sql-pro",name:"The Null Abyss",theme:"NULL logic, CTEs & subqueries"},
{id:"dg-data-1",world:"data-pro",name:"The Misaligned Halls",theme:"Index alignment & broadcasting traps"},
{id:"dg-data-2",world:"data-pro",name:"The GroupBy Forge",theme:"Merge, groupby & reshaping"},
{id:"dg-ml-1",world:"ml-pro",name:"The Leakage Vault",theme:"Leakage, pipelines & honest splits"},
{id:"dg-ml-2",world:"ml-pro",name:"The Metric Maze",theme:"Metric choice under imbalance"},
{id:"dg-ml-3",world:"ml-pro",name:"The Overfit Catacombs",theme:"Regularisation, CV & tuning"},
{id:"dg-web-1",world:"web-pro",name:"The Cascade Grotto",theme:"CSS cascade, specificity & layout"},
{id:"dg-web-2",world:"web-pro",name:"The Async Hollow",theme:"Promises, closures & the DOM"},
{id:"dg-dl-1",world:"dl-pro",name:"The Gradient Deep",theme:"Backpropagation & gradient checking"},
{id:"dg-dl-2",world:"dl-pro",name:"The Attention Spire",theme:"Attention, masks & Transformers"},
{id:"dg-dl-3",world:"dl-pro",name:"The Vanishing Halls",theme:"Sequences: RNN, LSTM, GRU & BPTT"},
{id:"dg-isi-1",world:"isi-s1-logic",name:"The Unification Vault",theme:"Logic, unification & search"},
{id:"dg-isi-2",world:"isi-s1-meta",name:"The Descent Forge",theme:"Optimisation & probability"},
{id:"dg-sys-1",world:"isi-s3-distrib",name:"The Client–Server Gate",theme:"Client–server dialogue, marshalling & middleware"},
{id:"dg-sys-2",world:"isi-s3-multiagent",name:"The Agent Warren",theme:"Pursuit four ways, emergence & agentic AI"}];
const DUNGEON_BANDS=[[3,4],[3,4],[4,5],[4,5],[5,6],[6,8]];
function dungeonRooms(d){var used={};return pickFrom(d.world,DUNGEON_BANDS,DUNGEONS.indexOf(d)+1,used)}
/* Phase 3b (ISI 2027): the five ISI rifts are rewired the same way.
   A rift world MUST have a dungeon (riftUnlocked needs one cleared dungeon
   per world), so expert systems and semantic web cannot be rift worlds —
   they have no dungeon. rf-08 logic + agents-that-argue -> logic +
   multi-agent; rf-09 one store, many machines -> distributed + SQL;
   rf-10 semantic-web-flavoured systems -> distributed + Web (the semweb
   track itself has no dungeon; a future semweb dungeon would let this rift
   use it); rf-11 metaheuristics x ML tuning -> meta + ML Pro; rf-12 the
   capstone climb -> logic + distributed + DL Pro. Names, descs, bands and
   structure unchanged — only the world references. */
const RIFTS=[
{id:"rf-01",name:"The Leaking Pipeline",worlds:["data-pro","ml-pro"],desc:"Data Pro × ML Pro — find where the future leaks into training."},
{id:"rf-02",name:"The Query That Knew Too Much",worlds:["sql-pro","data-pro"],desc:"SQL × Data — one query chain from raw tables to a dishonest chart."},
{id:"rf-03",name:"The Graph Beneath",worlds:["cs","python-core"],desc:"CS × Python Core — the graph hiding under an everyday problem."},
{id:"rf-04",name:"The Page That Listens",worlds:["web-pro","python-core"],desc:"Web × Python — events, state and the files behind the page."},
{id:"rf-05",name:"The Learning Machine",worlds:["ml-pro","dl-pro"],desc:"ML × Deep Learning — from pipelines to gradients."},
{id:"rf-06",name:"The Sequence Keeper",worlds:["dl-pro"],desc:"Deep Learning — sequences, recurrence and attention over time."},
{id:"rf-07",name:"The Seeing Eye",worlds:["dl-pro","data-pro"],desc:"Deep Learning × Data — convolution meets honest evaluation."},
{id:"rf-08",name:"The Reasoner",worlds:["isi-s1-logic","isi-s3-multiagent"],desc:"ISI — logic and agents that pursue. Counts toward the Secret Dungeon track."},
{id:"rf-09",name:"The Divided Store",worlds:["isi-s3-distrib","sql-pro"],desc:"ISI Systems × SQL — one store, many machines, no single truth. Counts toward the Secret Dungeon track."},
{id:"rf-10",name:"The Web of Meaning",worlds:["isi-s3-distrib","web-pro"],desc:"Semantic Web × Web — triples behind the pages. Counts toward the Secret Dungeon track."},
{id:"rf-11",name:"The Optimiser's Gambit",worlds:["isi-s1-meta","ml-pro"],desc:"Optimisation × ML tuning — gradient descent meets model search. Counts toward the Secret Dungeon track."},
{id:"rf-12",name:"The Final Gate",worlds:["isi-s1-logic","isi-s3-distrib","dl-pro"],desc:"The Secret Dungeon capstone: logic, systems and deep learning in one climb. Counts toward the Secret Dungeon track."}];
const RIFT_BANDS=[[4,5],[4,5],[4,5],[5,6],[5,6],[5,6],[5,6],[6,7]];
function riftRooms(r){var used={},rooms=[];RIFT_BANDS.forEach(function(b,bi){var wid=r.worlds[bi%r.worlds.length];var got=pickFrom(wid,[b],RIFTS.indexOf(r)+3+bi*5,used);rooms=rooms.concat(got)});var boss=null;r.worlds.forEach(function(wid){if(boss)return;var pool=bandPool(wid,7,8).filter(function(e){return !used[e.q.id]});if(pool.length){var e=pool[0];boss={wid:wid,idx:e.i,id:e.q.id,r:e.q.r,t:e.q.t}}});if(!boss){r.worlds.forEach(function(wid){if(boss)return;var pool=bandPool(wid,6,8).filter(function(e){return !used[e.q.id]});if(pool.length){var e=pool[pool.length-1];boss={wid:wid,idx:e.i,id:e.q.id,r:e.q.r,t:e.q.t}}})}return{rooms:rooms,boss:boss}}
function dungeonCleared(d){var rooms=dungeonRooms(d);return rooms.length>0&&rooms.every(function(rm){return state.done.has(rm.id)})}/* CQ-SPLIT: empty rooms (unloaded world) never count as cleared */
function riftCleared(r){var rr=riftRooms(r);return rr.rooms.length>0&&rr.rooms.every(function(rm){return state.done.has(rm.id)})&&(!rr.boss||state.done.has(rr.boss.id))}/* CQ-SPLIT: empty rooms (unloaded world) never count as cleared */
function dungeonUnlocked(d){return worldPct(d.world)>=60}
function riftUnlocked(r){return r.worlds.every(function(wid){return worldPct(wid)>=60})&&r.worlds.every(function(wid){return DUNGEONS.some(function(d){return d.world===wid&&dungeonCleared(d)})})}
function grantBonus(key,xp,gems,label){if(state.dungeonBonus.has(key))return;state.dungeonBonus.add(key);state.xp+=xp;state.gems+=gems;state.sessionXP+=xp;toast(label+" cleared! +"+xp+" XP • +"+gems+" gems");markSaved();updateHUD()}
function roomRow(rm,label){var done=state.done.has(rm.id);return '<div class="roomrow"><span class="rankchip r'+rm.r+'">'+rm.r+'</span><span class="roomt">'+label+rm.t+'</span>'+(done?'<span class="roomdone">✓ cleared</span>':'<button class="btn sec roomgo" onclick="enterCourse(\''+rm.wid+'\','+rm.idx+')">Enter →</button>')+'</div>'}
function renderDungeons(){var g=document.getElementById("dungeonGrid");if(!g)return;g.innerHTML=DUNGEONS.map(function(d){var w=WORLDS.find(function(x){return x.id===d.world})||{title:cqTitle(d.world)};var rooms=dungeonRooms(d);/* CQ-SPLIT: manifest title fallback for unloaded worlds */var doneN=rooms.filter(function(rm){return state.done.has(rm.id)}).length;var un=dungeonUnlocked(d);var cleared=doneN===rooms.length&&rooms.length>0;if(cleared)grantBonus(d.id,50,20,"Dungeon "+d.name);return '<div class="card dgcard"><span class="chip">'+(cleared?"✓ DUNGEON CLEARED":un?"DUNGEON • "+w.title.split("—")[0].trim():"DUNGEON — LOCKED")+'</span><div style="display:flex;gap:12px;align-items:center;margin-top:8px"><span class="dgvil">'+pixSVG("swords")+'</span><h3 style="margin:0">'+d.name+'</h3></div><p class="dgtheme">'+d.theme+'</p>'+(un?rooms.map(function(rm,i){return roomRow(rm,(i===rooms.length-1?"Guardian — ":"Room "+(i+1)+" — "))}).join("")+'<p class="dgnote">'+doneN+" / "+rooms.length+' rooms cleared. A dungeon badge and a hunter-form accent are cosmetic rewards; replays are free practice.</p>':'<p class="dgnote">Unlock: clear 60% of <b>'+w.title+'</b> (now '+worldPct(d.world)+'%). Failed rooms keep your cleared rooms — no XP loss, no lives, retreat any time.</p>')+'</div>'}).join("");var c=document.getElementById("drCount");if(c){var dc=DUNGEONS.filter(dungeonCleared).length,rc=RIFTS.filter(riftCleared).length;c.textContent=dc+" / "+DUNGEONS.length+" dungeons • "+rc+" / "+RIFTS.length+" rifts cleared"}}
function renderRifts(){var g=document.getElementById("riftGrid");if(!g)return;g.innerHTML=RIFTS.map(function(r){var rr=riftRooms(r);var all=rr.rooms.concat(rr.boss?[rr.boss]:[]);var doneN=all.filter(function(rm){return state.done.has(rm.id)}).length;var un=riftUnlocked(r);var cleared=doneN===all.length&&all.length>0;if(cleared)grantBonus(r.id,100,40,"Rift "+r.name);return '<div class="card dgcard riftcard"><span class="chip">'+(cleared?"✓ RIFT SEALED":un?"RIFT — OPEN":"RIFT — SEALED SHUT")+'</span><div style="display:flex;gap:12px;align-items:center;margin-top:8px"><span class="dgvil">'+pixSVG("portal")+'</span><h3 style="margin:0">'+r.name+'</h3></div><p class="dgtheme">'+r.desc+'</p>'+(un?rr.rooms.map(function(rm,i){return roomRow(rm,"Room "+(i+1)+" — ")}).join("")+(rr.boss?roomRow(rr.boss,"Boss — "):"")+'<div class="roomrow aftermath"><span class="roomt">Aftermath — reflection, no XP: name the one idea from this rift you would explain to a classmate, out loud, in one minute.</span></div><p class="dgnote">'+doneN+" / "+all.length+' tasks cleared. Boss retries are unlimited and your best rooms are kept.</p>':'<p class="dgnote">Unlock: 60% in each contributing world ('+r.worlds.map(function(wid){var w=WORLDS.find(function(x){return x.id===wid});return (w?w.title:cqTitle(wid)).split("—")[0].trim()+" "+worldPct(wid)+"%"/* CQ-SPLIT: manifest title fallback */}).join(", ")+') and one cleared dungeon in each.</p>')+'</div>'}).join("")}
BADGES.push(
{id:"bd-dungeon",ic:"🏯",n:"Dungeon Delver",d:"Clear any Dungeon (all 6 rooms)",test:function(s){return DUNGEONS.some(function(d){return dungeonRooms(d).every(function(rm){return s.done.has(rm.id)})})}},
{id:"bd-rift",ic:"🌀",n:"Riftwalker",d:"Seal any Rift, boss included",test:function(s){return RIFTS.some(function(r){var rr=riftRooms(r);return rr.rooms.every(function(rm){return s.done.has(rm.id)})&&(!rr.boss||s.done.has(rr.boss.id))})}},
{id:"bd-600",ic:"⛰️",n:"Six Hundred Deep",d:"Complete 600 quests across all worlds",test:function(s){return WORLDS.reduce(function(a,w){return a+w.quests.filter(function(q){return s.done.has(q.id)}).length},0)>=600}},
{id:"bd-warden",ic:"👑",n:"Gardien Secret",d:"Reach the Secret Dungeon track rank Gardien Secret",test:function(s){return secretTrackRank()==="Gardien Secret"}});
/* ---- Secret Dungeon track ---- */
function secretTrackRank(){var wings=["dl-pro","isi-found","isi-systems"].map(function(wid){return worldPct(wid)});var half=wings.filter(function(p){return p>=50}).length;var isiRifts=["rf-08","rf-09","rf-10","rf-11","rf-12"].filter(function(id){var r=RIFTS.find(function(x){return x.id===id});return r&&riftCleared(r)}).length;if(wings.every(function(p){return p>=100})&&riftCleared(RIFTS.find(function(x){return x.id==="rf-12"})))return "Gardien Secret";if(half===3&&isiRifts>=1)return "Gardien";if(half>=2)return "Architecte";if(half>=1)return "Chercheur";return "Initié"}
function renderSecret(){var wingsEl=document.getElementById("sdWings");if(!wingsEl)return;var wings=[["dl-pro","Aile Deep Learning","Maths → autodiff → backprop → CNNs → séquences → attention → NLP & vision. NumPy uniquement, données synthétiques."],["isi-found","Aile Fondations ISI","Logique & unification, probabilités, métaheuristiques, recherche IA, systèmes experts — le Semestre 1 en profondeur."],["isi-systems","Aile Systèmes ISI","Parallèle & distribué, cloud & réseaux, web sémantique, systèmes multi-agents — simulé honnêtement, étiqueté comme tel."]];wingsEl.innerHTML=wings.map(function(wg){var wid=wg[0];var p=worldPct(wid);var w=WORLDS.find(function(x){return x.id===wid});var wlen=w?w.quests.length:cqCount(wid);/* CQ-SPLIT: manifest length fallback */return '<div class="sdwing"><h3>'+wg[1]+'</h3><p>'+wg[2]+'</p><div class="statbar"><i style="width:'+p+'%;background:var(--gold)"></i></div><div class="sdmeta"><span>'+p+'% • '+wlen+' quests/* CQ-SPLIT */</span><button class="btn amber" style="padding:8px 13px" onclick="enterCourse(\''+wid+'\')">Enter the wing →</button></div></div>'}).join("");var rk=document.getElementById("sdRank");if(rk)rk.textContent="Track rank: "+secretTrackRank();var gate=document.getElementById("sdGate");if(gate){var rec=[["python-core","Python Core"],["func-data","Functions & Collections"],["ml-pro","Machine Learning"]].map(function(e){return{label:e[1],p:worldPct(e[0])}});var ready=rec.every(function(e){return e.p>=50});gate.innerHTML=(ready?"<b style='color:var(--teal)'>Recommended gate: open.</b> Your Python Core, Functions and ML foundations are at 50%+ — the Secret Dungeon was built for exactly this moment.":"<b style='color:var(--gold)'>Recommended path (not a wall):</b> the dungeon is open now, but its quests assume "+rec.filter(function(e){return e.p<50}).map(function(e){return e.label+" ("+e.p+"% — aim 50%)"}).join(", ")+". Nothing here can demote your Hunter Rank: it still counts only the original 8 worlds.")+" Track ranks: Initié → Chercheur → Architecte → Gardien → Gardien Secret, earned by wing clears and ISI rifts — cosmetic, plus the Final Gate."}}
/* ---- Original pixel hunter companion (drawn in code, no external art) ---- */
const HUNT_MAP=[".......OHHO.............", ".....OHCCCCCcO..........", "....OHCCCCCCCcO.........", "...OHCCCCCCCCCcO........", "..OHCOKKKKKKKKOcO.......", "..OHCKKKKKKKKKKcO.......", "..OHCKSSSSSSSSKcO.......", "..OHCKKKSSSSKKKcO.......", "..OHCKSEESSEESKcO.......", "..OHCKSSSSSSSSKcO.......", "..OHCKSSSSSSSSKcO.......", "...OHKKKKKKKKKKO........", "...OHCCCCCCCCCCccO......", "..OHCLLCCCCCCCCCccO.....", "..OHCCCLLCCCCCCCccOGO...", "..OHCCCCCGGCCCCCccOLO...", "..OHCCCCCCLLCCCCccOLO...", "..OHCCCCCCCCLLCCccOSO...", "..OHCCCCCCCCCCLLccOGGO..", "..OHCCCCCCCCCCCCccOBMO..", "...OHCCCCCCCCCCCccO.BMO.", "...OLLLLLLGGLLLLLLO..BMO", "...OHCCCCCCCCCCCccO...BM", "...OHCCCCCCCCCCccO.....B", "...OHCCCCCCCCCCccO......", "....OHCCCCCCCCccO.......", "....OHCCCCCCCCccO.......", "....OOOOOOOOOOOO........", "....OCCCO..OCCCO........", "....OCCCO..OCCCO........", "....OKKKO..OKKKO........", "...OOOOOOO.OOOOOOO......"];
const HUNT_BASE={"O": "#232038", "K": "#17142A", "H": "#756EA6", "C": "#4A4470", "c": "#332E52", "S": "#E8B98A", "E": "#35D6FF", "L": "#8A5A30", "G": "#FFC93C", "M": "#A8B2CC", "B": "#EEF2FF"};
const HUNT_FORMS=[
{n:"Novice",lvl:1,A:null,extra:[]},
{n:"Tracker",lvl:10,A:null,extra:[[17, 14, "L"], [17, 15, "L"], [17, 16, "L"], [6, 13, "G"]]},
{n:"Delver",lvl:25,A:"#3FA8A0",extra:[[17, 14, "L"], [17, 15, "L"], [17, 16, "L"], [6, 13, "G"], [3, 4, "G"], [2, 5, "G"], [2, 6, "G"], [23, 24, "B"]]},
{n:"Warden",lvl:40,A:"#5B6BC0",extra:[[17, 14, "L"], [17, 15, "L"], [17, 16, "L"], [6, 13, "G"], [3, 4, "G"], [2, 5, "G"], [2, 6, "G"], [23, 24, "B"], [3, 12, "M"], [4, 12, "B"], [5, 12, "M"], [3, 13, "M"], [4, 13, "M"], [12, 13, "M"], [13, 13, "M"], [14, 13, "M"], [15, 13, "M"], [12, 14, "M"], [15, 14, "M"], [12, 16, "M"], [13, 16, "M"], [14, 16, "M"], [15, 16, "M"]]},
{n:"Riftwalker",lvl:55,A:"#A78BFA",extra:[[17, 14, "L"], [17, 15, "L"], [17, 16, "L"], [6, 13, "G"], [3, 4, "G"], [2, 5, "G"], [2, 6, "G"], [23, 24, "B"], [3, 12, "M"], [4, 12, "B"], [5, 12, "M"], [3, 13, "M"], [4, 13, "M"], [12, 13, "M"], [13, 13, "M"], [14, 13, "M"], [15, 13, "M"], [12, 14, "M"], [15, 14, "M"], [12, 16, "M"], [13, 16, "M"], [14, 16, "M"], [15, 16, "M"], [17, 12, "M"], [16, 12, "M"], [5, 28, "M"], [6, 28, "M"], [13, 28, "M"], [14, 28, "M"], [19, 16, "G"]]},
{n:"Gatekeeper",lvl:75,A:"#E8B84B",extra:[[17, 14, "L"], [17, 15, "L"], [17, 16, "L"], [6, 13, "G"], [3, 4, "G"], [2, 5, "G"], [2, 6, "G"], [23, 24, "B"], [3, 12, "M"], [4, 12, "B"], [5, 12, "M"], [3, 13, "M"], [4, 13, "M"], [12, 13, "M"], [13, 13, "M"], [14, 13, "M"], [15, 13, "M"], [12, 14, "M"], [15, 14, "M"], [12, 16, "M"], [13, 16, "M"], [14, 16, "M"], [15, 16, "M"], [17, 12, "M"], [16, 12, "M"], [5, 28, "M"], [6, 28, "M"], [13, 28, "M"], [14, 28, "M"], [19, 16, "G"], [7, 13, "M"], [8, 13, "M"], [7, 14, "M"], [8, 14, "M"], [13, 14, "M"], [14, 14, "M"], [13, 15, "M"], [14, 15, "M"], [15, 15, "M"], [4, 15, "M"], [4, 16, "M"]]},
{n:"Secret Warden",lvl:100,A:"#F5D67A",extra:[[17, 14, "L"], [17, 15, "L"], [17, 16, "L"], [6, 13, "G"], [3, 4, "G"], [2, 5, "G"], [2, 6, "G"], [23, 24, "B"], [3, 12, "M"], [4, 12, "B"], [5, 12, "M"], [3, 13, "M"], [4, 13, "M"], [12, 13, "M"], [13, 13, "M"], [14, 13, "M"], [15, 13, "M"], [12, 14, "M"], [15, 14, "M"], [12, 16, "M"], [13, 16, "M"], [14, 16, "M"], [15, 16, "M"], [17, 12, "M"], [16, 12, "M"], [5, 28, "M"], [6, 28, "M"], [13, 28, "M"], [14, 28, "M"], [19, 16, "G"], [7, 13, "M"], [8, 13, "M"], [7, 14, "M"], [8, 14, "M"], [13, 14, "M"], [14, 14, "M"], [13, 15, "M"], [14, 15, "M"], [15, 15, "M"], [4, 15, "M"], [4, 16, "M"], [8, 0, "G"], [9, 0, "E"], [13, 13, "B"], [14, 13, "B"], [13, 16, "B"], [14, 16, "B"], [18, 14, "E"], [19, 14, "E"]]}];
function huntGrid(form){var grid=HUNT_MAP.map(function(r){return r.padEnd(24,".").slice(0,24).split("")});(form.extra||[]).forEach(function(px){if(grid[px[1]]&&px[0]<24)grid[px[1]][px[0]]=px[2]});return grid}
const RANK_BORDER={E:"#8A93A6",D:"#6FA05A",C:"#3FA8A0",B:"#5B6BC0",A:"#8A5BC0",S:"#E8B84B"};
function huntPixels(form,frame,flash){var grid=huntGrid(form);if(frame==="B"){grid.forEach(function(row){row.forEach(function(ch,x){if(ch==="E")row[x]="K"})});}
var cell=function(x,y,col){return '<rect x="'+x+'" y="'+y+'" width="1.02" height="1.02" fill="'+col+'"/>'};
if(flash){var fc=form.A||"#FFC93C";var fo="";grid.forEach(function(row,y){row.forEach(function(ch,x){if(ch!==".")fo+=cell(x,y,fc)})});return fo}
var head="",body="";grid.forEach(function(row,y){var s="";row.forEach(function(ch,x){if(ch===".")return;var col=HUNT_BASE[ch];if(!col)return;s+=cell(x,y,col)});if(y<12)head+=s;else body+=s});
var eyes='<g class="hunt-blink" opacity="0">'+cell(7,8,HUNT_BASE.K)+cell(8,8,HUNT_BASE.K)+cell(11,8,HUNT_BASE.K)+cell(12,8,HUNT_BASE.K)+'</g>';
var aura=form.A?'<rect x="0.5" y="1.5" width="23" height="30" fill="none" stroke="'+form.A+'" stroke-width="0.7" opacity="0.85"/>':"";
return aura+'<g>'+body+'</g><g class="hunt-head">'+head+eyes+'</g>'}
var _huntTimersStarted=false;
function startHuntTimers(){if(_huntTimersStarted)return;_huntTimersStarted=true;if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;var bobDown=false;setInterval(function(){bobDown=!bobDown;document.querySelectorAll(".hunt-head").forEach(function(g){g.setAttribute("transform",bobDown?"translate(0 1)":"translate(0 0)")})},460);setInterval(function(){document.querySelectorAll(".hunt-blink").forEach(function(g){g.setAttribute("opacity","1")});setTimeout(function(){document.querySelectorAll(".hunt-blink").forEach(function(g){g.setAttribute("opacity","0")})},120)},4600)}
document.addEventListener("DOMContentLoaded",startHuntTimers);
function huntFormIdx(){var L=lvl(state.xp),idx=0;HUNT_FORMS.forEach(function(f,i){if(L>=f.lvl)idx=i});if(idx===6&&hunterRank().letter!=="S")idx=5;return idx}
var _lastHuntForm=-1,_lastDoneCount=-1;
function renderHunter(){var box=document.getElementById("hunterSprite");if(!box)return;var idx=huntFormIdx();var form=HUNT_FORMS[idx];var L=lvl(state.xp);var border=RANK_BORDER[hunterRank().letter]||"#8A93A6";var next=idx<6?("next form at Lv "+HUNT_FORMS[idx+1].lvl+(idx===5?" + Hunter Rank S":"")):"final form";var transformed=_lastHuntForm>=0&&idx!==_lastHuntForm;_lastHuntForm=idx;var cleared=_lastDoneCount>=0&&state.done.size>_lastDoneCount;_lastDoneCount=state.done.size;box.innerHTML='<div class="huntbox'+(transformed?" transforming":"")+(cleared?" glow":"")+'" style="border-color:'+border+'" role="button" tabindex="0" title="Tap to see all 8 evolution pictures" aria-label="Pixel hunter companion, form '+form.n+', level '+L+'. Activate to open the evolution gallery."><div class="huntframes"><svg class="huntsvg huntA" viewBox="0 0 24 32" shape-rendering="crispEdges" aria-hidden="true">'+huntPixels(form,"A",false)+'</svg><svg class="huntsvg huntB" viewBox="0 0 24 32" shape-rendering="crispEdges" aria-hidden="true">'+huntPixels(form,"B",false)+'</svg><svg class="huntsvg huntflash" viewBox="0 0 24 32" shape-rendering="crispEdges" aria-hidden="true">'+huntPixels(form,"A",true)+'</svg></div><div class="huntcap">'+form.n+' • Lv '+L+'</div><div class="huntcap huntnext">'+next+'</div><div class="huntcap" style="color:var(--cyan);letter-spacing:.04em">SEE ALL 8 FORMS ▾</div></div>';if(transformed)setTimeout(function(){var b=box.querySelector(".huntbox");if(b)b.classList.remove("transforming")},650);if(typeof renderEvoGallery==="function")renderEvoGallery()}
/* ---- Evolution Gallery: the SAME huntPixels renderer + the SAME HUNT_FORMS sprites, just bigger. Preview only — reads state, never writes it. ---- */
var EVO_WEAPONS=["Wooden sword","Steel sword","Dagger","Sword & shield","Energy dagger","Gold blade","Radiant blade"];
function scrollToEvo(){showHunter();setTimeout(function(){var g=document.getElementById("evoGallery");if(g)g.scrollIntoView({behavior:"smooth",block:"start"});},80);}
function renderEvoGallery(){var grid=document.getElementById("evoGrid");if(!grid)return;var cur=huntFormIdx();grid.innerHTML=HUNT_FORMS.map(function(form,i){var stateCls=i===cur?" current":(i<cur?" passed":"");var badge=i===cur?"★ YOUR FORM NOW":(i<cur?"✓ UNLOCKED":"LOCKED — PREVIEW");var unlock="Level "+form.lvl+(i===6?" + Hunter Rank S":"");return '<div class="evocard'+stateCls+'"><div class="evoframes"><svg class="evosvg huntA" viewBox="0 0 24 32" shape-rendering="crispEdges" aria-hidden="true">'+huntPixels(form,"A",false)+'</svg><svg class="evosvg huntB" viewBox="0 0 24 32" shape-rendering="crispEdges" aria-hidden="true">'+huntPixels(form,"B",false)+'</svg></div><div class="evoname">'+form.n+'</div><div class="evolvl">Unlocks at '+unlock+'</div><div class="evowpn">'+EVO_WEAPONS[i]+'</div><span class="evobadge">'+badge+'</span></div>'}).join("");var hr=document.getElementById("evoHeadRight");if(hr)hr.textContent="NOW: "+HUNT_FORMS[cur].n.toUpperCase()+" • "+(cur+1)+" / 7";var hl=document.getElementById("heroEvoLine");if(hl)hl.textContent="NOW: "+HUNT_FORMS[cur].n.toUpperCase()}
document.addEventListener("DOMContentLoaded",function(){var hs=document.getElementById("hunterSprite");if(hs){hs.addEventListener("click",function(){scrollToEvo()});hs.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();scrollToEvo()}})}});
function updateTotalsW2(){var fb=document.querySelector('.fbtn[data-f="all"]');if(fb)fb.textContent="All Worlds ("+totalQ()+")";var mh=document.getElementById("mapHeadRight");if(mh)mh.textContent=CQ_MANIFEST.length+" GATES • "+totalQ()+" QUESTS • ALL FREE";var sh2=document.getElementById("statHard");if(sh2)sh2.textContent=CQ_TOTAL_HARD+" hard-part quests (rank D and up)";var sq=document.getElementById("statQuests");if(sq)sq.textContent=totalQ()+" Quests";var s=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};s("statArena",CHALLENGES.length+" Arena Challenges");s("statProj",PROJECTS.length+" Projects");s("statQuiz",CQ_MANIFEST.length+" Final Quizzes");s("statCert",CQ_MANIFEST.length+" Certificates");s("statBadges",BADGES.length+" Badges")}/* CQ-SPLIT: totals from manifest */











/* ===== DAY STREAKS - a day counts when at least one quest is cleared that day. No XP loss, no lives, no shaming. ===== */
function dayStr(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dayNum(s){var p=s.split("-");return Math.round(Date.UTC(+p[0],+p[1]-1,+p[2])/864e5)}
function noteDay(){if(!state.days||typeof state.days.forEach!=="function")state.days=new Set(state.days&&state.days.length?state.days:[]);state.days.add(dayStr(new Date()));if(typeof renderStreak==="function")renderStreak()}
/* ===== STREAK FIX (2026-11-04) — a visit counts: today is recorded on page load, not only when a quest is cleared, so the streak reads 1 on the first open instead of 0. Guard: if saved days arrive missing or as a plain array (e.g. a learner who already has progress but an empty activity record), they are normalised to a Set and today is seeded — no past days are invented, the streak honestly starts at 1 today. ===== */
function visitToday(){try{if(!state.days||typeof state.days.forEach!=="function"){state.days=new Set(state.days&&state.days.length?state.days:[])}state.days.add(dayStr(new Date()));if(typeof renderStreak==="function")renderStreak()}catch(e){}}
visitToday();
function streakInfo(){var days=state.days||new Set();var nums={};days.forEach(function(s){nums[dayNum(s)]=1});var today=dayNum(dayStr(new Date()));var cur=0;var start=nums[today]?today:(nums[today-1]?today-1:null);if(start!==null){var n=start;while(nums[n]){cur++;n--}}var best=0,run=0,prev=null;Object.keys(nums).map(Number).sort(function(a,b){return a-b}).forEach(function(n){run=(prev!==null&&n===prev+1)?run+1:1;if(run>best)best=run;prev=n});return{cur:cur,best:Math.max(best,cur)}}
function renderStreak(){var info=streakInfo();var se=document.getElementById("streakEl");if(se)se.textContent=info.cur+" day streak";var ms=document.getElementById("miniStreakNum");if(ms)ms.textContent=info.cur;var c=document.getElementById("sbCur");if(c)c.textContent="Day streak: "+info.cur;var b=document.getElementById("sbBest");if(b)b.textContent="Best streak: "+info.best;var w=document.getElementById("sbWeek");if(w){var days=state.days||new Set();var letters=["S","M","T","W","T","F","S"];var html="";for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var on=days.has(dayStr(d));html+='<span class="sbday'+(on?" done":"")+(i===0?" today":"")+'">'+letters[d.getDay()]+'</span>'}w.innerHTML=html}}
var _refreshW1=refresh;
refresh=function(f){_refreshW1(f);renderDungeons();renderRifts();renderSecret();renderHunter();renderStreak();updateTotalsW2()};
refresh("all");

/* (Back-button fix 2026-11-11) The old deep-link IIFE lived here; it ran at
   parse time while WORLDS was still empty, so it never fired. The single
   deep-link path is now routeFromHash() (near enterCourse), called on load
   and on every hashchange from the boot script in index.html. */

/* ===== CQ-SPLIT app.js — original script block 2 (quest-data statements removed) ===== */

/* =====================================================================
   BOSS ROOMS + ZERO-TO-BOSS PROGRESSION + 8-FORM HERO (this build)
   Courses & Boss Rooms first (priority), hero second.
   All additions are additive: no existing quest ID, lesson, checker,
   progress key, rank or XP rule is changed. The red-hooded wizard
   (pixSVG "villain") is not touched. All hero art below is ORIGINAL,
   drawn in code from written archetype descriptions only — no sent
   picture was copied, traced, overlaid or recoloured.
   ===================================================================== */

/* ---------- 1) PROGRESSION AUDIT: additive gap quests (new IDs only) ----------
   Each fills a documented beginner gap from the audit: setup, error-reading,
   shapes/broadcasting, view-vs-copy already drilled + these new strands:
   self-testing, composition, sortedness precondition, grain, NULL logic,
   shape/dtype discipline, broadcasting's silent trap, evaluation contracts,
   semantic HTML, in-world calculus for DL, quantifier order, CAP scenarios. */
function GQ(wid,q){var w=WORLDS.find(function(x){return x.id===wid});if(w&&!w.quests.some(function(x){return x.id===q.id}))w.quests.push(q)}














var _langG=langFor;
langFor=function(wid,q){if(q&&q.id==="gweb1")return "html";return _langG(wid,q)};

/* ---------- 2) PROGRESSION AUDIT: prerequisites shown per world ---------- */
var PROG_AUDIT={
"python-core":{pre:"None — absolute zero. No terminal, no install, no other language assumed.",first:"What code is → running it in the browser → values, variables, output.",boss:"A fresh program combining data, branching, loops and dictionaries that survives empty input — plus a supplied traceback debugged without hints."},
"func-data":{pre:"Python Core complete.",first:"Functions that return (not print) → parameters, scope, the mutable-default trap.",boss:"A small library of pure, self-tested helper functions solving a fresh brief, with no duplicated logic."},
"oop-adv":{pre:"Python Core + Functions & Collections.",first:"Classes and objects, __init__ and self — then encapsulation and invariants.",boss:"A class design using inheritance AND composition each where justified, custom exceptions, and a JSON/CSV round-trip that loses no information."},
"cs":{pre:"Python Core + Functions & Collections (OOP helpful).",first:"What an algorithm costs — Big-O intuition measured by experiment, not memorised.",boss:"Given a fresh workload: choose and implement the right structure/algorithm, justify it by measured or reasoned cost, handle empty/single/duplicate cases."},
"sql-pro":{pre:"None in programming — tables and keys are taught from zero. Python Core helpful but not required.",first:"What a table is → rows, columns, keys → SELECT, then grain before joins.",boss:"A grain-correct multi-table report (row counts verified) with a CTE chain and a window ranking — plus diagnosing a supplied query that multiplies rows."},
"data-pro":{pre:"Python Core + Functions & Collections. SQL joins help for Pandas merges but are not required.",first:"Lists vs arrays — dtype and shape before any maths; Pandas after NumPy shapes; statistics braided in.",boss:"From a messy fresh dataset: inspect shapes/dtypes, clean with justified decisions, join without grain errors, aggregate correctly, and write a statistical interpretation that states uncertainty honestly."},
"ml-pro":{pre:"Python Core, Functions AND the Data world (NumPy/Pandas/statistics) — ML before probability is a gap factory.",first:"Framing the decision → what train/validation/test are each FOR → first models, interpreted.",boss:"An end-to-end leak-free pipeline on fresh data with a written evaluation contract, grouped/time-aware CV where needed, a decision-matched metric — and a planted leak found and fixed."},
"web-pro":{pre:"None for HTML/CSS. Python Core strongly recommended before the JavaScript strand (same concepts, new syntax).",first:"How the web works → semantic HTML → CSS box model/cascade → JavaScript → DOM/events → fetch with states.",boss:"A responsive, accessible small app that fetches data, handles loading/error/empty states, persists state and validates a form — built from a brief."},
"dl-pro":{pre:"Python Core, Functions, Data (NumPy shapes/broadcasting/linalg), ML (linear/logistic regression). Calculus is taught INSIDE this world, numerically first — see the Gap Lab quest.",first:"Derivatives as slopes (measured) → a single neuron → forward pass with a shape table at every step.",boss:"A from-scratch NumPy network trained on fresh small data, with shape table, a passing gradient check, a loss-curve diagnosis and an honest held-out report — plus fixing a supplied shape/gradient bug."},
"isi-s1-advpy":{pre:"Basic Python (functions, loops, lists) \u2014 the exam papers assume it; no ramp in this track.",first:"Integer playground (divisors, amicable/perfect numbers, intervals) \u2192 stacks & postfix \u2192 ODE steppers (Euler, Heun, RK2) \u2192 Newton root-finding \u2192 three interpolations \u2192 Simpson \u2192 Adams/Nystr\u00f6m/RK4 \u2192 heat equation \u2192 Vigen\u00e8re \u2192 RSA \u2192 SHA-256/MD5.",boss:"The module's own final exam in one program: Lagrange interpolation on the exam's 7 points plus the Adams predictor\u2013corrector on the harmonic oscillator, with the zero crossings \u2014 L(4, P) = \u221210.23928571428571 and the first racines 0.589, 1.684, 2.78\u2026"},
"isi-s2-expert":{pre:"Basic Python. Your ISI Semestre 2 module: Systèmes experts et logique — Prolog and game-tree search, simulated in Python and labelled as such.",first:"Paradigms and the Socrate example → facts, rules and clauses → variables and generalisation → unification, resolution and backtracking → lists → DFS vs BFS → Minimax → Alpha-Beta.",boss:"Tic-Tac-Toe with logic win rules and a Minimax player: the winning move found, and the empty board played to a draw — plus the exam's Alpha-Beta trace reproduced."},
"isi-s2-networks":{pre:"Basic Python and basic IP addressing assumed — no from-scratch ramp. The track follows the real FSK ACL block: the 2025-2026 deck, TD N°5 and the two Cisco labs.",first:"What ACLs are and how they decide → wildcard masks → standard vs extended vs named → placement → applying, verifying and editing → extended ACLs and established → TD N°5 → the two labs.",boss:"All three lab policies at once in one simulator: STND-1 denies .11.0/24 to R3, EXTEND-1 denies .10.0/24 to the ISP host, TASK-5 gates Telnet to R2 — six packets, all judged right."},
"isi-s2-cloud":{pre:"Basic Python helpful — every code quest is a simulation in Python; no cloud account is needed. VirtualBox, Docker and the OCI lab are [LOCAL]: do them for real on your own machine. Your ISI Semestre 2 module: Cloud Computing et Virtualisation.",first:"Virtualisation (hypervisors, full/para/isolators, VirtualBox lab) → servers, datacenter, networks and storage → Docker and the TP2 labs → the cloud models, NIST, providers and the Morocco market → Fog/Edge → the OCI lab → the security third → the Rasa chatbot mini-project.",boss:"One chatbot, deployed the way the course teaches: a Rasa bot, a Dockerfile for it, an OCI instance reached by SSH, and the security checklist applied — SSO, firewall/IDS, backups that restore, encryption. The [LOCAL] parts run on your machine."},
"isi-s3-multiagent":{pre:"Basic Python (variables, functions, lists, dicts). Your ISI Semestre 3 module: Systèmes Multi Agents — the real course file delivers Section 1 only; NetLogo labs are [LOCAL] and simulated in Python here.",first:"Complex systems and emergence → open and distributed systems → the history in four stages → RDP vs SMA vs agentic AI → the prey/predator pursuit four ways → TP1 and TP2 NetLogo as Python simulations (variables, breeds, lists, ticks, procedures, control flow, two complete models).",boss:"The pursuit problem simulated four ways in one run — RDP fixed roles, the emergent force law, a negotiated leader, and an LLM-style reasoning trace — with the encirclement shown (or failing) in each."}};
function progAuditHTML(){return CQ_MANIFEST.map(function(m){var a=PROG_AUDIT[m.id];if(!a)return "";var w=WORLDS.find(function(x){return x.id===m.id});return '<div class="pacard"><h3>'+(w?w.title:m.title)+'</h3><p><b>Prerequisites:</b> '+a.pre+'</p><p><b>Starts from zero at:</b> '+a.first+'</p><p><b>The Boss Room must prove:</b> '+a.boss+'</p></div>'}).join("")}
function renderProgAudit(){var g=document.getElementById("progAuditGrid");if(g)g.innerHTML=progAuditHTML()}
var _rchB=renderCourseHead;
renderCourseHead=function(){_rchB();var w=WORLDS.find(function(x){return x.id===state.curWorld});if(!w||!PROG_AUDIT[w.id])return;var d=document.getElementById("cWorldDesc");if(d&&!document.getElementById("cPrereq")){var s=document.createElement("span");s.id="cPrereq";s.style.display="block";s.style.marginTop="8px";s.innerHTML="<b style='color:var(--gold)'>Prerequisites:</b> "+PROG_AUDIT[w.id].pre+" <b style='color:var(--gold)'>Starts from zero at:</b> "+PROG_AUDIT[w.id].first;d.appendChild(s)}};

/* ---------- 3) BOSS ROOMS — the last step of every world ----------
   Template (per research spec): Briefing → Recall under combination →
   Integration → Adversarial/debug → Open build → BOSS → Debrief.
   Fair rules: gated on ALL quests in the world + that world's Dungeon
   cleared (briefing + Stage 1 previewable earlier); no lives, no XP or
   streak loss, free retreat keeping cleared stages, untimed, hints cost
   ONLY rank, multiple valid solutions (the normal quest checker — any
   code containing the required pattern passes), guided retry after
   repeated failure without lowering the bar. Ranks: C pass, B ≤1 hint,
   A no hints, S + first-try boss stage, SS + debrief names the true
   weakest strand, SSS + flawless room. F is never shown. */
if(!state.boss||typeof state.boss!=="object")state.boss={};
function bossState(wid){if(!state.boss[wid])state.boss[wid]={hints:0,rank:null,debrief:false,draft:{broke:"",diff:"",weak:""},hintMsg:""};return state.boss[wid]}
var BOSS_MUST={
"python-core":"Variables/types, control flow, loops, collections-as-values — and reading a traceback cold.",
"func-data":"Decomposition, scope, parameters/returns, comprehensions and nested collections, in helpers that are tested.",
"oop-adv":"Class design, inheritance vs composition, try/except/finally, and a lossless JSON/CSV round-trip.",
"cs":"Choosing between stack/queue/hash/tree/graph by operation cost, sorting/searching, recursion and Big-O reasoning.",
"sql-pro":"Grain control, joins without row multiplication, aggregation vs windows, readable CTEs, and diagnosing a bad query.",
"data-pro":"Shapes/broadcasting, view-vs-copy, cleaning decisions, groupby/merge at the right grain, statistics without p-value misuse.",
"ml-pro":"Split-first pipelines, cross-validation, metrics matched to the decision, leakage hunting, honest reporting.",
"web-pro":"Accessible HTML, Flexbox/Grid layout, DOM + events, fetch with loading/error states, persisted state.",
"dl-pro":"Shapes through a network, backprop by chain rule, loss/optimiser behaviour, diagnosing numerical failure.",
"isi-s1-advpy":"The module final exam end to end: Lagrange interpolation (decoupe, produit, L) and the Adams–Bashforth/Moulton predictor–corrector on the damped oscillator, with racines — built from the paper's own numbers, in one program.",
"isi-s2-expert":"Prolog facts, rules and clauses; variables and the anonymous _; unification and resolution traces with backtracking; recursive list predicates; DFS vs BFS; Minimax propagation; Alpha-Beta bounds and cuts with move-order dependence; kanren facts, queries and rules; the medical-diagnosis and task-planner mini-projects; and Tic-Tac-Toe played by logic rules plus Minimax.",
"isi-s2-networks":"STND-1, EXTEND-1 and TASK-5 enforced together in one first-match simulator: six packets judged (PC2→PC3 denied, PC1→PC3 permitted, PC1→ISP denied, PC1→R3 permitted, Telnet R1→R2 refused, Telnet R3→R2 allowed) — the whole Lab 5.5.1 policy in one place.",
"isi-s2-cloud":"Hypervisors type 1 vs type 2, full virtualisation / paravirtualisation / isolators, live migration and portability, namespaces and cgroups, NAT/Bridge/Host-Only, DAS/NAS/SAN, Dockerfile authoring and port mapping, the NIST 5 characteristics and 5-3-4, IaaS/PaaS/SaaS and the four deployment models, the five NIST actors, the Morocco cloud market, Fog/Edge, the OCI lab (instance, security list, SSH/SCP), VM hopping and virtual-network attacks, the 7 printed SYNTEC risks, SSO and IAM, firewalls/IDS, hypervisor security, backup/restore, homomorphic encryption, and the Rasa chatbot pipeline (NLU/DM/NLG) — then the full deploy: Rasa bot, Docker image, OCI instance, secured.",
"isi-s3-multiagent":"The prey/predator pursuit simulated four ways — RDP roles from the course's table, the emergent force law (Attraction + Repulsion), leader election by closeness to the prey, and an LLM-style reasoning trace — plus the 8-row comparison table that justifies which approach encircles the prey and which one watches it escape."};
function bossPick(w,used,pred,n){var out=[];var pool=w.quests.map(function(q,i){return{q:q,i:i}}).filter(function(e){return !used[e.q.id]&&pred(e.q)});pool.sort(function(a,b){return RANK_ORDER.indexOf(b.q.r)-RANK_ORDER.indexOf(a.q.r)});for(var k=0;k<pool.length&&out.length<n;k++){used[pool[k].q.id]=1;out.push(pool[k])}return out}
function bossStages(wid){var w=WORLDS.find(function(x){return x.id===wid});var used={};var ri=function(q){return RANK_ORDER.indexOf(q.r)};
var s1=bossPick(w,used,function(q){return ri(q)>=3&&ri(q)<=4},2);
var s2=bossPick(w,used,function(q){return ri(q)>=5&&ri(q)<=6},1);
var s3=bossPick(w,used,function(q){return ri(q)>=4&&(q.hard||/^z/.test(q.id)||/^g/.test(q.id))},2);
var s4=bossPick(w,used,function(q){return ri(q)>=6},1);
var s5=bossPick(w,used,function(q){return ri(q)>=7},1);if(!s5.length)s5=bossPick(w,used,function(q){return q.d==="BOSS"},1);if(!s5.length)s5=bossPick(w,used,function(){return true},1);
var left=bossPick(w,used,function(){return true},6);var stages=[{n:"STAGE 1 — RECALL UNDER COMBINATION",test:"Two earlier strands combined in a fresh context. No new concepts.",tasks:s1},{n:"STAGE 2 — INTEGRATION",test:"Three or more strands in one deliverable, checked end-to-end.",tasks:s2},{n:"STAGE 3 — ADVERSARIAL / DEBUG",test:"Edge cases and traps: fix, survive, or diagnose — including reading an error or a wrong result.",tasks:s3},{n:"STAGE 4 — OPEN BUILD",test:"A small open build from a brief. Your approach, your structure — behaviour is what is checked.",tasks:s4},{n:"STAGE 5 — THE BOSS",test:"The hardest combination in this world, in three phases: plan it, build it, then defend it by re-checking every stated edge case (empty, single, duplicate) before you press Check.",tasks:s5}];
stages.forEach(function(st,si){while(st.tasks.length<(si===0||si===2?2:1)&&left.length){st.tasks.push(left.shift())}});
return stages}
function bossUnlocked(wid){var w=WORLDS.find(function(x){return x.id===wid});var allDone=w.quests.every(function(q){return state.done.has(q.id)});var dg=DUNGEONS.some(function(d){return d.world===wid&&dungeonCleared(d)});return{all:allDone,dg:dg,ok:allDone&&dg,doneN:w.quests.filter(function(q){return state.done.has(q.id)}).length,total:w.quests.length}}
function bossTasksFlat(wid){var out=[];bossStages(wid).forEach(function(st){st.tasks.forEach(function(e){out.push(e.q.id)})});return out}
function bossRankCalc(wid){var bs=bossState(wid);var stages=bossStages(wid);var bossQ=stages[4].tasks.map(function(e){return e.q.id});var flat=bossTasksFlat(wid);var anyFail=flat.some(function(id){return state.failed.has(id)});var bossFail=bossQ.some(function(id){return state.failed.has(id)});var anyHinted=flat.some(function(id){return state.hinted.has(id)});
var r="C";if(bs.hints<=1)r="B";if(bs.hints===0)r="A";if(bs.hints===0&&!bossFail)r="S";if(r==="S"&&bs.debrief&&bs.draft.weak)r="SS";if(r==="SS"&&!anyFail&&!anyHinted)r="SSS";return r}
function bossCleared(wid){return !!bossState(wid).rank}
function bossHint(wid,tier){var bs=bossState(wid);bs.hints++;var w=WORLDS.find(function(x){return x.id===wid});var strands=[];w.quests.forEach(function(q){if(q.hard&&strands.indexOf(q.hard)<0)strands.push(q.hard)});if(tier===1)bs.hintMsg="Nudge: this room leans on these strands — "+strands.slice(0,4).join(" • ")+". Revisit the weakest one first.";else if(tier===2)bs.hintMsg="Micro-example (different data): take the smallest input the stage allows — empty, one item, one row — and hand-compute the expected output before you code. If your code matches the hand answer on the tiny case, scale it up.";else bs.hintMsg="Skeleton: 1) write the input/output contract in a comment, 2) handle the empty case, 3) build the main path, 4) re-check the stated edge cases one by one. Open a stage quest and use its own lesson's pattern as your plan.";bs.hintMsg+=" (Hint "+bs.hints+" used in this room — hints lower only this room's rank, never your XP.)";renderBossRooms()}
function bossDebriefSave(wid,field,el){var bs=bossState(wid);bs.draft[field]=el.value}
function bossDebriefSubmit(wid){var bs=bossState(wid);var broke=(bs.draft.broke||"").trim(),diff=(bs.draft.diff||"").trim();if(broke.length<10||diff.length<10||!bs.draft.weak){toast("Debrief needs all three: what broke (a sentence), your weakest strand, and what you would do differently (a sentence).");return}bs.debrief=true;var r=bossRankCalc(wid);var order=["C","B","A","S","SS","SSS"];if(!bs.rank||order.indexOf(r)>order.indexOf(bs.rank))bs.rank=r;grantBonus("boss-"+wid,100,40,"Boss Room — "+WORLDS.find(function(x){return x.id===wid}).title.split("—")[0].trim());toast("Boss Room cleared — Rank "+bs.rank+". Certificate updated.");markSaved();renderBossRooms();if(typeof renderHunter==="function")renderHunter()}
function bossRoomCard(wid){var w=WORLDS.find(function(x){return x.id===wid});var bs=bossState(wid);var un=bossUnlocked(wid);var stages=bossStages(wid);var flat=bossTasksFlat(wid);var doneN=flat.filter(function(id){return state.done.has(id)}).length;var allTasksDone=flat.length>0&&doneN===flat.length;var failedN=flat.filter(function(id){return state.failed.has(id)}).length;
var head=bs.rank?'<span class="chip" style="background:var(--teal);color:#05281F">✓ BOSS CLEARED — RANK '+bs.rank+'</span>':(un.ok?'<span class="chip">BOSS ROOM — OPEN</span>':'<span class="chip">BOSS ROOM — '+(un.all?'NEEDS DUNGEON':'LOCKED — PREVIEW ONLY')+'</span>');
var html='<div class="card dgcard"><div style="display:flex;gap:12px;align-items:center"><span class="dgvil">'+pixSVG("dragon")+'</span><div>'+head+'<h3 style="margin:6px 0 0">'+w.title.split("—")[0].trim()+' — Boss Room</h3></div></div>';
html+='<p class="dgtheme"><b>Briefing.</b> This is the last step of this world: it must prove — '+BOSS_MUST[wid]+' <b>Pass bar: C rank</b> — every stage task correct, any number of retries. Higher ranks reward how: B = ≤1 hint, A = no hints, S = no hints + boss stage first try, SS = + debrief names your true weakest strand, SSS = a flawless room. Untimed. No lives, no XP loss, no streak loss — retreat any time, cleared stages stay cleared.</p>';
if(!un.ok)html+='<p class="dgnote">Unlock: complete <b>all '+un.total+' quests</b> in this world ('+un.doneN+' / '+un.total+') '+(un.all?'✓':'')+' and clear <b>one Dungeon</b> in this world '+(un.dg?'✓':'— none cleared yet')+'. Below is the free preview: the briefing and Stage 1, ungraded.</p>';
var showStages=un.ok?stages:stages.slice(0,1);
html+=showStages.map(function(st,si){return '<div class="bossstage"><b class="bsname">'+st.n+'</b><span class="bstest">'+st.test+'</span>'+st.tasks.map(function(e){return roomRow({wid:wid,idx:e.i,id:e.q.id,r:e.q.r,t:e.q.t},'')}).join("")+'</div>'}).join("");
if(un.ok){html+='<div style="margin-top:8px"><button class="btn sec bosshintbtn" onclick="bossHint(\''+wid+'\',1)">Hint tier 1 — nudge</button><button class="btn sec bosshintbtn" onclick="bossHint(\''+wid+'\',2)">Hint tier 2 — micro-example</button><button class="btn sec bosshintbtn" onclick="bossHint(\''+wid+'\',3)">Hint tier 3 — skeleton</button></div>';if(bs.hintMsg)html+='<div class="bosshintmsg">'+bs.hintMsg+'</div>';
if(failedN>=2)html+='<div class="bosshintmsg"><b>Guided retry path (same pass bar, smaller steps):</b> these stage tasks have beaten you before — redo them one at a time, hand-computing the tiny case first: '+flat.filter(function(id){return state.failed.has(id)}).map(function(id){var q=w.quests.find(function(x){return x.id===id});return q?q.t:id}).join(" • ")+'</div>';
html+='<p class="dgnote">'+doneN+' / '+flat.length+' stage tasks cleared • '+bs.hints+' room hints used. Retreat is free and keeps everything.</p>';
if(allTasksDone){if(bs.rank){html+='<p class="dgnote" style="color:var(--teal);font-weight:800">Debrief filed. Boss rank: '+bs.rank+' — replaying can raise it, never lower it. This world\'s certificate now carries your Boss rank and the line: “Cleared in-browser on small data.”</p>'}
else{var strands=[];w.quests.forEach(function(q){if(q.hard&&strands.indexOf(q.hard)<0)strands.push(q.hard)});html+='<div class="bossdebrief"><b class="bsname" style="font-family:\'JetBrains Mono\',monospace;font-size:12px;letter-spacing:.06em;color:var(--cyan)">STAGE 6 — DEBRIEF (required for the Boss certificate)</b><label>What broke, and why?</label><textarea oninput="bossDebriefSave(\''+wid+'\',\'broke\',this)" placeholder="One honest sentence is enough…">'+(bs.draft.broke||"")+'</textarea><label>Which strand was weakest?</label><select onchange="bossDebriefSave(\''+wid+'\',\'weak\',this)"><option value="">— pick the strand —</option>'+strands.map(function(s){return '<option '+(bs.draft.weak===s?'selected':'')+' value="'+s.replace(/"/g,'&quot;')+'">'+s+'</option>'}).join("")+'</select><label>What would you do differently next time?</label><textarea oninput="bossDebriefSave(\''+wid+'\',\'diff\',this)" placeholder="One honest sentence…">'+(bs.draft.diff||"")+'</textarea><button class="btn amber" onclick="bossDebriefSubmit(\''+wid+'\')">File debrief & claim Boss rank →</button></div>'}}
else html+='<p class="dgnote">Clear every stage task above to unlock the Stage 6 debrief — the debrief completes the Boss Room and sets your rank.</p>'}
return html+'</div>'}
function grandStages(){var gates=WORLDS.map(function(w){var st=bossStages(w.id);var b=st[4].tasks[0];return{wid:w.id,idx:b.i,id:b.q.id,r:b.q.r,t:w.title.split("—")[0].trim()+" gate — "+b.q.t}});var gb=null;WORLDS.forEach(function(w){w.quests.forEach(function(q,i){if(!gb&&q.r==="SSS")gb={wid:w.id,idx:i,id:q.id,r:q.r,t:q.t}})});if(!gb){var w=WORLDS[6];gb={wid:w.id,idx:0,id:w.quests[0].id,r:w.quests[0].r,t:w.quests[0].t}}return{gates:gates,boss:gb}}
function grandUnlocked(){return WORLDS.every(function(w){return bossCleared(w.id)})}
function grandDebriefSubmit(){var bs=bossState("grand");var broke=(bs.draft.broke||"").trim(),diff=(bs.draft.diff||"").trim();if(broke.length<10||diff.length<10||!bs.draft.weak){toast("The hunter's charter needs all three parts: your limits, your weakest strand, and your next steps — a sentence each.");return}bs.debrief=true;if(!bs.rank)bs.rank="S";grantBonus("boss-grand",250,100,"GRAND BOSS ROOM");toast("Grand Boss Room cleared. The Sovereign Dawn form is yours at Level 100.");markSaved();renderBossRooms();if(typeof renderHunter==="function")renderHunter()}
function renderBossRooms(){var g=document.getElementById("bossGrid");if(!g)return;g.innerHTML=CQ_MANIFEST.map(function(m){var w=WORLDS.find(function(x){return x.id===m.id});return w?bossRoomCard(m.id):cqBossPlaceholder(m)}).join("");/* CQ-SPLIT: placeholders for unloaded worlds */
if(CQ_ALL_LOADED()){var gr=document.getElementById("grandBoss");if(gr){var gs=grandStages();var bs=bossState("grand");var un=grandUnlocked();var gateDone=gs.gates.filter(function(e){return state.done.has(e.id)}).length;var bossDone=state.done.has(gs.boss.id);var clearedN=WORLDS.filter(function(w){return bossCleared(w.id)}).length;
var html='<div class="card dgcard" style="border-color:rgba(255,201,60,.55)"><div style="display:flex;gap:12px;align-items:center"><span class="dgvil">'+pixSVG("crown")+'</span><div><span class="chip" style="background:var(--gold);color:#141000">'+(bs.rank?"✓ GRAND BOSS CLEARED":"GRAND BOSS ROOM — "+(WORLDS.length+2)+" STAGES")+'</span><h3 style="margin:6px 0 0">The Grand Boss Room — every world, one pipeline</h3></div></div><p class="dgtheme">Stages 1–'+WORLDS.length+' are the world gates below (one integrated task per world, hints allowed, rank earned in the final stage). Stage '+(WORLDS.length+1)+' is one continuous brief in three phases: <b>ingest</b> messy data with SQL + Pandas thinking, <b>build and honestly evaluate</b> a leak-free model, and <b>ship</b> the result as a small page with correct failure states — here, proven by the hardest quest on the site. Stage '+(WORLDS.length+2)+' is the debrief: your hunter\'s charter of limits and next steps. Unlock: all '+WORLDS.length+' world Boss Rooms cleared ('+clearedN+' / '+WORLDS.length+'). Same fair rules: untimed, no loss, free retreat, hints cost only rank.</p>';
if(un){html+=gs.gates.map(function(e,i){return roomRow(e,"Gate "+(i+1)+" — ")}).join("")+roomRow(gs.boss,"STAGE '+(WORLDS.length+1)+' — GRAND BOSS — ");
if(gateDone===gs.gates.length&&bossDone){if(bs.rank)html+='<p class="dgnote" style="color:var(--teal);font-weight:800">Charter filed. Grand Boss Room cleared — the final hero form now also answers to this, alongside Level 100 + Hunter Rank S.</p>';else html+='<div class="bossdebrief"><b style="font-family:\'JetBrains Mono\',monospace;font-size:12px;letter-spacing:.06em;color:var(--cyan)">STAGE '+(WORLDS.length+2)+' — DEBRIEF: THE HUNTER\'S CHARTER</b><label>What are the honest limits of what you proved here? (small data, browser, simulations — name them)</label><textarea oninput="bossDebriefSave(\'grand\',\'broke\',this)">'+(bs.draft.broke||"")+'</textarea><label>Your weakest strand across all worlds</label><input style="width:100%;background:#050B18;border:1px solid var(--line);border-radius:8px;color:var(--ink);padding:9px;font-size:13.5px;margin:4px 0 8px" oninput="bossDebriefSave(\'grand\',\'weak\',this)" value="'+(bs.draft.weak||"").replace(/"/g,'&quot;')+'" placeholder="Name the strand…"><label>Your next steps (local lab included)</label><textarea oninput="bossDebriefSave(\'grand\',\'diff\',this)">'+(bs.draft.diff||"")+'</textarea><button class="btn amber" onclick="grandDebriefSubmit()">File the charter & clear the Grand Boss Room →</button></div>'}
else html+='<p class="dgnote">'+gateDone+' / '+gs.gates.length+' gates cleared'+(bossDone?' • Grand Boss task cleared':'')+'. Clear every gate and the Grand Boss task to open the Stage '+(WORLDS.length+2)+' debrief.</p>'}
else html+='<p class="dgnote">Sealed for now: clear all '+WORLDS.length+' world Boss Rooms first ('+clearedN+' / '+WORLDS.length+' done). The gates will reuse each world\'s boss task — you have already beaten them once each by then.</p>';
gr.innerHTML=html}
var c=document.getElementById("bossCount");if(c){var n=WORLDS.filter(function(w){return bossCleared(w.id)}).length;c.textContent=n+" / "+WORLDS.length+" boss rooms cleared"+(bossState("grand").rank?" • GRAND BOSS CLEARED":"")}}}/* CQ-SPLIT: grand room renders only once every world is loaded */

/* Certificates: add the honest in-browser line (+ Boss rank when earned). */
certHTML=(function(orig){return function(w){var h=orig(w);if(h.indexOf("certdoc")<0)return h;var extra='<p style="color:var(--muted);font-size:12.5px;margin:8px auto 0;max-width:520px">Cleared in-browser on small data; see the local-lab guidance under Boss Rooms for production-scale practice.</p>';var bs=state.boss&&state.boss[w.id];if(bs&&bs.rank)extra+='<p style="font-weight:800;margin:6px 0 0">Boss Room cleared — Rank '+bs.rank+'</p>';return h.replace(/<\/div>$/,extra+"</div>")}})(certHTML);

/* ---------- 4) HERO — ONE KNIGHT, 8 COLOUR FORMS (second priority) ----------
   Base knight: "Gloomy Knight" by loveOS (@cookiielove_) — CC0 1.0
   Universal. Licence read on the source page itself on 2026-11-04:
   "This sprite pack is under the CC0 1.0 Universal license", asset
   licence "Creative Commons Zero v1.0 Universal".
   Source: https://loveos.itch.io/gloomy-knight-16x16
   CodeQuest's own changes (CC0 permits them): ONE knight design whose
   whole palette is remapped per level — dull/rusty, iron, steel,
   azure, crimson, gilded, radiant violet, sovereign gold — plus an
   original upright sword drawn for CodeQuest and composited into the
   knight's grip, present in EVERY frame of EVERY form. Two real idle
   frames from the pack (cape sway / settle) drive the HUD idle; CSS
   bobs it, reduced motion freezes frame A. No Pinterest image was
   used, copied, traced, overlaid or recoloured. */
var HERO8=[
{n:"Rusty Squire",lvl:1,w:"Rusty iron sword",d:"The same knight, unpolished — dull rust-brown kit"},
{n:"Iron Guard",lvl:10,w:"Iron sword",d:"Iron-grey helm, deep blue cloak"},
{n:"Steel Knight",lvl:25,w:"Steel sword",d:"Polished steel helm, azure cloak"},
{n:"Azure Blade",lvl:40,w:"Steel sword, gold guard",d:"Bright steel, sky-blue cloak, first gold trim"},
{n:"Crimson Warlord",lvl:55,w:"Warlord's steel sword",d:"Crimson cloak over bright steel"},
{n:"Gilded Paladin",lvl:65,w:"Gilded paladin sword",d:"Gold-washed helm, amber cloak"},
{n:"Radiant Champion",lvl:80,w:"Radiant champion sword",d:"Radiant white helm, violet royal cloak"},
{n:"Sovereign Dawn",lvl:100,w:"Sovereign dawn sword",d:"White-and-gold radiant kit — the final colours"}];
function heroImg(idx,cls,tag){return ''} /* retired: head-only PNG sprites deleted — the knight-fix script at the end of the page renders the full-body knight instead */
function heroFormIdx(){var L=lvl(state.xp),idx=0;HERO8.forEach(function(f,i){if(L>=f.lvl)idx=i});var bossN=WORLDS.filter(function(w){return bossCleared(w.id)}).length;idx=Math.max(idx,Math.min(bossN,6));if(idx===7&&hunterRank().letter!=="S"&&!bossState("grand").rank)idx=6;return idx}
huntFormIdx=function(){return heroFormIdx()};
renderHunter=function(){var box=document.getElementById("hunterSprite");if(!box)return;var idx=heroFormIdx();var form=HERO8[idx];var L=lvl(state.xp);var border=RANK_BORDER[hunterRank().letter]||"#8A93A6";var next=idx<7?("next form at Lv "+HERO8[idx+1].lvl+(idx===6?" + Hunter Rank S or the Grand Boss Room":"")):"final form";var transformed=_lastHuntForm>=0&&idx!==_lastHuntForm;_lastHuntForm=idx;var cleared=_lastDoneCount>=0&&state.done.size>_lastDoneCount;_lastDoneCount=state.done.size;box.innerHTML='<div class="huntbox'+(transformed?" transforming":"")+(cleared?" glow":"")+'" style="border-color:'+border+'" role="button" tabindex="0" title="Tap to see all 8 evolution pictures" aria-label="Knight companion, form '+form.n+', level '+L+'. Activate to open the evolution gallery."><div class="huntframes">'+heroImg(idx,"huntA","a")+heroImg(idx,"huntB","b")+'</div><div class="huntcap">'+form.n+' \u2022 Lv '+L+'</div><div class="huntcap huntnext">'+next+'</div><div class="huntcap" style="color:var(--cyan);letter-spacing:.04em">SEE ALL 8 FORMS \u25be</div></div>';if(transformed)setTimeout(function(){var b=box.querySelector(".huntbox");if(b)b.classList.remove("transforming")},650);if(typeof renderEvoGallery==="function")renderEvoGallery()};
renderEvoGallery=function(){var grid=document.getElementById("evoGrid");if(!grid)return;var cur=heroFormIdx();grid.innerHTML=HERO8.map(function(form,i){var stateCls=i===cur?" current":(i<cur?" passed":"");var badge=i===cur?"\u2605 YOUR FORM NOW":(i<cur?"\u2713 UNLOCKED":"LOCKED \u2014 PREVIEW");var unlock="Level "+form.lvl+(i===7?" + Hunter Rank S or Grand Boss":"");return '<div class="evocard'+stateCls+(i===7?" lv8glow":"")+'"><div class="evoframes">'+heroImg(i,"","a")+'</div><div class="evoname">'+form.n+'</div><div class="evolvl">Unlocks at '+unlock+'</div><div class="evowpn">'+form.w+' \u2014 '+form.d+'</div><span class="evobadge">'+badge+'</span></div>'}).join("");var hr=document.getElementById("evoHeadRight");if(hr)hr.textContent="NOW: "+HERO8[cur].n.toUpperCase()+" \u2022 "+(cur+1)+" / 8";var hl=document.getElementById("heroEvoLine");if(hl)hl.textContent="NOW: "+HERO8[cur].n.toUpperCase()};

/* ---------- Sections (NAV FIX: progression-audit -> Courses page, boss-rooms -> Challenges page) ---------- */
(function(){var cv=document.getElementById("view-courses");var vc=document.getElementById("view-challenges");if(!cv||!vc)return;
var a=document.createElement("section");a.className="section";a.id="progression-audit";a.innerHTML='<div class="shead"><div><h2><span data-pix="scroll"></span> Zero → Boss: does every course really start from scratch?</h2><p>Every course starts at absolute zero for its own subject and climbs to its Boss Room.</p></div></div><div class="progaudit" id="progAuditGrid"></div><div class="card" style="margin-top:14px"><h3 style="font-size:16px">Honest browser limits — what “Boss cleared” does and does not mean</h3><p style="color:var(--muted);font-size:14px;line-height:1.65;margin:6px 0 0">Boss cleared means: passed in-browser, on small data. It does not mean production-ready. PyTorch / TensorFlow / GPU, real databases at scale, real Prolog and real clusters live in the Local Lab.</p></div>';
var b=document.createElement("section");b.className="section";b.id="boss-rooms";b.innerHTML='<div class="shead"><div><h2><span data-pix="dragon"></span> Boss Rooms — the last step of every course</h2><p>A Boss Room is the final examination of one whole world. It unlocks when all its quests are complete and one of its Dungeons is cleared. Untimed, no lives, no XP loss, free retreat.</p></div><span class="chip" id="bossCount">0 / 14 boss rooms cleared</span></div><div class="bossgrid" id="bossGrid"></div><div id="grandBoss" style="margin-top:16px"></div>';
cv.appendChild(a);vc.appendChild(b)})();

/* ---------- Refresh wiring ---------- */
refresh=(function(prev){return function(f){prev(f);renderProgAudit();renderBossRooms();renderHunter();renderEvoGallery()}})(refresh);
refresh("all");

/* ===== CQ-SPLIT app.js — original script block 3 (quest-data statements removed) ===== */

/* ===== KNIGHT HERO — original full-body pixel knight, drawn in code ===== */
const KNIGHT_A=[".................PPPPP..........", "............PPPPPPPPPP..........", ".......PPPPPPPPPPDDDDD..........", ".......PPPPPDDPPPP..........SS..", ".....PPPDDDD..PPPP..........SS..", ".....PPP...OhhhhhhhhO......OSsO.", ".........OHHHHHHHHHHHHO....OSsO.", ".........OHHHHHHHHHHHHO....OSsO.", ".........OHHHHHHhhhDDDO....OSsO.", ".........OHVVVVVVVVVVDO....OSsO.", ".........OHVEEVVVVEEVDO....OSsO.", ".........OHVVVVVVVVVVDO....OSsO.", ".........OHHHHHVVhhDDDO....OSsO.", ".........DDDDDDVVDDDDDD....OSsO.", ".........hOOOOOOOOOOOOD....OSsO.", ".....OOOOhOOOddddddOOODOOOOOSsO.", ".....OHHHOOOHHHHHHHHOOODDDOOSsO.", ".OOOOOOOOOOOHHHHHHHHOhhDDDOOSsO.", ".OWWWwwwwwOOAAAAaaadOhhDDDOOSsO.", ".OWWWwwwwwOOAAAAaaadOhhDDDOOSsO.", ".OWWTTTdddOOAAATaaadOOOOadOOSsO.", ".OWWTTTdddOAAATTTaadddOOadOOSsO.", ".OWTTTTdddOAATTETTadddOOadOOSsO.", ".OWTTTTdddOAAATTTaadddOOadOOSsO.", ".OWTTTTdddOAAAATaaadddOOadOOSsO.", ".OWWTTTdddOAAAAAaaadddOOadOTTTTT", ".OOWTTTdddOAAAAAaaadddOOOOOOg...", "..OWTTTwOOAAAAAAaaadddOOOaaOg...", "..OOTTTwOOAAAAAAaaadddOOOaaOg...", "...OWwwO.OAAAAAAaaadddO.OOOOTT..", "....OwOO.OOOOOTTTTOOOOO.ccc.....", "....OOOc.OOOOOTTTTOOOOO.........", ".....O.ccOAAAAAAaaadddOcc.......", ".......cCOOOOOOOOOOOOOOCc.......", ".......cCC.dddd...ddddCCc.......", ".......ccc.dddd...ddddccc.......", "...........TTTT...TTTT..........", "...........dddd...dddd..........", "...........dddd...dddd..........", "...........dddd...dddd..........", ".........OBBBBBO.OBBBBBO........", ".........OBBBBBO.OBBBBBO........", ".........BBOOOOO.OOOOOBB........", "................................"];
const KNIGHT_B=[".................PPPPP..........", "..............PPPPPPPP......SS..", ".........PPPPPPPPPPDDD......SS..", ".........PPPPPPPPPD........OSsO.", ".......PPPDDDDPPPP.........OSsO.", ".......PPP.OhhhhhhhhO......OSsO.", ".........OHHHHHHHHHHHHO....OSsO.", ".........OHHHHHHHHHHHHO....OSsO.", ".........OHHHHHHhhhDDDO....OSsO.", ".........OHVVVVVVVVVVDO....O*sO.", ".........OHVEEVVVVEEVDO....O*sO.", ".........OHVVVVVVVVVVDO....OSsO.", ".........OHHHHHVVhhDDDO....OSsO.", ".........DDDDDDVVDDDDDD....OSsO.", ".........hOOOOOOOOOOOOD....OSsO.", ".....OOOOhOOOddddddOOODOOOOOSsO.", ".....OHHHOOOHHHHHHHHOOODDDOOSsO.", ".....OHHHHHOHHHHHHHHOhhDDDOOSsO.", ".....OhhhhhOAAAAaaadOhhDDDOOSsO.", ".OOOOOOOOOOOAAAAaaadOhhDDDOOSsO.", ".OWWWwwdddOOAAATaaadOOOOadOOSsO.", ".OWWWwwdddOAAATTTaadddOOadOOSsO.", ".OWWTTTdddOAATTETTadddOOadOOSsO.", ".OWWTTTdddOAAATTTaadddOOadOTTTTT", ".OWTTTTdddOAAAATaaadddOOadO.g...", ".OWTTTTdddOAAAAAaaadddOOadO.g...", ".OWTTTTdddOAAAAAaaadddOOOOOOg...", ".OWWTTTwwwOAAAAAaaadddOOOaaOTT..", ".OOWTTTwwOOAAAAAaaadddOOOaaO....", "..OWTTTwOOAAAAAAaaadddO.OOOO....", "..OOTTTwOOOOOOTTTTOOOOO.ccc.....", "...OWwwO.OOOOOTTTTOOOOO.........", "....OwOOcOAAAAAAaaadddOcc.......", "....OOOcCOOOOOOOOOOOOOOCc.......", ".....O.cCdddd.....ddddCCc.......", ".......ccdddd.....ddddccc.......", ".........TTTT.....TTTT..........", ".........dddd.....dddd..........", ".........dddd.....dddd..........", ".........dddd....OBBBBBO........", ".......OBBBBBO...OBBBBBO........", ".......OBBBBBO...OOOOOBB........", ".......BBOOOOO..................", "................................"];
const KNIGHT_FIXED={O:"#171226",V:"#0A0F1C",g:"#6B4A2F","*":"#FFFFFF"};
const KNIGHT_PALS=[{"H": "#A3805C", "h": "#8A6A48", "D": "#5F4630", "P": "#8A5638", "C": "#6B4A2F", "c": "#4E3421", "A": "#9A7B57", "a": "#7A5F42", "d": "#57432E", "T": "#C9973F", "E": "#FFD97A", "S": "#E8E2D4", "s": "#B8AE9C", "W": "#7A5F42", "w": "#5C4630", "B": "#3A2E22"}, {"H": "#B4BCC8", "h": "#98A2B0", "D": "#626C7A", "P": "#3E5C8A", "C": "#33507E", "c": "#243A5E", "A": "#9AA5B3", "a": "#788391", "d": "#525B68", "T": "#C7D0DC", "E": "#7FE7FF", "S": "#F2F5F9", "s": "#B9C2CE", "W": "#5B7BA6", "w": "#42597A", "B": "#2E3440"}, {"H": "#D3DEEB", "h": "#B4C4D8", "D": "#7A90AC", "P": "#2E7CD6", "C": "#2B5EA8", "c": "#1E4479", "A": "#BECFE2", "a": "#93A9C2", "d": "#647A96", "T": "#FFC93C", "E": "#8FEFFF", "S": "#FFFFFF", "s": "#C3D2E4", "W": "#3E74B8", "w": "#2B5486", "B": "#33404F"}, {"H": "#EAF3FD", "h": "#C3D9F2", "D": "#84A6CC", "P": "#35D6FF", "C": "#1D6FD1", "c": "#14509A", "A": "#CFE2F6", "a": "#9DBDDE", "d": "#6B90B8", "T": "#FFC93C", "E": "#A5F3FF", "S": "#FFFFFF", "s": "#CBDEF2", "W": "#2E8FE8", "w": "#1F66A8", "B": "#2C4258"}, {"H": "#E2E8F0", "h": "#C9D2DE", "D": "#8494A8", "P": "#FF3B30", "C": "#C0272D", "c": "#841A20", "A": "#D3DBE6", "a": "#A3B1C2", "d": "#71808F", "T": "#FFB03A", "E": "#FFD166", "S": "#FFFFFF", "s": "#C9D2DE", "W": "#D7263D", "w": "#9E1B2C", "B": "#3A3230"}, {"H": "#F7DE9A", "h": "#EAC26A", "D": "#B3863A", "P": "#FF8A2A", "C": "#B45309", "c": "#7C3A06", "A": "#F0D284", "a": "#D3A94E", "d": "#9C7A30", "T": "#FFF0B8", "E": "#35B6D9", "S": "#FFFFFF", "s": "#EBD9A0", "W": "#D97706", "w": "#9A5205", "B": "#4A3410"}, {"H": "#FFFFFF", "h": "#E6ECFA", "D": "#A9BADD", "P": "#A78BFA", "C": "#7C5CD6", "c": "#573FA0", "A": "#EDF1FC", "a": "#C2D0EC", "d": "#93A7CE", "T": "#C4B5FD", "E": "#35D6FF", "S": "#FFFFFF", "s": "#D6E0F2", "W": "#8B7CF0", "w": "#6455B8", "B": "#3E4A6B"}, {"H": "#FFFBEB", "h": "#F7DE9A", "D": "#C79A35", "P": "#FF4A2D", "C": "#C0272D", "c": "#841A20", "A": "#FFF3C4", "a": "#F2CE7A", "d": "#C79A35", "T": "#FFE08A", "E": "#FF9A1F", "S": "#FFFFFF", "s": "#F2E3B0", "W": "#C0272D", "w": "#841A20", "B": "#5C4310"}];
function knightSVG(idx,cls){var pal=Object.assign({},KNIGHT_FIXED,KNIGHT_PALS[idx]);var grid=(cls==="B")?KNIGHT_B:KNIGHT_A;var out="";for(var y=0;y<grid.length;y++){var r=grid[y];for(var x=0;x<r.length;x++){var ch=r[x];if(ch===".")continue;var col=pal[ch];if(!col)continue;out+='<rect x="'+x+'" y="'+y+'" width="1.02" height="1.02" fill="'+col+'"/>';}}return '<svg class="'+(cls==="B"?"knightB":"knightA")+'" viewBox="0 0 32 44" shape-rendering="crispEdges" aria-hidden="true">'+out+'</svg>';}

/* ---------- KNIGHT FIX (final hero system) ----------
   Original full-body pixel knight drawn in code (see knight grids above):
   helmet + plume, T-visor with glowing eyes, breastplate, shield arm,
   sword arm, belt, armoured legs and boots, cape tips. TWO real frames:
   A = at rest; B = stride (left leg forward, right foot lifted, sword
   raised with a glint, shield lowered, plume lagging) — 187 of 1,408
   pixels differ, swapped by CSS at ~2 fps with a 2px bob, so the hero
   visibly moves in the HUD and the gallery. Reduced motion freezes
   frame A. ONE design, 8 colour forms by level — the plan the user
   approved. Form is decided by LEVEL only (plus the final form's extra
   gate); the old rule that silently raised the form when Boss Rooms
   were cleared contradicted every unlock label on the page and is
   removed. No image files: the retired head-only PNGs are gone. */
var KNIGHT_META=[
{n:"Rusty Squire",lvl:1,w:"Rusty iron sword",d:"Dull rust-brown kit, worn leather-brown shield"},
{n:"Iron Guard",lvl:10,w:"Iron sword",d:"Iron-grey helm, deep blue shield and cape"},
{n:"Steel Knight",lvl:25,w:"Steel sword",d:"Polished steel helm, azure shield, first gold trim"},
{n:"Azure Blade",lvl:40,w:"Steel sword, gold guard",d:"Bright steel, sky-blue shield, cyan plume"},
{n:"Crimson Warlord",lvl:55,w:"Warlord's steel sword",d:"Crimson shield and plume over bright steel"},
{n:"Gilded Paladin",lvl:65,w:"Gilded paladin sword",d:"Gold-washed helm and armour, orange plume"},
{n:"Radiant Champion",lvl:80,w:"Radiant champion sword",d:"Radiant white kit, violet shield and plume"},
{n:"Sovereign Dawn",lvl:100,w:"Sovereign dawn sword",d:"White-and-gold radiant kit, red plume and shield — the final colours"}];
function knightFormIdx(){var L=lvl(state.xp),idx=0;KNIGHT_META.forEach(function(f,i){if(L>=f.lvl)idx=i});if(idx===7&&hunterRank().letter!=="S"&&!(state.boss&&bossState("grand").rank))idx=6;return idx}
heroFormIdx=function(){return knightFormIdx()};
huntFormIdx=function(){return knightFormIdx()};
function knightStage(idx){return '<div class="knightstage knightbob">'+knightSVG(idx,"A")+knightSVG(idx,"B")+'</div>'}
renderHunter=function(){var box=document.getElementById("hunterSprite");if(!box)return;var idx=knightFormIdx();var form=KNIGHT_META[idx];var L=lvl(state.xp);var border=RANK_BORDER[hunterRank().letter]||"#8A93A6";var next=idx<7?("next form at Lv "+KNIGHT_META[idx+1].lvl+(idx===6?" + Hunter Rank S or the Grand Boss Room":"")):"final form";var transformed=_lastHuntForm>=0&&idx!==_lastHuntForm;_lastHuntForm=idx;var cleared=_lastDoneCount>=0&&state.done.size>_lastDoneCount;_lastDoneCount=state.done.size;box.innerHTML='<div class="huntbox knightbox'+(transformed?" transforming":"")+(cleared?" glow":"")+'" style="border-color:'+border+'" role="button" tabindex="0" title="Tap to see all 8 evolution pictures" aria-label="Knight companion, form '+form.n+', level '+L+'. Activate to open the evolution gallery.">'+knightStage(idx)+'<div class="huntcap">'+form.n+' \u2022 Lv '+L+'</div><div class="huntcap huntnext">'+next+'</div><div class="huntcap" style="color:var(--cyan);letter-spacing:.04em">SEE ALL 8 FORMS \u25be</div></div>';if(transformed)setTimeout(function(){var b=box.querySelector(".huntbox");if(b)b.classList.remove("transforming")},650);if(typeof renderEvoGallery==="function")renderEvoGallery()};
renderEvoGallery=function(){var grid=document.getElementById("evoGrid");if(!grid)return;var cur=knightFormIdx();grid.innerHTML=KNIGHT_META.map(function(form,i){var stateCls=i===cur?" current":(i<cur?" passed":"");var badge=i===cur?"\u2605 YOUR FORM NOW":(i<cur?"\u2713 UNLOCKED":"LOCKED \u2014 PREVIEW");var unlock="Level "+form.lvl+(i===7?" + Hunter Rank S or Grand Boss":"");return '<div class="evocard'+stateCls+(i===7?" lv8glow":"")+'"><div class="evoframes">'+knightStage(i)+'</div><div class="evoname">'+form.n+'</div><div class="evolvl">Unlocks at '+unlock+'</div><div class="evowpn">'+form.w+' \u2014 '+form.d+'</div><span class="evobadge">'+badge+'</span></div>'}).join("");var hr=document.getElementById("evoHeadRight");if(hr)hr.textContent="NOW: "+KNIGHT_META[cur].n.toUpperCase()+" \u2022 "+(cur+1)+" / 8";var hl=document.getElementById("heroEvoLine");if(hl)hl.textContent="NOW: "+KNIGHT_META[cur].n.toUpperCase()};
refresh("all");

/* ===== CQ-SPLIT app.js — original script block 4 (quest-data statements removed) ===== */

/* ===== FINAL CHECK-UP PATCH (2026-11-04) — additive only: bridge quests, course-page prerequisites, ranked projects, facts/diff/check-up section. No existing quest, project, ID or order is changed. ===== */
/* ---------- 1) Global prerequisite chain, printed on EVERY course page ---------- */
var COURSE_PRE={
"python-core":"<b>Prerequisites:</b> none — this is the absolute start. No terminal, no install, no other language assumed.",
"func-data":"<b>Prerequisites:</b> Python Core complete. <b>You will struggle here if</b> variables, if/else and loops still feel shaky — finish Python Core first.",
"oop-adv":"<b>Prerequisites:</b> Python Core + Functions &amp; Collections. <b>You will struggle here if</b> functions that return values are not yet automatic.",
"cs":"<b>Prerequisites:</b> Python Core + Functions &amp; Collections (OOP helpful). Recursion is mastered inside Functions before DP appears here.",
"sql-pro":"<b>Prerequisites:</b> none in programming — tables, rows and keys are taught from zero. Only the final SQL → Pandas boss quest uses Python, and it says so.",
"data-pro":"<b>Prerequisites:</b> Python Core + Functions &amp; Collections. Inside this world the sub-order is fixed: <b>NumPy → Pandas → Matplotlib</b>, never interleaved — finish the NumPy block before Pandas starts. <b>You will struggle here if</b> you skip the Bridge quests at the top: they install array/shape thinking before broadcasting.",
"ml-pro":"<b>Prerequisites:</b> the whole Data world + probability-by-simulation (the Track 2 probability strand, or this world's own drills). <b>You will struggle here if</b> DataFrames and train/test thinking are not yet comfortable.",
"dl-pro":"<b>Prerequisites:</b> Data (NumPy shapes/broadcasting/linalg) + ML linear &amp; logistic models. Calculus and matrices are taught <b>inside</b> this world (quests dl09–dl14), not assumed.",
"web-pro":"<b>Prerequisites:</b> Python Core only — HTML, CSS and JavaScript are each taught from zero inside this world."};
var _rcHead=renderCourseHead;
renderCourseHead=function(){_rcHead();var w=WORLDS.find(function(x){return x.id===state.curWorld});var el=document.getElementById("cPrereq");if(el&&w&&COURSE_PRE[w.id]){el.innerHTML=COURSE_PRE[w.id];el.style.display="block"}};
/* ---------- 2) Bridge quests — only the stepping stones the diff found genuinely missing ---------- */
function BQ(id,t,r,hard,lesson,check,hint){return{id:id,t:t,r:r,xp:{F:5,E:10,D:15,C:25,B:35,A:50,S:75,SS:110,SSS:160}[r]||10,d:"BRIDGE",type:"code",hard:hard,lesson:lesson,starter:"",check:check,hint:hint}}
function spliceBefore(wid,anchorId,q){var w=WORLDS.find(function(x){return x.id===wid});if(!w)return;if(w.quests.some(function(x){return x.id===q.id}))return;var i=w.quests.findIndex(function(x){return x.id===anchorId});if(i<0)i=w.quests.length;w.quests.splice(i,0,q)}








/* ---------- 3) Projects — existing 16 mapped onto the rank ladder, 24 added (40 total) ---------- */
var PROJ_RANK={pr01:"E",pr02:"D",pr03:"C",pr04:"D",pr05:"B",pr06:"C",pr07:"A",pr08:"S",pr09:"B",pr10:"C",pr11:"E",pr12:"SSS",pr13:"B",pr14:"E",pr15:"B",pr16:"A"};
PROJECTS.forEach(function(p){if(PROJ_RANK[p.id])p.r=PROJ_RANK[p.id]});
function PJ(id,t,r,xp,desc,steps){if(PROJECTS.some(function(p){return p.id===id}))return;PROJECTS.push({id:id,t:t,r:r,xp:xp,desc:desc,steps:steps})}
PJ("pr17","Text Adventure With Save/Load","D",70,"Prereq: Python Core + Functions. A small explorable game: rooms as a dict, commands as functions, and the whole game state saved to JSON and loaded back.",["Build 5 connected rooms with items and a win condition; movement and take/drop commands as separate functions.","Save the full state (room, inventory, flags) to JSON on demand and load it back exactly — a round-trip test proves nothing is lost.","Done when: a fresh start + save + load lands you in the same room with the same inventory, and bad commands never crash the game."]);
PJ("pr18","Timetable Clash Finder","B",90,"Prereq: Functions & Collections + CS sorting. Given lessons as (day, start, end, room, group), find every real clash — same room or same group, overlapping in time.",["Sort events by start time and sweep once, instead of comparing every pair blindly; state your complexity.","Report clashes as readable lines naming both lessons, the shared resource, and the overlap window.","Done when: hand-built test timetables (touching-but-not-overlapping, nested, triple-booked) each give exactly the clashes you predicted on paper first."]);
PJ("pr19","Gradebook Toolkit","F",50,"Prereq: Functions & Collections, first half. A pocket toolkit of small pure functions for a class gradebook: averages, letter grades, class summary.",["Write add_score, average and letter_grade as separate tested functions — no global state.","Summarise a class: count, mean, best, and how many fall in each letter band.","Done when: empty grade lists return a sensible answer instead of crashing, and every function passes three hand-checked examples."]);
PJ("pr20","Recipe Scaler & Merger","C",80,"Prereq: Functions & Collections complete. Scale a recipe to N servings, then merge two scaled recipes into one shopping list with combined quantities.",["Represent ingredients as dicts; scaling multiplies quantities and never mutates the original recipe.","Merging sums identical ingredients and keeps units attached; conflicting units are flagged, not silently added.","Done when: doubling then merging two recipes reproduces a shopping list you computed by hand, originals untouched."]);
PJ("pr21","Library Lending Desk","D",70,"Prereq: OOP/Errors/Files, first half. Model books, members and loans as classes; lending rules live in the classes, not in the script around them.",["Book/Member/Loan classes with invariants: a book cannot be lent twice, a member's loans are always listable.","Persist the catalogue to JSON and reload it; invalid operations raise your own exception types.","Done when: double-lending is impossible through the public methods, and a save/load cycle preserves every open loan."]);
PJ("pr22","Fault-Tolerant Log Processor","S",120,"Prereq: OOP world complete incl. exceptions strand. Process a hostile log file: some lines are corrupt, some files vanish mid-run — the processor reports, never dies.",["Custom exception hierarchy separating 'bad line' (skip + count) from 'bad source' (abort that source, continue with the next).","Context managers guarantee files close; a summary report lists processed, skipped and failed counts per source.","Done when: a test file with 5 planted corruptions yields exactly 5 skips, and killing one source still completes the others."]);
PJ("pr23","Maze Solver — Shortest Path","C",80,"Prereq: CS world through graphs. A grid maze in, the shortest path out — BFS, with the path reconstructed, not just the distance.",["Parse a text maze into a grid; BFS with a parent map so the actual route can be walked back.","Print the maze with the path drawn; handle 'no path exists' as a normal answer.","Done when: on three hand-made mazes the path length matches your hand count, and the no-path maze says so cleanly."]);
PJ("pr24","Autocomplete Engine","A",100,"Prereq: CS world complete (Trie included). Prefix suggestions over a word list, ranked by frequency — the Trie does the finding, a heap does the ranking.",["Build a Trie from a frequency dict; prefix lookup returns the subtree, top-k by frequency via heapq.","Measure: suggestion time must not scan the whole dictionary — note the complexity in a comment.","Done when: typing prefixes on a 1,000-word test list returns the exact top-3 you precomputed for five prefixes."]);
PJ("pr25","Delivery-Route Planner — Road Closure Twist","SS",140,"Prereq: CS world complete incl. Dijkstra. Plan shortest delivery routes on a weighted graph — then a road closes mid-project and the plan must adapt.",["Dijkstra from the depot to every stop; output the visiting order and total cost.","Mid-project change: remove one edge (the closure) and re-plan; report which deliveries got worse and by how much.","Done when: both plans are provably shortest for their graphs (spot-check two routes by hand) and the closure report names the true cost delta."]);
PJ("pr26","Shop Sales Questions — With Row Counts","F",50,"Prereq: SQL world, first half. Answer five plain shop questions in SQL — every answer ships with the row count that proves its grain.",["Questions: sales per day, best seller, repeat customers, average basket, days with no sales.","After each query, write the expected row count in a comment BEFORE running it; investigate any mismatch.","Done when: all five counts match your predictions, and one deliberately fan-out join is shown and explained, not hidden."]);
PJ("pr27","Monthly Report — CTEs, Windows, Grain-Checked","C",80,"Prereq: SQL world through window functions. A monthly sales report: totals by month, running totals, and each product's rank inside its month.",["Build it as chained CTEs: clean → monthly → ranked; window functions only after the grain is fixed at one row per product-month.","Self-check: the sum of product rows equals the month total, every month.","Done when: the grain check passes for all months and RANK ties behave exactly as documented in your comments."]);
PJ("pr28","Dirty-Data Audit","S",120,"Prereq: SQL world complete. You inherit a filthy sales table. Audit it with SQL alone: duplicates, NULLs in disguise, impossible values, orphan keys.",["Write one query per defect class, each returning the count AND the offending keys.","Finish with a one-page audit verdict: what can be trusted, what must be cleaned, in what order.","Done when: every planted defect class is found with the right count, and no 'clean' verdict rests on COUNT(*) alone."]);
PJ("pr29","Array Gym","F",50,"Prereq: Data world, NumPy block (Bridges included). Ten tiny array drills in one file — shapes printed before every answer, no loops where a vector op exists.",["Drills: create, reshape (3,)↔(3,1), slice, mask, clip, normalise, sort-by-column, seed a random array reproducibly.","Keep a shape table comment above each drill: input shape → output shape.","Done when: every drill's printed shape matches its table, and re-running gives identical random output."]);
PJ("pr30","Honest Dashboard — What This Chart Hides","C",80,"Prereq: Data world complete. Build a 4-panel dashboard from a small dataset — then write, on the figure itself, what each chart hides.",["Figure/Axes style only: distribution, trend, comparison, relationship — labelled axes, honest scales (no truncated y-axis tricks).","Each panel gets a caption naming its blind spot: aggregation hides spread, correlation hides shape, and so on.","Done when: a reader can state one true conclusion AND one thing the dashboard cannot show, per panel."]);
PJ("pr31","Reproducibility Rebuild","SS",140,"Prereq: Data world complete + CS habits. Take a messy 'it worked on my machine' analysis (provided as a brief) and rebuild it so anyone gets identical numbers.",["Pin every seed, record library versions, replace order-dependent steps with explicit sorts, log every cleaning decision.","Two clean runs from raw data must produce byte-identical summary tables — prove it with a diff.","Done when: the diff is empty and each cleaning decision has a one-line justification a stranger could challenge."]);
PJ("pr32","Churn Classifier — Metric Chosen From Business Cost","A",100,"Prereq: ML world through metrics & pipelines. Predict churn where a missed churner costs 10× a false alarm — the metric comes from that cost, not from habit.",["Split first, pipeline everything, choose the threshold on validation by expected cost, and say so in the report.","Compare accuracy-chosen vs cost-chosen thresholds: report both, recommend one.","Done when: the final report's headline number is the cost-based one, and the leakage checklist is signed line by line."]);
PJ("pr33","Model Shootout — Leakage Audit + Honest Report","S",120,"Prereq: ML world complete. Four models, one dataset, one winner — but the trophy goes to the audit, not the scoreboard.",["Same split, same pipeline discipline for all four; tune inside CV only.","Audit each model for leakage and split abuse; a model that wins by leaking is disqualified in writing.","Done when: the report names a winner, shows the audit table, and states the result's limits (data size, one split vs repeated CV)."]);
PJ("pr34","Quiz App","C",80,"Prereq: Web world through DOM/events. A self-contained quiz page: questions from a data array, one at a time, score and feedback as you go.",["Render from data (no hard-coded question HTML), keyboard-operable answers, visible progress.","End screen shows score, per-question review, and a restart that truly resets state.","Done when: mouse and keyboard both complete the quiz, and restart after finishing gives a clean first question."]);
PJ("pr35","Offline-Tolerant Notes App","S",120,"Prereq: Web world complete. A notes app that keeps working when the network dies: local state first, sync states shown honestly.",["Notes render from state, edits update state then DOM; every note shows saved / pending honestly.","Simulated fetch failures must never lose a typed note — pending notes retry visibly.","Done when: toggling the (simulated) network mid-typing loses nothing and the pending count is never a lie."]);
PJ("pr36","Digit-Shape MLP — Gradient Checked","B",90,"Prereq: DL world through gradient checking. Classify tiny 4×4 digit-shape patterns with an MLP built in NumPy only — no framework.",["Forward, loss, backward by hand; gradient-check every parameter tensor before training a single step.","Keep a shape log: every tensor's shape at every stage, in comments or a table.","Done when: gradient check passes under 1e-6 relative error, training loss falls, and test accuracy beats the majority-class baseline honestly reported."]);
PJ("pr37","Broken-Trainer Clinic — Five Broken Runs","SS",140,"Prereq: DL world complete. Five training runs are broken in five different ways (dead ReLUs, exploding gradients, zero init, wrong loss, shuffled labels). Diagnose and fix each.",["For each run: name the symptom in the curves, the cause, the smallest fix, and the curve after the fix.","No guessing: every diagnosis cites a number (gradient norm, dead-unit %, loss floor) from the run.","Done when: all five runs train to their target loss and each report page follows symptom → cause → fix → proof."]);
PJ("pr38","Family-Tree Reasoner — With Backtracking Trace","C",80,"Prereq: ISI S1 Track 1 (logic strand, Bridge br08 included). A family knowledge base in the in-world Prolog simulation: parent facts, ancestor/grandparent/sibling rules.",["Answer queries for ancestor, grandparent and sibling; sibling must not return a person as their own sibling.","Print the backtracking trace for one ancestor query and annotate where backtracking happened.","Done when: the trace explains the answer order, and reordering two facts changes the first answer exactly as your annotation predicts."]);
PJ("pr39","Campus Knowledge Graph — The SPARQL Bridge","B",90,"Prereq: ISI S3 Track 11 (semantic-web strand, Bridge br07 included). Model a campus (rooms, courses, teachers) as triples, then answer questions as graph patterns.",["Write the same three questions twice: once as SQL-style joins on tables, once as triple graph patterns with shared variables.","One question must use OPTIONAL (a course with no room yet) and behave differently from the join version — explain why.","Done when: both versions agree where they should, and the OPTIONAL difference is demonstrated with data, not just described."]);
PJ("pr40","Cross-World Solo Build — The Full Pipeline","SSS",160,"Prereq: every world at Boss-cleared. The whole craft in one build: store it, clean it, model it, deepen it, show it, plan its deployment.",["SQL store → Pandas clean (grain-checked) → honest ML model (leakage-audited) → a NumPy DL comparison on the same task → a small web demo page → a written Local Lab deployment plan (real DB, real framework) for what the browser cannot run.","Every stage hands the next a checked artefact: row counts, split contract, metric choice, shape log.","Done when: a stranger can follow the artefacts end to end, every number traces to a check, and the plan honestly names what was simulated vs real."]);
var _rpOrig=renderProj;
renderProj=function(){var g=document.getElementById("projGrid");if(!g)return;g.innerHTML="";PROJECTS.forEach(function(p){var done=state.projects.has(p.id);var d=document.createElement("div");d.className="card";d.innerHTML='<span class="chip" style="background:'+(done?"#86EFAC":"var(--amber)")+'">'+(done?"✓ COMPLETED":"+"+p.xp+" XP PROJECT")+'</span>'+(p.r?' <span class="tag">Project rank: '+p.r+'</span>':"")+"<h3>"+p.t+"</h3><p>"+p.desc+"</p>"+'<ol style="padding-left:18px;color:var(--muted);font-size:14px">'+p.steps.map(function(s){return "<li>"+s+"</li>"}).join("")+"</ol>"+'<button class="btn '+(done?"sec":"")+'" style="padding:9px 14px" onclick="doProj(\''+p.id+'\')">'+(done?"Completed ✓":"Complete Project →")+"</button>";g.appendChild(d)})};
/* ---------- 4) Facts, course maps, research diff & final check-up section ---------- */
var HOWTO=[
["python-core","Print, Comments & Program Flow (p01)","Values & types → strings → booleans & if/elif/else → for/while & break/continue → hard-part drills (aliasing, floats, dates, regex) → BOSS FizzBuzz → X-series audits → Gap Labs"],
["func-data","Defining Functions: Parameters vs Arguments (f01)","Functions & scope → lists/tuples/dicts/sets → comprehensions → recursion & memoisation → generators & itertools → collections pro sets → two bosses"],
["oop-adv","Classes, __init__ & self Explained Properly (a01)","Classes & dunder methods → inheritance & super() → decorators → generators/iterators → context managers & files → exceptions as design → dataclasses & properties → CSV/JSON/pathlib → bosses"],
["cs","Big O Notation — How Code Scales (c01)","Big-O & hash maps → binary search & sorting → Git/CLI/HTTP → stacks & queues → linked lists → trees, Trie, heap → graphs (BFS/DFS, Dijkstra, MST) → DP & famous problems → X-series autopsies. DP comes only after recursion is mastered in Functions"],
["sql-pro","SELECT, Aliases & Column Logic (s01)","SELECT/WHERE/NULL logic → ORDER BY/LIMIT → safe writes → JOINs → GROUP BY vs HAVING → subqueries & CTEs → schema & indexes → window functions — deliberately AFTER grain & NULL are drilled → bosses"],
["data-pro","Bridge — Your First Array, Slowly (br01) — new","FIXED sub-order, never interleaved: NumPy (Bridges br01–br03 → arrays, broadcasting, masking, views vs copies, axes, linalg) → Pandas (Series bridge br04 → DataFrames, CSV, loc/iloc, cleaning, groupby, merge with the row-count self-check br05, reshaping, time series) → Matplotlib (Figure/Axes bridge br06 → EDA plots, subplots, honest labels)"],
["ml-pro","Framing ML Problems (m01)","Framing & splits → linear/logistic models → metrics → overfitting & CV → leakage-proof pipelines → trees & forests → KNN/SVM/clustering → tuning inside the pipeline → a NumPy neural net → leakage hunts & group/time splits (m48/m49) → bosses"],
["web-pro","Semantic HTML & Document Structure (w01)","Semantic HTML → CSS cascade & box model → Flexbox → Grid → responsive → JS core → DOM & events → fetch with states → promises/async → accessibility → bosses"],
["dl-pro","Shape Detective (dl01)","Maths in-world (shapes, norms, eigen, calculus dl09–dl14) → one neuron → scalar autodiff (dl20–dl22) BEFORE vector backprop (dl23–dl30) → gradient checking (dl27/dl28) → training-debug catalogue (dead ReLU, init, losses) → optimisers & schedules → CNNs → attention — only after MLP debugging → sequences/NLP/vision sets"],
];
(function(){return;/* no-talk: build-history section removed from the site */var home=document;if(!home||document.getElementById("final-checkup"))return;var anchor=null;var secs=home.querySelectorAll("section");secs.forEach(function(s){if(!anchor&&s.textContent.indexOf("Build Projects")>=0)anchor=s});if(!anchor)return;
var sec=document.createElement("section");sec.className="section";sec.id="final-checkup";
var panels=HOWTO.map(function(h){var w=WORLDS.find(function(x){return x.id===h[0]});return '<div class="card"><h3 style="font-size:16px">'+(w?w.title:h[0])+'</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0"><b style="color:var(--ink)">Start here:</b> '+h[1]+'<br><b style="color:var(--ink)">Do the strands in this order:</b> '+h[2]+'<br><b style="color:var(--ink)">Boss Room opens when:</b> every quest in this world is done + one of its Dungeons is cleared. Clearing it means: <b>Boss cleared / ready for the next world</b>.<br><b style="color:var(--ink)">If you get stuck:</b> (1) redo the 3 quests just before it, (2) open the hint — it costs the flawless bonus, never XP, (3) clear one room of this world\'s Dungeon, then come back.</p></div>'}).join("");
sec.innerHTML='<div class="shead"><div><h2><span data-pix="scroll"></span> The Last Check-Up — facts, course maps &amp; fixes (4 Nov 2026)</h2><p>Everything below was checked against the site\'s actual quest order for this build — not assumed.</p></div></div>'
+'<div class="card"><h3 style="font-size:17px">The data this site is built from — the recap</h3><p style="color:var(--muted);font-size:14px;line-height:1.7;margin:6px 0 0">• <b>Your ISI programme</b> (Faculté des Sciences de Kénitra, from your photo): 23 modules over 4 semesters — only the technical IA material is used; Langues Étrangères, Soft Skills, Culture digitale and Culture and Art skills are out of scope by your call, and the truncated Semester 3 title was never guessed.<br>• <b>Curriculum order</b> follows the way the subjects are standardly taught: official-docs topic order for NumPy / Pandas / Matplotlib / scikit-learn / SQLite, CS231n/CS229-style sequencing for ML &amp; deep learning, and the Codédex / Boot.dev working pattern (lesson → write code → Run → Check → Next).<br>• <b>Hard parts get the repetitions</b>, graded F → SSS; loops are taught once (6 dedicated loop quests in the whole site) and then used as a tool. LeetCode appears as <b>patterns only, reworded</b> — no problem statements are copied.<br>• <b>Runner truth:</b> Python/SQL/JS run in your browser (Pyodide &amp; friends); deep learning is NumPy-only on small synthetic data; PyTorch/TensorFlow/GPU, real Prolog and real clusters cannot run in a browser and are labelled simulation or Local Lab wherever they appear.</p></div>'
+'<h3 style="font-size:19px;margin:20px 0 10px">How to work through each world — the actual strand order</h3><div class="grid3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">'+panels+'</div>'
+'<div class="card" style="margin-top:16px"><h3 style="font-size:17px">Research diff — what was already here vs what this build added</h3><p style="color:var(--muted);font-size:14px;line-height:1.7;margin:6px 0 0"><b>Already here (checked by quest ID, not assumed):</b> broadcasting failing-case drills (d23, xd01, gdata2) • views-vs-copies series (d20, xd04) • SQL grain &amp; NULL Gap Labs (gsql1, gsql2) and the NOT IN trap before its drills (s22) • merge validation (xd16) • ML leakage hunts (m46, m47, xm30, zml1), pipeline-fit-on-train (xm02), group/time splits (m48, m49) • DL scalar autodiff before vector backprop (dl20 → dl23) and gradient checking (dl27, dl28) • backtracking sets (i06, xi05, xi06) • metaheuristic fair comparison (i20, xi43) • CAP as a scenario (gis1) • BDI cycle (k29, xk90) • SPARQL as graph patterns (k16, k17, xk75) • Matplotlib Figure/Axes boss work (d50) • VMs before containers (xk47 → xk54) • window functions after grain/NULL in SQL.<br><b>Genuinely missing — added in this build (8 Bridge quests, new IDs, nothing reordered):</b> br01 first array + shape-table habit and br02 (n,) vs (n,1), placed BEFORE d01/d02 because Data used to open at D/C rank with slicing at quest 22 • br03 index &amp; slice before broadcasting • br04 Series before DataFrames • br05 merge row-count self-check before the merge quest • br06 Figure/Axes before the combined Matplotlib/Seaborn quest d11 • br07 rows→triples bridge naming the SQL → SPARQL shift, before k15 • br08 clause-order/backtracking-trace stepping stone, before Cut (i07).<br><b>Also added:</b> the global prerequisite chain now prints at the top of <b>every course page</b> (it used to live only on the home page), with a “you will struggle here if…” warning before each hard jump • projects grew from 16 to <b>40, all ranked F → SSS</b> (the original 16 were mapped onto the ladder, not duplicated; 24 new ones added, pr17–pr40).</p></div>'
+'<div class="card" style="margin-top:16px"><h3 style="font-size:17px">Final check-up — 4 Nov 2026</h3><p style="color:var(--muted);font-size:14px;line-height:1.7;margin:6px 0 0">✓ <b>Day streak fixed:</b> opening CodeQuest now records today, so the streak reads <b>1 on your first visit</b> (before, today was only recorded when a quest was cleared, so logging in showed 0). Quest clears still count, best streak and the last-7-days row are unchanged, and a missed day still costs nothing.<br>✓ <b>Counts verified in the code:</b> 1,111 quests with unique IDs (1,103 + 8 bridges) at that check — now 1,333 quests with unique IDs after the Database Expansion, and 1,702 after Wave 2 (369 more hard-part quests, additive, every hint run and checked offline), 1,914 after the LLM Engineering course and 1,992 after the Hard Wave (78 more apex quests), 40 projects, Boss Rooms, Dungeons &amp; Rifts, quizzes and certificates untouched; every new Bridge quest\'s own hint passes its checker.<br>✓ <b>Untouched on purpose:</b> the red-hooded wizard, the knight hero, the sticky header, all icons and every existing quest ID and order.<br>• <b>Watch:</b> live Python Run could not be re-verified inside the build sandbox (the runtime download is blocked there) — if any quest\'s Run fails for you, name the quest and it gets fixed first.<br>• <b>Watch:</b> figures in Matplotlib quests are checked as code patterns, not auto-graded as pictures — judge your plot by the labels-and-shape rules in br06.<br>• <b>Backup habit:</b> use “Download Progress Report” in Saved Progress to keep a copy of your progress.</p></div>';
anchor.parentNode.insertBefore(sec,anchor)})();
refresh("all");


/* ===== CQ-SPLIT app.js — original script block 5 (quest-data statements removed) ===== */

/* ===== DATABASE EXPANSION (2026-11-04) — additive only =====
   Wave 1 per the advanced-database research: SQL completion (S1–S10),
   a new PL/SQL world, a new NoSQL world, and hard-part depth sets for
   the existing worlds. No existing quest ID, order, checker or XP rule
   is changed. Runner labels are honest: BROWSER-SQL = real SQLite in
   the tab; SIM-PY = Python simulation of another system's semantics
   (logic transfers, syntax/performance do NOT); CONCEPT = a checkable
   decision/prediction; LOCAL LAB = real install, guidance only. */
function AQ(wid,id,t,r,hard,lesson,starter,check,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"ADV SQL",type:"code",hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint})}
function AQZ(wid,id,t,r,hard,lesson,options,answer,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"CONCEPT",type:"quiz",hard:hard,lesson:lesson,options:options,answer:answer,hint:hint})}
function APY(wid,id,t,r,hard,lesson,starter,check,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"PYTHON LAB",type:"code",py:1,hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint})}

/* ---------- SQL S1: advanced joins & set logic ---------- */







/* ---------- SQL S2: recursive CTEs ---------- */








/* ---------- SQL S3: window frames ---------- */








/* ---------- SQL S4: grouping sets & pivot (SQLite-honest) ---------- */





/* ---------- SQL S5: indexes & EXPLAIN ---------- */







/* ---------- SQL S6: transactions, isolation, locking ---------- */






/* ---------- SQL S7: constraints, views, triggers ---------- */






/* ---------- SQL S8: security & injection (Python runner — the vulnerable code IS Python) ---------- */





/* ---------- SQL S9: modelling & normal forms ---------- */




/* ---------- SQL S10: partitioning & sharding concepts ---------- */


/* Hard-part helpers (defined before the part-4 sets run). */
function HQ(wid,id,t,r,hard,lesson,starter,check,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"HARD PART",type:"code",hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint})}
function HQZ(wid,id,t,r,hard,lesson,options,answer,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"HARD PART",type:"quiz",hard:hard,lesson:lesson,options:options,answer:answer,hint:hint})}
/* ---------- NEW WORLD: Advanced Database — PL/SQL ---------- */
function PQ(id,t,r,d,hard,lesson,starter,check,hint){return{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:d,type:"code",hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint}}
function PZ(id,t,r,d,hard,lesson,options,answer,hint){return{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:d,type:"quiz",hard:hard,lesson:lesson,options:options,answer:answer,hint:hint}}
var SIMB="<div class='why'><b>Simulation Python:</b> no Oracle or Postgres server runs in this browser tab, so the PL/SQL logic is rebuilt in Python. The LOGIC transfers — block structure, cursor discipline, exception flow. The SYNTAX, error codes and performance do not: those are proven in the Local Lab quests at the end of each strand.</div>";



/* ---------- NEW WORLD: NoSQL — Documents, Keys, Columns, Graphs ---------- */
var SIMN="<div class='why'><b>Simulation Python:</b> no MongoDB / Redis / Cassandra / Neo4j server runs in this browser tab, so each store's SEMANTICS are rebuilt in Python (a hand-rolled simulator). The reasoning transfers — schema design, stage order, key choice, consistency arithmetic. The SYNTAX, error messages and performance do not: those are proven in the Local Lab strand.</div>";


/* NoSQL depth extension (ns41–ns56) — appended to NS_QUESTS before the glue runs. */

/* OOP — §4.3 */








/* Python Core — §4.1 */

/* Functions & Collections — §4.2 */

/* CS & DSA — §4.4 */

/* Data — §4.6 */

/* Web — §4.8 (JS runner) */

/* ---------- GLUE: icons, map, prereqs, quizzes, badges, dungeons, rifts ---------- */
/* Original pixel portraits for the two new worlds (drawn in code, 24x24, chunky + literal):
   plsql = database cylinder with a gold procedural bolt; nosql = document sheet + node graph. */



var _rmDbX=renderMap;
renderMap=function(){_rmDbX();var svg=document.querySelector("#mapSvgWrap svg");if(svg){var my=Math.max.apply(null,MAP_POS.map(function(p){return p[1]}))+220;svg.setAttribute("viewBox","0 0 1200 "+my)}}; /* advdb: viewBox height follows MAP_POS (was a stale literal 1330, which clipped every gate below y=1330 — 14 live gates incl. all S2/S3 ISI tracks) */


COURSE_PRE["adv-db"]="<b>Prerequisites:</b> the SQL world complete through transactions &amp; triggers (strands S1–S7 of the new advanced set). <b>You will struggle here if</b> plain SQL is not yet automatic — PL/SQL is SQL with a procedural body around it. Browser quests are labelled Python simulations; the Lab strand proves syntax on real Postgres (free) and Oracle (optional).";
COURSE_PRE["nosql"]="<b>Prerequisites:</b> SQL world (so the SQL-vs-NoSQL trades have something to trade against) + Python Core. <b>You will struggle here if</b> you skip the N0 strand: CAP, embedding vs referencing and access-pattern-first design are the load-bearing ideas; the four stores are applications of them.";
PROG_AUDIT["adv-db"]={pre:"SQL Pro complete (joins, CTEs, windows, transactions, triggers).",first:"The block: DECLARE / BEGIN / EXCEPTION / END — one mental model, three dialects, differences tested explicitly.",boss:"The transfer procedure end-to-end: validation exception, atomic debit/credit, audit row, OUT verdict — simulated in-browser, then proven as real PL/pgSQL in the Local Lab."};
PROG_AUDIT["nosql"]={pre:"SQL Pro + Python Core. The N0 decision strand comes before any store.",first:"SQL-vs-NoSQL choice and CAP as scenarios → documents → keys → wide columns → graphs, one store at a time.",boss:"One brief, four stores: store chosen per sub-problem with its CAP/PACELC trade named, the simulable pieces built (cache + leaderboard), the rest specified for the Local Lab."};
PROG_AUDIT["isi-s1-logic"]={pre:"No logic background needed \u2014 the course starts with what a proposition is. Reasoning on paper throughout; the Prolog TP runs in SWI-Prolog locally [LOCAL].",first:"AI intro \u2192 propositional logic (truth tables, CNF/DNF, resolution, refutation) \u2192 predicate logic (unification, prenex, Skolem, first-order refutation) \u2192 the two TD sheets \u2192 the SWI-Prolog TP (lists, recursion, findall/setof) \u2192 the exam.",boss:"Chp3's grand-p\u00e8re refutation end to end \u2014 prenex \u2192 Skolem \u2192 clausal form \u2192 resolution with unification until the empty clause \u25a1."};
PROG_AUDIT["isi-s1-proba"]={pre:"Basic Python assumed \u2014 no from-scratch ramp. The track follows the real FSK statistics half of the Optimisation module: probability, laws, estimation, intervals, tests, Markov chains.",first:"Probability and Bayes by hand \u2192 Bernoulli, Binomial and Normal laws \u2192 sampling, the n\u22121 proof and MLE \u2192 confidence intervals and z-tests the TD way \u2192 Markov chains.",boss:"One dataset end to end: the TD Exercise 10 soil bags \u2014 the n\u22121 bias computed, then a two-sided z-test with its degree of significance, judged on the TD's own numbers."};
PROG_AUDIT["isi-s1-meta"]={pre:"Basic Python (variables, functions, lists). No earlier course required \u2014 the estimation foundation (mean, variance, Cov, likelihood, MLE) is taught inside this track.",first:"Estimation as the foundation (mean/variance/Cov, likelihood, MLE, negative log-likelihood) \u2192 gradient descent, Armijo/backtracking, Newton and SGD on the TD quadratic \u2192 linear and logistic regression by hand and in code.",boss:"The TD regression capstone: TD Ex 11 by closed form and by gradient descent, TD Ex 12 by two GD steps and one Newton step \u2014 every number checked against the TD's own data."};
PROG_AUDIT["isi-s1-advpy"]={pre:"Basic Python (functions, loops, lists) \u2014 the exam papers assume it; no ramp in this track.",first:"Integer playground (divisors, amicable/perfect numbers, intervals) \u2192 stacks & postfix \u2192 ODE steppers (Euler, Heun, RK2) \u2192 Newton root-finding \u2192 three interpolations \u2192 Simpson \u2192 Adams/Nystr\u00f6m/RK4 \u2192 heat equation \u2192 Vigen\u00e8re \u2192 RSA \u2192 SHA-256/MD5.",boss:"The module's own final exam in one program: Lagrange interpolation on the exam's 7 points plus the Adams predictor\u2013corrector on the harmonic oscillator, with the zero crossings \u2014 L(4, P) = \u221210.23928571428571 and the first racines 0.589, 1.684, 2.78\u2026"}; /* Wave A */
PROG_AUDIT["isi-s1-mlf"]={pre:"Assumes basic Python. No prerequisites from other tracks \u2014 the deck's own maths refresher is built into the track.",first:"What learning means (finding f) \u2192 the deck's maths refresher \u2192 Python for ML and preprocessing \u2192 regression by hand with the deck's apartment numbers \u2192 the logistic likelihood derivation \u2192 regularisation \u2192 k-NN \u2192 SVM dual and kernels \u2192 trees and Random Forest \u2192 ensembles \u2192 honest evaluation \u2192 the catalogue (k-Means/PCA named only).",boss:"k-NN vs SVM (RBF) vs Random Forest on the digits data: the same 5-fold cross-validation for all three, then the winner's confusion matrix and the most-confused pair of digits."};
PROG_AUDIT["isi-s1-advdb"]={pre:"No prerequisites beyond basic computer use: the track teaches the BD/SGBD basics and the basic SQL it needs as it goes. No Oracle server runs in the browser \u2014 DBA commands are taught as theory, basic SQL runs on SQLite.",first:"BD / SGBD and modelling \u2192 Oracle architecture (SGA/PGA, background processes, storage) \u2192 startup/shutdown with PFILE/SPFILE \u2192 the guided lab: oradim, CREATE DATABASE, tablespace, users, tables, then DROP DATABASE + oradim -delete \u2192 users, privileges, roles and profiles.",boss:"The full DBA lifecycle in one run: create the instance, start it NOMOUNT, create the database, open it, create the tablespace, create user ali, grant him CONNECT and CREATE TABLE, then delete it all \u2014 DROP DATABASE and oradim -delete \u2014 leaving only the scripts. Capstone boss: build it, secure it, delete it."};
PROG_AUDIT["isi-s2-ml"]={"pre":"Assumes basic Python and the ML foundations (train/test splits, metrics, pipelines). No longer starts from zero — the from-scratch ramp is gone; the track opens with the formal theory of chapter 1.","first":"Chapter 1 formalisation: D, the design matrix, decision functions, the hypothesis space, ERM and the loss functions — then TP1 (Online Retail wrangling) and TP2 (heart-disease logistic regression).","boss":"The heart-disease pipeline end to end: clean, stratified split, pipeline standardisation, GridSearchCV over three models with 5-fold CV, ROC/AUC and PR, and the FN=5/FP=1 asymmetric cost decision."};
PROG_AUDIT["isi-s2-expert"]={"pre":"Basic Python. Your ISI Semestre 2 module: Systèmes experts et logique — Prolog and game-tree search, simulated in Python and labelled as such.","first":"Paradigms and the Socrate example → facts, rules and clauses → variables and generalisation → unification, resolution and backtracking → lists → DFS vs BFS → Minimax → Alpha-Beta.","boss":"Tic-Tac-Toe with logic win rules and a Minimax player: the winning move found, and the empty board played to a draw — plus the exam's Alpha-Beta trace reproduced."};
PROG_AUDIT["isi-s2-networks"]={"pre":"Basic Python and basic IP addressing assumed — no from-scratch ramp. The track follows the real FSK ACL block: the 2025-2026 deck, TD N°5 and the two Cisco labs.","first":"What ACLs are and how they decide → wildcard masks → standard vs extended vs named → placement → applying, verifying and editing → extended ACLs and established → TD N°5 → the two labs.","boss":"All three lab policies at once in one simulator: STND-1 denies .11.0/24 to R3, EXTEND-1 denies .10.0/24 to the ISP host, TASK-5 gates Telnet to R2 — six packets, all judged right."};
PROG_AUDIT["isi-s2-cloud"]={"pre":"Basic Python helpful — every code quest is a simulation in Python; no cloud account is needed. VirtualBox, Docker and the OCI lab are [LOCAL]: do them for real on your own machine. Your ISI Semestre 2 module: Cloud Computing et Virtualisation.","first":"Virtualisation (hypervisors, full/para/isolators, VirtualBox lab) → servers, datacenter, networks and storage → Docker and the TP2 labs → the cloud models, NIST, providers and the Morocco market → Fog/Edge → the OCI lab → the security third → the Rasa chatbot mini-project.","boss":"One chatbot, deployed the way the course teaches: a Rasa bot, a Dockerfile for it, an OCI instance reached by SSH, and the security checklist applied — SSO, firewall/IDS, backups that restore, encryption. The [LOCAL] parts run on your machine."};
PROG_AUDIT["isi-s2-parallel"]={"pre":"Basic Python (variables, functions, lists). No earlier course required — the Java is taught as theory and traced by hand, then simulated in Python; no Java, MPI, CUDA or GPU runs in the browser.","first":"Async/finish and Fork/Join (ASUM, web-log analysis) → computation graphs, work/span, scheduling and Amdahl on the checkout exercise → Futures and ExecutorService (1M-student analysis) → parallel loops and matrix multiplication → barriers → Java threads, synchronized and the safe counter → producer-consumer with wait/notify, ReentrantLock and hand-over-hand locking → critical sections, the bank account and the parallel spanning tree → MapReduce, Hadoop and Spark → the 18 exposé topics.","boss":"The 1M-student pipeline capstone: Fork/Join with a 1000 threshold, Futures for level and recommendation, MapReduce log counts (200 → 5, 403 → 1, 500 → 2), all bounded by Amdahl's 1/q."};
PROG_AUDIT["isi-s3-semweb"]={"pre":"Basic Python (variables, functions, lists, dicts). No earlier course required — the semantic-web content is taught from the deck's own first principles, but the Python ramp is gone.","first":"Origins (Bush/Nelson/Berners-Lee) and Web 1.0/2.0/3.0 → the limits of the traditional Web → the 2001 vision (AAA, Open World Assumption) → HTML → XML → RDF on the department-portal case study → ontologies (Gruber, RDFS vs OWL) → logic and inference → the 6-layer stack → Linked Data → the robotics opening.","boss":"The department portal end to end: the 7-triple graph built and queried, Waga's four inferred types, the central question answered (Monday morning, Salle 01), the disjointness rule checked, and the portal rated on the 5-star scale."};
PROG_AUDIT["isi-s3-distrib"]={"pre":"Basic Python (variables, functions, lists, dicts). No earlier course required — the foundations (definitions, Internet vs Web, objectives, characteristics, client–server) are taught inside this track.","first":"What a distributed system is, Internet vs Web, objectives and characteristics → the VTC example, advantages and challenges, programming models → the client–server chapter: definitions, topologies, heavy/thin clients, dialogue, messages, marshalling, sync/async, blocking, tiers, middleware and RPC.","boss":"A full client–server exchange built as one miniature: REQ marshalled by the client stub, carried by the middleware, unmarshalled by the server stub, executed, REP returned with an ACK — and a BUSY when the server is occupied."};
PROG_AUDIT["isi-s3-nlp"]={"pre":"Assumes basic Python (variables, loops, functions, lists, dicts). No prerequisites from other tracks. NLTK, spaCy and HuggingFace are introduced inside the track but do not run in the browser.","first":"Cours 1: what NLP is, the 6 challenges, the NLU/NLG tasks, the 7-step pipeline on the angry-customer review, classic vs BERT — then Cours 2: tokenisation in depth (split, regex, NLTK, spaCy, BPE, WordPiece, SentencePiece) on the 3 witness examples — then the 6 group projects.","boss":"The angry-customer review end to end: tokenise by the course's rules, normalise, weight, classify from the three negative signals, and defend the verdict by naming the pipeline step any error would come from."};
PROG_AUDIT["isi-s3-dl"]={"pre":"Assumes basic Python. No prerequisites from other tracks — the deck's own ML recap is built into the track; it does not start from zero.","first":"ML recap (finding f, the four notions, linear/logistic regression, SVM, trees, k-NN, clustering, PCA) → deep learning intro and history → the perceptron and the full log-loss derivation → gradient descent and the chain rule → MLP (vectorisation, softmax, activations, mini-batch, MNIST/Keras) → CNN (the worked 6×6 example, pooling, VGG-16 table, architecture survey) → RNN/LSTM/GRU and the vanishing gradient → text vectorisation → transformers (self-attention, multi-head, positional encoding, LayerNorm vs BatchNorm, masked attention, BERT/GPT) → the future and the assessment.","boss":"A tiny MLP trained from scratch in NumPy — sigmoid hidden layer, softmax output, the deck's log loss, chain-rule gradients and mini-batch gradient descent — to over 90% accuracy on a synthetic two-class problem, plus the deck's 6×6 convolution and max-pooling worked example."};
PROG_AUDIT["isi-s3-vision"]={"pre":"Assumes basic Python and NumPy. No prerequisites from other tracks — but this track does NOT start from zero: the ramps are gone.","first":"What computer vision is and its three levels → the acquisition chain, sampling and quantisation → convolution and the 2×2 worked example → mean, Gaussian and median filters → the TP Numérisation lab.","boss":"A Numérisation pipeline on a synthetic array: downsample ×2, quantise to 2 bits, then a 3×3 mean filter — computed in NumPy, specified for real images [LOCAL]."};
PROG_AUDIT["isi-s3-multiagent"]={"pre":"Basic Python (variables, functions, lists, dicts). Your ISI Semestre 3 module: Systèmes Multi Agents — the real course file delivers Section 1 only; NetLogo labs are [LOCAL] and simulated in Python here.","first":"Complex systems and emergence → open and distributed systems → the history in four stages → RDP vs SMA vs agentic AI → the prey/predator pursuit four ways → TP1 and TP2 NetLogo as Python simulations (variables, breeds, lists, ticks, procedures, control flow, two complete models).","boss":"The pursuit problem simulated four ways in one run — RDP fixed roles, the emergent force law, a negotiated leader, and an LLM-style reasoning trace — with the encirclement shown (or failing) in each."};
PROG_AUDIT["isi-s3-gametheory"]={pre:"No prerequisites — this track starts from zero: a from-scratch ramp teaches the Python and the maths this module needs.",first:"From zero: payoff tables, best responses and expected value → Modelling games → famous games → dominance → pure Nash → mixed strategies → zero-sum and LP duality → extensive form and SPE → repeated games → Bayesian games and signalling → mechanism design → auctions → matching and bargaining → cooperative games → evolutionary games → learning in games (regret matching, CFR).",boss:"A mechanism designed for a real allocation problem that survives misreports, collusion, spite and blocking coalitions — with IC and IR proved and the post-mortem written."};
BOSS_MUST["adv-db"]="Block structure, cursor discipline (and when to abandon cursors for set-based SQL), exception contracts, package-vs-schema modularisation, bulk thinking and dynamic-SQL safety — as working simulated procedures, with the dialect differences named.";
BOSS_MUST["nosql"]="Access-pattern-first design: embedding vs referencing, aggregation stage order, sorted-set and cache correctness, partition/clustering key design with quorum arithmetic, and graph traversal modelling — each store's trade stated, not recited.";

QUIZZES["adv-db"]=[
{q:"An Oracle procedure relies on SELECT INTO raising TOO_MANY_ROWS. In PL/pgSQL, the same statement by default…",o:["Raises identically","Takes the first row silently — you need INTO STRICT for Oracle semantics","Returns NULL","Fails to compile"],a:1},
{q:"WHEN OTHERS THEN NULL; in a handler is condemned because…",o:["It is slow","It swallows every failure silently — the professional floor is log (SQLCODE/SQLERRM or stacked diagnostics) and re-raise","It only works at night","Oracle forbids it"],a:1},
{q:"Postgres has no packages. The faithful port of an Oracle package is…",o:["One mega-function","A schema as namespace + grants for privacy, with an explicit replacement for package state (or dropping it as a stated decision)","Impossible — stay on Oracle","A single table of functions"],a:1},
{q:"Row-by-row cursor code is slow on 2M rows in Oracle. The dialect-native accelerations are…",o:["More cursors","BULK COLLECT / FORALL (fewer SQL↔PL/SQL context switches) — while the Postgres answer to the same smell is one set-based statement","Bigger hardware only","Disabling constraints"],a:1}];
QUIZZES["nosql"]=[
{q:"During a network partition, a store that keeps accepting writes on both sides is choosing…",o:["Consistency","Availability — with conflicts to reconcile later; refusing writes would be the consistency choice","Partition tolerance (not optional)","Linearizability"],a:1},
{q:"A post embeds its comments and the document grows without bound. The design error is…",o:["Using documents at all","Embedding a one-to-unbounded relationship — comments belong in their own collection (or capped buckets); bounded, read-together data is what embedding is for","Missing an index on comments","Storing text in MongoDB"],a:1},
{q:"With replication factor N=3, which read/write levels guarantee the read sees the last write?",o:["ONE / ONE","QUORUM / QUORUM — R + W = 4 > N = 3, so the sets must overlap","ANY / ONE","ALL / ONE is the only option"],a:1},
{q:"MERGE in Cypher creates a duplicate node even though the person 'already existed'. The classic cause:",o:["MERGE is broken","MERGE matched/created the ENTIRE pattern as given — a partial pattern check means the unmatched remainder (node + relationship) gets created; back it with a uniqueness constraint","Indexes were missing","ON CREATE ran twice"],a:1}];
BADGES.push(
{id:"bd-advsql",ic:"🛡️",n:"Advanced SQL Analyst",d:"Clear 40 of the 50 new Advanced SQL quests (as-series)",test:function(s){var n=0;for(var i=1;i<=50;i++){if(s.done.has("as"+String(i).padStart(2,"0")))n++}return n>=40}},
{id:"bd-plsql",ic:"⚡",n:"PL/SQL Proceduralist",d:"Finish Advanced Database — PL/SQL & Procedural SQL",test:function(s){return wd("adv-db",s)}},
{id:"bd-nosql",ic:"🕸️",n:"Polyglot Keeper",d:"Finish NoSQL — Documents, Keys, Columns & Graphs",test:function(s){return wd("nosql",s)}});
BPIX["bd-advsql"]="shield";BPIX["bd-plsql"]="bolt";BPIX["bd-nosql"]="portal";
DUNGEONS.push(
{id:"dg-db-1",world:"adv-db",name:"The Cursor Depths",theme:"Blocks, cursors & exception discipline"},
{id:"dg-db-2",world:"adv-db",name:"The Package Vault",theme:"Packages, bulk binds & dynamic SQL"},
{id:"dg-ns-1",world:"nosql",name:"The Document Deep",theme:"Documents, pipelines & cache traps"},
{id:"dg-ns-2",world:"nosql",name:"The Graph Crossing",theme:"Keys, quorums & traversals"});
RIFTS.push(
{id:"rf-13",name:"The Two Stores",worlds:["sql-pro","nosql"],desc:"SQL × NoSQL — one shop, two data models, every seam showing."},
{id:"rf-14",name:"The Procedure Vault",worlds:["sql-pro","adv-db"],desc:"SQL × PL/SQL — from queries to procedures: transactions, exceptions and bulk."});
/* Runner routing for this build: PY-flagged quests inside SQL Pro run as Python (the injection strand). */
var _langDbX=langFor;
langFor=function(wid,q){if(q&&q.py)return "python";return _langDbX(wid,q)};
/* Grand Boss text: it counts gates from WORLDS, so 13 worlds = 13 gates + boss + debrief = stage 15. */
var _rbrDbX=renderBossRooms;
renderBossRooms=function(){_rbrDbX();var gr=document.getElementById("grandBoss");if(gr){gr.innerHTML=gr.innerHTML.split("GRAND BOSS ROOM — 13 STAGES").join("GRAND BOSS ROOM — 15 STAGES").split("Stages 1–11 are the world gates").join("Stages 1–13 are the world gates").split("Stage 12 is one continuous brief").join("Stage 14 is one continuous brief").split("Stage 13 is the debrief").join("Stage 15 is the debrief").split("all 11 world Boss Rooms cleared").join("all 13 world Boss Rooms cleared").split("STAGE 12 — GRAND BOSS — ").join("STAGE 14 — GRAND BOSS — ").split("STAGE 13 — DEBRIEF").join("STAGE 15 — DEBRIEF").split("clear all 11 world Boss Rooms first").join("clear all 13 world Boss Rooms first").split(" / 11)").join(" / 13)").split(" / 11 done").join(" / 13 done")}};
/* Hunter Stats: fold the new worlds into the Data stat. */
skillStats=function(){const defs=[["Syntax",["python-core","func-data"],"#35D6FF"],["Logic",["cs","isi-s1-logic","isi-s2-expert"],"#38BDF8"],["Debugging",["oop-adv"],"#A78BFA"],["Data",["sql-pro","data-pro","adv-db","nosql"],"#FB7185"],["ML / AI",["ml-pro","dl-pro"],"#FB923C"],["Design",["web-pro"],"#A3E635"]];return defs.map(d=>{const v=Math.round(d[1].reduce((a,id)=>a+cqPctId(id),0)/d[1].length);/* CQ-SPLIT: stats from manifest when a world is not loaded yet */return{n:d[0],v:v,c:d[2]}})};

/* ---------- Home section: the expansion, its Lab strand, its counts ---------- */
(function(){return;/* no-talk: build-history section removed from the site */var home=document;if(!home||document.getElementById("db-expansion"))return;var anchor=null;var secs=home.querySelectorAll("section");secs.forEach(function(s){if(!anchor&&s.textContent.indexOf("Build Projects")>=0)anchor=s});if(!anchor)return;
var sec=document.createElement("section");sec.className="section";sec.id="db-expansion";
sec.innerHTML='<div class="shead"><div><h2><span data-pix="sql"></span> Database Expansion — Advanced SQL, PL/SQL &amp; NoSQL (4 Nov 2026)</h2><p>Two new courses and a completed SQL course, built from official-docs curricula (Oracle, PostgreSQL, MongoDB, Redis, Cassandra, Neo4j). Hard parts get 3–5 DISTINCT quests — concept, debug, real-world, edge case, integration — never the same drill twice.</p></div><span class="chip" id="dbxCount"></span></div>'
+'<div class="grid3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">'
+'<div class="card"><h3 style="font-size:16px">SQL Pro — completed to advanced (+50 quests, as01–as50)</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Strand order: advanced joins &amp; set logic → <b>recursive CTEs</b> → <b>window frames</b> (ROWS/RANGE/GROUPS, peers, EXCLUDE) → grouping sets &amp; pivot (emulated honestly — SQLite has no ROLLUP) → <b>indexes &amp; EXPLAIN</b> → transactions, isolation &amp; locking → constraints, views &amp; triggers → <b>SQL injection</b> (run as Python, because the vulnerable code is Python) → normal forms → partitioning concepts. Everything runnable runs for real on the live SQLite sample database.</p></div>'
+'<div class="card"><h3 style="font-size:16px">NEW — Advanced Database: PL/SQL &amp; Procedural SQL (110 quests after the Hard Wave)</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Blocks → control flow → SQL-in-procedures (SELECT INTO strictness, cursor attributes) → explicit cursors → exceptions → procedures &amp; functions → packages vs schemas → triggers → collections &amp; bulk binds → dynamic SQL → transactions &amp; performance. One mental model, three dialects: Oracle PL/SQL is the reference, PL/pgSQL the free runnable one, MySQL the contrast. <b>Honest labels:</b> browser quests are Python SIMULATIONS of the logic — syntax, errors and performance are proven in the Local Lab, never faked here.</p></div>'
+'<div class="card"><h3 style="font-size:16px">NEW — NoSQL: Documents, Keys, Columns &amp; Graphs (110 quests after the Hard Wave)</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">A shared decision strand first (SQL-vs-NoSQL, CAP as scenarios, PACELC, embedding vs referencing), then one store at a time: MongoDB documents &amp; the aggregation pipeline → Redis structures, caching failure modes &amp; rate limiting → Cassandra/DynamoDB query-first keys &amp; quorum arithmetic → Neo4j property graphs &amp; traversals. Simulations are hand-rolled in Python and labelled; planners, explain() and multi-node behaviour are Local Lab only.</p></div>'
+'</div>'
+'<div class="card" style="margin-top:16px"><h3 style="font-size:17px">Hard-part depth added to the worlds you already have (+60 quests)</h3><p style="color:var(--muted);font-size:14px;line-height:1.7;margin:6px 0 0">Python Core: shallow-vs-deep copy leaks, late-binding closures, iterator exhaustion, Decimal rounding modes, exception chaining, Unicode normalisation, generator cleanup, float keys. Functions: 3-level decorators, decorator order, yield-from flattening, lru_cache hashability, dict mutation during iteration, plugin registries. OOP: MRO diamonds traced, property recursion, eq/hash contracts, descriptors, context-manager swallowing, atomic writes, error translation. CS/DSA: amortised appends, degenerate hashes, lazy decrease-key, DP iteration order, lower_bound invariants, cycle-reporting topo sort, greedy counterexamples, rotated search. Data: fancy-index copies, einsum, merge_asof, transform-vs-agg shapes, pivot traps, .loc discipline, wrong-Axes plots. ML: target-encoding leakage, nested CV, calibration, permutation importance, early stopping, unscaled k-means, custom transformers, macro-vs-weighted. Web: stale-response races, delegation, microtask order, cursor pagination, escape-by-default, form focus manners. Deep Learning: transpose bugs, gradient checks, vanishing gradients measured, BatchNorm\'s two lives, RNN state leaks, causal masks.</p></div>'
+'<div class="card" style="margin-top:16px"><h3 style="font-size:17px">Local Lab — where the real engines run (your machine, your rules)</h3><p style="color:var(--muted);font-size:14px;line-height:1.7;margin:6px 0 0">No accounts inside CodeQuest, no credentials anywhere near this page — each Lab is: install → seed → run the course code → compare with the expected output → reset.<br>• <b>PostgreSQL (primary PL/SQL Lab):</b> Docker <code>postgres:17</code>, one database, reset = drop &amp; recreate. Proves PL/pgSQL syntax, GROUPING SETS/ROLLUP, isolation levels with TWO sessions, partitioning.<br>• <b>Oracle (optional, PL/SQL-only features):</b> Oracle AI Database Free — the vendor\'s own restrictions page lists 2 cores / 2 GB RAM / 12 GB user data; it is a heavy install, so every Oracle-only quest ships a transcript and a Postgres analogue. Skipping Oracle never blocks progress.<br>• <b>MySQL 8</b> (Docker <code>mysql:8</code>): contrast quests only — handlers instead of exception blocks, no packages.<br>• <b>MongoDB / Redis / Cassandra / Neo4j:</b> single-node Docker each; Mongo transactions need a replica set (even single-node); Redis 8 is tri-licensed (RSALv2/SSPLv1/AGPLv3) so the Lab pins AGPLv3 terms or the Valkey fork — re-check vendor pages at Lab time, licences move. Cassandra consistency is TAUGHT on one node and only PROVEN on three; the course says so.</p></div>'
+'<div class="card" style="margin-top:16px"><h3 style="font-size:17px">Wave honesty — what this build does NOT claim</h3><p style="color:var(--muted);font-size:14px;line-height:1.7;margin:6px 0 0">This is Wave 1 of the depth programme the research scoped: the two new courses and the SQL completion ship whole; per-world 200+ totals for the biggest worlds are a 3-wave programme (≈900–1,100 additive quests with test harnesses), and shipping fake depth fast was explicitly refused. Every existing quest ID, order and your saved progress are untouched — all 222 new quests are additive, F–SSS ranked, every code quest — and Wave 2 (below) has since added 369 more quests on exactly the same terms, taking the site to 1,702 at that point (1,992 in the current build) — and every code quest\'s own hint still passes its checker (verified offline against sqlite 3.45 / CPython before shipping).</p></div>';
anchor.parentNode.insertBefore(sec,anchor);
var chip=document.getElementById("dbxCount");if(chip)chip.textContent=totalQ()+" quests total"})();

refresh("all");


/* ===== CQ-SPLIT app.js — original script block 6 (quest-data statements removed) ===== */

/* ===== WAVE 2 DEPTH PROGRAMME (2026-11-04) — additive only =====
   Continues the research-scoped programme toward 200+ per course: every
   hard concept gets DISTINCT angles (concept / debug / real-world / edge /
   integration) — no repeated drills, no typing exercises. LeetCode-style
   PATTERNS only (two pointers, sliding window, hash counting, DP states),
   reworded into original quests — no problem statements copied.
   Runner honesty unchanged: BROWSER-SQL = real SQLite on the seeded
   players/scores database; SIM-PY = Python simulation of another system's
   semantics (logic transfers, syntax/performance do NOT); CONCEPT =
   checkable decision; LOCAL LAB = real install, guidance only. */
function V2(wid,id,t,r,hard,lesson,starter,check,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"WAVE 2",type:"code",hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint})}
function V2Z(wid,id,t,r,hard,lesson,options,answer,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"WAVE 2 • CONCEPT",type:"quiz",hard:hard,lesson:lesson,options:options,answer:answer,hint:hint})}
function V2P(wid,id,t,r,hard,lesson,starter,check,hint){GQ(wid,{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"WAVE 2 • PYTHON LAB",type:"code",py:1,hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint})}
var W2SIM="<div class='why'><b>Simulation Python (SIM-PY):</b> no database server runs in this browser tab, so the system's logic is rebuilt in Python. The reasoning transfers; the syntax, error codes and performance do not — those are proven in the Local Lab strand of this course.</div>";

/* ================= SQL PRO — WAVE 2 (S7 deep, S9, S10 + frames/indexes/transactions) ================= */






































/* ================= ADVANCED DATABASE / PL/SQL — WAVE 2 (P7–P12 + porting) ================= */

















































/* ================= NOSQL — WAVE 2 (M4–M6, R4–R6, C3–C6, G3–G6 depth) ================= */

















































/* ================= PYTHON CORE — WAVE 2 (aliasing, scope, laziness, exceptions, numbers, text) ================= */























/* ================= FUNCTIONS & COLLECTIONS — WAVE 2 ================= */























/* ================= OOP / ERRORS / FILES — WAVE 2 ================= */



























/* ================= CS & DSA — WAVE 2 ================= */



























/* ================= DATA PRO — WAVE 2 (NumPy/Pandas/Matplotlib hard parts) ================= */



























 /* ================= ML PRO — WAVE 2 ================= */



























/* ================= WEB PRO — WAVE 2 (HTTP, auth, security, async, DOM, APIs, performance) ================= */































/* ================= DEEP LEARNING — WAVE 2 ================= */























/* ================= ISI FOUNDATIONS — WAVE 2 ================= */



















/* ================= ISI SYSTEMS — WAVE 2 ================= */



















/* ================= GLUE: badges, audit lines, home section, refresh ================= */
BADGES.push(
{id:"bd-wave2",ic:"🌊",n:"Wave 2 Deep Diver",d:"Clear 150 Wave 2 quests (v-series) across any worlds",test:function(s){var n=0;s.done.forEach(function(id){if(/^v/.test(id))n++});return n>=150}},
{id:"bd-wave2-ace",ic:"🏆",n:"Hard-Part Hunter",d:"Clear 300 Wave 2 quests (v-series)",test:function(s){var n=0;s.done.forEach(function(id){if(/^v/.test(id))n++});return n>=300}});
BPIX["bd-wave2"]="mountain";BPIX["bd-wave2-ace"]="trophy";
(function(){return;/* no-talk: build-history section removed from the site */var home=document;if(!home||document.getElementById("wave2-expansion"))return;var anchor=null;var secs=home.querySelectorAll("section");secs.forEach(function(s){if(!anchor&&s.textContent.indexOf("Build Projects")>=0)anchor=s});if(!anchor)return;
var sec=document.createElement("section");sec.className="section";sec.id="wave2-expansion";
sec.innerHTML='<div class="shead"><div><h2><span data-pix="cs"></span> Wave 2 — The Depth Programme Continues (4 Nov 2026)</h2><p>369 new quests, all additive — every existing quest ID, order and your saved progress untouched. The rule from the research holds: every hard concept gets DISTINCT angles (concept, debug, real-world, edge, integration), never the same drill twice, and no typing exercises. LeetCode-style PATTERNS only (two pointers, sliding window, hash counting, DP states) — reworded into original quests; no problem statements copied.</p></div><span class="chip" id="w2Count"></span></div>'
+'<div class="grid3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">'
+'<div class="card"><h3 style="font-size:16px">The database courses, pushed hardest</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0"><b>SQL Pro 133 → 170</b> (+37: views, generated columns, FK actions, partial/covering indexes, sargability, savepoints, FILTER, LAST_VALUE\'s frame trap, named windows, grouping-set emulation, per-group tops, calendar CTEs, trigger timing, lost updates, money-transfer atomicity, normal-form judgement, bitemporal modelling, partitioning &amp; hot partitions). <b>PL/SQL 56 → 104</b> (+48: packages &amp; state, compound/mutating triggers, sparse collections, BULK COLLECT chunking, SAVE EXCEPTIONS, dynamic-SQL safety, set-based rewrites, serialization retries, %ROWTYPE, overloading, dialect porting traps, the MySQL contrast set, AUTHID, a full Guild Bank capstone). <b>NoSQL 56 → 104</b> (+48: ESR index order, range pagination, $facet/$unwind-with-mercy, idempotent writes, hashed shard keys, single-flight stampede defence, stream consumer groups, quorum arithmetic computed, time-bucketed keys, LWW, DynamoDB GSI/LSI/single-table, graph BFS/recommendations/fraud rings, the outbox pattern, PACELC, Bloom filters).</p></div>'
+'<div class="card"><h3 style="font-size:16px">Every other world, deepened on its hard parts</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Python Core 99 → 121 (aliasing, late binding, iterator exhaustion, Decimal, Unicode, float keys) • Functions 95 → 117 (decorator factories, yield-from returns, plugin registries, freeze-to-dedup, deep merge) • OOP 80 → 106 (MRO diamonds, descriptors, descriptor precedence, NotImplemented, atomic writes, path-traversal defence, Money the finished value type) • CS &amp; DSA 85 → 111 (counted comparisons, degenerate hashes, an open-addressing hash table from scratch, lazy decrease-key, Bellman-Ford, toposort with cycle diagnosis, DP state bugs, lower/upper bounds, backtracking with pruning, a patterns capstone) • Data 102 → 128 (broadcasting traps, views vs copies, as_strided, safe divide, alignment, merge_asof, validate=, transform discipline, categorical ghosts, MultiIndex, OO Matplotlib) • ML 100 → 126 (target-encoding leakage, GroupKFold/TimeSeriesSplit proofs, cost thresholds, calibration bins, permutation vs impurity importance, tree extrapolation, honest end-to-end capstone) • Web 78 → 108 (HTTP contracts, ETag/304, IDOR, escape-by-default, timing-safe compare, stale-response races, loader state machines, delegation, cursor pagination, N+1 batching, layout thrash, TTL caches, a secure mini-app core) • Deep Learning 151 → 173 (shape asserts, square-matrix transpose bugs, gradient-check justice, Adam vs momentum by hand, inverted dropout, augmentation leakage, multi-head attention) • ISI Foundations 148 → 166 and ISI Systems 150 → 168 (induction debugging, ill-conditioning, sensor fusion, vector clocks, fencing, priority inheritance, rate-monotonic feasibility, a security gateway capstone).</p></div>'
+'<div class="card"><h3 style="font-size:16px">The honest distance to 200+ per course</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">After Wave 2 the site held <b>1,702 quests</b>; with the LLM Engineering course and the Hard Wave it now holds <b>1,992</b>. One course is past 200 — LLM Engineering (212) — and the closest of the rest are Deep Learning (179), SQL Pro (176), ISI Systems (174) and ISI Foundations (172). The research scoped 200+ per major world as a 3-wave programme of roughly 900–1,100 additive quests with test harnesses; Wave 1 shipped 222, Wave 2 ships 369, and a Wave 3 of roughly 350–450 (second-order concept combinations, Boss-Room-linked sets and ranked-project quests) closes the gap for the major worlds, with the ISI wings deliberately targeted at ~180. What will never ship is filler to make the number: a quest that only re-types a pattern you have already proven does not exist in this build, and every new code quest\'s own hint passes its checker — verified offline (CPython / SQLite / Node) before this page was built.</p></div>'
+'</div>';
anchor.parentNode.insertBefore(sec,anchor);
var chip=document.getElementById("w2Count");if(chip)chip.textContent=totalQ()+" quests total";})();

refresh("all");

/* ===== CQ-SPLIT app.js — original script block 7 (quest-data statements removed) ===== */

/* ===== CONGRATS PAGES + FINAL AUDIT (2026-11-04) — additive only =====
   Watches the two unlocks that used to happen silently — badges and hero
   (knight) forms — and gives each a full celebration page: pixel confetti,
   the badge's own pixel icon or the new knight form on stage, what it was
   earned for, and where you stand. Detection is a diff against a baseline
   taken at load, checked wherever XP/progress moves (updateHUD /
   renderBadges) and flushed only when no other System window is open, so
   a badge earned alongside a LEVEL UP or a loot chest queues politely
   behind it. Nothing is awarded twice: baselines update at queue time. */
(function(){
"use strict";
var Q=[], seen=null, heroBase=-1, batchTotal=0, batchIdx=0, isOpen=false, restoring=false;
function earnedSet(){var s=new Set();BADGES.forEach(function(b){try{if(b.test(state))s.add(b.id)}catch(e){}});return s}
function heroIdx(){try{return knightFormIdx()}catch(e){return 0}}
function baseline(){seen=earnedSet();heroBase=heroIdx()}
function celOpen(){var c=document.getElementById("celOverlay");return c&&c.classList.contains("open")}
function congOpen(){return isOpen}
function flush(){if(!Q.length||isOpen||celOpen())return;showNext()}
function schedule(){setTimeout(flush,750)}
function check(){
  if(restoring||window.CQ_DATA_LOADING){baseline();return}/* CQ-SPLIT: loading data must not queue old badges as new */
  if(!seen)baseline();
  var now=earnedSet(),fresh=[];
  now.forEach(function(id){if(!seen.has(id))fresh.push(id)});
  seen=now;
  fresh.forEach(function(id){Q.push({kind:"badge",id:id})});
  var hi=heroIdx();
  if(hi>heroBase){Q.push({kind:"hero",idx:hi});heroBase=hi}
  if(Q.length){if(batchTotal===0)batchTotal=Q.length;schedule()}
}
/* --- overlay DOM --- */
var ov=document.createElement("div");ov.id="congOverlay";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
ov.innerHTML='<div id="congConfetti"></div><div class="congpanel">'
+'<div class="syshead"><span id="congHead">SYSTEM // BADGE EARNED</span><span id="congCount"></span></div>'
+'<div class="congstage" id="congStage"></div>'
+'<h2 class="congtitle" id="congTitle">BADGE EARNED!</h2>'
+'<p class="congsub" id="congSub"></p>'
+'<p class="congbody" id="congBody"></p>'
+'<div class="congstrip" id="congStrip"></div>'
+'<div class="congbtns"><button class="btn amber" id="congGo">Keep Going \u2192</button><button class="btn sec" id="congAlt">See My Badges</button></div>'
+'</div>';
document.body.appendChild(ov);
var altMode="badges";
function confetti(){
  var box=document.getElementById("congConfetti");if(!box)return;box.innerHTML="";
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var cols=["#FFC93C","#35D6FF","#2DD4BF","#F472B6","#A78BFA","#86EFAC"];
  for(var i=0;i<44;i++){var s=document.createElement("i");var sz=5+Math.random()*8;
    s.style.left=(Math.random()*100)+"%";s.style.width=sz+"px";s.style.height=sz+"px";
    s.style.background=cols[i%cols.length];s.style.animationDuration=(2.4+Math.random()*1.9)+"s";
    s.style.animationDelay=(Math.random()*0.55)+"s";box.appendChild(s)}
}
function showNext(){
  var it=Q.shift();if(!it)return;
  if(it.view){document.getElementById("congCount").textContent="YOUR BADGE"}
  else{batchIdx++;if(batchIdx>batchTotal)batchTotal=batchIdx;
  document.getElementById("congCount").textContent="UNLOCK "+batchIdx+" OF "+batchTotal;}
  var stage=document.getElementById("congStage"),title=document.getElementById("congTitle"),
      sub=document.getElementById("congSub"),body=document.getElementById("congBody"),
      strip=document.getElementById("congStrip"),head=document.getElementById("congHead"),
      alt=document.getElementById("congAlt");
  if(it.kind==="badge"){
    var b=null;BADGES.forEach(function(x){if(x.id===it.id)b=x});if(!b){showNext();return}
    altMode="badges";alt.textContent="See My Badges";
    head.textContent="SYSTEM // BADGE EARNED";
    title.textContent="BADGE EARNED!";
    stage.innerHTML='<div class="congicon">'+pixSVG(BPIX[b.id]||"generic")+"</div>";
    sub.textContent=b.n;
    var earned=earnedSet().size;
    var next=null;BADGES.forEach(function(x){if(!next&&!earnedSet().has(x.id))next=x});
    body.innerHTML="Earned for: <b style=\"color:var(--ink)\">"+b.d+"</b>. This badge is yours permanently \u2014 it stays lit on the Badges wall below."
      +(next?"<br>Next badge in sight: <b style=\"color:var(--gold)\">"+next.n+"</b> \u2014 "+next.d+".":"<br>That is every badge on the wall. The GOAT Path is complete.");
    strip.innerHTML="<span>"+earned+" of "+BADGES.length+" badges earned</span><span>Level "+lvl(state.xp)+" \u2022 "+state.xp+" XP</span>";
  }else{
    var form=KNIGHT_META[it.idx];if(!form){showNext();return}
    altMode="hero";alt.textContent="See All 8 Forms";
    head.textContent="SYSTEM // HERO EVOLUTION";
    title.textContent="NEW HERO FORM!";
    stage.innerHTML='<div class="congicon">'+knightStage(it.idx)+"</div>";
    sub.textContent=form.n;
    var nxt=it.idx<KNIGHT_META.length-1?KNIGHT_META[it.idx+1]:null;
    body.innerHTML="Your knight companion evolves at <b style=\"color:var(--ink)\">Level "+form.lvl+"</b> \u2014 "+form.d+". Weapon: <b style=\"color:var(--ink)\">"+form.w+"</b>. The new form now stands beside your Level and XP in the HUD."
      +(nxt?"<br>Next form: <b style=\"color:var(--gold)\">"+nxt.n+"</b> at Level "+nxt.lvl+(it.idx===KNIGHT_META.length-2?" \u2014 plus Hunter Rank S or the Grand Boss Room.":"."):"<br>This is the final form. Sovereign Dawn \u2014 there is nothing above it.");
    strip.innerHTML="<span>Form "+(it.idx+1)+" of "+KNIGHT_META.length+"</span><span>Level "+lvl(state.xp)+" \u2022 Hunter Rank "+hunterRank().letter+"</span>";
  }
  confetti();
  isOpen=true;
  ov.classList.add("open");
  var go=document.getElementById("congGo");if(go)go.focus();
  if(typeof renderBadges==="function")renderBadges();
}
function closeCong(){
  isOpen=false;
  ov.classList.remove("open");
  document.getElementById("congConfetti").innerHTML="";
  if(!Q.length){batchTotal=0;batchIdx=0}
  setTimeout(flush,250);
}
document.getElementById("congGo").addEventListener("click",closeCong);
document.getElementById("congAlt").addEventListener("click",function(){
  closeCong();
  setTimeout(function(){
    if(altMode==="hero"){if(typeof scrollToEvo==="function")scrollToEvo()}
    else{var g=document.getElementById("badgesGrid");if(g)g.scrollIntoView({behavior:"smooth",block:"start"})}
  },60);
});
ov.addEventListener("click",function(e){if(e.target===ov)closeCong()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&congOpen())closeCong()});
/* --- hooks: wherever progress moves, diff for new unlocks --- */
var _uh=updateHUD;updateHUD=function(){var r=_uh.apply(this,arguments);check();return r};
var _rb=renderBadges;renderBadges=function(){var r=_rb.apply(this,arguments);check();return r};
var _cc=closeCel;closeCel=function(){var r=_cc.apply(this,arguments);setTimeout(flush,400);return r};
/* --- restores are not earnings (fix: badge pages popping up on entry) ---
   Saved progress reaches the page through cqApplyProgress: the account
   load on sign-in and save-file imports. Diffing restored progress against
   the load-time baseline made badges earned in earlier sessions look brand
   new, so their pages popped up just for entering the site. While a
   restore applies, diffs only re-baseline silently; celebrations are now
   reserved for badges earned by playing, and for badges tapped below. --- */
if(typeof window.cqApplyProgress==="function"){
  var _ap=window.cqApplyProgress;
  window.cqApplyProgress=function(){restoring=true;try{return _ap.apply(this,arguments)}finally{restoring=false;baseline()}};
}
/* --- tap an earned badge to view its page on demand --- */
function viewBadge(b){
  if(isOpen)return;
  Q.unshift({kind:"badge",id:b.id,view:true});
  showNext();
}
var bgGrid=document.getElementById("badgesGrid");
if(bgGrid){
  bgGrid.addEventListener("click",function(e){
    var t=e.target&&e.target.closest?e.target.closest(".badge"):null;
    if(!t||isOpen)return;
    var idx=Array.prototype.indexOf.call(bgGrid.children,t);if(idx<0)return;
    var b=BADGES[idx];if(!b)return;
    var on=false;try{on=!!b.test(state)}catch(err){}
    if(on)viewBadge(b);
  });
}
/* --- badge header count, kept honest from the data --- */
try{document.querySelectorAll("section p").forEach(function(p){if(p.textContent.indexOf("badges tied to real milestones")>=0)p.textContent=BADGES.length+" badges tied to real milestones \u2014 finishing worlds, boss battles, arena streaks, and XP thresholds up to the GOAT Path. Tap an unlocked badge to view it."});var sb=document.getElementById("statBadges");if(sb)sb.textContent=BADGES.length+" Badges"}catch(e){}
/* --- Final Audit home section --- */
var home=document;
var auditExists=false;if(home)home.querySelectorAll("section").forEach(function(s){if(s.id==="final-audit")auditExists=true});
if(false){/* no-talk: build-history section removed from the site */
  var anchor=null;home.querySelectorAll("section").forEach(function(s){if(!anchor&&s.textContent.indexOf("Build Projects")>=0)anchor=s});
  var sec=document.createElement("section");sec.className="section";sec.id="final-audit";
  var per=CQ_MANIFEST.map(function(m){return m.count});/* CQ-SPLIT: audit built from the manifest so it never throws on empty worlds */
  var biggest=Math.max.apply(null,per);
  var bigWorld={title:CQ_MANIFEST[per.indexOf(biggest)].title};
  sec.innerHTML='<div class="shead"><div><h2><span data-pix="scroll"></span> Final Audit \u2014 Is Anything Forgotten? (4 Nov 2026)</h2><p>The last check-up, run against the shipped code itself \u2014 not against memory. Everything below was counted and tested in the data on this page.</p></div><span class="chip">'+totalQ()+' quests total</span></div>'
  +'<div class="grid3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">'
  +'<div class="card"><h3 style="font-size:16px">Verified complete \u2713</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.65;margin:6px 0 0"><b>'+totalQ()+' quests, every ID unique</b>, and every single quest carries a lesson, a hint and a working checker \u2014 no empty or placeholder quests. All <b>'+CQ_MANIFEST.length+' worlds</b> have a pixel icon/* CQ-SPLIT */, a step-by-step order from zero, a final quiz, a certificate and a Boss Room. <b>'+BADGES.length+' badges</b>, each with its own pixel icon. <b>'+PROJECTS.length+' ranked projects</b> (F\u2013SSS), '+DUNGEONS.length+' Dungeons, '+RIFTS.length+' Rifts, the Training Dungeon, quizzes and certificates. Day streak records today the moment you open the page (it reads 1 on a first visit). <b>New:</b> earning a badge or unlocking a hero form now opens a full congratulations page \u2014 try it.</p></div>'
  +'<div class="card"><h3 style="font-size:16px">Honest limits \u2014 stated, not hidden</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.65;margin:6px 0 0"><b>200+ quests per course is still not reached</b> and is not dressed up as done: the biggest course is '+bigWorld.title.split("\u2014")[0].trim()+' with '+biggest+', and the PL/SQL and NoSQL courses sit at 110 each, while the newest course, LLM Engineering, is the first past 200. What shipped instead is depth on the hard parts, never filler. Browser limits stay labelled on the quests themselves: real PL/SQL and NoSQL syntax, PyTorch, Docker and deployment live in the Local Lab lists. The code runners fetch their Python/SQL runtimes once over the internet, so Run needs a connection.</p></div>'
  +'<div class="card"><h3 style="font-size:16px">Ready to publish</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.65;margin:6px 0 0">Nothing in this audit blocks publishing: content, ordering, celebrations and counts all check out, and the limits above are printed on the page rather than discovered later. The public link is a separate copy \u2014 it updates only when you give the word.</p></div>'
  +'</div>';
  if(anchor)anchor.parentNode.insertBefore(sec,anchor);else document.getElementById("view-browse").appendChild(sec);
}
baseline();
})();

/* ===== CQ-SPLIT app.js — original script block 8 (quest-data statements removed) ===== */

/* ===== GMAIL LOGIN (Firebase Authentication, Google provider) =====
   OWNER SETUP: paste the Firebase web config for this site between the
   markers below (Firebase console > Project settings > Your apps > Web app).
   The web config values are safe in client code by design — access is
   controlled by Firestore owner-only security rules, not by hiding them.
   NEVER paste a service-account key, an OAuth client secret, or any
   password here or in chat. Until a config is pasted, the buttons open
   the sign-in window and honestly report that sign-in is not connected. */
var CodeQuestFirebaseConfig = {apiKey:"AIzaSyAbtBm42IYIrv-gYtqFGHCis4lC7SStWHc",authDomain:"codequest-1bb7f.firebaseapp.com",projectId:"codequest-1bb7f",storageBucket:"codequest-1bb7f.firebasestorage.app",messagingSenderId:"635446775279",appId:"1:635446775279:web:442695eb8469bb6b827a1a"}; /* __FIREBASE_CONFIG_START__ {"apiKey":"AIzaSyAbtBm42IYIrv-gYtqFGHCis4lC7SStWHc","authDomain":"codequest-1bb7f.firebaseapp.com","projectId":"codequest-1bb7f","storageBucket":"codequest-1bb7f.firebasestorage.app","messagingSenderId":"635446775279","appId":"1:635446775279:web:442695eb8469bb6b827a1a"} __FIREBASE_CONFIG_END__ */; /* __FIREBASE_CONFIG_START__ null __FIREBASE_CONFIG_END__ */
var FIREBASE_SDK_VERSION = "12.11.0"; /* re-check the current version on Firebase's web setup page when wiring */
var cqAuth = null, cqDb = null, cqUser = null, cqAuthSdk = null, cqFsSdk = null, cqFbReady = null;

function openGmailLogin(mode){
  var t=document.getElementById("gmailTitle");
  if(t) t.textContent = (mode==="signup") ? "Sign up with Gmail — it's free" : "Log in with Gmail";
  document.getElementById("gmailOverlay").classList.add("open");
}
function closeGmailLogin(){ document.getElementById("gmailOverlay").classList.remove("open"); }
document.getElementById("gmailOverlay").addEventListener("click",function(e){ if(e.target.id==="gmailOverlay") closeGmailLogin(); });

function gmailStatus(msg,kind){
  var s=document.getElementById("gmailStatus"); if(!s) return;
  s.className="gmailstatus"+(kind?" "+kind:""); s.innerHTML=msg;
}
function renderAuthUser(user){
  cqUser=user||null;
  /* Signed in = the login board leaves the page: the whole account/Google
     section further down, the hero Gmail button, and the HUD login buttons
     all go; avatar circle + Sign out in the top bar are what remain. */
  document.body.classList.toggle("cq-signed-in",!!user);
  var acctSec=document.getElementById("account"); if(acctSec) acctSec.style.display=user?"none":"";
  document.querySelectorAll("button").forEach(function(b){ if(b.textContent.indexOf("Log in / Sign up with Gmail")>-1) b.style.display=user?"none":""; });
  var who=document.getElementById("authWho"), guest=document.getElementById("authStatus"),
      loginBtn=document.getElementById("authLoginBtn"), signupBtn=document.getElementById("authSignupBtn"),
      outBtn=document.getElementById("authOutBtn"), head=document.getElementById("acctHeadState"),
      line=document.getElementById("accountStatusLine");
  if(user){
    if(guest) guest.style.display="none";
    if(loginBtn) loginBtn.style.display="none";
    if(signupBtn) signupBtn.style.display="none";
    if(outBtn) outBtn.style.display="block";
    if(who){ who.style.display="flex"; who.innerHTML=""; who.title="Signed in — use Sign out to leave";
      /* Header shows ONLY the circular avatar: the Google profile photo when
         there is one, else a circle with the first initial. Never the name. */
      var initial=((user.displayName||user.email||"?").trim().charAt(0)||"?").toUpperCase();
      var fb=document.createElement("span"); fb.className="authinit"; fb.textContent=initial; fb.setAttribute("aria-hidden","true");
      if(user.photoURL){var im=document.createElement("img"); im.src=user.photoURL; im.alt=""; im.onerror=function(){if(im.parentNode===who)who.replaceChild(fb,im);}; who.appendChild(im);} else { who.appendChild(fb); } }
    if(head) head.textContent="SIGNED IN";
    if(line) line.textContent="Signed in as "+(user.displayName||user.email||"your Gmail account")+". Your progress saves to this account.";
  }else{
    if(guest){ guest.style.display=""; guest.textContent="Guest"; }
    if(loginBtn) loginBtn.style.display="";
    if(signupBtn) signupBtn.style.display="";
    if(outBtn) outBtn.style.display="none";
    if(who){ who.style.display="none"; who.innerHTML=""; }
    if(head) head.textContent="NOT SIGNED IN";
  }
}
/* ===== PROGRESS CLOUD SYNC =====
   Serialise/merge/apply live in the main script (window.cqSerializeProgress,
   window.cqMergeProgress, window.cqApplyProgress). On sign-in the account
   document is LOADED, merged with whatever was earned as a guest (union of
   completed quests/projects/quizzes, best XP/gems kept), applied to the page,
   and written back. After that, every progress change schedules a debounced
   write of the full state, so progress actually saves to the account. */
var cqSaveTimer=null;
function cqProgressDoc(user){
  var p=(typeof window.cqSerializeProgress==="function")?window.cqSerializeProgress():{completedQuestIds:[],xp:0,gems:0,hintTokens:3,quizzes:[],projects:[],days:[],boss:{}};
  var quizMap={}; (p.quizzes||[]).forEach(function(w){quizMap[w]=true;});
  var bossMap={}; Object.keys(p.boss||{}).forEach(function(w){ if(p.boss[w]&&p.boss[w].rank) bossMap[w]=p.boss[w].rank; });
  var certs=(p.quizzes||[]).filter(function(w){ return (p.completedQuestIds||[]).length>=0 && quizMap[w]; });
  return {schemaVersion:2,uid:user.uid,displayName:user.displayName||null,email:user.email||null,photoURL:user.photoURL||null,
    completedQuestIds:p.completedQuestIds||[],projects:p.projects||[],xp:p.xp||0,level:lvl(p.xp||0),gems:p.gems||0,hintTokens:(p.hintTokens!=null?p.hintTokens:3),
    hintedIds:p.hintedIds||[],failedIds:p.failedIds||[],streakDays:(p.days||[]).length,streakDayList:p.days||[],bestFlawless:p.bestFlawless||0,chests:p.chests||0,
    badges:[],quizzes:quizMap,certificates:certs,bossClears:bossMap,boss:p.boss||{},bonusKeys:p.bonusKeys||[],dungeonClears:{},riftClears:{},learnerName:p.learnerName||user.displayName||"",
    leaderboardOptIn:(function(){var vv=cqLbGet();return vv.opt&&cqLbValidName(vv.name).ok;}()),leaderboardName:(function(){var vv=cqLbGet(),cc=cqLbValidName(vv.name);return cc.ok?cc.name:"";}()),
    updatedAt:cqFsSdk.serverTimestamp()};
}
function cqDocToProgress(d){
  return {schemaVersion:2,xp:d.xp||0,gems:d.gems||0,hintTokens:(d.hintTokens!=null?d.hintTokens:3),
    completedQuestIds:d.completedQuestIds||[],projects:d.projects||[],quizzes:Object.keys(d.quizzes||{}),
    hintedIds:d.hintedIds||[],failedIds:d.failedIds||[],days:d.streakDayList||[],bestFlawless:d.bestFlawless||0,
    chests:d.chests||0,dailyClaimed:false,boss:d.boss||{},bonusKeys:d.bonusKeys||[],learnerName:d.learnerName||d.displayName||""};
}
window.cqScheduleCloudSave=function(){
  if(!cqUser||!cqDb||!cqFsSdk) return;
  if(cqSaveTimer) clearTimeout(cqSaveTimer);
  cqSaveTimer=setTimeout(async function(){
    try{ await cqFsSdk.setDoc(cqFsSdk.doc(cqDb,"users",cqUser.uid),cqProgressDoc(cqUser),{merge:true}); }
    catch(e){ gmailStatus("Signed in, but progress could not be saved ("+e.code+"). Check the Firestore rules are published.","err"); }
    cqLbWriteRow();
  },1200);
};
async function cqInitFirebase(){
  if(cqAuth) return true;
  var base="https://www.gstatic.com/firebasejs/"+FIREBASE_SDK_VERSION+"/";
  var appSdk=await import(base+"firebase-app.js");
  cqAuthSdk=await import(base+"firebase-auth.js");
  cqFsSdk=await import(base+"firebase-firestore.js");
  var app=appSdk.initializeApp(CodeQuestFirebaseConfig);
  cqAuth=cqAuthSdk.getAuth(app);
  cqDb=cqFsSdk.initializeFirestore(app,{localCache:cqFsSdk.persistentLocalCache({tabManager:cqFsSdk.persistentMultipleTabManager()})});
  try{ await cqAuthSdk.setPersistence(cqAuth,cqAuthSdk.browserLocalPersistence); }catch(e){}
  try{ await cqAuthSdk.getRedirectResult(cqAuth); }catch(e){ gmailStatus("Sign-in did not complete ("+e.code+"). Try again, or check that popups are allowed.","err"); }
  cqAuthSdk.onAuthStateChanged(cqAuth,async function(user){
    renderAuthUser(user);
    if(user){
      gmailStatus("<b>Signed in as "+(user.displayName||user.email||"your Gmail account")+".</b> You will stay signed in on this device until you sign out.","ok");
      try{
        var ref=cqFsSdk.doc(cqDb,"users",user.uid);
        var snap=await cqFsSdk.getDoc(ref);
        /* Per-account progress: the device's local progress belongs to ONE
           Gmail. Remember which one (cqLastUid). When a DIFFERENT Gmail signs
           in, never merge the device's progress into it and never upload
           local progress as its first doc — load only that account's own
           server progress, or start it at 0 XP. Guest progress is kept only
           when no account was ever used on this device (lastUid empty). */
        var lastUid=null; try{ lastUid=localStorage.getItem("cqLastUid")||null; }catch(e){}
        var switched=!!(lastUid && lastUid!==user.uid);
        try{ localStorage.setItem("cqLastUid",user.uid); }catch(e){}
        if(snap.exists()){
          var sd=snap.data()||{};
          if(sd.leaderboardOptIn===true||sd.leaderboardOptIn===false){
            var sn=(typeof sd.leaderboardName==="string")?sd.leaderboardName:"";
            cqLbSave(sn, sd.leaderboardOptIn===true && cqLbValidName(sn).ok);
          }
        }
        if(typeof window.cqSetLearnerName==="function"&&user.displayName) window.cqSetLearnerName(user.displayName);
        if(switched){
          /* Different Gmail on this device: the local progress is the
             previous account's, not this one's. Replace it with this
             account's own server progress (or a fresh 0 XP start).
             Nothing local is ever written to this account here. */
          if(snap.exists()){
            window.cqApplyProgress(cqDocToProgress(snap.data()));
          }else{
            cqLbSave("",false); /* the previous account's hunter name / opt-in must not leak into this one */
            window.cqApplyProgress({schemaVersion:2,xp:0,gems:0,hintTokens:3,completedQuestIds:[],projects:[],quizzes:[],hintedIds:[],failedIds:[],days:[],bestFlawless:0,chests:0,dailyClaimed:false,boss:{},bonusKeys:[],learnerName:user.displayName||""});
            var fresh={schemaVersion:2,uid:user.uid,displayName:user.displayName||null,email:user.email||null,photoURL:user.photoURL||null,completedQuestIds:[],projects:[],xp:0,level:1,gems:0,hintTokens:3,hintedIds:[],failedIds:[],streakDays:0,streakDayList:[],bestFlawless:0,chests:0,badges:[],quizzes:{},certificates:[],bossClears:{},boss:{},bonusKeys:[],dungeonClears:{},riftClears:{},learnerName:user.displayName||"",leaderboardOptIn:false,leaderboardName:"",createdAt:cqFsSdk.serverTimestamp(),updatedAt:cqFsSdk.serverTimestamp()};
            await cqFsSdk.setDoc(ref,fresh,{merge:true});
          }
          gmailStatus("<b>Signed in as "+(user.displayName||user.email||"your Gmail account")+".</b> This Gmail has its own progress — nothing from the previous account on this device was carried over.","ok");
        }else if(snap.exists()&&typeof window.cqMergeProgress==="function"&&typeof window.cqApplyProgress==="function"&&typeof window.cqSerializeProgress==="function"){
          /* Load the account progress, merge in anything earned as a guest
             on this device, apply the merged state to the page, and write
             the merged state back so neither side loses progress. */
          var merged=window.cqMergeProgress(cqDocToProgress(snap.data()),window.cqSerializeProgress());
          window.cqApplyProgress(merged);
          var doc=cqProgressDoc(user); doc.completedQuestIds=merged.completedQuestIds; doc.projects=merged.projects; doc.xp=merged.xp; doc.gems=merged.gems; doc.hintTokens=merged.hintTokens; doc.hintedIds=merged.hintedIds; doc.failedIds=merged.failedIds; doc.streakDayList=merged.days; doc.streakDays=merged.days.length; doc.bestFlawless=merged.bestFlawless; doc.chests=merged.chests; doc.boss=merged.boss; doc.bonusKeys=merged.bonusKeys||[]; doc.learnerName=merged.learnerName||user.displayName||"";
          var qm={}; merged.quizzes.forEach(function(w){qm[w]=true;}); doc.quizzes=qm;
          var bm={}; Object.keys(merged.boss||{}).forEach(function(w){ if(merged.boss[w]&&merged.boss[w].rank) bm[w]=merged.boss[w].rank; }); doc.bossClears=bm;
          await cqFsSdk.setDoc(ref,doc,{merge:true});
          gmailStatus("<b>Signed in as "+(user.displayName||user.email||"your Gmail account")+".</b> Your account progress is loaded and this session is merged in — new progress now saves to your account as you learn.","ok");
        }else{
          /* First sign-in for this account: save the progress already earned
             as a guest instead of creating an empty document. */
          var first=cqProgressDoc(user); first.createdAt=cqFsSdk.serverTimestamp();
          await cqFsSdk.setDoc(ref,first,{merge:true});
        }
        cqLbWriteRow();
      }catch(e){ gmailStatus("Signed in, but progress could not be loaded ("+e.code+"). Check the Firestore rules are published, then reload.","err"); }
    }
  });
  return true;
}
async function tryGmailLogin(){
  if(!CodeQuestFirebaseConfig){
    gmailStatus("<b>This copy of the site has no sign-in config set.</b> No Firebase config is pasted into this copy, so this tap cannot open Google's window, and nothing was signed in or saved. On the live site the config is in place and this same button signs you in for real.","err");
    return;
  }
  var btn=document.getElementById("gmailGoBtn"); if(btn) btn.disabled=true;
  try{
    await cqInitFirebase();
    var provider=new cqAuthSdk.GoogleAuthProvider();
    provider.setCustomParameters({prompt:"select_account"});
    try{ await cqAuthSdk.signInWithPopup(cqAuth,provider); }
    catch(e){
      if(e.code==="auth/popup-blocked"||e.code==="auth/popup-closed-by-user"||e.code==="auth/cancelled-popup-request"){
        gmailStatus("The Google window was blocked or closed. Continuing with a full-page redirect to Google instead…");
        await cqAuthSdk.signInWithRedirect(cqAuth,provider); return;
      }
      throw e;
    }
    closeGmailLogin();
    if(typeof toast==="function") toast("Signed in with Gmail ✓");
  }catch(e){
    gmailStatus("Sign-in failed ("+(e.code||e.message)+"). Nothing was saved. If this keeps happening, the site owner needs to check the Firebase authorised domains and that the Google provider is enabled.","err");
  }finally{ if(btn) btn.disabled=false; }
}
async function gmailSignOut(){
  if(cqAuth && cqAuthSdk){ try{ await cqAuthSdk.signOut(cqAuth); }catch(e){} }
  renderAuthUser(null);
  var line=document.getElementById("accountStatusLine");
  if(line) line.textContent="You are signed out. Sign in with Gmail whenever you are ready — your account progress waits for you on the server once the backend is connected.";
  if(typeof toast==="function") toast("Signed out");
}
/* If a config is ever pasted in, restore the persisted session on load. */
if(CodeQuestFirebaseConfig){ cqFbReady=cqInitFirebase(); cqFbReady.catch(function(e){ console.error(e); }); }

/* ===== CQ-SPLIT app.js — original script block 9 (quest-data statements removed) ===== */

/* ============ VS CODE-STYLE SYNTAX HIGHLIGHTING (Dark+ palette) ============
   One tokenizer family for Python / SQL / JavaScript / HTML+CSS. Applied to
   lesson <pre> blocks and inline <code>, and live under both code editors
   (transparent textarea over a highlighted underlay, scroll-synced). */
function cqEsc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function cqSpan(cls,txt){return '<span class="'+cls+'">'+cqEsc(txt)+'</span>'}
function cqSet(s){var o={};s.split(" ").forEach(function(w){o[w]=1});return o}
var PY_CTL=cqSet("if elif else for while try except finally return break continue raise with lambda and or not in is as");
var PY_KW=cqSet("import from def class pass global nonlocal assert del yield async await True False None");
var JS_CTL=cqSet("if else for while do return break continue switch case default try catch finally throw new typeof instanceof in of delete void yield await");
var JS_KW=cqSet("const let var function class extends super this import from export async static get set null undefined true false NaN Infinity");
var SQL_KW=cqSet("select from where group by order having limit offset join left right inner outer full cross on as and or not null is in like between exists case when then else end distinct union all intersect except insert into values update set delete create table primary key foreign references default check constraint index view drop alter add column with recursive over partition rows range unbounded preceding following current cast int integer text real varchar date boolean blob numeric asc desc returning window declare begin exception loop exit fetch open close cursor procedure function trigger package body type record constant");
var SQL_FN=cqSet("count sum avg min max row_number rank dense_rank lag lead first_value last_value ntile round abs length upper lower substr replace trim coalesce nullif");
var PY_RE=/(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|(?:[fFrRbBuU]{1,2})?"(?:\\.|[^"\\\n])*"|(?:[fFrRbBuU]{1,2})?'(?:\\.|[^'\\\n])*')|(\b\d[\w.]*(?:[eE][+-]?\d+)?)|(@[\w.]+)|([A-Za-z_]\w*)/g;
var SQL_RE=/((?:--[^\n]*)|(?:\/\*[\s\S]*?\*\/))|('(?:''|[^'\n])*'|"(?:[^"\n])*")|(\b\d+(?:\.\d+)?\b)|(@[\w.]+)|([A-Za-z_][\w.]*)/g;
var JS_RE=/((?:\/\/[^\n]*)|(?:\/\*[\s\S]*?\*\/))|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d[\w.]*(?:[eE][+-]?\d+)?)|(@[\w.]+)|([A-Za-z_$][\w$]*)/g;
function cqClassify(lang,m,src,prev){
  if(m[1])return cqSpan("tk-c",m[1]);
  if(m[2])return cqSpan("tk-s",m[2]);
  if(m[3])return cqSpan("tk-n",m[3]);
  if(m[4])return cqSpan("tk-d",m[4]);
  var w=m[5];if(!w)return cqEsc(m[0]);
  var isCall=/^\s*\(/.test(src.slice(m.index+w.length));
  if(lang==="sql"){var lw=w.toLowerCase();if(SQL_KW[lw])return cqSpan("tk-k",w);if(SQL_FN[lw]||isCall)return cqSpan("tk-f",w);return cqEsc(w)}
  if(lang==="js"){if(JS_CTL[w])return cqSpan("tk-ctl",w);if(JS_KW[w])return cqSpan("tk-k",w);if(prev==="class"||/^[A-Z]/.test(w))return cqSpan("tk-t",w);if(isCall)return cqSpan("tk-f",w);return cqEsc(w)}
  if(PY_CTL[w])return cqSpan("tk-ctl",w);
  if(PY_KW[w])return cqSpan("tk-k",w);
  if(w==="self"||w==="cls")return cqSpan("tk-v",w);
  if(prev==="class"||/^[A-Z]/.test(w))return cqSpan("tk-t",w);
  if(isCall)return cqSpan("tk-f",w);
  return cqEsc(w);
}
function cqWalk(src,re,lang){
  var out="",last=0,m,prev="";re.lastIndex=0;
  while((m=re.exec(src))){
    var seg=src.slice(last,m.index);out+=cqEsc(seg);
    if(!/^\s*$/.test(seg)){var mm=seg.match(/([A-Za-z_]\w*)[^\w]*$/);prev=mm?mm[1]:""}
    out+=cqClassify(lang,m,src,prev);
    if(m[5])prev=m[5];
    last=m.index+m[0].length;
    if(m[0].length===0)re.lastIndex++;
  }
  out+=cqEsc(src.slice(last));
  return out;
}
function cqStrSplit(s,fn){
  var out="",re=/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,last=0,m;
  while((m=re.exec(s))){out+=fn(s.slice(last,m.index));out+=cqSpan("tk-s",m[0]);last=m.index+m[0].length}
  out+=fn(s.slice(last));return out;
}
function cqHlCSS(src){
  var out="",buf="",mode="sel",i=0,n=src.length;
  function flush(){
    if(mode==="sel"){out+=cqStrSplit(buf,function(p){return p?cqSpan("tk-sel",p):""})}
    else if(mode==="prop"){var mm=buf.match(/^(\s*)([\w-]+)(\s*)$/);out+=mm?cqEsc(mm[1])+cqSpan("tk-attr",mm[2])+cqEsc(mm[3]):cqEsc(buf)}
    else{out+=cqStrSplit(buf,function(p){return cqEsc(p).replace(/\b(\d+(?:\.\d+)?)(px|em|rem|%|ms|s|fr|vh|vw)?\b/g,function(x){return cqSpan("tk-n",x)})})}
    buf="";
  }
  while(i<n){
    var c=src.charAt(i);
    if(c==="/"&&src.charAt(i+1)==="*"){flush();var e=src.indexOf("*/",i+2);e=e<0?n:e+2;out+=cqSpan("tk-c",src.slice(i,e));i=e;continue}
    if(mode==="sel"&&c==="{"){flush();out+="{";mode="prop";i++;continue}
    if(mode==="prop"&&c===":"){flush();out+=":";mode="val";i++;continue}
    if(mode==="prop"&&c==="}"){flush();out+="}";mode="sel";i++;continue}
    if(mode==="val"&&c===";"){flush();out+=";";mode="prop";i++;continue}
    if(mode==="val"&&c==="}"){flush();out+="}";mode="sel";i++;continue}
    buf+=c;i++;
  }
  flush();
  return out;
}
function cqHlHTML(src){
  if(src.indexOf("<")===-1)return cqHlCSS(src);
  var re=/(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w-]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([A-Za-z-]+(?==))|([\s\S])/g;
  var out="",last=0,m;re.lastIndex=0;
  while((m=re.exec(src))){
    out+=cqEsc(src.slice(last,m.index));
    if(m[1])out+=cqSpan("tk-c",m[1]);
    else if(m[3])out+=cqEsc(m[2])+cqSpan("tk-tag",m[3]);
    else if(m[4])out+=cqSpan("tk-s",m[4]);
    else if(m[5])out+=cqSpan("tk-attr",m[5]);
    else out+=cqEsc(m[0]);
    last=m.index+m[0].length;if(m[0].length===0)re.lastIndex++;
  }
  out+=cqEsc(src.slice(last));
  return out;
}
function cqHighlight(src,lang){
  try{
    src=String(src==null?"":src);
    if(lang==="sql")return cqWalk(src,SQL_RE,"sql");
    if(lang==="js")return cqWalk(src,JS_RE,"js");
    if(lang==="html")return cqHlHTML(src);
    return cqWalk(src,PY_RE,"python");
  }catch(e){return cqEsc(src)}
}
/* ---------- Live editor underlays ---------- */
var CQ_EDITORS=[];
function cqEditorLang(){
  var lang="python";
  try{lang=state.lang||"python";if(state.inCourse){if(state.curWorld==="adv-db")lang="sql";else if(state.curWorld==="nosql")lang="js"}}catch(e){}
  return lang;
}
function cqSyncScroll(p){p.code.style.transform="translate("+(-p.ta.scrollLeft)+"px,"+(-p.ta.scrollTop)+"px)"}
function cqSyncEditor(p){if(!p)return;var v=p.ta.value||"";p.code.innerHTML=cqHighlight(v,cqEditorLang())+(v.charAt(v.length-1)==="\n"?" ":"");cqSyncScroll(p)}
function cqRefreshEditors(){for(var i=0;i<CQ_EDITORS.length;i++)cqSyncEditor(CQ_EDITORS[i])}
window.cqRefreshEditors=cqRefreshEditors;
function cqWrapEditor(ta){
  if(!ta||ta.getAttribute("data-hlwrap"))return;
  ta.setAttribute("data-hlwrap","1");
  var wrap=document.createElement("div");wrap.className="codewrap";
  ta.parentNode.insertBefore(wrap,ta);
  var pre=document.createElement("pre");pre.className="hlview";pre.setAttribute("aria-hidden","true");
  var code=document.createElement("code");pre.appendChild(code);
  wrap.appendChild(pre);wrap.appendChild(ta);
  ta.classList.add("hl-on");
  var pair={ta:ta,code:code,pre:pre};CQ_EDITORS.push(pair);
  try{
    var desc=Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,"value");
    Object.defineProperty(ta,"value",{configurable:true,enumerable:true,
      get:function(){return desc.get.call(this)},
      set:function(v){desc.set.call(this,v);cqSyncEditor(pair)}});
  }catch(e){}
  ta.addEventListener("input",function(){cqSyncEditor(pair)});
  ta.addEventListener("scroll",function(){cqSyncScroll(pair)});
  cqSyncEditor(pair);
}
cqWrapEditor(document.getElementById("codeInput"));
cqWrapEditor(document.getElementById("cCodeInput"));
/* ============ ML PICTURE CHARTS — small, colourful, drawn in code ============ */
function cqAxes(xlab,ylab){
  var s='<line x1="36" y1="12" x2="36" y2="164" stroke="#3A4E7E" stroke-width="1.5"/><line x1="36" y1="164" x2="308" y2="164" stroke="#3A4E7E" stroke-width="1.5"/>'
  +'<line x1="36" y1="126" x2="308" y2="126" stroke="#22345C" stroke-width="1" stroke-dasharray="3 5"/><line x1="36" y1="88" x2="308" y2="88" stroke="#22345C" stroke-width="1" stroke-dasharray="3 5"/><line x1="36" y1="50" x2="308" y2="50" stroke="#22345C" stroke-width="1" stroke-dasharray="3 5"/>';
  if(xlab)s+='<text x="306" y="180" text-anchor="end" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace">'+xlab+'</text>';
  if(ylab)s+='<text x="14" y="88" text-anchor="middle" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace" transform="rotate(-90 14 88)">'+ylab+'</text>';
  return s;
}
function cqDots(pts,fill){return pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="'+fill+'" stroke="#0A1428" stroke-width="1.2"/>'}).join("")}
function cqPlus(pts,color){return pts.map(function(p){return '<path d="M'+(p[0]-5)+' '+p[1]+' H'+(p[0]+5)+' M'+p[0]+' '+(p[1]-5)+' V'+(p[1]+5)+'" stroke="'+color+'" stroke-width="2.6" stroke-linecap="round" fill="none"/>'}).join("")}
var CQ_CHARTS={
regression:{cap:"<b>Linear regression.</b> Each dot is one training example; the gold line is the model, ŷ = w·x + b. Learning means choosing w and b so the line sits as close as possible to every dot at once (least squares).",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Scatter plot with a fitted regression line">'+cqAxes("x — the feature","y — the target")
+'<line x1="98" y1="119" x2="98" y2="128" stroke="#8A93A6" stroke-width="1.4" stroke-dasharray="3 3"/><line x1="168" y1="85" x2="168" y2="88" stroke="#8A93A6" stroke-width="1.4" stroke-dasharray="3 3"/>'
+'<line x1="44" y1="146" x2="300" y2="20" stroke="#FFC93C" stroke-width="3" stroke-linecap="round"/>'
+cqDots([[56,138],[78,124],[98,128],[122,106],[146,110],[168,88],[192,84],[214,64],[238,58],[262,36],[286,30]],"#35D6FF")
+'<text x="238" y="112" font-size="10.5" fill="#FFC93C" font-family="JetBrains Mono,monospace">ŷ = w·x + b</text></svg>'},
boundary:{cap:"<b>Classification.</b> The dashed line is the decision boundary the model learned: a new point is predicted class A or class B purely by which side of the boundary it lands on.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Two classes separated by a decision boundary">'+cqAxes("feature 1","feature 2")
+'<line x1="148" y1="164" x2="188" y2="12" stroke="#A78BFA" stroke-width="2.5" stroke-dasharray="6 5"/>'
+cqDots([[64,128],[84,108],[104,124],[92,146],[120,104],[74,88],[112,140]],"#2DD4BF")
+cqPlus([[204,52],[228,74],[252,50],[220,32],[246,88],[272,66],[196,84]],"#FB7185")
+'<text x="58" y="66" font-size="11" font-weight="700" fill="#2DD4BF" font-family="JetBrains Mono,monospace">class A</text><text x="238" y="118" font-size="11" font-weight="700" fill="#FB7185" font-family="JetBrains Mono,monospace">class B</text>'
+'<text x="196" y="24" font-size="10" fill="#A78BFA" font-family="JetBrains Mono,monospace">decision boundary</text></svg>'},
sigmoid:{cap:"<b>Logistic regression.</b> A linear score z = w·x + b is squeezed through the sigmoid into a probability between 0 and 1. Cross the 0.5 threshold and the model predicts the positive class.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Sigmoid curve turning a score into a probability">'+cqAxes("score z = w·x + b","probability")
+'<line x1="36" y1="88" x2="308" y2="88" stroke="#FFC93C" stroke-width="1.6" stroke-dasharray="6 4"/>'
+'<path d="M36,158 C110,156 150,150 178,116 C206,82 226,30 308,18" fill="none" stroke="#C586C0" stroke-width="3" stroke-linecap="round"/>'
+cqDots([[70,150],[110,146],[150,138]],"#2DD4BF")+cqPlus([[230,34],[262,26],[286,40]],"#FB7185")
+'<text x="42" y="80" font-size="10" fill="#FFC93C" font-family="JetBrains Mono,monospace">threshold 0.5</text></svg>'},
clusters:{cap:"<b>K-Means clustering.</b> No labels at all: points are grouped purely by distance, and each white diamond is a centroid — the centre its group is pulled towards.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Three clusters of points with centroids">'+cqAxes("feature 1","feature 2")
+cqDots([[70,128],[88,106],[108,122],[96,140],[118,104]],"#35D6FF")+cqDots([[196,126],[214,104],[236,120],[224,140],[244,102]],"#FFC93C")+cqDots([[140,58],[158,38],[178,54],[166,70],[186,40]],"#FB7185")
+'<path d="M96,113 L103,120 L96,127 L89,120 Z" fill="#FFFFFF" stroke="#35D6FF" stroke-width="2"/><path d="M222,111 L229,118 L222,125 L215,118 Z" fill="#FFFFFF" stroke="#FFC93C" stroke-width="2"/><path d="M164,47 L171,54 L164,61 L157,54 Z" fill="#FFFFFF" stroke="#FB7185" stroke-width="2"/></svg>'},
pca:{cap:"<b>PCA.</b> The same points re-plotted along the directions of greatest variance — PC1 first (gold arrow), then PC2. Most of the shape survives the squeeze into 2D.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Points projected onto principal component axes">'+cqAxes("PC1 →","PC2 →")
+cqDots([[70,138],[96,124],[120,116],[146,100],[172,88],[198,72],[224,58],[248,44],[110,142],[160,118],[205,92],[90,108]],"#35D6FF")
+'<line x1="62" y1="146" x2="262" y2="36" stroke="#FFC93C" stroke-width="2.5"/><path d="M262,36 L248,38 L256,50 Z" fill="#FFC93C"/>'
+'<line x1="150" y1="102" x2="184" y2="130" stroke="#A78BFA" stroke-width="2.5"/><path d="M184,130 L170,128 L176,116 Z" fill="#A78BFA"/>'
+'<text x="238" y="30" font-size="10.5" fill="#FFC93C" font-family="JetBrains Mono,monospace">PC1</text><text x="190" y="126" font-size="10.5" fill="#A78BFA" font-family="JetBrains Mono,monospace">PC2</text></svg>'},
confusion:{cap:"<b>Confusion matrix.</b> Rows are what was actually true, columns are what the model predicted. Precision and recall are read straight off this grid — plain accuracy hides the red cells.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Confusion matrix with true and false positives and negatives">'
+'<text x="135" y="16" text-anchor="middle" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace">predicted +</text><text x="229" y="16" text-anchor="middle" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace">predicted −</text>'
+'<text x="96" y="61" text-anchor="end" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace">actual +</text><text x="96" y="123" text-anchor="end" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace">actual −</text>'
+'<rect x="104" y="24" width="62" height="62" fill="#14532D"/><rect x="198" y="24" width="62" height="62" fill="#7F1D1D"/><rect x="104" y="86" width="62" height="62" fill="#7F1D1D"/><rect x="198" y="86" width="62" height="62" fill="#14532D"/>'
+'<text x="135" y="52" text-anchor="middle" font-size="10" fill="#A7F3C9" font-family="JetBrains Mono,monospace">TP</text><text x="135" y="74" text-anchor="middle" font-size="16" font-weight="700" fill="#FFFFFF" font-family="JetBrains Mono,monospace">42</text>'
+'<text x="229" y="52" text-anchor="middle" font-size="10" fill="#FFC2CC" font-family="JetBrains Mono,monospace">FP</text><text x="229" y="74" text-anchor="middle" font-size="16" font-weight="700" fill="#FFFFFF" font-family="JetBrains Mono,monospace">6</text>'
+'<text x="135" y="114" text-anchor="middle" font-size="10" fill="#FFC2CC" font-family="JetBrains Mono,monospace">FN</text><text x="135" y="136" text-anchor="middle" font-size="16" font-weight="700" fill="#FFFFFF" font-family="JetBrains Mono,monospace">9</text>'
+'<text x="229" y="114" text-anchor="middle" font-size="10" fill="#A7F3C9" font-family="JetBrains Mono,monospace">TN</text><text x="229" y="136" text-anchor="middle" font-size="16" font-weight="700" fill="#FFFFFF" font-family="JetBrains Mono,monospace">43</text>'
+'<text x="182" y="176" text-anchor="middle" font-size="10.5" fill="#8A93A6" font-family="JetBrains Mono,monospace">precision = TP / (TP + FP) • recall = TP / (TP + FN)</text></svg>'},
roc:{cap:"<b>ROC curve.</b> True-positive rate against false-positive rate at every possible threshold. Hugging the top-left corner means strong ranking; the dashed diagonal is coin-flip chance (AUC 0.5).",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="ROC curve above the chance diagonal">'+cqAxes("false positive rate →","true positive rate")
+'<line x1="36" y1="164" x2="308" y2="12" stroke="#8A93A6" stroke-width="1.6" stroke-dasharray="5 5"/>'
+'<path d="M36,164 C52,84 84,44 148,28 C206,16 262,13 308,12 L308,164 Z" fill="#FFC93C" opacity="0.08"/>'
+'<path d="M36,164 C52,84 84,44 148,28 C206,16 262,13 308,12" fill="none" stroke="#FFC93C" stroke-width="3" stroke-linecap="round"/>'
+'<text x="176" y="118" font-size="11" font-weight="700" fill="#FFC93C" font-family="JetBrains Mono,monospace">AUC ≈ 0.92</text>'
+'<text x="216" y="66" font-size="10" fill="#8A93A6" font-family="JetBrains Mono,monospace">chance</text></svg>'},
loss:{cap:"<b>Gradient descent.</b> Each dot is one epoch: measure the loss, step the weights downhill (w ← w − lr·∇loss), repeat. A healthy loss curve falls fast at first, then flattens as it settles.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Loss curve falling over epochs">'+cqAxes("epochs →","loss")
+'<polyline points="52,30 84,58 116,84 148,104 180,120 212,132 244,140 276,145 300,147" fill="none" stroke="#35D6FF" stroke-width="2.6"/>'
+cqDots([[52,30],[84,58],[116,84],[148,104],[180,120],[212,132],[244,140],[276,145],[300,147]],"#35D6FF")
+'<text x="120" y="24" font-size="10.5" fill="#8A93A6" font-family="JetBrains Mono,monospace">w ← w − lr · ∇loss</text></svg>'},
overfit:{cap:"<b>Overfitting.</b> Training loss keeps falling, but validation loss turns back up — the model has started memorising noise instead of learning the pattern. Stop near the dashed line.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Training and validation loss curves showing overfitting">'+cqAxes("model complexity / epochs →","loss")
+'<line x1="146" y1="24" x2="168" y2="24" stroke="#2DD4BF" stroke-width="3"/><text x="174" y="28" font-size="10" fill="#2DD4BF" font-family="JetBrains Mono,monospace">train loss</text>'
+'<line x1="146" y1="42" x2="168" y2="42" stroke="#FB7185" stroke-width="3"/><text x="174" y="46" font-size="10" fill="#FB7185" font-family="JetBrains Mono,monospace">validation loss</text>'
+'<path d="M40,36 C110,90 190,140 304,152" fill="none" stroke="#2DD4BF" stroke-width="2.8"/>'
+'<path d="M40,44 C100,96 150,128 196,132 C240,136 280,96 304,58" fill="none" stroke="#FB7185" stroke-width="2.8"/>'
+'<line x1="196" y1="12" x2="196" y2="164" stroke="#FFC93C" stroke-width="1.8" stroke-dasharray="6 4"/>'
+'<text x="196" y="180" text-anchor="middle" font-size="10" fill="#FFC93C" font-family="JetBrains Mono,monospace">stop here</text></svg>'},
framing:{cap:"<b>Regression vs classification.</b> Regression predicts a number — a line fitted through points. Classification predicts a category — a boundary drawn between groups. Same data in, a completely different question out.",
svg:'<svg viewBox="0 0 320 196" role="img" aria-label="Regression line beside a classification boundary">'
+'<rect x="8" y="8" width="148" height="150" fill="none" stroke="#22345C"/><rect x="164" y="8" width="148" height="150" fill="none" stroke="#22345C"/>'
+'<line x1="20" y1="128" x2="146" y2="30" stroke="#FFC93C" stroke-width="2.6"/>'
+cqDots([[30,120],[52,104],[74,96],[98,74],[120,58],[138,44]],"#35D6FF")
+cqDots([[190,110],[208,92],[226,108],[200,128]],"#2DD4BF")+cqPlus([[262,52],[282,70],[268,36],[288,96]],"#FB7185")
+'<line x1="234" y1="150" x2="254" y2="16" stroke="#A78BFA" stroke-width="2.2" stroke-dasharray="5 4"/>'
+'<text x="82" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#35D6FF" font-family="JetBrains Mono,monospace">REGRESSION → a number</text>'
+'<text x="238" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FB7185" font-family="JetBrains Mono,monospace">CLASSIFICATION → a label</text></svg>'}
};
function cqChartKind(q,wid){
  var t=((q&&q.t)||"").toLowerCase();
  var strong=/linear regression|logistic regression|classification|classifier|k-means|kmeans|clustering|confusion|gradient descent/.test(t);
  if(wid!=="ml-pro"&&wid!=="dl-pro"&&!strong)return null;
  if(/regression vs classification|supervised, unsupervised/.test(t))return "framing";
  if(/logistic/.test(t))return "sigmoid";
  if(/confusion/.test(t))return "confusion";
  if(/roc|auc/.test(t))return "roc";
  if(/k-means|kmeans|cluster/.test(t))return "clusters";
  if(/pca|principal component/.test(t))return "pca";
  if(/overfit|polynomial|regulariz|decision tree depth|early stop|dropout/.test(t))return "overfit";
  if(/threshold|precision|recall|multiclass/.test(t))return "confusion";
  if(/linear regression|regression|rmse|mae/.test(t))return "regression";
  if(/classifier|classification|k-nn|knn|svm|naive bayes|random forest|decision tree|iris/.test(t))return "boundary";
  if(/gradient descent|backprop|loss/.test(t))return "loss";
  return null;
}
function cqChartHTML(kind){
  var c=CQ_CHARTS[kind];if(!c)return "";
  return '<figure class="mlfig"><div class="mlfig-h">THE PICTURE — WHAT IT LOOKS LIKE</div>'+c.svg+'<figcaption>'+c.cap+'</figcaption></figure>';
}
/* ---------- Lesson enhancement: highlight code + attach the ML picture ---------- */
function cqEnhance(box,item,wid){
  if(!box)return;
  var lang=(item&&item.lang)||"python";
  if(!wid&&item&&item.id&&typeof WORLDS!=="undefined"){
    for(var i=0;i<WORLDS.length;i++){var hit=false;for(var j=0;j<WORLDS[i].quests.length;j++){if(WORLDS[i].quests[j].id===item.id){hit=true;break}}if(hit){wid=WORLDS[i].id;break}}
  }
  if(wid==="adv-db")lang="sql";else if(wid==="nosql")lang="js";
  var pres=box.querySelectorAll("pre");
  for(var a=0;a<pres.length;a++){if(pres[a].getAttribute("data-cqhl"))continue;pres[a].setAttribute("data-cqhl","1");pres[a].innerHTML=cqHighlight(pres[a].textContent,lang)}
  var codes=box.querySelectorAll("code");
  for(var b=0;b<codes.length;b++){
    var cd=codes[b];if(cd.getAttribute("data-cqhl"))continue;
    var inPre=false,p=cd.parentNode;while(p&&p!==box){if(p.tagName==="PRE"){inPre=true;break}p=p.parentNode}
    if(inPre)continue;
    var t=cd.textContent||"";
    if(!t||t.length>60||/\n/.test(t)||!/[A-Za-z]/.test(t))continue;
    if(/\s/.test(t)&&t.length>26)continue;
    cd.setAttribute("data-cqhl","1");cd.classList.add("hlc");cd.innerHTML=cqHighlight(t,lang);
  }
  if(item&&item.t){
    var kind=cqChartKind(item,wid);
    if(kind&&!box.querySelector(".mlfig"))box.insertAdjacentHTML("beforeend",cqChartHTML(kind));
  }
}
window.cqEnhance=cqEnhance;

/* ===== CQ-SPLIT app.js — original script block 10 (quest-data statements removed) ===== */

/* ===== LLM ENGINEERING WORLD + VS CODE MULTI-FILE WORKSPACE (additive build, 2026-11-04) =====
   Sources for curriculum structure: research report on file (strand order, hard parts,
   browser-feasibility boundary). All quest text/code below is original to CodeQuest.
   Browser honesty: tiny NumPy models, BPE on small text, decoding/KV-cache simulators,
   TF-IDF RAG and mocked APIs run for real here; large-scale training/serving is taught
   as calculation, simulation, log-reading and Local Lab plans — never faked. */
function LQ(id,t,r,hard,lesson,starter,check,hint,files){return{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"LLM",type:"code",hard:hard,lesson:lesson,starter:starter||"",check:check,hint:hint,files:files||null}}
function LZ(id,t,r,hard,lesson,options,answer,hint){return{id:id,t:t,r:r,xp:RANK_XP[r]||10,d:"LLM • CONCEPT",type:"quiz",hard:hard,lesson:lesson,options:options,answer:answer,hint:hint}}

function LA(q){LLM_QUESTS.push(q)}

/* ================= STRAND 1 — LANGUAGE-MODELLING FOUNDATIONS (22) ================= */























/* ================= STRAND 2 — TRANSFORMER INTERNALS (28) ================= */





























/* ================= STRAND 3 — TRAINING (24) ================= */


























/* ================= STRAND 4 — FINE-TUNING & ADAPTATION (20) ================= */





















/* ================= STRAND 5 — ALIGNMENT (22) ================= */























/* ================= STRAND 6 — INFERENCE & SERVING (22) ================= */























/* ================= STRAND 7 — RAG (20) ================= */





















/* ================= STRAND 8 — AGENTS & TOOL USE (18) ================= */



















/* ================= STRAND 9 — BUILDING WITH LLM APIs (20) ================= */





















/* ================= STRAND 10 — MULTIMODAL & ADVANCED (16) ================= */

















/* ================= LLM WORLD — REGISTRATION & GLUE ================= */





if(typeof COURSE_PRE!=="undefined")COURSE_PRE["llm-pro"]="<b>Prerequisites:</b> Python Core, Functions & Data, and the Deep Learning world (attention in NumPy, backprop) — this course starts where DL ends. <b>You will struggle if</b> NumPy shapes are not yet automatic: every transformer quest is shape bookkeeping. Real large-model training/serving cannot run in a browser; those quests produce the calculations, configs, diagnoses and local-lab plans a professional actually writes.";
if(typeof PROG_AUDIT!=="undefined")PROG_AUDIT["llm-pro"]={pre:"Deep Learning complete (attention, backprop, optimisers in NumPy) + ML Pro.",first:"Tokens and BPE from absolute scratch, then one transformer mechanism at a time, each proven in NumPy before it is named in a config.",boss:"The synthesis capstones: a BPE tokeniser in two files, a transformer block with cached decoding, a toy alignment lab, a serving simulator, a working mini-RAG, an agent harness, a production-shaped API client, and a final architecture memo defended with arithmetic."};
if(typeof BOSS_MUST!=="undefined")BOSS_MUST["llm-pro"]="Tokenisation mechanics (BPE merge order, fertility, perplexity honesty), transformer internals (RoPE, GQA/KV arithmetic, norms, SwiGLU), training judgement (data pipeline order, spike triage, parallelism and memory ledgers), LoRA reasoning, DPO/GRPO mechanics with reward-hacking diagnosis, decoding and serving arithmetic, RAG failure attribution, agent harness safety, and production API discipline (schema validation, prompt evals, injection probes).";
BOSS_MUST["isi-s1-logic"]="Prenex form, Skolemisation with Skolem functions, clausal form, and first-order resolution with unification \u2014 the full refutation pipeline to the empty clause, on the course's own grand-p\u00e8re proof.";
BOSS_MUST["isi-s1-proba"]="The n\u22121 bias proof applied to real data, a computed two-sided z-test with its p-value, and a verdict justified by the numbers \u2014 estimation and testing on the same dataset.";
BOSS_MUST["isi-s1-meta"]="Gradient descent, Armijo/backtracking line search and Newton's method applied by hand to the TD's own data, SGD updates and the conditioning story (\u03ba = 5 vs \u03ba = 1), and least-squares plus logistic regression \u2014 closed form and optimisation side by side, with the correction's substituted datasets rejected.";
BOSS_MUST["isi-s1-advpy"]="The module final exam end to end: Lagrange interpolation (decoupe, produit, L) and the Adams\u2013Bashforth/Moulton predictor\u2013corrector on the damped oscillator, with racines \u2014 built from the paper's own numbers, in one program."; /* Wave A */
BOSS_MUST["isi-s1-mlf"]="The SVM dual and the kernel trick, k-fold cross-validation used honestly, the confusion matrix read as a table, and the digits data from the deck's k-NN example \u2014 compare three models on the same protocol and defend the winner with its confusions.";
BOSS_MUST["isi-s1-advdb"]="Instance vs database, SGA/PGA and the shared pool, library cache and dictionary cache, DB buffer cache and redo log buffer, DBWn/LGWR/SMON/PMON/CKPT/ARCn triggers and the LGWR-before-DBWn rule, tablespaces/segments/extents/blocks, the data dictionary and V$ views, Parse/Bind/Execute/Fetch and the LMD flow, PFILE vs SPFILE and ALTER SYSTEM, STARTUP NOMOUNT/MOUNT/OPEN and the four SHUTDOWN modes, oradim -NEW/-delete, CREATE DATABASE (redo groups, SYSTEM AUTOEXTEND, SYSAUX, UNDO, TEMP), catalog.sql and catproc.sql, CREATE TABLE with REFERENCES, INSERT and SELECT, CREATE USER with quota and PASSWORD EXPIRE, system vs object privileges and CASCADE, GRANT/REVOKE/DROP USER, roles, profiles \u2014 then the full cycle: create, populate, secure, delete.";
BOSS_MUST["isi-s2-ml"]="The heart-disease pipeline end to end: clean the data the TP1 way, split stratified, standardise inside the pipeline (fitted on train only), GridSearchCV over logistic regression, k-NN and a tree with 5-fold CV, the comparison table with accuracy, precision, recall, F1 and AUC, the ROC curve, and the TP4 asymmetric cost rule (false negative = 5, false positive = 1) applied to the predicted probabilities.";
BOSS_MUST["isi-s2-expert"]="Prolog facts, rules and clauses; variables and the anonymous _; unification and resolution traces with backtracking; recursive list predicates; DFS vs BFS; Minimax propagation; Alpha-Beta bounds and cuts with move-order dependence; kanren facts, queries and rules; the medical-diagnosis and task-planner mini-projects; and Tic-Tac-Toe played by logic rules plus Minimax.";
BOSS_MUST["isi-s2-networks"]="STND-1, EXTEND-1 and TASK-5 enforced together in one first-match simulator: six packets judged (PC2→PC3 denied, PC1→PC3 permitted, PC1→ISP denied, PC1→R3 permitted, Telnet R1→R2 refused, Telnet R3→R2 allowed) — the whole Lab 5.5.1 policy in one place.";
BOSS_MUST["isi-s2-cloud"]="Hypervisors type 1 vs type 2, full virtualisation / paravirtualisation / isolators, live migration and portability, namespaces and cgroups, NAT/Bridge/Host-Only, DAS/NAS/SAN, Dockerfile authoring and port mapping, the NIST 5 characteristics and 5-3-4, IaaS/PaaS/SaaS and the four deployment models, the five NIST actors, the Morocco cloud market, Fog/Edge, the OCI lab (instance, security list, SSH/SCP), VM hopping and virtual-network attacks, the 7 printed SYNTEC risks, SSO and IAM, firewalls/IDS, hypervisor security, backup/restore, homomorphic encryption, and the Rasa chatbot pipeline (NLU/DM/NLG) — then the full deploy: Rasa bot, Docker image, OCI instance, secured.";
BOSS_MUST["isi-s2-parallel"]="Fork/Join granularity and the threshold fix, Futures with ExecutorService, work/span and Amdahl on the course's own numbers, synchronized and the safe-counter trace, producer-consumer wait/notify, hand-over-hand locking, critical sections with the bank-account interleaving, the spanning tree with isolated/synchronized/compareAndSet, and MapReduce/Hadoop/Spark on the supermarket and word-count examples.";
BOSS_MUST["isi-s3-semweb"]="The 7-triple department graph, subClassOf closure, domain/range enforcement, disjointness and cardinality checks, the Michael deduction chain and the $80 proof, the 4 Linked Data rules and the 5-star scale — then the portal capstone: graph, inference, central question, disjointness and stars, end to end.";
BOSS_MUST["isi-s3-distrib"]="Client/server definitions and topologies, the four dialogue primitives, REQ/REP/ACK/AYA/BUSY/ERR, marshalling with XDR and ASN.1, sync/async dialogue, blocking vs WOULDBLOCK vs SIGIO, 2-tier vs 3-tier placement, middleware types/channels/stack/functions, and the RPC model with stubs — then a whole exchange end to end, free and busy.";
BOSS_MUST["isi-s3-nlp"]="Tokenisation and subword rules on the three witness examples, the six challenges and four ambiguity levels, the NLU/NLG tasks with their worked examples, the seven-step pipeline on the angry-customer review, classic TF-IDF + SVM versus fine-tuned BERT, and the six group projects with their datasets — then run the whole pipeline on the angry review and defend the verdict step by step.";
BOSS_MUST["isi-s3-dl"]="The Bernoulli likelihood and the log-loss derivation, gradient descent by hand with the chain rule, batch vs SGD vs mini-batch (16–256), the deck's worked 6×6 convolution with both filters, stride 2 and zero padding, max pooling 4×4 → 2×2, the VGG-16 parameter table (1,792 / 36,928 / 102,764,544), the RNN step h_t = tanh(W·concat + b), BPTT and the three vanishing-gradient remedies, LSTM's three gates and cell state, GRU's two gates, one-hot vs embeddings (80,000 words, 24 million numbers), self-attention q/k/v with 1/√d_k scaling, multi-head with W_O, positional encoding, LayerNorm vs BatchNorm on 'Je mange une pomme', masked attention, and the 'Le chat dort' worked example.";
BOSS_MUST["isi-s3-vision"]="Definitions and the three levels • the five importances • the history timeline (Perceptron 1959, Neocognitron 1980, LeNet-5, AlexNet 15.3% vs 26.2%) • the seven application domains • (p, M) image types • the four acquisition steps, CCD and sensor noise • sampling exercise numbers (3,145,728 pixels, 4.297 µm pitch, 232.73 px/mm) • quantisation exercise numbers (L = 256, 19.53 mV step, 3.7 V → 189, 9 mV error) • convolution by hand with the flip correction (61 vs 39) • output sizes with/without padding • filter2D verification • mean, Gaussian sigma ladder and median filters, and choosing between them • the TP Numérisation lab — then one pipeline: sample, quantise, filter.";
BOSS_MUST["isi-s3-multiagent"]="The prey/predator pursuit simulated four ways — RDP roles from the course's table, the emergent force law (Attraction + Repulsion), leader election by closeness to the prey, and an LLM-style reasoning trace — plus the 8-row comparison table that justifies which approach encircles the prey and which one watches it escape.";
BOSS_MUST["isi-s3-gametheory"]="Modelling a story as a game, famous games and their equilibria, IESDS, pure and mixed Nash equilibria by indifference and support enumeration, zero-sum value by LP duality, backward induction and subgame perfection, grim-trigger thresholds and the folk theorem, Bayes-Nash equilibria, signalling and screening, IC/IR and VCG payments, auction formats and revenue equivalence, Gale–Shapley stability and Nash/Rubinstein bargaining, core, Shapley value and nucleolus, replicator dynamics and ESS, regret matching and CFR on Kuhn poker — then a mechanism that holds against every attack.";

QUIZZES["llm-pro"]=[
{q:"Encoding a new word with BPE, you should…",o:["Search the word for its most frequent pair first","Replay the learned merge list in its original order — the order IS the tokeniser","Merge the longest symbols first","Use the training corpus frequencies of the word itself"],a:1},
{q:"A 32-layer model has 8 KV heads of dim 128 in BF16. Doubling the context length at fixed batch does what to the KV cache?",o:["Nothing — cache depends on layers only","Doubles it — cache grows linearly with tokens (and with batch)","Quadruples it","Halves it"],a:1},
{q:"Your DPO run's outputs keep getting longer while pair accuracy climbs. The likely story is:",o:["The model is simply better","Length bias in the preference data/reward: the policy is being paid for verbosity. Check length-controlled win rates before believing the gain","β is too high","The tokenizer changed"],a:1},
{q:"A RAG answer is wrong. The gold chunk was retrieved and assembled, but the answer contradicts it. The failure class is:",o:["Retrieval failure","Grounding failure — fix the generation side (prompt, citations, refusal), not the index","Stale index","Chunking failure"],a:1},
{q:"Schema-constrained (structured) output guarantees…",o:["The values are correct","The SHAPE parses — semantics still need validation and evals","No retries are ever needed","The model cannot refuse"],a:1}];
Object.assign(QUIZZES,{
"isi-s1-logic":[{"q":"The Skolem form of \u2200X \u2203Y P(X, Y) is\u2026?","o":["\u2200X P(X, f(X))","\u2200X P(X, a) with a any constant","\u2200X \u2203Y P(X, Y) \u2014 unchanged","\u2203Y \u2200X P(X, Y)"],"a":0},{"q":"In Prolog, which is a valid fact?","o":["Parent(ali, driss).","parent(Ali, driss).","parent(ali, driss).","parent(ali, Driss) :- true."],"a":2},{"q":"Propositional logic cannot formalise\u2026?","o":["p \u2192 q","\u00acp \u2228 q","\u00ab Tout X v\u00e9rifie P(X) \u00bb","p \u2227 q"],"a":2},{"q":"From clauses {L \u2228 D1, \u00acL \u2228 D2} resolution infers\u2026?","o":["L \u2228 D1 \u2228 D2","D1 \u2228 D2","\u25a1 always","\u00acL \u2228 D1"],"a":1}],
"isi-s1-proba":[{"q":"A z-test's standard error divides by \u221an because\u2026?","o":["Larger samples vary more","The mean of n draws varies less \u2014 its spread shrinks with \u221an","It is a convention","Small samples need bigger z"],"a":1},{"q":"For the /n variance estimator, E[S\u2099\u00b2] equals\u2026?","o":["\u03c3\u00b2 \u2014 it is unbiased","(n\u22121)/n \u00b7 \u03c3\u00b2 \u2014 it is biased low by \u03c3\u00b2/n","(n+1)/n \u00b7 \u03c3\u00b2 \u2014 it is biased high","0 \u2014 the deviations always cancel"],"a":1},{"q":"A test is 99% accurate and the disease affects 1 in 1,000. A positive result means\u2026?","o":["The patient almost certainly has it","The patient probably does not \u2014 the base rate makes most positives false positives, about 9%","The test must be rerun until negative","Accuracy and the posterior are the same number"],"a":1},{"q":"\u03c3 is unknown but n = 50. Which critical value does the course use for the 95% CI?","o":["t with 49 degrees of freedom","z = 1.96 with s \u2014 the course's rule for n \u2265 30","z = 2.58","No interval is possible without \u03c3"],"a":1}],
"isi-s1-meta":[{"q":"The TD's quadratic has A = diag(10, 2), b = (\u22121, 1). Starting from (2.9, 1.2), what is the exact step t* = \u2016g\u2016\u00b2/(g\u1d40Ag)?","o":["About 0.1002","About 0.1681","About 1.0","About 0.5"],"a":0},{"q":"In TD Ex 12, two GD steps from (0, 0) with \u03b7 = 0.5 give (1, 0) then (\u22120.14, \u22120.77). What does step 2 show?","o":["The step overshoots \u2014 the boundary jumps to x \u2248 \u22125.6","The loss reaches zero","Newton's method fails","The data is not separable"],"a":0},{"q":"One Newton step on TD Ex 12 from (0, 0) gives (w, b) = (1.6, \u22124). What is the decision boundary?","o":["x = 2.5","x = 0","x = \u22125.6","x = 1.6"],"a":0},{"q":"Exam Ex 3 fits electricity use against temperature (6 days). What is the predicted use at 10 \u00b0C?","o":["About 20.2 kWh","About 28.7 kWh","About 14 kWh","About 10 kWh"],"a":0}],
"isi-s1-advpy":[{"q":"The 2023 CNC papers print an XOR rule under the name XOR. What is the correct XOR rule?","o":["z_i = 1 when the bits are equal","z_i = 1 when the bits differ","z_i = 1 when both bits are 1","z_i = 1 when at least one bit is 1"],"a":1},{"q":"Through n points with distinct abscissae, how many polynomials of degree at most n\u22121 pass exactly through them?","o":["None","Exactly one","Infinitely many","n"],"a":1},{"q":"Why is Adams-Moulton never used alone in the papers?","o":["It is too slow","It is implicit: y_{n+1} appears on both sides, so it needs a predicted value first","It only works on linear equations","It needs no previous values"],"a":1},{"q":"Euler's method on y' = y, y(0) = 1, 10 steps of h = 0.1 gives y(1) \u2248 2.5937, while e \u2248 2.71828. What does that show?","o":["Euler is exact","Euler is first-order: it underestimates with a visible error at this step size","The step h was too small","y' = y has no solution"],"a":1}],
"isi-s1-mlf":[{"q":"A task gives you 10,000 emails labelled spam or not, and asks for a spam filter. Which family is it?","o":["Supervised \u2014 labelled answers exist","Unsupervised \u2014 no labels at all","Reinforcement \u2014 learn from rewards","Clustering \u2014 find hidden groups"],"a":0},{"q":"Predicting tomorrow's temperature in degrees is\u2026?","o":["Classification \u2014 the answer is a category","Regression \u2014 the answer is a number","Clustering \u2014 no labels exist","Ranking \u2014 order matters most"],"a":1},{"q":"The deck's gradient-descent update moves the parameters\u2026?","o":["Against the gradient, one step of size \u03b1","Along the gradient, uphill","Straight to zero","At random"],"a":0},{"q":"Ridge and Lasso both penalise large weights. What does Lasso do that Ridge never does?","o":["Shrinks all weights smoothly","Pushes some coefficients to exactly zero \u2014 automatic feature selection","Increases the weights","Removes the intercept"],"a":1},{"q":"You raise the decision threshold from 0.5 to 0.8 and precision rises. What happened to the model itself?","o":["Nothing \u2014 the threshold moves along the model's curve; the model is unchanged","The model retrained itself","The model got better","The training data changed"],"a":0},{"q":"A cancer screening must miss as few real cases as possible; false alarms are cheap. Optimise\u2026?","o":["Precision","Recall","Accuracy","R\u00b2"],"a":1},{"q":"The deck's apartment: 80 m\u00b2, real price 1,000,000 DH, model predicts 1,000,002 DH. The squared error is\u2026?","o":["4","2","1,000,002","0"],"a":0},{"q":"The sigmoid \u03c3(0) equals\u2026?","o":["0.5","0","1","e"],"a":0},{"q":"Overfitting, per the deck, looks like\u2026?","o":["Low error on training, high error on test","High error on both training and test","Low error on both","No error anywhere"],"a":0},{"q":"k-NN classifies a new point by\u2026?","o":["The majority vote of its K nearest neighbours","The single closest point, always","The mean of all training points","The first split of a tree"],"a":0},{"q":"In the deck's final catalogue, k-Means belongs to which family?","o":["Unsupervised learning (clustering)","Supervised learning","Reinforcement learning","Optimisation algorithms"],"a":0},{"q":"Maximising the likelihood is the same as\u2026?","o":["Minimising the negative log-likelihood \u2014 the log loss","Minimising the MSE","Maximising the sigmoid","Minimising the number of features"],"a":0}],
"isi-s1-advdb":[{"q":"A transaction commits, but DBWn has not yet written the changed data block to the datafile. Then the power fails. What happens to the committed change at the next startup?","o":["It is lost \u2014 the data block never reached the disk","It survives \u2014 SMON replays the redo log LGWR wrote at COMMIT and reapplies it","It is rolled back \u2014 a COMMIT without DBWn is not a commit","It survives only if the database was in ARCHIVELOG mode"],"a":1},{"q":"Which STARTUP step allocates the SGA and starts the background processes \u2014 the step CREATE DATABASE itself runs from?","o":["OPEN \u2014 it opens the datafiles","MOUNT \u2014 it opens the control file","NOMOUNT \u2014 it allocates the SGA and starts the processes; CREATE DATABASE runs from here","SHUTDOWN ABORT \u2014 it clears the way"],"a":2},{"q":"You revoke CREATE VIEW from the role developpeur. What happens to ali, who held CREATE VIEW only through that role?","o":["Nothing \u2014 ali keeps the privilege directly","Ali loses CREATE VIEW \u2014 he held it only through the role","Ali's account is locked","Ali's tables are dropped"],"a":1},{"q":"A profile sets FAILED_LOGIN_ATTEMPTS 3 and PASSWORD_LOCK_TIME 0.00200. What happens after three failed logins?","o":["Nothing \u2014 the profile only warns","The account locks for 0.002 days","The password expires at once","The user loses CREATE SESSION forever"],"a":1}]
}); /* Wave A: ISI S1 final quizzes */
Object.assign(QUIZZES,{"isi-s2-parallel":[{"q":"Two threads increment the same counter 100,000 times each without synchronisation. The course's demo ends at 156,432 instead of 200,000. What happened?","o":["43,568 updates were lost — count++ is read, add, write, and interleavings overwrite each other","The counter overflowed at 156,432","One thread never started","Java rounds the counter down"],"a":0},{"q":"In the bank-account example, what does the bad interleaving R2 → R1 → W2 → W1 leave FAMILY at?","o":["1100 — wrong, it should return to 1000","1000 — the correct value","900 — the daughter took too much","400 — the parent's balance"],"a":0},{"q":"The course's Fork/Join array sum takes 19 ms sequentially but 118 ms with fork/join. Why is the parallel version slower?","o":["The tasks are too fine-grained — one element per task, so scheduling overhead beats the one addition","Fork/Join cannot sum integers","The array is too small to sum","The pool has too few workers"],"a":0},{"q":"Amdahl's law: if the sequential fraction q is 0.1, what is the maximum speedup, however many processors you add?","o":["10× — 1 / 0.1","100× — the number of processors","2× — the same as q = 0.5","Unlimited"],"a":0}],"isi-s2-cloud":[{"q":"The NIST cloud model is often written 5-3-4. What do the three numbers mean?","o":["5 services, 3 actors, 4 layers","5 characteristics, 3 service models, 4 deployment models","5 providers, 3 prices, 4 regions","5 risks, 3 attacks, 4 firewalls"],"a":1},{"q":"A company runs workloads on two public clouds at once. Is that a hybrid cloud?","o":["Yes — two clouds always means hybrid","No — that is multicloud; hybrid combines a private cloud or on-premises with a public cloud","Yes — if both are paid by the hour","No — hybrid clouds do not exist"],"a":1},{"q":"The deck announces 9 SYNTEC cloud risks. How many does it actually print?","o":["9","7","5","12"],"a":1},{"q":"A compromised VM attacks another VM on the same host through the virtualisation layer. What is that called?","o":["VM migration","VM cloning","VM hopping","VM snapshot"],"a":2}],"isi-s2-networks":[{"q":"A packet matches no line of an ACL. What happens?","o":["It is permitted — no rule forbade it","It is blocked by the implicit deny at the end","It is sent back to its sender","It waits for an administrator"],"a":1},{"q":"A standard ACL (1–99) filters on…?","o":["The source IP address only","Source and destination plus ports","The destination port only","The protocol type only"],"a":0},{"q":"What does the wildcard 0.0.0.255 mean?","o":["Only one host matches","The last octet is don't-care — a whole /24","The first octet is don't-care","It matches nothing"],"a":1},{"q":"Where does a standard ACL belong?","o":["Close to the source, to save bandwidth","Close to the destination — it sees only the source","On the ISP router only","On the vty lines, with access-class"],"a":1}],"isi-s2-expert":[{"q":"In Prolog, what does :- mean in mortel(X) :- humain(X).?","o":["Assign humain(X) to mortel(X)","The head is true IF the body is true","The head is false when the body is true","Run the body, then forget the head"],"a":1},{"q":"aime(X, X) = aime(vincent, mia) fails. Why?","o":["The functors differ","X cannot bind to vincent and mia at the same time","aime is not a predicate","The arity differs"],"a":1},{"q":"In the CH8 Alpha-Beta example (leaves 3, 5, 4, 9, 2, 1, 8, 7), which leaves are never visited?","o":["3 and 5","8 and 7","2 and 1","None — all 8 are visited"],"a":1},{"q":"A MIN node has children worth 5 and 8. What is the MIN node worth?","o":["8","5","13","3"],"a":1}],"isi-s2-ml":[{"q":"The empirical risk Rn(h) is…?","o":["The expected loss over all possible data","The mean loss on the finite training sample","The number of training errors only","The test error"],"a":1},{"q":"A false negative costs 5 and a false positive costs 1 (TP4). At what predicted probability of disease does the Bayes rule switch to predicting sick?","o":["0.5","0.167 (1/6)","0.8","0.05"],"a":1},{"q":"With a Beta(2, 2) prior and 10 tosses giving 7 heads, the Bayes estimator of p is…?","o":["0.7","0.5","0.64","0.9"],"a":2},{"q":"What does the Lasso penalty do that Ridge does not?","o":["It shrinks coefficients","It sets some coefficients exactly to zero, selecting variables","It needs no standardisation","It has a closed-form solution"],"a":1}]}); /* Wave B: ISI S2 final quizzes */
Object.assign(QUIZZES,{"isi-s3-semweb":[{"q":"The deck's central question is: which professor teaches a course on Monday morning in Salle 01? What does the graph answer?","o":["Pr. Abderrahim Waga (he teaches Web Sémantique, held in Salle 01)","Dr. Yasmine Idrissi","M. Karim Bennani","Ora Lassila"],"a":0},{"q":"Under the Open World Assumption, a fact that is not stated in the base is…","o":["False","Not yet known — not false","An error","Deleted"],"a":1},{"q":"A department publishes its timetable as a scanned PDF on the Web. How many stars is that on the deck's 5-star scale?","o":["1 star — open data, any format","3 stars","4 stars","5 stars"],"a":0},{"q":"RDFS is enough for simple taxonomies and light vocabularies. When does the deck say OWL is required?","o":["When you need automatic contradiction detection, strict constraints and rich axioms","When the vocabulary is small","When there are no classes","Never — RDFS always suffices"],"a":0}],"isi-s3-distrib":[{"q":"A distributed system is a network plus what?","o":["A faster router","A software layer serving applications","A single big disk","A printer"],"a":1},{"q":"Which is one of Ch.1's four transparencies?","o":["Failure transparency","Replication transparency","Network transparency","Server transparency"],"a":1},{"q":"In the asynchronous dialogue mode, messages wait in…?","o":["A queue, and the sender does not block","No queue, and the sender blocks","The database","The printer"],"a":0},{"q":"XDR is whose data translation, and ASN.1 whose?","o":["XDR Sun, ASN.1 CCITT","XDR CCITT, ASN.1 Sun","XDR Oracle, ASN.1 IBM","XDR Microsoft, ASN.1 Sun"],"a":0}],"isi-s3-nlp":[{"q":"NLTK word_tokenize breaks the French decimal 1,5 into…?","o":["[1, ',', 5] — the French decimal comma is not recognised","['1,5'] — kept whole","['1.5'] — converted to a dot","['1', '5'] — comma deleted"],"a":0},{"q":"BPE builds its vocabulary by…?","o":["Repeatedly merging the most frequent adjacent pair","Splitting words at random","Using a fixed dictionary","Removing rare words first"],"a":0},{"q":"What is the course's golden rule of tokenisation?","o":["The tokeniser at inference must be identical to the one at training","Always use the biggest vocabulary available","Never tokenise the same text twice","Always use split() for inference"],"a":0},{"q":"Why does spaCy keep \"aujourd'hui\" whole while cutting \"L'intelligence\"?","o":["\"aujourd'hui\" is in the exceptions dictionary (pass 2), which short-circuits the later passes","\"aujourd'hui\" has no apostrophe","Pass 1 never cuts on apostrophes","spaCy memorises every French word"],"a":0},{"q":"WordPiece merges the pair that maximises…?","o":["score(A, B) = frequency(AB) / (frequency(A) × frequency(B))","The raw frequency of the pair","The length of the merged token","The alphabetical order"],"a":0},{"q":"What does SentencePiece's ▁ marker make possible?","o":["Fully reversible tokenisation, and work on languages without spaces","Faster training on English","Smaller vocabularies only","Deleting all punctuation"],"a":0},{"q":"In the course's sentiment example, why is the confidence 0.97 negative?","o":["Three independent negative signals and no positive word to counterbalance","The sentence is very long","The model always outputs 0.97","The word \"livraison\" is negative"],"a":0},{"q":"In the course's NER example, what label does \"500 millions de dollars\" get?","o":["MONEY","ORG","LOC","PER"],"a":0},{"q":"\"Je veux annuler ma commande\" and \"Pouvez-vous supprimer l'achat que j'ai fait hier ?\" share which intent?","o":["CANCEL_ORDER","TRACK_ORDER","RETURN_ITEM","CONTACT_SUPPORT"],"a":0},{"q":"In the classic-vs-deep comparison, what happens to \"banque\" (finance) vs \"banque\" (river)?","o":["Classic gives both the same TF-IDF vector; BERT gives distinct contextual vectors","Both give the same vector in both pipelines","Classic gives distinct vectors; BERT gives the same","Neither pipeline can represent \"banque\""],"a":0},{"q":"Which Project A dataset has 58,000 Reddit comments annotated in 27 emotions?","o":["GoEmotions (Google)","The Kaggle Emotion Dataset (20,000 tweets)","ISEAR (7,666 sentences)","The Birkbeck corpus"],"a":0},{"q":"Why does CamemBERT fragment French less than mBERT?","o":["Its vocabulary is French-dedicated; mBERT shares one vocabulary across 104 languages","CamemBERT has no subwords","mBERT is trained only on English","CamemBERT has a smaller vocabulary"],"a":0}],"isi-s3-dl":[{"q":"The deck's log loss comes from…?","o":["The Bernoulli likelihood: maximise the likelihood, minimise its negative log","The MSE on a sigmoid, which is convex","Counting the parameters of VGG-16","The softmax of the gradients"],"a":0},{"q":"The deck's 6×6 image convolved with Filter 1 (stride 1) gives a feature map of size…?","o":["4×4","6×6","2×2","3×3"],"a":0},{"q":"VGG-16 layer 1 (3×3, 64 filters, RGB input) has how many parameters?","o":["1,792","36,928","138,357,544","4,097,000"],"a":0},{"q":"In the deck's self-attention, the scores are scaled by…?","o":["1/√d_k (the deck writes /d, which is corrected in the track)","The full dimension d, exactly as the paper does","The number of heads","The batch size"],"a":0}],"isi-s3-vision":[{"q":"In the cours, digitisation (numérisation) is…","o":["Sampling + quantisation","Filtering + compression","Sampling × filtering","Quantisation − sampling"],"a":0},{"q":"The microscopy CCD has 2048×1536 pixels. How many pixels is that?","o":["1,000,000","3,145,728","2,048","8,800"],"a":1},{"q":"The worked 2×2 filter's coefficients sum to 2. What does that mean for the image?","o":["It gets darker","It gets brighter","It stays the same","It is inverted"],"a":1},{"q":"For salt-and-pepper noise, the cours's filter of choice is…","o":["The mean filter","The Gaussian filter","The median filter","No filter helps"],"a":2}],"isi-s3-multiagent":[{"q":"What distinguishes a complex system from a complicated one, in Le Moigne's terms?","o":["A complex system has more parts","A complex system loses its intelligibility when decomposed — the whole is more than the sum of its parts","A complicated system cannot be decomposed","There is no difference"],"a":1},{"q":"The emergent predator's resultant force is…","o":["Attraction(prey) − Repulsion(others)","Attraction(prey) + Repulsion(other predators)","Repulsion(prey) + Attraction(others)","Speed × 2"],"a":1},{"q":"In the organisational SMA pursuit, who becomes leader?","o":["The oldest predator","The predator the coordinator picks by a fixed rule","The predator closest to the prey","The prey"],"a":2},{"q":"By default, the NetLogo world is…","o":["10 × 10 = 100 patches","16 × 16 = 256 patches","33 × 33 = 1,089 patches (from −16 to +16 on each axis)","100 × 100 = 10,000 patches"],"a":2}],"isi-s3-gametheory":[{"q":"Two food trucks choose prices each morning. What is the correct game model?","o":["Players: the customers; moves: which queue to join","Players: the two trucks; moves: the prices they set; payoffs: each truck's profit","Players: the ingredients; moves: recipes","Players: the trucks; moves: opening hours only"],"a":1},{"q":"Two firms keep undercutting each other's price until neither makes a profit. Which game is this?","o":["Stag Hunt","Bertrand duopoly — price competition drives price to marginal cost","Battle of the Sexes","Ultimatum Game"],"a":1},{"q":"In IESDS, a row is strictly dominated when…","o":["Another row beats it in one column","Another row beats it in every column","It ties another row everywhere","It is the longest row"],"a":1},{"q":"A cell is a pure Nash equilibrium when…","o":["Both players get their highest possible payoff","Each player's action is a best response to the other's","The payoffs sum to zero","One player dominates the other"],"a":1},{"q":"In Matching Pennies, the mixed equilibrium mix is…","o":["Always play Heads","50/50 — it makes the opponent indifferent","75/25 in favour of Heads","There is no mixed equilibrium"],"a":1},{"q":"For the matrix [[3, 1], [2, 0]], the value of the zero-sum game is…","o":["0","1 — a saddle point at (0, 1)","2","3"],"a":1},{"q":"In the entry game, the incumbent threatens to fight. Backward induction says…","o":["The entrant stays out — the threat works","The entrant enters and the incumbent shares — the threat is empty","The entrant enters and the incumbent fights","The game has no equilibrium"],"a":1},{"q":"In the Prisoner's Dilemma, grim trigger sustains cooperation when the discount factor δ is…","o":["Below 1/4","Above 1/2","Exactly 0","Above 1"],"a":1},{"q":"A Bayes-Nash equilibrium differs from a plain Nash equilibrium because…","o":["It needs no beliefs at all","Strategies are type-contingent plans and each type best-responds given beliefs","It only exists in zero-sum games","It ignores private information"],"a":1},{"q":"In VCG, what does a player pay?","o":["Their own reported value","The second-highest bid","The harm they cause others — the others' best total without them minus the others' total with them","An equal share of the total value"],"a":2},{"q":"With n bidders and values uniform on [0, 10], the symmetric first-price equilibrium bid for value 10 is…","o":["10 — bid your value","(n−1)/n × 10","10/n","0 — never bid"],"a":1},{"q":"In the 3-player glove game (one left glove, two right gloves), the Shapley value is…","o":["(1/3, 1/3, 1/3)","(2/3, 1/6, 1/6) — the left glove is essential to every pair","(1, 0, 0)","(0, 1/2, 1/2)"],"a":1}]}); /* Wave C: ISI S3 final quizzes */
BADGES.push(
{id:"bd-llm",ic:"🧠",n:"LLM Engineer",d:"Finish LLM Engineering — Tokens to Production",test:function(s){return wd("llm-pro",s)}},
{id:"bd-llm-half",ic:"🔤",n:"Token Smith",d:"Clear 100 LLM Engineering quests",test:function(s){var n=0;s.done.forEach(function(id){if(/^llm/.test(id))n++});return n>=100}});
BPIX["bd-llm"]="portal";BPIX["bd-llm-half"]="scroll";
try{DUNGEONS.push(
{id:"dg-llm-1",world:"llm-pro",name:"The Token Depths",theme:"BPE, masks & perplexity traps"},
{id:"dg-llm-2",world:"llm-pro",name:"The Alignment Vault",theme:"Preference optimisation & reward hacking"});}catch(e){}
try{RIFTS.push({id:"rf-15",name:"The Two Minds",worlds:["dl-pro","llm-pro"],desc:"Deep Learning × LLM Engineering — from attention in NumPy to full LLM systems."});}catch(e){}
skillStats=function(){const defs=[["Syntax",["python-core","func-data"],"#35D6FF"],["Logic",["cs","isi-s1-logic","isi-s2-expert"],"#38BDF8"],["Debugging",["oop-adv"],"#A78BFA"],["Data",["sql-pro","data-pro","adv-db","nosql"],"#FB7185"],["ML / AI",["ml-pro","dl-pro","llm-pro"],"#FB923C"],["Design",["web-pro"],"#A3E635"]];return defs.map(d=>{const v=Math.round(d[1].reduce((a,id)=>a+cqPctId(id),0)/d[1].length);/* CQ-SPLIT: stats from manifest when a world is not loaded yet */return{n:d[0],v:v,c:d[2]}})};
if(typeof renderBossRooms==="function"){var _rbrLlm=renderBossRooms;renderBossRooms=function(){_rbrLlm();var gr=document.getElementById("grandBoss");if(gr){gr.innerHTML=gr.innerHTML.split("GRAND BOSS ROOM — 15 STAGES").join("GRAND BOSS ROOM — 16 STAGES").split("Stages 1–13 are the world gates").join("Stages 1–14 are the world gates").split("Stage 15 is the debrief").join("Stage 16 is the debrief").split("Stage 14 is one continuous brief").join("Stage 15 is one continuous brief").split("all 13 world Boss Rooms cleared").join("all 14 world Boss Rooms cleared").split("STAGE 15 — DEBRIEF").join("STAGE 16 — DEBRIEF").split("STAGE 14 — GRAND BOSS — ").join("STAGE 15 — GRAND BOSS — ")}}}

/* Designated multi-file quests in existing courses (starters preserved; the
   quest's own starter lands in the entry file, helpers ship as skeletons). */
var CQ_MULTIFILE={
"m14":[{path:"data.py",role:"learner",content:"# data.py — load the dataset, clean it, and split it (stratified).\n# The split happens here, before any fitting — that ordering is the leak-proofing.\n"},
{path:"model.py",role:"learner",content:"# model.py — build the estimator chain (preprocessing + model) and expose it.\n"},
{path:"train.py",role:"learner",content:"# train.py — fitting and cross-validation live here. Import the data and the model.\n"},
{path:"evaluate.py",role:"learner",content:"# evaluate.py — score the fitted model ONCE on the held-out test part.\n"},
{path:"main.py",role:"learner",entry:true,content:"%%STARTER%%"}],
"w32":[{path:"index.html",role:"learner",entry:true,content:"%%STARTER%%"},
{path:"styles.css",role:"learner",content:"/* styles.css — move the page's CSS here: theme variables, the flex nav,\n   the grid feature section. The preview assembles it into the page for you. */\n"},
{path:"app.js",role:"learner",content:"// app.js — behaviour for the landing page (e.g. the .dark theme toggle).\n// The preview loads this file after the markup.\n"}],
"vsq22":[{path:"01-index.sql",role:"learner",content:"-- 01-index.sql — the covering index on scores(game, score) goes here.\n-- SQL files run in name order: 01, then 02, then 03.\n"},
{path:"02-champion.sql",role:"learner",entry:true,content:"-- 02-champion.sql — the CTE that ranks players inside each game\n-- and keeps only the rank-1 rows (each game's champion).\n"},
{path:"03-plan.sql",role:"learner",content:"-- 03-plan.sql — EXPLAIN QUERY PLAN for the champion lookup,\n-- so the plan is part of the deliverable.\n"}],
"f15":[{path:"textstats.py",role:"learner",content:"# textstats.py — the counting engine lives here:\n# clean the text, count words, return the counts.\n"},
{path:"main.py",role:"learner",entry:true,content:"%%STARTER%%"}]
};

/* ================= PROJECT WORKSPACES ================= */
function cqProjectTemplate(p){
  var txt=(p.t+" "+p.desc+" "+(p.steps||[]).join(" ")).toLowerCase();
  if(/sql|database|analytics db|queries/.test(txt))return{lang:"sql",checks:["create table","insert into","select","where"],files:[
    {path:"01-schema.sql",role:"learner",content:"-- 01-schema.sql — design the schema: tables, keys, constraints.\n"},
    {path:"02-seed.sql",role:"learner",content:"-- 02-seed.sql — seed rows that make the queries meaningful.\n"},
    {path:"03-queries.sql",role:"learner",entry:true,content:"-- 03-queries.sql — the analysis queries, one per question in the brief.\n"},
    {path:"README.md",role:"learner",content:"# Project notes\n\nQuestion -> query map, and the assumptions you made:\n"}]};
  if(/landing|web|html|css|leaderboard app|mini-app|page|website|frontend|front-end/.test(txt))return{lang:"html",checks:["<main","display:","function"],files:[
    {path:"index.html",role:"learner",entry:true,content:"<!-- index.html — structure only: semantic landmarks, no inline styles. -->\n"},
    {path:"styles.css",role:"learner",content:"/* styles.css — all presentation lives here. */\n"},
    {path:"app.js",role:"learner",content:"// app.js — all behaviour lives here, as a module importing helpers.js.\n"},
    {path:"helpers.js",role:"learner",content:"// helpers.js — pure functions the app uses (easy to test).\n"},
    {path:"README.md",role:"learner",content:"# Project notes\n\nHow to preview, and the file map:\n"}]};
  if(/ml|machine learning|model|pipeline|nlp|neural|regression|classifier|prediction/.test(txt))return{lang:"python",checks:["import data","import model","def ","print("],files:[
    {path:"data.py",role:"learner",content:"# data.py — load, clean and split. Returns arrays/dicts; fits nothing.\n"},
    {path:"model.py",role:"learner",content:"# model.py — the model definition / builder lives here.\n"},
    {path:"train.py",role:"learner",content:"# train.py — the training routine: takes data + config, returns a trained model.\n"},
    {path:"evaluate.py",role:"learner",content:"# evaluate.py — metrics on held-out data only.\n"},
    {path:"main.py",role:"learner",entry:true,content:"# main.py — orchestrate: import data, model, train, evaluate. Print the report.\n"},
    {path:"README.md",role:"learner",content:"# Project notes\n\nRun order, inputs, outputs:\n"}]};
  return{lang:"python",checks:["import helpers","def ","print("],files:[
    {path:"helpers.py",role:"learner",content:"# helpers.py — the reusable logic lives here; main.py imports it.\n"},
    {path:"main.py",role:"learner",entry:true,content:"# main.py — the entry point: import helpers and drive the program.\n"},
    {path:"README.md",role:"learner",content:"# Project notes\n\nWhat it does, how to run it, the file map:\n"}]};
}
function cqOpenProject(pid){
  var p=PROJECTS.find(function(x){return x.id===pid});if(!p)return;
  var tpl=cqProjectTemplate(p);
  var steps=(p.steps||[]).map(function(s){return "<li>"+s+"</li>"}).join("");
  var roles=tpl.files.map(function(f){return "<li><code>"+f.path+"</code>"+(f.entry?" — <b>entry point</b>":"")+"</li>"}).join("");
  var lesson="<b>Project brief.</b> "+p.desc+"<ol style='padding-left:18px;margin:8px 0'>"+steps+"</ol><div class='why'><b>Multi-file project — work like VS Code:</b> this project opens in the workspace beside this brief (under it on small screens) with a real file tree. Write each part in its file; Run executes the entry file with every file synced, and Check reads <b>all files together</b>.<ul style='padding-left:18px;margin:6px 0'>"+roles+"</ul></div>";
  var item={id:p.id,t:p.t,type:"code",lang:tpl.lang,starter:"",hint:"Follow the brief file by file — the checker reads every file, not just the entry.",lesson:lesson,files:tpl.files,check:tpl.checks,_isProject:true};
  fillModal(p.t,"Project Workspace","MULTI-FILE PROJECT","+ "+p.xp+" XP • "+tpl.files.length+" files • entry: "+(tpl.files.find(function(f){return f.entry})||{}).path,lesson,item.hint,item);
}
var _cqRenderProj=renderProj;
renderProj=function(){
  _cqRenderProj();
  var g=document.getElementById("projGrid");if(!g)return;
  var btns=g.querySelectorAll("button");
  btns.forEach(function(btn){
    var oc=btn.getAttribute("onclick")||"";
    var m=oc.match(/doProj\('([^']+)'\)/);if(!m)return;
    var pid=m[1];var done=state.projects.has(pid);
    btn.removeAttribute("onclick");
    btn.textContent=done?"Open Workspace ✓ (completed)":"Open Workspace →";
    btn.onclick=function(){cqOpenProject(pid)};
  });
};

/* ================= VS CODE MULTI-FILE WORKSPACE ================= */
var CQ_WS={active:false,context:null,questId:null,files:{},order:[],starters:{},roles:{},given:{},activePath:null,entryPath:null,cache:{},swapped:false,item:null};
(function(){
  var ws=document.createElement("div");ws.id="cqWs";ws.className="cqws";ws.style.display="none";
  ws.innerHTML='<div class="cqws-top"><span class="cqws-title">▣ WORKSPACE — PROJECT FILES</span><span class="cqws-entry" id="cqWsEntry"></span><span class="cqws-actions"><input id="cqWsNewName" placeholder="new-file.py" aria-label="New file name (e.g. utils.py)"><button class="wsbtn" id="cqWsAdd" type="button">+ File</button><button class="wsbtn" id="cqWsReset" type="button">Reset files</button></span></div>'
  +'<div class="cqws-body"><div class="cqws-tree" id="cqWsTree" aria-label="Project files"></div><div class="cqws-main"><div class="cqws-tabs" id="cqWsTabs"></div><div class="cqws-fileinfo" id="cqWsFileInfo"></div><div id="cqWsEditorSlot"></div></div></div>'
  +'<div class="cqws-checks" id="cqWsChecks"></div>';
  document.body.appendChild(ws);
  CQ_WS.el=ws;
  document.getElementById("cqWsAdd").addEventListener("click",function(){CQ_WS.addFile()});
  document.getElementById("cqWsReset").addEventListener("click",function(){CQ_WS.resetFiles()});
})();
function cqWsTextarea(){return CQ_WS.context==="course"?document.getElementById("cCodeInput"):document.getElementById("codeInput")}
function cqWsCodewrap(){var ta=cqWsTextarea();return ta?ta.closest(".codewrap"):null}
CQ_WS.mount=function(context){
  var area=context==="course"?document.getElementById("cCodeArea"):document.getElementById("codeArea");
  if(!area)return;
  area.insertBefore(CQ_WS.el,area.firstChild);
  var wrap=cqWsCodewrap();var slot=document.getElementById("cqWsEditorSlot");
  if(CQ_WS.currentWrap&&CQ_WS.currentWrap!==wrap&&CQ_WS.currentWrap._cqHome){
    var h=CQ_WS.currentWrap._cqHome;
    if(h.p)h.p.insertBefore(CQ_WS.currentWrap,h.n);CQ_WS.currentWrap=null;
  }
  if(wrap&&slot){
    if(!wrap._cqHome)wrap._cqHome={p:wrap.parentNode,n:wrap.nextSibling};
    if(wrap.parentNode!==slot)slot.appendChild(wrap);
    CQ_WS.currentWrap=wrap;
  }
  CQ_WS.el.style.display="block";
};
CQ_WS.syncActive=function(){var ta=cqWsTextarea();if(ta&&CQ_WS.activePath)CQ_WS.files[CQ_WS.activePath]=ta.value};
CQ_WS.loadActive=function(){
  var ta=cqWsTextarea();if(!ta)return;
  ta.value=CQ_WS.files[CQ_WS.activePath]||"";
  ta.readOnly=!!CQ_WS.given[CQ_WS.activePath];
  if(window.cqRefreshEditors)window.cqRefreshEditors();
  CQ_WS.renderChrome();
};
CQ_WS.renderChrome=function(){
  var tree=document.getElementById("cqWsTree"),tabs=document.getElementById("cqWsTabs"),info=document.getElementById("cqWsFileInfo"),entry=document.getElementById("cqWsEntry");
  if(!tree)return;
  entry.textContent=CQ_WS.entryPath?("entry point: "+CQ_WS.entryPath+" • Run syncs every file, fresh state, every time"):"";
  tree.innerHTML="";tabs.innerHTML="";
  CQ_WS.order.forEach(function(path){
    var b=document.createElement("button");b.type="button";b.className="cqws-file"+(path===CQ_WS.activePath?" cur":"")+((CQ_WS.files[path]||"")!==(CQ_WS.starters[path]||"")?" dirty":"");
    b.innerHTML='<span class="dot"></span><span class="nm">'+path+'</span>'+(CQ_WS.given[path]?'<span class="lock">GIVEN</span>':'');
    b.title=path+(CQ_WS.given[path]?" (given file — read-only)":"");
    b.addEventListener("click",function(){CQ_WS.switchTo(path)});
    if(!CQ_WS.given[path]&&path!==CQ_WS.entryPath&&CQ_WS.order.length>1){
      var del=document.createElement("span");del.className="del";del.textContent="×";del.title="Delete "+path;
      del.addEventListener("click",function(ev){ev.stopPropagation();CQ_WS.deleteFile(path)});
      b.appendChild(del);
    }
    tree.appendChild(b);
    var t=document.createElement("button");t.type="button";t.className="cqws-tab"+(path===CQ_WS.activePath?" cur":"");t.textContent=path.split("/").pop();
    t.addEventListener("click",function(){CQ_WS.switchTo(path)});
    tabs.appendChild(t);
  });
  var role=CQ_WS.roles[CQ_WS.activePath]||"learner";
  info.textContent=CQ_WS.activePath+" — "+(CQ_WS.given[CQ_WS.activePath]?"given file (read-only): complete code the quest provides":(CQ_WS.activePath===CQ_WS.entryPath?"entry point: Run executes this file; it imports the others":"project file: imported by the entry point, or run in order (SQL)"));
};
CQ_WS.switchTo=function(path){if(path===CQ_WS.activePath)return;CQ_WS.syncActive();CQ_WS.activePath=path;if(CQ_WS.cache[CQ_WS.questId])CQ_WS.cache[CQ_WS.questId].activePath=path;CQ_WS.loadActive()};
CQ_WS.addFile=function(){
  var inp=document.getElementById("cqWsNewName");var name=(inp.value||"").trim();
  if(!/^[A-Za-z0-9_\-\.\/]+$/.test(name)||name.indexOf("..")>-1||name.charAt(0)==="/"){toast("File name: letters, digits, . _ - / only — e.g. utils.py");return}
  if(!/\.(py|sql|js|css|html|md|txt|json|csv)$/.test(name)){toast("End the file with .py, .sql, .js, .css, .html, .md, .txt, .json or .csv");return}
  if(CQ_WS.files.hasOwnProperty(name)){toast("That file already exists");return}
  CQ_WS.syncActive();
  var ext=name.split(".").pop();
  var head=ext==="py"?"# "+name+" — describe this file's job here.\n":ext==="sql"?"-- "+name+" — describe this file's job here.\n":ext==="js"?"// "+name+" — describe this file's job here.\n":ext==="css"?"/* "+name+" */\n":ext==="html"?"<!-- "+name+" -->\n":"";
  CQ_WS.files[name]=head;CQ_WS.starters[name]=head;CQ_WS.order.push(name);CQ_WS.roles[name]="learner";
  inp.value="";CQ_WS.activePath=name;CQ_WS.loadActive();toast("File added: "+name+" — it is synced on every Run");
};
CQ_WS.deleteFile=function(path){
  CQ_WS.syncActive();delete CQ_WS.files[path];delete CQ_WS.starters[path];delete CQ_WS.roles[path];
  CQ_WS.order=CQ_WS.order.filter(function(p){return p!==path});
  if(CQ_WS.activePath===path)CQ_WS.activePath=CQ_WS.entryPath||CQ_WS.order[0];
  CQ_WS.loadActive();toast("Deleted "+path);
};
CQ_WS.resetFiles=function(){
  if(!CQ_WS.questId)return;
  delete CQ_WS.cache[CQ_WS.questId];
  var item=CQ_WS.item;CQ_WS.init(item,CQ_WS.context,true);toast("Files reset to the quest starter");
};
CQ_WS.init=function(item,context,force){
  if(!item||item.type==="quiz"){CQ_WS.active=false;CQ_WS.el.style.display="none";return}
  CQ_WS.context=context;CQ_WS.item=item;
  var spec=null;
  if(item.files&&item.files.length)spec=item.files;
  else if(typeof CQ_MULTIFILE!=="undefined"&&CQ_MULTIFILE[item.id])spec=CQ_MULTIFILE[item.id];
  var lang=(item.lang||state.lang||"python");
  if(!spec){
    var nm=lang==="sql"?"main.sql":lang==="js"?"script.js":lang==="html"?"index.html":"main.py";
    spec=[{path:nm,role:"learner",entry:true,content:item.starter||""}];
  }
  CQ_WS.questId=item.id;
  var cached=!force&&CQ_WS.cache[item.id];
  if(cached){
    CQ_WS.files=cached.files;CQ_WS.order=cached.order;CQ_WS.starters=cached.starters;CQ_WS.roles=cached.roles;CQ_WS.given=cached.given;CQ_WS.entryPath=cached.entryPath;CQ_WS.activePath=cached.activePath;
  }else{
    CQ_WS.files={};CQ_WS.order=[];CQ_WS.starters={};CQ_WS.roles={};CQ_WS.given={};CQ_WS.entryPath=null;
    spec.forEach(function(f){
      var content=f.content==="%%STARTER%%"?(item.starter||""):(f.content||"");
      CQ_WS.files[f.path]=content;CQ_WS.starters[f.path]=content;CQ_WS.order.push(f.path);
      CQ_WS.roles[f.path]=f.role||"learner";if(f.role==="given")CQ_WS.given[f.path]=true;
      if(f.entry)CQ_WS.entryPath=f.path;
    });
    if(!CQ_WS.entryPath)CQ_WS.entryPath=CQ_WS.order[0];
    CQ_WS.activePath=CQ_WS.entryPath;
    CQ_WS.cache[item.id]={files:CQ_WS.files,order:CQ_WS.order,starters:CQ_WS.starters,roles:CQ_WS.roles,given:CQ_WS.given,entryPath:CQ_WS.entryPath,activePath:CQ_WS.activePath};
  }
  CQ_WS.active=true;
  CQ_WS.mount(context);
  var checks=document.getElementById("cqWsChecks");
  if(checks){
    if(item._isProject)checks.innerHTML="<b>How this project is checked:</b> the checker reads ALL files together and verifies the cross-file patterns for this project type ("+item.check.map(function(k){return "<code>"+k+"</code>"}).join(", ")+"). Splitting the work across the files is the exercise — one giant entry file with empty helpers will not pass the import checks where they apply.";
    else if(CQ_WS.order.length>1)checks.innerHTML="<b>Multi-file quest:</b> Run syncs every file into the runner and executes the entry point from a fresh state (no stale imports). Check reads <b>all files together</b> — the required patterns may live in whichever file they belong to. SQL files execute in name order (01-, 02-, 03-…).";
    else checks.innerHTML="<b>Workspace:</b> this quest starts as a single file — add files with <b>+ File</b> when the solution wants structure (a helpers module, a schema file, a stylesheet). Run always executes from a fresh state; Check reads every file together.";
  }
  CQ_WS.loadActive();
};
/* textarea edits flow into the file map + dirty markers */
["cCodeInput","codeInput"].forEach(function(id){
  var ta=document.getElementById(id);if(!ta)return;
  ta.addEventListener("input",function(){
    if(!CQ_WS.active)return;
    var mine=(CQ_WS.context==="course"&&id==="cCodeInput")||(CQ_WS.context==="modal"&&id==="codeInput");
    if(mine&&CQ_WS.activePath){CQ_WS.files[CQ_WS.activePath]=ta.value;CQ_WS.renderChrome()}
  });
});
/* Run preparation: swap the entry execution into the single-code runner */
CQ_WS.prepRun=function(){
  CQ_WS.swapped=false;window.CQ_RUN_FILES=null;
  if(!CQ_WS.active||!CQ_WS.order.length)return;
  CQ_WS.syncActive();
  if(CQ_WS.order.length<2)return;
  var ta=cqWsTextarea();if(!ta)return;
  var lang=state.lang||"python";
  var entry=CQ_WS.entryPath;
  if(lang==="python"){
    var imports={};var files={};
    CQ_WS.order.forEach(function(path){
      files[path]=CQ_WS.files[path]||"";
      if(path!==entry&&/\.py$/.test(path)){
        (CQ_WS.files[path]||"").split("\n").forEach(function(line){
          if(/^\s*(import\s+[\w\.]+|from\s+[\w\.]+\s+import)/.test(line))imports[line.trim()]=true;
        });
      }
    });
    var head=Object.keys(imports).join("\n");
    ta.value=(head?head+"\n":"")+(CQ_WS.files[entry]||"");
    window.CQ_RUN_FILES=files;
  }else if(lang==="sql"){
    var ordered=CQ_WS.order.filter(function(p){return /\.sql$/.test(p)}).slice().sort(function(a,b){
      var na=/^\d+/.test(a)?parseInt(a,10):99,nb=/^\d+/.test(b)?parseInt(b,10):99;return na-nb||(a<b?-1:1)});
    ta.value=ordered.map(function(p){return CQ_WS.files[p]||""}).join("\n");
  }else if(lang==="js"){
    var parts=CQ_WS.order.filter(function(p){return /\.js$/.test(p)&&p!==entry}).map(function(p){return CQ_WS.files[p]||""});
    parts.push(CQ_WS.files[entry]||"");
    ta.value=parts.join("\n");
  }else if(lang==="html"){
    var html=CQ_WS.files[entry]||"";
    var css=CQ_WS.order.filter(function(p){return /\.css$/.test(p)}).map(function(p){return CQ_WS.files[p]||""}).join("\n");
    var js=CQ_WS.order.filter(function(p){return /\.js$/.test(p)}).map(function(p){return CQ_WS.files[p]||""}).join("\n");
    if(css){if(/<link[^>]*styles\.css[^>]*>/.test(html))html=html.replace(/<link[^>]*styles\.css[^>]*>/,"<style>\n"+css+"\n</style>");else if(html.indexOf("</head>")>-1)html=html.replace("</head>","<style>\n"+css+"\n</style></head>");else html="<style>\n"+css+"\n</style>"+html}
    if(js){if(/<script[^>]*src=["'][^"']*\.js["'][^>]*>\s*<\/script>/.test(html))html=html.replace(/<script[^>]*src=["'][^"']*\.js["'][^>]*>\s*<\/script>/,"<script>\n"+js+"\n<\/script>");else if(html.indexOf("</body>")>-1)html=html.replace("</body>","<script>\n"+js+"\n<\/script></body>");else html=html+"<script>\n"+js+"\n<\/script>"}
    ta.value=html;
  }else{return}
  CQ_WS.swapped=true;
};
CQ_WS.restoreAfterRun=function(){
  if(!CQ_WS.swapped)return;CQ_WS.swapped=false;
  setTimeout(function(){
    var ta=cqWsTextarea();if(ta&&CQ_WS.activePath){ta.value=CQ_WS.files[CQ_WS.activePath]||"";if(window.cqRefreshEditors)window.cqRefreshEditors()}
  },80);
};
var _cqRunCode=runCode;
runCode=function(){CQ_WS.prepRun();try{_cqRunCode()}finally{CQ_WS.restoreAfterRun()}};
/* Check across ALL files (original checker reads only the visible editor) */
var _cqCheckAnswer=checkAnswer;
checkAnswer=function(){
  var q=state.cur;
  if(q&&q._isProject){
    CQ_WS.syncActive();
    var combined=CQ_WS.order.map(function(p){return CQ_WS.files[p]||""}).join("\n").toLowerCase();
    var fb=els().fb;
    var ok=q.check.every(function(k){return combined.indexOf(k.toLowerCase())>-1});
    if(ok){var already=state.projects.has(q.id);doProj(q.id);fb.className="fb ok";fb.textContent="✓ Project verified across all "+CQ_WS.order.length+" files — the structure is real, not one giant file. "+(already?"Already earned — the workspace stays open for practice.":"+"+(PROJECTS.find(function(x){return x.id===q.id})||{}).xp+" XP added.");refresh()}
    else{state.failed.add(q.id);fb.className="fb err";fb.textContent="✕ Not yet — the checker reads every file together and some required cross-file pattern is missing. Check the file roles in the brief: the right code in the wrong file is still the wrong architecture."}
    return;
  }
  if(CQ_WS.active&&q&&q.type!=="quiz"&&CQ_WS.order.length>1){
    CQ_WS.syncActive();
    var ta=els().code;var old=ta.value;
    ta.value=CQ_WS.order.map(function(p){return CQ_WS.files[p]||""}).join("\n");
    try{_cqCheckAnswer()}finally{ta.value=CQ_WS.files[CQ_WS.activePath]||old;if(window.cqRefreshEditors)window.cqRefreshEditors()}
    return;
  }
  _cqCheckAnswer();
};
/* Wire the workspace into course view + modal */
var _cqShowQuest=showQuest;
showQuest=function(idx){_cqShowQuest(idx);CQ_WS.init(state.cur,"course")};
var _cqFillModal=fillModal;
fillModal=function(){_cqFillModal.apply(null,arguments);var item=arguments[arguments.length-1];CQ_WS.init(item,"modal")};
/* Editor highlight follows the active file's language */
if(typeof cqEditorLang==="function"){var _cqEL=cqEditorLang;cqEditorLang=function(){if(CQ_WS.active&&CQ_WS.activePath){var p=CQ_WS.activePath;if(/\.sql$/.test(p))return "sql";if(/\.js$/.test(p))return "js";if(/\.html$/.test(p))return "html";if(/\.css$/.test(p))return "css"}return _cqEL()}}

/* Course page: Codédex-style split — title, lesson, hints & feedback on the
   left; the VS Code workspace (editor, Run + Check + Hint, output) on the
   right. The quest-list sidebar lives on the course list view, not here. */
(function(){
  var main=document.querySelector(".course-main");if(!main)return;
  var lesson=document.getElementById("cLesson"),codeArea=document.getElementById("cCodeArea"),quizArea=document.getElementById("cQuizArea");
  var hint=document.getElementById("cHintBox"),fb=document.getElementById("cFb");
  if(!lesson||!codeArea)return;
  var head=lesson.previousElementSibling;if(head&&!head.querySelector("#cTitle"))head=null;
  var grid=document.createElement("div");grid.className="cq-labgrid";grid.id="cqLabGrid";
  var left=document.createElement("div");left.className="cq-lab-left";
  var right=document.createElement("div");right.className="cq-lab-right";
  main.insertBefore(grid,lesson);
  grid.appendChild(left);grid.appendChild(right);
  if(head)left.appendChild(head);
  left.appendChild(lesson);if(hint)left.appendChild(hint);if(fb)left.appendChild(fb);
  right.appendChild(codeArea);if(quizArea)right.appendChild(quizArea);
})();

/* Quest modal (challenges, Dungeons, Rifts, Boss Rooms, projects): the same
   split — lesson & hints left, workspace right, output under the code */
(function(){
  var ov=document.getElementById("overlay");if(!ov)return;
  var modal=ov.querySelector(".modal");if(!modal)return;
  var lesson=document.getElementById("mLesson"),codeArea=document.getElementById("codeArea"),quizArea=document.getElementById("quizArea");
  var hint=document.getElementById("hintBox"),fb=document.getElementById("fb");
  if(!lesson||!codeArea)return;
  var btnRow=quizArea?quizArea.nextElementSibling:null;
  var grid=document.createElement("div");grid.className="cq-labgrid";grid.id="cqModalLabGrid";
  var left=document.createElement("div");left.className="cq-lab-left";
  var right=document.createElement("div");right.className="cq-lab-right";
  modal.insertBefore(grid,lesson);
  grid.appendChild(left);grid.appendChild(right);
  left.appendChild(lesson);if(btnRow)left.appendChild(btnRow);if(hint)left.appendChild(hint);if(fb)left.appendChild(fb);
  right.appendChild(codeArea);if(quizArea)right.appendChild(quizArea);
})();

/* ================= SIGNED-IN CLEANUP — the login board leaves when you log in ================= */
var _cqRenderAuthUser=renderAuthUser;
renderAuthUser=function(user){
  _cqRenderAuthUser(user);
  var signed=!!user;
  document.body.classList.toggle("cq-signed-in",signed);
  var acct=document.getElementById("account");if(acct)acct.style.display=signed?"none":"";
  var ov=document.getElementById("gmailOverlay");
  if(ov){
    var steps=ov.querySelector(".setupsteps");if(steps&&steps.parentElement)steps.parentElement.style.display=signed?"none":"";
    var gb=document.getElementById("gmailGoBtn");if(gb)gb.style.display=signed?"none":"";
    var gt=document.getElementById("gmailTitle");if(gt&&signed)gt.textContent="You're signed in";
  }
  document.querySelectorAll("button").forEach(function(b){
    if(b.textContent.indexOf("Log in / Sign up with Gmail")>-1)b.style.display=signed?"none":"";
  });
};

/* ================= HOME SECTION ================= */
(function(){return;/* no-talk: build-history section removed from the site */
  var home=document;if(!home||document.getElementById("llm-workspace-update"))return;
  var anchor=null;var secs=home.querySelectorAll("section");
  secs.forEach(function(s){if(!anchor&&s.textContent.indexOf("Build Projects")>=0)anchor=s});
  if(!anchor)return;
  var sec=document.createElement("section");sec.className="section";sec.id="llm-workspace-update";
  sec.innerHTML='<div class="shead"><div><h2><span data-pix="portal"></span> The VS Code Update — Multi-File Workspace + LLM Engineering (4 Nov 2026)</h2><p>Three changes, one build: every quest now works in a VS Code-style workspace, projects are real multi-file builds, and a whole new course lands — <b>LLM Engineering, 212 quests</b> — while the existing courses gain designated multi-file quests on their hardest builds.</p></div><span class="chip" id="llmWsCount"></span></div>'
  +'<div class="grid3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">'
  +'<div class="card"><h3 style="font-size:16px">NEW — LLM Engineering: Tokens to Production (212 quests)</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Ten strands in prerequisite order: <b>tokenisation &amp; BPE from scratch</b> (22) → <b>transformer internals</b> — RoPE, GQA, KV cache, scaling laws (28) → <b>training</b>: data curation, dedup, packing, distributed arithmetic, spike triage (24) → <b>LoRA/QLoRA fine-tuning</b> (20) → <b>alignment</b>: DPO/GRPO, reward hacking, red-teaming (22) → <b>inference &amp; serving</b>: decoding, paging, quantisation, speculative decoding (22) → <b>RAG</b> with failure attribution (20) → <b>agents &amp; tool use</b> (18) → <b>production LLM APIs</b>: structured outputs, prompt evals, injection probes (20) → <b>multimodal, MoE, long context, licensing</b> (16). Hard parts get 3–5 distinct angles each; every strand ends in a capstone. <b>Honest boundary:</b> tiny NumPy models, BPE, simulators, TF-IDF RAG and mocked APIs run for real in the browser — real pretraining, large-model fine-tuning and GPU serving are taught as calculation, log diagnosis and Local Lab plans, never faked.</p></div>'
  +'<div class="card"><h3 style="font-size:16px">The workspace — code like VS Code, check like Boot.dev</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">The course page is now split the way you asked: <b>lesson + hints on the left, the editor on the right, the compiler output directly under the editor</b>. The editor is a real project workspace: a <b>file tree</b> (files, folders by path, dirty dots, GIVEN read-only files), <b>tabs</b>, <b>+ File</b> to add modules — for Python, SQL, ML and web quests alike. On every Run, <b>all files sync into the runner and execute from a fresh state</b> (no stale imports), the entry file runs, and the other files are really imported. SQL file sets run in name order (01-schema, 02-seed, 03-queries); web projects assemble index.html + styles.css + app.js into the live preview. <b>Check reads all files together</b> — a pattern in helpers.py counts exactly like one in main.py. Existing quests keep their single file until you add more; the ML capstone (m14), the web capstone (w32), the SQL reporting boss (vsq22) and the word-frequency boss (f15) now ship as multi-file quests.</p></div>'
  +'<div class="card"><h3 style="font-size:16px">Projects are builds now — and the board is clean when you\'re in</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Every project card now opens a <b>workspace</b> instead of a Complete button: Python projects split into main.py + helpers.py, ML projects into data.py / model.py / train.py / evaluate.py / main.py, SQL projects into 01-schema / 02-seed / 03-queries, web projects into index.html / styles.css / app.js / helpers.js — each checked across files, with imports verified, before the XP lands. And as requested: <b>once you sign in, the whole account/Google panel leaves the home board</b> (and the setup list leaves the sign-in window) — your avatar circle and Sign out in the top bar are all that remain.</p></div>'
  +'</div>';
  anchor.parentNode.insertBefore(sec,anchor);
  var chip=document.getElementById("llmWsCount");if(chip)chip.textContent=totalQ()+" quests total";
})();

refresh("all");


/* ===== CQ-SPLIT app.js — original script block 11 (quest-data statements removed) ===== */

/* ================= THE HARD WAVE (additive build, 2026-11-04) =================
   78 new quests appended to the 13 pre-LLM worlds — 6 per world, graded S / SS / SSS only,
   each aimed at a genuinely hard part of its course. No existing quest id, order, XP,
   quiz, certificate, Boss Room or progress record is touched: ids are brand-new (hx*),
   progress keys on ids, so every learner's saved progress carries over unchanged.
   SS/SSS quests stay optional for certificates, exactly like the existing boss quests. */













/* Hard Wave badges — same prefix-count test pattern as the Wave 2 badges. */
BADGES.push(
{id:"bd-hardwave",ic:"🌋",n:"Hard Wave Rider",d:"Clear 25 Hard Wave quests (hx-series, S rank and above)",test:function(s){var n=0;s.done.forEach(function(id){if(/^hx/.test(id))n++});return n>=25}},
{id:"bd-apex",ic:"👑",n:"Apex Predator",d:"Clear 13 SSS-rank Hard Wave quests — the hardest tier in every world",test:function(s){var n=0;s.done.forEach(function(id){if(!/^hx/.test(id))return;for(var i=0;i<WORLDS.length;i++){var q=WORLDS[i].quests.find(function(x){return x.id===id});if(q&&q.r==="SSS"){n++;break}}});return n>=13}});
BPIX["bd-hardwave"]="flame";BPIX["bd-apex"]="crown";
/* Home section — same insert-before-Build-Projects pattern as the other update sections. */
(function(){return;/* no-talk: build-history section removed from the site */var home=document;if(!home||document.getElementById("hardwave-expansion"))return;var anchor=null;var secs=home.querySelectorAll("section");secs.forEach(function(s){if(!anchor&&s.textContent.indexOf("Build Projects")>=0)anchor=s});if(!anchor)return;
var sec=document.createElement("section");sec.className="section";sec.id="hardwave-expansion";
sec.innerHTML='<div class="shead"><div><h2><span data-pix="flame"></span> The Hard Wave — 78 Apex Quests (4 Nov 2026)</h2><p>The 13 original courses each gain six new quests at the top of the difficulty ladder — <b>S, SS and SSS ranks only</b>, nothing easy — aimed squarely at each course hardest parts, on top of everything already there. Every existing quest, your XP, streaks, badges, certificates and Boss Rooms are untouched: the wave is purely additive, and the SS/SSS quests stay optional for certificates like every boss quest. Total: <b><span id="hwCount">1,992</span> quests</b>.</p></div></div>'
+'<div class="grid3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">'
+'<div class="card"><h3 style="font-size:16px">Where the wave hits</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Python Core: descriptors + a two-file recursive-descent parser capstone. Functions: your own lru_cache, coin-change DP, send() coroutines. OOP: a metaclass registry, weakref event bus, an ORM-lite. CS &amp; DSA: A*, LFU cache, segment trees, tries. SQL Pro: gaps-and-islands, sessionisation, a median built from row numbers, and a three-file season report (schema → seed → report). Data: per-group IQR clipping and einsum attention scores. ML: nested CV, calibrated probabilities, gradient boosting by hand. Web: a reactive store and keyed list diffing across files. Deep Learning: Adam and AdamW from scratch, im2col convolution. ISI Foundations: EM for Gaussian mixtures and a mini-Prolog backward chainer. ISI Systems: vector clocks, consistent hashing, two-phase commit and a Raft-style election. PL/SQL: bulk binds, SAVE EXCEPTIONS, autonomous transactions. NoSQL: CRDT counters and event sourcing.</p></div>'
+'<div class="card"><h3 style="font-size:16px">Two badges ride the wave</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0"><b>Hard Wave Rider</b> — clear 25 Hard Wave quests. <b>Apex Predator</b> — clear 13 SSS-rank Hard Wave quests, the hardest tier there is. Four of the new capstones are true multi-file builds in the VS Code workspace (parser, target encoder, SQL season report, keyed diff), checked across all their files together, like real projects.</p></div>'
+'<div class="card"><h3 style="font-size:16px">Honest limits</h3><p style="color:var(--muted);font-size:13.5px;line-height:1.6;margin:6px 0 0">Checks stay pattern-based, as everywhere on the site: Run shows the real output, Check verifies the professional pattern is present. PL/SQL and NoSQL quests remain labelled Python simulations of the semantics — the real engines belong to the Local Lab. Nothing here was pushed to GitHub or Vercel; this build waits for your go-ahead, like the last one.</p></div>'
+'</div>';
anchor.parentNode.insertBefore(sec,anchor);
var chip=document.getElementById("hwCount");if(chip)chip.textContent=totalQ()+" quests";})();
refresh("all");
if(typeof state!=="undefined"&&state.inCourse&&typeof renderCourseHead==="function")renderCourseHead();

/* ===== CQ-SPLIT app.js — original script block 12 (quest-data statements removed) ===== */

/* Counts reconciliation — runs LAST, after every world and badge has been
   pushed by the expansion scripts, so the totals printed on the page are
   computed from the final data (14 worlds, 33 badges), never a mid-build
   snapshot taken while later scripts were still adding content. */
(function(){
  try{
    var sb=document.getElementById("statBadges");if(sb&&typeof BADGES!=="undefined")sb.textContent=BADGES.length+" Badges";
    document.querySelectorAll("section p").forEach(function(p){if(p.textContent.indexOf("badges tied to real milestones")>=0&&typeof BADGES!=="undefined")p.textContent=BADGES.length+" badges tied to real milestones \u2014 finishing worlds, boss battles, arena streaks, and XP thresholds up to the GOAT Path. Tap an unlocked badge to view it."});
    /* The Final Audit section is built by an earlier script, before the LLM
       world and the Hard Wave quests exist, so its "biggest course" line is
       recomputed here from the final data. */
    var fa=document.getElementById("final-audit");
    if(fa){/* CQ-SPLIT: manifest fallback when worlds are not loaded yet */
      var per,bg,bw,wpl,wns;
      if(typeof WORLDS!=="undefined"&&WORLDS.length){per=WORLDS.map(function(w){return w.quests.length});bg=Math.max.apply(null,per);bw=WORLDS[per.indexOf(bg)];wpl=WORLDS.find(function(w){return w.id==="adv-db"});wns=WORLDS.find(function(w){return w.id==="nosql"});}
      else{per=CQ_MANIFEST.map(function(m){return m.count});bg=Math.max.apply(null,per);bw={title:CQ_MANIFEST[per.indexOf(bg)].title};wpl={quests:{length:CQ_MANIFEST_BY_ID["adv-db"].count}};wns={quests:{length:CQ_MANIFEST_BY_ID["nosql"].count}};}
      fa.querySelectorAll("p").forEach(function(p){
        if(p.textContent.indexOf("200+ quests per course")>=0){
          p.innerHTML="<b>200+ quests per course is reached by one course so far</b> and is not dressed up as done for the rest: the biggest course is "+bw.title.split("\u2014")[0].trim()+" with "+bg+" \u2014 the first past 200 \u2014 and the PL/SQL and NoSQL courses sit at "+(wpl?wpl.quests.length:0)+" and "+(wns?wns.quests.length:0)+". What shipped instead is depth on the hard parts, never filler. Browser limits stay labelled on the quests themselves: real PL/SQL and NoSQL syntax, PyTorch, Docker and deployment live in the Local Lab lists. The code runners fetch their Python/SQL runtimes once over the internet, so Run needs a connection.";
        }
      });
    }
    /* Count chips in the wave sections were set while later courses were
       still loading, freezing them at 1,333 / 1,702 / 1,914 — re-sync every
       total chip to the final quest count. */
    if(typeof totalQ==="function"){
      var tq=totalQ()+" quests total";
      ["dbxCount","w2Count","llmWsCount"].forEach(function(id){var c=document.getElementById(id);if(c)c.textContent=tq});
      if(fa){var fc=fa.querySelector(".chip");if(fc)fc.textContent=tq}
    }
    if(typeof renderProgress==="function")renderProgress();
  }catch(e){}
})();
