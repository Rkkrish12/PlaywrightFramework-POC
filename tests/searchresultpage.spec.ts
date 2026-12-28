import {test, expect} from '../src/fixtures/authfixtures';


// test.beforeEach(async({loginP, homeP})=>{
//     await loginP.goToLoginPage();
//     await loginP.doLogin(process.env.APP_USERNAME!,process.env.PASSWORD!);
//     await homeP.doSearch('macbook'); 

// })

test.beforeEach(async ({ page, homeP }) => {

    await page.goto(
        'opencart/index.php?route=account/account',
        {
            waitUntil: 'domcontentloaded'
        }
    );

    await expect(page).toHaveTitle('My Account');

    // Search for macbook
    await homeP.doSearch('macbook');

    // Verify navigation to search results
    await expect(page).toHaveURL(/route=product\/search/);

});

test('@sanity verify the header after landing on product page test', async({homeP, searchresultP}) => {

   // await homeP.doSearch('samsang')
    let resultHeader = await searchresultP.getResultPageHeader('macbook');
    console.log('Result Page Header is : ', resultHeader);
    expect(resultHeader).toBe('Search - macbook');
})


test('@sanity verify the product count test', async({searchresultP}) =>{

    let productCount = await searchresultP.getSearchResultProductsCount();
    console.log('Product Count : ', productCount);
    expect(productCount).toBe(3);

})


test('@smoke click the product link test', async({searchresultP, page}) => {

    await searchresultP.doClickOnProductLink('MacBook Pro');
   
    let productPageTitle = await page.title();
    console.log('Product Page Title : ', productPageTitle);
    expect(productPageTitle).toBe('MacBook Pro')
})


test('@smoke verify the product header', async({searchresultP,productinfoP, page}) => {


    await searchresultP.doClickOnProductLink('MacBook Pro');
     let productPageTitle = await page.title();
     console.log('Actual Product Page title: ' , productPageTitle);
     expect(productPageTitle).toBe('MacBook Pro');


})


// common verification 

test('@smoke verify the logo test', async({baseP}) => {
    let isLogoVisible = await baseP.islogoVisible();
    expect(isLogoVisible).toBeTruthy();
});


test('@smoke verify the SearchBox test', async({baseP}) => {
    let isSearchBoxVisible = await baseP.isSearchBoxVisible();
    expect(isSearchBoxVisible).toBeTruthy();
});

test('@smoke verify the SearchIcon test', async({baseP}) => {
    let isSearchIconVisible = await baseP.isSearchIconVisible();
    expect(isSearchIconVisible).toBeTruthy();
});

test('@smoke verify the Currency test', async({baseP}) => {
    let isCurrencyVisible = await baseP.isCurrencyVisible();
    expect(isCurrencyVisible).toBeTruthy();
});

test('@smoke verify the cart test', async({baseP}) => {
    let isCartoVisible = await baseP.isCartVisible();
    expect(isCartoVisible).toBeTruthy();
});

test('@smoke verify the footer test', async({baseP}) => {
    let footCount = await baseP.footerCount();
    expect(footCount).toBe(15);
});