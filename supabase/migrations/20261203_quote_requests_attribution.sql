-- Where each request came from (click ids, UTM, landing page, channel, country, request number).
-- Written by server/api/contact.post.ts. Additive and nullable: older rows stay as they are.
-- Approved by the owner on 3 Dec 2026 (mining-campaign request list, batch 1).
alter table public.quote_requests add column if not exists attribution jsonb;
comment on column public.quote_requests.attribution is 'Lead source: gclid/gbraid/wbraid, utm_*, landing_page, referrer, submit_page, channel, form_name, country, request_id';
