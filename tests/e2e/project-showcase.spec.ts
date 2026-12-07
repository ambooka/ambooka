import {test,expect} from "@playwright/test";
test("source-backed showcase supports filtering and search",async({page})=>{
 await page.goto("/portfolio");
 const grid=page.getByTestId("project-list");
 await expect(grid.getByRole("heading",{name:"MiniDB",exact:true})).toBeVisible();
 await expect(grid.getByRole("heading",{name:"Ziada",exact:true})).toBeVisible();
 await page.getByRole("button",{name:"Security",exact:true}).click();
 await expect(grid.getByRole("heading",{name:"Intellicam",exact:true})).toBeVisible();
 await expect(grid.getByText("Simulation prototype",{exact:true})).toBeVisible();
 await page.getByRole("button",{name:"All work",exact:true}).click();
 await page.getByRole("textbox",{name:"Search showcase projects"}).fill("MiniDB");
 await expect(grid.getByRole("heading",{name:"MiniDB",exact:true})).toBeVisible();
 await expect(grid.getByRole("heading",{name:"Ziada",exact:true})).toHaveCount(0);
});
test("payment case study contains specific implementation",async({page})=>{
 await page.goto("/case-studies/mpesa-payment-integration-library");
 await expect(page.getByRole("heading",{name:"Evidence & Limitations",exact:true})).toBeVisible();
 await expect(page.getByText("Implemented STK Push, B2C and C2B payment flows.",{exact:true})).toBeVisible();
});
