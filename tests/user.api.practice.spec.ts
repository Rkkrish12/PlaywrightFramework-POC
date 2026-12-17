import  { test, expect , request, APIResponse} from "@playwright/test";


// API request
 // CRUD 
 // Create -> POST  - 201 created
 //Retrive -> GET  -200 ok
 // Update ->  POST   - 200 ok
 // Delete -> DELETE - 204 content
 // 

const Token = "gorest_Yv75XMdokheO6iwl3sS9xxiwTWyXtqphjyOx4q5HCQp0bMqz0";

let AUTH_TOKEN = {

    "Authorization" : "Bearer gorest_Yv75XMdokheO6iwl3sS9xxiwTWyXtqphjyOx4q5HCQp0bMqz0"
}

let userId : number;

test('Get the user data', async({request}) => {

      let response : APIResponse = await request.get('https://gorest.co.in/public/v2/users/8730897', {

         headers : AUTH_TOKEN

      });

     let JsonBody =   await response.json();
     
    console.log(JsonBody);
    console.log(response.status());
    console.log(response.statusText());

    expect(response.status()).toBe(200);


});



test('POST the user data', async({request}) => {

          let userData = {      
            "name" : "Deepa Automation API LAB ",
            "status" : "active",
            "gender" : "Female",
            "email" : "deepa123@automation.com"
          }
         let response : APIResponse = await request.post('https://gorest.co.in/public/v2/users/', {
           
               headers : AUTH_TOKEN,
               data : userData,
         });
         let jsonBody = await response.json();
         console.log(jsonBody);
         console.log(response.status());
         console.log(response.statusText());

         expect(response.status()).toBe(201);
});



test('PUT call update the user data', async({request}) => {
     
        let userData = {      
            "name" : "Deepa Automation LAB ",
            "status" : "inactive",
            "gender" : "Female",
            "email" : "deepa123@automation.com"
          }
   
    let response : APIResponse = await request.put('https://gorest.co.in/public/v2/users/8730897', {
          headers : AUTH_TOKEN,
          data : userData  

    });

   let jsonBody = await response.json();
   console.log(jsonBody);
   console.log(response.status());
   console.log(response.statusText());

});


test('DELETE the user data', async({request}) => {

      let response : APIResponse = await request.delete('https://gorest.co.in/public/v2/users/8730279', {
             headers : AUTH_TOKEN

      });

      console.log(response.status());
      expect(response.status()).toBe(204);

});


