import {expect, test} from "@playwright/test"

test('CA Assertion',async ({page})=>{

await page.goto ('https://leafground.com/input.xhtml')

await expect(page.getByPlaceholder('Disabled')).toBeDisabled()

await expect(page.getByRole('textbox',{name:'Username'})).toBeEditable()

await page.getByRole('textbox',{name:'Username'}).fill('Kiruthika Sankar')


await expect.soft(page.getByRole('textbox',{name:'Babu Manickam'})).toBeDisabled()

let country= page.locator('[value="Coimbatore"]')
country.fill('India')
console.log("Successfull");

})