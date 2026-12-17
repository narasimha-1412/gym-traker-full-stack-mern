# GymTrakio

A mobile-first gym workout tracker. Plan training **splits**, add **workouts** and **exercises** to each, mark them done as you train, and track progress from the dashboard.

**Live demos** (same API, same data):

- **React:** https://gymtrakio-web-react.vercel.app/
- **Vue:** https://gymtrakio-web.vercel.app/

> Hosted on Vercel's free tier. The API runs as a serverless function in Mumbai (`bom1`); the first request after idle may take ~1 second while it starts.

## Features

- Splits → workouts → exercises (weight, unit, notes) with done/progress tracking and cycle reset
- Bulk import of splits with nested workouts and exercises
- Admin panel: manage users, enable/disable accounts, reset passwords, set global create limits
- Secure auth: short-lived JWT access token in memory + rotating httpOnly refresh cookie, single active session per user
- API hardening: Zod validation, per-route rate limiting, Helmet, strict CORS

## Tech stack

| Layer    | Tech                                                                       |
| -------- | -------------------------------------------------------------------------- |
| Frontend | Vue 3, Vuetify, Pinia, Vue Router, Axios, Vite (`gt-frontend`)             |
| Frontend | React, MUI, Redux Toolkit, React Router, Axios, Vite (`gt-frontend-react`) |
| Backend  | Node.js, Express 5, MongoDB (Mongoose), JWT, Zod                           |
| DevOps   | Docker, Docker Compose, Vercel                                             |

## Project structure

```
gym-traker-full-stack-mern/
├── gt-backend/         # Express REST API
├── gt-frontend/        # Vue 3 SPA
├── gt-frontend-react/  # React SPA (same API)
└── compose.yaml        # Runs API + both frontends with Docker
```

## Run locally

```bash
# 1. Configure the backend
cp gt-backend/.env.example gt-backend/.env   # set MONGODB_URI and JWT secrets

# 2. Start all apps
docker compose up --build

# 3. Create the default admin (once)
cd gt-backend && npm install && npm run seed:admin
```

Vue: http://localhost:5173 · React: http://localhost:5174 · API: http://localhost:5000

Both frontends talk to the same API.

## Deploy (Vercel)

The repo is deployed as **3 Vercel projects** from the same GitHub repo. Every push to `main` redeploys all three.

| Project               | Root directory      | Framework preset | Environment variables                                                                           |
| --------------------- | ------------------- | ---------------- | ----------------------------------------------------------------------------------------------- |
| `gymtrakio-api`       | `gt-backend`        | Other            | `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `NODE_ENV=production`, `CORS_ORIGINS` |
| `gymtrakio-web`       | `gt-frontend`       | Vite             | `VITE_API_URL=/`                                                                                |
| `gymtrakio-web-react` | `gt-frontend-react` | Vite             | `VITE_API_URL=/`                                                                                |

- **API** — `gt-backend/api/index.js` is the serverless entry; `gt-backend/vercel.json` sends every request to it and pins the region to Mumbai (`bom1`), next to the MongoDB Atlas cluster.
- **Frontends** — each `vercel.json` proxies `/api/*` to `https://gymtrakio-api.vercel.app` and serves `index.html` for all other paths (so refreshing `/workout/:id` does not 404).
- **Why the proxy** — the browser only talks to the frontend's own domain, so the refresh cookie is first-party and is not blocked by Safari / Brave third-party cookie rules.
- **`CORS_ORIGINS`** — still list both frontend origins (`https://gymtrakio-web.vercel.app,https://gymtrakio-web-react.vercel.app`); browsers send an `Origin` header on writes even through the proxy.
- **MongoDB Atlas** — Network Access must allow `0.0.0.0/0`, because Vercel functions have no fixed IPs.
- If the API project gets a different domain, update the `/api/:path*` destination in both frontend `vercel.json` files.

See [gt-backend/README.md](gt-backend/README.md), [gt-frontend/README.md](gt-frontend/README.md), and [gt-frontend-react/README.md](gt-frontend-react/README.md) for routes, env vars and conventions.
