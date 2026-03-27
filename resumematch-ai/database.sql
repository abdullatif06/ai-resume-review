-- Table 1 — resumes:
CREATE TABLE resumes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  file_path TEXT NOT NULL,
  name TEXT NOT NULL, -- Renamed from 'filename'
  size BIGINT DEFAULT 0, -- Added column
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own resumes"
  ON resumes FOR ALL USING (auth.uid() = user_id);


-- Table 2 — analyses:
CREATE TABLE analyses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
  job_title TEXT,
  company_name TEXT,
  job_description TEXT NOT NULL,
  score INTEGER NOT NULL,
  missing_keywords TEXT[] NOT NULL,
  gap_summary TEXT NOT NULL,
  rewritten_bullets JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own analyses"
  ON analyses FOR ALL USING (auth.uid() = user_id);

-- Storage bucket setup:
-- Please create a bucket named "resumes" in the Supabase Dashboard.
-- Set it to Private (Public: false).
-- Configure RLS so users can only upload and read their own files.
