import {test} from "@playwright/test"

test ("Create a Lead", async({page}) => {

//Login to leaftaps
await page.goto('https://leaftaps.com');
await page.getByRole('textbox',{name: 'Username'}).fill('democsr2');
await page.getByRole('textbox',{name: 'Password'}).fill('crmsfa');
await page.getByRole('button',{name: 'Login'}).click();
await page.getByRole('link',{name: 'CRM/SFA'}).click();
await page.getByRole('link',{name:'Leads'}).click()
await page.getByRole('link',{name:'Create Lead'}).click()
//locators
await page.locator("#createLeadForm_companyName").fill('Accenture')
await page.locator("#createLeadForm_firstName").nth(0).fill('Kiru')
await page.locator("#createLeadForm_lastName").nth(0).fill('S')
await page.locator("#createLeadForm_generalProfTitle").nth(0).fill('SSE')
await page.locator("#createLeadForm_annualRevenue").nth(0).fill('1200000')
await page.locator("#createLeadForm_departmentName").nth(0).fill('Telecom')
await page.locator("#createLeadForm_primaryPhoneNumber").nth(0).fill('8777875432')
await page.locator(".smallSubmit").click()
})