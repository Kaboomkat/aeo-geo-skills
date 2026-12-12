import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function check(data) {
  const {origin,before,after}=data;
  const base=new URL(origin);
  assert(base.protocol==='https:' && base.origin===origin);
  function normalize(rows){
    const out=new Map();
    for(const [path,revision] of Object.entries(rows)){
      const url=new URL(path,origin);
      assert(path.startsWith('/') && !path.startsWith('//') && url.origin===origin && !url.username && !url.password && !url.search && !url.hash && url.pathname===path,'Caminho não canônico');
      assert(typeof revision==='string' && revision.trim() && !out.has(url.href));
      out.set(url.href,revision);
    }
    return out;
  }
  const a=normalize(before), b=normalize(after);
  return {added:[...b.keys()].filter(k=>!a.has(k)),removed:[...a.keys()].filter(k=>!b.has(k)),changed:[...b.keys()].filter(k=>a.has(k)&&a.get(k)!==b.get(k))};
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
