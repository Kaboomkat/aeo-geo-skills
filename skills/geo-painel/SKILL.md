---
name: geo-painel
description: Reconcilia métricas de busca, respostas de IA e negócio. Use para construir uma visão executiva com GSC, Bing, GA4 e CRM.
---

# Painel de aquisição

**Entrada** — Tabelas agregadas autorizadas com granularidade, fuso, definição do evento e data de fechamento de cada origem.

## Procedimento

1. Defina os blocos de exposição, clique, sessão, oportunidade e venda. Só relacione registros quando houver uma chave válida e a mesma população. Não faça produto cartesiano entre consultas e sessões.
2. Agregue cada origem por período e página antes de juntar. Publique o denominador e o período efetivamente disponível ao lado da taxa. Separe cobertura parcial de zero.
3. Confira totais de cada bloco contra a origem. Se um total cresce depois de unir tabelas, investigue duplicação de chaves antes de inferir avanço.

## Entrega

Dicionário de métricas, painel por período e página, alertas de qualidade e decisão comercial.

**Exemplo de decisão** — Uma semana com 20 citações no Bing e cinco sessões de IA em outros canais não implica CTR de 25%.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `geo-indicacoes` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
