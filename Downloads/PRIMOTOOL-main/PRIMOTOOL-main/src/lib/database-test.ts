import { supabase } from './supabase';

// Database connection and schema test utility
export const databaseTest = {
  // Test basic connection
  async testConnection() {
    try {
      console.log('🔍 Testing Supabase connection...');
      const { data, error } = await supabase.from('job_fields').select('count').limit(1);
      
      if (error) {
        console.error('❌ Connection failed:', error);
        return false;
      }
      
      console.log('✅ Connection successful');
      return true;
    } catch (err) {
      console.error('❌ Connection error:', err);
      return false;
    }
  },

  // Test table existence
  async testTables() {
    try {
      console.log('🔍 Testing table existence...');
      
      // Test job_fields table
      const { data: fieldsData, error: fieldsError } = await supabase
        .from('job_fields')
        .select('id, name, slug, job_count')
        .limit(1);
      
      if (fieldsError) {
        console.error('❌ job_fields table error:', fieldsError);
        return false;
      }
      
      // Test jobs table
      const { data: jobsData, error: jobsError } = await supabase
        .from('jobs')
        .select('id, title, company')
        .limit(1);
      
      if (jobsError) {
        console.error('❌ jobs table error:', jobsError);
        return false;
      }
      
      console.log('✅ All tables accessible');
      return true;
    } catch (err) {
      console.error('❌ Table test error:', err);
      return false;
    }
  },

  // Test field creation
  async testFieldCreation() {
    try {
      console.log('🔍 Testing field creation...');
      
      const testField = {
        name: `Test Field ${Date.now()}`,
        slug: `test-field-${Date.now()}`,
        job_count: 0
      };
      
      // Try to create a test field
      const { data, error } = await supabase
        .from('job_fields')
        .insert(testField)
        .select()
        .single();
      
      if (error) {
        console.error('❌ Field creation failed:', error);
        return false;
      }
      
      console.log('✅ Field creation successful:', data);
      
      // Clean up - delete the test field
      const { error: deleteError } = await supabase
        .from('job_fields')
        .delete()
        .eq('id', data.id);
      
      if (deleteError) {
        console.warn('⚠️ Failed to clean up test field:', deleteError);
      } else {
        console.log('🧹 Test field cleaned up');
      }
      
      return true;
    } catch (err) {
      console.error('❌ Field creation test error:', err);
      return false;
    }
  },

  // Run all tests
  async runAllTests() {
    console.log('🚀 Running database tests...');
    
    const connectionOk = await this.testConnection();
    if (!connectionOk) {
      console.log('❌ Database tests failed at connection step');
      return false;
    }
    
    const tablesOk = await this.testTables();
    if (!tablesOk) {
      console.log('❌ Database tests failed at table access step');
      return false;
    }
    
    const creationOk = await this.testFieldCreation();
    if (!creationOk) {
      console.log('❌ Database tests failed at field creation step');
      return false;
    }
    
    console.log('✅ All database tests passed!');
    return true;
  }
};

// Make it available globally for debugging
(window as any).databaseTest = databaseTest;