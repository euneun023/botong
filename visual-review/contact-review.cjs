/* eslint-disable @typescript-eslint/no-require-imports -- Standalone Node.js visual verification script. */
const {createRequire} = require('node:module');
const bundled = createRequire('C:/Users/교육문화/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/package.json');
const {chromium} = bundled('playwright');
const sharp = bundled('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
const dir = __dirname;
const source = path.join(dir,'../이미지 소스/페이지별/8p_문의 하기.png');
const phase = process.argv[2] || 'before';
async function ready(page) {
  await page.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
}
async function compare(file) {
  const a=await sharp(source).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const b=await sharp(file).resize(a.info.width,a.info.height,{fit:'contain',background:'white'}).removeAlpha().raw().toBuffer();
  let sum=0; const diff=Buffer.alloc(b.length), overlay=Buffer.alloc(b.length);
  for(let i=0;i<b.length;i++){const d=a.data[i]-b[i];sum+=d*d;diff[i]=Math.abs(d);overlay[i]=Math.round((a.data[i]+b[i])/2);}
  const raw={width:a.info.width,height:a.info.height,channels:3};
  if(phase==='after'){
    await sharp({create:{width:2880,height:1917,channels:3,background:'white'}}).composite([{input:source,left:0,top:0},{input:await sharp(b,{raw}).png().toBuffer(),left:1440,top:0}]).png().toFile(path.join(dir,'contact-side-by-side-after.png'));
    await sharp(overlay,{raw}).png().toFile(path.join(dir,'contact-overlay-after.png'));
    await sharp(diff,{raw}).png().toFile(path.join(dir,'contact-diff-after.png'));
  }
  return Math.sqrt(sum/b.length)/255;
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'C:/Users/교육문화/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe'});
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
  if(phase==='baseline'){
    const results=[];
    for(const [route,name] of [['/','home'],['/about','about'],['/programs','programs'],['/archive','archive'],['/spaces','spaces'],['/apply/program','apply-program'],['/apply/space','apply-space']]){
      await page.goto('http://localhost:3000'+route);await ready(page);
      const buffer=await page.screenshot({fullPage:true});await fs.writeFile(path.join(dir,`contact-${name}-baseline.png`),buffer);
      const a=await sharp(buffer).removeAlpha().raw().toBuffer();const b=await sharp(path.join(dir,`contact-${name}-regression.png`)).removeAlpha().raw().toBuffer();
      results.push({route,identical:a.equals(b),height:(await sharp(buffer).metadata()).height});
    }
    await fs.writeFile(path.join(dir,'contact-regression-report.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));await browser.close();return;
  }
  await page.goto('http://localhost:3000/contact');await ready(page);
  const file=path.join(dir,`contact-${phase}.png`); await page.screenshot({path:file,fullPage:true});
  const report={phase,rmse:await compare(file),layout:await page.evaluate(()=>Object.fromEntries(['.site-header','.application-nav','.contact-hero','.contact-content','.contact-field input','.contact-field textarea','.contact-privacy-policy','.contact-submit','.site-footer'].map(s=>{let r=document.querySelector(s).getBoundingClientRect();return [s,{x:r.x,y:r.y,width:r.width,height:r.height}]})))};
  if(phase==='after'){
    const assert=(ok,message)=>{if(!ok)throw new Error(message)};
    await page.getByRole('button',{name:'제출하기'}).click();assert(await page.locator('.contact-error').count()===5,'required errors');
    await page.locator('[name=name]').fill('테스트');await page.locator('[name=phone]').fill('123');await page.locator('[name=email]').fill('invalid');await page.locator('[name=message]').fill('문의 내용 테스트\n두 번째 줄');
    await page.getByRole('button',{name:'제출하기'}).click();assert(await page.locator('#contact-phone-error').count()===1,'phone');assert(await page.locator('#contact-email-error').count()===1,'email');assert(await page.locator('#contact-privacyConsent-error').count()===1,'consent');
    await page.locator('[name=phone]').fill('010-1234-5678');await page.locator('[name=email]').fill('test@example.com');
    await page.locator('[name=privacyConsent]').focus();await page.keyboard.press('Space');assert(await page.locator('[name=privacyConsent]').isChecked(),'keyboard consent');
    const requests=[];page.on('request',r=>requests.push({method:r.method(),url:r.url()}));
    await page.getByRole('button',{name:'제출하기'}).focus();await page.keyboard.press('Enter');await page.getByRole('status').waitFor();
    assert((await page.getByRole('status').innerText())==='현재 문의 접수 기능을 준비 중입니다','notice');
    assert(requests.length===0,'no submit requests');assert(await page.evaluate(()=>localStorage.length===0&&sessionStorage.length===0),'no storage');
    report.formTests='passed: required, phone, email, multiline, consent, keyboard, notice, no request, no storage';
    report.regressions=[];
    for(const [route,name,baseline] of [['/','home','apply-space-home-regression.png'],['/about','about','apply-space-about-regression.png'],['/programs','programs','apply-space-programs-regression.png'],['/archive','archive','apply-space-archive-regression.png'],['/spaces','spaces','apply-space-spaces-regression.png'],['/apply/program','apply-program','apply-space-program-regression.png'],['/apply/space','apply-space','apply-space-after.png']]){
      const response=await page.goto('http://localhost:3000'+route);await ready(page);const target=path.join(dir,`contact-${name}-regression.png`);await page.screenshot({path:target,fullPage:true});
      const a=await sharp(path.join(dir,baseline)).removeAlpha().raw().toBuffer({resolveWithObject:true});const b=await sharp(target).removeAlpha().raw().toBuffer({resolveWithObject:true});let changed=0;if(a.data.length===b.data.length){for(let i=0;i<a.data.length;i++)if(a.data[i]!==b.data[i])changed++;}else changed=-1;
      report.regressions.push({route,status:response.status(),height:b.info.height,baseline,changedChannels:changed});
    }
    report.navigation=[];
    for(const route of ['/apply/program','/apply/space','/contact']){await page.goto('http://localhost:3000/contact');await page.locator(`.application-nav a[href="${route}"]`).click();await page.waitForURL('**'+route);await page.locator(`.application-nav:visible a[aria-current=page][href="${route}"]`).waitFor();report.navigation.push({route,current:await page.locator('.application-nav:visible [aria-current=page]').getAttribute('href')});}
    report.mobile=[];
    for(const width of [375,390,640,768]){await page.setViewportSize({width,height:900});await page.goto('http://localhost:3000/contact');await ready(page);report.mobile.push(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth})));}
  }
  await fs.writeFile(path.join(dir,`contact-${phase}-report.json`),JSON.stringify(report,null,2)); console.log(JSON.stringify(report,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
