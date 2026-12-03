const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:1280,height:900} }); const pg = await ctx.newPage();
  const email = `ov.ui.${Date.now()}@gmail.com`, pw = 'OffsetVerity#2026'; const log=(...a)=>console.log(...a);
  pg.on('pageerror', e=>log('PAGEERROR', e.message));
  // 1 signup via UI
  await pg.goto('http://localhost:3000/signup'); await pg.fill('#name','UI Tester'); await pg.fill('#company','Acme'); await pg.fill('#email',email); await pg.fill('#password',pw);
  await pg.click('button[type=submit]'); await pg.waitForURL('**/app', {timeout:20000});
  log('SIGNUP ok ->', pg.url(), '|', await pg.textContent('[data-testid=welcome]'));
  // 2 signout
  await pg.click('text=Sign out'); await pg.waitForURL('http://localhost:3000/'); log('SIGNOUT ok ->', pg.url());
  // 3 protected route after signout
  await pg.goto('http://localhost:3000/app'); log('PROTECTED after signout ->', pg.url());
  // 4 wrong password
  await pg.fill('#email',email); await pg.fill('#password','badpassword1'); await pg.click('button[type=submit]'); await pg.waitForSelector('p[role=alert]');
  log('BAD PW alert ->', await pg.textContent('p[role=alert]'));
  // 5 login ok, honours ?next
  await pg.fill('#password',pw); await pg.click('button[type=submit]'); await pg.waitForURL('**/app'); log('LOGIN ok ->', pg.url(), '|', await pg.textContent('[data-testid=welcome]'));
  // 6 validation + dup signup
  await pg.click('text=Sign out'); await pg.goto('http://localhost:3000/signup'); await pg.fill('#name','Dup'); await pg.fill('#email',email); await pg.fill('#password','short'); await pg.click('button[type=submit]');
  log('SHORT PW ->', await pg.textContent('p[role=alert]'));
  // 7 forgot password
  await pg.goto('http://localhost:3000/forgot-password'); await pg.fill('#email',email); await pg.click('button[type=submit]'); await pg.waitForSelector('p[role=status],p[role=alert]');
  log('FORGOT ->', await pg.textContent('p[role=status],p[role=alert]'));
  await b.close();
})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
