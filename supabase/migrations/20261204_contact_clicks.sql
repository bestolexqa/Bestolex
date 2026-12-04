-- WhatsApp and phone clicks stored on the server (contact-click request from the ads project,
-- 4 Dec 2026). Written by server/api/contact-click.post.ts, read by
-- server/api/ads/offline-conversions.csv.get.ts, both with the service-role key.
-- No name, phone number, e-mail or IP address: the click, the page and where the visit came from.
-- RLS on and no policy: the public (anon) key can neither write nor read this table.
create table if not exists public.contact_clicks (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  ref text not null unique,                          -- WA-YYMMDD-XXXXXX or TEL-YYMMDD-XXXXXX, also in the WhatsApp message
  kind text not null check (kind in ('whatsapp', 'phone')),
  page text not null,                                -- path the click came from
  section text,                                      -- docking_systems, gold_mining, sourcing, general…
  placement text,                                    -- data-wa of the button (header, sticky, footer…) or page
  target text,                                       -- the company number the link opens
  gclid text,
  gbraid text,
  wbraid text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  attribution jsonb,                                 -- landing page, referrer, first_seen, returning…
  consent_marketing boolean not null default false,  -- marketing cookies accepted at the time of the click
  country text,                                      -- from Vercel's x-vercel-ip-country
  is_test boolean not null default false             -- gclid starting with TEST
);

create index if not exists contact_clicks_created_at_idx on public.contact_clicks (created_at desc);
create index if not exists contact_clicks_gclid_idx on public.contact_clicks (created_at) where gclid is not null and not is_test;

alter table public.contact_clicks enable row level security;

comment on table public.contact_clicks is 'WhatsApp/phone clicks with ad click ids; clicks with a gclid are uploaded to Google Ads as offline conversions';
