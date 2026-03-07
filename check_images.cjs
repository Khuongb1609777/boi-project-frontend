const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    const failedImages = [];
    page.on('response', response => {
        const url = response.url();
        if (url.includes('unsplash.com') && response.status() >= 400) {
            failedImages.push({ url, status: response.status() });
        }
    });

    try {
        await page.goto('http://localhost:5177', { waitUntil: 'networkidle' });
    } catch (e) {
        console.log('Error loading page:', e.message);
    }

    console.log("FAILED IMAGES:", JSON.stringify(failedImages, null, 2));

    await browser.close();
})();
