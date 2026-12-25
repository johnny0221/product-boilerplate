# Product starter

Next.js App Router, TypeScript, Tailwind CSS, Axios, TanStack Query and Supabase. The home page reads a sample launch checklist through a real API route. No account or `.env` file is needed for demo mode.

## Run locally

Use Node.js 24 (`.nvmrc`) and pnpm 11.13.1 (pinned in `package.json`).

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000 or `curl http://localhost:3000/api/checklist`. Run `pnpm format` to apply Oxfmt and `pnpm check` for Oxlint, formatting checks, tests and a production build with type checking. `pnpm start` serves the built app.

## Authentication (optional)

Create a **Traditional Web** application in Logto Cloud. For local development register `http://localhost:3000/callback` as the redirect URI and `http://localhost:3000` as the post-sign-out URI. Do not prefix the callback with a locale.

Copy the five `LOGTO_*` entries from `.env.example` into `.env.local`. Use the tenant endpoint, app ID and app secret from **Endpoints & Credentials**. Replace any one-hour MCP secret with a long-lived development secret. Generate a separate cookie secret with `openssl rand -hex 32`. Never expose secrets through `NEXT_PUBLIC_*`. Restart Next after changes. For deployment, register matching HTTPS URLs and use separate credentials.

- Sign in on the home page, visit **My account** and sign out there. The hosted flow receives the current language. The SDK handles OAuth state, PKCE and the encrypted session cookie.
- In server pages call `requireUser()` from `@/auth/session` (see `/account`). For optional sessions use `getCurrentUser()`. Expired ID tokens require signing in again.
- In API routes use `withAuth` from `@/auth/withAuth` (see `/api/me`). It returns 401 before calling the handler without a session. For dynamic routes use `withAuth<{ id: string }>(async (request, { user, params }) => { ... })` and await `params`. Check permissions and ownership separately.
- Client Components can call `useAuth()` from `@/auth/useAuth` inside `Providers`. It returns `user` (ID and nullable name), `isAuthenticated`, `isLoading`, `isError`, `refetch`, `signIn` and `signOut`. A 401 means signed out; other failures set `isError`. Sign-in uses the active locale; sign-out clears the query cache. Use this hook for UI, never as an authorization check.
- Missing configuration hides sign-in and keeps protected resources locked. The sample checklist remains public. Authentication does not grant database access.

## Languages

`next-intl` loads local JSON from `src/i18n/messages/`. Traditional Chinese (`zh-TW`) uses `/` and `/ui-kit`; English uses `/en` and `/en/ui-kit`. On unprefixed requests a saved language choice takes precedence over the browser language, with Traditional Chinese as the fallback. Use the language menu to switch back. The `NEXT_LOCALE` cookie lasts for the browser session by default.

- Configure locales, names and the default in `src/i18n/routing.ts`. To add a language, copy `en.json` to `<locale>.json`, translate the values and register the locale and its native name. Keep message keys and ICU placeholders consistent. English defines the TypeScript keys.
- Put pages under `src/app/[locale]/`. Use `useTranslations("Home")` from `next-intl` in client components or `await getTranslations("Home")` from `next-intl/server` in async server components. Use `Link` and `useRouter` from `@/i18n/navigation` with unprefixed paths.
- `src/proxy.ts` excludes APIs, Next.js internals and paths containing dots. API data stays unchanged; the checklist translates only known starter titles.

## UI kit

Open `/ui-kit` for interactive examples of all 16 components, including a client-only form (no persistence). See [DESIGN.md](DESIGN.md) for the Pen source and conventions.

### Change the project theme

1. Copy `src/design-system/themes/cozy.css` to `src/design-system/themes/my-brand.css`. Keep the token names. Change the first color in each `light-dark()` pair for light mode and the second for dark mode. Check foreground and background contrast together.
2. Replace the font imports and `--font-sans` / `--font-heading` stacks in that copy. Install the corresponding Fontsource packages with pnpm, or remove the imports for system fonts. Include Traditional Chinese fallbacks when appropriate.
3. In `src/app/globals.css`, replace **only** the last import with `@import "../design-system/themes/my-brand.css";`. Visit `/ui-kit` and check both modes. No component edits required.

For example, change these entries inside the copied preset’s `@theme` block:

```css
--color-primary: light-dark(#2455be, #a8c5ff);
--color-on-primary: light-dark(#ffffff, #101c35);
--font-sans: system-ui, "PingFang TC", sans-serif;
--font-heading: Georgia, "Songti TC", serif;
```

Shared typography sizes, spacing, radii and motion live in `src/design-system/theme.css`. Override any of them in the preset. Mode follows the OS unless you set `data-mode="light"` or `data-mode="dark"` on `<html>` (including portals).

### Use the components

- **Components:** Each component lives in `src/components/<Name>/index.tsx`. Use named imports, e.g. `import { Button } from "@/components/Button"`. Stepper uses a zero-based `current`; Rating uses 0 for unrated. Card and Modal take `children` and `actions` slots. Provide localized labels, including `closeLabel`, `removeLabel` and `starLabel` where needed.
- **Forms:** `useAppForm` from `@/components/Form` adds `field.Input` and `field.Select` for string fields inside `form.AppField`. Use `form.Field` to bind booleans and other values. See [the working example](src/app/%5Blocale%5D/ui-kit/page.tsx) for validation, submission, and TanStack Table column definitions.
- **Browser tests:** Reserve `tests/e2e/` for business workflows, not standalone UI kit or i18n checks. Once you add a workflow, run `pnpm exec playwright install chromium --only-shell` once, then `pnpm test:e2e` separately from `pnpm check`. Playwright starts or reuses a local server at `http://localhost:3000`. Use `localhost` rather than explicitly binding Next to `127.0.0.1` to avoid a locale rewrite loop. Prefer accessible roles and labels. All components accept `data-testid`; fields put it on the control or group, Modal on the dialog, and Table on the table. Supply `getRowId` for stable `data-row-id` selectors.

## Add a feature

Follow the checklist example. Keep dependencies pointing in one direction:

1. `src/components/Checklist/index.tsx`: render the result of `useChecklistQuery()`. Keep queries in `src/domains/<domain>/use<Resource>Query.ts`, not in pages or components. For example, `src/domains/checklist/useChecklistQuery.ts` owns the query key, Axios request, cancellation signal and retry policy. `src/app/providers.tsx` owns the query client.
2. `src/app/api/checklist/route.ts`: controllers handle HTTP, validate inputs and call services. Don't call repositories from routes.
3. `src/services/checklist.ts`: business rules and response shape. Client components may import **types only** from this layer.
4. `src/repositories/checklist.ts`: database queries and data-source selection. Keep database credentials and SDK imports here.
5. `tests/checklist.test.ts`: exercise the route through both layers with demo data and mocked Supabase HTTP responses.

## Database

Local development uses `DATA_SOURCE=demo` by default and needs no database credentials. Production uses Supabase. The sample table is **publicly readable** with row-level security and no anonymous writes. Don't put private data in it.

Use modern keys from **Supabase → Project Settings → API Keys** in `.env.local` or server environment settings. Both clients are server-only and reject legacy JWT keys.

- `createPublicClient()` from `@/lib/supabase/public` uses `SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_...`). The checklist uses this client and remains subject to RLS.
- `createAdminClient()` from `@/lib/supabase/admin` requires `SUPABASE_SECRET_KEY` (`sb_secret_...`) only when called. It **bypasses RLS**. For private requests, verify the Logto session, authorize the operation and scope reads and writes to the verified user, never a caller-supplied owner ID. Keep RLS enabled and restrict direct grants on private tables. Never expose this key through `NEXT_PUBLIC_*` or browser code.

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

   Keep `SUPABASE_DB_URL` in GitHub only. The app uses API keys, not the migration credential.

3. Before the first deploy, check whether you already ran the initial SQL manually (see below). Then push or merge to `main`. After deployment, verify `/api/checklist` returns six sample tasks, three completed, on an unchanged database. Supabase skips migrations already recorded in the database.

### Already ran the initial SQL manually?

Verify that `public.launch_tasks`, its grants and RLS policy, and the seed rows match `supabase/migrations/0001_launch_tasks.sql`. With `SUPABASE_DB_URL` set securely in your local shell to the production database, run this once using the same Supabase CLI version pinned in the workflow:

```sh
supabase migration list --db-url "$SUPABASE_DB_URL"
# Only if version 0001 is not recorded remotely and its SQL was fully applied:
supabase migration repair 0001 --status applied --db-url "$SUPABASE_DB_URL"
```

This records history without rerunning SQL. Skip it for fresh databases; CI applies the migration there. Don't automatically repair history or edit applied migrations. Add new SQL with `supabase migration new <name>` and keep migrations compatible with the running app: if the Vercel deploy fails after a migration succeeds, the previous app may still be live.
