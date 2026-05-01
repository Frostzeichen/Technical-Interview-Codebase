# Interview Debug Exercise

A small full-stack app with a few bugs your QA will report. Your task: run it, reproduce the bugs, and explain what's going wrong. You may use any tool you want, including AI assistants.

## Stack

- **Backend:** Node + Express (port 3001)
- **Frontend:** Vite + React + Tailwind (port 5173)

## Setup

You should have received two `.env` files from the interviewer. Place them at:

- `backend/.env`
- `frontend/.env`

Then in two terminals:

```bash
# terminal 1
cd backend
npm install
npm run dev
```

```bash
# terminal 2
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## QA bug report

1. **Can't log in.** Trying to log in with any credentials does nothing / errors out.
2. **Night mode is unreadable.** Toggling night mode makes the text invisible.
3. **The image on the dashboard never loads.** Even after a successful login (once you fix #1), the welcome image shows broken.

Login credentials for testing: `demo` / `demo`.

## Deliverable

For each bug, tell us:

- How you reproduced it
- What tools you used to diagnose it (DevTools tabs, logs, etc.)
- Where the bug actually lives (file + line is great)
- How you'd fix it
