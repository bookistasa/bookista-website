CREATE TABLE public.client_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  project text CHECK (char_length(project) <= 200),
  client_company text CHECK (char_length(client_company) <= 200),
  score smallint NOT NULL CHECK (score BETWEEN 0 AND 10),
  comment_original text NOT NULL CHECK (char_length(comment_original) BETWEEN 1 AND 3000),
  comment_final text NOT NULL CHECK (char_length(comment_final) BETWEEN 1 AND 3000),
  used_ai_polish boolean NOT NULL DEFAULT false,
  used_voice boolean NOT NULL DEFAULT false,
  quote_permission text NOT NULL CHECK (quote_permission IN ('yes', 'yes_anonymous', 'no')),
  contact_name text CHECK (char_length(contact_name) <= 150),
  contact_title text CHECK (char_length(contact_title) <= 150),
  upcoming_projects text CHECK (char_length(upcoming_projects) <= 2000),
  referrals jsonb CHECK (referrals IS NULL OR pg_column_size(referrals) <= 4000),
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'ar'))
);

GRANT INSERT ON public.client_feedback TO anon, authenticated;
GRANT ALL ON public.client_feedback TO service_role;

ALTER TABLE public.client_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit client feedback"
ON public.client_feedback
FOR INSERT
TO anon, authenticated
WITH CHECK (score BETWEEN 0 AND 10 AND char_length(comment_final) BETWEEN 1 AND 3000);