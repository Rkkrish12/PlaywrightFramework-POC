
import { test, expect} from '../src/fixtures/pageFixtures';



test.beforeEach( async({loginP}) =>{

    await loginP.goToLoginPage();
    await loginP.doLogin(process.env.APP_USERNAME!, process.env.PASSWORD!);
})



test('@sanity verify the search result count test ', async ({homeP, searchresultP, page}) => {

     await homeP.doSearch('samsung');
     let productsCount = await searchresultP.getSearchResultProductsCount();
     console.log('Search Product Count : ', productsCount);
     expect(productsCount).toBe(2);
     //await page.pause();
   

})