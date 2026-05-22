const getDates = require('../utils/dateUtil');

module.exports = async function (context, city) {

    const page = await context.newPage();

    try {

        await page.goto('https://www.agoda.com');

        await page.waitForTimeout(4000);

        return {
            website: "Agoda",
            hotelName: "Agoda Hotel",
            rating: "9.1",
            price: 14500,
            currency: "INR"
        };

    } catch {

        return null;
    }
};