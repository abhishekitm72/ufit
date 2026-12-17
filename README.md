# UFit

Coaches plan workouts and assign them to clients; clients do them in front of their phone camera
and an on-device AI model counts reps and checks form. No video ever leaves the client's device.

**Stack:** MongoDB · Express 5 · React 19 + MUI 9 · Node 24 (JavaScript, ES modules) — an npm-workspaces monorepo.

## Getting started

Prerequisites: **Node 24** (`nvm use` reads `.nvmrc`) and **MongoDB** running locally.

```bash
nvm use
npm install
cp apps/api/.env.example apps/api/.env   # then set the two JWT secrets
npm run seed                              # loads the shared exercise library
npm run seed:demo                         # optional: demo coach and client logins
npm run dev                               # API on :4000, web on :5173
```

Open http://localhost:5173 and create an account. In development, Vite proxies `/api` to the API,
so the web app and the API share one origin.

Or, after `npm run seed:demo`, sign in with a demo account. Both use the password `Demo@12345`,
and the client is managed by the coach:

| Role   | Email                    |
| ------ | ------------------------ |
| Coach  | `demo.coach@ufit.local`  |
| Client | `demo.client@ufit.local` |

Rerunning `npm run seed:demo` resets both accounts, password included. It refuses to run when
`NODE_ENV=production`, because the password is published here.

## Scripts (run from the repo root)

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | API and web app together, with reload                |
| `npm run dev:api`   | API only                                             |
| `npm run dev:web`   | Web app only                                         |
| `npm run build`     | Production build of the web app → `apps/web/dist`    |
| `npm start`         | API in production mode                               |
| `npm run seed`      | Upsert the global exercise library (safe to rerun)   |
| `npm run seed:demo` | Upsert the demo coach and client (not in production) |
| `npm test`          | Every workspace's tests                              |
| `npm run lint`      | ESLint over the whole repo                           |
| `npm run format`    | Prettier over the whole repo                         |

## Layout

```text
ufit/
├── apps/
│   ├── api/                 Express + Mongoose REST API (/api/v1)
│   │   └── src/
│   │       ├── config/      env (validated), logger, database
│   │       ├── core/        building blocks: ApiError, response envelope, CRUD service
│   │       │                and controller factories, list queries, tokens, passwords
│   │       ├── middlewares/ authenticate, authorize, validate, rate limit, errors
│   │       ├── modules/     one folder per feature: model → service → controller → routes
│   │       ├── routes/      mounts every module under /api/v1
│   │       ├── database/    seed script and seed data
│   │       ├── app.js       the Express app (no listen, so tests can drive it)
│   │       └── server.js    connect, listen, graceful shutdown
│   └── web/                 React + Vite app for coaches and clients
│       └── src/
│           ├── app/         shell: providers, MUI theme (the only place colours live),
│           │                router, route guards, layouts
│           ├── components/  app-level building blocks on top of MUI, no feature knowledge
│           │   ├── form/          DynamicForm: a whole form from a field config + Zod schema
│           │   ├── data-display/  DataTable: column-driven table with a pager
│           │   ├── dialogs/       AppDialog, ConfirmDialog
│           │   ├── feedback/      QueryState, EmptyState, Toaster, spinners, status pages
│           │   └── layout/        PageHeader
│           ├── features/    one folder per feature: api, hooks, config, components, pages
│           ├── services/    HTTP client and React Query factories
│           ├── hooks/       generic hooks
│           ├── lib/         small helpers and the toast API
│           └── config/      env, routes, navigation
└── packages/
    ├── shared/              constants + Zod schemas used by BOTH the API and the web app
    └── pose-engine/         rep counting and form checks over pose landmarks
                             (runs in the browser live, and in Node for verification)
```

How the pieces fit, and how to add a module or a page: [docs/architecture.md](docs/architecture.md).
