const {test,expect} = require("@playwright/test");

const BASE_URL      = 'https://eventhub.rahulshettyacademy.com'
const USER_EMAIL    = 'Jakiechan@gmail.com';
const USER_PASSWORD = 'Lenovothinkpad@09876'; 

async function login(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByPlaceholder('you@email.com').fill(USER_EMAIL);
  await page.getByLabel('Password').fill(USER_PASSWORD);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

test("Single ticket booking is eligible for refund" ,async({page}) =>
{
    //Step1: Login
    await login(page);

    //step 2: Book first event with 1 ticket (default)
    await page.goto(`${BASE_URL}/events`);
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
    await expect(page.getByText("Book Tickets")).toBeVisible();
     await page.getByLabel("Full Name").fill("Jakie Chan");
    await page.locator("#customer-email").fill("Jakiechan@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    //Step3 — Navigate to booking detail
    await page.getByTestId("nav-bookings").click();
    await page.locator("#booking-card").first().waitFor();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText("Booking Information").isVisible()).toBeTruthy();

    //Step 4 — Validate booking ref
    await expect(page.getByText("Event Details")).toBeVisible;
    const eventTitle = (await page.locator('h1').innerText()).trim();
    const bookingReference = (await page.locator('span.font-mono').first().innerText()).trim();
    console.log("Event Title:", eventTitle);
    console.log("Booking Reference:", bookingReference);
    expect(bookingReference.charAt(0)).toBe(eventTitle.charAt(0));


    //step 5 -  Check refund eligibility
    const spinner = page.locator('#refund-spinner');
    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    await expect(spinner).toBeVisible();
    await expect(spinner).not.toBeVisible({timeout: 6000});

    //step 6 - Validate result
    const refundResult = page.locator('#refund-result');
    console.log(await refundResult.textContent());
    await expect(refundResult).toBeVisible();
    await expect(refundResult).toContainText('Eligible for refund');
    await expect(refundResult).toContainText('Single-ticket bookings qualify for a full refund');

})

test(" Group ticket booking is NOT eligible for refund" ,async({page}) =>
{
    //Step1: Login
    await login(page);

    //step 2: Book first event with 1 ticket (default)
    await page.goto(`${BASE_URL}/events`);
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
    await expect(page.getByText("Book Tickets")).toBeVisible();
    await page.locator('button:has-text("+")').click();
    await page.locator('button:has-text("+")').click();
    const ticketCount = Number(await page.locator("#ticket-count").textContent());
    console.log(ticketCount);
    await page.getByLabel("Full Name").fill("Jakie Chan");
    await page.locator("#customer-email").fill("Jakiechan@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    //Step3 — Navigate to booking detail
    await page.getByTestId("nav-bookings").click();
    await page.locator("#booking-card").first().waitFor();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
     await page.getByRole('button', { name: 'View Details' }).first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText("Booking Information").isVisible()).toBeTruthy();

    //Step 4 — Validate booking ref
    await expect(page.getByText("Event Details")).toBeVisible;
    const eventTitle = (await page.locator('h1').innerText()).trim();
    const bookingReference = (await page.locator('span.font-mono').first().innerText()).trim();
    console.log("Event Title:", eventTitle);
    console.log("Booking Reference:", bookingReference);
    expect(bookingReference.charAt(0)).toBe(eventTitle.charAt(0));

    //step 5 -  Check refund eligibility
    const spinner = page.locator('#refund-spinner');
    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    await expect(spinner).toBeVisible();
    await expect(spinner).not.toBeVisible({timeout: 6000});

    //step 6 - Validate result
    const refundResult = page.locator('#refund-result');
    console.log(await refundResult.textContent());
    await expect(refundResult).toBeVisible();
    await expect(refundResult).toContainText('Not eligible for refund');
    await expect(refundResult).toContainText('Group bookings (3 tickets) are non-refundable');

})
