-- Asante Eatery initial schema (extend with full RLS and tables)
-- Run in Supabase SQL editor

-- profiles, products, orders, order_items, deliveries, driver_profiles, etc.
-- See MASTER DEVELOPMENT PROMPT for full table list.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Example starter
CREATE TABLE IF NOT EXISTS public.business_settings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text DEFAULT 'Asante Eatery',
  tagline text DEFAULT 'Saucy. Cheesy. Irresistible.',
  whatsapp text,
  updated_at timestamptz DEFAULT now()
);
