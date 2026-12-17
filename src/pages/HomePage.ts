import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


// Playwright is a SRP Single Response Principal which every page has responsible to create locator and methods
//without dependency with other pages 
// It`s one one-one mapping not mandatory  one page can have one test file . 
// one test file can have multiple pages by using fixtures and destructing

export class HomePage extends BasePage{

  
  // private readonly homePageTitle : Locator ;
   private readonly homePageHeaders : Locator;
   private readonly isLogoutbtnVisible : Locator;
   private readonly searchBox : Locator;
   private readonly clickOnSearchIcon : Locator;

   
   constructor(page: Page){
    
    super(page);
   // this.homePageTitle = page.getByText('My Account', { exact: true }).first();
    this.homePageHeaders = page.getByRole('heading', { level: 2 });
    this.isLogoutbtnVisible = page.getByRole('link', { name: 'Logout' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' }).first();
    this.clickOnSearchIcon = page.locator('#search button'); 

   }

  async getHomePageTitle(): Promise<string>{
    return await this.page.title();

  }


  async getHomePageHeaders() : Promise<string[]>{
        return await this.homePageHeaders.allTextContents();

  }


 async isLogoutBtnVisible() : Promise<boolean>{
     return await this.isLogoutbtnVisible.isVisible();

 }

 
 async doSearch(searchKey : string){

    await this.searchBox.fill(searchKey);
    console.log('SearchKey is :', searchKey);
    await this.clickOnSearchIcon.click();

 }





}