# Instruções para trabalhar no repositório SigmaTI

## Estrutura

- `index.html` é a página institucional. `Produtos.html`, `ProdutoDetalhe.html` e `Projects.html` contêm catálogo, ficha e portfólio.
- `css/`, `Controle/` e `Img/` contêm estilos, scripts do navegador e imagens. Respeite a grafia dos caminhos, incluindo maiúsculas e minúsculas.
- `calculadora/` é um projeto independente. `src/` contém uma API Express com SQLite. O chamado da página inicial usa Google Forms.
- Consulte o [diagnóstico](documentacao/diagnostico.md) e o [plano 5W2H](documentacao/plano-5w2h.md) para conhecer as prioridades. A implementação segue o escopo da tarefa atual.

## Ao editar

- Confira `git status --short` e preserve alterações preexistentes. Faça mudanças pequenas, reutilize estilos e scripts existentes e evite dependências sem necessidade.
- Escreva textos do site e documentação em português do Brasil. Mantenha marca, dados comerciais e canais de atendimento coerentes entre as páginas. Confirme mudanças nesses dados com o responsável.
- Preserve HTML semântico, navegação por teclado, foco visível, responsividade e textos alternativos adequados. Otimize imagens usadas nas páginas e verifique os caminhos internos no contexto de publicação.
- Use dados fictícios em verificações da API e mantenha credenciais e dados pessoais fora do versionamento. Use um banco descartável para testes que gravem dados. O caminho do banco em `src/configDB.js` é relativo ao diretório de execução.

## Ao validar

- Para revisar o front-end, sirva a raiz do repositório com um servidor HTTP estático local. Abra as páginas afetadas e verifique layout em celular e desktop, console, links, imagens e navegação por teclado conforme o escopo.
- Para mudanças na API, execute `node src/app.js` com as dependências instaladas e em ambiente de teste adequado. A API responde na porta 3000 e é independente do servidor estático.
- O comando `npm test` atual é um placeholder. Registre o que foi verificado manualmente e eventuais limitações. Use `git diff --check` para revisar os arquivos rastreados antes de concluir.
