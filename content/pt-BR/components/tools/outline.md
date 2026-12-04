---
title: "Sumário"
description: "A classe legada continua disponível até 2027-01-01. Para o sumário de uma página, use sf-contents."
profile: reference
---

# Sumário

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

O SIMAI Framework está descontinuando `sf-outline` porque seu nome coincide com a função de cor `--sf-outline`. As classes mantêm a aparência atual até 2027-01-01. O primeiro uso em cada página fica registrado em `SF.deprecations`. Para o sumário de uma página, use [Sumário](/pt-br/smart/navigation/contents/) (`<sf-contents>`), que indica a seção atual durante a rolagem.

| Marcação anterior | Substituição |
|:---|:---|
| `nav.sf-outline` com listas `sf-outline__list` | `<sf-contents>` |

As seções a seguir documentam a marcação original para páginas que ainda a utilizam.

## Exemplo

:::example {id="components/outline/overview" label="Sumário da página"}
:::

## Marcação

O exemplo mostra a marcação mínima. Dentro de `nav.sf-outline`, coloque uma lista `ul.sf-outline__list` com um `li` para cada link `sf-outline__link`. Uma lista `ul.sf-outline__list` dentro de `li` cria um nível com recuo.

- Dê à raiz `<nav>` um nome acessível que diferencie o sumário da navegação principal do site.
- Faça a hierarquia da lista acompanhar a dos títulos. `h2` representa uma entrada de primeiro nível e `h3` uma entrada interna. Evite pular níveis apenas para obter um recuo maior.
- Aponte o link para o `id` do título correspondente, por exemplo `href="#install"`.
- O componente funciona sem JavaScript. O aplicativo indica a seção atual.

## Estados

### Seção atual

Um link com `aria-current="location"` usa o fundo `--sf-primary-container-active` e o texto `--sf-on-primary-container`, sem faixa no início da linha. Aplique esse atributo apenas ao link da seção visível no momento. O atributo `data-sf-outline-active` produz a mesma aparência, mas os leitores de tela não o anunciam.

:::example {id="components/outline/state-current" label="Links comuns e link da seção atual"}
:::

### Foco

Ao chegar ao link com Tab, `:focus-visible` exibe o indicador de foco. O exemplo usa a classe `focus-visible`, à qual o componente aplica o mesmo estilo de `:focus-visible`.

:::example {id="components/outline/state-focus" label="Link com foco"}
:::

## Acessibilidade

- Dê a `nav` um `aria-label` como “Sumário da página” para distinguir essa região das demais áreas de navegação.
- Defina `aria-current="location"` para que os leitores de tela anunciem a seção atual.
- Mantenha os links na mesma ordem dos títulos da página.
- Cada nível interno recebe um recuo no início lógico da linha. Em textos da direita para a esquerda, o recuo muda de lado.

## Classes

| Função | Classes |
|:---|:---|
| Peças | `sf-outline__link`, `sf-outline__list` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas que o componente utiliza. A tabela mostra como elas controlam a aparência. Os nomes e a implementação podem mudar. Use os tokens compartilhados para personalizar o projeto. Para alterar a apresentação de um componente inteligente, edite seu template (consulte [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-outline`). Apenas os modificadores definem as variáveis sem padrão.

| Variável | Valor padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## Veja também

- [Barra de rolagem](/pt-br/components/tools/scrollbar/)
- [Tabela de conteúdo (`<sf-contents>`)](/pt-br/smart/navigation/contents/)
