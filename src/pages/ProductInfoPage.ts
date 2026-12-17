import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class ProductInfoPage extends BasePage{

     private readonly productHeader : Locator;
     private readonly productImagesCount : Locator;
     private readonly productMetaData : Locator;
     private readonly productPricing :Locator;
     private productInfoMap : Map<string, string|number>; //  key = string
                                                          // value = string | number here value can be string or number


     // initialization 
     constructor(page: Page){
          super(page);
          this.productHeader = page.getByRole('heading', { level: 1 });
          this.productImagesCount = page.locator('div#content li img');
          this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li');
          this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li') ;
          this.productInfoMap = new Map<string, string | number>

     }

     
     async getProductHeader(): Promise<string> {
          return await this.productHeader.innerText();

     }


     async getProductImageCount(): Promise<number>{

          await this.productImagesCount.first().waitFor({state: "visible"});
          return await this.productImagesCount.count();
     }


     
    async getProductPageInfo(){

       this.productInfoMap.set('ProductHeader', await this.getProductHeader());
       this.productInfoMap.set('ProductImageCount',await this.getProductImageCount());
       await this.getProductMetaData();
       await this.getProductPriceData();
       return this.productInfoMap;  

    }




//      Brand: Apple
// Product Code: Product 18
// Reward Points: 800
// Availability: Out Of Stock
     private async getProductMetaData() : Promise<void>{

      let productAll =   await this.productMetaData.allInnerTexts();
      for(let products of productAll){

          let productArray = products.split(":");
          let productKey = productArray[0].trim();
          let productValue = productArray[1].trim();
          this.productInfoMap.set(productKey,productValue); 

      }

     }


     
     private async getProductPriceData(): Promise<void>{
          
          let priceData = await this.productPricing.allInnerTexts();
          let productPrice = priceData[0].trim();
          let exTaxPrice = priceData[1].split(":")[1].trim();
          this.productInfoMap.set("Product Price: ", productPrice);
          this.productInfoMap.set("EX tax price: ", exTaxPrice);
           
      }

}