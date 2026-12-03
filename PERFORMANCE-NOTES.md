# Performance update

Based on the supplied Dec 3, 2026 mobile PageSpeed report (77 performance, 6.5 s LCP). The report is for the live homepage; the edits are applied to the expanded 15-page ZIP, not the live server.

- Responsive WebP store photos, resized PNG logo and smaller JPEG social previews.
- Hero photo eagerly loaded with high fetch priority; gallery photos lazy-loaded. Explicit intrinsic image dimensions.
- Home stylesheet inlined and shared stylesheet compacted. No external font requests added.
- Darker warm accent and explicit placeholder contrast.
- DNS, HTTPS configuration, catalogue data, and WhatsApp behavior unchanged.

Image asset totals (includes retained JPEG previews and all responsive variants): 1,497,411 bytes before, 617,224 bytes after.

GitHub Pages controls HTTP cache and response headers; these cannot be fixed simply by editing the site HTML. No server header changes included. Re-test the published homepage in PageSpeed Insights; a score improvement is not guaranteed.
