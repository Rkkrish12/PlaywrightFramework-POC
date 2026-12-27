// positive data should come only from environment file
// only negative test data , we use csv/xlsx/json



import { log, meta, testData } from "reporting-labs";
import {test , expect } from "../src/fixtures/pageFixtures";
import { CSVHelper } from "../src/utils/CsvHelper";
import { ExcelHelper } from "../src/utils/ExcelHelper";
import { JsonHelper } from "../src/utils/JsonHelper";

import * as allure from "allure-js-commons";

test.beforeEach(async({loginP}) => {  
  
    await loginP.goToLoginPage();
   

})

test('@smoke login page title test', async({loginP}) => { // Since we already destructured in beforeEach method, 
// no need to destructure the page in every test method

    meta({priority: "P1", severity: "major", owner: "Deepa", epic: "F5423X", feature: "F62",story: "login page"});

    let pageTitle = await loginP.getPageTitle();
    console.log('Login page Title is', pageTitle);
    log('Login page Title is', pageTitle);
    expect(pageTitle).toBe("Account Login");

    
})



test('@sanity check forgottonPasswordlink visible test ', async({loginP})=>{
    let isForgottonPasswoedVisible = await loginP.checkForgottonPasswordLink();
    expect(isForgottonPasswoedVisible).toBeTruthy();
})


test('@smoke do Login test', async({loginP, homeP}) => {

  // allure decorate which is completely optional, it depends on project what really required
    await allure.suite('Login Tests');
    await allure.severity('critical');
    await allure.story('valid Login');
    await allure.feature('Authentication');
    await allure.description('verify the login with valid credentials');

    await allure.step('verify the valid credentials', async() => {

       await loginP.doLogin(process.env.APP_USERNAME!, process.env.PASSWORD!);
  //  expect(await homeP.getHomePageTitle()).toBe('My Account');
    })
})


//1. Read data from CSV file

let csvData = CSVHelper.readCSV('src/testdata/logindata.csv');
for(let row of csvData){
test(`@sanity login to app with CSV file invalid credentials - ${row.username}, ${row.password}` , async({loginP}) => {

   meta({priority: "P1", severity: "major", owner: "Deepa", epic: "F5423X", feature: "F62",story: "CSV login page"});
   await testData(csvData, "Invalid credentials");
   
   await loginP.doLogin(row.username, row.password) ;
   let errorMsg = await loginP.checkinvalidErrorMsgIsVisible();
   console.log("Error Message :" , errorMsg);
   
   await log("Error Message :" , errorMsg);
   expect(errorMsg).toBeTruthy();

})
}

// 2. read data from excel file

let excelData = ExcelHelper.readExcel('src/testdata/logindata.xlsx', 'logindata');
for(let row of excelData){
test(`@sanity login to app with invalid credentials - ${row.username}, ${row.password}` , async({loginP}) => {

   meta({priority: "P1", severity: "major", owner: "Deepa", epic: "F5423X", feature: "F62",story: "Excel login page"});
   await testData(csvData, "Invalid credentials with ExcelData");

   await loginP.doLogin(row.username, row.password) ;
   let errorMsg = await loginP.checkinvalidErrorMsgIsVisible();
   console.log("Error Message :" , errorMsg);
   log("Error Message :" , errorMsg);
   expect(errorMsg).toBeTruthy();

})
}



// 3. read data from json file
let jsonData = JsonHelper.readJson('src/testdata/logindata.json');
for(let row of jsonData){
test(`@sanity login with invalid credentials - ${row.username}, ${row.password}` , async({loginP}) => {

   meta({priority: "P0", severity: "major", owner: "Deepa", epic: "F5423X", feature: "F63",story: "JSON login page"});
   await testData(csvData, "Invalid credentials with JSON");
   await loginP.doLogin(row.username, row.password) ;
   let errorMsg = await loginP.checkinvalidErrorMsgIsVisible();
   console.log("Error Message :" , errorMsg);
   expect(errorMsg).toBeTruthy();

})   
}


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