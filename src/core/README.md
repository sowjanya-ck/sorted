# Core (not yet implemented)

Planned pieces, per `docs/architecture.md`:

- `router.ts` — finds/creates the User for an incoming message, loads their active module,
  dispatches to that module's handler
- `conversationState.ts` — read/write the per-user multi-step flow state
- `moduleSwitcher.ts` — the "pick your module" menu and command
- `reminders.ts` — node-cron jobs; calls each active module's `getDailySummary(userId)`
  and `getPendingReminders(userId)` and sends the results

Build this alongside Module 1 (Khata), not before it — the right shape for the core
will be clearer once one real module exists.
