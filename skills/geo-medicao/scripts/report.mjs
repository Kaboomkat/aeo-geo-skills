import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const filled = s => typeof s === 'string' && s.trim().length > 0;
const parseUrl = s => {
  const url = new URL(s);
  assert(['http:', 'https:'].includes(url.protocol) && !url.username && !url.password, 'URL inválida');
  return url;
};

export function report({ date, origin, questions, engines, observations }) {
  assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(date).toISOString().startsWith(date), 'Data inválida');
  assert.equal(parseUrl(origin).origin, origin, 'Use a origem sem barra final');
  assert(Array.isArray(questions) && questions.length && Array.isArray(observations));
  assert(Array.isArray(engines) && engines.length && engines.every(filled));
  assert.equal(new Set(engines).size, engines.length, 'Motor duplicado');
  const prompts = new Map();
  for (const q of questions) {
    assert(filled(q.id) && filled(q.prompt) && ['compra','informativa'].includes(q.intent));
    assert(!prompts.has(q.id), 'Pergunta duplicada');
    prompts.set(q.id, q);
  }
  const seen = new Set();
  for (const row of observations) {
    assert(prompts.has(row.id) && engines.includes(row.engine), 'Observação fora do painel');
    const key = JSON.stringify([row.engine, row.id]);
    assert(!seen.has(key), 'Observação duplicada');
    seen.add(key);
    assert(filled(row.evidence), 'Falta evidência ou motivo');
    if (row.status === 'ausente') {
      assert(!('mention' in row || 'recommend' in row || 'sources' in row), 'Remova métricas de testes ausentes');
      continue;
    }
    assert(row.status === 'ok' && filled(row.mode));
    assert(typeof row.mention === 'boolean' && typeof row.recommend === 'boolean');
    assert(!row.recommend || (row.mention && prompts.get(row.id).intent === 'compra'), 'Recomendação inconsistente');
    assert(Array.isArray(row.sources));
    row.sources.forEach(parseUrl);
  }
  return { date, origin, results: engines.map(engine => {
    const rows = observations.filter(r => r.engine === engine && r.status === 'ok');
    const buyer = rows.filter(r => prompts.get(r.id).intent === 'compra');
    const count = (list, predicate) => list.length ? list.filter(predicate).length : null;
    return { engine, valid: rows.length, missing: questions.length - rows.length,
      mentions: count(rows, r => r.mention),
      citations: count(rows, r => r.sources.some(s => parseUrl(s).origin === origin)),
      buyerResponses: buyer.length, recommendations: count(buyer, r => r.recommend) };
  }) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    if (!process.argv[2]) throw Error('Uso: node scripts/report.mjs rodada.json');
    console.log(JSON.stringify(report(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
