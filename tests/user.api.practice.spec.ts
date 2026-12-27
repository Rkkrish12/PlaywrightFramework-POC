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

    Authorization : `Bearer ${process.env.AUTH_TOKEN}`

}

let userId : number;

test('@regression Get the user data', async({request}) => {

      let response : APIResponse = await request.get('https://gorest.co.in/public/v2/users', {

         headers : AUTH_TOKEN

      });

     let JsonBody =   await response.json();
     
    console.log(JsonBody);
    console.log(response.status());
    console.log(response.statusText());

    expect(response.status()).toBe(200);


});



test('@regression POST the user data', async({request}) => {

          let userData = {      
           name:  'Automation LABB123',
           status: 'active',
           gender: 'female',
           email: `deepa.${Date.now()}@automation.com`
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



test('@regression PUT call update the user data', async({request}) => {
     
        let userData = {      
            "name" : `Automation LABB12345${Date.now()}`,
           
          }
   
    let response : APIResponse = await request.put('https://gorest.co.in/public/v2/users/8743685', {
          headers : AUTH_TOKEN,
          data : userData  

    });

   let jsonBody = await response.json();
   console.log(jsonBody);
   console.log(response.status());
   console.log(response.statusText());

});


test('@sanity DELETE the user data', async({request}) => {

       
      const baseURL = process.env.GOREST_API_BASE_URL!;

         const headers = {
        Authorization: `Bearer ${process.env.AUTH_TOKEN}`
    };
      
          let userData = {      
           name:  'Automation LABB123',
           status: 'active',
           gender: 'female',
           email: `deepa.${Date.now()}@automation.com`
          }
         let response : APIResponse = await request.post('https://gorest.co.in/public/v2/users/', {
           
               headers : AUTH_TOKEN,
               data : userData,
         });
         let jsonBody = await response.json();
         const userId =  jsonBody.id;
         console.log('User Id :', userId);
         console.log(jsonBody);
         console.log(response.status());
         console.log(response.statusText());

         expect(response.status()).toBe(201);

      // get the user
    
       const getResponse = await request.get(
        `${baseURL}/public/v2/users/${userId}`,
        { headers }
    );
      const jsonRes = await getResponse.json();
      console.log('GET Response : ', jsonRes);
      expect(getResponse.status()).toBe(200);

      let deleteResponse : APIResponse = await request.delete(`https://gorest.co.in/public/v2/users/${userId}`, 
           { headers }

      );

      console.log(deleteResponse.status());
      expect(deleteResponse.status()).toBe(204);

});


