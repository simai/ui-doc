---
title: "Níveis de um layout"
description: "Como um layout se divide em página, seções e componentes e quais tipos de nó o Framework oferece."
---

# Níveis de um layout

Esta página explica os níveis de responsabilidade de um layout, o que é um tipo de nó e quais tipos o Framework oferece.

## Três níveis de responsabilidade

Leia o layout de cima para baixo.

| Nível | Responsabilidade | Limite |
|:---|:---|:---|
| **Página** | Delimita um documento e fornece um contêiner comum | Não é inserida dentro de outra página |
| **Seção** | Reúne uma parte temática da página, como introdução, vantagens, resultados ou contatos | Não busca dados nem executa ações |
| **Componente** | Representa um elemento da seção, como botão, cartão ou campo | Não controla os elementos vizinhos |

Para escolher o nível:

- Para agrupar elementos vizinhos que compartilham um tema, use uma **seção**.
- Quando uma parte com o mesmo tema aparece em várias páginas, salve-a como um [**bloco**](/pt-br/guide/layouts/building/block/), ou seja, um modelo de Recipe.
- Para um elemento reutilizável da interface, use um **componente** do catálogo.
- Para um elemento com comportamento e estado, use um **componente inteligente** (consulte [Componentes inteligentes e compostos no layout](/pt-br/guide/layouts/building/smart-component/#contrato-declarativo)).

Evite envolver cada parágrafo em sua própria seção. O aninhamento adicional complica o documento sem melhorar a estrutura.

Em uma página de catálogo, por exemplo, uma seção reúne um título e duas colunas: uma para os filtros e outra para os cartões dos produtos. O botão de limpar o filtro continua sendo um componente. Veja o documento dessa estrutura:

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.pt-BR.json" lang="json" title="Página, seção e colunas do catálogo"}
:::

## Tipo de nó

Cada nó tem um **tipo**. O contrato do tipo define os dados e as configurações aceitos, os slots disponíveis, a renderização e os recursos necessários. O [**manifesto de tipo**](/pt-br/guide/layouts/reference/type-manifest/) declara esse contrato. Os manifestos formam o **registro de tipos**. Nós de tipos desconhecidos são rejeitados.

O nome de um tipo combina um namespace e um nome, como `layout.section`, `content.paragraph`, `smart.button` e `project.product-card`.

## Tipos integrados

O Framework fornece tipos básicos com os quais é possível montar uma página inteira sem criar tipos próprios:

| Tipo | Função | Renderização |
|:---|:---|:---|
| `layout.page` | Raiz do documento, slot `default` | `<main>` |
| `layout.section` | Seção temática, slot `default` | `<section>` |
| `layout.columns` | Colunas, slot `columns`, configuração `columns` de 1 a 12 | Grade de colunas |
| `layout.container` | Parte da seção com largura própria, slot `default` | `<div>` com contêiner |
| `layout.grid` | Grade de blocos (nome no catálogo): células iguais, slot `default`, por padrão três colunas em qualquer tela, com espaçamento 5; um bloco que não renderiza nada não recebe célula | `<div>` com grade |
| `layout.spacer` | Espaço vertical, configuração `size` de 1 a 8 | `<div>` vazio |
| `layout.area` | Área do layout em que o autor escreve | `<div>` |
| `content.heading` | Título de nível 1 a 6 com texto estruturado | `<h1>` a `<h6>` |
| `content.paragraph` | Parágrafo com texto estruturado | `<p>` |
| `layout.regions`, `layout.region` | [Regiões nomeadas da página](/pt-br/guide/layouts/building/slots/#regiões-da-página) | Marcos semânticos como `header`, `main` e `aside` |
| `layout.scope` | Pai comum que conecta componentes por rotas (consulte [Componentes compostos no layout](/pt-br/guide/layouts/building/composite-smart-component/)) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | Botão (link com aparência de botão se houver `href`), botão de ícone, selo e ícone | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | Formulário que envolve seus blocos (configuração `method` como `post` ou `get`) e seus campos. Sem rótulo, o campo usa uma palavra correspondente ao nome (`name`, `phone`, `email` ou `message`) ou “Campo” no idioma do documento | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>` e `<sf-button>` de envio |

No catálogo do editor, dois blocos nunca têm o mesmo nome, e a busca por nome insere exatamente aquele bloco: `layout.grid` é "Grade de blocos", `form.select` é "Lista suspensa" e `form.textarea` é "Campo de várias linhas".

A variante `accent` de `layout.section` aplica o fundo `accent` com `bg-primary color-on-primary`. O texto usa os papéis de cor `on-primary`.

A lista completa com os valores aceitos está no registro de tipos (`distr/core/contracts/composition-types.v1.json` da distribuição `ui`).

Cada nó integrado recebe `data-sf-composition-id` com seu identificador. O editor usa esse atributo para localizar o nó na tela (consulte [Tela e camada de edição](/pt-br/guide/layouts/editor/overview/#tela-e-camada-de-edição)). Um nó inteligente é renderizado com a tag do componente, sem esse atributo. Para selecionar um tipo personalizado no editor, seu renderizador deve adicionar o atributo.

Dados e configurações dos tipos integrados:

| Tipo | Campos do nó | Variantes de `presentation` |
|:---|:---|:---|
| `layout.page` | Slot `default` | — |
| `layout.section` | Slot `default` | Predefinições `surface` e `contrast`, modificadores `contained` e `spacious` |
| `layout.columns` | `props.columns`: inteiro de 1 a 12. O slot `columns` admite de 1 a 12 filhos | Modificadores `equal` e `responsive` |
| `content.heading` | `data.level`: de 1 a 6. `data.content`: texto estruturado. `props.align` e `props.hidden`: valores por tamanho de tela | — |
| `content.paragraph` | `data.content`: texto estruturado. `props.align` e `props.hidden`: valores por tamanho de tela | Modificadores `lead` e `muted` |

Os slots `default` e `columns` aceitam nós das categorias `layout`, `content` e `smart`.

O que os renderizadores integrados geram:

- `layout.columns` (1.1.0) usa as utilidades do SIMAI Framework para gerar a grade `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">`. Cada filho do slot `columns` fica dentro de um `<div class="sf-composition-column">` e representa uma coluna. É possível definir `columns` e `gap` por tela: `"columns": {"xs": 1, "md": 2}` gera `grid-col-1 md:grid-col-2`. Já `"columns": 2` vale para todas as telas, inclusive celulares. Para agrupar vários nós em uma coluna, coloque-os no slot `default` de uma `layout.section` filha de `columns`. Nesse caso, a seção agrupa vários elementos. O número de filhos não precisa coincidir com `columns`: com `columns: 2`, um terceiro filho se torna a terceira coluna sem gerar diagnóstico.
- `presentation` é validado pelo manifesto de tipo. As predefinições e os modificadores de seção e colunas não aparecem no HTML. Os modificadores de parágrafo geram utilidades: `lead` gera `text-large color-on-surface-variant` e `muted` gera `color-on-surface-variant`.
- `content.heading` e `content.paragraph` geram `<h1>` a `<h6>` e `<p>`. Sem configurações, usam os estilos de texto padrão sem adicionar classes. `align` produz `text-start`, `text-center` ou `text-end`; `hidden` produz `hidden` ou `block`. Ambos admitem valores por tela: `"align": {"xs": "center", "md": "start"}` gera `text-center md:text-start`. Consulte [Texto estruturado](/pt-br/guide/layouts/content-and-data/structured-text/) para as marcas e os links.
- `layout.section` (1.2.0), sem configurações, gera espaçamento e um contêiner de página: `<section class="p-y-8">` com as partes `frame` e `content` (consulte [Seção](/pt-br/guide/layouts/building/section/)).
- `layout.page` sempre gera `<main>`. Se a página do projeto já tiver um `<main>`, use `layout.section` ou outro tipo como raiz do documento. A raiz não precisa ser uma página.
- Para as colunas, `render()` inclui `composition/layout` em `assets`. Não existe um arquivo com esse nome na distribuição: o CSS da página fornece o estilo correspondente.

### Colunas em telas estreitas

Desde `layout.columns` 1.1.0, as colunas usam a grade do SIMAI Framework e dispensam CSS próprio. Um número em `columns` vale para todas as telas. Para empilhar as colunas no celular, configure o número para cada tamanho de tela:

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

Os pontos de interrupção são os mesmos das utilidades (consulte [Largura da tela e pontos de interrupção](/pt-br/guide/utilities/conditions/#pontos-de-interrupção-da-área-de-visualização)). `gap` segue a [escala de espaçamento](/pt-br/guide/size-and-type/spacing-scale/). Os modificadores `equal` e `responsive` não aparecem no HTML.
