import { APIClient } from '../../src/api/APIClient';
import { test, expect } from '../../src/fixtures/apifixtures';



let AUTH_TOKEN = {

    Authorization: `Bearer ${process.env.AUTH_TOKEN}`
}


let userId : number;

test.describe.serial('User API call', async() => {


    test('@regression GET Call - get all user data', async({apiClient}) => {

        let response = await apiClient.get('/public/v2/users', AUTH_TOKEN);
        console.log('Response :' , await response.body);
        expect(response.status).toBe(200);       
    })


    test('@regression POST Call - create the user data', async({apiClient}) => {

     const userData = {
      name:  'Aarush2025 Automation API LAB',
      status: 'active',
      gender: 'female',
      email: `deepa.${Date.now()}@automation.com`
    };

       let response = await apiClient.post('/public/v2/users', userData, AUTH_TOKEN);
      const responseBody = await response.body;

      //console.log('ResponseBody : ', responseBody);
      //console.log('UserId is: ', responseBody.id);
       
       expect(response.status).toBe(201);
       expect(response.text).toBe('Created');
       expect(await response.body).toHaveProperty('id');
       userId = responseBody.id;

    })



    test('@regression PUT Call -  update the use data', async({apiClient}) => {

        
     const userData = {
   
      status: 'inactive'
    
    };  
        
       let response =  await apiClient.put(`/public/v2/users/${userId}`, userData, AUTH_TOKEN);
       let resBody = await response.body;

       console.log(await response.body);
       expect(response.status).toBe(200);
       expect(resBody.id).toBeTruthy();
       expect(resBody.status).toBe('inactive');

    })



    test('@regression DELETE call - delete user data', async({apiClient}) => {
       
        let response = await apiClient.delete(`/public/v2/users/${userId}`, AUTH_TOKEN);
        expect(response.status).toBe(204);
    })


})