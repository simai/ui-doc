---
title: "Botão de fechar"
description: "Mostre um símbolo de fechar no botão que dispensa uma caixa de diálogo, um painel ou um aviso."
profile: reference
---

# Botão de fechar

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

O botão de fechar encerra uma janela, painel ou notificação, ou remove uma etiqueta. Aqui estão as classes para montar a própria marcação. Em geral, o [botão de fechar](/pt-br/smart/actions/close/) inteligente já gera essa estrutura e fornece o nome acessível “Fechar”.

## Exemplo

:::example {id="components/close/overview" label="Botão de fechar"}
:::

## Marcação

A estrutura do exemplo tem três elementos aninhados: `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`.

- Use o elemento nativo `<button type="button">` com `sf-icon-button sf-icon-button--size-* sf-icon-button--close` para as dimensões do botão de ícone e `sf-button-close` para o botão de fechar. Acrescente as classes de aparência e cor, por exemplo, `sf-button-close--ghost sf-button-close--on-surface`.
- `sf-close` com `aria-hidden="true"` envolve o símbolo e define seu espaçamento interno. `sf-close-icon` desenha o ×.
- O tamanho do símbolo `sf-close--size-*` acompanha o tamanho do botão `sf-icon-button--size-*`.
- O fechamento e o retorno do foco ficam a cargo do componente que contém o botão, como a janela modal ou a notificação, ou de um script da aplicação. `sf-close` não tem JavaScript próprio.

## Variantes

### Tamanho

O botão de fechar usa os mesmos tamanhos dos botões de ícone: `1/3`, `1/2`, `1`, `2` e `3`. Combine o tamanho com os controles vizinhos. No cabeçalho de uma janela, use o mesmo tamanho dos outros botões. Em uma etiqueta, prefira um menor.

:::example {id="components/close/sizes" label="Tamanhos do botão de fechar"}
:::

### Aparência

Há três aparências. O padrão `sf-button-close--ghost` mostra um × na cor do texto ao redor. Ao passar o ponteiro, surge um fundo translúcido com o formato dos botões de ícone vizinhos. `sf-button-close--radius-rounded` deixa esse fundo circular. Com `sf-button-close--plain`, o botão fica sem fundo: o × escurece sob o ponteiro e o foco aparece como um contorno. Use essa variante para remover uma etiqueta ou linha. Para limpar um campo, use o [botão de ícone sem fundo](/pt-br/components/actions/icon-buttons/#simples). Sobre fotos ou vídeos, `sf-button-close--media` exibe um × branco em um círculo escuro translúcido nos dois temas. Use `sf-button-close--on-surface` ou `sf-button-close--on-surface-variant` para a cor do símbolo. Em uma superfície colorida, `sf-button-close--backdrop-color` usa a cor do texto para o × e para seu fundo sob o ponteiro. Quando o botão está desabilitado, o símbolo usa essa cor com metade da intensidade.

A variável pública `--sf-close-color` permite definir a cor. No símbolo isolado, o padrão é `--sf-on-surface-variant`. Dentro do botão, a variante determina a cor do × (`--on-surface`, `--on-surface-variant` ou a cor da superfície), a menos que a variável esteja definida.

:::example {id="components/close/appearance" label="Aparências do botão de fechar"}
:::

### Tamanho do símbolo

O símbolo aceita a escala de `1/4` a `7`. Tamanhos maiores servem para composições específicas, como um visualizador amplo. O botão continua determinando a área clicável.

:::example {id="components/close/glyph-sizes" label="Tamanhos do símbolo de fechar"}
:::

## Estados

O botão trata a passagem do ponteiro e o pressionamento automaticamente.

### Desativado

O atributo nativo `disabled` reduz o destaque do botão e do símbolo. O botão não recebe foco nem executa a ação.

:::example {id="components/close/state-disabled" label="Desativado"}
:::

### Foco

Ao navegar com Tab, `:focus-visible` mostra o contorno de foco. O exemplo usa a classe `focus-visible`, que o CSS trata como `:focus-visible`.

:::example {id="components/close/state-focus" label="Botões de fechar em foco"}
:::

## Acessibilidade

- Em `aria-label`, diga o que será fechado: “Fechar janela” ou “Fechar notificação”. Isso também diferencia os botões quando há vários na mesma página.
- O símbolo é decorativo e fica oculto para tecnologias assistivas (`aria-hidden="true"`). Foco, estado e ação pertencem ao botão.
- Após fechar, devolva o foco ao elemento que abriu a janela ou o painel.
- No modo de alto contraste, o símbolo usa a cor de texto do sistema. Quando o botão está desabilitado, usa `GrayText`.

## Classes

**`sf-close`**

| Função | Classes |
|:---|:---|
| Bloco | `sf-close` |
| Partes | `sf-close-icon` |
| Tamanhos | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| Função | Classes |
|:---|:---|
| Bloco | `sf-button-close` |
| Modificadores | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis. Mudanças de nome ou remoções exigem aviso prévio no histórico de alterações, assim como nos atributos. Por padrão, o Framework não as define. Configure-as em `.sf-close` ou em um ancestral para alterar a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-close-color` | Cor do ×, desenhado pelo preenchimento da máscara. O modo de cores forçadas mantém sua própria cor. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | Fundo do ×. Por padrão, o símbolo não tem fundo, pois o botão que o contém desenha o seu. | `transparent` |
| `--sf-close-glyph-size` | Largura e altura do ×. | `var(--sf-text-size-1/3)`, conforme o tamanho |
| `--sf-close-padding-inline` | Espaçamento interno antes e depois do ×. | `var(--sf-a4)`, conforme o tamanho |
| `--sf-close-padding-block` | Espaçamento interno acima e abaixo do ×. | `var(--sf-a4)`, conforme o tamanho |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### Funcionamento interno

Estas variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de `.sf-close`, `.sf-button-close`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-close--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## Veja também

- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
- [Componente inteligente de botão de fechar](/pt-br/smart/actions/close/)
