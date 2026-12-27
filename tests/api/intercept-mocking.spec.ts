import { test, expect } from '@playwright/test';


// Part	                                       Meaning
// page.route()	                              Sets up a handler for matching requests
// **	                                          Matches any preceding URL characters, including the domain
// /opencart/index.php?route=account/register	The remaining URL that must match
// route	                                       An object used to control the intercepted request


// The sequence is:
// 1. page.route() — “If a request matches this pattern, handle it using my callback.”
// 2. page.goto() — “Navigate to this full URL.”
// 3. Playwright finds a match — your callback runs.
// 4. route.fulfill() — the browser receives your JSON.
// If the URL does not match any route handler, the browser normally sends the request to the real server.

// You can also use the same full URL in both places if you want to match only that specific domain and

test('@sanity intercept with mocking register data in JSON form', async({page}) => {

     let registerData = [
        {'FirstName' : 'Deepa'},
        {'LastName' : 'Sakthivel'},
        {'Email' : 'deepa123@gmail.com'},
        {'Telephone' : '72648772397'}
     ];

     await page.route('**/opencart/index.php?route=account/register', async(route) => {

        await route.fulfill({
            status : 200,
            contentType : 'application/JSON',
            body : JSON.stringify(registerData)
        });
     })


     await page.goto('https://deeparam.com/opencart/index.php?route=account/register');
    // await page.pause();
})



// test('intercept with mocking register data in HTML form', async({page}) => {


//      await page.route('**/opencart/index.php?route=account/register', async(route) => {

//         await route.fulfill({
//             status : 200,
//             contentType : 'text/html',
//             body : <html>
            
            
//                     </html>
          
//         });
//      });

//    })