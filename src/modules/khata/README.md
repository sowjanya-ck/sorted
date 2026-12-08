# Khata module (not yet implemented)

MVP scope: see `docs/modules.md`.

Planned files:

- `handlers.ts` — bot command/button handlers: add customer, add entry, view balance,
  view total outstanding, trigger a reminder
- `summary.ts` — `getDailySummary(userId)` for the core reminder engine to call
- `webapp/` — the mobile web page for viewing a full customer list / ledger
  (a plain link WhatsApp sends in chat, opening in the phone's browser), since that's
  too much to show as chat buttons alone
