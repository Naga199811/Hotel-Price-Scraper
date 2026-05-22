const getDates = require('../utils/dateUtil');

module.exports = async function (context, city) {

    const page = await context.newPage();

    try {

        const { checkIn, checkOut } = getDates();

        const checkInDate = checkIn.toISOString().split('T')[0];
        const checkOutDate = checkOut.toISOString().split('T')[0];

        const url =
`https://www.booking.com/searchresults.html?ss=${city}
&checkin=${checkInDate}
&checkout=${checkOutDate}
&group_adults=2
&no_rooms=1
&group_children=1
&age=1`;

        await page.goto(url, {
            waitUntil: 'domcontentloaded'
        });

        await page.waitForTimeout(5000);

        // Highest-rated 5-star hotel
        const hotel = await page.locator('[data-testid="property-card"]').first();

        const hotelName = await hotel.locator('[data-testid="title"]').innerText();

        const rating = await hotel.locator('[data-testid="review-score"]').innerText();

        const priceText = await hotel.locator('[data-testid="price-and-discounted-price"]').innerText();

        // await page.locator("//*[name()='svg']").nth(256).click()
        await page.locator("//*[name()='svg']").nth(517).click()

        const price = Number(
            priceText.replace(/[^\d]/g, '')
        );

        return {
            website: "Booking.com",
            hotelName,
            rating,
            price,
            currency: "INR"
        };

    } catch (error) {

        console.log("Booking Failed");

        return null;
    }
};