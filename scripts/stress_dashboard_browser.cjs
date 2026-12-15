const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.stack||String(e)));
 await page.goto(pathToFileURL(process.cwd()+'/economic-radar-v5.html').href);
 await page.locator('#bceChart').waitFor({state:'visible'});
 for(const window of ['all','pre2020','2020_24','recent'])for(const field of ['fixed','score','partial'])for(const method of ['levels','differences']){
 await page.selectOption('#lagWindow',window);await page.selectOption('#lagField',field);await page.selectOption('#lagMode',method);
 assert.match(await page.locator('#lagInfo').innerText(),/perechi/);
 }
 assert.equal(await page.locator('#episodeCoverage p').count(),3);
 assert.ok(await page.locator('#calibration').innerText());
 assert.deepEqual(errors,[]);
 await page.screenshot({path:'dashboard-'+width+'.png',fullPage:true});await page.close();
}
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
