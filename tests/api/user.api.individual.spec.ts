import { test, expect } from '../../src/fixtures/apifixtures';

// For individual (parellel) test case run  , we use AAA design pattern which Arrange, Act, Assert 

// Part	      Purpose	                          API example
// Arrange	  Prepare what the test needs	      Create a user to update
// Act	      Perform the action being tested	  Send a PUT request
// Assert	  Check the result	                  Verify status 200 and updated values

// For Parellel execution , we use AAA design pattern

let AUTH_TOKEN = {

    Authorization: `Bearer ${process.env.AUTH_TOKEN}`
}


// Create a User

async function createUser(apiClient: any){

    let userData = {

      name:  'Automation LABB123',
      status: 'active',
      gender: 'female',
      email: `deepa.${Date.now()}@automation.com`
    }

    let userResponse = await apiClient.post(
        '/public/v2/users',
          userData,
         AUTH_TOKEN 
         );
    expect(userResponse.status).toBe(201);
    return userResponse.body;

}


// 1. create a user -> get the user

test('@regression POST call - Create the user ', async({apiClient}) => {
 
    // create user -> get the user -> verify

    let response =  await createUser(apiClient);
    //let userId = response.id;

    let getUserResponse = await apiClient.get(`/public/v2/users/${response.id}`, AUTH_TOKEN);
    let userBody = await getUserResponse.body;
    expect(getUserResponse.status).toBe(200);
    expect(userBody.name).toBe('Automation LABB123');

})


// 2. Update the user
// Create user-> Get user -> Update user -> Get user

test('@regression Update - update the user' , async({apiClient}) => {

   // Create user
    let response  = await createUser(apiClient);
    
    // Get the user
    let getUserResponse = await apiClient.get(`/public/v2/users/${response.id}`, AUTH_TOKEN);
    let userBody = await getUserResponse.body;
    expect(getUserResponse.status).toBe(200);
    expect(userBody.name).toBe('Automation LABB123');

    // Update the user

     let updatedUserData = {
      status: 'inactive',
    }

    let updatedResponse = await apiClient.put(`/public/v2/users/${response.id}`, updatedUserData, AUTH_TOKEN);
    let updatedBody = await updatedResponse.body;
    expect(updatedResponse.status).toBe(200);
    expect(updatedBody.status).toBe(updatedUserData.status);

    // Get the user to verify the updated Data

     let getUpdatedResponse = await apiClient.get(`/public/v2/users/${response.id}`, AUTH_TOKEN);
     let bodyResponse = await getUpdatedResponse.body;
     expect(getUpdatedResponse.status).toBe(200);
     expect(bodyResponse.status).toBe(updatedUserData.status);

})


// DELETE the user
// Create user -> GET user -> Delete user

test('regression DELETE call - Delete the user ', async({apiClient}) => {
 
    // create user -> get the user -> verify

    let response =  await createUser(apiClient);
    //let userId = response.id;

    //Get the user
    let getUserResponse = await apiClient.get(`/public/v2/users/${response.id}`, AUTH_TOKEN);
    let userBody = await getUserResponse.body;
    expect(getUserResponse.status).toBe(200);
    expect(userBody.name).toBe('Automation LABB123');

    // Delete the user
    let deleteResponse =  await apiClient.delete(`/public/v2/users/${response.id}`, AUTH_TOKEN);
    expect(deleteResponse.status).toBe(204);

    // Verify the deleted user
    let getDeletedResponse = await apiClient.get(`/public/v2/users/${response.id}`, AUTH_TOKEN);
    expect(getDeletedResponse.status).toBe(404);

})


