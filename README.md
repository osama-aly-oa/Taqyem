# Taqyem

Monorepo for the Taqyem assessment platform.

## Projects

- [Frontend](frontend/README.md) — React and Vite web client.
- [Backend](backend/README.md) — NestJS API with Prisma and PostgreSQL.

## Local development

Use Node.js 20 or newer. The backend also requires PostgreSQL with the `vector` extension.

1. Follow the [backend setup](backend/README.md#quick-start) to configure its environment, database and API.
2. In another terminal, run `cd frontend`, then `npm ci`. Copy `.env.example` to `.env`, set `VITE_API_BASE_URL` to the API origin, and run `npm run dev`.

The web client normally runs at http://localhost:5173 and the API at http://localhost:3000. Each project maintains its own dependencies and configuration.

## Repository history

The original frontend and backend `main` histories were merged into `frontend/` and `backend/` respectively. The fetched source branches are retained under `refs/remotes/frontend/` and `refs/remotes/backend/`, and source tags under `refs/tags/frontend/` and `refs/tags/backend/`. The original repositories were not modified.
