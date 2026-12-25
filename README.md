# RePlayDevs website

Official website for RePlayDevs (Phase 1).

- Site: https://replaydevs.github.io/
- Stack: Astro (static), GitHub Pages
- Languages: English (`/`) and Japanese (`/ja/`)

## Requirements

- Node.js >= 22.23.4
- npm

## Development

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Checks

```bash
npm run check          # astro check
npm run validate:projects
npm run validate:i18n
npm run validate:privacy
npm run validate:links  # requires dist/
npm run validate:a11y   # requires dist/
npm run test            # check + validate
```

## Project data

Project listings are sourced from `src/data/projects.ts`. Download and compatibility pages derive from the same data/facts.

## License

The source code for this website is licensed under the MIT License. See [LICENSE](./LICENSE).

Site text content and the provisional RePlayDevs logo mark are original materials unless otherwise noted. Project licenses listed on the site may differ per project.
