@AGENTS.md

# Stoda platform rules

1. Keep it a server app: never set `output: 'export'` or any other static export.
2. Stoda builds and deploys the app, so add no Dockerfile, Docker Compose, Terraform, CI workflow or hosting configuration (such as `vercel.json`).
3. Add no sign-in code: Stoda signs viewers in before requests reach the app, so read the viewer with `getViewer()` or `withViewer()` from `lib/viewer.ts`.
4. `/` must load and answer 200 with no signed-in viewer, because Stoda's health checks call it with none.
5. `PORT`, `HOST`, `HOSTNAME`, `SERVER_ENTRY`, `X_STODA_VERSION` and every name starting `STODA_` are reserved: never use them for the app's own config or secrets.
6. Do not store data on the app's disk, which a redeploy loses; the app has a Postgres database, so add tables to it with `/stoda:db-model`.
7. Read the viewer only inside a `<Suspense>` boundary, and never turn off `cacheComponents` to make a page build.
8. For a local viewer, set `LOCAL_VIEWER_EMAIL` in a `.env` file, which git ignores; it works only under `next dev`.
9. Work on a clock is a scheduled job, never a timer in the web process (`setInterval`, a timer that re-arms itself, `node-cron`).
10. Never count on one copy: Stoda replaces the app on every deploy and can run two copies at once, so nothing that matters lives only in memory, and any step can be cut off partway.
11. Work a request starts that outlives it answers at once and keeps its status in a database row.
