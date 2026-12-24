# Full technical documentation

> The original, complete write-up of this project, moved here from the README unchanged. The short overview is in the [README](../README.md).

# ElectroMart

Online electronics store for Bangladesh — React frontend, Express + PostgreSQL backend, Bangla / English.

## Structure

| Path | What it is |
| --- | --- |
| `src/` | React app (Create React App). Pages in `src/pages`, shared UI in `src/components`. |
| `src/i18n/` | Bangla & English text (`strings.js`, `content.js`) and the language switch. |
| `src/data/catalog.json` | Product & category catalogue. **Edit this to change products** — the backend syncs it into the database on every start. |
| `backend/` | REST API (`server.js`) and database setup (`db.js`). |
| `render.yaml` | Render blueprint for the database, API and website. |

## Run locally

```bash
# 1. API (needs a PostgreSQL database)
cd backend && npm install
DATABASE_URL=postgres://user:pass@localhost:5432/electromart npm start   # http://localhost:5000

# 2. Website
npm install
npm start                                                                 # http://localhost:3000
```

Tables are created and the catalogue is seeded automatically when the API starts.

## Environment variables

| Where | Variable | Purpose |
| --- | --- | --- |
| API | `DATABASE_URL` | PostgreSQL connection string |
| API | `JWT_SECRET` | Secret used to sign login tokens |
| API | `ADMIN_KEY` | Key for signing in at `/admin` and for scripts (see below) |
| API | `CORS_ORIGIN` | Optional, comma-separated allowed origins (default: all) |
| Website | `REACT_APP_API_URL` | URL of the API, set at build time |

## API

- `GET /api/catalog` — categories, products and delivery charges
- `POST /api/auth/signup`, `POST /api/auth/login`, `GET/PUT /api/auth/me`, `PUT /api/auth/password`
- `POST /api/orders` — place an order (prices and stock are checked on the server)
- `GET /api/orders/mine` — signed-in customer's orders
- `GET /api/orders/track/:code` — public order tracking (no personal details)
- `PATCH /api/orders/:code/status` — update status; send header `x-admin-key: <ADMIN_KEY>` and body `{"status": "Shipped"}`
  (allowed: Processing, Confirmed, Shipped, Out for delivery, Delivered, Cancelled)
- `POST /api/newsletter`, `POST /api/contact`

## Delivery charges

Inside Dhaka ৳60, outside Dhaka ৳120, free over ৳5,000 — set in `src/data/catalog.json` → `shipping`.
