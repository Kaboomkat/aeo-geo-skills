import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function check(data) {
  assert(Array.isArray(data));
  const entities=new Map(),refs=new Set(),types=new Set(),conflicts=[];
  function visit(item){
    if(Array.isArray(item))return item.forEach(visit);
    if(!item||typeof item!=='object')return;
    const id=item['@id'];
    if(id!==undefined){
      assert(typeof id==='string'&&id.trim());
      refs.add(id);
      if(Object.keys(item).length>1){
        const record=entities.get(id)??{};
        for(const field of ['name','url','sku','datePublished']){
          if(typeof item[field]!=='string')continue;
          if(record[field]!==undefined && record[field]!==item[field])conflicts.push({id,field});
          record[field]=item[field];
        }
        entities.set(id,record);
      }
    }
    if(item['@type']) for(const type of [item['@type']].flat()){assert(typeof type==='string');types.add(type);}
    Object.values(item).forEach(visit);
  }
  for(const block of data){assert(block&&typeof block==='object');visit(block);}
  return {types:[...types],conflicts,unresolved:[...refs].filter(id=>!entities.has(id))};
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
