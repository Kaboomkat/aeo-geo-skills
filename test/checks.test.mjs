import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const fixtures = new Map();
for (const skill of ['aeo-arquitetura','seo-ctr','geo-experimentos','aeo-jsonld','seo-indexnow']) {
  const { check } = await import('../skills/'+skill+'/scripts/check.mjs');
  const data = JSON.parse(readFileSync('skills/'+skill+'/examples/dados.json','utf8'));
  fixtures.set(skill,{check,data});
}

test('inventário navegável e encaminhamento válido',()=>{
  const names=readdirSync('skills');
  const catalog=readFileSync('CATALOGO.md','utf8');
  assert.equal(names.length,42);
  for (const name of names){
    assert(catalog.includes('](skills/'+name+'/SKILL.md)'),name);
    const body=readFileSync('skills/'+name+'/SKILL.md','utf8');
    const next=body.match(/consulte `([a-z-]+)` no/);
    if(next) assert(names.includes(next[1]) && next[1]!==name);
  }
});

test('ciclos, caminhos relativos e links externos',()=>{
  const {check,data}=fixtures.get('aeo-arquitetura');
  const r=check({...data,links:[...data.links,['/','https://example.net/']]});
  assert.equal(r.distances['https://example.org/docs/teste'],2);
  assert.deepEqual(r.unreachable,['https://example.org/isolada']);
  assert.deepEqual(r.outsideInventory,['https://example.org/antiga']);
  assert.throws(()=>check({...data,pages:[...data.pages,'https://example.net/']}));
});
test('CTR ponderado e ausência de denominador',()=>{
  const {check,data}=fixtures.get('seo-ctr');
  assert.equal(check(data)[0].changePP,3);
  assert.equal(check(data.slice(0,1))[0].changePP,null);
  assert.throws(()=>check([{...data[0],impressions:0}]));
});
test('mudanças sem envio e rejeição de URLs alheias',()=>{
  const {check,data}=fixtures.get('seo-indexnow');
  assert.deepEqual(check(data),{added:['https://example.org/nova'],removed:['https://example.org/antiga'],changed:['https://example.org/guia']});
  for(const path of ['//else.example','/a?token=x','/a#b','/../x'])assert.throws(()=>check({...data,after:{[path]:'x'}}));
});
test('pares comerciais sem misturar modos',()=>{
  const {check,data}=fixtures.get('geo-experimentos');
  assert.equal(check(data).gained,1);
  assert.equal(check(data).excluded,1);
  assert.equal(check({...data,after:[{...data.after[0],mode:'outro'}]}).netChangePP,null);
  assert.throws(()=>check({...data,after:data.after.concat(data.after)}));
});
test('grafo JSON-LD e conflito de nome',()=>{
  const {check,data}=fixtures.get('aeo-jsonld');
  assert.deepEqual(check(data).conflicts,[{id:'#org',field:'name'}]);
  assert.deepEqual(check(data).unresolved,['#autor']);
  assert.equal(check([...data,{'@id':'#autor','@type':'Person'}]).unresolved.length,0);
});
