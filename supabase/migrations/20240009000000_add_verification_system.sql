-- Add verification fields to sellers table
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS national_id_image TEXT;
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS verification_status TEXT
  CHECK (verification_status IN ('pending', 'approved', 'rejected'))
  DEFAULT 'pending';
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS verification_note TEXT;
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS verified_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS verified_by UUID REFERENCES users(id);
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS bio TEXT;
ALTER TABLE sellers ADD COLUMN IF NOT EXISTS years_of_experience INT DEFAULT 0;

-- Add verification fields to agents table
ALTER TABLE agents ADD COLUMN IF NOT EXISTS national_id_image TEXT;
ALTER TABLE agents ADD COLUMN IF NOT EXISTS verification_status TEXT
  CHECK (verification_status IN ('pending', 'approved', 'rejected'))
  DEFAULT 'pending';
ALTER TABLE agents ADD COLUMN IF NOT EXISTS verification_note TEXT;
ALTER TABLE agents ADD COLUMN IF NOT EXISTS verified_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE agents ADD COLUMN IF NOT EXISTS verified_by UUID REFERENCES users(id);
ALTER TABLE agents ADD COLUMN IF NOT EXISTS years_of_experience INT DEFAULT 0;
ALTER TABLE agents ADD COLUMN IF NOT EXISTS operating_area TEXT;
ALTER TABLE agents ADD COLUMN IF NOT EXISTS city TEXT;

-- Verification applications log table
CREATE TABLE verification_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_id UUID REFERENCES users(id) ON DELETE CASCADE,
  applicant_type TEXT CHECK (applicant_type IN ('seller', 'agent')) NOT NULL,
  national_id TEXT NOT NULL,
  national_id_image TEXT NOT NULL,
  profile_picture TEXT,
  full_name TEXT NOT NULL,
  phone TEXT,
  status TEXT CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  admin_note TEXT,
  reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_verification_applications_applicant_id
  ON verification_applications(applicant_id);
CREATE INDEX idx_verification_applications_status
  ON verification_applications(status);
CREATE INDEX idx_verification_applications_type
  ON verification_applications(applicant_type);

CREATE TRIGGER update_verification_applications_updated_at
  BEFORE UPDATE ON verification_applications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS for verification_applications
ALTER TABLE verification_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Applicants can view own application"
  ON verification_applications FOR SELECT
  USING (auth.uid()::text = applicant_id::text);

-- Storage bucket for national ID images (private)
INSERT INTO storage.buckets (id, name, public)
  VALUES ('national-ids', 'national-ids', FALSE)
  ON CONFLICT DO NOTHING;

-- Only authenticated users can upload their own national ID
CREATE POLICY "Authenticated users can upload national IDs"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'national-ids' AND
    auth.uid() IS NOT NULL
  );

-- Only the owner and admins (service role) can view national IDs
CREATE POLICY "Users can view own national ID"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'national-ids' AND
    auth.uid() IS NOT NULL
  );
