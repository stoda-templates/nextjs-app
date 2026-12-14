# Decisions

This template is kept small on purpose: every file in it is copied into every new app, and each copy then drifts on its
own. Most of what it decides is what it leaves out. Each entry says what was decided, where the thing comes from instead,
and what would reopen the decision. Read this before you add a file.

Source: RFC-029 and ADR-034 in the Aegis repository (`docs/design/rfcs/029-one-stoda-app-template.md`,
`docs/design/adrs/034-one-stoda-app-template.md`).

## What the template decides

### Next.js is the only guided path

Decided: Next.js is the one framework Stoda guides builders through. Stays open: a second, SvelteKit template
repository; Aegis allows several templates per tenant.
Reopen when: a client asks for guided SvelteKit support.

### The template ships a Postgres database and no tables

Decided by Sid on 2026-12-14; until then the plugin added the database when an app needed one. The template declares
Postgres through Prisma (`prisma/schema.prisma`, `prisma.config.ts`, `lib/db.ts`, `/api/health`) and has no tables. Why:
Stoda creates an app's managed database only on the app's first deploy, so the first commit must already declare it. An
app that adds its first database after that deploy gets none, and fails to start. Stays open: the plugin's
`/stoda:db-model` adds every table; Stoda could later create a database on any deploy.
Reopen when: most apps add no table within their first 10 pushes, or Stoda creates a database on a later deploy.

### No sign-in code in the app; one header helper

Decided: Stoda signs viewers in at the edge and passes the verified email as `X-Stoda-Viewer-Email`. The app reads it
through `lib/viewer.ts` and nothing else. Stays open: a new lane that sets the same header needs no app change.
Reopen when: apps need access rules beyond "signed in".

### Latest `main` is the release; no version numbers, tags or changelog

Decided: new apps copy the latest commit on `main`, and Aegis records the commit each app came from. `main` changes only
by a reviewed pull request: nothing is pushed to it directly. Stays open: Aegis records each app's template commit.
Reopen when: existing apps need upgrading.

### No rules, hooks, CI, Dependabot or linting beyond the stock ESLint

Decided: the template adds no lint rules, git hooks, CI or Dependabot configuration. Stays open: the plugin adds them
with the feature that needs them.
Reopen when: a recurring failure happens that a rule would have caught.

## What the template leaves out

### Dockerfile

Left out: Stoda builds every app with `npm install` and `npm run build` and never runs an app's Dockerfile.
Reopen when: Stoda's build needs something from the app that only a Dockerfile can give.

### Docker Compose file

Left out: the app's only local service is Postgres, and the plugin's own Compose files run it.
Reopen when: apps need a local service that the plugin's Compose files cannot provide.

### Terraform

Left out: Stoda provisions and deploys each app's infrastructure; per-app Terraform is what drifted in the old templates.
Reopen when: an app needs infrastructure that Stoda cannot provision for it.

### Workflows and other CI

Left out: no file under `.github/workflows` and no other CI configuration. A workflow in the template would run in each
new app's repository at creation, possibly with that organisation's secrets, and Stoda builds and deploys without one.
Reopen when: apps need a check that Stoda's build does not run and that the plugin cannot add with the feature that
needs it.

### Hosting configuration

Left out: no `vercel.json` or other host's configuration. Stoda is the host.
Reopen when: Stoda supports deploying the app somewhere that needs its own configuration file.

### Tables, migrations and seed data

Left out: each app's tables are its own, and a sample table would be copied into every app and then removed. An app with
no migrations still builds and starts. `/stoda:db-model` adds the first table and its migration.
Reopen when: most apps start by adding the same table.

### Sign-in code

Left out: Stoda signs viewers in before a request reaches the app; `lib/viewer.ts` only reads the result.
Reopen when: apps need access rules beyond "signed in".

### Job, webhook and long-running-task examples

Left out: these belong in Stoda's platform documentation, not in code copied into every app.
Reopen when: builders repeatedly get jobs or webhooks wrong in a way an example in the app would have prevented.

### Tests

Left out: tests in the template would be copied into every app and drift there. Each template pull request carries its
checks in its body instead.
Reopen when: a template change breaks apps in a way a test copied into apps would have caught.

### A marker file for the plugin

Left out: no file exists only so the plugin can recognise a template app. The plugin recognises one without adding a
file to the template.
Reopen when: the plugin cannot tell a template app from other apps without a file in the repository.
