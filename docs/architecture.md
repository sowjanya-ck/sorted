# Architecture

## Flow

```
WhatsApp (webhook) ---> Express app ---> Router ---> Core services ---> Module handler
                                             |                |
                                             |                v
                                      Conversation      Postgres (per-module tables)
                                      state (DB)
                                             |
                                      node-cron -----> daily summaries & reminders
```

## Core (shared by every module)

- **User**: identified by WhatsApp phone number (no passwords). One row per real person.
- **ModuleSubscription**: which module(s) a user has active/paid for, and which one is
  currently selected ("active module") — the bot always acts on behalf of the active module
  unless a command explicitly switches it.
- **ConversationState**: a simple state machine per user (`current_flow`, `current_step`,
  `temp_data` as JSON) so multi-step flows ("add a customer" → name → amount → confirm)
  don't need a separate framework.
- **Reminder/cron engine**: module-agnostic; each module registers what a "daily summary"
  and "reminder" look like for its own data, core just handles the schedule and delivery.
- **Mini web pages**: server-rendered HTML, authenticated via a short-lived signed token
  in the URL (a "magic link") sent from the chat — never a username/password.

## WhatsApp-specific constraint: message templates

WhatsApp only lets you freely reply within 24 hours of the user's last message. Anything
*you* initiate outside that window — like a daily summary or a payment reminder — must
use a pre-approved message template (submitted in the Meta dashboard, usually approved
in 1–2 days). Plan and submit templates early; this directly gates the reminder engine,
which is the product's core value.

## Why Postgres, not a NoSQL store

Money owed, fees paid, bookings — this is relational data with real transactions
(e.g. "record a payment AND update the balance" must happen together, correctly, every
time). See the system design guide's SQL vs NoSQL and CAP theorem topics for the
reasoning — this is a textbook case for a relational database, not a NoSQL one.

## Multi-tenancy

Every table that holds module data has a `userId` (the account owner). Simple per-row
scoping — no need for anything fancier until the Society module (module 6), which needs
multiple real people (residents) under one account with different roles. That's deferred
specifically because the core doesn't support multi-user-per-account yet.
