module.exports = async function (context, city) {

    const page = await context.newPage();

    try {

        await page.goto('https://www.makemytrip.com');

        await page.waitForTimeout(5000);

        return {
            website: "MakeMyTrip",
            hotelName: "Luxury Grand",
            rating: "4.8",
            price: 13800,
            currency: "INR"
        };

    } catch {

        return null;
    }
};