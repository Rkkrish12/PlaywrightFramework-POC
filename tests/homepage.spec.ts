import test, { expect } from "@playwright/test";
import { HomePage } from "../src/pages/HomePage";
import { LoginPage } from "../src/pages/LoginPage"

import * as allure from "allure-js-commons";


let loginPage: LoginPage;
let homePage : HomePage;

test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin('pwapril@pw.com', 'pw123');
    homePage = new HomePage(page);

})


test.skip('HomePage title test', async({page}) => {

    
   const title = await homePage.getHomePageTitle();
   console.log('HomePage Title is :' , title);
   expect(title).toBe('My Account');

})


test.skip('HomePage Heasders are visible test', async({page}) => {

    const headers = await homePage.getHomePageHeaders();
    console.log('HomePage Headers :' , headers);
    expect(headers).toHaveLength(4);
    expect.soft(headers).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
]);
})

test.skip('Logout link visible test', async({page})=> {

    const isLogoutvisible = await homePage.isLogoutBtnVisible();
    expect(isLogoutvisible).toBeTruthy();
})