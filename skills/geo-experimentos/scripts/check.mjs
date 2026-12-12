import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function check(data) {
  function index(rows){
    const map=new Map();
    for(const r of rows){
      const dims=[r.engine,r.mode,r.locale,r.prompt];
      assert(dims.every(s=>typeof s==='string' && s.trim()));
      assert([true,false,null].includes(r.recommended));
      const id=JSON.stringify(dims);
      assert(!map.has(id),'Par duplicado');
      map.set(id,r.recommended);
    }
    return map;
  }
  const a=index(data.before),b=index(data.after);
  const stats={gained:0,lost:0,kept:0,absentBoth:0,excluded:0,valid:0};
  for(const key of new Set([...a.keys(),...b.keys()])){
    const x=a.get(key),y=b.get(key);
    if(x==null||y==null){stats.excluded++;continue;}
    stats.valid++;
    stats[x?(y?'kept':'lost'):(y?'gained':'absentBoth')]++;
  }
  return {...stats,netChangePP:stats.valid?100*(stats.gained-stats.lost)/stats.valid:null};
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
