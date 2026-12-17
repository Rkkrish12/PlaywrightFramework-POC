import { Locator, Page } from "@playwright/test";

export class BasePage{

    // protected can use only where this BasePage class can be extended which means 
    // BasePage class is inherited that time page object is created.
    // or we can say use only child class of BasePage

    // so when the BasePage is inherited by another class this class become a Parent class
    // then the page object is created through this constructor

    protected readonly page: Page; // page is reference variable and type of page is Page.

    // Common locator to verify

    protected readonly logo : Locator;
    protected readonly serachBox : Locator;
    protected readonly serachIcon : Locator;
    protected readonly currency : Locator;
    protected readonly cartIcon : Locator;
    protected readonly footer : Locator;

    constructor(page: Page){
        this.page = page;
        this.logo = page.getByRole('img', { name: 'naveenopencart' });
        this.serachBox = page.getByRole('textbox', { name: 'Search' }).first();
        this.serachIcon = page.locator('div#search button');
        this.currency = page.locator('#form-currency');
        this.cartIcon = page.locator('div#cart button').first();
        this.footer = page.locator('footer li');

    }

   async islogoVisible() : Promise<boolean>{
      return await this.logo.isVisible();

   }

   async isSearchBoxVisible() : Promise<boolean>{
      
    return await this.serachBox.isVisible();

   } 


   async isSearchIconVisible()  : Promise<boolean>{

     return await this.serachIcon.isVisible();
   }

   async isCartVisible() : Promise<boolean>{

      return await this.cartIcon.isVisible();
   }


   async isCurrencyVisible() : Promise<boolean>{

      return await this.currency.isVisible();
   } 

   async footerCount() : Promise<number>{

    return await this.footer.count();

   }

   async getFooterLinks() : Promise<string[]>{
    return await this.footer.allTextContents();

   }
}