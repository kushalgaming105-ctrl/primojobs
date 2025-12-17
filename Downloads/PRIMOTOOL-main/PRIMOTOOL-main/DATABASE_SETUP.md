# Supabase Database Setup Guide

This guide will help you set up a Supabase database for your Job Board application.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Choose your organization
5. Fill in project details:
   - **Name**: PRIMOJOBS
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
6. Click "Create new project"

## 2. Set Up the Database Schema

1. In your Supabase dashboard, go to the **SQL Editor**
2. Copy the contents of `database/schema.sql`
3. Paste it into the SQL Editor
4. Click "Run" to execute the schema

This will create:
- `job_fields` table for job categories
- `jobs` table for job listings
- Proper indexes for performance
- Row Level Security (RLS) policies
- Sample data to get you started

## 3. Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (something like `https://your-project.supabase.co`)
   - **Anon public key** (starts with `eyJ...`)

## 4. Configure Environment Variables

1. Create a `.env.local` file in your project root
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

**Important**: Never commit your `.env.local` file to version control!

## 5. Test the Connection

1. Start your development server: `npm run dev`
2. Navigate to the admin panel: `http://localhost:5173/admin`
3. Try creating, editing, or deleting jobs
4. Check the public job board: `http://localhost:5173`

## 6. Database Features

### Tables Created:
- **job_fields**: Categories like Engineering, Design, etc.
- **jobs**: Job listings with all details including company images

### Key Features:
- **UUID primary keys** for security
- **Automatic timestamps** (created_at, updated_at)
- **Row Level Security** for data protection
- **Full-text search** capabilities
- **Foreign key relationships** between jobs and fields

### Sample Data Included:
- 6 job fields (Engineering, Design, Product, Marketing, Sales, Operations)
- 8 sample job listings with company logos
- Realistic job descriptions, requirements, and benefits

## 7. Security Configuration

The database is configured with Row Level Security (RLS):

- **Public users** can only read published jobs
- **Authenticated users** have full access (for admin features)
- **Anonymous access** is allowed for the job board

## 8. Optional: Set Up Authentication

If you want to add admin authentication:

1. Go to **Authentication** → **Settings** in Supabase
2. Configure your preferred auth providers
3. Update the RLS policies to use proper user roles
4. Implement login/logout in your application

## 9. Production Deployment

When deploying to production:

1. Set up environment variables in your hosting platform
2. Consider setting up database backups
3. Monitor usage and performance
4. Set up proper error logging

## Troubleshooting

### Common Issues:

1. **"Missing Supabase environment variables"**
   - Make sure `.env.local` exists and has correct values
   - Restart your development server after adding env vars

2. **"Database operation failed"**
   - Check your internet connection
   - Verify your Supabase project is active
   - Check the browser console for detailed error messages

3. **"No jobs found"**
   - Make sure the schema was executed successfully
   - Check if sample data was inserted
   - Verify RLS policies allow public read access

### Getting Help:

- Check the browser console for error messages
- Review the Supabase dashboard logs
- Consult the [Supabase documentation](https://supabase.com/docs)

## Next Steps

Once your database is set up:

1. Customize the job fields for your industry
2. Add your own job listings
3. Configure company branding
4. Set up authentication for admin access
5. Deploy to production

Your Job Board is now powered by a scalable, real-time database! 🚀