---
name: aeo-jsonld
description: Verifica JSON-LD, relações entre entidades e elegibilidade de resultados avançados. Use após mudança de layout ou esquema.
---

# Validação de dados estruturados

**Entrada** — HTML e conteúdo visível da mesma revisão, tipos pretendidos e documentação atual para cada tipo.

## Procedimento

1. Extraia todos os blocos application/ld+json. Analise listas, objetos e @graph. Resolva referências @id e destaque descrições conflitantes do mesmo identificador.
2. Compare cada informação com a página. Verifique tipos, formatos e campos exigidos na documentação aplicável. Diferencie um dado opcional ausente de um valor incorreto.
3. Em URLs públicas autorizadas, use Schema Markup Validator para vocabulário e o teste do Google para recursos suportados. Registre resultados independentes por tipo. Nunca envie um rascunho privado a um validador público.

## Entrega

Para cada bloco, informe caminho da propriedade, evidência visível, problema e resultado do reteste.

**Exemplo de decisão** — Um Service que não aparece no teste de resultados avançados ainda pode estar descrito corretamente em Schema.org.

## Teste local

Na pasta desta skill, com Node.js 22.13+, execute `node scripts/check.mjs examples/dados.json`. Use o [exemplo sintético](examples/dados.json) como modelo para um arquivo próprio fora da pasta da skill. O [script](scripts/check.mjs) lê apenas o arquivo informado.

Forneça um array dos blocos JSON-LD já extraídos da mesma página. O exemplo sinaliza dois nomes para #org e uma referência a #autor sem definição local. A comparação literal dos identificadores é uma triagem. Não resolve contextos remotos nem substitui a validação semântica.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-entidade` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
