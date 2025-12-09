-- Create appointments table for bookings
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  client_email TEXT,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Allow public insert (anyone can create an appointment)
CREATE POLICY "Allow public to create appointments" 
  ON appointments FOR INSERT 
  WITH CHECK (true);

-- Only authenticated users (admin) can view all appointments
CREATE POLICY "Allow authenticated users to view appointments" 
  ON appointments FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Only authenticated users (admin) can update appointments
CREATE POLICY "Allow authenticated users to update appointments" 
  ON appointments FOR UPDATE 
  USING (auth.role() = 'authenticated');

-- Only authenticated users (admin) can delete appointments
CREATE POLICY "Allow authenticated users to delete appointments" 
  ON appointments FOR DELETE 
  USING (auth.role() = 'authenticated');

-- Create index for common queries
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
