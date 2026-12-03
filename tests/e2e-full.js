const { chromium } = require('playwright'); const B='http://localhost:3000'; let fails=0;
const ok=(c,m)=>{console.log(c?'ok  ':'FAIL',m); if(!c)fails++;};
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1280,height:900}}); const pg=await ctx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error' && !/fonts\.g|favicon|Failed to load resource/.test(m.text())) errs.push(m.text().slice(0,140)); });
  // 1 public routes
  const routes=['/','/products','/solutions','/pricing','/customers','/faqs','/get-in-touch','/blog','/reports','/events','/careers','/glossary','/governance','/research','/partners','/our-company','/privacy-policy','/terms-conditions','/cookie-policy','/disclaimer','/login','/signup','/forgot-password','/blog/what-separates-high-quality-carbon-projects',
   ...['ratings','carbon-market-intelligence','article-6-corsia-hub','market-gateway','mechanism-eligibility-assessments-and-pre-certification-checks','eac-assurance-and-market-intelligence','commodity-insights','decarbonization-toolkit'].map(s=>'/products/'+s),
   ...['secure-project-finance','maximize-investment','procure-carbon-credits','build-market-infrastructure','prove-carbon-differentiation','decarbonize-supply-chain'].map(s=>'/solutions/'+s)];
  let bad=[]; for(const r of routes){ const res=await pg.goto(B+r); if(res.status()!==200) bad.push(r+':'+res.status()); }
  ok(bad.length===0,`public routes all 200 (${routes.length})`+(bad.length?' BAD: '+bad:''));
  const nf=await pg.goto(B+'/nope-xyz'); ok(nf.status()===404,'unknown route -> 404');
  // 2 unauth guard on every app route
  for(const r of ['/app','/app/catalog','/app/ratings','/app/billing']){ await pg.goto(B+r); ok(pg.url().includes('/login?next='),'guard '+r); }
  // 3 signup
  const email=`ov.e2e.${Date.now()}@gmail.com`, pw='OffsetVerity#2026';
  await pg.goto(B+'/signup'); await pg.fill('#name','E2E Tester'); await pg.fill('#company','Acme'); await pg.fill('#email',email); await pg.fill('#password',pw); await pg.click('button[type=submit]'); await pg.waitForURL('**/app',{timeout:25000});
  ok(true,'signup -> /app'); ok((await pg.textContent('h1')).includes('Welcome back, E2E'),'dashboard greets user');
  const mod=['/app/catalog','/app/catalog/1','/app/catalog/compare?id=1&id=2&id=3','/app/ratings','/app/ratings/new','/app/intelligence','/app/countries','/app/countries?c=BR','/app/portfolio','/app/eligibility','/app/toolkit','/app/notifications','/app/settings','/app/billing'];
  for(const m of mod){ const r=await pg.goto(B+m); const txt=await pg.textContent('body'); ok(r.status()===200 && !/Application error|Internal Server Error/.test(txt),'module renders '+m); }
  // catalog filtering
  await pg.goto(B+'/app/catalog?type=Biochar&min=BBB'); const rows=await pg.locator('tbody tr').count(); ok(rows>0 && rows<64,`catalog filter works (${rows} rows)`);
  // compare criteria
  await pg.goto(B+'/app/catalog/compare?id=1&id=2&id=3'); ok(/Meets all criteria/.test(await pg.textContent('body')),'compare shows pass/fail');
  // locked modules on free plan
  await pg.goto(B+'/app/intelligence'); ok(/Professional plan/.test(await pg.textContent('main')||await pg.textContent('body')),'intelligence locked on free');
  await pg.goto(B+'/app/eligibility'); ok(/Team plan/.test(await pg.textContent('body')),'eligibility locked on free');
  // toolkit calculation
  await pg.goto(B+'/app/toolkit'); ok(/10,000 of 50,000/.test(await pg.textContent('body')),'toolkit computes contribution');
  await pg.selectOption('select[aria-label=Instrument]','avoid'); ok(/Does not count/.test(await pg.textContent('body')),'toolkit: avoidance does not count');
  // rating form validation + submit
  await pg.goto(B+'/app/ratings/new'); await pg.fill('#project_name','E2E Forest Project'); 
  await pg.click('button:has-text("Calculate rating")'); const invalid=await pg.locator('form:has(#project_name)').evaluate(e=>!e.checkValidity()); ok(invalid,'rating form blocks incomplete answers');
  for(const name of await pg.evaluate(()=>[...new Set([...document.querySelectorAll('input[type=radio]')].map(i=>i.name))])) await pg.locator(`input[name="${name}"][value="100"]`).check({force:true});
  await pg.click('button:has-text("Calculate rating")'); await pg.waitForTimeout(3500);
  const alert=await pg.locator('p[role=alert]').first().textContent().catch(()=>null);
  console.log('INFO rating submit result ->', pg.url().replace(B,''), '|', alert);
  // contact + newsletter
  await pg.goto(B+'/get-in-touch'); await pg.fill('#c-name','E2E'); await pg.fill('#c-email','e2e@example.com'); await pg.fill('#c-msg','Testing the contact form end to end.'); await pg.click('button:has-text("Send message")'); await pg.waitForSelector('p[role=status]'); console.log('INFO contact ->', await pg.textContent('p[role=status]'));
  // logout / login cycle
  await pg.goto(B+'/app'); await pg.click('button:has-text("Sign out")'); await pg.waitForURL(B+'/'); ok(true,'sign out from app shell');
  await pg.goto(B+'/login'); await pg.fill('#email',email); await pg.fill('#password',pw); await pg.click('button[type=submit]'); await pg.waitForURL('**/app'); ok(true,'sign in again');
  await pg.goto(B+'/login'); ok(pg.url().endsWith('/app'),'logged-in user redirected away from /login');
  ok(errs.length===0,'no console/page errors'+(errs.length?': '+[...new Set(errs)].join(' | '):''));
  console.log(fails?`\n${fails} FAILURES`:'\nALL PASSED'); await b.close(); process.exit(fails?1:0);
})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
