const { chromium } = require('playwright');

const bookingSite = require('./sites/booking');
const agodaSite = require('./sites/agoda');
const mmtSite = require('./sites/makemytrip');

const fs = require('fs');

(async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();

    const city = "Chennai";

    const results = [];

    // Run all scrapers
    results.push(await bookingSite(context, city));
    results.push(await agodaSite(context, city));
    results.push(await mmtSite(context, city));

    // Remove failed sites
    const validResults = results.filter(r => r !== null);

    // Find lowest price
    validResults.sort((a, b) => a.price - b.price);

    const lowest = validResults[0];

    console.log("\n========= FINAL RESULT =========\n");

    console.log(lowest);

    fs.writeFileSync(
        './output/result.json',
        JSON.stringify(lowest, null, 2)
    );

    await browser.close();

})();