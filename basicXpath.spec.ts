import {test} from "@playwright/test"

test('learn basic xpath', async ({page}) => {
    
await page.goto('https://leaftaps.com/opentaps/control/main')

//attribute based xpath
await page.locator('//input[@name="USERNAME"]').fill('democsr2')

//text based x-path
//await page.locator('//label[text()="Password"]').fill('crmsfa')

//collection or index based xpath
await page.locator('(//input[@class="inputLogin"])[2]').fill('crmsfa')

//partial attribute based xpath
await page.locator('//input[contains(@class,"decor")]').click()

//partial text based xpath
await page.locator('//a[contains(text(),"CRM")]').click()

//click on leads
await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()
})