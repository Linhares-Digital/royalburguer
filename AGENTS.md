# Project rules

- Keep `src/main.jsx` importing the tracked `src/styles.css`; this is the existing storefront's stylesheet entry.
- Keep both `build` and `build:dev` Vite scripts available; production and Lovable preview checks use these entry points respectively.