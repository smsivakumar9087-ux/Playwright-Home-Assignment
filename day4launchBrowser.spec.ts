
import { test, chromium, firefox, webkit } from "@playwright/test"

test("Learn to Launch a Browser", async()=>{

// 1.Red Bus

const edgeBrowser = await chromium.launch({headless:false,channel:"msedge"})// browser
const edgeContext = await edgeBrowser.newContext() //( similar to window with special chara.)
const edgePage = await edgeContext.newPage() // opening a page inside a context(special window with certain characteristics)

await edgePage.goto("https://www.redbus.in");
const url = edgePage.url();
console.log(url);
const edgeTitle = await edgePage.title()
console.log(edgeTitle); 
await edgePage.waitForTimeout(3000)

//2. Flipkart

const firefoxBrowser = await firefox.launch({headless:false,channel:"firefox"})// browser
const firefoxContext = await firefoxBrowser.newContext() //( similar to window with special chara.)
const firefoxPage = await firefoxContext.newPage() // opening a page inside a context(special window with certain characteristics)

await firefoxPage.goto("https://www.flipkart.com");
const url1 = firefoxPage.url();
console.log(url1);
const firefoxTitle = await firefoxPage.title()
console.log(firefoxTitle);
await firefoxPage.waitForTimeout(3000)
}) 