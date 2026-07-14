const {test,expect} = require("@playwright/test");
const { assert } = require("node:console");
const { text } = require('node:stream/consumers');

test("Full Booking Flow with Event Creation" ,async({page}) =>
{
    //step1
    const base_url ='https://eventhub.rahulshettyacademy.com';
    await page.goto(base_url);
    await page.getByPlaceholder("you@email.com").fill('Jakiechan@gmail.com');
    await page.getByLabel("password").fill('Lenovothinkpad@09876');
    await page.locator("#login-btn").click();
    await expect(page.getByRole("link",{name:'Browse Events →'}).isVisible()).toBeTruthy();

    //step2
    await page.getByTestId('nav-events').click();
    await page.getByRole("link",{name:'Add New Event'}).click();
    const title = 'Holi Event';
    await page.locator("#event-title-input").fill(title);
    await page.getByPlaceholder("Describe the event…").fill("Holi is a festival of colors");
    await page.getByLabel("city").fill("Hyderabad");
    await page.getByLabel("venue").fill("Kondapur");
    function futureDateValue(days = 1)
    {
        const date = new Date();
        date.setDate(date.getDate() + days);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${year}-${month}-${day}T21:20`;
    }
    await page.getByLabel("Event Date & Time").fill(futureDateValue(7));
     const dateTime = page.getByLabel("Event Date & Time");
    await page.getByLabel("price ($)").fill("1000");
    await page.getByLabel("Total Seats").fill("5000");
    await page.locator("#add-event-btn").click();
    await expect(page.getByText("Event created!").isVisible()).toBeTruthy();

    //step3
    await page.getByTestId('nav-events').click();
    await page.locator("#event-card").first().waitFor();
    const allEvents = await page.getByTestId('event-card');
    const count = await allEvents.count();
    // const firstEvent =await allEvents.nth(0).getByRole("link").nth(0).textContent();
    // console.log(firstEvent);
    // const firstEventSeatBooking = await  page.getByTestId('event-card').nth(0).getByText("seat").textContent();
    // console.log(firstEventSeatBooking);
    let seatsText;
     for(let i=0;i< count;i++)
    {
       if(await allEvents.nth(i).getByRole("link").nth(0).textContent() === title)
       {
            const eve = await allEvents.nth(i).getByRole("link").nth(0).textContent()
            console.log(eve);
            seatsText =await page.getByTestId('event-card').nth(i).getByText("seat").textContent();
            await allEvents.nth(i).getByRole("link").nth(1).click();
            break;
       }
       
    }
    const seatsBeforeBooking = parseInt(seatsText);
    console.log(seatsBeforeBooking);
    await expect(page.getByText("Book Tickets")).toBeVisible();
    const ticketCount = Number(await page.locator("#ticket-count").textContent());
    expect(ticketCount).toBe(1);
    console.log(ticketCount);
    await page.getByLabel("Full Name").fill("Jakie Chan");
    await page.locator("#customer-email").fill("Jakiechan@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    //step6
    await expect(page.getByText("Booking Confirmed! 🎉").isVisible()).toBeTruthy();
    const booking_ref= await page.locator(".booking-ref").textContent();
    console.log(booking_ref);

    //step 7
    await page.getByTestId("nav-bookings").click();
    await page.locator("#booking-card").first().waitFor();
    await expect(page).toHaveURL(`${base_url}/bookings`);
    console.log(await page.url());
    const allBooking = await page.locator("#booking-card");
    const allBookingCount = allBooking.count();
    for(let i=0;i<allBookingCount;i++)
    {
        if(await allBooking.nth(i).locator("booking-ref").textContent()===booking_ref)
        {
           await expect(allBooking.nth(i)).toBeVisible();
           const ref = await page.allBooking.nth(i).locator("booking-ref").textContent();
           console.log(ref);
           await expect(allBooking.nth(i).locator("booking-ref").textContent()).toEqual(booking_ref);
           break;

        }
    }

    //step8
    await page.getByTestId('nav-events').click();
    await page.locator("#event-card").first().waitFor();
     let seatsTextafterbooking;
     for(let i=0;i< count;i++)
    {
       if(await allEvents.nth(i).getByRole("link").nth(0).textContent()===title)
       {
            const eve = await allEvents.nth(i).getByRole("link").nth(0).textContent()
            console.log("After seat booking");
            console.log(eve);
            seatsTextafterbooking =await page.getByTestId('event-card').nth(i).getByText("seat").textContent();
            break;
       }
       
    }
     const seatsAfterBooking = parseInt(seatsTextafterbooking);
    console.log(seatsAfterBooking);
    console.log(seatsBeforeBooking-seatsAfterBooking);
    expect(seatsBeforeBooking - seatsAfterBooking).toBe(1);

})