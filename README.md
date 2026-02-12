# Smart Bookmark App

Google-only auth bookmark manager built with:

- Next.js App Router (JavaScript, no TypeScript)
- Supabase Auth + Postgres + Realtime
- Tailwind CSS

## Features

- Sign up / log in with Google only
- Add bookmarks (title + URL)
- Bookmarks are private per user (RLS)
- Realtime list updates across tabs
- Delete your own bookmarks

## Confirmed Versions

- Next.js: `16.1.6` (latest on February 12, 2026)

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env template:

```bash
cp .env.example .env.local
# PowerShell:
Copy-Item .env.example .env.local
```

3. Fill `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

4. In Supabase SQL editor, run `supabase/schema.sql`.

5. In Supabase Dashboard:

- Auth -> Providers -> Google -> Enable provider and set Google OAuth credentials.
- Authentication -> URL Configuration:

  - Add `http://localhost:3000` as Site URL for local development.
  - Add your Vercel domain as production Site URL.

6. Start dev server:

```bash
npm run dev
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import project in Vercel.
3. Add environment variables in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. In Supabase Auth URL config, add your Vercel URL to allowed redirect URLs.
5. Deploy.

## SQL Notes

`supabase/schema.sql` creates:

- `public.bookmarks` table
- RLS policies for select/insert/delete limited to `auth.uid() = user_id`
- Realtime publication for bookmarks table

## Problems I Ran Into And How I Solved Them

1. `create-next-app` was prompting in interactive mode and stopped automation.
Solution: reran it with `--yes`.

2. `npx` failed in PowerShell because scripts are disabled on this machine.
Solution: used `npm exec create-next-app@latest` instead of `npx`.

3. OAuth callback consistency across local + production.
Solution: made redirect return to site origin and documented Supabase URL configuration for both localhost and Vercel URL.
