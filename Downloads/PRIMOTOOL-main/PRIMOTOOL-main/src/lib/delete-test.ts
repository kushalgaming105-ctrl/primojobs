import { jobsApi } from './database';

// Test delete functionality
export async function testDeleteFunction() {
  console.log('🧪 Testing Delete Function...');
  
  try {
    // Get all jobs first
    console.log('📋 Loading all jobs...');
    const allJobs = await jobsApi.getAll(true);
    console.log(`✅ Found ${allJobs.length} jobs`);
    
    if (allJobs.length === 0) {
      console.log('⚠️ No jobs to delete');
      return { success: false, message: 'No jobs available to test delete' };
    }
    
    // Create a test job first
    console.log('➕ Creating test job for deletion...');
    const testJob = {
      title: 'DELETE TEST JOB',
      company: 'DELETE TEST COMPANY',
      fieldId: '1',
      fieldName: 'Engineering',
      location: 'Test City',
      description: 'This job will be deleted',
      requirements: ['Test requirement'],
      benefits: ['Test benefit'],
      status: 'draft' as const,
      featured: false,
      postedDate: new Date()
    };
    
    const createdJob = await jobsApi.create(testJob);
    console.log('✅ Test job created with ID:', createdJob.id);
    
    // Verify it exists
    const foundJob = await jobsApi.getById(createdJob.id);
    if (!foundJob) {
      throw new Error('Created job not found');
    }
    console.log('✅ Test job verified to exist');
    
    // Now try to delete it
    console.log('🗑️ Attempting to delete test job...');
    await jobsApi.delete(createdJob.id);
    console.log('✅ Delete operation completed');
    
    // Verify it's gone
    console.log('🔍 Verifying job was deleted...');
    const deletedJob = await jobsApi.getById(createdJob.id);
    
    if (deletedJob) {
      throw new Error('Job still exists after delete operation');
    }
    
    console.log('✅ Job successfully deleted and verified');
    
    // Check total count
    const finalJobs = await jobsApi.getAll(true);
    console.log(`✅ Final job count: ${finalJobs.length} (should be ${allJobs.length})`);
    
    console.log('🎉 DELETE TEST PASSED!');
    return { success: true, message: 'Delete function works correctly' };
    
  } catch (error) {
    console.error('❌ Delete test failed:', error);
    return { success: false, message: `Delete test failed: ${error instanceof Error ? error.message : 'Unknown error'}` };
  }
}

// Add to window for console access
(window as any).testDeleteFunction = testDeleteFunction;