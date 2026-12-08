/* 
browser - Actual browser instance
context - isolated incognito session
page - tab inside the context
*/

import {chromium, test} from "@playwright/test"

/*test ('Launch browser' ,async ()=> {

let browser= await chromium.launch({headless:false})

let context =await browser.newContext()

let page=await context.newPage()

await page.goto('https://www.amazon.in/')

await page.waitForTimeout(3000)
})
*/



test ('Launch browser using page fixture' ,async ({page})=> {

/*let browser= await chromium.launch({headless:false})

let context =await browser.newContext()

let page=await context.newPage() */

await page.goto('https://www.amazon.in/')

await page.waitForTimeout(3000)
})