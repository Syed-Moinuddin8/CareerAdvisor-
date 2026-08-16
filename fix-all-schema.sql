-- Career Advisor Consultancy - Ultimate Supabase RLS & Schema Fix
-- Run this script in your Supabase SQL Editor (https://supabase.com/dashboard -> SQL Editor)

-- Drop old tables if they exist with wrong casing or strict policies
DROP TABLE IF EXISTS resume_submissions CASCADE;
DROP TABLE IF EXISTS job_opportunities CASCADE;
DROP TABLE IF EXISTS walkin_interviews CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS service_bookings CASCADE;
DROP TABLE IF EXISTS referral_requests CASCADE;
DROP TABLE IF EXISTS contact_enquiries CASCADE;
DROP TABLE IF EXISTS job_applications CASCADE;
DROP TABLE IF EXISTS testimonials CASCADE;
DROP TABLE IF EXISTS site_settings CASCADE;

-- 1. RESUME SUBMISSIONS
CREATE TABLE resume_submissions (
  "id" TEXT PRIMARY KEY,
  "fullName" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "education" TEXT NOT NULL,
  "qualification" TEXT NOT NULL,
  "experienceYears" TEXT NOT NULL,
  "targetRole" TEXT NOT NULL,
  "preferredIndustry" TEXT NOT NULL,
  "skills" TEXT NOT NULL,
  "city" TEXT NOT NULL,
  "linkedinProfile" TEXT,
  "additionalRequirements" TEXT,
  "resumeFileName" TEXT NOT NULL,
  "resumeFileType" TEXT,
  "resumeFileSize" TEXT,
  "resumeFileUrl" TEXT,
  "submittedAt" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "adminNotes" TEXT,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 2. JOB OPPORTUNITIES
CREATE TABLE job_opportunities (
  "id" TEXT PRIMARY KEY,
  "companyName" TEXT NOT NULL,
  "jobRole" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "experience" TEXT NOT NULL,
  "qualification" TEXT NOT NULL,
  "jobType" TEXT NOT NULL,
  "interviewType" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "postedDate" TEXT NOT NULL,
  "deadline" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "requirements" TEXT[] NOT NULL,
  "salaryRange" TEXT,
  "applyUrl" TEXT,
  "status" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 3. WALKIN INTERVIEWS
CREATE TABLE walkin_interviews (
  "id" TEXT PRIMARY KEY,
  "companyName" TEXT NOT NULL,
  "position" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "interviewDate" TEXT NOT NULL,
  "interviewTime" TEXT NOT NULL,
  "eligibility" TEXT NOT NULL,
  "experience" TEXT NOT NULL,
  "salaryCtc" TEXT,
  "venue" TEXT NOT NULL,
  "requiredDocuments" TEXT[] NOT NULL,
  "contactDetails" TEXT,
  "status" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 4. COURSES
CREATE TABLE courses (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "level" TEXT NOT NULL,
  "duration" TEXT NOT NULL,
  "mode" TEXT NOT NULL,
  "topics" TEXT[] NOT NULL,
  "careerRelevance" TEXT NOT NULL,
  "feesPlaceholder" TEXT,
  "instructorPlaceholder" TEXT,
  "status" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SERVICE BOOKINGS
CREATE TABLE service_bookings (
  "id" TEXT PRIMARY KEY,
  "serviceName" TEXT NOT NULL,
  "preferredDate" TEXT NOT NULL,
  "preferredTime" TEXT NOT NULL,
  "fullName" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "additionalRequirements" TEXT,
  "status" TEXT NOT NULL,
  "submittedAt" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 6. REFERRAL REQUESTS
CREATE TABLE referral_requests (
  "id" TEXT PRIMARY KEY,
  "fullName" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "qualification" TEXT NOT NULL,
  "skills" TEXT NOT NULL,
  "experience" TEXT NOT NULL,
  "preferredRole" TEXT NOT NULL,
  "preferredLocation" TEXT NOT NULL,
  "resumeFileName" TEXT,
  "submittedAt" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 7. CONTACT ENQUIRIES
CREATE TABLE contact_enquiries (
  "id" TEXT PRIMARY KEY,
  "fullName" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "serviceRequired" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "submittedAt" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 8. JOB APPLICATIONS
CREATE TABLE job_applications (
  "id" TEXT PRIMARY KEY,
  "jobId" TEXT NOT NULL,
  "jobRole" TEXT NOT NULL,
  "companyName" TEXT NOT NULL,
  "applicantName" TEXT NOT NULL,
  "applicantEmail" TEXT NOT NULL,
  "applicantPhone" TEXT NOT NULL,
  "appliedAt" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 9. TESTIMONIALS
CREATE TABLE testimonials (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "comment" TEXT NOT NULL,
  "isPlaceholder" BOOLEAN DEFAULT FALSE,
  "created_at" TIMESTAMPTZ DEFAULT NOW()
);

-- 10. SITE SETTINGS
CREATE TABLE site_settings (
  "id" SERIAL PRIMARY KEY,
  "heroBadge" TEXT NOT NULL,
  "heroHeadline" TEXT NOT NULL,
  "heroTagline" TEXT NOT NULL,
  "contactEmail" TEXT NOT NULL,
  "contactPhone" TEXT NOT NULL,
  "officeAddress" TEXT NOT NULL,
  "announcementBanner" TEXT NOT NULL,
  "whatsappNumber" TEXT NOT NULL,
  "updated_at" TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS and add Explicit 100% Permissive Public Policies
ALTER TABLE resume_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE walkin_interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE referral_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Create ALL-permissive policies for anonymous & authenticated users
CREATE POLICY "Public access resume_submissions" ON resume_submissions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access job_opportunities" ON job_opportunities FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access walkin_interviews" ON walkin_interviews FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access courses" ON courses FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access service_bookings" ON service_bookings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access referral_requests" ON referral_requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access contact_enquiries" ON contact_enquiries FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access job_applications" ON job_applications FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access testimonials" ON testimonials FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access site_settings" ON site_settings FOR ALL USING (true) WITH CHECK (true);

-- Grant full table & sequence permissions to anon and authenticated roles
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, postgres, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, postgres, service_role;

SELECT '🎉 Supabase RLS and public policies configured successfully!' as status;
