---
name: seo-queda
description: Localiza mudanças abruptas em tráfego orgânico e separa falha de medição de perda real. Use após migração ou alerta de aquisição.
---

# Queda de tráfego

**Entrada** — Histórico diário de cliques, impressões e sessões, fuso, alterações de consentimento e registro de deploys.

## Procedimento

1. Encontre o primeiro dia completo afetado. Compare os mesmos dias da semana, país, dispositivo, canal e templates. Identifique a contribuição absoluta de cada segmento.
2. Se os cliques ficaram estáveis e as sessões caíram, investigue instrumentação e redirecionamentos. Se as impressões sumiram, confira disponibilidade, canônicas e exclusões.
3. Teste uma URL afetada e uma de controle. Verifique mudanças de demanda e calendário. Só recomende reversão se uma mudança específica explicar o problema e houver plano de recuperação.

## Entrega

Linha do tempo, maior impacto absoluto, causa provável, alternativa e evidência que separa as duas.

**Exemplo de decisão** — Uma exportação que termina ao meio-dia não deve ser comparada com o dia anterior completo.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `seo-google` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
