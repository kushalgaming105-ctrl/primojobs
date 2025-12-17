// Database Connection Test
import { supabase } from './supabase';

export async function testSupabaseConnection() {
  console.log('🔍 Testing Supabase connection...');
  
  try {
    // Test 1: Basic connection
    console.log('📡 Testing basic connection...');
    const { data: connectionTest, error: connectionError } = await supabase
      .from('job_fields')
      .select('count')
      .limit(1);
    
    if (connectionError) {
      console.error('❌ Connection failed:', connectionError);
      if (connectionError.message.includes('relation "job_fields" does not exist')) {
        console.log('💡 Database schema not set up. Please run the SQL schema in Supabase dashboard.');
        console.log('📖 See SUPABASE_SETUP.md for instructions');
        return false;
      }
      throw connectionError;
    }
    
    console.log('✅ Basic connection successful');
    
    // Test 2: Check if tables exist and have data
    console.log('📊 Checking job_fields table...');
    const { data: fields, error: fieldsError } = await supabase
      .from('job_fields')
      .select('*')
      .limit(5);
    
    if (fieldsError) {
      console.error('❌ job_fields query failed:', fieldsError);
      throw fieldsError;
    }
    
    console.log(`✅ Found ${fields?.length || 0} job fields:`, fields?.map(f => f.name));
    
    // Test 3: Check jobs table
    console.log('📊 Checking jobs table...');
    const { data: jobs, error: jobsError } = await supabase
      .from('jobs')
      .select('id, title, company')
      .limit(5);
    
    if (jobsError) {
      console.error('❌ jobs query failed:', jobsError);
      throw jobsError;
    }
    
    console.log(`✅ Found ${jobs?.length || 0} jobs:`, jobs?.map(j => `${j.title} at ${j.company}`));
    
    // Test 4: Test create operation
    console.log('🧪 Testing create operation...');
    const testJob = {
      title: 'Test Job - DELETE ME',
      company: 'Test Company',
      field_id: fields?.[0]?.id || null,
      location: 'Test Location',
      description: 'This is a test job created by the connection test',
      requirements: ['Test requirement'],
      benefits: ['Test benefit'],
      status: 'draft' as const,
      featured: false,
      posted_date: new Date().toISOString(),
    };
    
    const { data: createdJob, error: createError } = await supabase
      .from('jobs')
      .insert(testJob)
      .select()
      .single();
    
    if (createError) {
      console.error('❌ Create test failed:', createError);
      throw createError;
    }
    
    console.log('✅ Create test successful:', createdJob.id);
    
    // Test 5: Test delete operation
    console.log('🗑️ Cleaning up test job...');
    const { error: deleteError } = await supabase
      .from('jobs')
      .delete()
      .eq('id', createdJob.id);
    
    if (deleteError) {
      console.error('❌ Delete test failed:', deleteError);
      throw deleteError;
    }
    
    console.log('✅ Delete test successful');
    
    console.log('🎉 All database tests passed! Your Supabase setup is working correctly.');
    return true;
    
  } catch (error) {
    console.error('💥 Database test failed:', error);
    return false;
  }
}

// Make it available globally for browser console testing
(window as any).testSupabaseConnection = testSupabaseConnection;