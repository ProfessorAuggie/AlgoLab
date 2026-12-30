# Shared accounts for DSAlgo Lab and CodeNerve

The production site at [dsalgolab.vercel.app](https://dsalgolab.vercel.app/) uses CodeNerve’s Mumbai Supabase project `qscgzxvlidgpgojhiqod`. Both apps share independent learner identities, authentication settings, email limits and project quotas. Each app maintains its own session and progress. CodeNerve’s institutional login and administrator grants stay under its existing controls.

## Enable email codes once

The database migration is already installed on CodeNerve. Only the project owner or an authorized maintainer needs to configure email. From the DSAlgo Lab repository root, run the following with Python 3.9 or later.

```sh
python3 supabase/configure_email.py
```

Enter a short-lived [Supabase personal access token](https://supabase.com/dashboard/account/tokens) at the hidden prompt or supply it privately through `SUPABASE_ACCESS_TOKEN`. Revoke the token after setup. Keep credentials out of chat, Git, the static site and build settings.

- The script targets only the project above. It enables email sign-in, requires confirmation and sets both the **Confirm signup** and **Magic Link** email templates to a shared code containing `{{ .Token }}`. These templates affect both applications. New user registration must already be allowed.
- Existing SMTP settings are preserved. With Supabase’s built-in sender, only project team addresses can receive mail and rate limits are low. For public delivery, use a verified sender with [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp). Run `python3 supabase/configure_email.py --smtp` to set or replace the shared sender. The script asks for the sender address, SMTP host, port, username and password.
- Use `python3 supabase/configure_email.py --check` to verify the provider and templates without writing anything. No change to the project’s Site URL or redirect list is needed. DSAlgo Lab checks the provider whenever the sign-in dialog opens. Reopen the dialog after activation. No redeploy is needed.

## Verify both sites

1. Open [DSAlgo Lab progress](https://dsalgolab.vercel.app/#/progress) and choose **Sign in to sync**. Request a code and enter the latest code. A first-time learner gets a shared profile. If email is unavailable, **Continue as guest** keeps study history in this browser.
2. Complete a lesson and quiz. Check **Account → Progress synced**. Open another browser and sign in with a fresh code for that address. Confirm that progress appears. Import guest work only if it belongs to you.
3. At [CodeNerve](https://codenerve.vercel.app/login), choose **Independent** and sign in with the same email. Check that CodeNerve’s progress remains independent. Signing out of DSAlgo Lab only ends that session.
4. Verify that a second learner sees only their own work. Use disposable test progress to check reset. Resetting DSAlgo Lab clears that learner’s DSAlgo Lab progress across devices and leaves CodeNerve records alone.

## Database and access

The [DSAlgo Lab migration](migrations/20261229162030_dsalgolab_learning_progress.sql) creates only `public.dsalgolab_progress`, its access policies, revision function and trigger. Run it once when preparing a separate test project. Avoid replaying either repository’s full migration history against the shared project.

Each learner has one row keyed to `auth.users.id`. Authenticated clients can read and insert their own record and update only its payload. Postgres manages revisions, timestamps and row ownership. The payload includes lesson positions, five recent lessons, completion dates, scores and sync metadata. The existing CodeNerve registration trigger creates a profile for new users. **Deleting the shared Auth user affects both apps** and cascades to their linked records. DSAlgo Lab’s reset does not delete the identity.

The browser caches account history by user ID. Unsynced changes may remain on that device until the learner reconnects. A clean sign-out clears the downloaded account cache. Guest history, theme, language and layout stay local.

## DSAlgo Lab administrators

The [admin migration](migrations/20261230042500_dsalgolab_admin_access.sql) adds a separate DSAlgo Lab role. A database maintainer can reserve access by adding a lowercase email to `dsalgolab_private.admin_grants` privately in Supabase. Keep addresses out of source control. Remove the row to revoke access. CodeNerve uses its own grants.

After email verification, sign in and open **Account → Admin**. The read-only panel shows guest and member chapter access, the number of learners with a saved progress record, and how many updated their record in the last seven days. Guest activity stays on the device and is excluded. The server rechecks the grant, confirmed email and live session for every activity request. Administrators cannot read another learner’s progress or manage grants from the app.

## Chapter access

The public build contains the first two chapters plus catalogue entries for chapters 3–14. The site sends the current Supabase access token to the same-origin `/api/chapters` endpoint. This endpoint checks the user with Supabase Auth and requires a confirmed, non-anonymous learner before returning study material or a translation pack. Responses are private and uncached. Signing out closes restricted content and removes it from the current course. Guest history stays intact.

When email is disabled or Supabase is unavailable, a guest can still study the first 13 lessons. Turning email on enables the remaining 79 lessons after sign-in without another deployment. Access control applies to the deployed app. The public Git repository and previously downloaded files are still readable.

## Deployment and testing

[The build](../account-build.mjs) uses the shared project URL and browser-safe publishable key only on the exact production origin. Previews, forks and local servers default to guest mode. To disable accounts on every origin, set `DSALGOLAB_GUEST_ONLY=1` and rebuild. This preserves database records.

For an isolated test project, copy [the example](../.env.example) to `.env.local` and set both `DSALGOLAB_SUPABASE_URL` and `DSALGOLAB_SUPABASE_PUBLISHABLE_KEY`. These explicit settings override the default origin selection. Use only a project HTTPS URL and its `sb_publishable_` key. Never expose a database password, service-role key, management token or SMTP credential in the client.

Run `npm test` and `npm run test:browser` as described in the [project README](../README.md). Local Postgres tests simulate two learners and a guest. Browser tests exercise the bundled SDK with local Auth and REST responses. Real email delivery requires a live test after setup.
