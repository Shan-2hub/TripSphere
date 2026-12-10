# TripSphere — Project 11

Travel search, hotel inventory and reservation platform. This refreshed package expands the original starter with customer discovery/booking screens, a property-manager workspace, seeded multi-destination demo inventory, safer role registration, property detail/rate retrieval, a hold-expiry worker, and an assessment evidence map.

## 1. Ports (kept isolated)

| Service | URL / host port |
|---|---|
| Next.js web | http://localhost:3311 |
| Express API | http://localhost:4311 |
| FastAPI pricing/search | http://localhost:8311 |
| PostgreSQL | localhost:5641 |
| Redis | localhost:6611 |
| Swagger | http://localhost:4311/api-docs |
| FastAPI docs | http://localhost:8311/docs |

## 2. Start from a clean checkout

1. Install Docker Desktop and Git.
2. Copy `.env.example` to `.env` and replace both JWT secrets with separate random values of at least 32 characters.
3. Run `docker compose up --build -d`.
4. Wait for PostgreSQL to become healthy, then run the idempotent seed: `docker compose exec api npm run seed`.
5. Open http://localhost:3311.

The seed inserts demo users, properties, rooms, rate plans and 180 days of inventory. It uses `ON CONFLICT DO NOTHING` and does not delete existing records. The seed script is safe to re-run.

## 3. Demo accounts

| Role | Email | Password |
|---|---|---|
| Property manager | manager@tripsphere.local | TripSphere@2026Secure |
| Platform admin | admin@tripsphere.local | TripSphereAdmin@2026 |
| Booking support | support@tripsphere.local | TripSphereSupport@2026 |
| Traveler | traveler@tripsphere.local | TripSphereTraveler@2026 |

These are local synthetic demo credentials only. Change/remove them before any shared or deployed environment. Public registration creates traveler accounts only. Manager, support and admin accounts must be provisioned by an administrator/seed process.

## 4. Main user journeys

### Traveler
- Search destinations, use popular destination shortcuts, set dates and guest count.
- Open a property, inspect rooms and active rate plans.
- Reserve a room: the API creates a time-limited inventory hold, creates a pending reservation, and runs the explicitly-labelled sandbox authorization.
- View reservation history in My trips.

### Property manager
- Sign in using the manager demo account.
- Open Manager dashboard → Properties to create a property with destination, address, description and amenities.
- Open Rooms & rates to add a room, then configure its rate plan and date-range inventory. The room ID is returned by the API and is automatically placed into the rate/inventory forms after creation.
- Managers can only manage properties they own; the API enforces this server-side.

### Platform admin / support
- Platform admin has a protected overview API. Support/admin roles can access the sandbox refund endpoint for cancelled bookings.
- Manager reservation listing is scoped to owned properties; support/admin reservation access is broader.

## 5. Useful commands (PowerShell)

```powershell
# Start services
docker compose up --build -d

# Seed demo inventory without resetting the database
docker compose exec api npm run seed

# View logs
docker compose logs --tail=100 web api pricing

# Run tests
docker compose exec api npm test
docker compose exec pricing pytest -q

# Stop containers (preserves named volumes)
docker compose down
```

Do not use `docker compose down -v` unless you intentionally want to delete the TripSphere database and Redis volumes.

## 6. Architecture

- Next.js App Router + TypeScript + Tailwind-compatible CSS: traveler and role-aware portal UI.
- Express: auth, authorization, property/room/rate/inventory management, holds, reservations, payments, cancellation, refunds, itinerary and manager/admin APIs.
- PostgreSQL: authoritative business records and transaction boundaries.
- FastAPI: decimal-safe pricing quotes and deterministic availability/rating search ranking.
- Redis: provisioned for cache/job expansion; the hold expiry worker currently uses a retry-safe database transaction loop so expired inventory is released even if Redis is unavailable.
- Docker Compose: local orchestration with persistent Postgres/Redis volumes.

## 7. Important implementation boundaries

- Payments are a sandbox simulator. No real card details or money are processed.
- Seed listings are synthetic demo inventory, not real hotel partnerships or live supplier inventory.
- Maps/geocoding and email notifications are integration adapters to be configured with real provider credentials; no production provider credentials are bundled.
- HTTPS, cloud hosting, DNS, private networking, production backups/restore, alerting, protected GitHub branches, reviewed PRs and release evidence must be completed in the target cloud/GitHub accounts. A local ZIP cannot truthfully supply live deployment or collaboration evidence.
- The project includes assessment-oriented tests and documentation, but run the full test/build suites in your environment before submission. Do not claim production certification.

See `docs/ASSESSMENTS.md`, `docs/ARCHITECTURE.md`, `docs/INCIDENTS.md`, `docs/DEPLOYMENT.md`, and `docs/GIT_WORKFLOW.md`.

## 8. Known gaps before calling this production-ready

- Full refresh-token rotation, session revocation and account recovery are not yet implemented; current access tokens are short-lived JWTs.
- The admin console is a starter overview, not a complete moderation/user-management UI.
- The support portal is a starter workspace; full case management and operational refund UI remain to be built.
- Real maps, geocoding, email delivery, hotel supplier APIs and payment processing are not connected.
- Browser-level Playwright coverage, high-contention load tests, full integration/security coverage and cloud deployment evidence must still be run and captured.
- Redis is provisioned and persistent; the included hold expiry worker currently uses PostgreSQL transactions rather than a Redis/BullMQ queue.

These boundaries are intentionally disclosed to match the assessment handbook's requirement not to represent mocks or partial integrations as production-complete.
