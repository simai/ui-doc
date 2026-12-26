---
title: "O que é um layout"
description: "Um layout descreve a estrutura de uma página independentemente da marcação HTML."
---

# O que é um layout

Um layout descreve a estrutura de uma página independentemente da marcação HTML. Ele fornece uma única descrição verificável que o servidor, o navegador, o editor e a IA interpretam da mesma forma.

## Definição

Um **layout** é uma descrição em JSON das partes da página, de como se aninham e em que ordem aparecem. O layout pronto é um documento no formato `simai.composition.document` com `"schema_version": 1`. Também é aceita a etiqueta anterior `simai.composition.document.v1`, usada, por exemplo, por documentos montados a partir da forma anterior do Recipe (consulte [Nomes e versões](/pt-br/guide/standards/map/#nomes-e-versões)). O documento armazena os tipos dos elementos, suas configurações e seu conteúdo. O Framework o valida e gera HTML seguro.

O princípio é **uma única descrição para a mesma página em todos os ambientes**. Servidor, navegador, editor, gerador de documentação e IA trabalham com o mesmo documento e as mesmas regras. Um mesmo documento produz a mesma forma normalizada e o mesmo hash SHA-256 no Node.js, no navegador e na verificação em PHP. Assim, é possível armazenar o resultado em cache, compará-lo e reproduzi-lo.

## Que problemas resolve

- **Independência da marcação.** A fonte da página descreve a estrutura. O HTML é gerado a partir dela no fim do processo.
- **Montagem em um sistema de gestão de conteúdo.** O editor de páginas permite reordenar seções e alterar o texto sem manipular strings HTML.
- **Várias variantes da mesma página.** Uma configuração pode selecionar o cabeçalho compacto ou expandido. O montador expande apenas a variante selecionada.
- **Validação antes da exibição.** Tipos desconhecidos, slots inválidos, links inseguros e limites excedidos são detectados antes que a página chegue ao visitante.
- **Descrição legível por máquina.** A IA pode gerar e validar layouts porque todos os campos estão declarados no esquema. Campos inventados são rejeitados.

## Exemplo de catálogo

Um catálogo pode ser uma página com uma seção que contém título, parágrafo introdutório e colunas para filtros e produtos. O JSON informa o que mostrar, o Framework valida e renderiza a estrutura, e o projeto busca os produtos e decide o que o visitante pode acessar.

:::internal_preview {size="tall" title="Catálogo a partir de um layout JSON"}
[Abrir a demonstração](/pt-br/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.pt-BR.json" lang="json" title="Documento do catálogo"}
:::

## O que fica fora do layout

O layout informa **o que mostrar**. Ele não contém:

- HTML, JavaScript, PHP, SQL, consultas ou expressões.
- Classes CSS arbitrárias. Somente variantes de apresentação registradas são permitidas.
- Segredos como senhas, tokens, cookies ou cabeçalhos de autorização.
- Decisões sobre permissões de acesso ou regras de negócio.

A validação rejeita chaves como `html`, `script`, `class`, `query`, `sql`, `token` e `password` em qualquer parte do documento com o código `executable_or_secret_field_forbidden`.

## Quando o layout é dispensável

Uma página fixa pode ser escrita em HTML com os [utilitários de layout](/pt-br/guide/utilities/what-is/) e os [componentes](/pt-br/guide/components/what-is/). Um layout é útil quando a estrutura precisa ser salva separadamente da marcação, compartilhada entre sistemas, montada por configuração, editada visualmente ou gerada com IA.

## O termo layout no Framework

Na seção [Distribuição dos elementos](/pt-br/guide/utilities/layout/), utilidades como `grid` e `flex` posicionam os elementos com CSS. Nesta parte do guia, “layout” é um documento de composição. O documento descreve a árvore da página, e os utilitários organizam o HTML gerado.

## Veja também

- [Recipe, Document e HTML](/pt-br/guide/layouts/introduction/recipe-document-html/): as três representações da página.
- [Distribuição dos elementos](/pt-br/guide/utilities/layout/): utilitários de layout.
- [O que é um componente](/pt-br/guide/components/what-is/): introdução aos componentes.
