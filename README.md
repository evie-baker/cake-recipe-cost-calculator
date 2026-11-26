# Bakewise — food business workspace

A fresh React, TypeScript and Vite application for managing recipe costs and a small food business. The current version works without accounts or external services and stores data in the browser.

## Run it on your computer

1. Install **Node.js LTS** from [nodejs.org](https://nodejs.org/) if it is not already installed.
2. Download or clone this repository and open its folder in a terminal.
3. Run `npm install` once to install the project tools.
4. Run `npm run dev` and open the local address printed in the terminal (usually `http://localhost:5173`).
5. To check a production build, run `npm run build`. The finished website files are placed in `dist/`.

No Supabase project, credentials, account, or `.env` file is needed for this version.

## What is included

- Responsive workspace with Dashboard, Ingredients, Recipe Library, Recipe Calculator, Product Costing placeholder, Pricing & Profit, Products & Saved Prices, Customers, Orders, Reports, and Settings navigation.
- Working create/edit/delete flows for ingredients, recipes, products and customers; order creation and status updates; recipe scaling; suggested selling prices; and product price approval.
- GHS as the default display currency; optional common currency choices in Settings.
- JSON data export and validated import in Settings. Import replaces the current browser data after confirmation.
- Netlify single-page-app routing configuration in `netlify.toml`.
- A `DataStore` interface separate from the UI and a local-storage implementation. A future Supabase adapter can implement this boundary.

## Important: where your data lives

For now, records are stored in this browser on this device. They are **not uploaded or backed up online**, and another device or browser will not see them. Browser storage can be cleared, so use **Settings → Export backup** regularly and keep the downloaded JSON file somewhere safe. Import that file on another device to transfer the records. There is no fake sign-in or pretend cloud sync.

## Later Supabase setup

When you are ready for online accounts and shared data, create a Supabase project and configure its project URL and publishable/anon key as frontend environment variables (for example `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`). Only the publishable key belongs in a browser app; never put a service-role key in frontend code. Add the database migrations, authentication and row-level access policies in that later stage, then implement the `DataStore` adapter and a migration flow for existing JSON exports. This project intentionally does not connect to Supabase or require credentials yet.

## Notes on costing

Ingredient unit cost is the entered pack price divided by pack quantity. Recipe cost sums the saved ingredient line costs. Product unit cost currently treats one recipe yield portion as the product base and adds per-unit labour, packaging and other overhead entered on the product. Suggested price uses `cost / (1 - target margin)`. Check units and product yield assumptions carefully before relying on estimates for real pricing. Reports are estimates, not accounting or tax records.
