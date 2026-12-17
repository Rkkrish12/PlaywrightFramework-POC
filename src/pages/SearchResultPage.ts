import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class SearchResultPage extends BasePage{

   
    private readonly searchResultProducts : Locator;
  

    constructor(page: Page){
       super(page);
       this.searchResultProducts = page.locator('div.product-layout');
        
    }
    
    // action
    async getSearchResultProductsCount(): Promise<number>{
        return await this.searchResultProducts.count();
    }


    async getResultPageHeader(searchKey : string) : Promise<string | null>{
        return await this.page.getByRole('heading', { level: 1 }).textContent();
    }

    
    async doClickOnProductLink(productName: string) : Promise<void>{

      await this.page.getByRole('link', { name: productName }).first().click();

    } 

    



}