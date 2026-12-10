# Git collaboration evidence workflow

1. Protect `main`; require pull requests, CI checks and at least one review where collaborators are available.
2. Create short-lived branches: `feature/property-manager-portal`, `fix/hold-expiry`, `test/booking-concurrency`.
3. Use semantic commits such as `feat(manager): add property creation form`, `fix(inventory): release expired holds`, `test(api): cover duplicate payment callback`.
4. Link issues to PRs; include scope, screenshots, tests and migration notes.
5. Merge only after required checks pass; tag a release such as `v1.0.0`.
6. Save screenshots/exported PR, branch-protection, Actions and release evidence in the submission folder.

A local ZIP cannot manufacture real GitHub review history or branch-protection evidence. Perform these steps in the designated repository.
