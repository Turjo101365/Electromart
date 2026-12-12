<picture>
  <img alt="ElectroMart: Genuine electronics, delivered fast — in Bangla and English." src="docs/brand/banner-light.svg" width="100%">
</picture>

<p align="center"><b lang="bn">আসল ইলেকট্রনিক্স, দ্রুত ডেলিভারি</b><br><sub>"Genuine electronics, delivered fast"</sub></p>

**An online electronics store for Bangladesh with a real order pipeline.** A React storefront in Bangla and English talks to an Express + PostgreSQL API that owns prices, stock and order status — so nothing important is trusted to the browser.

![React: 19](https://img.shields.io/badge/React-19-1F1214?logo=react) ![Express: API](https://img.shields.io/badge/Express-API-1F1214?logo=express) ![PostgreSQL: database](https://img.shields.io/badge/PostgreSQL-database-1F1214?logo=postgresql) ![Render: blueprint](https://img.shields.io/badge/Render-blueprint-1F1214?logo=render)

|  |  |
| --- | --- |
| **Live store** | <https://electromart700.onrender.com> |
| **API health** | <https://electromart700-api.onrender.com/api/health> |
| **Repository** | https://github.com/Turjo101365/electromart |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="ElectroMart home page in English: &quot;Laptops built for every ambition&quot;">
</p>

**Contents:** [In 30 seconds](#in-30-seconds) · [How it works](#how-it-works) · [What's inside](#whats-inside) · [Design](#design) · [Screenshots](#screenshots) · [Tech stack](#tech-stack) · [Quick start](#quick-start) · [Project structure](#project-structure) · [Limitations](#limitations) · [Team](#team) · [Full documentation](docs/DOCUMENTATION.md)

## In 30 seconds

- **The problem.** Student storefronts usually trust the browser — prices, stock and orders can be tampered with and vanish on refresh.
- **What we built.** A 19-route React store with cart, wishlist, checkout, accounts, order history and public order tracking.
- **How it works.** The API re-checks prices and stock on every order, restores stock on cancellation, hashes passwords with bcrypt and issues JWTs.
- **Where it stands.** Live on Render as database + API + static site: 8 categories, 24 products, delivery inside / outside Dhaka.

## How it works

```mermaid
flowchart LR
  C["Storefront<br/>React 19 · বাংলা / English"] --> A["Express API"]
  A --> V["Server-side checks<br/>price · stock · status"]
  V --> DB[("PostgreSQL")]
  K["catalog.json"] -->|"synced on start"| DB
  T["Track order by code"] --> A
```

## What's inside

| For | What they get |
| --- | --- |
| Shoppers | Categories, deals, product pages, cart, wishlist, checkout, sign-up / login, profile, order history and tracking |
| Store owner | Edit `src/data/catalog.json` to change products; update order status with an admin key |
| Everyone | Bangla ⇄ English, light theme with an optional dark mode, delivery charges by zone, free delivery over ৳5,000 |

## Design

The storefront was redesigned in the design language of the team's [AgroOrbit](https://github.com/Turjo101365/agroorbit) project:

- **Palette.** Paper and ink with a teal accent and amber highlights, replacing the earlier maroon and gold.
- **Type.** Geist for text, Geist Mono for labels and prices, Noto Sans Bengali for Bangla.
- **Header.** A glass sticky header with pill navigation, the EN / বাং switch, a theme toggle and a thin reading-progress line.
- **Hero.** A dawn-lit backdrop with a rotating product showcase card instead of a full-bleed photo slider.
- **Light first.** The store always opens in the light theme; a toggle in the header switches to dark for the current visit.

<p align="center">
  <img src="docs/screens/phone/light.webp" width="250" alt="Home page on a phone">
  <img src="docs/screens/phone/products.webp" width="250" alt="Product list on a phone">
  <img src="docs/screens/phone/product.webp" width="250" alt="Product page on a phone">
</p>

## Screenshots

Every page, one picture each, in the light theme. Captured from the live site.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/home.webp" alt="Home"><br><sub><b>Home</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/products.webp" alt="All products"><br><sub><b>All products</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/categories.webp" alt="Categories"><br><sub><b>Categories</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/deals.webp" alt="Deals"><br><sub><b>Deals</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/product.webp" alt="Product page"><br><sub><b>Product page</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/cart.webp" alt="Cart"><br><sub><b>Cart</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/track-order.webp" alt="Track an order"><br><sub><b>Track an order</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/login.webp" alt="Login"><br><sub><b>Login</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/faq.webp" alt="FAQ"><br><sub><b>FAQ</b></sub></td></tr>
</table>

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router 7 (Create React App), Geist type, light theme with optional dark mode |
| Backend | Node.js, Express, JWT, bcrypt, pg |
| Database | PostgreSQL |
| Hosting | Render blueprint: database + API + static site |

## Quick start

```bash
cd backend && npm install
DATABASE_URL=postgres://user:pass@localhost:5432/electromart npm start   # API on :5000
npm install && npm start                                                 # store on :3000
```

## Project structure

```text
src/
├── pages/          home, category, product, deals, cart, wishlist, checkout, track order, profile, auth
├── components/     navbar, footer, product cards and carousel, page header, offer popup
├── context/        ShopContext: cart, wishlist and account state
├── i18n/           Bangla and English strings, language switch
├── data/           catalog.json: products and categories (synced to the database)
└── styles/         main.css: design tokens, light and dark themes
backend/
├── server.js       Express API: products, auth, orders, tracking
└── db.js           PostgreSQL connection
public/             index.html, favicon, logo
render.yaml         Render blueprint: database, API and web
```

## Limitations

- No real payment gateway; orders are cash-on-delivery style.
- Order status is updated with a shared admin key, not a full admin panel.

## Team

| Name | Role | GitHub |
| --- | --- | --- |
| Feroz Alam | Original author | [@feroz49](https://github.com/feroz49) |
| Nazmus Jahan Roxy | Team member | — |
| Tanmoy Chowdhury Turjo | Team member · redesign | [@Turjo101365](https://github.com/Turjo101365) |

## Licence

No licence file has been added yet; all rights reserved by the authors until one is.

## Acknowledgements

Started as a team project by Feroz Alam with Nazmus Jahan Roxy; redesigned with light and dark themes.

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
