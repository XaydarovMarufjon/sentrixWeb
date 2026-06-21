# sentriX website security notes

## Current hardening

- The Angular app does not use `innerHTML`, `DomSanitizer.bypassSecurityTrust*`, template-driven dynamic HTML, or user-controlled URLs.
- The old inline JavaScript was moved into `AppComponent` lifecycle methods, and the Angular entry point contains no inline scripts.
- The starfield is generated with DOM APIs and numeric values, not HTML string injection.
- External links that open a new tab use `rel="noopener"`.
- The app is designed for a restrictive production CSP, but the CSP itself should be sent as an HTTP header by Nginx/CDN/static hosting. It is intentionally not kept as an HTML meta tag because it can break Angular/Vite development mode.
- No secrets, API keys, credentials, or deployment tokens are stored in the frontend project.

## Required production headers

Set these at Nginx/CDN/static-host level because several security controls are stronger as HTTP headers than as HTML meta tags:

```nginx
add_header Content-Security-Policy "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; form-action 'self'; upgrade-insecure-requests" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()" always;
```

## Dependency and runtime policy

- Use Node.js `24.15.0` or another version allowed by Angular v22, not Node `25.x`.
- Run `npm audit --audit-level=moderate` after installing dependencies.
- Run `npm audit --omit=dev --audit-level=moderate` for production runtime dependencies.
- Keep Angular packages on the same major/minor line.
- Do not add analytics, chat widgets, remote scripts, or iframe embeds without updating CSP and reviewing data flow.

## Current audit status

- `npm audit --omit=dev --audit-level=moderate`: clean.
- Full `npm audit --audit-level=moderate`: reports Angular build-chain transitive advisories in `@babel/core`, `esbuild`, and `vite`; npm currently reports no available fix. These packages are not shipped as runtime browser dependencies in the production bundle, but they should be updated as soon as Angular publishes patched build packages.

## Deployment note

The root-level `index.html` is the legacy static source used for migration. The Angular production entry point is `src/index.html`, and deployment output should come from `npm run build`.
