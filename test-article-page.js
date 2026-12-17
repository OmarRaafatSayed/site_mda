// Test if article page loads successfully
const articleId = "cmxq9u0yb0000r5f8dx9c8w6y";
const url = `http://localhost:3000/magazine/${articleId}`;

console.log(`Testing article page: ${url}`);

fetch(url)
  .then(res => {
    console.log(`Status: ${res.status} ${res.statusText}`);
    if (res.ok) {
      console.log("✅ Article page loaded successfully!");
      return res.text();
    } else {
      console.log("❌ Article page failed to load");
      return res.text().then(text => {
        console.log("Response:", text.substring(0, 500));
      });
    }
  })
  .then(html => {
    if (html && html.includes("MDA Magazine")) {
      console.log("✅ Page contains expected title");
    }
  })
  .catch(err => {
    console.error("❌ Error:", err.message);
  });
