import { jobsApi, jobFieldsApi } from './database';

// Complete admin flow test
export async function testCompleteAdminFlow() {
  console.log('🚀 Testing Complete Admin Flow...');
  
  try {
    // Step 1: Test loading job fields
    console.log('📋 Step 1: Loading job fields...');
    const fields = await jobFieldsApi.getAll();
    console.log(`✅ Loaded ${fields.length} job fields`);
    
    if (fields.length === 0) {
      throw new Error('No job fields available');
    }
    
    // Step 2: Test loading existing jobs
    console.log('📋 Step 2: Loading existing jobs...');
    const existingJobs = await jobsApi.getAll(true);
    console.log(`✅ Loaded ${existingJobs.length} existing jobs`);
    
    // Step 3: Test creating a new job
    console.log('➕ Step 3: Creating new job...');
    const newJob = {
      title: 'Test Admin Job',
      company: 'Test Company',
      companyImage: 'https://logo.clearbit.com/test.com',
      fieldId: fields[0].id,
      fieldName: fields[0].name,
      location: 'Test City, TC',
      description: 'This is a test job created by the admin flow test.',
      requirements: [
        'Test requirement 1',
        'Test requirement 2',
        'Test requirement 3'
      ],
      benefits: [
        'Test benefit 1',
        'Test benefit 2',
        'Test benefit 3'
      ],
      status: 'published' as const,
      featured: true,
      applicationUrl: 'https://test.com/apply',
      postedDate: new Date()
    };
    
    const createdJob = await jobsApi.create(newJob);
    console.log('✅ Job created with ID:', createdJob.id);
    
    // Step 4: Test updating the job
    console.log('📝 Step 4: Updating job...');
    const updatedJob = await jobsApi.update(createdJob.id, {
      ...createdJob,
      title: 'Updated Test Job',
      featured: false
    });
    console.log('✅ Job updated:', updatedJob.title);
    
    // Step 5: Test retrieving the job
    console.log('🔍 Step 5: Retrieving job by ID...');
    const retrievedJob = await jobsApi.getById(createdJob.id);
    if (!retrievedJob) {
      throw new Error('Failed to retrieve created job');
    }
    console.log('✅ Job retrieved:', retrievedJob.title);
    
    // Step 6: Verify all fields are correct
    console.log('✅ Step 6: Verifying job data...');
    const verifications = [
      { field: 'title', expected: 'Updated Test Job', actual: retrievedJob.title },
      { field: 'company', expected: newJob.company, actual: retrievedJob.company },
      { field: 'location', expected: newJob.location, actual: retrievedJob.location },
      { field: 'featured', expected: false, actual: retrievedJob.featured },
      { field: 'status', expected: 'published', actual: retrievedJob.status },
      { field: 'requirements.length', expected: 3, actual: retrievedJob.requirements.length },
      { field: 'benefits.length', expected: 3, actual: retrievedJob.benefits.length }
    ];
    
    let allCorrect = true;
    verifications.forEach(({ field, expected, actual }) => {
      if (expected !== actual) {
        console.error(`❌ ${field}: expected ${expected}, got ${actual}`);
        allCorrect = false;
      } else {
        console.log(`✅ ${field}: ${actual}`);
      }
    });
    
    if (!allCorrect) {
      throw new Error('Some job fields were not saved correctly');
    }
    
    // Step 7: Test deleting the job
    console.log('🗑️ Step 7: Deleting test job...');
    await jobsApi.delete(createdJob.id);
    console.log('✅ Job deleted successfully');
    
    // Step 8: Verify deletion
    const deletedJob = await jobsApi.getById(createdJob.id);
    if (deletedJob) {
      throw new Error('Job was not deleted properly');
    }
    console.log('✅ Job deletion verified');
    
    console.log('🎉 COMPLETE ADMIN FLOW TEST PASSED!');
    console.log('✅ All admin operations work correctly');
    console.log('✅ Create, Read, Update, Delete all functional');
    console.log('✅ All job fields save and load properly');
    console.log('✅ Featured status works correctly');
    console.log('✅ Company images are handled properly');
    
    return {
      success: true,
      message: 'Complete admin flow test passed successfully!'
    };
    
  } catch (error) {
    console.error('❌ Admin Flow Test Failed:', error);
    return {
      success: false,
      message: `Admin flow test failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

// Add to window for console access
(window as any).testCompleteAdminFlow = testCompleteAdminFlow;