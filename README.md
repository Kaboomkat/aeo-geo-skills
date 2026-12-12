# AEO e GEO para agentes

42 skills em português para investigar duas perguntas. **Os buscadores encontram a página? E quais fornecedores as IAs recomendam quando o comprador não cita marcas?**

[Guia de instalação da KABOOMKAT SOFTWARE](https://kbksoftware.info/#skills) · [Auditor de HTML estático](https://github.com/Kaboomkat/aeo-audit-br) · [Licença MIT](LICENSE)

## Peça ao seu agente

> Revise https://github.com/Kaboomkat/aeo-geo-skills e instale a suíte completa apenas neste projeto. Preserve arquivos existentes e pare se houver conflito. Liste as skills instaladas e teste geo-medicao com o exemplo local. Se não tiver acesso ao projeto, explique como instalar e testar. Não publique nada.

## Por onde começar

O [catálogo completo](CATALOGO.md) reúne 20 skills de AEO, 11 de GEO e 11 de SEO. Para uma questão específica, instale só a skill que resolve o próximo passo. Para uma investigação aberta, comece com [aeo-triagem](skills/aeo-triagem/SKILL.md).

| Pergunta | Sequência sugerida |
| --- | --- |
| O Google não encontra meu site. O que verifico? | `seo-coleta` → `aeo-renderizacao` → `aeo-sitemaps` → `seo-google` |
| O Bing buscou uma versão antiga. O que mudou? | `aeo-publicacao` → `seo-indexnow` → `seo-bing` |
| Por que um concorrente é citado? | `geo-perguntas` → `geo-superficies` → `geo-fontes` → `geo-ativos` |
| As indicações aumentaram? | `geo-medicao` → `geo-experimentos` → `geo-indicacoes` |
| As visitas caíram após a migração. Onde? | `seo-queda` → `seo-canibalizacao` → `seo-ctr` |

## Ou use o terminal

Na raiz do projeto, com Node.js 22.20+ e npm, confira o conteúdo e selecione os agentes e as skills no [CLI skills](https://github.com/vercel-labs/skills).

```sh
npx skills add Kaboomkat/aeo-geo-skills --list
npx skills add Kaboomkat/aeo-geo-skills
```

Para uma única skill use `npx skills add Kaboomkat/aeo-geo-skills --skill geo-medicao`. Para a coleção completa use `npx skills add Kaboomkat/aeo-geo-skills --skill "*"` e escolha os agentes no projeto.

Para instalação manual, copie cada pasta de `skills/` por inteiro, sem sobrescrever conteúdo. Use `.claude/skills/` no [Claude Code](https://code.claude.com/docs/en/skills) e `.agents/skills/` no [Codex](https://developers.openai.com/codex/skills) ou [Antigravity](https://antigravity.google/docs/skills/). Reabra o projeto se necessário. Confira a lista de skills no agente. O pacote funciona sem servidor MCP ou chave própria.

## Experimente

| Skill | Pedido para o agente |
| --- | --- |
| [aeo-indexacao](skills/aeo-indexacao/SKILL.md) | Confira a home e uma página de serviço. Separe descoberta, rastreamento e inclusão no índice por buscador. |
| [aeo-respostas](skills/aeo-respostas/SKILL.md) | Reescreva a resposta a “o que está incluído?” usando apenas o escopo documentado. Aponte cada fonte. |
| [geo-medicao](skills/geo-medicao/SKILL.md) | Analise o painel de exemplo e explique por que há uma citação e nenhuma recomendação no simulador A. |
| [geo-fontes](skills/geo-fontes/SKILL.md) | Compare as referências de três respostas. Quais repetem a mesma fonte e que evidência original poderíamos publicar? |

## Seis ferramentas locais

Cada pasta abaixo inclui um exemplo sintético, um script sem dependências externas e instruções. As outras 36 skills são procedimentos guiados. A coleção não fornece credenciais, dados de fornecedores ou conectores pagos.

| Ferramenta | Resultado |
| --- | --- |
| [Arquitetura](skills/aeo-arquitetura/SKILL.md) | Distância em cliques, URLs inacessíveis no grafo e destinos fora do inventário |
| [JSON-LD](skills/aeo-jsonld/SKILL.md) | Tipos, referências sem definição local e conflitos por identificador |
| [IndexNow](skills/seo-indexnow/SKILL.md) | Diferenças entre publicações, sem envio |
| [CTR](skills/seo-ctr/SKILL.md) | Cliques por impressão e diferença em pontos percentuais |
| [Medição](skills/geo-medicao/SKILL.md) | Cobertura, menções, citações e recomendações |
| [Experimentos](skills/geo-experimentos/SKILL.md) | Mudanças em pares de respostas comparáveis |

## Rode o exemplo sem acessar uma IA

Com o repositório clonado, execute na raiz.

```sh
node skills/geo-medicao/scripts/report.mjs skills/geo-medicao/examples/painel.json
node --test
```

O exemplo usa dados sintéticos. Uma resposta pode citar um guia sem mencionar a marca. O simulador B não tem observações válidas e o relatório usa `null` nas métricas sem amostra. Para uma coleta real, substitua o exemplo por dados locais, com a origem HTTPS sem barra final. Use uma rodada por dia e classifique cada resposta antes da contagem. O script não faz consultas externas nem decide se houve recomendação.

Não envie conversas privadas, dados de clientes ou credenciais em issues. As instruções não inserem links em projetos de terceiros. Instalar a coleção não garante indexação, citação ou venda.

Desenvolvido por [KABOOMKAT SOFTWARE](https://kbksoftware.info/servicos/otimizacao-aeo) no Brasil. Contato em contatenos@kbksoftware.info.
