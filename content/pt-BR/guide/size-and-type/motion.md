---
title: "Movimento"
description: "Use as variáveis de duração e de curva de aceleração para controlar transições e animações no projeto inteiro ou em um único bloco."
---

# Movimento

SIMAI Framework define três durações e quatro curvas de aceleração em `:root`. Componentes e classes utilitárias consultam essas variáveis, permitindo ajustar o movimento em um só lugar.

## Quando usar

Use estas variáveis para criar uma transição suave, ajustar a velocidade do movimento na interface inteira ou aplicar a um componente próprio a mesma curva de um componente do framework.

## Variáveis

| Variável | Valor | Usar |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | Feedback breve, como uma mudança de cor do painel |
| `--sf-duration-normal` | `0.3s` | Duração padrão para as classes de transição |
| `--sf-duration-slow` | `0.5s` | Movimentos ou alterações mais longos sobre uma área grande |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | Facilidade para a classe `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | Movimento dentro da página, usado pelas classes de transição |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | Entrada com um início rápido e uma parada suave |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | Pronta saída sem demora |

Entrada e saída usam curvas diferentes. Quando uma sobreposição usa a curva de entrada também na saída, o movimento pode parecer mais lento do que a duração indica.

## Ativar uma transição

Por padrão, as propriedades mudam imediatamente. Adicione uma classe para ativar a transição:

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform` e outros [classes de propriedade de transição](/pt-br/utilities/animation/animation-transition-property/) usam `--sf-duration-normal` e `--sf-ease-move`.
- `duration-fast`, `duration-normal` e `duration-slow` selecionam a variável de duração. Sem uma classe que especifique as propriedades da transição, ela se aplica a todas as propriedades. Combinar uma classe de duração com uma classe `transition-*` faz a duração depender da ordem no CSS, porque ambas a definem. Substitua a variável, como no exemplo abaixo.
- `animation` inicia uma animação de aparecimento gradual com `--sf-duration-normal` e `--sf-animation`. Use `animation-duration-fast`, `animation-duration-normal` ou `animation-duration-slow` para alterar a duração.

Os componentes que entram e saem da tela, como notificações e gavetas, leem `--sf-ease-enter` e `--sf-ease-exit` diretamente. Use essas variáveis no seu CSS. Elas não têm classes utilitárias correspondentes.

Para respeitar a preferência do sistema por movimento reduzido, adicione uma regra do projeto como a do exemplo abaixo. Por padrão, Core mantém o movimento ativado.

## Exemplo

Passe o ponteiro sobre cada amostra para comparar a duração das transições de cor.

:::example {id="guide/fundamentals/motion" label="Duração"}
:::

Use as mesmas variáveis para definir uma transição no CSS do projeto:

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

Substitua a variável globalmente ou em um bloco específico. O exemplo torna mais lentas as transições que usam `--sf-duration-normal` dentro do bloco:

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

Para seguir a preferência de movimento reduzido do sistema:

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
