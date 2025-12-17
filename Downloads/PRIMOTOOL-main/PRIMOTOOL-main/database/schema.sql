-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create job_fields table
CREATE TABLE job_fields (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    job_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create jobs table
CREATE TABLE jobs (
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
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_field_id ON jobs(field_id);
CREATE INDEX idx_jobs_featured ON jobs(featured);
CREATE INDEX idx_jobs_posted_date ON jobs(posted_date DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_job_fields_updated_at BEFORE UPDATE ON job_fields
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default job fields
INSERT INTO job_fields (name, slug, job_count) VALUES
    ('Engineering', 'engineering', 3),
    ('Design', 'design', 2),
    ('Product', 'product', 1),
    ('Marketing', 'marketing', 1),
    ('Sales', 'sales', 1),
    ('Operations', 'operations', 0);

-- Insert sample jobs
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
) VALUES
(
    'Senior Frontend Engineer',
    'Acme Corp',
    'https://logo.clearbit.com/acme.com',
    (SELECT id FROM job_fields WHERE slug = 'engineering'),
    'San Francisco, CA',
    'We are looking for a talented Senior Frontend Engineer to join our growing team. You will be responsible for building and maintaining our web applications using modern technologies.',
    ARRAY[
        '5+ years of experience with React and TypeScript',
        'Strong understanding of web performance optimization',
        'Experience with modern CSS frameworks (Tailwind, etc.)',
        'Excellent communication skills'
    ],
    ARRAY[
        'Competitive salary and equity',
        'Health, dental, and vision insurance',
        'Flexible work arrangements',
        '401(k) matching'
    ],
    'published',
    true,
    'https://example.com/apply',
    NOW() - INTERVAL '11 days'
),
(
    'Product Designer',
    'Design Studio',
    'https://logo.clearbit.com/figma.com',
    (SELECT id FROM job_fields WHERE slug = 'design'),
    'Remote',
    'Join our design team to create beautiful and intuitive user experiences for our products.',
    ARRAY[
        '3+ years of product design experience',
        'Proficiency in Figma and design systems',
        'Strong portfolio demonstrating UX/UI skills',
        'Experience with user research and testing'
    ],
    ARRAY[
        'Remote-first culture',
        'Professional development budget',
        'Latest design tools and equipment',
        'Unlimited PTO'
    ],
    'published',
    false,
    'https://example.com/apply',
    NOW() - INTERVAL '8 days'
),
(
    'Product Manager',
    'Tech Innovations',
    'https://logo.clearbit.com/google.com',
    (SELECT id FROM job_fields WHERE slug = 'product'),
    'New York, NY',
    'Lead product strategy and execution for our flagship products. Work closely with engineering, design, and business teams.',
    ARRAY[
        '4+ years of product management experience',
        'Strong analytical and problem-solving skills',
        'Experience with agile methodologies',
        'Excellent stakeholder management'
    ],
    ARRAY[
        'Competitive compensation package',
        'Stock options',
        'Health and wellness benefits',
        'Career growth opportunities'
    ],
    'published',
    true,
    'https://example.com/apply',
    NOW() - INTERVAL '6 days'
),
(
    'Marketing Manager',
    'Growth Co',
    'https://logo.clearbit.com/hubspot.com',
    (SELECT id FROM job_fields WHERE slug = 'marketing'),
    'Austin, TX',
    'Drive marketing strategy and campaigns to grow our brand and customer base.',
    ARRAY[
        '3+ years of marketing experience',
        'Experience with digital marketing channels',
        'Strong analytical skills',
        'Creative thinking and problem-solving'
    ],
    ARRAY[
        'Competitive salary',
        'Performance bonuses',
        'Health benefits',
        'Flexible schedule'
    ],
    'published',
    false,
    'https://example.com/apply',
    NOW() - INTERVAL '4 days'
),
(
    'Backend Engineer',
    'Cloud Systems',
    'https://logo.clearbit.com/aws.amazon.com',
    (SELECT id FROM job_fields WHERE slug = 'engineering'),
    'Seattle, WA',
    'Build scalable backend systems and APIs to power our platform.',
    ARRAY[
        '4+ years of backend development experience',
        'Proficiency in Node.js or Python',
        'Experience with cloud platforms (AWS, GCP)',
        'Strong database design skills'
    ],
    ARRAY[
        'Competitive compensation',
        'Equity package',
        'Comprehensive benefits',
        'Learning and development budget'
    ],
    'published',
    false,
    'https://example.com/apply',
    NOW() - INTERVAL '3 days'
),
(
    'UX Researcher',
    'User Labs',
    'https://logo.clearbit.com/adobe.com',
    (SELECT id FROM job_fields WHERE slug = 'design'),
    'Boston, MA',
    'Conduct user research to inform product decisions and improve user experiences.',
    ARRAY[
        '2+ years of UX research experience',
        'Experience with qualitative and quantitative methods',
        'Strong communication and presentation skills',
        'Familiarity with research tools'
    ],
    ARRAY[
        'Competitive salary',
        'Health and wellness benefits',
        'Professional development',
        'Collaborative environment'
    ],
    'published',
    false,
    'https://example.com/apply',
    NOW() - INTERVAL '2 days'
),
(
    'Sales Director',
    'Enterprise Solutions',
    'https://logo.clearbit.com/salesforce.com',
    (SELECT id FROM job_fields WHERE slug = 'sales'),
    'Chicago, IL',
    'Lead our sales team and drive revenue growth through strategic partnerships.',
    ARRAY[
        '7+ years of B2B sales experience',
        'Proven track record of meeting targets',
        'Strong leadership skills',
        'Experience with enterprise sales'
    ],
    ARRAY[
        'Base salary plus commission',
        'Equity options',
        'Comprehensive benefits package',
        'Travel opportunities'
    ],
    'published',
    true,
    'https://example.com/apply',
    NOW() - INTERVAL '1 day'
),
(
    'DevOps Engineer',
    'Infrastructure Inc',
    'https://logo.clearbit.com/docker.com',
    (SELECT id FROM job_fields WHERE slug = 'engineering'),
    'Remote',
    'Manage and optimize our cloud infrastructure and deployment pipelines.',
    ARRAY[
        '3+ years of DevOps experience',
        'Experience with Kubernetes and Docker',
        'Strong scripting skills (Bash, Python)',
        'Knowledge of CI/CD best practices'
    ],
    ARRAY[
        'Remote work',
        'Competitive salary',
        'Health benefits',
        'Home office stipend'
    ],
    'published',
    false,
    'https://example.com/apply',
    NOW()
);

-- Note: Row Level Security (RLS) is disabled for this application
-- All operations are allowed without authentication