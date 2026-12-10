# Architecture and service boundaries

```mermaid
flowchart LR
  Browser[Next.js traveler and portal UI] -->|REST /api/v1| Express[Express business API]
  Express --> PG[(PostgreSQL system of record)]
  Express --> Redis[(Redis cache / queue infrastructure)]
  Express --> Worker[Hold expiry worker]
  Browser -->|pricing/search| FastAPI[FastAPI pricing and ranking]
  FastAPI --> Browser
  Express --> Sandbox[Sandbox payment adapter]
```

## Ownership
- Express owns user identity, property, room, rate plan, inventory, hold, reservation, guest, payment, refund, notification and audit writes.
- PostgreSQL is authoritative. FastAPI receives bounded calculation/ranking inputs and does not duplicate authoritative booking state.
- Redis is infrastructure for cache/queue use. The included expiry loop is DB-backed to preserve correctness during Redis outages.

## Consistency
- Inventory rows are locked `FOR UPDATE` within a transaction before holds are created.
- Holds are user-scoped and expire. The worker locks batches with `SKIP LOCKED`, decrements held counts and marks the hold expired in one transaction.
- Reservations are created from an active unexpired hold. The sandbox authorization is idempotency-keyed.
- Database constraints enforce unique inventory per room/date, unique reservation references, unique hold use and unique payment idempotency keys.

## API conventions
- Versioned prefix `/api/v1`.
- JSON errors use `{ error: { message }, requestId }`.
- Request IDs are returned as `X-Request-ID` and included in server logs.
- Public search is paginated by offset; authenticated mutation routes validate schemas with Zod.

## Security boundaries
- Passwords are bcrypt-hashed.
- JWT access tokens are short-lived; production refresh/revocation and secure cookie strategy require further hardening before public deployment.
- Public signup can create traveler accounts only. Privileged roles are provisioned out-of-band.
- Property manager write routes verify ownership in the API, not only in the UI.
- Secrets are supplied by environment variables and `.env` is ignored.
