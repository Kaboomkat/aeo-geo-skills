---
name: aeo-produtos
description: Revisa dados de Product, Offer, variantes e preço. Use para páginas de produto com divergências entre HTML, feed e checkout.
---

# Oferta e catálogo

**Entrada** — SKU ou identificador real, variante, mercado, preço, moeda, disponibilidade e fonte de catálogo autorizada.

## Procedimento

1. Determine se a oferta é um produto comprável, um serviço ou um comparativo. Confira a variante que a URL pré-seleciona sem depender de cookies.
2. Compare título, imagem, preço, moeda e estoque do HTML, dados estruturados e feed na mesma janela. Não atribua preço zero a orçamento sob consulta.
3. Verifique agregados de avaliação apenas com contagem e origem comprovadas. Teste o que ocorre ao esgotar uma variante ou expirar uma promoção.

## Entrega

Planilha lógica de campo, fonte, valor observado e ação sobre a origem de dados.

**Exemplo de decisão** — O preço do plano anual dividido por doze não equivale ao preço mensal sem compromisso. Explicite a condição.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-jsonld` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
