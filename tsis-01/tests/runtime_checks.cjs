/* Executes actual app.js with HTML-derived instrumented DOM; NOT a browser. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname,'..');
const fixture = JSON.parse(execFileSync('python3',[path.join(__dirname,'source_checks.py'),'--fixture'],{encoding:'utf8'}));
const source = fs.readFileSync(path.join(root,'site/app.js'),'utf8');
const dictionaries = Object.fromEntries(['kk','ru','en'].map(lang=>[lang,JSON.parse(fs.readFileSync(path.join(root,`site/lang/${lang}.json`),'utf8'))]));
const tick = () => new Promise(resolve=>setImmediate(resolve));
function node(raw) {
  const classes = new Set((raw.attrs.class || '').split(' '));
  const listeners = {};
  return {
    attrs:{...raw.attrs}, dataset:{i18n:raw.attrs['data-i18n'],i18nAria:raw.attrs['data-i18n-aria'],i18nAlt:raw.attrs['data-i18n-alt']},
    textContent:raw.text, value:raw.attrs.id==='language'?'en':'', hidden:'hidden' in raw.attrs,
    content:raw.attrs.content, lang:raw.attrs.lang, focused:false,
    set innerHTML(value){throw Error('Unsafe HTML sink used');},
    classList:{add(c){classes.add(c)},toggle(c,on){on?classes.add(c):classes.delete(c)},contains(c){return classes.has(c)}},
    addEventListener(event,fn){listeners[event]=fn},
    dispatch(event,data={}){listeners[event]?.(data)},
    setAttribute(key,value){this.attrs[key]=value},getAttribute(key){return this.attrs[key]},
    focus(){this.focused=true}
  };
}
async function setup(url='https://example.test/portfolio/?ref=course#projects', fetchOverride) {
  const pairs=fixture.map(raw=>({raw,node:node(raw)}));
  const byId=id=>pairs.find(x=>x.raw.attrs.id===id)?.node;
  const textNodes=pairs.filter(x=>'data-i18n' in x.raw.attrs).map(x=>x.node);
  const ariaNodes=pairs.filter(x=>'data-i18n-aria' in x.raw.attrs).map(x=>x.node);
  const altNodes=pairs.filter(x=>'data-i18n-alt' in x.raw.attrs).map(x=>x.node);
  const windowListeners={}, documentListeners={}, requests=[];
  let timerId=0;
  const timers=new Map();
  const clearedTimers=[];
  function setTimeoutControlled(callback, delay) {
    const id=++timerId;
    timers.set(id,{callback,delay});
    return id;
  }
  function clearTimeoutControlled(id) {
    clearedTimers.push(id);
    timers.delete(id);
  }
  const window={location:{href:url},addEventListener(type,fn){windowListeners[type]=fn},history:{replaceState(_s,_t,newUrl){window.location.href=String(newUrl)}}};
  const htmlNode=pairs.find(x=>x.raw.tag==='html').node;
  const description=pairs.find(x=>x.raw.tag==='meta'&&x.raw.attrs.name==='description').node;
  const document={title:pairs.find(x=>x.raw.tag==='title').raw.text,documentElement:htmlNode,
    querySelectorAll(selector){if(selector==='[data-i18n]')return textNodes;if(selector==='[data-i18n-aria]')return ariaNodes;if(selector==='[data-i18n-alt]')return altNodes;throw Error('Unknown selector '+selector)},
    querySelector(selector){if(selector.startsWith('#'))return byId(selector.slice(1));if(selector==='.menu-toggle')return pairs.find(x=>x.raw.attrs.class==='menu-toggle').node;if(selector==='meta[name="description"]')return description;throw Error('Unknown selector '+selector)},
    addEventListener(type,fn){documentListeners[type]=fn}};
  const fetch=async resource=>{requests.push(resource);if(fetchOverride)return fetchOverride(resource);const lang=resource.split('?')[0].match(/lang\/(kk|ru|en)\.json$/)?.[1];assert.ok(lang,'Only allowlisted local fetch');return {ok:true,json:async()=>structuredClone(dictionaries[lang])}};
  vm.runInNewContext(source,{document,window,fetch,URL,Map,Set,Error,console,setTimeout:setTimeoutControlled,clearTimeout:clearTimeoutControlled},{filename:'actual-site-app.js'});
  await tick();
  return {document,window,htmlNode,description,byId,textNodes,ariaNodes,altNodes,requests,windowListeners,documentListeners,timers,clearedTimers,
    async fireTimer(id) {
      const timer=timers.get(id);
      assert.ok(timer,'Timer must be pending');
      timers.delete(id);
      timer.callback();
      await tick();
    },
    menu:pairs.find(x=>x.raw.attrs.class==='menu-toggle').node,
    async submit(lang){byId('language').value=lang;let prevented=false;byId('language-form').dispatch('submit',{preventDefault(){prevented=true}});assert.equal(prevented,true);await tick()},
    assertLanguage(lang,message='applied'){
      assert.equal(htmlNode.lang,lang);assert.equal(document.title,dictionaries[lang].metaTitle);assert.equal(description.content,dictionaries[lang].metaDescription);
      for(const n of textNodes)assert.equal(n.textContent,dictionaries[lang][n.dataset.i18n==='ready'?message:n.dataset.i18n]);
      for(const n of ariaNodes)assert.equal(n.attrs['aria-label'],dictionaries[lang][n.dataset.i18nAria]);
      for(const n of altNodes)assert.equal(n.attrs.alt,dictionaries[lang][n.dataset.i18nAlt]);
      const state=new URL(window.location.href);assert.equal(state.searchParams.get('lang'),lang);assert.equal(state.pathname,'/portfolio/');assert.equal(state.hash,'#projects');assert.equal(state.searchParams.get('ref'),'course');assert.equal(byId('language').value,lang);assert.equal(byId('language-form').attrs['aria-busy'],'false');assert.equal(byId('language').attrs.disabled,undefined);
    }
  };
}
let passed=0,failed=0;
async function test(name,fn){try{await fn();passed++;console.log(`PASS R-${String(passed+failed).padStart(2,'0')}: ${name}`)}catch(error){failed++;console.log(`FAIL R-${String(passed+failed).padStart(2,'0')}: ${name}: ${error.stack}`)}}
(async()=>{
  await test('Initial English includes ready feedback and preserves URL state',async()=>{const h=await setup();h.assertLanguage('en','ready');assert.equal(h.requests.length,0)});
  for(const lang of ['kk','ru','en'])await test(`Submit ${lang}: all text, metadata, aria, lang and URL`,async()=>{const h=await setup();await h.submit(lang);h.assertLanguage(lang)});
  await test('Supported initial query renders requested language',async()=>{const h=await setup('https://example.test/portfolio/?ref=course&lang=kk#projects');h.assertLanguage('kk','ready')});
  for(const value of ['<script>alert(1)</script>','__proto__','','fr','EN'])await test(`Unsupported value ${JSON.stringify(value)} safely normalizes to English`,async()=>{const h=await setup(`https://example.test/portfolio/?ref=course&lang=${encodeURIComponent(value)}#projects`);h.assertLanguage('en','unsupported');assert.equal(h.requests.length,0)});
  await test('Network failure after Russian returns all content to English',async()=>{const h=await setup(undefined,async resource=>{if(resource.includes('kk'))throw Error('Instrumented network failure');return {ok:true,json:async()=>structuredClone(dictionaries.ru)}});await h.submit('ru');h.assertLanguage('ru');await h.submit('kk');h.assertLanguage('en','unavailable')});
  for(const mode of ['http','json','missing-key','wrong-type'])await test(`${mode} translation response produces explicit English fallback`,async()=>{const h=await setup(undefined,async()=>({ok:mode!=='http',json:async()=>{if(mode==='json')throw SyntaxError('Instrumented invalid JSON');const data=structuredClone(dictionaries.kk);if(mode==='missing-key')delete data.ready;if(mode==='wrong-type')data.heroName=42;return data}}));await h.submit('kk');h.assertLanguage('en','unavailable')});
  await test('Race: late Kazakh success cannot overwrite newer Russian selection',async()=>{let resolveKk;const h=await setup(undefined,resource=>resource.includes('kk')?new Promise(resolve=>{resolveKk=resolve}):Promise.resolve({ok:true,json:async()=>dictionaries.ru}));await h.submit('kk');await h.submit('ru');h.assertLanguage('ru');resolveKk({ok:true,json:async()=>dictionaries.kk});await tick();h.assertLanguage('ru')});
  await test('Race: stale request failure cannot overwrite newer English selection',async()=>{let rejectKk;const h=await setup(undefined,()=>new Promise((_resolve,reject)=>{rejectKk=reject}));await h.submit('kk');await h.submit('en');h.assertLanguage('en');rejectKk(Error('Instrumented late failure'));await tick();h.assertLanguage('en')});
  await test('Popstate reads URL language while preserving section and other query',async()=>{const h=await setup();h.window.location.href='https://example.test/portfolio/?ref=course&lang=ru#projects';h.windowListeners.popstate();await tick();h.assertLanguage('ru','ready')});
  await test('Menu click, Escape focus restoration and navigation close',async()=>{const h=await setup();assert.equal(h.menu.hidden,false);h.menu.dispatch('click');assert.equal(h.menu.attrs['aria-expanded'],'true');assert.equal(h.byId('main-nav').classList.contains('is-open'),true);h.documentListeners.keydown({key:'Escape'});assert.equal(h.menu.attrs['aria-expanded'],'false');assert.equal(h.menu.focused,true);h.menu.dispatch('click');h.byId('main-nav').dispatch('click',{target:{closest:()=>({})}});assert.equal(h.menu.attrs['aria-expanded'],'false')});
  await test('Pending request announces loading in currently displayed Russian and keeps controls enabled',async()=>{
    const h=await setup(undefined,resource=>resource.includes('kk')?new Promise(()=>{}):Promise.resolve({ok:true,json:async()=>dictionaries.ru}));
    await h.submit('ru');
    assert.equal(h.timers.size,0,'Success clears deadline');
    await h.submit('kk');
    assert.equal(h.htmlNode.lang,'ru');
    assert.equal(h.byId('language-status').textContent,dictionaries.ru.loading);
    assert.equal(h.byId('language-form').attrs['aria-busy'],'true');
    assert.equal(h.byId('language').attrs.disabled,undefined);
    assert.equal(h.byId('language-form').attrs.disabled,undefined);
    const [id,timer]=[...h.timers][0];
    assert.equal(timer.delay,8000);
    await h.fireTimer(id);
    h.assertLanguage('en','unavailable');
    assert.equal(h.timers.size,0);
    assert.ok(h.clearedTimers.includes(id),'Timeout handle cleared in finally');
  });
  await test('Pending request announces loading in currently displayed Kazakh',async()=>{
    const h=await setup(undefined,resource=>resource.includes('ru')?new Promise(()=>{}):Promise.resolve({ok:true,json:async()=>dictionaries.kk}));
    await h.submit('kk');h.assertLanguage('kk');
    await h.submit('ru');
    assert.equal(h.htmlNode.lang,'kk');
    assert.equal(h.byId('language-status').textContent,dictionaries.kk.loading);
    assert.equal(h.byId('language-form').attrs['aria-busy'],'true');
    await h.fireTimer([...h.timers.keys()][0]);h.assertLanguage('en','unavailable');assert.equal(h.timers.size,0);
  });
  await test('Pending initial request announces English loading without changing URL early',async()=>{
    const h=await setup('https://example.test/portfolio/?ref=course&lang=kk#projects',()=>new Promise(()=>{}));
    assert.equal(h.byId('language-status').textContent,dictionaries.en.loading);
    assert.equal(h.byId('language-form').attrs['aria-busy'],'true');
    assert.equal(h.htmlNode.lang,'en');
    assert.equal(new URL(h.window.location.href).searchParams.get('lang'),'kk');
    await h.fireTimer([...h.timers.keys()][0]);
    h.assertLanguage('en','unavailable');
  });
  await test('JSON decoding shares the same 8-second deadline as fetch',async()=>{
    const h=await setup(undefined,async()=>({ok:true,json:()=>new Promise(()=>{})}));
    await h.submit('kk');
    assert.equal(h.timers.size,1);
    const [id,timer]=[...h.timers][0];assert.equal(timer.delay,8000);
    await h.fireTimer(id);h.assertLanguage('en','unavailable');assert.equal(h.timers.size,0);
  });
  await test('Stale deadline cannot overwrite a newer successful selection or busy state',async()=>{
    const h=await setup(undefined,resource=>resource.includes('kk')?new Promise(()=>{}):Promise.resolve({ok:true,json:async()=>dictionaries.ru}));
    await h.submit('kk');const stale=[...h.timers.keys()][0];
    await h.submit('ru');h.assertLanguage('ru');
    assert.equal(h.timers.size,1,'Only stale pending deadline remains');
    await h.fireTimer(stale);h.assertLanguage('ru');assert.equal(h.timers.size,0);
  });
  await test('Stale deadline does not clear busy for a newer pending request',async()=>{
    const h=await setup(undefined,()=>new Promise(()=>{}));
    await h.submit('kk');const older=[...h.timers.keys()][0];
    await h.submit('ru');const newer=[...h.timers.keys()].find(id=>id!==older);
    await h.fireTimer(older);
    assert.equal(h.byId('language-form').attrs['aria-busy'],'true');
    assert.equal(h.byId('language-status').textContent,dictionaries.en.loading);
    await h.fireTimer(newer);h.assertLanguage('en','unavailable');assert.equal(h.timers.size,0);
  });
  await test('Invalid selection while pending clears busy and survives stale timeout',async()=>{
    const h=await setup(undefined,()=>new Promise(()=>{}));
    await h.submit('kk');const stale=[...h.timers.keys()][0];
    await h.submit('fr');h.assertLanguage('en','unsupported');
    await h.fireTimer(stale);h.assertLanguage('en','unsupported');assert.equal(h.timers.size,0);
  });
  await test('HTTP, JSON and validation failures clear deadline handles and busy state',async()=>{
    for(const mode of ['network','http','json','validation']) {
      const h=await setup(undefined,async()=>{
        if(mode==='network')throw Error('network');
        return {ok:mode!=='http',json:async()=>{if(mode==='json')throw Error('json');return {}}};
      });
      await h.submit('kk');h.assertLanguage('en','unavailable');
      assert.equal(h.timers.size,0,mode);assert.equal(h.clearedTimers.length,1,mode);
    }
  });
  await test('Post-timeout late JSON result cannot replace fallback or cache timed-out content',async()=>{
    let finishJson;let calls=0;
    const h=await setup(undefined,async()=>{calls++;return {ok:true,json:()=>new Promise(resolve=>{finishJson=resolve})}});
    await h.submit('kk');await h.fireTimer([...h.timers.keys()][0]);h.assertLanguage('en','unavailable');
    finishJson(dictionaries.kk);await tick();h.assertLanguage('en','unavailable');
    await h.submit('kk');assert.equal(calls,2,'Timed-out dictionary not cached');
    await h.fireTimer([...h.timers.keys()][0]);h.assertLanguage('en','unavailable');
  });
  console.log(`\nSUMMARY: ${passed} PASS, ${failed} FAIL`);
  console.log('LIMITS: actual app.js in Node vm with HTML-derived instrumented DOM, simulated events, controlled timers and local dictionary fetch responses; not browser layout, focus order, network integration, public deployment, external-service availability or independent language review.');
  process.exitCode=failed?1:0;
})();
