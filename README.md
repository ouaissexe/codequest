# CodeQuest

A free, gamified coding-learning website — learn by clearing quests, earning XP, levelling up your hunter, and fighting boss rooms.

**Live site:** https://codequest-lac.vercel.app/

## What's inside

- **4,501 quests** across Python, SQL, data, machine learning, deep learning, LLM engineering, advanced databases (PL/SQL, NoSQL), web, and CS & DSA — plus full tracks for the Master ISI (Ingénierie des Systèmes Intelligents) programme, semester by semester, module by module.
- **Real code execution in the browser** — Python via Pyodide, SQL via sql.js/SQLite, sandboxed JavaScript, HTML/CSS live preview, and a multi-file workspace.
- **Game systems** — XP and levels, Hunter Rank E–S, quest difficulty graded F–SSS, badges, day streaks, dungeons, rifts, trap chambers, and boss rooms.
- **Cours & Examens** — a French theory section beside the quests: full course chapters, TDs, exercices and exams with solutions, organised per module.
- **Accounts** — Google sign-in with per-account progress saving and an opt-in leaderboard.
- **Fully free** — no paywall, no subscription.

## Run it locally

No build step and no dependencies. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

`index.html` is the shell, `app.js` holds the app logic, and `data/` contains one file per course world, loaded on demand.

## Tech

Vanilla HTML/CSS/JavaScript. Pyodide for Python, sql.js for SQLite, Firebase Auth + Firestore for accounts and progress, deployed on Vercel.

---

Built as a personal learning project.
