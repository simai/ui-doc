---
title: "Tipo de animação"
description: "Faça um elemento aparecer gradualmente, com a opção de deslizar a partir de uma das bordas. Reproduza a animação uma vez ou em ciclo."
---

# Tipo de animação

A classe `animation` desvanece um elemento quando o navegador o renderiza. As classes de direção adicionam um pequeno slide da esquerda, direita ou inferior. O `infinite` repete a animação continuamente. Use estas classes para cartas, notificações ou outros blocos que entram na página.

## Exemplo

### Direção

Cada loop de amostras para que você possa ver o movimento. A etiqueta identifica a classe de direção.

:::example {id="utilities/animation/animation-type" label="Desviar e deslizar de três lados"}
:::

### Reproduzir uma vez ou loop

Sem o `infinite`, a animação é executada uma vez quando o elemento é renderizado. Reprodução remove e reaplica o `animation` na amostra esquerda.

:::example {id="utilities/animation/animation-type-repeat" label="One-time and looping animation"}
:::

### Quando o elemento entra na janela

Com o `animation-on-view`, a animação espera até que pelo menos 15% do elemento esteja visível, e depois joga uma vez. Desloque a região para ver as cartas aparecerem quando elas introduzem.

:::example {id="utilities/animation/animation-on-view" label="Animar ao entrar na janela"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## Como usar

### Classe base e direção

O `animation` define o nome, duração, curva e modo de preenchimento da animação. O `animation-from-*` muda apenas o nome. Sempre pareie uma direção com a classe base. Sem ele, a animação tem duração zero e não há movimento visível.

```html
<div class="animation">Aparece gradualmente</div>
<div class="animation animation-from-bottom">Desliza de baixo para cima</div>
```

O elemento desaparece ao se mover para o lugar. O desvio é pequeno: 10px em `1rem = 16px` (token `--sf-b0`).

### Duração

A duração padrão é `--sf-duration-normal` (0, 3 s). Escolha uma classe [duração da animação](/pt-br/utilities/animation/animation-duration/) diferente para a ajustar:

```html
<div class="animation animation-from-left animation-duration-slow">Lento</div>
```

### Repetir

O `infinite` repete a animação indefinidamente. Use-a para indicadores e demonstrações. O movimento contínuo distrai os usuários que estão lendo conteúdo.

```html
<div class="animation infinite">Repete</div>
```

### Quando o elemento entra na janela

Par `animation-on-view` com `animation` e, opcionalmente, uma classe de direção. O núcleo Framework observa estes elementos e inicia a animação quando pelo menos 15% está visível. Para os blocos muito altos, começa assim que aparece uma borda. Joga uma vez, mesmo se o usuário voltar. Os blocos adicionados mais tarde também esperam até que entrem na janela.

```html
<div class="animation animation-from-bottom animation-on-view">Aparece ao rolar</div>
```

Sem o JavaScript ou quando o sistema solicita movimento reduzido (`prefers-reduced-motion: reduce`), o bloco aparece imediatamente. Esta classe substitui o `wow` das versões anteriores do Framework.

### Iniciar mais tarde

Uma animação começa quando um elemento com a classe entra no documento ou quando a classe é adicionada a um elemento existente. Para revelar um bloco em resposta a uma ação, adicione a classe em um script. Para reproduzi-lo, removê-lo e aplicá-lo novamente.

## Limitações

- Sem o `animation-on-view`, uma animação corre mesmo fora da janela. Um bloco abaixo da dobra pode terminar a sua entrada antes que o usuário a veja.
- As direções são físicas. `animation-from-left` entra da esquerda mesmo no texto direito-a- esquerdo.
- Exceto para a espera da janela com `animation-on-view`, estas classes não contam com a preferência reduzida do movimento do sistema (`prefers-reduced-motion`). Desativar o movimento não essencial no CSS do projeto com `prefers-reduced-motion: reduce`.
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Duração da animação](/pt-br/utilities/animation/animation-duration/)
- [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/)
- [Translação](/pt-br/utilities/transform/transform-translate/)
