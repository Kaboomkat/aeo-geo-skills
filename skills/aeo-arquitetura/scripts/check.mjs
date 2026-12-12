import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function check(data) {
  const {root,pages,links}=data;
  const site = new URL(root);
  const key = (value,base=root) => {
    assert(typeof value === 'string' && value.trim());
    const u = new URL(value,base);
    assert(!u.username && !u.password);
    u.hash = '';
    return u.href;
  };
  const graph = new Map(pages.map(p=>[key(p),new Set()]));
  assert.equal(graph.size,pages.length,'Canônica duplicada');
  assert(graph.has(key(root)) && /^https?:$/.test(site.protocol));
  for (const url of graph.keys()) assert.equal(new URL(url).origin,site.origin);
  const missing = new Set();
  for(const [source,href] of links){
    const from=key(source), to=key(href,from);
    assert(graph.has(from),'Origem ausente');
    if (new URL(to).origin !== site.origin) continue;
    if (!graph.has(to)) missing.add(to);
    else graph.get(from).add(to);
  }
  const queue=[key(root)], distances=new Map([[key(root),0]]);
  for (const url of queue) for(const target of graph.get(url)){
    if (distances.has(target)) continue;
    distances.set(target,distances.get(url)+1);
    queue.push(target);
  }
  return {distances:Object.fromEntries(distances),unreachable:[...graph.keys()].filter(k=>!distances.has(k)),outsideInventory:[...missing]};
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
