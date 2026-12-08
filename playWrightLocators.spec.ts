import {test, expect} from "@playwright/test"

test("learn PW locators",async ({page}) => {

await page.goto('https://login.salesforce.com/')

//getByAltText
await expect(page.getByAltText('Salesforce Homepage')).toBeVisible()

//getByRole
await page.getByRole('textbox',{name:'Email'}).fill('kriths.sk@gmail.com')


//await page.getByRole('button',{name:"Continue"}).click()
//getByText()
await page.getByText('Continue',{exact:true}).click()

//getByLabel
await page.getByLabel("Password for kriths.sk@gmail.com").fill('Kiru@170792')

await page.getByRole('button',{name:"Log In"}).click()

//getByTitle()
await page.getByTitle('App Launcher').click()

//await page.getByText('View All').nth(7).click()-this was not working
await page.getByRole('button',{name:"View All Applications"}).click()

/* nth() method
first match = .first() or nth(0) 
last match= .last() or nth(n)
inbetween match = nth(7)
*/

//getByPlaceholder

await page.getByPlaceholder('Search apps or items...').fill('Leads')

//getByTestID
//<button data-testid="directions">Itinéraire</button>
await page.getByTestId('directions').click()

})
