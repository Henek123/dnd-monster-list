# D&D Monster List

## Getting started

Use Node.js 22.22.2 or newer in the 22.x line, 24.15.0 or newer in the
24.x line, or Node.js 26 or newer. Install dependencies with `npm install`.

The Firebase configuration is read from `.env` variables named
`REACT_APP_API_KEY`, `REACT_APP_AUTH_DOMAIN`, `REACT_APP_PROJECT_ID`,
`REACT_APP_STORAGE_BUCKET`, `REACT_APP_MESSAGING_SENDER_ID`,
`REACT_APP_APP_ID`, and `REACT_APP_MEASUREMENT_ID`. These values are included
in the browser bundle and must not contain secrets.

## Commands

- `npm start` starts the Vite development server at http://localhost:3000.
- `npm test` starts Vitest in watch mode; use `npm run test:run` for one run.
- `npm run build` creates the production site in `build/`.
- `npm run deploy` builds locally and publishes `build/` to the `gh-pages` branch.

The production build uses `/dnd-monster-list/` as its base path for GitHub
Pages. Update `base` in `vite.config.mjs` if deploying under a different path.

Monster data is loaded progressively from the D&D 5e REST API and cached in
the browser for 24 hours. If a request fails, cached data remains visible where
available, and the page offers a retry.

Use the filter panel to narrow results by challenge rating, size, or type.
The challenge-rating sliders set the inclusive minimum and maximum.
Select multiple sizes and types; a monster is shown if it matches any selected
size, type, or active challenge-rating range. Search narrows those results,
which can be sorted by name or challenge rating. The header's theme control
switches between light and dark mode and remembers your choice.

## GitHub Pages deployment

1. In GitHub, open **Settings > Secrets and variables > Actions** and add
   repository secrets using the seven `REACT_APP_` names listed above and
   their corresponding local `.env` values. The API key, auth domain, project
   ID, and app ID are required; the other values depend on your Firebase setup.
2. Under **Settings > Pages**, set the build and deployment source to
   **GitHub Actions**.
3. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab. The
   workflow tests, builds with the repository secrets, and deploys the site.

Keep `.env` locally for development; it is ignored by Git. GitHub secrets
protect values stored in Actions, not values shipped to a browser. Firebase
client configuration, including its API key, is visible in the built site;
restrict the key where appropriate and enforce Firebase security rules.
The local `npm run deploy` command publishes a branch and does not deploy when
Pages is configured to use GitHub Actions.

The dependency override for `@grpc/grpc-js` replaces the vulnerable version
required by Firebase's unused Firestore package. Revisit it when Firebase updates
that dependency. npm 12 also pins SQLite's native install-script approval to
the current version; review and renew the approval when upgrading SQLite.
