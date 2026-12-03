# Sahil Stationery Mart — website update

## What's included
- 14 indexable HTML pages (home, catalogue, six catalogue categories, school lists, bulk enquiries, about, visit, FAQ, privacy) plus a custom 404 page.
- 50 **suggested item types** for enquiries, not confirmed stock. No fake brands, prices, product photos, reviews or delivery promises.
- A searchable catalogue and quantity-based enquiry list. WhatsApp opens a prefilled message which the customer must send; the shop confirms any order.
- All original shop photos, shared styling, mobile navigation, metadata, sitemap, robots.txt, business schema, machine-readable enquiry list, and an optional llms.txt summary (not a guarantee of AI visibility).

## Publishing
This package is static and can run on a host that supports directory index.html files and your custom domain. Keep all folders in the ZIP together. If using GitHub as your source repository, commit the contents (not the enclosing folder or ZIP) at the repository root. Your existing CNAME is retained. Do not change the current working DNS or SSL settings simply to update site files.

**Important hosting policy:** GitHub Pages restricts use as free hosting for online businesses/e-commerce or sites primarily facilitating commercial transactions. This site has no checkout or payment, but its commercial enquiry purpose may still fall within that restriction. For the expanded business site, use a hosting provider whose terms explicitly permit commercial websites. GitHub can remain the source repository. See https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits . Changing hosts would require the new host's DNS setup and HTTPS verification; do not change DNS until the new site is ready.

## Add your actual top 50 products
1. Fill in `catalogue/top-50-products-template.csv` with actual names, brands, variants, verified current prices, and real photos. Suggested item types are prompts only. Use actual SKUs and do not list unconfirmed inventory as in stock.
2. Add your real product photos under `images/` (for example `images/products/pen-01.webp`).
3. Edit `catalogue/products.json` to contain verified entries. Example **format only** (do not copy these placeholder values into a public listing):

```json
{
  "currency": "INR",
  "products": [
    {
      "sku": "SSM-001",
      "name": "REPLACE WITH ACTUAL PRODUCT NAME",
      "category": "Writing instruments",
      "brand": "",
      "variant": "",
      "description": "",
      "priceInr": null,
      "image": "",
      "verified": false
    }
  ]
}
```

Set `verified` to `true` only when the product name and description are correct. Set a price only if current and accurate; use null if unknown. `image` must be a real root-relative path beginning `/images/`. Supported categories: Books & textbooks; Notebooks & paper; Writing instruments; School essentials; Art & craft; Office supplies. Shop-confirmed products appear in the main catalogue automatically. The CSV is a planning template, not automatically imported. The public JSON starts empty. Customers are instructed to confirm final price and availability.

For actual product search listings, the next phase is to generate individual HTML product pages with accurate Product markup, image, brand, identifiers and any genuine current offers, then add those URLs to sitemap.xml. Do not submit the starter enquiry list as merchant inventory.

## Search visibility and launch checklist
- Verify phone, email, opening hours and Maps location before publishing. The business information is carried forward from the supplied site; Maps link is the one provided by the owner in chat.
- Confirm the live pages and HTTPS, including the www redirect.
- Verify the domain in Google Search Console; submit `https://sahilstationerymart.com/sitemap.xml`.
- Add the HTTPS URL to the Google Business Profile. Maintain consistent business details.
- Test a real WhatsApp enquiry on desktop and mobile. No backend or online payments are included. A backend or ecommerce platform will be required for automatic inventory, checkout, secure customer accounts, payment processing or order tracking.
- The site includes no analytics or payment script; privacy text describes this version only. Review it if actual shop data handling differs.
