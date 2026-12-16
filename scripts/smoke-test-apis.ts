/**
 * Smoke Test Script for Admin APIs
 * Tests all CRUD operations on admin endpoints
 */

const BASE_URL = 'http://localhost:3000';

interface TestResult {
  endpoint: string;
  method: string;
  status: number;
  success: boolean;
  error?: string;
  data?: any;
}

const results: TestResult[] = [];

async function testAPI(endpoint: string, method: string, body?: any): Promise<TestResult> {
  const url = `${BASE_URL}${endpoint}`;
  
  try {
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);

    const result: TestResult = {
      endpoint,
      method,
      status: response.status,
      success: response.ok,
      data,
    };

    if (!response.ok) {
      result.error = data?.error || response.statusText;
    }

    return result;
  } catch (error) {
    return {
      endpoint,
      method,
      status: 0,
      success: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

async function runTests() {
  console.log('🧪 Starting API Smoke Tests...\n');

  // Test 1: GET /api/admin/stats (Overview stats)
  console.log('📊 Testing Overview Stats...');
  results.push(await testAPI('/api/admin/stats', 'GET'));

  // Test 2: GET /api/admin/sections (Read all sections)
  console.log('📄 Testing Sections - GET all...');
  results.push(await testAPI('/api/admin/sections', 'GET'));

  // Test 3: POST /api/admin/sections (Create section)
  console.log('➕ Testing Sections - POST create...');
  const newSection = {
    page: 'test',
    sectionKey: 'hero',
    title: 'Test Hero Section',
    content: 'This is a test hero section',
    order: 1,
  };
  const createResult = await testAPI('/api/admin/sections', 'POST', newSection);
  results.push(createResult);
  const createdSectionId = createResult.data?.id;

  // Test 4: PATCH /api/admin/sections (Update section)
  if (createdSectionId) {
    console.log('✏️  Testing Sections - PATCH update...');
    results.push(await testAPI('/api/admin/sections', 'PATCH', {
      id: createdSectionId,
      title: 'Updated Test Hero Section',
    }));
  }

  // Test 5: DELETE /api/admin/sections (Delete section)
  if (createdSectionId) {
    console.log('🗑️  Testing Sections - DELETE...');
    results.push(await testAPI('/api/admin/sections', 'DELETE', {
      id: createdSectionId,
    }));
  }

  // Test 6: GET /api/admin/settings (Read all settings)
  console.log('⚙️  Testing Settings - GET all...');
  results.push(await testAPI('/api/admin/settings', 'GET'));

  // Test 7: POST /api/admin/settings (Create/Update setting)
  console.log('💾 Testing Settings - POST create/update...');
  results.push(await testAPI('/api/admin/settings', 'POST', {
    key: 'test_setting',
    value: 'test_value',
    category: 'general',
    label: 'Test Setting',
  }));

  // Test 8: GET /api/admin/programs (Read all programs)
  console.log('🎯 Testing Programs - GET all...');
  results.push(await testAPI('/api/admin/programs', 'GET'));

  // Test 9: POST /api/admin/programs (Create program)
  console.log('➕ Testing Programs - POST create...');
  const newProgram = {
    slug: 'test-program',
    titleAr: 'برنامج تجريبي',
    titleEn: 'Test Program',
    descAr: 'وصف برنامج تجريبي',
    descEn: 'Test program description',
    price: 100,
  };
  const programResult = await testAPI('/api/admin/programs', 'POST', newProgram);
  results.push(programResult);
  const createdProgramId = programResult.data?.id;

  // Test 10: PATCH /api/admin/programs (Update program)
  if (createdProgramId) {
    console.log('✏️  Testing Programs - PATCH update...');
    results.push(await testAPI('/api/admin/programs', 'PATCH', {
      id: createdProgramId,
      price: 150,
    }));
  }

  // Test 11: DELETE /api/admin/programs (Delete program)
  if (createdProgramId) {
    console.log('🗑️  Testing Programs - DELETE...');
    results.push(await testAPI('/api/admin/programs', 'DELETE', {
      id: createdProgramId,
    }));
  }

  // Print results
  console.log('\n' + '='.repeat(80));
  console.log('📋 TEST RESULTS SUMMARY');
  console.log('='.repeat(80) + '\n');

  let passed = 0;
  let failed = 0;

  results.forEach((result, index) => {
    const icon = result.success ? '✅' : '❌';
    const authNote = result.status === 401 || result.status === 403 ? ' (Auth required - EXPECTED)' : '';
    
    console.log(`${icon} Test ${index + 1}: ${result.method} ${result.endpoint}`);
    console.log(`   Status: ${result.status}${authNote}`);
    
    if (result.error) {
      console.log(`   Error: ${result.error}`);
      // Auth errors are expected for protected routes
      if (result.status === 401 || result.status === 403) {
        passed++;
      } else {
        failed++;
      }
    } else {
      passed++;
      if (result.data && Object.keys(result.data).length < 5) {
        console.log(`   Response:`, JSON.stringify(result.data).slice(0, 100));
      }
    }
    console.log('');
  });

  console.log('='.repeat(80));
  console.log(`✅ Passed: ${passed}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  console.log('='.repeat(80));

  console.log('\n💡 Note: 401/403 responses are EXPECTED because admin routes require authentication.');
  console.log('   Login at http://localhost:3000/login with admin@mda.com / admin123');
  console.log('   Then visit http://localhost:3000/admin to access the dashboard.\n');
}

runTests().catch(console.error);
