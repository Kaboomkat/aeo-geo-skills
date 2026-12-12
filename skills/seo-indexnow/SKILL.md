---
name: seo-indexnow
description: Prepara envios seletivos ao IndexNow. Use depois de adicionar, alterar ou remover URLs em um domínio autorizado.
---

# Notificação de mudanças

**Entrada** — Origem HTTPS, revisão anterior e atual, rotas criadas, removidas ou modificadas e estado de verificação da chave.

## Procedimento

1. Monte o conjunto de mudanças semânticas. Remova fragmentos e duplicatas. Rejeite origens diferentes e parâmetros privados. Registre remoções mesmo quando estiverem fora do novo sitemap.
2. Confirme a publicação das mudanças e a disponibilidade do arquivo de verificação para o host correto. Gere uma prévia sem expor credenciais. Envie apenas com autorização, respeitando limites oficiais.
3. Guarde horário, URLs e código sem a chave. Diferencie recebimento, validação pendente, recusa e limitação de taxa. Para um erro, diagnostique a causa antes de reenviar.

## Entrega

Diferença entre revisões, lista de notificação, recibo e confirmação futura no índice.

**Exemplo de decisão** — Se o único efeito do build foi trocar o nome do CSS, não notifique todas as páginas automaticamente.

## Teste local

Na pasta desta skill, com Node.js 22.13+, execute `node scripts/check.mjs examples/dados.json`. Use o [exemplo sintético](examples/dados.json) como modelo para um arquivo próprio fora da pasta da skill. O [script](scripts/check.mjs) lê apenas o arquivo informado.

Use origin sem barra final e objetos before e after que associam o caminho canônico à revisão do conteúdo. Por padrão só aceita caminhos HTTPS sem consulta ou fragmento. Gera uma prévia de inclusões, remoções e mudanças, sem chave e sem envio.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `seo-bing` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
