const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const script = fs.readFileSync(require('node:path').join(__dirname, '../assets/js/language.js'), 'utf8');
function run({languages=['en'],locale='en',pageKey='README.md',pathname='/ludigeeks/',search='',saved=null,hash=''}) {
  let target=null, preference=saved;
  vm.runInNewContext(script, {
    document:{body:{dataset:{locale,siteBase:'/ludigeeks',pageKey}}},
    location:{pathname,search,hash,replace: x=>target=x},
    navigator:{languages},URLSearchParams,
    localStorage:{getItem:()=>preference,setItem:(_,v)=>preference=v}
  });
  return {target,preference};
}
test('detects French',()=>assert.equal(run({languages:['fr-FR']}).target,'/ludigeeks/fr/'));
test('detects Brazilian Portuguese',()=>assert.equal(run({languages:['pt-BR']}).target,'/ludigeeks/pt-BR/'));
test('defaults to English for unsupported language',()=>assert.equal(run({languages:['ja']}).target,null));
test('respects preferred English',()=>assert.equal(run({languages:['fr'],saved:'en'}).target,null));
test('respects explicit English selection',()=>assert.deepEqual(run({languages:['fr'],search:'?lang=en'}),{target:null,preference:'en'}));
test('respects deep links',()=>assert.equal(run({languages:['fr'],pageKey:'projects/chat/README.md',pathname:'/ludigeeks/projects/chat/'}).target,null));
test('never redirects explicit localized page',()=>assert.equal(run({languages:['en'],locale:'fr',pathname:'/ludigeeks/fr/'}).target,null));
test('remembers explicit Portuguese selection',()=>assert.deepEqual(run({locale:'pt-BR',pathname:'/ludigeeks/pt-BR/',search:'?lang=pt-BR'}),{target:null,preference:'pt-BR'}));
test('detects Spanish',()=>assert.equal(run({languages:['es-ES']}).target,'/ludigeeks/es/'));
