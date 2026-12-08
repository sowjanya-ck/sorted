# Modules

## 1. Khata (building first) — shop credit tracker

**Problem:** small shop owners forget who owes them money, feel awkward chasing it.

**MVP:**
- Add a customer (name, optional phone)
- Record an entry: gave ₹X to / received ₹X from a customer
- View one customer's balance, and total outstanding across all customers
- Manually trigger a reminder message to a specific customer
- Daily evening summary: total given/received today, top pending customers
- Module switcher menu (even with only this module live)

**Deferred (not in MVP):** multiple shops per account, item-level invoices, auto-reminders
sent directly to the debtor without the shop owner triggering them, WhatsApp channel.

## 2. Tuition / coaching fees + attendance

Reuses the Khata ledger engine (fees owed = same shape as money owed), adds:
- Attendance marking per student per day
- Parent update broadcast ("Rahul was absent today")

## 3. Home services booking

- Simple booking slots calendar
- Missed-call follow-up reminder ("3 missed calls today — reply to follow up")

## 4. Tiffin / home chef subscriptions

- Daily menu broadcast
- Subscription tracking (who's paid for the month, who's due)
- Daily order count summary

## 5. Freelancer/agency client + payment tracker

Reuses the Khata engine again (client owes money = same shape), adds a free-text
"project scope" note per client so scope creep is visible.

## 6. Apartment association (Society) — later

Needs multi-user-per-account (admin + many residents, different roles) — a core change,
not just a new module. Covers maintenance collection, complaints, visitor log.

## 7. Elder care (medicines/doctor visits/reports)

Retention/goodwill feature, not a primary revenue driver. Reminder-heavy, low data
complexity. Good candidate to offer free to existing paying users.

## 8. Student/job seeker tracker

Lowest willingness-to-pay (B2C, personal use). Build last, or use as a free lead-magnet.
