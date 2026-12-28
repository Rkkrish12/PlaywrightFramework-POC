//    intercept -> catch/capture the browser network requests and log them
//    **/* -> wildcard pattern for URL`s

import { test, expect } from '@playwright/test';


test('@regression interecpt and log the network requests', async({page}) => {

    await page.route('**/*', async(route) => { // **/* capture all the network requests and store them into route
        console.log(route.request().method(), route.request().url());
        console.log('Route request is :', route.request());
        await route.continue(); // continue to capture the URL`s

    })

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', {
        waitUntil : "domcontentloaded",
        timeout: 45000
    });
    console.log("Title f the page : ", await page.title());

    await expect(page).toHaveTitle(/Register Account/);
})
