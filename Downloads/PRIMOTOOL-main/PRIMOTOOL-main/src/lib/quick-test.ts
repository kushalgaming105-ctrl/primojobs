// Quick Database Test - Run this in browser console
import { supabase } from './supabase';

export async function quickDatabaseTest() {
  console.log('🚀 Quick Database Test Starting...');
  
  try {
    // Test basic connection
    console.log('1️⃣ Testing basic connection...');
    const { data, error } = await supabase
      .from('job_fields')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('❌ Connection failed:', error);
      
      if (error.message.includes('relation "job_fields" does not exist')) {
        console.log('');
        console.log('🔧 SOLUTION NEEDED:');
        console.log('1. Go to your Supabase dashboard: https://welinczhupspzssxhhow.supabase.co');
        console.log('2. Click "SQL Editor" in the left sidebar');
        console.log('3. Copy the contents of database/simple-schema.sql');
        console.log('4. Paste and run it in the SQL Editor');
        console.log('5. Then copy the contents of database/fix-rls.sql');
        console.log('6. Paste and run it in the SQL Editor');
        console.log('');
        return false;
      }
      
      throw error;
    }
    
    console.log('✅ Connection successful!');
    console.log('📊 Sample data:', data);
    
    // Test jobs table
    console.log('2️⃣ Testing jobs table...');
    const { data: jobs, error: jobsError } = await supabase
      .from('jobs')
      .select('id, title, company')
      .limit(3);
    
    if (jobsError) {
      console.error('❌ Jobs query failed:', jobsError);
      throw jobsError;
    }
    
    console.log('✅ Jobs table working!');
    console.log('📋 Sample jobs:', jobs);
    
    console.log('🎉 Database is ready! You can now create, edit, and delete jobs.');
    return true;
    
  } catch (error) {
    console.error('💥 Test failed:', error);
    return false;
  }
}

// Make it available globally
(window as any).quickDatabaseTest = quickDatabaseTest;