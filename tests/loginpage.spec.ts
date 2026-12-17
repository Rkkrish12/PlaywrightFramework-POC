

import test, { expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { HomePage } from "../src/pages/HomePage";


let loginPage : LoginPage;
let homePage : HomePage


test.beforeEach(async({page}) => {  
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage = new HomePage(page);

})

test.skip('login page title test', async() => { // Since we already destructured in beforeEach method, 
// no need to destructure the page in every test method


    let pageTitle = await loginPage.getPageTitle();
    console.log('Login page Title is', pageTitle);
    expect(pageTitle).toBe("Account Login");

    
})



test.skip('check forgottonPasswordlink visible test ', async()=>{
    let isForgottonPasswoedVisible = await loginPage.checkForgottonPasswordLink();
    expect(isForgottonPasswoedVisible).toBeTruthy();
})


test.skip('do Login test', async() => {

    await loginPage.doLogin('pwapril@pw.com', 'pw123');
    expect(await homePage.getHomePageTitle()).toBe('My Account');

})