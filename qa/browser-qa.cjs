// Browser QA for the GitHub Pages project under its actual subdirectory.
'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'), prefix='/yandilengubane/', results=path.join(root,'qa-results');
const routes=['','work/','resume/','media/','insights/','insights/data-quality/','insights/connected-systems/'];
const sizes=[{name:'desktop',width:1440,height:900},{name:'tablet',width:768,height:1024},{name:'mobile',width:390,height:844},{name:'small-mobile',width:320,height:720}];
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ttf':'font/ttf','.woff2':'font/woff2','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
const server=http.createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost'), pathname=decodeURIComponent(u.pathname);
  if(!pathname.startsWith(prefix)){res.writeHead(404);return res.end('Not found');}
  let f=path.resolve(root,pathname.slice(prefix.length));
  if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
  if(pathname.endsWith('/')) f=path.join(f,'index.html');
  try{const bytes=await fs.readFile(f);res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(bytes);}
  catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await fs.readFile(path.join(root,'404.html')));}
 }catch(e){res.writeHead(500);res.end(String(e))}
});
(async()=>{
 await fs.mkdir(results,{recursive:true});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port,base=origin+prefix;
 const b=await chromium.launch({headless:true});const report={pages:[],interactions:[],issues:[]};
 try{
  for(const size of sizes){
   const ctx=await b.newContext({viewport:{width:size.width,height:size.height},deviceScaleFactor:1,reducedMotion:'reduce',permissions:['clipboard-read','clipboard-write'],acceptDownloads:true});
   const page=await ctx.newPage();let issues=[];
   page.on('pageerror',e=>issues.push('JavaScript:'+e.message));
   page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)issues.push('HTTP '+r.status()+' '+r.url());});
   for(const route of routes){
    issues=[];
    const response=await page.goto(base+route,{waitUntil:'networkidle'});assert.equal(response.status(),200,route);
    await page.evaluate(()=>document.fonts.ready);
    // Bring lazy-loaded media into reach; verify actual loads then reset viewport.
    await page.evaluate(async()=>{for(const im of document.images){if(im.loading==='lazy')im.loading='eager';}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
    const o=await page.evaluate(()=>({title:document.title,headings:document.querySelectorAll('h1').length,overflow:document.documentElement.scrollWidth>innerWidth+1,broken:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),fonts:document.fonts.check('400 16px "DM Sans"')&&document.fonts.check('700 16px "Space Grotesk"')}));
    const item={size:size.name,route:route||'home',...o,errors:[...issues]};
    // Full accessibility scan for each page at both primary form factors.
    if(size.name==='desktop'||size.name==='mobile'){
      await page.addScriptTag({path:require.resolve('axe-core')});
      const a=await page.evaluate(async()=>await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
      item.accessibilityViolations=a.violations.map(x=>({id:x.id,impact:x.impact,description:x.description,targets:x.nodes.map(n=>n.target)}));
    }
    report.pages.push(item);
    if(o.overflow||o.broken.length||o.headings!==1||!o.fonts||issues.length||(item.accessibilityViolations||[]).length)report.issues.push(item);
    // Render the important pages without browser chrome for human review.
    if(size.name==='desktop'||size.name==='mobile')await page.screenshot({path:path.join(results,size.name+'-'+(route.replace(/\/$/,'').replaceAll('/','-')||'home')+'.png'),fullPage:true,animations:'disabled'});
   }
   // Exercise the actual navigation and interactions.
   await page.goto(base,{waitUntil:'networkidle'});
   if(size.width<=760){
    const m=page.getByRole('button',{name:'Menu'});await m.click();assert.equal(await m.getAttribute('aria-expanded'),'true');assert(await page.getByRole('navigation',{name:'Main navigation'}).isVisible());await page.keyboard.press('Escape');assert.equal(await m.getAttribute('aria-expanded'),'false');assert(await m.evaluate(e=>e===document.activeElement));await m.click();await page.getByRole('navigation',{name:'Main navigation'}).getByText('Contact',{exact:true}).click();assert.equal(await m.getAttribute('aria-expanded'),'false');report.interactions.push(size.name+': menu open/escape/contact');
   }
   const filter=page.getByRole('button',{name:'Data engineering',exact:true});await filter.click();assert.equal(await page.locator('.project-card:visible').count(),3);assert.equal(await page.locator('#filter-status').textContent(),'3 projects shown');await page.getByRole('button',{name:'All',exact:true}).click();assert.equal(await page.locator('.project-card:visible').count(),6);report.interactions.push(size.name+': project filter');
   await page.goto(base+'resume/');const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('link',{name:'Download PDF'}).click()]);assert.equal(dl.suggestedFilename(),'Yandile_Ngubane_CV.pdf');let bytes=await fs.readFile(await dl.path());assert.equal(bytes.subarray(0,5).toString(),'%PDF-');report.interactions.push(size.name+': CV download');
   await page.goto(base+'media/');await page.getByRole('button',{name:'Copy biography'}).click();await page.getByRole('status').filter({hasText:/^Biography (copied\.|selected\. Copy it using your device’s copy command\.)$/}).waitFor({state:'visible',timeout:6000});if(await page.getByRole('status').textContent()==='Biography copied.')assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),(await page.locator('#short-bio').textContent()).trim());report.interactions.push(size.name+': copy biography');
   await ctx.close();
  }
  const c=await b.newContext();const page=await c.newPage();const response=await page.goto(base+'not-a-page/');assert.equal(response.status(),404);assert(await page.getByRole('link',{name:'Return to portfolio'}).isVisible());report.interactions.push('404 recovery');await c.close();
 }catch(e){report.issues.push({fatal:e.stack||String(e)});}
 finally{
  await fs.writeFile(path.join(results,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({pageChecks:report.pages.length,interactions:report.interactions,issues:report.issues},null,2));await b.close();server.close();
 }
 if(report.issues.length)process.exitCode=1;
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
