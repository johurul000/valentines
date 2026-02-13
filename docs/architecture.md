# Valentine Invitation App Architecture

## 1) System overview
- **Frontend**: Next.js App Router on Vercel free tier.
- **Data/Auth**: Supabase (OTP auth + Postgres + RLS).
- **Sharing**: WhatsApp deep-link (`wa.me`) to avoid paid APIs.
- **Goal**: mobile-first, low friction, viral loop.

## 2) Request flow
1. User logs in via mobile OTP.
2. User creates invite from dashboard (`invites` row with unique slug).
3. User taps share, opening WhatsApp deep link.
4. Recipient opens `/invite/[slug]` public page.
5. "Yes" updates invite row (`accepted=true`, timestamp).
6. Inviter sees accepted status in dashboard refresh.

## 3) Why this is low-cost
- Vercel + Supabase free tiers handle early traction.
- No WhatsApp Business API cost.
- Minimal backend functions (direct RLS-secured DB access).
- Static-ish invite pages with short revalidation reduce server load.

## 4) Abuse/spam controls
- Add per-user invite quota (e.g., 20/day) via SQL trigger later.
- Add hCaptcha/Turnstile only for suspicious traffic.
- Store `created_at` and monitor unusual burst behavior.
- Soft-ban repeat abusers with Supabase edge function if needed.

## 5) Performance decisions
- Use server-rendered invite page with tiny client interaction island.
- Avoid heavy animation libraries; emoji + CSS transitions by default.
- Keep component tree small and mobile-first.
- Use Next Image only when optional custom images are added.

## 6) Scale-up path
- Move invite creation/update into server actions + service-role checks.
- Add CDN caching for invite pages.
- Add queue-based notifications (push/webhook) when accepted.
- Add analytics table partitioning if data volume grows.
