import {test, expect} from '../src/fixtures/pageFixtures';



test.beforeEach(async({loginP,page}) => {
  
    await loginP.goToLoginPage();
    await loginP.doLogin(process.env.APP_USERNAME!, process.env.PASSWORD!);
    await page.waitForTimeout(2000);
  

})


test('HomePage title test', async({homeP}) => {

   const title = await homeP.getHomePageTitle();
   console.log('HomePage Title is :' , title);
   expect(title).toBe('My Account');

})


test('HomePage Heasders are visible test', async({homeP}) => {

    const headers = await homeP.getHomePageHeaders();
    console.log('HomePage Headers :' , headers);
    expect(headers).toHaveLength(4);
    expect.soft(headers).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
]);
})

test('Logout link visible test', async({homeP})=> {

    const isLogoutvisible = await homeP.isLogoutBtnVisible();
    expect(isLogoutvisible).toBeTruthy();
})


test('verify the logo test', async({baseP}) => {
    let isLogoVisible = await baseP.islogoVisible();
    expect(isLogoVisible).toBeTruthy();
});

test('verify the SearchBox test', async({baseP}) => {
    let isSearchBoxVisible = await baseP.isSearchBoxVisible();
    expect(isSearchBoxVisible).toBeTruthy();
});

test('verify the SearchIcon test', async({baseP}) => {
    let isSearchIconVisible = await baseP.isSearchIconVisible();
    expect(isSearchIconVisible).toBeTruthy();
});

test('verify the Currency test', async({baseP}) => {
    let isCurrencyVisible = await baseP.isCurrencyVisible();
    expect(isCurrencyVisible).toBeTruthy();
});

test('verify the cart test', async({baseP}) => {
    let isCartoVisible = await baseP.isCartVisible();
    expect(isCartoVisible).toBeTruthy();
});

test('verify the footer test', async({baseP}) => {
    let footCount = await baseP.footerCount();
    expect(footCount).toBe(15);
});