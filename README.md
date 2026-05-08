# Configurable Consultancy Website

This project recreates the structure and feel of `sarzateconsultancy.com` as a fresh, editable codebase without relying on the original source.

## What is configurable

Update [`assets/site-config.js`](/Users/admin/consultancy/assets/site-config.js) to change:

- brand name, email, phone, and location
- SEO settings such as site URL, default description, default social image, and keywords
- supported languages and translated content packs
- homepage hero content
- services, approach, and testimonial sections
- SSO portal provider cards and links
- vision, mission, and approach cards
- newsletter text
- project list and project detail content

The pages read from one shared config file:

- [`index.html`](/Users/admin/consultancy/index.html)
- [`projects/index.html`](/Users/admin/consultancy/projects/index.html)
- [`project.html`](/Users/admin/consultancy/project.html)

## Run locally

Because the site uses ES modules, serve it with a small local web server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes

- The current copy is based on the public site structure and public text, but the implementation is fully new.
- Asset cache-busting is controlled by [`assets/version.json`](/Users/admin/consultancy/assets/version.json). When you want browsers to fetch fresh CSS and JS, change the `version` value there.
- SEO defaults live in [`assets/site-config.js`](/Users/admin/consultancy/assets/site-config.js). Update `siteUrl` if you deploy to a different domain, and keep [`robots.txt`](/Users/admin/consultancy/robots.txt) and [`sitemap.xml`](/Users/admin/consultancy/sitemap.xml) aligned with that domain.
- Fonts are loaded from Google Fonts. If you want a fully self-hosted version, those can be replaced with local font files.
- The artwork is local SVG, so the site still has rich visuals without depending on third-party image hosts.
- The newsletter form is presentational right now. You can connect it to Mailchimp, ConvertKit, Formspree, or another provider later.
- The SSO page is auth-ready UI. Replace the example `/auth/...` links with your real backend or identity-provider routes to enable actual sign-in.
- The site now supports locale switching with browser-language detection and a persistent language selector. Add or edit languages inside [`assets/site-config.js`](/Users/admin/consultancy/assets/site-config.js).
  The `nl` locale is Dutch language support (`Dutch`), not a Netherlands-only site mode.
