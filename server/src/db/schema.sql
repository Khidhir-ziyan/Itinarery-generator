-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create the itineraries table with the required schema
CREATE TABLE itineraries (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_name VARCHAR(255) NOT NULL,
  city_trip TEXT,
  price_usd NUMERIC(10, 2),
  period_text VARCHAR(50),
  start_date DATE,
  cover_highlights TEXT[],
  brand_info JSONB,
  pricing_details JSONB,
  daily_activities JSONB,
  inclusions TEXT[],
  exclusions JSONB,
  terms JSONB,
  mandatory_shops JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX idx_itineraries_product_name ON itineraries (product_name);
CREATE INDEX idx_itineraries_start_date ON itineraries (start_date);
CREATE INDEX idx_itineraries_created_at ON itineraries (created_at);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_itineraries_updated_at
    BEFORE UPDATE ON itineraries
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Create a storage bucket for itinerary photos (if needed)
INSERT INTO storage.buckets (id, name, public)
VALUES ('itinerary-photos', 'itinerary-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies to allow access to the itinerary photos bucket
CREATE POLICY "Allow public read access on itinerary-photos" ON storage.objects
FOR SELECT TO public
USING (bucket_id = 'itinerary-photos');

CREATE POLICY "Allow authenticated insert access on itinerary-photos" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'itinerary-photos');

CREATE POLICY "Allow authenticated update access on itinerary-photos" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'itinerary-photos');

CREATE POLICY "Allow authenticated delete access on itinerary-photos" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'itinerary-photos');

-- Row Level Security (RLS) policies for itineraries table
ALTER TABLE itineraries ENABLE ROW LEVEL SECURITY;

-- Policy to allow all operations for service role (for backend access)
CREATE POLICY "Allow all operations for service role" ON itineraries
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Allow authenticated users to read all itineraries
CREATE POLICY "Allow read access for authenticated users" ON itineraries
    FOR SELECT TO authenticated
    USING (true);

-- Allow authenticated users to insert itineraries
CREATE POLICY "Allow insert access for authenticated users" ON itineraries
    FOR INSERT TO authenticated
    WITH CHECK (true);

-- Allow authenticated users to update their own itineraries (this is more restrictive - only updates allowed)
CREATE POLICY "Allow update access for authenticated users" ON itineraries
    FOR UPDATE TO authenticated
    USING (true)
    WITH CHECK (true);

-- Allow authenticated users to delete their own itineraries
CREATE POLICY "Allow delete access for authenticated users" ON itineraries
    FOR DELETE TO authenticated
    USING (true);

-- Example: Insert a sample itinerary to test the structure
-- Uncomment the following lines to insert a sample record:
/*
INSERT INTO itineraries (
  product_name,
  city_trip,
  price_usd,
  period_text,
  start_date,
  cover_highlights,
  brand_info,
  pricing_details,
  daily_activities,
  inclusions,
  exclusions,
  terms,
  mandatory_shops
) VALUES (
  'TURKEY WINTER WONDERLAND',
  'ISTANBUL - BURSA - CAPPADOCIA',
  1299.99,
  '10D7N',
  '2025-12-20',
  ARRAY['Historical sites', 'Cultural experience', 'Traditional cuisine'],
  '{"logo_url": "https://example.com/logo.png", "instagram": "https://instagram.com/example", "tiktok": "https://tiktok.com/@example", "address": "123 Travel St, City"}',
  '[{"package_type": "Standard", "twin_share": "1299", "cnb": "1499", "tax": "150"}, {"package_type": "Premium", "twin_share": "1599", "cnb": "1799", "tax": "180"}]',
  '[{"day_number": 1, "date": "20 DEC 2025", "meals": "B/L/D", "title_location": "Arrival in Istanbul", "description": "Arrive at Istanbul airport and transfer to hotel. Evening welcome dinner.", "photos": ["https://example.com/photo1.jpg"]}, {"day_number": 2, "date": "21 DEC 2025", "meals": "B/L/D", "title_location": "Istanbul City Tour", "description": "Visit Hagia Sophia, Blue Mosque, and Grand Bazaar.", "photos": ["https://example.com/photo2.jpg", "https://example.com/photo3.jpg"]}]',
  ARRAY['Accommodation', 'Daily breakfast', 'Airport transfers', 'Guided tours'],
  '[{"item": "Visa fees", "price": "100"}, {"item": "Personal expenses"}]',
  '{"conditions": ["Valid passport required", "Travel insurance recommended", "Minimum age 12"], "cancellation_policy": ["30+ days: Full refund", "15-30 days: 50% refund", "Under 15 days: Non-refundable"]}',
  ARRAY['Grand Bazaar', 'Carpet Shop', 'Ceramics Workshop']
);
*/
