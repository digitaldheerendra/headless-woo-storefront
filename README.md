# Headless WooCommerce Storefront

A Next.js storefront where **WooCommerce stays the source of truth** for products, prices and the cart.

**Live demo:** https://headless-woo-storefront.vercel.app

![Product listing](docs/home.png)

## Features

- Product listing with category filter, and product pages
- Cart built with Server Actions, so it works even without client-side JavaScript
- The browser never talks to WooCommerce directly; the Next.js server does
- Per-product page titles, descriptions and Product structured data
- Built-in demo catalogue, so it runs without WordPress

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · WooCommerce Store API

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. This starts in demo mode.

To use a real store, copy `.env.example` to `.env.local` and set `WOO_URL` to your WordPress address.

## How the cart works

| Mode | Where the cart lives | Who calculates totals |
|---|---|---|
| Demo | A cookie with product ids and quantities | The Next.js server |
| Live | WooCommerce, identified by a `Cart-Token` in an HTTP-only cookie | WooCommerce |

## Scope

This is a demo. It has no checkout or payments, no variation picker for variable products, and shows up to 48 products. Live mode has been tested against a mock Store API, not yet against a production store.

## Work with me

Need a headless store or a faster WooCommerce site? [dheerendradigital.com](https://dheerendradigital.com/)
