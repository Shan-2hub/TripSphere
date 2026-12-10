# Deployment and operations runbook

## Environment separation
Maintain independent local, staging and production environment variables and databases. Never copy local demo secrets into production. Use a managed secret store or protected CI variables.

## Production topology
- Public: Next.js web and HTTPS reverse proxy.
- Private network: Express API, FastAPI, worker, PostgreSQL and Redis.
- PostgreSQL must not be publicly exposed. Restrict inbound traffic to the application network and enforce encrypted connections where supported.
- Configure DNS and TLS certificates, HSTS, secure cookies, CORS allowlist and rate limits.

## Release checklist
1. Run unit, API, integration, concurrency and browser tests.
2. Build and scan container images.
3. Deploy to staging and run smoke tests.
4. Obtain release approval and deploy immutable image tags.
5. Verify health/readiness, request IDs, metrics and error alerts.
6. Take a database backup and run a restore drill on a separate target.
7. Record deployment ID, commit SHA, URLs, TLS evidence, backup/restore logs and known limitations.

## Recovery
Roll back application images independently of schema changes. Use forward-only migrations or documented compatible rollback steps. Restore database backups to a separate instance first; validate row counts and critical booking/inventory invariants before cutover.
