# Personal Portfolio — React + Express + MySQL

A full-stack portfolio site. Projects and skills live in a MySQL database and
are served through an Express REST API; the React frontend fetches them at
runtime instead of hard-coding the content. A contact form writes messages
back into the same database.

```
portfolio-project/
├── backend/          Express API + MySQL
│   ├── config/db.js
│   ├── controllers/
│   ├── routes/
│   ├── db/schema.sql   ← run this first
│   ├── db/seed.sql     ← sample data
│   ├── server.js
│   └── .env.example
└── frontend/          React (Vite)
    ├── src/
    └── .env.example
```

## 1. Prerequisites

- Node.js 18+ and npm
- A MySQL server (local install, or a free-tier managed instance — see
  deployment section)

## 2. Database setup

Create a database and load the schema + sample data:

```bash
mysql -u root -p -e "CREATE DATABASE portfolio_db"
mysql -u root -p portfolio_db < backend/db/schema.sql
mysql -u root -p portfolio_db < backend/db/seed.sql
```

## 3. Backend

```bash
cd backend
cp .env.example .env
# edit .env with your MySQL credentials
npm install
npm run dev          # nodemon, restarts on changes
# or: npm start
```

The API runs on `http://localhost:5000` by default. Check it's talking to
MySQL:

```bash
curl http://localhost:5000/api/health
curl http://localhost:5000/api/projects
```

## 4. Frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env   # leave VITE_API_BASE_URL empty for local dev
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` requests to
the backend on port 5000 (see `vite.config.js`), so no CORS setup is needed
locally.

## 5. Customizing your content

- Edit `backend/db/seed.sql` and re-run it (or use `POST /api/projects`) to
  add your own real projects, repo links, and live-demo URLs.
- Skills, categories, and proficiency levels live in the `skills` table.
- Copy for the About section is in `frontend/src/components/About.jsx`.

## 6. Deployment

**Frontend (Vercel or Netlify):**
1. Push this repo to GitHub.
2. Import it in Vercel/Netlify, set the project root to `frontend/`.
3. Build command: `npm run build`, output directory: `dist`.
4. Add an environment variable `VITE_API_BASE_URL` pointing at your deployed
   backend URL (step below).

**Backend + MySQL (Render or Railway — Heroku no longer has a free tier):**
1. Create a new Web Service, root directory `backend/`.
2. Build command: `npm install`, start command: `npm start`.
3. Add a managed MySQL database (Render, Railway, PlanetScale, and Aiven all
   have simple options) and copy its host/port/user/password/name into your
   service's environment variables (`DB_HOST`, `DB_PORT`, `DB_USER`,
   `DB_PASSWORD`, `DB_NAME`).
4. Run `schema.sql` and `seed.sql` against that managed database once (most
   providers give you a connection string you can pipe into the `mysql`
   client, or a web SQL console).
5. Set `CORS_ORIGIN` on the backend to your deployed frontend URL.

Once both are live, your frontend's `VITE_API_BASE_URL` should point at the
backend's public URL, e.g. `https://your-api.onrender.com`.

## 7. Notes on the admin routes

`POST /api/projects` and `GET /api/contact` (listing messages) have no
authentication yet — they're fine for local development, but add an auth
check (even a simple shared-secret header) before deploying publicly, or
remove them and manage content directly in the database.
