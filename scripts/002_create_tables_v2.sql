-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id TEXT NOT NULL DEFAULT 'default',
  owner_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  pet_name TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create admin_blocks table
CREATE TABLE IF NOT EXISTS admin_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id TEXT NOT NULL DEFAULT 'default',
  block_type TEXT NOT NULL,
  block_date DATE NOT NULL,
  time_slot TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_blocks ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public read appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public insert appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public update appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public delete appointments" ON appointments;
DROP POLICY IF EXISTS "Allow public read admin_blocks" ON admin_blocks;
DROP POLICY IF EXISTS "Allow public insert admin_blocks" ON admin_blocks;
DROP POLICY IF EXISTS "Allow public delete admin_blocks" ON admin_blocks;

-- Allow anonymous access for appointments (public booking system)
CREATE POLICY "Allow public read appointments" ON appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update appointments" ON appointments FOR UPDATE USING (true);
CREATE POLICY "Allow public delete appointments" ON appointments FOR DELETE USING (true);

-- Allow anonymous access for admin_blocks (admin manages via API route with password)
CREATE POLICY "Allow public read admin_blocks" ON admin_blocks FOR SELECT USING (true);
CREATE POLICY "Allow public insert admin_blocks" ON admin_blocks FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete admin_blocks" ON admin_blocks FOR DELETE USING (true);
