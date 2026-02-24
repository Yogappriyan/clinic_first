-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id TEXT NOT NULL DEFAULT 'default',
  owner_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  pet_name TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Completed', 'Cancelled')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create admin_blocks table
CREATE TABLE IF NOT EXISTS admin_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id TEXT NOT NULL DEFAULT 'default',
  block_type TEXT NOT NULL CHECK (block_type IN ('day', 'slot')),
  block_date DATE NOT NULL,
  time_slot TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_blocks ENABLE ROW LEVEL SECURITY;

-- Allow anonymous access for appointments (public booking system)
CREATE POLICY "Allow public read appointments" ON appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update appointments" ON appointments FOR UPDATE USING (true);
CREATE POLICY "Allow public delete appointments" ON appointments FOR DELETE USING (true);

-- Allow anonymous access for admin_blocks (admin manages via API route with password)
CREATE POLICY "Allow public read admin_blocks" ON admin_blocks FOR SELECT USING (true);
CREATE POLICY "Allow public insert admin_blocks" ON admin_blocks FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete admin_blocks" ON admin_blocks FOR DELETE USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_mobile ON appointments(mobile);
CREATE INDEX IF NOT EXISTS idx_appointments_clinic ON appointments(clinic_id);
CREATE INDEX IF NOT EXISTS idx_admin_blocks_date ON admin_blocks(block_date);
CREATE INDEX IF NOT EXISTS idx_admin_blocks_clinic ON admin_blocks(clinic_id);
