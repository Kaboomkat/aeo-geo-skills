---
name: aeo-rastreadores
description: Investiga bloqueios de agentes em robots.txt, respostas HTTP e CDN. Use quando a busca de IA não encontra páginas públicas.
---

# Acesso de rastreadores de IA

**Entrada** — Origem e caminhos autorizados, nomes de agentes e finalidade de cada um nas páginas oficiais dos fornecedores.

## Procedimento

1. Leia /robots.txt por origem. Compare grupos específicos e genéricos, regras Allow e Disallow mais específicas e redirecionamentos entre hosts. Use um analisador compatível com o rastreador em questão.
2. Compare permissões de busca, treinamento e acesso a pedido do usuário. Não recomende habilitar treinamento para resolver um problema de busca. Não altere a política de acesso sem mandato.
3. Cruze a regra com status, conteúdo e registros de visitas verificadas. Para um 403, identifique a camada que respondeu e considere bloqueio geográfico ou requisito de sessão. Não tente contornar o bloqueio.

## Entrega

Matriz agente × finalidade × caminho, regra aplicável, resultado observado e teste após a correção.

**Exemplo de decisão** — Uma resposta 200 ao trocar o User-Agent é uma simulação. Peça telemetria antes de afirmar uma visita.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-logs` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
