---
name: seo-ctr
description: Analisa taxa de cliques em buscas de compra. Use para comparar impressões, cliques e oportunidades por consulta e URL.
---

# Cliques de intenção comercial

**Entrada** — Períodos equivalentes, país, dispositivo, tipo de busca, consultas, páginas, impressões e cliques.

## Procedimento

1. Classifique a intenção antes de ver o desempenho. Separe a marca e confira os destinos com sinais comerciais como orçamento ou contratação.
2. Use a soma de cliques dividida pela soma de impressões. Compare grupos de posição e contexto semelhantes. Registre denominadores pequenos e evite uma curva universal de CTR.
3. Confira como a página aparece na busca e se o título atende a intenção. Teste uma alteração por grupo e acompanhe também conversão e mudanças de posição.

## Entrega

Tabela de CTR ponderado, diferença em pontos percentuais, segmentos comparáveis e proposta de teste.

**Exemplo de decisão** — Um clique em dez impressões e nove em noventa somam dez em cem. Para denominador zero, deixe a taxa sem valor.

## Teste local

Na pasta desta skill, com Node.js 22.13+, execute `node scripts/check.mjs examples/dados.json`. Use o [exemplo sintético](examples/dados.json) como modelo para um arquivo próprio fora da pasta da skill. O [script](scripts/check.mjs) lê apenas o arquivo informado.

Use linhas disjuntas com segment, period (before ou after), clicks e impressions. Cada par de contagens traz cliques e impressões. O exemplo vai de 5% a 8%, diferença de 3 pontos percentuais.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-metadados` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
