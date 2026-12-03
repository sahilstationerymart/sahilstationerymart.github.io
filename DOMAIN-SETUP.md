# Sahil Stationery Mart — GitHub Pages

## Publish the site
1. Upload/commit the contents of this folder to the root of the `sahilstationerymart.github.io` repository.
2. In GitHub, open **Settings → Pages**.
3. Set the publishing source to **Deploy from a branch**, branch `main`, folder `/ (root)` (or keep your existing working Pages source).
4. Confirm that the custom domain is `sahilstationerymart.com` and enable **Enforce HTTPS** after DNS verification.

## Connect the domain at Spaceship
In Spaceship → Domain Manager → `sahilstationerymart.com` → DNS / Manage DNS, create:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | sahilstationerymart.github.io |

Remove conflicting A, AAAA, or CNAME records for `@` and `www` before adding these. Keep MX/TXT records if you use email on this domain. Do not add a CNAME for the apex `@`.

DNS can take some time to propagate. Then return to GitHub Pages, verify the domain, and enable HTTPS. Both `https://sahilstationerymart.com` and `https://www.sahilstationerymart.com` should be tested; GitHub Pages normally redirects the alternate hostname to the configured custom domain.

## Notes
- `CNAME` is included for GitHub Pages.
- `robots.txt` and `sitemap.xml` are included for search engines.
- Canonical and social preview URLs now use `https://sahilstationerymart.com/`.
- The site remains a static website; GitHub Pages hosting does not require a paid hosting plan.

## Expanded site update
See `CATALOGUE-GUIDE.md` for the new catalogue, inventory editing and hosting-policy warning. Keep the working DNS and SSL configuration unchanged until a deliberate hosting migration is ready.
