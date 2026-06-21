# sentriX website

Angular-based product website for the sentriX air-gapped monitoring platform.

## Features

- Angular standalone component build.
- Uzbek, Russian, and English language switcher with persisted browser preference.
- Product metadata updates when the active language changes.
- No dynamic HTML injection in the translation layer.

## Requirements

Angular v22 requires one of these Node.js lines:

- `22.22.3+`
- `24.15.0+`
- `26.0.0+`

This repository includes `.nvmrc` with `24.15.0`. Node `25.x` can install and build with warnings, but it is not a production-supported runtime for Angular v22.

## Commands

```bash
npm install
npm run build
npm start
npm run audit
```

Run on another local port:

```bash
npx ng serve --host localhost --port 4500
```

Production build output:

```text
dist/sentrix-site/browser
```

## Migration notes

- The original standalone `index.html` was fully migrated into the Angular app and removed.
- Angular entry point: `src/index.html`
- Main template: `src/app/app.component.html`
- Global styles: `src/styles.css`
- Browser behavior moved from inline scripts to `src/app/app.component.ts`

## Security checks

```bash
npm audit --omit=dev --audit-level=moderate
npm audit --audit-level=moderate
```

Current status after migration:

- Production dependency audit: clean.
- Full audit: dev/build-chain advisories in Angular transitive packages currently report no available npm fix. Keep Angular CLI/build packages updated and re-run audit before release.
