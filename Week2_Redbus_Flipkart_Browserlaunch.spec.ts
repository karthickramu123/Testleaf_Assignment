import { chromium, expect, test, webkit } from "@playwright/test";

test("Red Bus home page in Microsoft Edge", async () => {

    const browser=await chromium.launch({ channel: "msedge" });

    const page=await browser.newPage();

    await page.goto("https://www.redbus.in");

    const title=await page.title();
    const url=page.url();

    console.log(`Red Bus title: ${title}`);
    console.log(`Red Bus URL: ${url}`);

    await browser.close();



})
   

test("Flipkart home page in WebKit", async () => {
   const browser = await webkit.launch();

   
      const page = await browser.newPage();
      await page.goto("https://www.flipkart.com");

      const title = await page.title();
      const url = page.url();
      
      console.log(`Flipkart title: ${title}`);
      console.log(`Flipkart URL: ${url}`);
    
      await browser.close();
   
});