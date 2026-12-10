# Assessment coverage matrix — Project 11 TripSphere

The source handbook requires all 15 assessments, tests, documentation, demonstrable evidence, and explicit disclosure of mocks/stubs. This matrix distinguishes implementation in this repository from evidence that must be produced in the learner's own GitHub/cloud account.

| # | Assessment | Included implementation / evidence | Remaining learner evidence |
|---|---|---|---|
| 01 | Travel frontend | Responsive discovery, destination search, details, room/rate view, dates, checkout flow, traveler account, manager portal | Browser screenshots and Playwright run |
| 02 | Booking backend APIs | Search, availability records, holds, reservation, sandbox payment, cancellation, refund sandbox, itinerary | Postman execution/export and endpoint tests |
| 03 | Reservation database | PostgreSQL entities, foreign keys, checks, uniqueness, indexes, hold/payment/refund/audit records | ERD review and backup/restore run |
| 04 | Booking security | JWT auth, server-side roles, owner checks, traveler-owned reservations, traveler-only public registration | Security test report and review of token lifecycle/secret rotation |
| 05 | Python pricing engine | FastAPI Decimal quote, seasonal multiplier, discount, tax, cancellation fee, validation and tests | Benchmark execution report |
| 06 | FastAPI search/recommendation | Candidate availability filtering, destination match, rating/rate ranking, destination analytics endpoint | Ranking rationale and performance benchmark evidence |
| 07 | Reservation consistency engine | Transactional row locks, inventory counters, time-limited holds, expiry worker, booking and cancellation state transitions | Concurrent two-user test run under PostgreSQL |
| 08 | Travel integrations | Sandbox payment path and provider-safe integration boundaries | Configure and verify real maps/geocoding, email and supplier adapters; disclose sandbox/mock scope |
| 09 | Docker travel stack | Dockerfiles, Compose, Postgres/Redis persistent volumes, health checks, API hold-expiry worker | Capture successful build, health and restart/persistence evidence |
| 10 | Git collaboration | GitHub workflow templates and documented branch/PR/release process | Actually create feature branches, reviewed PRs, branch protections and release tag in learner repo |
| 11 | Travel CI/CD | GitHub Actions workflow for lint/tests/build/security checks | Add repository secrets/environments and capture successful Actions run and approval evidence |
| 12 | Reservation testing | Node API/domain tests and FastAPI pytest suite | Expand and run Playwright, Supertest/HTTPX, timezone, concurrency, duplicate callback and failure-path suite; attach reports |
| 13 | Travel API documentation | Swagger endpoint and Postman collection | Validate collection against running API and export final OpenAPI contract |
| 14 | Travel production deployment | Environment template, Docker deployment configuration and deployment runbook | Deploy public UI/API with HTTPS, private DB, DNS, monitoring, backup/restore evidence |
| 15 | Travel incident simulation | Incident playbook, hold expiry recovery, transaction constraints and regression test structure | Run controlled double-booking, stale inventory, payment mismatch, cancellation and provider-outage drills; attach RCA and regression output |

## Shared acceptance checklist

Every assessment should demonstrate: reproducible setup; server-side business rules; valid/invalid/unauthorized/failure tests; useful safe errors; documentation; meaningful commits; and screenshots/logs/API/CI/live evidence. The handbook scoring dimensions are functional correctness (30), architecture (25), maintainability (15), testing/error handling (15), and documentation/demo (15), totaling 100 per assessment / 1,500 overall.

Do not mark an assessment fully complete merely because a folder, stub, or workflow file exists. In particular, a local sandbox is not a live payment integration and a workflow file is not proof of a production deployment.
