// schema -> type of response data
// ajv node lib for the schema validation
//npm install ajv

// This schema test, type and number of properties in the response should be equal. 
// Ex : type of id is number from response , but in schema if id might be sting then it doesn`t match and fail
//Ex: In required schema , whatever properties are mentioned should be the same in response
// Schema required : 
// {id,name, status, email, gender} if response {id, name, status, email} then gender property is missing in 
// the response . must have gender property if not then fail

import { test , expect } from '../../src/fixtures/apifixtures';
import  AJV from  'ajv';
import fs from 'fs';

let AUTH_TOKEN = {

    Authorization: `Bearer ${process.env.AUTH_TOKEN}`
}

// setup the ajv

let ajv = new AJV();

// define the json schema

let userSchema = {

  "type": "object",
  "properties": {
    "id": {
      "type": "number"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "gender": {
      "type": "string"
    },
    "status": {
      "type": "string"
    }
  },
  "required": [
    "id",
    "name",
    "email",
    "gender",
    "status"
   
  ]
}


let userArraySchema = {
  "type": "array",
  "items": userSchema 
}

test('@sanity Get a User - schema test ', async({apiClient}) => {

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
           let userId = responseBody.id;

          // get a User
           let getUserData = await apiClient.get(`/public/v2/users/${userId}`, AUTH_TOKEN);
           expect(getUserData.status).toBe(200);

           let getResponseData = await getUserData.body;
           // verify response schema
          // let validateSchema = ajv.compile(userSchema);

        //  - 'src/schema/userSchema.json' tells Node.js which file to read.
        // - 'utf-8' tells Node.js how to decode the file into a string.
           let validateSchema = ajv.compile(JSON.parse(fs.readFileSync('src/schema/userSchema.json', 'utf-8')));
           let isSchemaValid = validateSchema(getResponseData);
           if(!isSchemaValid){
              console.log('Schema Errors : ', validateSchema.errors);
           }

          expect(isSchemaValid).toBeTruthy();


})

// GET all users

test('@sanity Get all User - schema test ', async({apiClient}) => {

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
          // let userId = responseBody.id;

          // get a User
           let getUserData = await apiClient.get(`/public/v2/users/`, AUTH_TOKEN);
           expect(getUserData.status).toBe(200);

           let getResponseData = await getUserData.body;
           // verify response schema
           let validateSchema = ajv.compile(userArraySchema);
           let isSchemaValid = validateSchema(getResponseData);
           if(!isSchemaValid){
              console.log('Schema Errors : ', validateSchema.errors);
           }

          expect(isSchemaValid).toBeTruthy();


})