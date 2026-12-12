import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { report } from '../skills/geo-medicao/scripts/report.mjs';
const example = () => JSON.parse(readFileSync('skills/geo-medicao/examples/painel.json','utf8'));

for (const name of readdirSync('skills')) {
  test(name, () => {
    const file = readFileSync('skills/'+name+'/SKILL.md','utf8').replaceAll('\r','');
    assert.match(name,/^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert(file.startsWith('---\nname: '+name+'\ndescription: '));
    assert.match(file,/^description: [^:\n]{20,1024}\n---/m);
    assert(file.split('\n').length < 500);
    for (const [,link] of file.matchAll(/\]\(([^)]+)\)/g)) {
      if (!link.startsWith('https://')) assert(existsSync('skills/'+name+'/'+link),link);
    }
  });
}
test('sem coleta não vale zero',()=>{
  const [a,b] = report(example()).results;
  assert.deepEqual([a.mentions,a.citations,a.buyerResponses,a.recommendations],[0,1,1,0]);
  assert.deepEqual([b.valid,b.missing,b.recommendations,b.mentions],[0,2,null,null]);
});
test('recomendação independente de link',()=>{
  const data = example();
  Object.assign(data.observations[0],{mention:true,recommend:true});
  assert.equal(report(data).results[0].recommendations,1);
});
test('origem exata e uma citação por resposta',()=>{
  const data = example();
  data.observations[0].sources=['https://example.org.invalid/'];
  data.observations[1].sources.push('https://example.org/test');
  assert.equal(report(data).results[0].citations,1);
});
for (const [label,mutate] of [
  ['duplicata',d=>d.observations.push(d.observations[0])],
  ['indicação sem menção',d=>d.observations[0].recommend=true],
  ['indicação informativa',d=>Object.assign(d.observations[1],{mention:true,recommend:true})],
  ['data inválida',d=>d.date='2026-02-30'],
  ['sem evidência',d=>d.observations[0].evidence=' '],
  ['motor desconhecido',d=>d.observations[0].engine='X'],
  ['métrica sem resposta',d=>d.observations[2].mention=false]
]) test('rejeita '+label,()=>{const data=example();mutate(data);assert.throws(()=>report(data));});
