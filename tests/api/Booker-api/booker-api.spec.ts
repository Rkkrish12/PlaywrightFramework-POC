import { json } from "stream/consumers";
import { test, expect } from "../../../src/fixtures/booker-apifixtures";

let auth_token : string;


test.beforeEach('Generate the Booker api token ', async({request}) => {

     let response = await request.post('https://restful-booker.herokuapp.com/auth',{
         data: {
               "username" : "admin",
               "password" : "password123"
         },
         headers : {
           'content-type' : 'application/json'
         }
     });

     console.log('Response is: ', response);
     let jsonBody = await response.json();
     console.log('JSON Body :' ,jsonBody);
     auth_token = jsonBody.token;
     console.log('AUTH TOKEN : ', auth_token);
     expect(response.status()).toBe(200);
})

test('@sanity GET the Booker details test', async({apiClient}) => {

     let response = await apiClient.get('/booking');
     let jsonBody = await response.body;
     console.log('Body : ', jsonBody);
     expect(response.status).toBe(200);

})


test('@sanity POST the Booker details test', async({apiClient}) => {
  const bookingData = {
    firstname: 'Deepa',
    lastname: `Sakthivel.${Date.now()}`,
    totalprice: 1000,
    depositpaid: false,
    bookingdates: {
      checkin: '2021-05-17',
      checkout: '2024-12-26'
    }
  };

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
    
  };

     let response = await apiClient.post('/booking', bookingData,headers);

    let jsonBody = await response.body;
    console.log('Body : ', jsonBody);
     expect(response.status).toBe(200);
 //    expect(jsonBody.firstname).toBe(bookingData.firstname);

})


test('@sanity PUT - update the Booker data ', async({apiClient}) => {
   // create date 

    const bookingData = {
    firstname: 'Deepa',
    lastname: `Sakthivel.${Date.now()}`,
    totalprice: 1000,
    depositpaid: false,
    bookingdates: {
      checkin: '2021-05-17',
      checkout: '2024-12-26'
    }
  };

  const headers1 = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
    
  };

     let response = await apiClient.post('/booking', bookingData,headers1);

    let jsonResponseBody = await response.body;
    console.log('Body : ', jsonResponseBody);
     expect(response.status).toBe(200);
     const bookingid = jsonResponseBody.bookingid;

     // get the user data

     let getResponse = await apiClient.get(`/booking/${bookingid}`);
     console.log("GET Response : await getResponse.body");
     let getResponseBody = await getResponse.body;
     console.log('Body : ', getResponseBody);
     expect(getResponse.status).toBe(200);

     // update the user

    const updateBookerData = {  
    "firstname": "Deepa",
    "lastname": `Sakthivel.${Date.now()}`,
    "totalprice": 500,
    "depositpaid": false,
    "bookingdates": {
        "checkin": "2016-12-12",
        "checkout": "2017-02-20"
    },

   "additionalneeds": "Breakfast"
}
const headers = {
     'content-type' : 'application/json',
     'Accept' : 'application/json',
     'Cookie' : `token=${auth_token}` 
}
     let updatedResponse = await apiClient.put(`/booking/${bookingid}`, updateBookerData, headers );
     console.log('Updated Response: ', await updatedResponse.body);
     let jsonBody = await updatedResponse.body;
     console.log('JSON Body : ', jsonBody);
     let updatedPrice = jsonBody.totalprice;
     console.log('Updated Price: ', updatedPrice);
     expect(updatedResponse.status).toBe(200);

})


test('@sanity DELETE - delete the Booker data' , async({apiClient}) => {

      // create date 

    const bookingData = {
    firstname: 'Deepa',
    lastname: `Sakthivel.${Date.now()}`,
    totalprice: 1000,
    depositpaid: false,
    bookingdates: {
      checkin: '2021-05-17',
      checkout: '2024-12-26'
    }
  };

  const headers1 = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
    
  };

     let response = await apiClient.post('/booking', bookingData,headers1);

    let jsonResponseBody = await response.body;
    console.log('Body : ', jsonResponseBody);
     expect(response.status).toBe(200);
     const bookingid = jsonResponseBody.bookingid;

     // get the user data

     let getResponse = await apiClient.get(`/booking/${bookingid}`);
     console.log("GET Response : await getResponse.body");
     let getResponseBody = await getResponse.body;
     console.log('Body : ', getResponseBody);
     expect(getResponse.status).toBe(200);


     // delete the booking
     const headers = {
          'content-type' : 'application/json',
          'Cookie': `token=${auth_token}`
     }

     let deletedResponse = await apiClient.delete(`/booking/${bookingid}`, headers);
     expect(deletedResponse.status).toBe(201);

})