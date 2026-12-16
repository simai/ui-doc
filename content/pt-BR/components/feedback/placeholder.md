---
title: "Espaço reservado"
description: "Explique a ausência de dados, de resultados de busca ou de registros em uma seção."
profile: reference
---

# Espaço reservado

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

O espaço reservado explica por que uma seção está vazia, por exemplo quando não há dados, resultados de busca ou registros. Enquanto aguarda os dados, use [esqueleto](/pt-br/components/feedback/skeleton/). O [Componente inteligente de estado vazio](/pt-br/smart/feedback/empty-state/) também pode mostrar processamento com um indicador de carregamento ou anel percentual na área circular do ícone (`kind="processing"`, `value`). Ele inclui motivos predefinidos e botões de ação.

## Exemplo

:::example {id="components/placeholder/basic" label="Seção vazia com uma ação"}
:::

## Marcação

No exemplo acima, `sf-placeholder` contém `sf-placeholder__visual` e `sf-placeholder__content`. Dentro da área de conteúdo, coloque `sf-placeholder__header` com `sf-placeholder__title` e `sf-placeholder__description`, seguido de `sf-placeholder__actions`.

- O bloco, `sf-placeholder__content` e `sf-placeholder__title` são obrigatórios. O título identifica o estado.
- Use `sf-placeholder__description` para explicar o motivo ou sugerir o próximo passo.
- `sf-placeholder__visual` contém uma ilustração ou um ícone grande. É filho direto do bloco e mantém o tamanho.
- Se o usuário puder resolver a situação, coloque em `sf-placeholder__actions` um botão com um rótulo claro.
- O componente funciona sem JavaScript.

## Variantes

### Layout

`sf-placeholder--column`, `sf-placeholder--row` • [referência da classe](#classes)

O layout padrão `sf-placeholder--column` centraliza a ilustração acima do texto. Use-o no centro de uma seção vazia. Em áreas largas, como o espaço acima de uma tabela, use `sf-placeholder--row` para posicionar a ilustração ao lado e alinhar o texto ao início da linha.

:::example {id="components/placeholder/overview" label="Layouts do espaço reservado"}
:::

### Seção vazia, busca sem resultados e erro

A mesma marcação atende a três situações. Em uma seção nova, explique no título o que ela contém e ofereça um botão principal para criar o primeiro registro. Em uma busca sem resultados, mostre a consulta e ofereça um botão para limpá-la. Se os dados não carregarem, use um ícone na cor de erro, explique a causa e ofereça a opção de tentar novamente.

:::example {id="components/placeholder/states" label="Seção vazia, busca sem resultados e erro de carregamento"}
:::

## Acessibilidade

- Use um título nativo (`h2` a `h4`) no nível da seção, para que o estado vazio apareça na hierarquia de títulos da página.
- A ilustração é decorativa. Use `aria-hidden="true"` no ícone ou deixe vazio o atributo `alt` da imagem.
- Se o estado vazio aparecer após uma busca, filtragem ou outra ação do usuário, envolva o componente em uma região com `role="status"` para anunciar a mudança.
- Identifique a ação no rótulo do botão, por exemplo “Criar projeto”. “Vazio” descreve o estado, mas não informa o que o botão faz.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-placeholder` |
| Peças | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| Modificadores | `sf-placeholder--column`, `sf-placeholder--row` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas usadas pelo componente. A tabela mostra como elas controlam sua aparência. Os nomes e a implementação podem mudar. Para personalizar um projeto, use os tokens compartilhados. Para ajustes internos, edite o template do componente inteligente (consulte [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-placeholder`). As variáveis sem padrão são definidas apenas pelos modificadores.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## Veja também

- [Esqueleto de carregamento](/pt-br/components/feedback/skeleton/)
- [Ícone de destaque](/pt-br/components/content/featured-icon/)
