# Supabase backend foundation

## Batch 22 status

The migration in `migrations/20261216190000_create_farm_operation_events.sql` creates a private, append-only event store for the farm operations ledger.

**This is schema groundwork, not a connected backend.** No GreenHabitat Supabase project is currently selected or configured. Do not point this migration at another application's Supabase project.

## Event model

- `created`: immutable snapshot of an operation record.
- `voided`: immutable correction event referencing the original `record_id`; the original event is retained.
- `session_id`: pseudonymous server-issued session identifier for correlating actions without collecting operator identity.
- `recorded_at`: database timestamp; clients must not supply it.
- Activity date (`occurred_on`) is distinct from server recording time.

The table is in the non-API `private` schema, has RLS enabled and has no browser-role policies or grants. Only the server-side `service_role` is granted schema usage and table SELECT/INSERT. The service-role key must never be shipped to Vite or any browser bundle.

The trigger rejects UPDATE and DELETE, including service-role attempts. Corrections must be represented by a new `voided` event and, where needed, a replacement `created` event.

## Required next integration work

1. Provision a dedicated GreenHabitat Supabase project in an approved organization and region.
2. Apply this migration only after reviewing the target project and migration plan.
3. Implement an Edge Function as the only application gateway:
   - verify the shared six-digit PIN server-side using a password hash stored as an Edge Function secret;
   - rate-limit failed PIN attempts;
   - validate the client IP only when the deployment's trusted proxy contract is established; never trust arbitrary client-supplied forwarding headers;
   - issue short-lived, signed, HttpOnly, Secure, SameSite session cookies and verify them on every operation request;
   - use the service-role key only inside the function;
   - validate every operation field and derive `session_id` from the verified session, never from request JSON;
   - support list, create and void actions; never expose direct table access.
4. Add an export/import migration workflow for existing Batch21 JSON snapshots with duplicate detection and an explicit dry-run summary.
5. Add integration tests for invalid PINs, rate limits, session expiry, malformed payloads, append-only corrections and unauthorised access.

## IP allowlist deployment note

The six-digit PIN and IP allowlist are separate controls. A six-digit PIN alone has low entropy and must be protected by strict server-side rate limiting. IP allowlisting is only reliable when the edge function can identify the client IP from a documented, trusted platform header. Do not parse the first arbitrary `X-Forwarded-For` value as authoritative.

## Migration verification checklist

After a dedicated project is provisioned and the migration is applied, verify:

- `private.farm_operation_events` exists and RLS is enabled.
- `anon` and `authenticated` have no schema/table privileges and cannot query the table.
- `service_role` can select and insert.
- UPDATE and DELETE fail even for service-role requests.
- A void event can be inserted without altering the original created event.

No database migration has been applied by this repository change.
