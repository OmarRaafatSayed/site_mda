// Test all main pages
const pages = [
  { name: "Homepage", url: "http://localhost:3000" },
  { name: "Admin Dashboard", url: "http://localhost:3000/admin" },
  { name: "Magazine List", url: "http://localhost:3000/magazine" },
  { name: "Article Page", url: "http://localhost:3000/magazine/cmxq9u0yb0000r5f8dx9c8w6y" },
];

async function testPage(page) {
  try {
    const res = await fetch(page.url);
    const status = res.status;
    const statusText = res.statusText;
    
    if (status === 200) {
      console.log(`✅ ${page.name}: ${status} ${statusText}`);
      return true;
    } else {
      console.log(`❌ ${page.name}: ${status} ${statusText}`);
      return false;
    }
  } catch (err) {
    console.log(`❌ ${page.name}: ${err.message}`);
    return false;
  }
}

async function testAll() {
  console.log("Testing all pages...\n");
  
  const results = await Promise.all(pages.map(testPage));
  const passedCount = results.filter(r => r).length;
  
  console.log(`\n${passedCount}/${pages.length} pages working correctly`);
  
  if (passedCount === pages.length) {
    console.log("\n🎉 All systems operational!");
  } else {
    console.log("\n⚠️  Some pages need attention");
  }
}

testAll();
