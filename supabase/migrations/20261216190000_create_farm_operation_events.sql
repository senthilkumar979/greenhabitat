-- Batch 22: secure, append-only operations event store.
-- This migration creates a private database boundary only. It does not configure
-- a PIN session, IP allowlist, Edge Function, or application connection.

create schema if not exists private;

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create table private.farm_operation_events (
  event_id uuid primary key default gen_random_uuid(),
  record_id uuid not null,
  event_type text not null check (event_type in ('created', 'voided')),
  occurred_on date,
  operation_type text,
  operation_zone text,
  quantity numeric(20, 6),
  quantity_unit text,
  notes text,
  void_reason text,
  session_id uuid not null,
  recorded_at timestamptz not null default now(),

  constraint farm_operation_event_payload_check check (
    (
      event_type = 'created'
      and occurred_on is not null
      and operation_type is not null
      and operation_type in (
        'feeding', 'milk', 'eggs', 'fish-feed', 'fish-harvest',
        'crop-sowing', 'crop-harvest', 'animal-health', 'mortality',
        'water-test', 'maintenance', 'waste-transfer'
      )
      and operation_zone is not null
      and operation_zone in (
        'livestock', 'poultry', 'pond', 'cultivation',
        'utilities', 'campus', 'site'
      )
      and (quantity is null or quantity >= 0)
      and (quantity is null or length(trim(coalesce(quantity_unit, ''))) between 1 and 24)
      and (quantity is not null or quantity_unit is null)
      and (notes is null or length(notes) <= 500)
      and void_reason is null
    )
    or
    (
      event_type = 'voided'
      and occurred_on is null
      and operation_type is null
      and operation_zone is null
      and quantity is null
      and quantity_unit is null
      and notes is null
      and length(trim(coalesce(void_reason, ''))) between 1 and 500
    )
  )
);

comment on table private.farm_operation_events is
  'Append-only event history for GreenHabitat farm operations. Access only through a trusted server-side function.';

create index farm_operation_events_record_idx
  on private.farm_operation_events (record_id, recorded_at, event_id);

create index farm_operation_events_date_idx
  on private.farm_operation_events (occurred_on desc, recorded_at desc)
  where event_type = 'created';

alter table private.farm_operation_events enable row level security;

-- No policies are intentionally created. Browser roles receive no table
-- privileges; the trusted server function uses the service_role key.
revoke all on table private.farm_operation_events from public, anon, authenticated;
grant select, insert on table private.farm_operation_events to service_role;

create or replace function private.reject_farm_operation_event_mutation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Farm operation events are append-only; insert a void event instead.'
    using errcode = '55000';
end;
$$;

revoke all on function private.reject_farm_operation_event_mutation() from public, anon, authenticated, service_role;

create trigger farm_operation_events_no_mutation
before update or delete on private.farm_operation_events
for each row execute function private.reject_farm_operation_event_mutation();
