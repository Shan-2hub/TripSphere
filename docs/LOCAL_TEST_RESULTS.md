# Local package validation (build authoring environment)

Executed against the source package before delivery:

- `node --check api/src/server.js` — passed.
- `node --check api/scripts/seed.js` — passed.
- `cd api && npm test` — 2 tests passed.
- `cd pricing && python -m pytest -q` — 3 tests passed.
- Postman collection and package JSON parsed with Python `json.tool` — passed.
- Python sources compiled with `compileall` — passed.

Not executed here: Docker image builds, Next.js production build, browser E2E, database-backed API integration/concurrency tests, cloud deployment, HTTPS, backup/restore, and GitHub Actions. Run these in the learner's Windows/Docker/GitHub environment and attach evidence.
