---
name: seo-vitals
description: Investiga LCP, INP e CLS em páginas públicas. Use para distinguir dados de campo de execuções Lighthouse e PageSpeed Insights.
---

# Desempenho e Core Web Vitals

**Entrada** — URL, data, dispositivo, versão, amostra de campo por URL ou origem e execuções de laboratório comparáveis.

## Procedimento

1. Separe o percentil 75 de dados reais dos testes emulados. Identifique quando a origem substitui a URL. Sem amostra suficiente, mantenha o estado de campo desconhecido.
2. Para LCP, localize recurso e prioridade. Para CLS, registre deslocamentos e dimensões. Para INP, reproduza a interação lenta e decomponha o trabalho na thread principal. Não substitua INP por TBT.
3. Mude uma variável, repita em condições semelhantes e compare mediana e dispersão. Confira regressões de acessibilidade e aguarde a renovação da janela de campo.

## Entrega

Tabela por URL e ambiente com unidade, tamanho da amostra, gargalo, mudança e teste de regressão.

**Exemplo de decisão** — Uma nota 100 no laboratório não informa o INP dos usuários reais.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-publicacao` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
