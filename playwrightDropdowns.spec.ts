import {test} from "@playwright/test"

test ("Testlead Industry dropodown", async({page}) => {

//Login to leaftaps
await page.goto('https://leaftaps.com');
await page.getByRole('textbox',{name: 'Username'}).fill('democsr2');
await page.getByRole('textbox',{name: 'Password'}).fill('crmsfa');
await page.getByRole('button',{name: 'Login'}).click();
await page.getByRole('link',{name: 'CRM/SFA'}).click();

//Go to lead page
await page.getByRole('link',{name: 'Leads'}).click();
await page.getByRole('link',{name: 'Create Lead'}).click();

//Select the industry dropdown
await page.waitForLoadState("domcontentloaded");
let indDrop =page.locator('#createLeadForm_industryEnumId>option');
let indCount= await indDrop.count();
console.log(indCount);

//loop all the industry dropdown
for(let i=0; i<indCount;i++){
    let indCountAll= await indDrop.nth(i).innerText();
    console.log(indCountAll)
}

})