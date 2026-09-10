# ONCOMAX

## Hostinger deployment

This project is configured for static export deployment.

### One-command prep

Run:

```bash
npm run hostinger:prepare
```

This command will:

1. Build the site.
2. Verify Hostinger-required output.
3. Create a deploy-ready folder at hostinger-package.

### Manual commands

If needed, you can run each step separately:

```bash
npm run build
npm run hostinger:check
node scripts/make-hostinger-package.mjs
```

### Upload to Hostinger

1. Open Hostinger hPanel -> Files -> File Manager.
2. Open public_html (or your domain document root).
3. Remove previous _next and old site files.
4. Upload the contents of hostinger-package (not the folder itself).
5. Hard refresh your domain in browser.

### Notes

1. Do not deploy .next.
2. Deploy static files from out or hostinger-package only.
3. If deploying to a subfolder path instead of root domain, update basePath in Next config first.