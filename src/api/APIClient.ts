import { APIRequestContext, APIResponse } from "@playwright/test";


// Action	                 Purpose
// return { id: ... }	     Gives the ID to the caller
// userId = response.id	     Keeps it in memory during the run
// fs.writeFileSync(...)	 Saves it for a later run

export class APIClient{

    private readonly request : APIRequestContext;
    private readonly baseURL : string;

    constructor(request : APIRequestContext, baseURL : string){
         this.request = request;
         this.baseURL = baseURL;

    }

// 1. GET call

 async get(endpoint: string , auth_Token? : Record<string, string>){

        let response : APIResponse =  await this.request.get(`${this.baseURL}${endpoint}`,{
              headers : auth_Token
        });

     return {
        status : response.status(),
        body : response.json()
     }
   }


// 2.POST call

async post(endpont: string, userData: object , auth_Token? : Record<string, string>){

   let response: APIResponse = await this.request.post(`${this.baseURL}${endpont}`,{
      headers: auth_Token,
      data : userData,
   });

    const responseText = await response.text();

    console.log('Request URL:', response.url());
    console.log('Response status:', response.status());
    console.log('Response body:', responseText);
     if (!response.ok()) {
    throw new Error(
      `POST failed: ${response.status()} - ${responseText}`
    );
  }
   let responseBody = await response.json();
   let userId = responseBody.id;
    console.log(await response.json());
   return {
    status : response.status(),
    text : response.statusText(),
    body : response.json(),
    id : userId
    
   }
}


// 3. PUT call
async put(endpoint: string, userData: object , auth_Token: Record<string, string>){

    let response : APIResponse = await this.request.put(`${this.baseURL}${endpoint}`,{
         headers : auth_Token,
         data: userData

    });

    return {
        status : response.status(),
        text : response.statusText(),
        body: response.json()
    }
}


// 4. DELETE call
async delete(endpoint: string , auth_Token: Record<string, string>){
    let response:  APIResponse = await this.request.delete(`${this.baseURL}${endpoint}`, {
        headers : auth_Token,

    })

    return {
        status: response.status(),
        text: response.statusText()

    }
}


}

