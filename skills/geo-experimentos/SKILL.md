---
name: geo-experimentos
description: Avalia variação de recomendações entre rodadas controladas. Use após mudanças de conteúdo, distribuição ou inclusão no índice.
---

# Experimentos de visibilidade

**Entrada** — Perguntas congeladas, duas rodadas completas ou parciais, motor, modo, idioma, datas, hipóteses e registro de alterações.

## Procedimento

1. Considere só pares válidos da mesma pergunta e configuração. Conte separadamente entradas, saídas e observações ausentes. Não troque um motor sem resposta por outro.
2. Compare menção, fonte e indicação comercial. Calcule ganhos e perdas sobre o mesmo denominador. Inspecione citações que mudaram de domínio e respostas que indicaram um homônimo.
3. Use perguntas de controle que não deveriam mudar. Discuta volatilidade do modelo e mudanças simultâneas. Não atribua crescimento a uma única intervenção sem desenho adequado.

## Entrega

Matriz de transições, pares válidos e excluídos, exemplos de fontes e hipótese para nova coleta.

**Exemplo de decisão** — Se a segunda rodada só cobriu dois dos quatro motores, compare os dois pares comuns e exponha a perda de cobertura.

## Teste local

Na pasta desta skill, com Node.js 22.13+, execute `node scripts/check.mjs examples/dados.json`. Use o [exemplo sintético](examples/dados.json) como modelo para um arquivo próprio fora da pasta da skill. O [script](scripts/check.mjs) lê apenas o arquivo informado.

Forneça before e after apenas com perguntas de contratação. Compare engine, mode, locale e prompt literal. recommended deve ser true, false ou null para teste indisponível. No exemplo há um ganho e um par excluído. Um único par não permite generalizações.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `geo-painel` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
