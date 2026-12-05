#!/usr/bin/env node
'use strict';
// Runs entirely in an isolated DOM. Dependencies are pinned by npm ci.
// No resource loader is enabled; every fetch is mocked before any app code runs.
const {JSDOM}=require('jsdom');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(process.env.SITE_ROOT||path.resolve(__dirname,'..'));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
let assertions=0;
function setup(file,query='',mode='ok',options={}){
 const dom=new JSDOM(read(file),{url:'https://example.invalid/'+file.replace('index.html','')+query,runScripts:'outside-only'});
 const w=dom.window,posts=[],events=[],errors=[];
 if(options.now)w.Date.now=()=>options.now.value;
 for(const [key,value] of Object.entries(options.storage||{}))w.sessionStorage.setItem(key,value);
 w.fetch=async(url,opts)=>{posts.push({url,data:Object.fromEntries(opts.body.entries())});if(mode==='network')throw Error('offline');if(mode==='timeout')return new Promise(()=>{});return{ok:mode==='ok',status:mode==='ok'?200:422};};
 const set=w.setTimeout.bind(w);w.setTimeout=(fn,ms)=>set(fn,ms===15000?(mode==='timeout'?5:100):0);
 w.AbortController=AbortController;w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.matchMedia=()=>({matches:true,addEventListener(){}});w.gtag=(...a)=>events.push(a);w.MG_ANALYTICS_OK=true;
 w.addEventListener('error',e=>errors.push(e.message));
 w.eval(read('assets/site-config.js'));
 w.eval(read('assets/campaign-context.js'));
 w.eval(read('assets/form-metrics.js'));
 w.eval(read('assets/form-core.js'));
 const $=s=>w.document.querySelector(s);
 const submit=form=>form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
 const settle=async()=>{await new Promise(r=>setTimeout(r,20));assert.deepEqual(errors,[]);};
 return{dom,w,posts,events,$,submit,settle};
}
function oneRequired(form,visibleFields=['phone']){
 assert.deepEqual([...form.querySelectorAll('[required]')].map(el=>el.name),['phone']);
 assert.equal(form.querySelector('details').open,false);
 assert.deepEqual([...form.querySelectorAll('input:not([type=hidden]),textarea,select')].filter(el=>!el.closest('details')&&el.name!=='_gotcha').map(el=>el.name),visibleFields);
 assertions++;
}
(async()=>{
 // Card visitors use the same rendered phone-only form and single transport.
 const cardQuery='?utm_source=business_card&utm_medium=print&utm_campaign=evergreen&utm_content=owner_card&card_entry=owner_card';
 const cardFields=['card_source','card_medium','card_campaign','card_variant','card_entry_path','card_touch_at','card_touch_version'];
 const clock={value:Date.parse('2026-12-04T17:00:00.000Z')};
 const earlier=setup('projects/index.html','?utm_source=google&utm_medium=organic&utm_campaign=original','ok',{now:clock});
 const priorStorage=Object.fromEntries(Object.entries(earlier.w.sessionStorage));
 earlier.dom.window.close();
 for(const prior of [false,true])for(const fullDetails of [false,true]){
  const h=setup('estimate/index.html',cardQuery,'ok',{now:clock,storage:prior?priorStorage:{}});
  h.w.eval(read('assets/quick-request.js'));
  const f=h.$('#quickRequest');oneRequired(f);
  assert.equal(h.$('h1').textContent,'Request a quote for your property.');
  assert.equal(h.$('#requestSubmit').textContent,'Request a quote');
  assert.equal(h.$('.work-link a').getAttribute('href'),'/projects/');
  assert.match(decodeURIComponent(h.$('[data-contact=text]').href),/my property/);
  assert.equal(h.$('.service-descriptor').textContent,'Residential and commercial landscaping.');
  assert.doesNotMatch(h.$('main').textContent,/your yard|—/);
  f.elements.phone.value='4235550100';
  if(fullDetails){
   f.querySelector('details').open=true;
   f.elements.service.value='mulch';f.elements.service.dispatchEvent(new h.w.Event('change'));
   f.elements.name.value='Synthetic Example';f.elements.email.value='example@example.invalid';
   f.elements.address.value='37664';f.elements.message.value='Please quote the front beds';
  }
  // Hidden inputs are untrusted: validated context must replace their values.
  for(const key of cardFields){const input=h.w.document.createElement('input');input.type='hidden';input.name=key;input.value='untrusted';f.append(input);}
  h.submit(f);h.submit(f);await h.settle();h.submit(f);await h.settle();
  assert.equal(h.posts.length,1);
  const payload=h.posts[0].data;
  assert.equal(payload.source,'instant-estimator');
  assert.equal(payload.utm_source,prior?'google':'business_card');
  assert.equal(payload.utm_campaign,prior?'original':'evergreen');
  assert.equal(payload.landing_path,prior?'/projects/':'/estimate/');
  assert.equal(payload.card_source,'business_card');assert.equal(payload.card_medium,'print');
  assert.equal(payload.card_campaign,'evergreen');assert.equal(payload.card_variant,'owner_card');
  assert.equal(payload.card_entry_path,'/card');assert.equal(payload.card_touch_version,'1');
  assert.equal(payload.card_touch_at,new Date(clock.value).toISOString());
  assert.ok(payload.submission_id);assert.ok(!Number.isNaN(Date.parse(payload.submitted_at)));
  assert.equal(payload.message,fullDetails?'Please quote the front beds':'');
  assert.equal(payload.project_scope,payload.message);
  assert.equal(payload.email,fullDetails?'example@example.invalid':'');
  assert.equal(payload.service,fullDetails?'Mulch & beds':'Not specified');
  assert.doesNotMatch(JSON.stringify(h.events),/4235550100|Synthetic Example|front beds|example@example|card_touch_at|submission_id|untrusted/);
  for(const event of h.events.filter(e=>['mg_form_attempt','mg_form_accepted','lead_submit','generate_lead'].includes(e[1]))){
   assert.equal(event[2].card_source,'business_card');assert.equal(event[2].card_variant,'owner_card');
  }
  h.dom.window.close();assertions++;
 }
 // Keeping the marked document open cannot recapture an expired touch on submit.
 for(const query of [cardQuery,'?card_entry=unknown','?card_entry=owner_card&card_entry=owner_card','']){
  const now={value:clock.value};
  const h=setup('estimate/index.html',query,'ok',{now});h.w.eval(read('assets/quick-request.js'));
  const f=h.$('#quickRequest');f.elements.phone.value='4235550100';
  for(const key of cardFields){const input=h.w.document.createElement('input');input.type='hidden';input.name=key;input.value='stale';f.append(input);}
  const entryCount=h.events.filter(e=>e[1]==='mg_card_entry').length;
  now.value+=30*60*1000+1;h.submit(f);await h.settle();
  assert.equal(h.posts.length,1);for(const key of cardFields)assert.equal(key in h.posts[0].data,false);
  assert.equal(h.events.filter(e=>e[1]==='mg_card_entry').length,entryCount);
  for(const event of h.events.filter(e=>['mg_form_attempt','mg_form_accepted'].includes(e[1])))assert.equal('card_source' in event[2],false);
  h.dom.window.close();assertions++;
 }
 // Legacy initial/reset contracts become idle/submitting visibility checks.
 // Each controller is terminal; there is no old estimator screen to reset.
 {
  const h=setup('estimate/index.html');
  try{
   const result=h.$('#requestResult'),f=h.$('#quickRequest');
   assert.equal(result.hidden,true,'static markup cannot claim delivery');
   assert.equal(result.textContent.trim(),'');
   h.w.eval(read('assets/quick-request.js'));
   assert.equal(result.hidden,true,'binding cannot claim delivery');
   const deadlines=[];
   h.w.setTimeout=(fn,ms)=>{deadlines.push({fn,ms});return deadlines.length;};
   h.w.clearTimeout=()=>{};
   h.w.fetch=(url,opts)=>{h.posts.push({url,data:Object.fromEntries(opts.body.entries())});return new Promise(()=>{});};
   f.elements.phone.value='4235550100';
   h.submit(f);await Promise.resolve();
   assert.equal(f.getAttribute('aria-busy'),'true');
   assert.equal(f.hidden,false);
   assert.equal(result.hidden,true,'pending delivery cannot show a success panel');
   assert.equal(result.textContent.trim(),'');
   assert.equal(h.events.some(e=>e[1]==='mg_form_accepted'),false);
   assert.equal(deadlines.length,1);assert.equal(deadlines[0].ms,15000);
   // Complete the mocked attempt so no controller is left pending at teardown.
   deadlines[0].fn();await h.settle();
   assert.match(result.textContent,/couldn’t confirm/);
   assertions++;
  }finally{h.dom.window.close();}
 }
 // Native forms stay usable when scripts cannot load. Never submit these DOMs.
 for(const [page, ids] of [['index.html',['heroIntakeForm','intakeForm']],['estimate/index.html',['quickRequest']]]){
  const dom=new JSDOM(read(page));
  for(const id of ids){
   const form=dom.window.document.getElementById(id), phone=form.elements.phone;
   assert.equal(form.noValidate,false);
   for(const value of ['', '12345', 'abc']){phone.value=value;assert.equal(form.checkValidity(),false);}
   for(const value of ['4235550100', '(423) 555-0100', '+1 423 555 0100']){phone.value=value;assert.equal(form.checkValidity(),true);}
   assertions++;
  }
  if(page==='index.html')for(const cta of dom.window.document.querySelectorAll('.cta-repeat .cta-jump')){
   assert.equal(cta.tagName,'A');assert.ok(dom.window.document.querySelector(cta.getAttribute('href')));assertions++;
  }
  dom.window.close();
 }
 // Adding privacy beside a form must not count as entering the price planner.
 for(const page of ['areas/kingsport/index.html','services/cleanup/index.html']){
  const h=setup(page);
  Object.defineProperty(h.w.document,'currentScript',{value:h.$('script[src^="/assets/quote-block.js"]')});
  h.w.eval(read('assets/quote-block.js'));
  const privacy=h.$('.mgqb a[href^="/privacy/"]');
  privacy.addEventListener('click',e=>e.preventDefault());privacy.click();
  assert.equal(h.events.filter(e=>e[1]==='estimator_entry').length,0);
  const planner=h.$('.mgqb a[href="/estimate/planning/"]');
  if(planner){planner.addEventListener('click',e=>e.preventDefault());planner.click();assert.equal(h.events.filter(e=>e[1]==='estimator_entry').length,1);}
  assert.equal(h.posts.length,0);h.dom.window.close();assertions++;
 }
 for(const query of ['', '?service=cleanup','?service=mulch','?service=brush','?service=mowing&size=midsize&freq=biweekly']){
  const h=setup('estimate/index.html',query);h.w.eval(read('assets/quick-request.js'));const f=h.$('#quickRequest');oneRequired(f);
  f.elements.phone.value='(423) 555-0100';h.submit(f);h.submit(f);await h.settle();
  assert.equal(h.posts.length,1);assert.equal(h.posts[0].data.phone,'(423) 555-0100');assert.equal(h.posts[0].data.message,'');assert.match(h.$('#requestResult').textContent,/request was sent/);assert.equal(f.hidden,true);
  assert.equal(h.events.some(e=>JSON.stringify(e).includes('555-0100')),false);assert.equal(h.events.some(e=>e[1]==='generate_lead'&&'value' in e[2]),false);
  if(query.includes('size=')){assert.equal(h.posts[0].data.lawn_size,'midsize');assert.equal(h.posts[0].data.frequency,'biweekly');}
  h.dom.window.close();assertions++;
 }
 for(const mode of ['http','network','timeout']){
  const h=setup('estimate/index.html','',mode);h.w.eval(read('assets/quick-request.js'));const f=h.$('#quickRequest');f.elements.phone.value='4235550100';f.elements.message.value='Please mulch <b>these beds</b>';h.submit(f);await h.settle();
  assert.match(h.$('#requestResult').textContent,/couldn’t confirm/);assert.equal(h.posts.length,1);assert.equal(h.events.some(e=>e[1]==='generate_lead'),false);
  const a=h.$('[data-contact=text]');a.addEventListener('click',e=>e.preventDefault());a.click();assert.doesNotMatch(decodeURIComponent(a.href),/mulch <b>these beds<\/b>/);assert.equal(f.elements.message.value,'Please mulch <b>these beds</b>');assert.match(h.$('.request-recovery textarea').value,/mulch <b>these beds<\/b>/);assert.equal(h.posts.length,1);h.dom.window.close();assertions++;
 }
 {
  const h=setup('estimate/index.html','?service=mulch');h.w.eval(read('assets/quick-request.js'));const f=h.$('#quickRequest');
  h.submit(f);await h.settle();assert.equal(h.posts.length,0);assert.equal(f.elements.phone.getAttribute('aria-invalid'),'true');
  f.elements.phone.value='4235550100';f.elements.email.value='invalid';h.submit(f);await h.settle();assert.equal(h.posts.length,0);assert.equal(f.querySelector('details').open,true);
  f.elements.email.value='';f.elements.message.value='Mulch two beds';f.elements.name.value='Test';f.elements.address.value='37664';h.submit(f);await h.settle();assert.equal(h.posts[0].data.message,'Mulch two beds');assert.equal(h.posts[0].data.project_scope,'Mulch two beds');assert.equal(h.posts[0].data.name,'Test');assert.equal(h.posts[0].data.address,'37664');h.dom.window.close();assertions++;
 }
 // Text destinations are ready before click and follow the allowed service.
 {
  const h=setup('estimate/index.html','?service=cleanup');
  Object.defineProperty(h.w.navigator,'userAgent',{value:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'});
  h.w.eval(read('assets/quick-request.js'));
  const sms=h.$('[data-contact=text]'),service=h.$('#quickRequest').elements.service;
  assert.match(sms.href,/&body=/);assert.match(decodeURIComponent(sms.href),/property cleanup/);
  service.value='mulch';service.dispatchEvent(new h.w.Event('change'));
  assert.match(decodeURIComponent(sms.href),/mulch and beds/);assert.equal(h.posts.length,0);
  h.dom.window.close();assertions++;
 }
 {
  const h=setup('estimate/planning/index.html');h.w.eval(read('assets/pricing.js'));h.w.eval(read('assets/planning-range.js'));assert.equal(h.$('form'),null);
  for(const svc of ['mowing','maintenance'])for(const size of ['compact','midsize','spacious','estate'])for(const freq of ['weekly','biweekly','onetime']){
   h.$('#plan-service').value=svc;h.$('#plan-size').value=size;h.$('#plan-frequency').value=freq;h.$('#plan-size').dispatchEvent(new h.w.Event('change'));
   const e=h.w.MG_PRICING.calc(svc,size,freq);assert.equal(h.$('#plan-result').textContent,h.w.MG_PRICING.money(e.low)+'–'+h.w.MG_PRICING.money(e.high)+' per visit · '+e.freqLabel);
  }
  assert.equal(h.posts.length,0);h.dom.window.close();assertions+=24;
 }
 // Both homepage forms accept phone-only and keep optional input in the same request.
 for(const id of ['heroIntakeForm','intakeForm']){
  const h=setup('index.html');const script=read('assets/home-forms.js');
  h.w.eval(script);const f=h.$('#'+id);oneRequired(f,['phone','service','address']);f.elements.phone.value='4235550100';f.elements.email.value='bad';h.submit(f);await h.settle();assert.equal(h.posts.length,0);assert.equal(f.querySelector('details').open,true);
  f.elements.email.value='';f.elements.message.value='Please quote a cleanup';h.submit(f);h.submit(f);await h.settle();assert.equal(h.posts.length,1);assert.equal(h.posts[0].data.message,'Please quote a cleanup');h.dom.window.close();assertions++;
 }
 // Every service and area request reaches the same automation route once.
 const quotePages = ['services/mowing/index.html','services/maintenance/index.html','services/cleanup/index.html','services/mulch/index.html','services/brush-clearing/index.html','areas/kingsport/index.html','areas/johnson-city/index.html','areas/bristol/index.html'];
 for(const page of quotePages)for(const fullDetails of [false,true]){
  const h=setup(page);const mount=h.$('script[src^="/assets/quote-block.js"]');Object.defineProperty(h.w.document,'currentScript',{value:mount});h.w.eval(read('assets/quote-block.js'));
  const f=h.$('.mgqb form');oneRequired(f);f.elements.phone.value='4235550100';
  if(fullDetails){f.elements.message.value='Project details';f.elements.name.value='Example Customer';f.elements.email.value='example@example.invalid';f.elements.address.value='37664';}
  h.submit(f);h.submit(f);await h.settle();h.submit(f);await h.settle();
  assert.equal(h.posts.length,1,page+' sends once to Formspree for server-side routing');
  const routed=h.posts.find(p=>p.url===h.w.MG_SITE_CONFIG.forms.formspree);
  assert.ok(routed);assert.ok(routed.data.submission_id);
  assert.equal(h.posts.some(p=>p.url.includes('hooks.zapier.com')),false);
  assert.equal(routed.data.phone,'4235550100');assert.equal(routed.data.source,'quote-block');
  assert.equal(routed.data.message,fullDetails?'Project details':'');
  assert.equal(routed.data.name,fullDetails?'Example Customer':'');assert.equal(routed.data.email,fullDetails?'example@example.invalid':'');assert.equal(routed.data.address,fullDetails?'37664':'');
  assert.equal(routed.data.area,mount.getAttribute('data-area')||undefined);
  assert.equal(routed.data.submitting_path,'/'+page.replace('index.html',''));assert.ok(routed.data.service);
  assert.doesNotMatch(JSON.stringify(h.events),/4235550100|Example Customer|Project details|example@example/);
  h.dom.window.close();assertions++;
 }
 // Exercise complete adapters with each transport outcome and broken telemetry.
 // A terminal result must never reopen submission or expose entered details in URLs.
 const variants=[
  {page:'index.html',script:'home-forms',form:'#heroIntakeForm',success:'#heroThanks',error:'#heroError',location:'hero',posts:1},
  {page:'index.html',script:'home-forms',form:'#intakeForm',success:'#intakeThanks',error:'#intakeError',location:'detailed',posts:1},
  {page:'estimate/index.html',script:'quick-request',form:'#quickRequest',success:'#requestResult',error:'#requestResult',location:'estimator',posts:1},
  {page:'services/cleanup/index.html',script:'quote-block',form:'.mgqb form',success:'.mgqb-panel',error:'.mgqb-panel',location:'quote_block',posts:1}
 ];
 for(const v of variants)for(const mode of ['ok','http','network','timeout'])for(const tracker of ['working','throwing']){
  const h=setup(v.page,'',mode);
  if(tracker==='throwing')h.w.gtag=(...args)=>{h.events.push(args);throw Error('synthetic tracker failure');};
  if(v.script==='quote-block')Object.defineProperty(h.w.document,'currentScript',{value:h.$('script[src^="/assets/quote-block.js"]')});
  h.w.eval(read('assets/'+v.script+'.js'));
  const f=h.$(v.form);f.elements.phone.value='4235550100';
  if(f.elements.service)f.elements.service.value='cleanup';
  f.elements.message.value='Private note 42 Test Street';
  h.submit(f);h.submit(f);await h.settle();
  const visible=el=>el&&!el.hidden&&el.style.display!=='none';
  assert.equal(visible(f),false,v.location+' '+mode+' hides completed form');
  assert.equal(f.hasAttribute('aria-busy'),false);
  const result=h.$(mode==='ok'?v.success:v.error);
  assert.equal(visible(result),true);
  assert.match(result.textContent,mode==='ok'?/request was sent/:/couldn’t confirm/);
  if(v.location==='estimator'){
   // Assert rendered copy, not obsolete submissionStatus/checkmark source text.
   assert.doesNotMatch(result.textContent,/automatically|texted shortly|visit is booked|jobber/i);
   if(mode==='ok'){
    assert.match(result.textContent,/can text us/i);
    assert.doesNotMatch(result.textContent,/saved|confirmed|booked/i);
   }else{
    assert.doesNotMatch(result.querySelector('h2').textContent,/request was sent|success/i);
    assert.match(result.textContent,/may already have arrived/i);
    assert.match(result.textContent,/text or call/i);
    for(const [kind,scheme] of [['text','sms:'],['call','tel:']]){
     const link=h.$('[data-contact='+kind+']');
     assert.equal(visible(link),true);assert.ok(link.href.startsWith(scheme));
    }
   }
  }
  if(v.success!==v.error)assert.equal(visible(h.$(mode==='ok'?v.error:v.success)),false);
  const accepted=h.events.filter(e=>e[1]==='mg_form_accepted');
  assert.equal(accepted.length,mode==='ok'?1:0);
  assert.equal(h.events.filter(e=>e[1]==='mg_form_attempt').length,1);
  if(mode==='ok')assert.equal(accepted[0][2].service,'cleanup');
  else{
   const failure=h.events.find(e=>e[1]==='mg_form_error');
   assert.equal(failure[2].reason,{http:'http_rejected',network:'network_failure',timeout:'timeout'}[mode]);
   assert.equal(h.events.some(e=>['lead_submit','generate_lead'].includes(e[1])),false);
   const recovery=result.querySelector('.request-recovery textarea');
   assert.match(recovery.value,/Private note 42 Test Street/);
   assert.equal(recovery.readOnly,true);assert.equal(recovery.getAttribute('data-clarity-mask'),'true');
  }
  h.submit(f);await h.settle();assert.equal(h.posts.length,v.posts);
  assert.doesNotMatch(JSON.stringify(h.events),/4235550100|Test Street|Private note/);
  for(const a of h.w.document.querySelectorAll('a[href^="sms:"]'))assert.doesNotMatch(decodeURIComponent(a.href),/4235550100|Test Street|Private note/);
  h.dom.window.close();assertions++;
 }
 console.log('PASS '+assertions+' quick-request, validation, delivery, homepage/service-form and calculator checks; 0 live requests.');
})().catch(e=>{console.error(e);process.exit(1);});
