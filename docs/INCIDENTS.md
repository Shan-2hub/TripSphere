# Incident simulation playbook

Use a disposable local database or a fresh seeded demo environment. Never test destructive recovery against the user's active project database.

## 1. Double booking / oversell
1. Create inventory for one room/date with total=1.
2. Submit two concurrent holds for overlapping dates and units=1.
3. Expected: one hold succeeds, the other receives 409 Insufficient availability.
4. Inspect inventory held/booked counts and confirm they never exceed total.
5. Preserve request IDs and SQL logs; add a concurrency regression test.

## 2. Stale inventory / expired hold
1. Set `HOLD_TTL_SECONDS=15` in a disposable environment.
2. Create a hold and do not create a reservation.
3. Wait for the expiry worker (polls every 15 seconds).
4. Expected: hold status becomes expired and inventory held count returns to its prior value.
5. Confirm a new hold can acquire the released unit.

## 3. Payment mismatch / failure
1. Create a pending reservation from an active hold.
2. Authorize with sandbox `outcome=failure`.
3. Expected: payment is failed, reservation is cancelled, and booked inventory is released.
4. Verify duplicate idempotency key does not create a second payment.

## 4. Cancellation failure
1. Create and confirm a reservation.
2. Attempt cancellation inside the configured cancellation cutoff.
3. Expected: safe 409 response; reservation and inventory remain unchanged.
4. Retry outside the cutoff in a controlled test fixture and verify one release only.

## 5. Provider outage
1. Configure an invalid sandbox/provider URL in a disposable environment.
2. Verify bounded timeout, safe error response, correlation ID and no false confirmed booking.
3. Restore provider and retry only with the same idempotency key when the operation is safe.

## RCA template
- Incident ID / timestamp / severity:
- Customer impact:
- Detection and timeline:
- Root cause (code, data, provider, deployment, process):
- Contributing factors:
- Immediate mitigation:
- Permanent fix:
- Regression test and CI evidence:
- Monitoring / runbook changes:
