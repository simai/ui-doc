---
title: "Seção"
description: "A seção `layout.section` agrupa uma parte da página com uma finalidade própria, como a introdução, os benefícios, os resultados ou os contatos."
---

# Seção

`layout.section` agrupa conteúdo relacionado, como a introdução, os benefícios, os resultados do catálogo ou os contatos. Crie uma seção quando um grupo de elementos tiver um tema ou uma finalidade própria. O exemplo mostra uma seção com título e opções de apresentação:

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "Sobre a empresa"}]}}
  ]}
}
```

`presentation` aceita apenas as opções declaradas no manifesto do tipo. Para uma seção, os presets são `surface` e `contrast` e os modificadores são `contained` e `spacious`. A validação rejeita valores fora dessa lista. O renderizador integrado não inclui marcas de `presentation` no HTML (consulte [Tipos integrados](/pt-br/guide/layouts/introduction/levels/#tipos-integrados)). O documento não aceita classes CSS arbitrárias.

Mesmo sem parâmetros, a seção tem espaçamento vertical e margens laterais para o texto. O renderizador usa utilitários do SIMAI Framework com os valores padrão do tipo: largura `normal` e espaçamento `padding_y: 8`. O exemplo acima gera esta marcação:

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">Sobre a empresa</h1>
    </div>
  </div>
</section>
```

- `frame` é o contêiner centralizado da página, com margens laterais;
- `content` contém os blocos da seção. Por padrão, eles formam uma coluna `flex flex-col` com espaçamento uniforme `gap-y-3`, de 24 px no computador e 16 px no celular. Quando `gap` está definido, ele determina o espaçamento para cada tamanho de tela. Se houver `columns`, o conteúdo forma uma grade com o espaçamento de seu `gap`;
- um contêiner dentro da seção recebe `container-flush` para evitar uma segunda margem lateral. Assim, no celular, seu texto ocupa a mesma largura que o da seção.

Os valores do documento substituem os padrões. Por exemplo, uma seção com `"props": {"width": "full", "padding_y": 4}` gera `<section class="p-y-4" data-sf-composition-id="intro">` sem as partes `frame` e `content`.

A seção mantém a ordem dos nós filhos. Ela não carrega dados nem executa ações do projeto. No exemplo [Catálogo de produtos](/pt-br/guide/layouts/examples/catalog/), o título, a introdução e as colunas pertencem à mesma seção. Edite-os no JSON para ver o resultado na hora.
