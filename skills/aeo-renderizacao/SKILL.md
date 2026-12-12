---
name: aeo-renderizacao
description: Compara a resposta inicial e o DOM após hidratação. Use para SPA, SSR, geração estática ou conteúdo dependente de interação.
---

# HTML antes e depois do JavaScript

**Entrada** — Captura do HTML bruto e DOM da mesma URL, idioma, revisão e estado de sessão.

## Procedimento

1. Escolha uma frase que responde à pergunta, um link de navegação e uma informação comercial. Localize-os na árvore do HTML inicial fora de scripts, estilos e templates.
2. Repita em navegador com JavaScript ativo e desativado. Anote conteúdo que surge só após rolagem ou interação. Compare título, H1 e canônica antes e depois.
3. Se a informação só aparece no cliente, proponha pré-renderizar o trecho essencial. Se o HTML inicial já serve o conteúdo, investigue a remoção pela hidratação ou estilos.

## Entrega

Tabela elemento, localização no HTML, DOM final, condição de exibição e regressão reproduzível.

**Exemplo de decisão** — Uma frase presente apenas em um objeto de estado serializado não comprova leitura no corpo da página.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-paridade` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
