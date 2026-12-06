# Portfolio

Use Node.js 22.13 or later on the Node 22 release line (or a supported Node 24+ release) and npm.

```sh
npm ci
npm start
npm test
npm run build
npm audit
```

The production output remains in `build/`; `npm run deploy` publishes that folder through `gh-pages` as before. Vite serves the development site on localhost. The repository uses `package-lock.json` as its single dependency lockfile; use npm rather than Yarn.

Copy `.env.example` to `.env` and set the three `VITE_YOUR_*` EmailJS values. Existing `REACT_APP_YOUR_*` names remain supported during migration. These are browser-visible EmailJS identifiers, so never place private credentials in them. Contact email delivery requires a configured EmailJS account.

## Security maintenance

Create React App was replaced with Vite to remove its outdated build/server/test dependency tree, including `http-proxy-middleware` and `node-forge`. JSX source files use `.jsx`. Vitest checks the home, blog, projects and fallback routes. CI installs the lockfile, audits all dependencies, runs tests and builds the site.

Run `npm audit` after dependency updates and commit `package.json` and `package-lock.json` together. The `.npmrc` preserves compatibility with legacy React animation packages whose peer ranges predate React 18.
