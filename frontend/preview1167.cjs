const {chromium}=require('playwright-core');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true});
 try {
 const page=await browser.newPage({viewport:{width:900,height:900},deviceScaleFactor:2});
 page.on('pageerror',e=>console.log(e.message));
 for(const mode of ['unit-card','full-question']){
 await page.goto('http://127.0.0.1:4198/preview1167.html?'+mode);
 await page.getByText(mode==='unit-card'?'Waiting for input':'Should failed deliveries retry with exponential backoff for every tenant?',{exact:true}).first().waitFor({timeout:18000});
 console.log(mode,await page.locator('main').innerText());
 if(mode==='unit-card'){
 const box=await page.locator('.line-clamp-3').evaluate(e=>[e.clientHeight,e.scrollHeight,getComputedStyle(e).lineHeight]);
 console.log(box);
 if(box[1]<=box[0]||box[0]!==3*parseFloat(box[2]))throw Error('clamp verification failed');
 }
 await page.locator('main').screenshot({path:mode+'.png'});
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
