# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment_2_Refund_Eligibility.spec.js >>  Group ticket booking is NOT eligible for refund
- Location: tests\Assignment_2_Refund_Eligibility.spec.js:61:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('event-card').first().getByTestId('book-now-btn')
    - locator resolved to <a href="/events/3" id="book-now-btn" aria-disabled="true" data-testid="book-now-btn" class="↵              px-4 py-2 rounded-lg text-sm font-semibold transition-colors↵              bg-gray-100 text-gray-400 pointer-events-none↵            ">Sold Out</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    50 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
        - img [ref=e7]
        - generic [ref=e9]: EventHub
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]:
          - text: Admin
          - img [ref=e17]
        - generic [ref=e19]:
          - generic "Jakiechan@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e24]:
        - heading "Upcoming Events" [level=1] [ref=e25]
        - paragraph [ref=e26]: Find your next unforgettable experience
      - generic [ref=e28]:
        - textbox "Search events, venues…" [ref=e30]
        - combobox [ref=e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
      - generic [ref=e35]:
        - article [ref=e36]:
          - generic [ref=e37]:
            - img "Dilli Diwali Mela" [ref=e38]
            - generic [ref=e40]: Festival
            - generic [ref=e41]: Featured
            - generic [ref=e43]: SOLD OUT
          - generic [ref=e44]:
            - link "Dilli Diwali Mela" [ref=e45] [cursor=pointer]:
              - /url: /events/3
              - heading "Dilli Diwali Mela" [level=3] [ref=e46]
            - generic [ref=e47]:
              - generic [ref=e48]:
                - img [ref=e49]
                - generic [ref=e51]: Tue, 20 Oct
              - generic [ref=e52]:
                - img [ref=e53]
                - generic [ref=e55]: Pragati Maidan Exhibition Grounds, Delhi
            - generic [ref=e56]:
              - generic [ref=e57]:
                - paragraph [ref=e58]: $300
                - text: SOLD OUT
              - link "Sold Out" [disabled]:
                - /url: /events/3
        - article [ref=e59]:
          - generic [ref=e60]:
            - img "Hollywood Monsoon Night — Los Angeles" [ref=e61]
            - generic [ref=e63]: Concert
            - generic [ref=e64]: Featured
          - generic [ref=e65]:
            - link "Hollywood Monsoon Night — Los Angeles" [ref=e66] [cursor=pointer]:
              - /url: /events/2
              - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e67]
            - generic [ref=e68]:
              - generic [ref=e69]:
                - img [ref=e70]
                - generic [ref=e72]: Sun, 12 Jul
              - generic [ref=e73]:
                - img [ref=e74]
                - generic [ref=e76]: Dome, NSCI SVP Stadium, Worli, Los Angeles
            - generic [ref=e77]:
              - generic [ref=e78]:
                - paragraph [ref=e79]: $2,500
                - generic [ref=e80]: 11 seats available
              - link "Book Now" [ref=e81] [cursor=pointer]:
                - /url: /events/2
        - article [ref=e82]:
          - generic [ref=e83]:
            - img "World Tech Summit" [ref=e84]
            - generic [ref=e86]: Conference
            - generic [ref=e87]: Featured
          - generic [ref=e88]:
            - link "World Tech Summit" [ref=e89] [cursor=pointer]:
              - /url: /events/1
              - heading "World Tech Summit" [level=3] [ref=e90]
            - generic [ref=e91]:
              - generic [ref=e92]:
                - img [ref=e93]
                - generic [ref=e95]: Sat, 18 Apr
              - generic [ref=e96]:
                - img [ref=e97]
                - generic [ref=e99]: Hyderabad, Hitech city, Hyderabad
            - generic [ref=e100]:
              - generic [ref=e101]:
                - paragraph [ref=e102]: $1,500
                - generic [ref=e103]: 8 seats left!
              - link "Book Now" [ref=e104] [cursor=pointer]:
                - /url: /events/1
        - article [ref=e105]:
          - generic [ref=e106]:
            - img [ref=e108]
            - generic [ref=e111]: Conference
          - generic [ref=e112]:
            - link "Holi Event" [ref=e113] [cursor=pointer]:
              - /url: /events/58143
              - heading "Holi Event" [level=3] [ref=e114]
            - generic [ref=e115]:
              - generic [ref=e116]:
                - img [ref=e117]
                - generic [ref=e119]: Mon, 13 Jul
              - generic [ref=e120]:
                - img [ref=e121]
                - generic [ref=e123]: Kondapur, Hyderabad
            - generic [ref=e124]:
              - generic [ref=e125]:
                - paragraph [ref=e126]: $1,000
                - generic [ref=e127]: 4998 seats available
              - link "Book Now" [ref=e128] [cursor=pointer]:
                - /url: /events/58143
      - link "Add New Event" [ref=e130] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=e131]:
          - img [ref=e132]
          - text: Add New Event
  - contentinfo [ref=e134]:
    - generic [ref=e135]:
      - generic [ref=e136]:
        - generic [ref=e137]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e138]
          - paragraph [ref=e139]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e140]:
          - heading "Popular Courses" [level=3] [ref=e141]
          - list [ref=e142]:
            - listitem [ref=e143]:
              - link "Selenium WebDriver with Java" [ref=e144] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e145]:
              - link "Playwright with JavaScript" [ref=e146] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e147]:
              - link "RestAssured API Testing" [ref=e148] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e149]:
              - link "Cypress End-to-End Testing" [ref=e150] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e151]:
              - link "Appium Mobile Testing" [ref=e152] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e153]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e154]
          - paragraph [ref=e155]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e156] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e157]:
          - heading "EventHub Practice App" [level=3] [ref=e158]
          - list [ref=e159]:
            - listitem [ref=e160]:
              - link "Browse Events" [ref=e161] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e162]:
              - link "My Bookings" [ref=e163] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e164]:
              - link "Manage Events" [ref=e165] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e166]:
              - link "API Documentation" [ref=e167] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e168]:
        - paragraph [ref=e169]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e170]:
          - link "rahulshettyacademy.com →" [ref=e171] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e172] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e173]
```

# Test source

```ts
  1   | const {test,expect} = require("@playwright/test");
  2   | 
  3   | const BASE_URL      = 'https://eventhub.rahulshettyacademy.com'
  4   | const USER_EMAIL    = 'Jakiechan@gmail.com';
  5   | const USER_PASSWORD = 'Lenovothinkpad@09876'; 
  6   | 
  7   | async function login(page) {
  8   |   await page.goto(`${BASE_URL}/login`);
  9   |   await page.getByPlaceholder('you@email.com').fill(USER_EMAIL);
  10  |   await page.getByLabel('Password').fill(USER_PASSWORD);
  11  |   await page.locator('#login-btn').click();
  12  |   await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  13  | }
  14  | 
  15  | test("Single ticket booking is eligible for refund" ,async({page}) =>
  16  | {
  17  |     //Step1: Login
  18  |     await login(page);
  19  | 
  20  |     //step 2: Book first event with 1 ticket (default)
  21  |     await page.goto(`${BASE_URL}/events`);
  22  |     await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
  23  |     await expect(page.getByText("Book Tickets")).toBeVisible();
  24  |      await page.getByLabel("Full Name").fill("Jakie Chan");
  25  |     await page.locator("#customer-email").fill("Jakiechan@gmail.com");
  26  |     await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
  27  |     await page.getByRole('button', { name: 'Confirm Booking' }).click();
  28  | 
  29  |     //Step3 — Navigate to booking detail
  30  |     await page.getByTestId("nav-bookings").click();
  31  |     await page.locator("#booking-card").first().waitFor();
  32  |     await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  33  |     await page.getByRole('button', { name: 'View Details' }).first().click();
  34  |     await page.waitForLoadState('networkidle');
  35  |     await expect(page.getByText("Booking Information").isVisible()).toBeTruthy();
  36  | 
  37  |     //Step 4 — Validate booking ref
  38  |     await expect(page.getByText("Event Details")).toBeVisible;
  39  |     const eventTitle = (await page.locator('h1').innerText()).trim();
  40  |     const bookingReference = (await page.locator('span.font-mono').first().innerText()).trim();
  41  |     console.log("Event Title:", eventTitle);
  42  |     console.log("Booking Reference:", bookingReference);
  43  |     expect(bookingReference.charAt(0)).toBe(eventTitle.charAt(0));
  44  | 
  45  | 
  46  |     //step 5 -  Check refund eligibility
  47  |     const spinner = page.locator('#refund-spinner');
  48  |     await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
  49  |     await expect(spinner).toBeVisible();
  50  |     await expect(spinner).not.toBeVisible({timeout: 6000});
  51  | 
  52  |     //step 6 - Validate result
  53  |     const refundResult = page.locator('#refund-result');
  54  |     console.log(await refundResult.textContent());
  55  |     await expect(refundResult).toBeVisible();
  56  |     await expect(refundResult).toContainText('Eligible for refund');
  57  |     await expect(refundResult).toContainText('Single-ticket bookings qualify for a full refund');
  58  | 
  59  | })
  60  | 
  61  | test(" Group ticket booking is NOT eligible for refund" ,async({page}) =>
  62  | {
  63  |     //Step1: Login
  64  |     await login(page);
  65  | 
  66  |     //step 2: Book first event with 1 ticket (default)
  67  |     await page.goto(`${BASE_URL}/events`);
> 68  |     await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
      |                                                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  69  |     await expect(page.getByText("Book Tickets")).toBeVisible();
  70  |     await page.locator('button:has-text("+")').click();
  71  |     await page.locator('button:has-text("+")').click();
  72  |     const ticketCount = Number(await page.locator("#ticket-count").textContent());
  73  |     console.log(ticketCount);
  74  |     await page.getByLabel("Full Name").fill("Jakie Chan");
  75  |     await page.locator("#customer-email").fill("Jakiechan@gmail.com");
  76  |     await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
  77  |     await page.getByRole('button', { name: 'Confirm Booking' }).click();
  78  | 
  79  |     //Step3 — Navigate to booking detail
  80  |     await page.getByTestId("nav-bookings").click();
  81  |     await page.locator("#booking-card").first().waitFor();
  82  |     await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  83  |      await page.getByRole('button', { name: 'View Details' }).first().click();
  84  |     await page.waitForLoadState('networkidle');
  85  |     await expect(page.getByText("Booking Information").isVisible()).toBeTruthy();
  86  | 
  87  |     //Step 4 — Validate booking ref
  88  |     await expect(page.getByText("Event Details")).toBeVisible;
  89  |     const eventTitle = (await page.locator('h1').innerText()).trim();
  90  |     const bookingReference = (await page.locator('span.font-mono').first().innerText()).trim();
  91  |     console.log("Event Title:", eventTitle);
  92  |     console.log("Booking Reference:", bookingReference);
  93  |     expect(bookingReference.charAt(0)).toBe(eventTitle.charAt(0));
  94  | 
  95  |     //step 5 -  Check refund eligibility
  96  |     const spinner = page.locator('#refund-spinner');
  97  |     await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
  98  |     await expect(spinner).toBeVisible();
  99  |     await expect(spinner).not.toBeVisible({timeout: 6000});
  100 | 
  101 |     //step 6 - Validate result
  102 |     const refundResult = page.locator('#refund-result');
  103 |     console.log(await refundResult.textContent());
  104 |     await expect(refundResult).toBeVisible();
  105 |     await expect(refundResult).toContainText('Not eligible for refund');
  106 |     await expect(refundResult).toContainText('Group bookings (3 tickets) are non-refundable');
  107 | 
  108 | })
  109 | 
```