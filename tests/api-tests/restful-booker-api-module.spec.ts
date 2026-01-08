import { expect } from '@playwright/test';
import { test } from '../../fixtures/hooks-fixture';
import apiPathData from '../../data/api-path-data.json';
import restfulBookerApiModuleData from '../../data/restful-booker-api-module-data.json';

// test('API Testing 1', async ({ request }) => {
//   const newIssue = await request.get(`/booking`);
//   expect(newIssue.ok()).toBeTruthy();
//   console.log(await newIssue.json());

//   // expect(await newIssue.json()).toContainEqual(expect.objectContaining({
//   //   'bookingid': 1294
//   // }));
// });

// test('API Testing 2', async ({ request }) => {
//   const newIssue = await request.get(`/booking/1`);
//   expect(newIssue.ok()).toBeTruthy();
//   console.log(await newIssue.json());
// });

test('id - 8 [Restful-Booker > Booking] Verify that the user is able to fetch all the booking IDs using GET API and receive valid response', 
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description: 'https://github.com/microsoft/playwright/issues/23180',
    }
  },
  async ({ request }) => {
    const bookingIdsRes = await request.get(apiPathData.booking_path);
    const bookingIdsJsonRes = await bookingIdsRes.json();
    console.log(bookingIdsJsonRes);
    expect(bookingIdsRes.status()).toBe(200);
    expect(bookingIdsRes.statusText()).toBe('OK');
    expect(bookingIdsRes.ok()).toBeTruthy();
    expect(bookingIdsRes.headers()['content-type']).toBe(restfulBookerApiModuleData['content-type']);
    expect(bookingIdsJsonRes).not.toBeNull();
})