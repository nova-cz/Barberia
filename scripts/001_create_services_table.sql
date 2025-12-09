-- Create services table for barbershop offerings
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Allow public read access (anyone can view services)
CREATE POLICY "Allow public read access to services" 
  ON services FOR SELECT 
  USING (true);

-- Only authenticated users (admin) can modify services
CREATE POLICY "Allow authenticated users to insert services" 
  ON services FOR INSERT 
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update services" 
  ON services FOR UPDATE 
  USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete services" 
  ON services FOR DELETE 
  USING (auth.role() = 'authenticated');

-- Insert default services
INSERT INTO services (name, description, price, duration_minutes) VALUES
  ('Corte Clásico', 'El corte tradicional de caballero, ejecutado con precisión artesanal', 200.00, 30),
  ('Afeitado Real', 'Afeitado tradicional con navaja, toallas calientes y bálsamo premium', 180.00, 25),
  ('Corte + Barba', 'Combo completo: corte de cabello y perfilado de barba profesional', 350.00, 50),
  ('Diseño de Barba', 'Esculpido y perfilado de barba con acabado impecable', 150.00, 20),
  ('Tratamiento Capilar', 'Tratamiento nutritivo con masaje craneal relajante', 250.00, 40);
