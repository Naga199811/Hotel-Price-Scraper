# Hotel Price Comparison Scraper

Launch Chromium browser 
    ↓
For each of 3 sites ( Agado, Booking.com, MakeMyTrip ):
    → Build URL with: city + dates + 2 adults + 1 infant + 5-star filter
    → Navigate to search results
    → Close popups
    → Wait for hotel cards to load (sites use JavaScript rendering)
    → Extract hotel name, price, rating
    → Keep only 5-star results
    ↓
Compare all prices across all 3 sites
    ↓
Print winner (lowest price) + save results.json


## Objective

Find the lowest hotel listing price for:

- 5-night stay
- 2 adults
- 1 infant
- Highest-rated 5-star hotel
- Currency INR

---

## Technologies

- Node.js
- JavaScript
- Playwright

---

## Installation

```bash
npm install
```

---

## Run Project

```bash
node scraper.js
```

---

## Output

Result saved in:

```bash
output/result.json
```

---

## Notes

- Disable AdBlock extensions
- CAPTCHA-protected websites avoided
- Dynamic future date handling implemented