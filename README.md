# Ideal House

A collaborative furniture storefront prototype built with Next.js App Router, React, TypeScript, and Tailwind CSS. It demonstrates catalog browsing, product detail pages, a client-side cart, a checkout preview, and a mock admin interface.

## Run locally

Use Node.js 20.9 or later and npm, then run:

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`. The storefront demo requires no environment variables. Product photos are fetched from Unsplash. Use synthetic details when exploring the checkout and contact forms.

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

## Implementation

| Area | Implementation |
| --- | --- |
| Catalog | Static sample records in `src/lib/products.ts` |
| Routing | Pages and payment route handlers under `src/app` |
| Cart | React context and in-memory state in `src/context/CartContext.tsx` |
| Accounts | Sample credentials and a localStorage session in `src/context/AuthContext.tsx` |
| Admin | Client-side demonstration with sample products, users, and orders |
| Checkout | Local shipping and order review. Payment creation and callbacks are disabled |

The Paymob adapter in `src/lib/Paymob.js` is disconnected. [The configuration template](.env.example) lists its server-side settings for reference. No live payments or persisted orders are supported. A real deployment would require server-side authentication and authorization, server-side prices, persisted orders, verified payment callbacks, and a review of dependencies and storefront assets.

![Checkout review with synthetic order details](docs/screenshots/checkout-review.png)

Original work and collaboration are recorded in the Git history. No license grant is made here.
