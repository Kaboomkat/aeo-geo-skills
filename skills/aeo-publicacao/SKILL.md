---
name: aeo-publicacao
description: Confere o caminho entre o build e a URL pública. Use em migrações de domínio, mudanças em proxy e regressões após deploy.
---

# Publicação e borda

**Entrada** — Manifesto da versão autorizada, arquivos gerados, rotas públicas e expectativas de status e redirecionamento.

## Procedimento

1. Teste um exemplo por template, rota antiga, arquivo estático, página profunda acessada diretamente e endereço inexistente. Registre status em cada salto e o tipo esperado.
2. Compare o corpo com o artefato publicado. Quando houver conteúdo variável, compare os elementos estáveis. Procure fallback da SPA devolvendo a home com 200 em URLs inexistentes.
3. Separe servidor local, origem e CDN. Determine se a falha exige corrigir o pacote, reescrever a rota ou invalidar cache específico. Preserve a versão anterior e só publique com autorização.

## Entrega

Relatório por ambiente e revisão com diferenças, impacto e condição de reversão.

**Exemplo de decisão** — A prévia funciona navegando pelo menu e a URL direta devolve 404. Teste a regra de entrada no servidor.

## Verificação

Vincule cada conclusão ao dado observado e ao período. Registre lacunas como desconhecidas. Trabalhe em modo de leitura até receber autorização para mudanças externas. Não inclua segredos ou dados pessoais no relatório.

Se precisar aprofundar, consulte `aeo-renderizacao` no [catálogo](https://github.com/Kaboomkat/aeo-geo-skills/blob/main/CATALOGO.md). A análise acima funciona sem instalar outras skills.
