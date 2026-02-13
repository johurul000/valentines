# Valentine Invitation Web App (Next.js + Supabase)

A mobile-first, low-cost Valentine invitation builder focused on WhatsApp sharing and playful interaction.

## Tech stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Supabase Auth (phone OTP) + Postgres
- Vercel deployment

## Folder structure
- `app/` - routes (home, auth, dashboard, public invite, API health)
- `components/` - reusable UI and invite interaction client component
- `lib/` - Supabase clients, environment, utilities, shared types
- `db/schema.sql` - Supabase schema + RLS policies
- `docs/architecture.md` - architecture/cost/performance strategy

## Local setup
1. Install deps:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   cp .env.example .env.local
   ```
3. Fill Supabase keys in `.env.local`.
4. Apply SQL in Supabase SQL Editor using `db/schema.sql`.
5. Run app:
   ```bash
   npm run dev
   ```

## Authentication flow (OTP)
1. Enter phone number in `/auth`.
2. Receive OTP via Supabase.
3. Verify OTP and redirect to `/dashboard`.
4. No password/email/profile required.

## Invite creation & sharing flow
1. In `/dashboard`, enter valentine name + custom message.
2. App generates a unique slug.
3. Invite stored in Supabase:
   - `inviter_id`
   - `slug`
   - `valentine_name`
   - `message`
   - timestamps + accepted fields
4. Share via WhatsApp deep link:
   ```
   https://wa.me/?text=<encoded message + invite URL>
   ```

## Public invite behavior
- Route: `/invite/[slug]`
- Shows romantic message and two buttons.
- **No 💔** button moves around on hover/touch and becomes impractical.
- **Yes ❤️** updates DB (`accepted = true`, `accepted_at = now`) and shows celebration state.

## Supabase schema + RLS
See `db/schema.sql`.

Highlights:
- Users can select/insert/update only their own invites.
- Public users can read invites by slug.
- Public users can mark an invite accepted exactly once.

## Deployment (Vercel + Supabase)
1. Push repo to GitHub.
2. Import project in Vercel.
3. Set env vars:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy.
5. Update `NEXT_PUBLIC_SITE_URL` to production URL.

## Viral mechanics ideas
- Capture/share acceptance card screenshot.
- Show counter: `No attempts before yes`.
- Add lightweight reaction animation pack.
- Add optional tiny background music toggle (off by default).
- Add personalized couple nickname in invite heading.

## Cost optimization summary
- Supabase free tier fits MVP traffic.
- Vercel free tier + static-friendly pages minimize compute.
- WhatsApp link sharing avoids API fees/compliance complexity.
- RLS + limits reduce abuse and unnecessary DB load.
