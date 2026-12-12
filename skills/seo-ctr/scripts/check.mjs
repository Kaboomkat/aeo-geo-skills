import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function check(data) {
  const totals=new Map();
  for(const {segment,period,clicks,impressions} of data){
    assert(typeof segment==='string' && segment.trim() && ['before','after'].includes(period));
    assert(Number.isSafeInteger(clicks)&&Number.isSafeInteger(impressions)&&clicks>=0&&clicks<=impressions,'Contagens inválidas');
    if(!totals.has(segment)) totals.set(segment,{before:[0,0],after:[0,0]});
    const pair=totals.get(segment)[period];
    pair[0]+=clicks;pair[1]+=impressions;
  }
  const rate=([c,i])=>i ? c/i : null;
  return [...totals].map(([segment,counts])=>{
    const before=rate(counts.before),after=rate(counts.after);
    return {segment,counts,before,after,changePP:before===null||after===null ? null : Number(((after-before)*100).toFixed(6))};
  });
}

if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  try{
    if(!process.argv[2]) throw Error('Uso: node scripts/check.mjs dados.json');
    console.log(JSON.stringify(check(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2));
  }catch(err){
    console.error(err.message);
    process.exitCode=1;
  }
}
