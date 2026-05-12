import { test,expect } from "playwright/test";
import { loginData, proddata } from "./UTILS/Testdata";
test("Register", async({page})=>{
       await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
       await page.getByText("Register here").click();
       await page.getByPlaceholder("First Name").fill("Altrin");
       await page.getByPlaceholder("Last Name").fill("R");
       await page.getByPlaceholder("email@example.com").fill(loginData.email);
       await page.locator("#userMobile").fill("9788897133");
       //const dropdown=await page.getByText("Occupation").isVisible();
       //await dropdown.selectOption("Doctor");
       //await page.getByRole('combobox', { name: 'Occupation' }).click();
       //console.log(await page.getByRole('combobox').allTextContents());
       await page.locator("select").filter({ hasText: "Doctor" }).click();
      await page.getByText("Male",{ exact: true }).click();
      await page.getByPlaceholder("Passsword", { exact: true }).fill("Yuvrajsingh12");
    await page.getByPlaceholder("Confirm Passsword").fill("Yuvrajsingh12");
    await page.getByRole("checkbox").click();
await page.locator("#login").click();
    await page.pause();




})
test.only("Cricbuzz Login", async({page}) =>{


   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.getByPlaceholder("email@example.com").fill(loginData.email);
   await page.locator("#userPassword").fill(loginData.password);
   await page.getByRole("button",{name:"Login"}).click();
   await page.locator(".card .card-body").last().waitFor();
   await page.locator(".card .card-body").filter({hasText: proddata.Product}).getByRole("button",{name: "Add To Cart"}).click();
await page.locator("button").filter({hasText:"Cart"}).first().click();
   await page.locator("div ul.cartWrap").waitFor();
await expect(page.locator(".cart div.prodTotal")).toHaveText(proddata.amount);
console.log(proddata)
}) 