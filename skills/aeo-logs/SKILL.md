---
name: aeo-logs
description: Analisa registros autorizados de bots por origem e rota. Use para distinguir visitas legítimas de simulações e erros intermitentes.
---

# Visitas de rastreadores

**Entrada** — Amostra local minimizada com horário e fuso, rota sem parâmetros sensíveis, status, agente e classificação de origem.

## Procedimento

1. Não exporte IPs nem dados pessoais. Use identificação oficial do provedor ou validação local segundo sua documentação. Separe identidade confirmada, declarada e desconhecida.
2. Agrupe visitas por dia, família e template. Conte 2xx, 3xx, 4xx e 5xx com denominadores e anote última resposta bem-sucedida por URL prioritária.
3. Compare eventos com alterações de deploy e cobertura da amostra. Verifique retenção e camadas de cache antes de inferir ausência de visitas.

## Entrega

Série agregada, método de identificação, rotas problemáticas e próximo ponto de coleta.

**Exemplo de decisão** — Um agente declarado Googlebot sem verificação de origem permanece em categoria separada.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-rastreadores` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
