-- Add state column to job_applications table
ALTER TABLE public.job_applications 
ADD COLUMN state TEXT NOT NULL DEFAULT 'telangana';