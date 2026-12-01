# Fragrant Vagrants — GitHub Pages Storefront

Static front-end website for the **Fragrant Vagrants** IT310 project, hosted on GitHub Pages.

**Open " HImt27.github.io " on your browser to view our website!**





## Architecture & Included Files
- `index.html` — Storefront layout (Hero, Database-Backed Search & Catalog, Subscription Builder, Scent Match, Customer Account, Payment Checkout, DB Inspector, About Us, Legal)
- `db.js` — Browser **IndexedDB** relational database (`FragrantVagrantsDB`) storing `products`, `customers`, and `orders`
- `db/schema.sql` — Reference SQL schema if you later connect a cloud database such as Supabase/PostgreSQL
- `styles.css` — Custom typography and card/drawer transitions
- `app.js` — Database-backed product search/filtering, customer profile persistence, shopping bag, and payment checkout flow
- `assets/` — Product and discovery-set imagery

## Note on GitHub Pages Hosting
GitHub Pages serves static files only (no server-side SQL or PHP runtime). `db.js` uses **IndexedDB** so product search, customer accounts, and completed orders work persistently in any visitor's browser. To share one central database across all users and process live payments, connect `db.js` to **Supabase** (using `db/schema.sql`).
