# Stoda Next.js app template

This is the template every new Stoda app starts from: the stock `create-next-app` 16.5 scaffold (TypeScript, Tailwind,
ESLint, App Router) plus three Stoda files and an empty Postgres database.

- `CLAUDE.md`: the platform rules, read by Claude Code. It imports the scaffold's `AGENTS.md`.
- `lib/viewer.ts`: reads the signed-in viewer that Stoda passes to the app.
- `DECISIONS.md`: what the template holds, what it leaves out, and what would reopen each choice.
- The database, through Prisma, with no tables yet: `prisma/schema.prisma`, `prisma.config.ts`, `lib/db.ts` (the client)
  and `app/api/health/route.ts` (answers 200 when the database does, 503 when it does not). Stoda creates the app's
  database on its first deploy. Add tables with the plugin's `/stoda:db-model`.

## Creating an app

Create apps through Stoda (the Stoda plugin in Claude Code, which uses Aegis's creation tools). Do not use GitHub's
"Use this template" button: an app made that way is not registered with Stoda, which builds, deploys and signs viewers
in for the apps it creates.

## Running it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To see a viewer locally, put `LOCAL_VIEWER_EMAIL=you@example.com`
in a `.env` file (git ignores it). It works only under `next dev`, never in a production build or on Stoda.

`/` needs no database. The plugin's `/stoda:start` runs the app with a local Postgres and sets `DATABASE_URL`.

## Changing the template

`main` is the release: new apps copy its latest commit. It changes only by a reviewed pull request. Read
`DECISIONS.md` before adding anything.
