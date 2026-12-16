---
title: "Cor de destaque"
description: "Aplique uma cor do tema a caixas de seleção marcadas, botões de opção selecionados e ao trecho preenchido de um controle deslizante."
---

# Cor de destaque

As classes `accent-*` definem `accent-color`. Os navegadores usam essa cor em caixas de seleção marcadas, botões de opção selecionados, trechos preenchidos de controles deslizantes e barras de progresso. Use-as para integrar os controles nativos à aparência da interface.

## Exemplo

### Papéis de cor

Cada legenda mostra a classe na caixa de seleção e no botão de rádio acima dela. O `accent-current` usa a cor de texto do controle, por isso o exemplo também inclui uma classe de cores de texto.

:::example {id="utilities/forms/accent-color" label="Cores de acento por papel"}
:::

### Histórico

O prefixo `hover:` muda a cor enquanto o ponteiro está sobre o controle. Passe sobre a caixa de seleção e o deslizante.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

[Condições](/pt-br/guide/utilities/conditions/): nenhuma variante da janela. Variantes de estado: `hover:`. Por exemplo: `hover:accent-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Como usar

Esta propriedade é herdada. Uma classe em um controle afeta esse controle, enquanto uma classe em um envoltório afeta todas as caixas de seleção e botões de rádio dentro. O navegador escolhe uma cor de marca de seleção legível para o sotaque.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  Receber notificações
</label>
```

Use papéis de status para ações como aceitar termos (`accent-success`) ou confirmar uma ação perigosa (`accent-error`). Use o `accent-primary` para seleções comuns. Os papéis adaptam-se ao tema, por isso uma classe funciona em temas claros e escuros.

## Limitações

- O `accent-color` aplica-se aos controles entregues pelo navegador: `checkbox`, `radio`, `range` e `progress`. Os controles com componentes `appearance-none` e Framework com marcação personalizada precisam dos seus próprios estilos de cor.
- O navegador determina a forma da marca, espessura do borda e tamanho. A classe muda apenas a cor.
- O `accent-transparent` torna a marca transparente, escondendo o estado verificado. Forneça outra pista de seleção visível se você usá-la.

## Veja também

- [Aparência nativa](/pt-br/utilities/forms/appearance/)
- [Cor do cursor de inserção](/pt-br/utilities/forms/caret-color/)
- [Cor do texto](/pt-br/utilities/text-formatting/text-color/)
- [Caixa de Verificação](/pt-br/components/forms/checkbox/)
