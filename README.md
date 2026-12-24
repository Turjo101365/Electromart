<p align="center">
  <picture>
    <img alt="ElectroMart: Genuine electronics, delivered fast — in Bangla and English." src="docs/brand/banner-light.svg?v=2" width="100%">
  </picture>
</p>

<h1 align="center">ElectroMart</h1>

<p align="center"><b lang="bn">আসল ইলেকট্রনিক্স, দ্রুত ডেলিভারি</b><br>Genuine electronics, delivered fast: a bilingual online store for Bangladesh with a real order pipeline</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white" alt="React Router 7">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white" alt="Node.js and Express">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/JWT-bcrypt-000000?logo=jsonwebtokens&logoColor=white" alt="JWT and bcrypt">
  <img src="https://img.shields.io/badge/store-live%20on%20Render-46E3B7?logo=render&logoColor=black" alt="Store live on Render">
</p>

<p align="center">Every page in <b>Bangla and English</b>, light theme first with an optional dark mode.</p>

| | |
|---|---|
| **Live store** | <https://electromart700.onrender.com> |
| **Live API** | <https://electromart700-api.onrender.com/api/health> |
| **Repository** | <https://github.com/Turjo101365/Electromart> |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="ElectroMart home page in English: &quot;Laptops built for every ambition&quot;">
</p>

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Design](#design)
- [Architecture](#architecture)
- [Request lifecycle](#request-lifecycle)
- [Orders and stock](#orders-and-stock)
- [Results](#results)
- [Quick start](#quick-start)
- [Deploy](#deploy)
- [Configuration](#configuration)
- [Reliability](#reliability)
- [Limitations](#limitations)
- [Security and privacy](#security-and-privacy)
- [Credits](#credits)
- [Team](#team)

## Overview

Student storefronts usually trust the browser: prices, stock and orders can be tampered with and vanish on refresh. ElectroMart is a complete store — catalogue, cart and wishlist, checkout, accounts, order history and public order tracking — where the API owns prices, stock and order status.

Two rules hold everywhere: **the server decides every price and every stock count**, and **the catalogue starts from one file** (`src/data/catalog.json`), synced into the database on every start without touching what the owner changed in the admin panel.

### Key features

- **Catalogue:** 8 categories and 24 products, deals with countdowns, product pages with galleries and ratings.
- **Cart and wishlist:** kept in the browser, re-checked by the server at checkout.
- **Checkout:** delivery inside Dhaka ৳60, outside ৳120, free over ৳5,000; cash-on-delivery style orders with a tracking code.
- **Accounts:** sign up, log in, profile, password change and order history.
- **Order tracking:** public tracking by code, without personal details.
- **Admin panel:** sales per day, orders, products, stock and messages at `/admin`, in Bangla and English.
- **Bilingual and themed:** Bangla ⇄ English on every page; opens in light, with a dark toggle for the visit.

### Endpoints

| Method and path | Purpose |
|---|---|
| `GET /api/health` | Up check |
| `GET /api/catalog`, `GET /api/products/{id}` | Categories, products and delivery charges |
| `POST /api/auth/signup`, `POST /api/auth/login` | Accounts (bcrypt, JWT) |
| `GET` / `PUT /api/auth/me`, `PUT /api/auth/password` | Profile and password |
| `POST /api/orders` | Place an order; prices and stock checked on the server |
| `GET /api/orders/mine` | The signed-in customer's orders |
| `GET /api/orders/track/{code}` | Public order tracking |
| `POST /api/newsletter`, `POST /api/contact` | Newsletter and contact form |
| `POST /api/admin/login` | Trade the admin key for a 12-hour token |
| `GET /api/admin/summary` | Sales, best sellers and low stock for 7, 30 or 90 days |
| `GET /api/admin/orders`, `GET /api/admin/orders/{code}` | Orders with their customer; filter, search, pages |
| `PATCH /api/orders/{code}/status` | Change the status of an order (admin) |
| `GET` / `POST /api/admin/products`, `PUT /api/admin/products/{id}` | List, add, edit and hide products |
| `GET /api/admin/messages`, `PATCH /api/admin/messages/{id}` | Contact messages and whether they were answered |

## Screenshots

Every page, one picture each, in the light theme. Captured from the live site.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/home.webp" alt="Home"><br><sub><b>Home</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/products.webp" alt="All products"><br><sub><b>All products</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/categories.webp" alt="Categories"><br><sub><b>Categories</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/deals.webp" alt="Deals"><br><sub><b>Deals</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/product.webp" alt="Product page"><br><sub><b>Product page</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/cart.webp" alt="Cart"><br><sub><b>Cart</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/track-order.webp" alt="Track an order"><br><sub><b>Track an order</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/login.webp" alt="Login"><br><sub><b>Login</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/faq.webp" alt="FAQ"><br><sub><b>FAQ</b></sub></td></tr>
</table>

### Admin panel

Captured from a local copy with made-up customers and orders.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/admin/overview.webp" alt="Admin overview with sales per day"><br><sub><b>Overview</b></sub></td><td width="50%" valign="top"><img src="docs/screens/admin/orders.webp" alt="Admin order list"><br><sub><b>Orders</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/admin/product.webp" alt="Admin form to edit a product, in Bangla"><br><sub><b>Edit a product</b></sub></td></tr>
</table>

## Design

The storefront was redesigned in the design language of the team's [AgroOrbit](https://github.com/Turjo101365/AgroOrbit) project.

| Part | Choice |
|---|---|
| Palette | Paper and ink with a teal accent and amber highlights |
| Type | Geist for text, Geist Mono for labels and prices, Noto Sans Bengali for Bangla |
| Header | Glass sticky header with pill navigation, the EN / বাং switch, a theme toggle and a reading-progress line |
| Hero | A dawn-lit backdrop with a rotating product showcase card |
| Theme | Always opens light; the toggle switches to dark for the current visit |

<p align="center">
  <img src="docs/screens/phone/light.webp" width="250" alt="Home page on a phone">
  <img src="docs/screens/phone/products.webp" width="250" alt="Product list on a phone">
  <img src="docs/screens/phone/product.webp" width="250" alt="Product page on a phone">
</p>

## Architecture

```mermaid
flowchart LR
    U["Shopper's browser"] --> W["React storefront<br/>(Render static site)"]
    W -- "HTTPS JSON + JWT" --> A["Express API<br/>(Render web service)"]
    A --> DB[("PostgreSQL<br/>products, users, orders")]
    K["src/data/catalog.json"] -- "synced on start" --> DB
    O["Store owner"] -- "/admin, signed in with the admin key" --> W
```

| File | Responsibility |
|---|---|
| `backend/server.js` | Express API: catalogue, auth, orders, tracking, status updates |
| `backend/admin.js`, `backend/adminProducts.js` | Admin API: sign-in, orders, sales summary, products, messages |
| `backend/db.js` | PostgreSQL pool, migrations and catalogue sync |
| `src/data/catalog.json` | Products, categories and delivery charges — the starting catalogue |
| `src/pages/` | Home, category, product, deals, cart, wishlist, checkout, tracking, profile, auth, policy, FAQ |
| `src/admin/` | Admin panel, loaded only when `/admin` is opened |
| `src/components/` | Navbar, footer, product cards and carousel, page header, offer popup |
| `src/context/ShopContext.js` | Cart, wishlist and account state |
| `src/i18n/` | Bangla and English strings and the language switch |
| `src/styles/main.css` | Design tokens and light / dark themes |
| `render.yaml` | Render blueprint: database, API and static site |

## Request lifecycle

Placing an order:

```mermaid
sequenceDiagram
    participant S as Shopper
    participant W as Store
    participant A as API
    participant D as PostgreSQL
    S->>W: checkout (items, address, inside / outside Dhaka)
    W->>A: POST /api/orders
    A->>D: BEGIN
    loop each item
        A->>D: SELECT product FOR UPDATE
        A->>A: check it exists and stock ≥ quantity
        A->>D: decrement stock
    end
    A->>A: subtotal from server prices, delivery charge by zone
    A->>D: insert order with code EM######, COMMIT
    A-->>W: order with tracking code
    W-->>S: order success page
```

## Orders and stock

| Rule | Definition |
|---|---|
| Prices | Always read from the database; the browser's prices are ignored |
| Stock | Products are locked (`FOR UPDATE`) inside one transaction; a short item returns 409 with what is left |
| Quantity | 1 to 20 per line |
| Delivery | Inside Dhaka ৳60, outside ৳120, free over ৳5,000 (`catalog.json` → `shipping`) |
| Status | Processing, Confirmed, Shipped, Out for delivery, Delivered, Cancelled |
| Cancellation | Moving into Cancelled restores stock; moving out of it takes stock again |

## Results

Checked on 12 December 2026.

| Check | Command | Result |
|---|---|---|
| Live API | `GET /api/health` | `{"ok":true}` |
| Live catalogue | `GET /api/catalog` | 8 categories, 24 products, delivery 60 / 120, free over 5,000 |
| Live store | Open the Render URL | All pages in the screenshots load in the light theme |

## Quick start

```bash
cd backend && npm install
DATABASE_URL=postgres://user:pass@localhost:5432/electromart JWT_SECRET=dev ADMIN_KEY=dev npm start   # API on :5000
npm install && REACT_APP_API_URL=http://localhost:5000 npm start                                     # store on :3000
```

The API creates its tables and syncs `src/data/catalog.json` on start. Open `http://localhost:3000/admin` and sign in with the `ADMIN_KEY`, or update an order from a script: `curl -X PATCH …/api/orders/EM123456/status -H "x-admin-key: dev" -H "Content-Type: application/json" -d '{"status":"Shipped"}'`.

## Deploy

| Part | Service | URL |
|---|---|---|
| Store | Render static site `electromart700` | <https://electromart700.onrender.com> |
| API | Render web service `electromart700-api` (Singapore, free) | <https://electromart700-api.onrender.com> |
| Database | Render PostgreSQL `electromart700-db` (Singapore, free) | Internal only |

`render.yaml` creates all three; Render generates `JWT_SECRET` and `ADMIN_KEY`, and wires `DATABASE_URL` from the database. The static site rewrites every path to `index.html`.

## Configuration

| Var | Where | Meaning |
|---|---|---|
| `DATABASE_URL` | API | PostgreSQL connection string |
| `JWT_SECRET` | API | Signs login tokens (30-day expiry) |
| `ADMIN_KEY` | API | Key for signing in at `/admin` |
| `CORS_ORIGIN` | API | Optional comma-separated allowed origins (default: all) |
| `REACT_APP_API_URL` | Store | API URL, set at build time |

## Reliability

| Layer | What it does |
|---|---|
| Orders | One transaction with row locks: no overselling, no half-written orders |
| Status | Status changes run in a transaction and keep stock consistent on cancel / un-cancel |
| Catalogue | Synced from one JSON file on every start; products changed in the admin panel keep their changes |
| Input | JSON bodies limited to 100 KB; required checkout fields validated |

## Limitations

- No real payment gateway; orders are cash-on-delivery style.
- The admin panel has one shared key, not an account per employee. Product pictures are links, not uploads.
- The free Render services sleep when idle, so the first visit can be slow.

## Security and privacy

- Passwords are hashed with bcrypt; sessions are JWTs.
- Public tracking shows order status without personal details.
- The admin API needs the admin key or a token made with it. Five wrong keys block an address for 15 minutes, and the browser keeps the session only while the tab is open.
- Secrets are generated by Render and never committed.

## Credits

- Started as a team project by Feroz Alam with Nazmus Jahan Roxy; redesigned with light and dark themes.
- Open-source packages: React, React Router, Create React App, Express, pg, bcryptjs, jsonwebtoken; Geist and Noto Sans Bengali fonts.
- Original technical notes: [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).
- License: none yet; all rights reserved by the authors until one is added.

## Team

| Name | Role | GitHub |
|---|---|---|
| Feroz Alam | Original author | [@feroz49](https://github.com/feroz49) |
| Nazmus Jahan Roxy | Team member | — |
| Tanmoy Chowdhury Turjo | Team member · redesign | [@Turjo101365](https://github.com/Turjo101365) |

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
