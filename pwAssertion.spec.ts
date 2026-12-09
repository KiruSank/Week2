import {expect, test} from "@playwright/test"

test('Learn Assertion',async ({page})=>{

await page.goto ('https://leaftaps.com/opentaps/control/main')

let pageUrl=page.url()
console.log(pageUrl);

let pageTitle=await page.title()
console.log(pageTitle);

//Auto -retry assertion
await expect(page).toHaveTitle('Leaftaps-TestLeaf Automation Platform')
await expect(page).toHaveURL('https://leaftaps.com/opentaps/control/main')

//Non-rety assertion
expect(pageUrl).toContain('https://leaftaps.com/opentaps/control/main')
expect(pageTitle).toContain('Leaftaps-TestLeaf Automation Platform')

//Locator assertion

await expect(page.locator('#username')).toBeVisible({timeout:2000})
await expect(page.locator('#username')).toBeEditable()

let uName=page.locator('#username')

await expect(uName).toBeEnabled()

//Negative testing

await expect(uName).toBeDisabled();
await page.locator('#username').fill('demosalesmanager')

//soft assertion

await expect.soft(uName).toBeDisabled();

await page.locator('#username').fill('demosalesmanager')
console.log('Assertion completed successfully')
})



