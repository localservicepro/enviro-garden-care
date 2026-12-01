// Browser-level quote form check (Playwright). Serves the built site from
// 127.0.0.1:8123 and mocks the Sales Brain lead endpoint so nothing reaches the CRM.
//   python3 -m http.server 8123 &  node build/tests/formtest.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==','base64');
  const posted = [];
  for (const url of ['/contact/','/services/lawn-mowing/','/']) {
    const p = await b.newPage();
    const errs=[]; p.on('pageerror', e=>errs.push(e.message));
    await p.route('https://app.salesbrain.com.au/**', r => { const q=r.request(); posted.push({url:q.url(), ct:q.headers()['content-type'], accept:q.headers()['accept'], body:q.postDataBuffer().toString('latin1')}); r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}); });
    await p.goto('http://127.0.0.1:8123'+url);
    const fid = await p.$eval('.quote__form', f=>f.id);
    await p.click(`#${fid} button[type=submit]`); await p.waitForTimeout(300);
    const inv = await p.$$eval(`#${fid} [aria-invalid="true"]`, e=>e.length);
    await p.fill(`#${fid}-full_name`,'Sam Tester'); await p.fill(`#${fid}-email`,'sam@example.com');
    await p.fill(`#${fid}-phone`,'0407 276 574'); await p.fill(`#${fid}-property_address`,'9 Cullen St, Pimpama');
    await p.selectOption(`#${fid}-service_needed`,{index:1}); await p.selectOption(`#${fid}-job_type`,{index:1});
    await p.setInputFiles(`#${fid}-property_photos`, [{name:'front.png', mimeType:'image/png', buffer:PNG},{name:'back.png', mimeType:'image/png', buffer:PNG}]);
    await p.click(`#${fid} button[type=submit]`);
    await p.waitForURL('**/thank-you/**',{timeout:8000}).catch(()=>{});
    const last = posted[posted.length-1]||{};
    console.log(url, 'invalidOnEmpty', inv, '->', p.url(), '| ct', (last.ct||'').slice(0,30), '| accept', last.accept,
      '| photos', (last.body.match(/name="photos"; filename="[^"]+"/g)||[]).join(','), '| jpeg', /Content-Type: image\/jpeg/.test(last.body),
      '| source', (last.body.match(/name="source_page"\r\n\r\n([^\r]*)/)||[])[1], '| redirect', (last.body.match(/name="redirect"\r\n\r\n([^\r]*)/)||[])[1], '| hp', /name="_hp_url"/.test(last.body), 'errs', errs);
    await p.close();
  }
  // no-JS post
  const ctx = await b.newContext({ javaScriptEnabled: false }); const p = await ctx.newPage(); let nojs=null;
  await p.route('https://app.salesbrain.com.au/**', r => { nojs=r.request().headers()['content-type']; r.fulfill({status:303,headers:{location:'http://127.0.0.1:8123/thank-you/?name=Sam'}}); });
  await p.goto('http://127.0.0.1:8123/contact/');
  const fid='contact-quote';
  await p.fill(`#${fid}-full_name`,'Sam Tester'); await p.fill(`#${fid}-email`,'sam@example.com');
  await p.fill(`#${fid}-phone`,'0407 276 574'); await p.fill(`#${fid}-property_address`,'9 Cullen St');
  await p.selectOption(`#${fid}-service_needed`,{index:1}); await p.selectOption(`#${fid}-job_type`,{index:1});
  await p.click(`#${fid} button[type=submit]`); await p.waitForTimeout(1500);
  console.log('noJS', nojs && nojs.slice(0,30), p.url());
  await b.close();
})();
