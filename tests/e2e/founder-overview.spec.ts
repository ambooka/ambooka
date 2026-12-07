import { test, expect } from "@playwright/test";
test("founder overview prioritizes identity, venture and perspectives", async ({page})=>{
 await page.goto("/");
 await expect(page.getByRole("heading",{name:/Abdulrahman.*Ambooka Msah/i})).toBeVisible();
 await expect(page.getByRole("heading",{name:"SUFRONE."})).toBeVisible();
 await expect(page.getByRole("heading",{name:"What I'm building"})).toBeVisible();
 await expect(page.getByRole("link",{name:"Explore my venture"})).toHaveAttribute("href","/sufrone");
 await page.getByRole("link",{name:"My story"}).click();
 await expect(page).toHaveURL(/\/about$/);
 await expect(page.getByRole("link",{name:"Professional résumé"})).toHaveAttribute("href","/resume");
});
test("mobile founder overview has no horizontal overflow",async({page})=>{
 await page.setViewportSize({width:375,height:812});
 await page.goto("/");
 await expect(page.getByRole("heading",{name:/Abdulrahman.*Ambooka Msah/i})).toBeVisible();
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
 expect(overflow).toBe(false);
 await expect(page.locator(".glass-nav")).toBeVisible();
});
