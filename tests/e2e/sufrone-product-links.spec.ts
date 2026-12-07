import {test,expect} from "@playwright/test";
test("founder initiative cards point to the company",async({page})=>{
 await page.goto("/");
 const section=page.getByRole("region",{name:"What I'm building"});
 await expect(section.getByRole("link",{name:/Sufrone Education/})).toHaveAttribute("href","https://sufrone.com/marketplace/sufrone-education");
 await expect(section.getByRole("link",{name:/Infrastructure & hosting/})).toHaveAttribute("href","https://sufrone.com/managed-technology");
 await expect(section.getByRole("link",{name:/Mail infrastructure/})).toHaveAttribute("href","https://sufrone.com/managed-technology");
});
test("education showcase prioritizes official product page",async({page})=>{
 await page.goto("/portfolio");
 await expect(page.getByRole("link",{name:"Explore Sufrone Education",exact:true})).toHaveAttribute("href","https://sufrone.com/marketplace/sufrone-education");
 await expect(page.getByRole("link",{name:"Try the school demo",exact:false})).toHaveAttribute("href","https://education.sufrone.com");
});
