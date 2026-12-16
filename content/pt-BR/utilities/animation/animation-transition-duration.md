---
title: "Duração da transição"
description: "Defina uma transição rápida, normal ou lenta entre os estados do elemento."
---

# Duração da transição

As classes `duration-*` configuram o `transition-duration` usando um dos três tokens de tempo. Use-os para controlar a rapidez com que um elemento muda ao passar o ponteiro, foco ou uma mudança de classe.

## Exemplo

Passe por cima de uma faixa ou foque-a com a Aba. Cada ponto percorre a mesma distância. Apenas a duração muda. Cada rótulo dá a classe no ponto.

:::example {id="utilities/animation/animation-transition-duration" label="Três duraçãos de transição"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Como usar

### Escolha uma duração

| Classe | Toque | Valor |
| :--- | :--- | :--- |
| `duration-fast` | `--sf-duration-fast` | 0.1 s |
| `duration-normal` | `--sf-duration-normal` | 0.3 s |
| `duration-slow` | `--sf-duration-slow` | 0.5 s |

Transições rápidas passam e pressionam o feedback. Use normal para alterações de cor e sombra, ou lento para movimentos maiores.

### Combinar funções de tempo e atrasos

Sem uma classe `transition-*`, a transição cobre todas as propriedades porque o `transition-property` é padrão para o `all`. Adicione relaxamento e atraso com o `ease-*` e o `delay-*`:

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">Link</a>
```

### Duração das classes de transição-*

As classes [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/) definem a sua própria duração com o `--sf-duration-normal`. Para alterá-lo, sobrepor o símbolo no elemento ou um antepassado:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limitações

- As classes `duration-*` e `transition-*` definem a mesma propriedade com igual especificidade. A ordem da folha de estilo determina quais as vitórias. Use um sobreposição do símbolo no elemento como mostrado acima.
- Estas classes não respondem à preferência reduzida de movimento do sistema (`prefers-reduced-motion`).
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/)
- [Função de temporização da transição](/pt-br/utilities/animation/animation-transition-timing-function/)
- [Atraso da transição](/pt-br/utilities/animation/animation-transition-delay/)
- [Duração da animação](/pt-br/utilities/animation/animation-duration/)
