// 1. Authorization : Bearer Token (which token is already given at only once )

import { test, expect } from "@playwright/test"

// 2. OAuth2.0
// need mandatory forms to generate the token -> grant_type, client_id, client_secret
// We need to generate the token : refresh token/ access token
// with help of token api : endpoint url, 
//  mandatory form params ->   form params: {
//                               grand_type ,
//                                client_id, 
//                             client_secret
//                                  }     
// response is: JSON : access token = hjhshiaida280934059
// valid may immedialtely, 24 hrs, 1 week, or i year and to avoid this we should run this token api before each test run


let OAUTH_TOKEN = {
    baseURL : process.env.DUEN_API_BASE_URL,
    tokenURL : process.env.TOKEN_DUEN_URL,
    grantType : process.env.GRANT_TYPE,
    clientId : process.env.CLIENT_ID,
    clientSecret : process.env.CLIENT_SECRET,
    scope: process.env.SCOPE
}

let accessToken : string;

test.beforeEach('Generate the OAuth token using token API', async({request}) => {

    let response =  await request.post(OAUTH_TOKEN.tokenURL!, {
        form : {
            grant_type : OAUTH_TOKEN.grantType!,
            client_id: OAUTH_TOKEN.clientId!,
            client_secret : OAUTH_TOKEN.clientSecret!,
            scope: OAUTH_TOKEN.scope!
        
        }
    });
     
    console.log('Response: ', response);
    let responseBody = await response.json();
    console.log('Response Body :' , responseBody);
    accessToken = responseBody.access_token;

    expect(response.status()).toBe(200);
   
})



test('@regression GET the Album test', async({request })=> {

    //let baseURL = 'https://api.spotify.com';
    //let endPoint = '/v1/albums/4aawyAB9vmqN3uQ7FjRGTy'; 
    const response = await request.get(
        `${OAUTH_TOKEN.baseURL}/api/test`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );
  
    let responseText =  await response.text();
    console.log('Response Text : ', responseText);
    expect(response.status()).toBe(200);

    

})

