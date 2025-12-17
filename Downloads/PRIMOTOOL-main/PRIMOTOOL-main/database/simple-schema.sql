-- Simple Database Schema (No Authentication Required)
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create job_fields table
CREATE TABLE IF NOT EXISTS job_fields (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    job_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    company VARCHAR(200) NOT NULL,
    company_image TEXT,
    field_id UUID REFERENCES job_fields(id) ON DELETE SET NULL,
    location VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT[] NOT NULL DEFAULT '{}',
    benefits TEXT[] NOT NULL DEFAULT '{}',
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    featured BOOLEAN DEFAULT FALSE,
    application_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    posted_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_field_id ON jobs(field_id);
CREATE INDEX IF NOT EXISTS idx_jobs_featured ON jobs(featured);
CREATE INDEX IF NOT EXISTS idx_jobs_posted_date ON jobs(posted_date DESC);

-- Insert default job fields (only if they don't exist)
INSERT INTO job_fields (name, slug, job_count) 
SELECT * FROM (VALUES
    ('Engineering', 'engineering', 3),
    ('Design', 'design', 2),
    ('Product', 'product', 1),
    ('Marketing', 'marketing', 1),
    ('Sales', 'sales', 1),
    ('Operations', 'operations', 0)
) AS v(name, slug, job_count)
WHERE NOT EXISTS (SELECT 1 FROM job_fields WHERE name = v.name);

-- Insert sample jobs (only if they don't exist)
INSERT INTO jobs (
    title, 
    company, 
    company_image, 
    field_id, 
    location, 
    description, 
    requirements, 
    benefits, 
    status, 
    featured, 
    application_url,
    posted_date
) 
SELECT 
    v.title,
    v.company,
    v.company_image,
    (SELECT id FROM job_fields WHERE slug = v.field_slug),
    v.location,
    v.description,
    v.requirements,
    v.benefits,
    v.status,
    v.featured,
    v.application_url,
    v.posted_date
FROM (VALUES
    ('Senior Frontend Engineer', 'Acme Corp', 'https://logo.clearbit.com/acme.com', 'engineering', 'San Francisco, CA', 'We are looking for a talented Senior Frontend Engineer to join our growing team.', ARRAY['5+ years of experience with React and TypeScript', 'Strong understanding of web performance optimization', 'Experience with modern CSS frameworks', 'Excellent communication skills'], ARRAY['Competitive salary and equity', 'Health, dental, and vision insurance', 'Flexible work arrangements', '401(k) matching'], 'published', true, 'https://example.com/apply', NOW() - INTERVAL '11 days'),
    ('Product Designer', 'Design Studio', 'https://logo.clearbit.com/figma.com', 'design', 'Remote', 'Join our design team to create beautiful and intuitive user experiences.', ARRAY['3+ years of product design experience', 'Proficiency in Figma and design systems', 'Strong portfolio demonstrating UX/UI skills'], ARRAY['Remote-first culture', 'Professional development budget', 'Latest design tools and equipment'], 'published', false, 'https://example.com/apply', NOW() - INTERVAL '8 days'),
    ('Product Manager', 'Tech Innovations', 'https://logo.clearbit.com/google.com', 'product', 'New York, NY', 'Lead product strategy and execution for our flagship products.', ARRAY['4+ years of product management experience', 'Strong analytical and problem-solving skills', 'Experience with agile methodologies'], ARRAY['Competitive compensation package', 'Stock options', 'Health and wellness benefits'], 'published', true, 'https://example.com/apply', NOW() - INTERVAL '6 days'),
    ('Marketing Manager', 'Growth Co', 'https://logo.clearbit.com/hubspot.com', 'marketing', 'Austin, TX', 'Drive marketing strategy and campaigns to grow our brand.', ARRAY['3+ years of marketing experience', 'Experience with digital marketing channels', 'Strong analytical skills'], ARRAY['Competitive salary', 'Performance bonuses', 'Health benefits'], 'published', false, 'https://example.com/apply', NOW() - INTERVAL '4 days'),
    ('Backend Engineer', 'Cloud Systems', 'https://logo.clearbit.com/aws.amazon.com', 'engineering', 'Seattle, WA', 'Build scalable backend systems and APIs.', ARRAY['4+ years of backend development experience', 'Proficiency in Node.js or Python', 'Experience with cloud platforms'], ARRAY['Competitive compensation', 'Equity package', 'Comprehensive benefits'], 'published', false, 'https://example.com/apply', NOW() - INTERVAL '3 days')
) AS v(title, company, company_image, field_slug, location, description, requirements, benefits, status, featured, application_url, posted_date)
WHERE NOT EXISTS (SELECT 1 FROM jobs WHERE title = v.title AND company = v.company);