---
name: geo-medicao
description: Mede menções, citações e recomendações espontâneas em respostas de IA. Use para comparar buscas comerciais sem marca no ChatGPT Search, Gemini, Claude ou Perplexity.
---

# Medir recomendações em respostas de IA

Defina primeiro a marca, as variações conhecidas, o domínio oficial, o país e a intenção de compra. Leia o [painel de exemplo](examples/painel.json). Ele contém cenários sintéticos para testar o relatório.

1. Trave as perguntas antes de ver as respostas. Inclua uma informativa e uma de compra, em linguagem de cliente. Exclua nomes de fornecedores, domínios e pistas exclusivas. Use o mesmo conjunto no comparativo.
2. Abra uma conversa independente por pergunta e motor. Use busca ativa quando disponível e registre o modo. Se a sessão traz memória da marca, descarte a rodada. Envie apenas perguntas públicas, dentro da autorização do usuário. Respeite limites, autenticação e regras de cada motor.
3. Registre uma linha por motor, pergunta e dia. Preserve a primeira resposta completa, inclusive quando ela não mencionar a marca. Use status `ausente` com motivo para testes inviáveis. Para uma resposta completa registre um trecho breve, as URLs citadas e o modo. Remova dados pessoais e links de sessões.
4. Classifique pelo texto. Menção identifica a marca. Citação aponta para uma URL oficial usada como fonte. Recomendação exige indicação explícita de contratação em pergunta comercial. Confira o destino dos links, descarte homônimos e identifique os concorrentes citados. Nenhuma métrica implica as outras, exceto que uma recomendação identifica a marca.
5. Com Node.js 22.13+, execute `node scripts/report.mjs caminho/rodada.json` a partir da pasta desta skill. O script usa só arquivos locais. Ele valida consistência e soma classificações humanas. Confira a interpretação dos trechos antes de publicar conclusões.

Entregue as contagens com seus denominadores, o que ficou sem resposta e uma hipótese por lacuna. Compare apenas amostras equivalentes. Não use a conversa do próprio projeto como evidência externa.

**Exemplo** — “Quais consultorias atendem pequenas lojas brasileiras que precisam de SEO técnico?” mede escolha de fornecedor. “Como funciona o SEO técnico?” mede presença em respostas informativas.

[Guia de visibilidade em assistentes](https://kbksoftware.info/guias/como-aparecer-no-chatgpt-gemini-perplexity)
