---
title: "Texto estruturado"
description: "O texto de títulos e parágrafos é armazenado em uma pequena árvore de trechos de texto e links."
---

# Texto estruturado

Títulos e parágrafos utilizam uma pequena árvore de conteúdo:

- Um trecho de texto `{"type": "text", "value": "…"}` com marcas opcionais em `marks`: `strong`, `em`, `code` e `strike`.
- Uma quebra de linha dentro do parágrafo, `{"type": "break"}`, que aceita as mesmas `marks` opcionais.
- Um link `{"type": "link", "href": "…", "children": [...]}` que contém somente trechos de texto e quebras de linha.
- Um componente embutido `{"type": "component", "name": "…", "props": {…}}`, descrito abaixo.

O exemplo mostra um parágrafo com um link cujo texto está em negrito:

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "Abra "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "o catálogo", "marks": ["strong"]}]}
]}}
```

O renderizador integrado produz o seguinte parágrafo:

```html
<p data-sf-composition-id="lead">Abra <a href="/catalog/"><strong>o catálogo</strong></a></p>
```

- As marcas geram `<strong>`, `<em>`, `<code>` e `<s>`, e a quebra de linha gera `<br>`. Marcas múltiplas são aninhadas na ordem da lista, com a primeira na parte interna. Por exemplo, `"marks": ["strong", "code"]` gera `<code><strong>…</strong></code>`.
- O link é renderizado como `<a href="…">`, sem classes ou atributos adicionais.
- Sem configurações, títulos e parágrafos seguem os estilos de texto padrão e o CSS da página. Apenas os parâmetros `align` e `hidden` e os modificadores de parágrafo `lead` e `muted` acrescentam classes utilitárias (consulte [Tipos integrados](/pt-br/guide/layouts/introduction/levels/#tipos-integrados)).

O Framework escapa o texto antes de exibi-lo. Portanto, o editor não precisa aceitar HTML arbitrário.

Regras para os endereços em links:

- São permitidos `http`, `https`, `mailto`, `tel`, caminhos a partir da raiz e relativos (`/`, `./`, `../`), além de âncoras `#`.
- Os demais endereços são rejeitados com o código `unsafe_url`.

Esquemas executáveis ou de arquivos são rejeitados, assim como endereços no formato `//host` ou com barra invertida.

Use texto estruturado para títulos e parágrafos editados por uma pessoa, por um sistema de gestão de conteúdo ou por IA. O HTML é gerado pelo renderizador.

## Componentes embutidos no texto

A partir do núcleo 1.10, o texto pode incluir componentes embutidos como `{"type": "component", "name": "…", "props": {…}}`. Os nomes aceitos são `badge`, `kbd`, `icon` e `button`. Em `props`, use apenas as configurações declaradas pelo componente:

- `badge` — `text`, `icon`, `appearance`, `scheme`, `status`, `size`, `compact`;
- `kbd`: `text` (obrigatório).
- `icon`: `icon` (obrigatório), `label`, `size` e `filled`.
- `button` — `text`, `icon`, `appearance`, `scheme`, `size`.

```json
{"type": "text", "value": "Pressione "},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

Cada componente gera seu próprio elemento (`<sf-badge>`, `<kbd>`, `<sf-icon>` ou `<sf-button>`). Os valores são escapados como texto e não podem se transformar em marcação ou manipuladores. A validação rejeita componentes com marcas, componentes dentro de links, nomes fora da lista e configurações não declaradas ou de tipo incorreto.

Durante a edição, o componente ocupa uma posição do cursor. Seu interior não é editável: as setas passam pelo componente inteiro e Backspace ou Delete o removem por completo. Entradas desconhecidas, por exemplo de uma fonte mais recente, são mantidas durante a edição. A validação do documento as informa ao salvar.

## Conteúdo longo

O texto estruturado inclui trechos de texto, links e componentes embutidos. Para documentos longos com listas, tabelas e notas, combine [blocos de conteúdo](/pt-br/guide/layouts/content-and-data/content-types/) no [editor de páginas](/pt-br/sets/editor/editor/).
