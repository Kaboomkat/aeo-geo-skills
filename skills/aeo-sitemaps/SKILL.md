---
name: aeo-sitemaps
description: Reconcilia mapas XML, URLs publicadas, redirects e canônicas. Use quando o buscador reconhece o índice mas não encontra os mapas filhos.
---

# Sitemaps e canônicas

**Entrada** — Origem, robots.txt, mapa raiz, canônicas esperadas e respostas HTTP por rota.

## Procedimento

1. Valide o XML com parser sem resolução de entidades externas. Siga apenas mapas autorizados, detecte ciclos, limite tamanho e profundidade. Registre separadamente índices e urlsets.
2. Compare conjuntos nas duas direções. Para cada diferença, confira o destino final, noindex e canônica. Mantenha parâmetros e barra final até conhecer a regra de publicação.
3. Confronte a leitura por arquivo no console com a data da última alteração. Se o mapa filho estiver ausente, verifique acesso e considere envio direto autorizado uma única vez.

## Entrega

Mapa de origem, contagens bruta e única, URLs faltantes, extras, duplicadas, redirecionadas e excluídas.

**Exemplo de decisão** — Um índice com uma entrada pode apontar para um arquivo com centenas de páginas. Conte as folhas separadamente.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-indexacao` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
