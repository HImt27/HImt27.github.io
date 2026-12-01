# Fragrant Vagrants — GitHub Pages Storefront

Static front-end website for the **Fragrant Vagrants** IT310 project, ready to host on GitHub Pages.

## Architecture & Included Files
- `index.html` — Storefront layout (Hero, Database-Backed Search & Catalog, Subscription Builder, Scent Match, Customer Account, Payment Checkout, DB Inspector, About Us, Legal)
- `db.js` — Browser **IndexedDB** relational database (`FragrantVagrantsDB`) storing `products`, `customers`, and `orders`
- `db/schema.sql` — Reference SQL schema if you later connect a cloud database such as Supabase/PostgreSQL
- `styles.css` — Custom typography and card/drawer transitions
- `app.js` — Database-backed product search/filtering, customer profile persistence, shopping bag, and payment checkout flow
- `assets/` — Product and discovery-set imagery

## Deploying to GitHub Pages
1. Create a public repository on GitHub (e.g., `fragrant-vagrants`).
2. Upload all files from this folder (`index.html`, `db.js`, `styles.css`, `app.js`, `db/`, and `assets/`) to the root of the `main` branch.
3. Open **Settings → Pages**, set **Source** to **Deploy from a branch** (`main` / `/ (root)`), and save.

## Note on GitHub Pages Hosting
GitHub Pages serves static files only (no server-side SQL or PHP runtime). `db.js` uses **IndexedDB** so product search, customer accounts, and completed orders work persistently in any visitor's browser. To share one central database across all users and process live payments, connect `db.js` to **Supabase** (using `db/schema.sql`) and **Shopify Buy Button / Stripe Payment Links**.
