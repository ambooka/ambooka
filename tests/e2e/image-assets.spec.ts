import {test,expect} from "@playwright/test";

test("local engineering artwork is valid and visible",async({page,request})=>{
 for(const name of ["cloud-server","code-blocks","data-flow","neural-network"]){
  const response=await request.get("/icons/3d/"+name+".svg");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("image/svg+xml");
  expect(await response.text()).toContain("<svg");
 }
 await page.goto("/");
 const images=page.locator('main img[src*="/icons/3d/"]');
 expect(await images.count()).toBeGreaterThan(0);
 for(const img of await images.all()){
  await img.scrollIntoViewIfNeeded();
  await expect.poll(()=>img.evaluate(el=>(el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth>0)).toBe(true);
 }
});
test("showcase image falls back if remote screenshot is blocked",async({page})=>{
 await page.route("https://raw.githubusercontent.com/**",route=>route.abort());
 await page.goto("/portfolio");
 await page.getByRole("textbox",{name:"Search showcase projects"}).fill("MiniDB");
 const card=page.getByTestId("project-list").getByRole("heading",{name:"MiniDB",exact:true}).locator("xpath=../..");
 const image=card.locator("img").first();
 await image.scrollIntoViewIfNeeded();
 await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth>0)).toBe(true);
});
