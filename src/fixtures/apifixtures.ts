import { APIClient } from "../api/APIClient";
import {test as baseTest} from '@playwright/test';

// typescript 
type ApiFixtures = {
    apiClient : APIClient;

}

 export let test = baseTest.extend<ApiFixtures>({
     
    apiClient: async({request} , use)=> {
         let apiClient = new APIClient(request, process.env.GOREST_API_BASE_URL!); // Use ! , juz to avaoid the error
         await use(apiClient)
    }
 })


export { expect } from '@playwright/test';

 