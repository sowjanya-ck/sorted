# Roadmap

## Phase 0 — setup (this week)
- [ ] Create a Meta developer account at developers.facebook.com
- [ ] Create a Meta app, add the "WhatsApp" product to it
- [ ] Grab the free test number Meta gives you, and add up to 5 test recipient numbers
      (your own number, a couple of beta testers) — no business verification needed yet
- [ ] Note down the temporary access token + phone number ID from the API Setup page
- [ ] Create a Railway/Render project + managed Postgres
- [ ] Deploy this scaffold's "hello world" webhook (echoes messages back)
- [ ] In the Meta dashboard, point the webhook at your deployed `/webhook` URL + your
      `WHATSAPP_VERIFY_TOKEN`, subscribe to the `messages` field
- [ ] Confirm `.env` + Prisma migration run cleanly on the hosted DB
- [ ] Submit your first message templates (daily summary, payment reminder) for Meta
      approval now — this takes 1–2 days and gates the reminder engine in Phase 1

## Phase 1 — core engine + Module 1 (weeks 1–3)
- [ ] User onboarding (first message auto-creates a User row, keyed by WhatsApp number)
- [ ] Module switcher menu (even with one module)
- [ ] Conversation state machine (multi-step "add customer" / "add entry" flows)
- [ ] Khata: add customer, add entry, view balance, view total outstanding
- [ ] Manual reminder trigger
- [ ] Daily summary cron job (using the approved template)
- [ ] Put in front of 5–10 real shopkeepers before building anything else

## Phase 2 — billing + polish (weeks 4–5)
- [ ] Razorpay UPI subscription link generation
- [ ] Free tier entry cap (~15/month) + upgrade prompt
- [ ] Iterate Khata based on real shopkeeper feedback
- [ ] Start Meta business verification (needed to message beyond the 5 test numbers)
      if not already done — this can run in the background through Phase 2–3

## Phase 3 — modules 2–4 (weeks 6–8)
- [ ] Module 2: Tuition fees + attendance
- [ ] Module 3: Home services booking
- [ ] Module 4: Tiffin subscriptions

## Later — modules 5–8, based on demand signal from real users, not guesses
