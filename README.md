# Sorted

One WhatsApp chat assistant that helps everyday people and small businesses in India
manage daily problems — one module at a time, in one account.

Mobile-first, chat-first. No app to install, no desktop dashboard. Any screen that a
chat message can't handle well opens as a small mobile web page from inside WhatsApp
(a plain mobile-responsive link — no separate app needed).

## Module build order

1. **Khata** — shop credit / "who owes me money" tracker (building first)
2. Tuition/coaching fees + attendance
3. Home services booking (plumber/electrician/cleaner)
4. Tiffin/home chef subscriptions
5. Freelancer/agency client + payment tracker
6. Apartment association (Society) — needs multi-user roles, later
7. Elder care (medicines/reports) — retention feature, not a revenue driver
8. Student/job seeker tracker — lowest monetization, build last

See `docs/architecture.md`, `docs/modules.md`, and `docs/roadmap.md` for the full plan.

## Stack

- Node.js + TypeScript
- Meta WhatsApp Cloud API (official, direct REST calls — no SDK needed)
- Express (webhook + mini web pages)
- PostgreSQL + Prisma (ledger/fee data needs real transactions)
- node-cron (daily summaries & reminders)
- Razorpay (UPI subscription billing)
- Hosted on Railway/Render

## Getting started

1. Create a Meta developer account + app, add the WhatsApp product, and get the free
   test number (see `docs/roadmap.md` Phase 0 for the exact steps).
2. Copy `.env.example` to `.env` and fill in `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`,
   `WHATSAPP_VERIFY_TOKEN`, and `DATABASE_URL`.
3. `npm install`
4. `npx prisma migrate dev --name init`
5. `npm run dev`
6. Expose your local server with a tunnel (e.g. `ngrok http 3000`) and paste that HTTPS
   URL + your verify token into the Meta dashboard's webhook settings.

## Status

Scaffold only — core engine and Module 1 (Khata) logic not yet implemented.
