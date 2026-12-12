---
name: aeo-arquitetura
description: Localiza páginas órfãs, caminhos longos e ciclos de navegação. Use quando o sitemap contém páginas que a navegação não alcança.
---

# Arquitetura e links internos

**Entrada** — Lista de páginas canônicas, sementes públicas e arestas de links HTML extraídos antes da execução de scripts.

## Procedimento

1. Resolva caminhos relativos contra a URL base e remova fragmentos. Preserve diferenças de caixa e parâmetros até confirmar equivalência. Separe navegação e links no corpo.
2. Percorra em largura desde as sementes usando um conjunto de visitados. Compare as páginas alcançáveis com as canônicas e classifique ausências por template.
3. Adicione um caminho contextual pelo hub mais próximo da tarefa. Não espalhe links em todos os rodapés para reduzir a distância artificialmente. Repita a travessia.

## Entrega

URLs órfãs, menor caminho conhecido, página de origem sugerida, âncora útil e novo caminho esperado.

**Exemplo de decisão** — Um guia listado apenas no XML continua órfão na malha de links HTML. Um ciclo sem entrada pela home também.

## Teste local

Na pasta desta skill, com Node.js 22.13+, execute `node scripts/check.mjs examples/dados.json`. Use o [exemplo sintético](examples/dados.json) como modelo para um arquivo próprio fora da pasta da skill. O [script](scripts/check.mjs) lê apenas o arquivo informado.

Informe root, pages e pares de origem e destino em links. A distância é o menor número de cliques no grafo fornecido. Confira a página isolada e a URL fora do inventário no exemplo. Um destino ausente da lista não implica erro HTTP.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-sitemaps` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
