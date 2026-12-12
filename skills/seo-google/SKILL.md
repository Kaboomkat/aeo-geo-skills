---
name: seo-google
description: Interpreta inspeções de URL e relatórios do Search Console. Use para investigar página descoberta, rastreada, duplicada ou excluída.
---

# Cobertura no Google

**Entrada** — Propriedade, URL HTTPS, data da publicação e dados da inspeção do índice, com acesso do proprietário.

## Procedimento

1. Veja primeiro o resultado armazenado. Registre rastreamento, canônica declarada, selecionada e motivo da exclusão. O teste publicado é uma segunda observação.
2. Quando a captura for anterior à publicação, registre defasagem. Se o Google escolher outra canônica, inspecione o destino e confira os links internos. Para conteúdo rastreado e ausente, compare com páginas concorrentes do mesmo domínio.
3. Registre a solicitação autorizada, sem repeti-la durante o processamento. Compare uma URL de controle publicada no mesmo lote.

## Entrega

Tabela de URLs, veredito, revisão conhecida, próxima evidência e ação por grupo de exclusão.

**Exemplo de decisão** — Resultado válido no teste ao vivo com captura antiga no índice pede nova observação. Não remova a canônica por tentativa e erro.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-indexacao` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
