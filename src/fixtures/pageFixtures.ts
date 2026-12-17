// Fixtures is maintain the repository or collection of all page objects
// when playwright executes each tests , those pages will supply to the test file


// inbuildFixtures (test => @playwright/test )has page, browser, browserContext, apirequest which all coming from @playwright/test runner
// customeFixtures are contains only the page objects which helps to create page objects and supply to test class while execution.
// when 



import {test as baseTest} from '@playwright/test'; // baseTest is the alias of test , we are not changing anything
                                                    // from the original test. juz create the alias and add our pages by extends the baseTest 
                                                    // which inherits the original test fixtures along with custom fixtures 
import { BasePage } from '../pages/BasePage';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { SearchResultPage } from '../pages/SearchResultPage';
import { ProductInfoPage } from '../pages/ProductInfoPage';



type pageFixtures = { // used typescript 

   baseP : BasePage; // juz define the pages that what are the Fixtures 
   loginP : LoginPage;
   homeP : HomePage;
   searchresultP : SearchResultPage;
   productinfoP : ProductInfoPage;

};

// extend the playwright test: using baseTest.extend: inheritance
export let test = baseTest.extend<pageFixtures>({ // here extending the baseTest by adding all the pageFixtures along with existing page fixtures
    
   baseP : async({page}, use) => { // use method is given by playwright which is default export internally done by playwright
                                    // should not use the inside the curly braces.
                                    // page is external import and export this should be used inside the curly braces
    let basePage = new BasePage(page);
    use(basePage);

  },

  loginP : async({page} , use) => {
   let loginPage = new LoginPage(page);
   use(loginPage);

  },

  homeP : async({page} , use) => {
    let homePage = new HomePage(page);
    use(homePage); 

  },

  searchresultP : async({page} , use) => {
    let searchResultPage = new SearchResultPage(page);
    use(searchResultPage);
  },

  productinfoP : async({page}, use) => {

    let productInfoPage = new ProductInfoPage(page);
    use(productInfoPage);
  }
})


export {expect} from '@playwright/test'; // since we need to import all in one package , export the expect i


