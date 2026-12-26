---
title: "Função de temporização da transição"
description: "Controle a velocidade de uma transição: velocidade constante, aceleração, desaceleração ou ambos."
---

# Função de temporização da transição

As classes `ease-*` definem o `transition-timing-function`, que controla como uma propriedade muda ao longo do tempo. Use-as para um início suave, uma parada suave ou velocidade constante.

## Exemplo

Passe por cima de uma faixa ou foque-a com aba. Cada ponto se move para 0.5 s (`duration-slow`). A etiqueta identifica a sua classe de relaxamento.

:::example {id="utilities/animation/animation-transition-timing-function" label="Quatro curvas de transição"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## Como usar

### Escolha uma curva de flexibilização

| Classe | Quando usá-lo |
| :--- | :--- |
| `ease-linear` | Velocidade constante para indicadores de progresso ou rotação |
| `ease-in` | Elemento saindo: acelerar sem atrasar |
| `ease-out` | Elemento de entrada: iniciar rapidamente e facilitar uma parada |
| `ease-in-out` | Movimento dentro da página: facilidade de entrada e saída |

```html
<div class="duration-normal ease-out hover:shadow-overlay">Cartão</div>
```

### Curvas de temas

As classes `transition-*` e `animation` usam curvas temáticas, `--sf-ease-move` e `--sf-animation`. O tema também fornece `--sf-ease-enter` para entradas e `--sf-ease-exit` para saídas. Use estas fichas no CSS do projeto para regras personalizadas. Eles não têm classes de utilitário correspondentes aqui.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## Limitações

- `ease-*` e `transition-*` definem a mesma propriedade com igual especificidade. A ordem da folha de estilo determina o resultado, mantendo-os em elementos separados.
- A função de sincronização aplica-se apenas às transições. Ela não altera a animação CSS no `animation`.
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Duração da transição](/pt-br/utilities/animation/animation-transition-duration/)
- [Atraso da transição](/pt-br/utilities/animation/animation-transition-delay/)
- [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/)
