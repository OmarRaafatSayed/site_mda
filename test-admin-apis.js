// Run this in browser console at http://localhost:3000/admin after login

console.log('🧪 Testing Admin Dashboard APIs...\n');

const tests = [
  { name: 'Stats API', url: '/api/admin/stats' },
  { name: 'Programs API', url: '/api/admin/programs' },
  { name: 'News API', url: '/api/admin/news' },
  { name: 'Team API', url: '/api/admin/team' },
  { name: 'Sections API', url: '/api/admin/sections' },
  { name: 'Settings API', url: '/api/admin/settings' },
];

async function runTests() {
  for (const test of tests) {
    try {
      const response = await fetch(test.url);
      const data = await response.json();
      
      if (response.ok) {
        console.log(`✅ ${test.name}: OK (${response.status})`);
        console.log(`   Data count: ${Array.isArray(data) ? data.length : 'N/A'}`);
      } else {
        console.error(`❌ ${test.name}: ${response.status} - ${data.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error(`❌ ${test.name}: ${error.message}`);
    }
  }
  
  console.log('\n📊 Test Complete');
}

runTests();
