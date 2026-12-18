# SQL notes (Supabase)

The live database in your Supabase project is the source of truth.

- Webura applies schema changes as migrations, after you approve the SQL in the chat. Each one is saved in `supabase/migrations/` and recorded in the project's migration history. Don't edit those files by hand: changing a file doesn't change the database.
- Keep reusable snippets here (for example `rls_policies.sql`) as documentation for reviewers. Ask Webura to apply one when you want it in the database.
