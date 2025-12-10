-- Delivery Customers table
CREATE TABLE IF NOT EXISTS delivery_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  street_address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Wishlists table
CREATE TABLE IF NOT EXISTS wishlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES delivery_customers(id) ON DELETE CASCADE,
  item_1 TEXT NOT NULL DEFAULT '',
  item_2 TEXT NOT NULL DEFAULT '',
  item_3 TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  UNIQUE(customer_id)
);

-- Gifts for Santa table
CREATE TABLE IF NOT EXISTS gifts_for_santa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES delivery_customers(id) ON DELETE CASCADE,
  gift_type TEXT NOT NULL CHECK (gift_type IN ('milk', 'cookies')),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  UNIQUE(customer_id)
);

-- Two-factor authentication codes
CREATE TABLE IF NOT EXISTS two_factor_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES delivery_customers(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now()
);

-- Santa's tracking data
CREATE TABLE IF NOT EXISTS santa_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES delivery_customers(id) ON DELETE CASCADE,
  current_city TEXT NOT NULL,
  destination_city TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  destination_latitude DECIMAL(10, 8) NOT NULL,
  destination_longitude DECIMAL(11, 8) NOT NULL,
  progress_percentage INTEGER DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('en_route', 'delivered', 'waiting')) DEFAULT 'en_route',
  estimated_delivery_time TIMESTAMP,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  UNIQUE(customer_id)
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_wishlists_customer_id ON wishlists(customer_id);
CREATE INDEX IF NOT EXISTS idx_gifts_for_santa_customer_id ON gifts_for_santa(customer_id);
CREATE INDEX IF NOT EXISTS idx_two_factor_codes_customer_id ON two_factor_codes(customer_id);
CREATE INDEX IF NOT EXISTS idx_santa_locations_customer_id ON santa_locations(customer_id);
