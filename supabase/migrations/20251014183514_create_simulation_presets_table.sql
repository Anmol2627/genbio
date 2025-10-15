/*
  # Create simulation presets table

  1. New Tables
    - `simulation_presets`
      - `id` (uuid, primary key)
      - `name` (text) - Name of the preset
      - `description` (text) - Description of what the preset demonstrates
      - `population_size` (integer) - Population size parameter
      - `mutation_rate` (numeric) - Mutation rate parameter
      - `max_generations` (integer) - Max generations parameter
      - `target_genes` (jsonb) - Target genes as JSON array
      - `created_at` (timestamptz) - Creation timestamp
      - `views` (integer) - Number of times this preset has been viewed
      
  2. Security
    - Enable RLS on `simulation_presets` table
    - Add policy for public read access (presets are public)
    - Add policy for authenticated users to create presets
*/

CREATE TABLE IF NOT EXISTS simulation_presets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  population_size integer NOT NULL DEFAULT 100,
  mutation_rate numeric NOT NULL DEFAULT 0.05,
  max_generations integer NOT NULL DEFAULT 500,
  target_genes jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  views integer DEFAULT 0
);

ALTER TABLE simulation_presets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to simulation presets"
  ON simulation_presets
  FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated users to insert presets"
  ON simulation_presets
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update preset views"
  ON simulation_presets
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO simulation_presets (name, description, population_size, mutation_rate, max_generations, target_genes)
VALUES 
  ('Quick Evolution', 'Fast convergence with high mutation rate', 50, 0.1, 200, '[200, 50, 150]'),
  ('Slow & Steady', 'Natural evolution with low mutation rate', 100, 0.02, 500, '[100, 200, 75]'),
  ('Large Population', 'Evolution with diverse population', 200, 0.05, 300, '[255, 100, 0]')
ON CONFLICT DO NOTHING;
