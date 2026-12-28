
import { test, expect } from '../src/fixtures/authfixtures';
import { CSVHelper } from '../src/utils/CsvHelper';


// test.beforeEach(async({loginP,page}) => {
  
//     await loginP.goToLoginPage();
//     await loginP.doLogin(process.env.APP_USERNAME!, process.env.PASSWORD!);
  
// })

test.beforeEach(async ({  page }) => {

    await page.goto(
        'opencart/index.php?route=account/account',
        {
            waitUntil: 'domcontentloaded'
        }
    );

    await expect(page).toHaveTitle('My Account');

});


let productData = CSVHelper.readCSV('src/testdata/productdata.csv');
for(let row of productData){ 
test(`@sanity Verify Product Header test ${row.searchKey} - ${row.selectProduct}`, async({homeP, searchresultP, productinfoP}) =>{

    await homeP.doSearch(row.searchKey);
    await searchresultP.doClickOnProductLink(row.selectProduct);
    let productHeader = await productinfoP.getProductHeader();
    console.log('Product Header: ', productHeader);
    expect(productHeader).toBe(row.productHeader);
})
}


let proddata = CSVHelper.readCSV('src/testdata/productdata.csv');
for(let row of proddata){
test(`@regression verify Product Count test - ${row.searchKey} , ${row.selectProduct}` , async({homeP, searchresultP, productinfoP}) => {

    await homeP.doSearch(row.searchKey);
    await searchresultP.doClickOnProductLink(row.selectProduct);
    let actualProductCount = await productinfoP.getProductImageCount();
    console.log('Product Count is :' , actualProductCount);
    expect(actualProductCount).toBe(Number(row.productCount));
})
}

test('@regression Verify the Product Info test', async({homeP,searchresultP,productinfoP}) =>{

  await homeP.doSearch('macbook');
  await searchresultP.doClickOnProductLink('Macbook Pro');
  let productInfo = await productinfoP.getProductPageInfo();
  console.log("Product MetaData: ", productInfo);
  expect(productInfo.get('ProductHeader')).toBe('MacBook Pro');
  expect(productInfo.get('ProductImageCount')).toBe(4);
  expect(productInfo.get('Brand')).toBe('Apple');
  expect(productInfo.get('Product Code')).toBe('Product 18');
  expect(productInfo.get('Reward Points')).toBe('800');
  expect(productInfo.get('Availability')).toBe('Out Of Stock');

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