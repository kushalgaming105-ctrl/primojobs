-- Complete RLS Removal
-- Run this in Supabase SQL Editor to remove all Row Level Security

-- Drop all existing policies
DROP POLICY IF EXISTS "Allow public read access to job_fields" ON job_fields;
DROP POLICY IF EXISTS "Allow public read access to published jobs" ON jobs;
DROP POLICY IF EXISTS "Allow authenticated users full access to job_fields" ON job_fields;
DROP POLICY IF EXISTS "Allow authenticated users full access to jobs" ON jobs;
DROP POLICY IF EXISTS "Allow all operations on job_fields" ON job_fields;
DROP POLICY IF EXISTS "Allow all operations on jobs" ON jobs;

-- Disable RLS completely
ALTER TABLE job_fields DISABLE ROW LEVEL SECURITY;
ALTER TABLE jobs DISABLE ROW LEVEL SECURITY;