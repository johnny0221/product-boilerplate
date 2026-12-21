# Product starter

Next.js App Router, TypeScript, Tailwind CSS, Axios, TanStack Query and Supabase. The home page reads a sample launch checklist through a real API route. No account or `.env` file is needed for demo mode.

## Run locally

Use Node.js 24 (`.nvmrc`) and pnpm 11.13.1 (pinned in `package.json`).

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000 or `curl http://localhost:3000/api/checklist`. Run `pnpm format` to apply Oxfmt and `pnpm check` for Oxlint, formatting checks, tests and a production build with type checking. `pnpm start` serves the built app.

## Add a feature

Follow the checklist example. Keep dependencies pointing in one direction:

1. `src/app/page.tsx`: render the result of `useChecklistQuery()`. Keep queries in `src/domains/<domain>/use<Resource>Query.ts`, not in pages or components. For example, `src/domains/checklist/useChecklistQuery.ts` owns the query key, Axios request, cancellation signal and retry policy. `src/app/providers.tsx` owns the query client.
2. `src/app/api/checklist/route.ts`: controllers handle HTTP, validate inputs and call services. Don't call repositories from routes.
3. `src/services/checklist.ts`: business rules and response shape. Client components may import **types only** from this layer.
4. `src/repositories/checklist.ts`: database queries and data-source selection. Keep database credentials and SDK imports here.
5. `tests/checklist.test.ts`: exercise the route through both layers with demo data and mocked Supabase HTTP responses.

## Database

Local development uses `DATA_SOURCE=demo` by default and needs no database credentials. Production uses Supabase. The sample table is **publicly readable** with row-level security and no anonymous writes. Don't put private data in it.

## Deploy with GitHub Actions

`.github/workflows/deploy.yml` runs lint, formatting checks, tests and a build for pull requests and pushes to `main`. Only a passing push to `main` can apply pending Supabase migrations and then deploy to Vercel. A migration failure blocks deployment.

1. Create one Supabase project and one Vercel project. In Vercel's **Production** settings, set `DATA_SOURCE=supabase`, `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` from the Supabase project. Use Node.js 24 and leave Vercel Git auto-deploys disconnected so they can't bypass migrations. `vercel.json` selects the Next.js preset. Keep the Root Directory at the repository root and disable any Output Directory override (`public` is not the Next.js build output).
2. Create a GitHub environment named `production`, restrict deployments to `main`, and configure these settings:

   | Name                | Type     | Value                                                                                                                                                                                                                                                    |
   | ------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `SUPABASE_DB_URL`   | Secret   | **Connect → Session pooler** URI for the matching Supabase project, with the database password URL-encoded and `?sslmode=require` appended (or `&sslmode=require` if the URI already has query parameters). Use port `5432`, not the transaction pooler. |
   | `VERCEL_TOKEN`      | Secret   | Token with access to the matching Vercel project.                                                                                                                                                                                                        |
   | `VERCEL_ORG_ID`     | Variable | Vercel team ID.                                                                                                                                                                                                                                          |
   | `VERCEL_PROJECT_ID` | Variable | ID of the matching Vercel project.                                                                                                                                                                                                                       |

   Keep `SUPABASE_DB_URL` in GitHub only. The app uses the publishable key, not the migration credential.

3. Before the first deploy, check whether you already ran the initial SQL manually (see below). Then push or merge to `main`. After deployment, verify `/api/checklist` returns six sample tasks, three completed, on an unchanged database. Supabase skips migrations already recorded in the database.

### Already ran the initial SQL manually?

Verify that `public.launch_tasks`, its grants and RLS policy, and the seed rows match `supabase/migrations/0001_launch_tasks.sql`. With `SUPABASE_DB_URL` set securely in your local shell to the production database, run this once using the same Supabase CLI version pinned in the workflow:

```sh
supabase migration list --db-url "$SUPABASE_DB_URL"
# Only if version 0001 is not recorded remotely and its SQL was fully applied:
supabase migration repair 0001 --status applied --db-url "$SUPABASE_DB_URL"
```

This records history without rerunning SQL. Skip it for fresh databases; CI applies the migration there. Don't automatically repair history or edit applied migrations. Add new SQL with `supabase migration new <name>` and keep migrations compatible with the running app: if the Vercel deploy fails after a migration succeeds, the previous app may still be live.
