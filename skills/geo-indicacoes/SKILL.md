---
name: geo-indicacoes
description: Mede tráfego e conversões de referência de IA em GA4 ou registros autorizados. Use para comparar cliques com menções em respostas.
---

# Tráfego de assistentes

**Entrada** — Exportação agregada com período, fonte, meio, destino, sessões e sessões com conversão.

## Procedimento

1. Fixe a dimensão de aquisição de sessão. Confira o host completo do referenciador e use uma lista revisada. Não classifique domínios parecidos por substring nem atribua tráfego direto a um assistente.
2. Segmente página e canal. Calcule sessões com conversão divididas por sessões conhecidas, mantendo denominador zero sem valor. Não compare eventos brutos com pessoas.
3. Confira mudança de consentimento, tags, redirecionamentos e perda do referenciador. Uma citação pode não gerar clique e um link compartilhado pode perder atribuição.

## Entrega

Série por origem, taxa, cobertura de atribuição e recomendações de instrumentação autorizadas.

**Exemplo de decisão** — Duas conversões na mesma sessão contam uma vez no numerador de sessões convertidas.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `geo-painel` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
