# Activate DSAlgo Lab accounts

DSAlgo Lab runs in guest mode when both settings below are absent. The sign-in controls and Supabase connection activate together when both public values are supplied at build time. Leaving both blank requires no hosted database and sends no learner records to Supabase.

## One-time setup

1. Create an independent **DSAlgo Lab** project when a Supabase project slot is available. Wait until it is healthy. Use only this project's own API settings and Auth users.
2. In that project's SQL Editor, run [the progress migration](migrations/20261229105031_learning_progress.sql) once. Alternatively, apply the migration through the Supabase CLI linked to that same project. Confirm that `public.dsalgolab_progress` has row-level security enabled and three owner-only policies.
3. In **Authentication → Providers**, enable email and password with email confirmation. In **URL Configuration**, set the Site URL to `https://dsalgolab.vercel.app/` and add that exact URL to the authorized redirects. For local development, also allow `http://127.0.0.1:5173/` or the actual local root URL. Leave the confirmation and recovery templates using Supabase's confirmation URL. Links exchange a one-time code using PKCE, so open them in the same browser profile that requested them.
4. Configure [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp) in Supabase before public registration. The built-in mail service is restricted to project team addresses and has low limits. Keep SMTP credentials only in Supabase.
5. In the **DSAlgo Lab** Vercel project's production environment variables, enter the two values below. Redeploy after saving. For local development, copy [the example](../.env.example) to `.env.local`, enter the values there and restart the server. A partial configuration fails the build.

| Variable | Value from the dedicated project |
| --- | --- |
| `DSALGOLAB_SUPABASE_URL` | The HTTPS project URL ending in `.supabase.co` |
| `DSALGOLAB_SUPABASE_PUBLISHABLE_KEY` | A browser-safe key beginning with `sb_publishable_` |

Both values are visible in the browser. Never supply a database password, connection string, secret API key, service role key or SMTP credentials to this build.

## Before opening sign-ups

- Create a test account, confirm the email and sign in. Complete a lesson and a quiz, then check that **Account** shows **Progress synced**. Sign in from a second browser and verify the same completions, resume position and quiz results.
- Verify another account sees only its own progress. Use **Import guest progress** on a device with guest history only when that history belongs to the current learner. Sign out and check that the guest copy is still available.
- Test the password reset email and account reset. Account reset affects the signed-in learner on all devices. Guest reset affects only this browser.
- Removing both variables and redeploying returns the site to guest mode. Existing Supabase records remain in the project.

## What gets stored

Supabase Auth manages credentials and sessions. The progress table contains one row per Auth user, with lesson positions, up to five recent lessons, completion dates, scores, and synchronization metadata. The browser caches account data by user ID. Unsynced changes can remain on that device until the same learner reconnects. Signing out after synchronization clears the downloaded account cache. Guest data stays separate. Language, theme and layout stay local.

Postgres permits authenticated users to read, insert and update only their own records. It assigns revisions on write. The client retries concurrent edits against the newest revision, tracks recent write IDs and rejects stale edits from before a reset. Deleting an Auth identity cascades to that learner's database row.

## Local verification

Run `npm ci`, `npm test` and `npm run test:browser` as described in the [project README](../README.md). The migration tests run inside PGlite with simulated Auth roles. Browser tests exercise the bundled Supabase SDK with local Auth and REST responses. These checks do not send email or require a hosted project. Live delivery and production configuration still need verification on activation.
