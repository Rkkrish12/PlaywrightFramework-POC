import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


// Example :
 // test('login page', async({page})){ page is Playwright browser tab/page
     // const loginPage = new LoginPage(page);
 //}

// super(page) calls the constructor of BasePage.

// It passes the same Playwright page reference to the parent constructor.

// Constructor execution flow

// new LoginPage(page)

// Creates a LoginPage instance

// LoginPage constructor(page)

// Receives the existing Playwright page

// super(page)

// Calls the BasePage constructor

// this.page = page

// Stores the Playwright page reference

// this.emailId = page.getByRole(...)

// Creates the locator and stores it

// loginPage is ready

// Important: super(page) does not create another BasePage object. It runs the parent constructor as part of creating the same LoginPage instance.


export class LoginPage extends BasePage{


    // 1. private locators

    private readonly emailId : Locator;
    private readonly password : Locator;
    private readonly loginBtn : Locator;
    private readonly forgotonPasswordLink : Locator;
    private readonly loginErrormsg : Locator; 

    // 2. Constructor of the page class: init the locators
    constructor(page: Page){

        super(page);
        this.emailId = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByLabel('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.forgotonPasswordLink = page.getByRole('link', { name: 'Forgotten Password' }).first();
        this.loginErrormsg = page.locator('#account-login > div.alert.alert-danger:nth-of-type(1)');
        //page.locator('#account-login > div.alert.alert-danger:nth-of-type(1)')
        
    }


    // 3. public page actions(methods) / behaviour : Encapsulation

    async goToLoginPage() : Promise<void >{

        const response = await this.page.goto("opencart/index.php?route=account/login" , {
            waitUntil : "domcontentloaded",
            timeout: 45000
        });

           console.log('Login page status:', response?.status());
            if (response?.status() === 429) {
        throw new Error(
            'HTTP 429 - Application rate limit exceeded'
        );
    }
     if (!response?.ok()) {
        throw new Error(
            `Login page failed: ${response?.status()}`
        );
    }
     await this.emailId.waitFor({
        state: 'visible',
        timeout: 10000
    });

    }

    async getPageTitle() : Promise<string>{

        return await this.page.title();
    }


     async checkForgottonPasswordLink() : Promise<boolean>{

       return await this.forgotonPasswordLink.isVisible();

     }  


     async doLogin(userName: string, password : string){

        await this.emailId.fill(userName); 
        await this.password.fill(password);
        console.log("Username and Password is", userName, password);
        await this.loginBtn.click();

     }


     async checkinvalidErrorMsgIsVisible() : Promise<boolean> {
       // this.checkinvalidErrorMsgIsVisible.t
        return await this.loginErrormsg.isVisible();
     } 

}