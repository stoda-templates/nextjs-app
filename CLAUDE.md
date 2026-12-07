@AGENTS.md

# Stoda platform rules

1. Keep it a server app: never set `output: 'export'` or any other static export.
2. Stoda builds and deploys the app, so add no Dockerfile, Docker Compose, Terraform, CI workflow or hosting configuration (such as `vercel.json`).
3. Add no sign-in code: Stoda signs viewers in before requests reach the app, so read the viewer with `getViewer()` or `withViewer()` from `lib/viewer.ts`.
4. `/` must load and answer 200 with no signed-in viewer, because Stoda's health checks call it with none.
5. `PORT`, `HOST`, `HOSTNAME`, `SERVER_ENTRY`, `X_STODA_VERSION` and every name starting `STODA_` are reserved: never use them for the app's own config or secrets.
6. Do not store data on the app's disk, which a redeploy loses; add a database with the Stoda plugin's database step.
7. Read the viewer only inside a `<Suspense>` boundary, and never turn off `cacheComponents` to make a page build.
8. For a local viewer, set `LOCAL_VIEWER_EMAIL` in a `.env` file, which git ignores; it works only under `next dev`.
