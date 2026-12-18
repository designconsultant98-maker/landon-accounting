# Supabase (generated apps)

When this app is connected to a Supabase project (the **Supabase** button in Webura's title bar), Webura writes two files here:

- **`client.ts`**: a ready `supabase` client (`@supabase/supabase-js`) with the project URL and its publishable key. Both are public values, so they're written into the file and keep working after a GitHub push or a Vercel deploy.
- **`types.ts`**: the generated `Database` type, so `supabase.from("table")` calls are typed. Webura regenerates it after every migration.

Both files are generated; don't edit them by hand.

## Imports

```ts
import { supabase } from "@/integrations/supabase/client";
```

## Changing the database

Ask Webura in the chat. It shows you the exact SQL and runs it only after you approve it; each migration is saved under `supabase/migrations/` and recorded in your project's migration history.

## Server code and secrets

Code that needs a private key lives in edge functions under `supabase/functions/<name>/index.ts`; Webura deploys them when a build turn ends. Private values (API keys) go in the project's secrets, never in this folder or in `VITE_` variables.
