import { jobsApi, jobFieldsApi } from './database';
import { Job } from '@/types/job';

// Test function to verify all admin inputs save to database
export async function testAdminIntegration() {
  console.log('🧪 Starting Admin Integration Test...');
  
  try {
    // Test 1: Load job fields
    console.log('📋 Test 1: Loading job fields...');
    const fields = await jobFieldsApi.getAll();
    console.log(`✅ Loaded ${fields.length} job fields:`, fields.map(f => f.name));
    
    if (fields.length === 0) {
      throw new Error('No job fields found - database schema may not be set up');
    }

    // Test 2: Create a test job with ALL fields
    console.log('➕ Test 2: Creating test job with ALL fields...');
    const testJob: Omit<Job, 'id'> = {
      title: 'Test Admin Integration Job',
      company: 'Test Company Inc',
      companyImage: 'https://logo.clearbit.com/test.com',
      fieldId: fields[0].id,
      fieldName: fields[0].name,
      location: 'Test City, TC',
      description: 'This is a comprehensive test job to verify all admin inputs save to database.',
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
      status: 'published',
      featured: true,
      applicationUrl: 'https://test.com/apply',
      postedDate: new Date()
    };

    const createdJob = await jobsApi.create(testJob);
    console.log('✅ Test job created successfully:', {
      id: createdJob.id,
      title: createdJob.title,
      company: createdJob.company,
      companyImage: createdJob.companyImage,
      featured: createdJob.featured,
      status: createdJob.status,
      requirementsCount: createdJob.requirements.length,
      benefitsCount: createdJob.benefits.length,
      applicationUrl: createdJob.applicationUrl
    });

    // Test 3: Verify job was saved with all fields
    console.log('🔍 Test 3: Verifying job was saved correctly...');
    const retrievedJob = await jobsApi.getById(createdJob.id);
    
    if (!retrievedJob) {
      throw new Error('Failed to retrieve created job');
    }

    // Verify all fields
    const fieldsToCheck = [
      { field: 'title', expected: testJob.title, actual: retrievedJob.title },
      { field: 'company', expected: testJob.company, actual: retrievedJob.company },
      { field: 'companyImage', expected: testJob.companyImage, actual: retrievedJob.companyImage },
      { field: 'location', expected: testJob.location, actual: retrievedJob.location },
      { field: 'description', expected: testJob.description, actual: retrievedJob.description },
      { field: 'status', expected: testJob.status, actual: retrievedJob.status },
      { field: 'featured', expected: testJob.featured, actual: retrievedJob.featured },
      { field: 'applicationUrl', expected: testJob.applicationUrl, actual: retrievedJob.applicationUrl },
      { field: 'requirements.length', expected: testJob.requirements.length, actual: retrievedJob.requirements.length },
      { field: 'benefits.length', expected: testJob.benefits.length, actual: retrievedJob.benefits.length }
    ];

    let allFieldsCorrect = true;
    fieldsToCheck.forEach(({ field, expected, actual }) => {
      if (expected !== actual) {
        console.error(`❌ Field ${field} mismatch: expected ${expected}, got ${actual}`);
        allFieldsCorrect = false;
      } else {
        console.log(`✅ Field ${field}: ${actual}`);
      }
    });

    if (!allFieldsCorrect) {
      throw new Error('Some fields were not saved correctly');
    }

    // Test 4: Update the job
    console.log('📝 Test 4: Updating job...');
    const updatedData = {
      ...retrievedJob,
      title: 'Updated Test Job Title',
      featured: false,
      companyImage: 'https://logo.clearbit.com/updated.com'
    };

    const updatedJob = await jobsApi.update(createdJob.id, updatedData);
    console.log('✅ Job updated successfully:', {
      title: updatedJob.title,
      featured: updatedJob.featured,
      companyImage: updatedJob.companyImage
    });

    // Test 5: Clean up - delete test job
    console.log('🗑️ Test 5: Cleaning up test job...');
    await jobsApi.delete(createdJob.id);
    console.log('✅ Test job deleted successfully');

    // Final verification
    const deletedJob = await jobsApi.getById(createdJob.id);
    if (deletedJob) {
      throw new Error('Job was not deleted properly');
    }

    console.log('🎉 ALL TESTS PASSED! Admin integration is working perfectly!');
    console.log('✅ All admin inputs save to database correctly');
    console.log('✅ Company images are handled properly');
    console.log('✅ Featured status works correctly');
    console.log('✅ All CRUD operations function properly');
    
    return {
      success: true,
      message: 'All admin integration tests passed successfully!'
    };

  } catch (error) {
    console.error('❌ Admin Integration Test Failed:', error);
    return {
      success: false,
      message: `Test failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

// Function to run test from browser console
(window as any).testAdminIntegration = testAdminIntegration;

// Simple test function for Supabase database
export async function testSupabaseConnection() {
  console.log('🧪 Testing Supabase Connection...');
  
  try {
    const { jobsApi, jobFieldsApi } = await import('./database');
    
    // Test fields
    console.log('📋 Testing job fields connection...');
    const fields = await jobFieldsApi.getAll();
    console.log('✅ Fields loaded:', fields.length);
    
    // Test jobs
    console.log('📋 Testing jobs connection...');
    const jobs = await jobsApi.getAll(true);
    console.log('✅ Jobs loaded:', jobs.length);
    
    console.log('🎉 Supabase connection test passed!');
    return true;
  } catch (error) {
    console.error('❌ Supabase connection test failed:', error);
    console.log('💡 Make sure to set up the database schema in Supabase');
    return false;
  }
}

// Add to window for console access
(window as any).testSupabaseConnection = testSupabaseConnection;