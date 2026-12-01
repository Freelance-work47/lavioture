# LAVOITURE

The official LAVOITURE website for premium automotive detailing, window film, paint protection film (PPF), and car wash services in Dar El Beïda, Algiers.

## Tech stack

- React 18
- Vite
- Tailwind CSS
- React Router

## Getting started

Install Node.js 20.19+ or 22.12+, then run:

```bash
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the project TypeScript check |

## Deployment

The site is configured to deploy to GitHub Pages from the `main` branch. The workflow in `.github/workflows/deploy.yml` builds the Vite app and publishes `dist/` whenever changes are pushed to `main`.

In the repository settings, enable GitHub Actions as the Pages build and deployment source. The published site will be available at:

<https://freelance-work47.github.io/lavioture/>

The Pages build uses the repository path for assets and client-side routes; local builds continue to use the root path.

## Project structure

```text
public/                  Images, videos, robots.txt, and sitemap.xml
src/components/          Reusable site and UI components
src/lib/                 Site content, shared helpers, and translations
src/pages/               Page-level components
.github/workflows/       GitHub Actions deployment workflow
```

## Contributing

1. Create a feature branch.
2. Make and test your changes with `npm run lint` and `npm run build`.
3. Open a pull request against `main`.

## License

No license has been specified. All rights remain with their respective owners; contact LAVOITURE for permission to reuse this project or its media.
