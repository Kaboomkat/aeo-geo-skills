---
name: aeo-paridade
description: Detecta divergências de fatos em HTML, Markdown, páginas para agentes e documentação. Use quando canais apresentam preços ou respostas diferentes.
---

# Paridade entre canais públicos

**Entrada** — Cópias da mesma publicação, identificador de revisão quando houver e campos essenciais do produto.

## Procedimento

1. Defina uma tabela de fatos obrigatórios como unidade, condição, validade, URL oficial e fonte. Normalize só formatação e espaços.
2. Compare a revisão de cada representação e traduza links relativos para o destino absoluto. Rejeite omissões de condições ou diferenças em números, mesmo que o restante seja idêntico.
3. Isole a origem da divergência entre dados, geração e cache. Gere ambos os formatos da mesma fonte e teste uma revisão com alteração de valor.

## Entrega

Diferenças campo a campo, versão servida por canal, impacto e teste que falha antes da correção.

**Exemplo de decisão** — “A partir de R$ 90” e “R$ 90” não são equivalentes. Preserve a condição também no espelho textual.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-publicacao` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
