# Carlos Augusto — Portfólio Full Stack

Portfólio pessoal estático com apresentação profissional, experiência em aplicações internas e dois projetos públicos, Site-Institucional e PortalSigmaTi.

## Executar

Requer Node.js 22.x para preparar a publicação.

```sh
npm run build
```

Sirva a pasta `dist/` com um servidor HTTP estático. O conteúdo funciona com HTML e CSS. Um pequeno script abre a impressão do currículo; não é necessário instalar as dependências da API.

## Estrutura

- `index.html` contém o conteúdo do portfólio.
- `curriculo.html` apresenta o currículo com estilos de impressão e opção de salvar em PDF pelo navegador.
- `projeto-site.html` apresenta o estudo de caso do Site-Institucional.
- `Controle/curriculo.js` aciona a impressão.
- `css/portfolio.css` contém os estilos responsivos e de acessibilidade.
- `Img/eu.jpg` é a foto utilizada na apresentação.
- `scripts/build.mjs` copia uma lista explícita de arquivos para `dist/`.
- `vercel.json` configura a publicação estática e redireciona antigos endereços de produtos para Projetos.

Os demais arquivos registram a evolução do projeto institucional. A API Express e o SQLite são componentes legados e ficam fora da saída pública. Para uma compilação de produção, use um checkout limpo.

## Decisões de desenvolvimento

O projeto original possui busca em JavaScript com dados compartilhados entre listagem e fichas. O portfólio atual apresenta esse trabalho como experiência técnica, com foco em navegação simples, conteúdo sem dependência de JavaScript e contato profissional.

A experiência na emissora é descrita genericamente. Nomes internos, código privado, telas e dados não integram a publicação.

## Verificação

Teste os links, o foco de teclado e o layout em celular e desktop. `npm test` é um placeholder legado e não representa uma suíte de testes.
