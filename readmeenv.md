DROP TABLE IF EXISTS public.delivery_customers;

CREATE TABLE public.delivery_customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  email text,
  street_address text,
  city text,
  state text,
  zipcode text,
  created_at timestamptz DEFAULT now()
);

NEXT_PUBLIC_SUPABASE_URL=https://spdalpgitnyhgksnurkc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwZGFscGdpdG55aGdrc251cmtjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxOTI5ODUsImV4cCI6MjA4MDc2ODk4NX0.Nq1vG2cjc3HGU6YPKJ_lcC8xKQRvdKMC2f2kRW9DXjw


CREATE TABLE IF NOT EXISTS public.gifts_for_santa (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid,
  gift_name text,
  quantity int,
  created_at timestamptz DEFAULT now()
);