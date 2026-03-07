const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.error('PAGE ERROR:', error));

  try {
    await page.goto('http://localhost:5177', { timeout: 10000 });
    await page.waitForTimeout(2000); 
  } catch(e) {
    console.log('Timeout or error loading', e.message);
  }
  
  const content = await page.content();
  console.log("HTML CONTENT:", content.substring(0, 500));
  
  await browser.close();
})();
