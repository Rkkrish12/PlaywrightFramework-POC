import { LoginPage } from '../pages/LoginPage';
import type { BrowserContext } from '@playwright/test';
import {test as baseTest, expect} from './pageFixtures';

// - pageFixtures = Playwright fixtures + Page objects
// - authFixtures = Playwright fixtures + Page objects + StorageState

// Code	Purpose
// browser.newContext()	     Creates an isolated browser session
// context.newPage()	     Opens a new browser tab
// new LoginPage(page)	     Reuses your existing page object
// context.storageState()	 Captures authentication state
// await use(state)	Supplies the saved state to the fixture
// scope: 'worker'	Executes the authentication setup once per worker

type AuthState = Awaited<
    ReturnType<BrowserContext['storageState']>
>;

export const test = baseTest.extend<
    {},
    { workerStorageState: AuthState }
>({

    // Reuse the saved session for every test
    storageState: async ({ workerStorageState }, use) => {

        await use(workerStorageState);

    },

    // Login once per worker
    workerStorageState: [async ({ browser }, use) => {

        const username = process.env.APP_USERNAME;
        const password = process.env.PASSWORD;
        const baseURL = process.env.BASE_URL;

        if (!username || !password || !baseURL) {
            throw new Error('Login configuration is missing');
        }

        // Step 1: Create a fresh browser context
        const context = await browser.newContext({
            baseURL
        });

        try {

            // Step 2: Create a new page
            const page = await context.newPage();

            // Step 3: Create LoginPage object
            const loginP = new LoginPage(page);

            // Step 4: Perform login
            await loginP.goToLoginPage();

            await loginP.doLogin(username, password);

            // Step 5: Validate successful login
            await expect(page).toHaveTitle('My Account');

            // Step 6: Save authentication state in memory
            const state = await context.storageState();

            console.log('Login successful. Session saved.');

            await context.close();

            // Step 7: Supply saved session to tests
            await use(state);

        } finally {
            await context.close();
        }
//{ scope: 'worker' } -> 	Executes the authentication setup once per worker
    }, { scope: 'worker', timeout: 60000 }]

});

export { expect };