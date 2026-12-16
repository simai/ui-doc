---
title: "Nomes dos utilitários"
description: "Leia um nome de utilitário para identificar a propriedade que ele muda, o valor que ele define e quando ele se aplica."
---

# Nomes dos utilitários

Os nomes dos utilitários seguem um padrão. Ao reconhecer suas partes, você consegue ler uma classe na marcação e identificar qual propriedade ela altera e quando se aplica.

## Estrutura do nome

Apenas a propriedade e o valor são necessários. Adicione as outras partes conforme necessário.

```text
[-][condition:][limit-]property[-parameter]-value
```

| Parte | Exemplo | Significado |
|:---|:---|:---|
| Sinal menor | `-m-2` | Um valor negativo |
| Condição | `md:`, `hover:`, `cq-md:` | Quando a regra se aplicar (ver [Condições](/pt-br/guide/utilities/conditions/)) |
| Limitação | `min-`, `max-` | Limitação inferior ou superior na propriedade |
| Propriedade | `p`, `w`, `bg`, `gap` | Que propriedade muda |
| Parâmetro | `x`, `top`, `inline-start` | Eixo, lado ou canto |
| Valor | `2`, `1/2`, `c4`, `primary` | O valor a aplicar (ver [Valores](/pt-br/guide/utilities/values/)) |

Aqui está como ler algumas classes comuns:

| Classe | Significado |
|:---|:---|
| `p-2` | Aplicar o passo `2` na escala de espaçamento como espaçamento interno em todos os lados. |
| `md:p-x-4` | De `md` para cima, aplique o passo `4` como espaçamento interno no eixo em linha. |
| `max-w-screen` | Limitar a largura à largura do visor. |
| `radius-top-inline-end-2` | Rodondo o canto superior no final da linha usando o passo `2`. |
| `hover:bg-primary` | No plano de espera, definir o fundo para `primary`. |
| `-lg:m-2` | A partir de `lg`, aplique uma margem negativa do passo `2`. |

## Nomes de propriedades e abreviações

A maioria dos utilitários usam um nome de propriedade CSS ou uma parte reconhecível dele, como em `overflow-y-auto`, `opacity-5`, `rotate-45` e `order-first`. As propriedades frequentemente usadas têm nomes mais curtos:

| Nome | Propriedade | Exemplo |
|:---|:---|:---|
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | Fundo | `bg-primary`, `bg-cover` |
| `color` | Cor do texto | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | Posição e lacunas da grade | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Flexível e alinhamento da grade | `items-cross-center` |

Quando o valor identifica a propriedade de forma única, a classe usa apenas o valor. Exemplos incluem exibição (`block`, `flex`, `grid`, `hidden`), posicionamento (`static`, `relative`, `absolute`, `sticky`, `fixed`), família de fontes (`sans`, `serif`, `mono`), peso ou estilo de fonte (`bold`, `italic`) e truncação de texto (`truncate`).

Verifique nomes exatos na referência do utilitário. A largura tem a abreviatura `w-`, mas a opacidade sempre usa o `opacity-`. Não existe a abreviatura `o-`.

## Parâmetros de eixos, lados e cantos

Um parâmetro segue o nome da propriedade e identifica a parte do elemento que a propriedade afeta.

**Axes.** `x` é horizontal e `y` é vertical, como em `overflow-x-auto`, `gap-y-2` e `scale-x-2`. Flex e alinhamento de grade usam eixos de layout. O eixo `main` segue a direção de fluxo, e `cross` corre perpendicularmente a ela. Exemplos incluem `items-cross-center` e `self-main-end`.

**Os lados verticais usam nomes físicos, `top` e `bottom`. Os lados horizontais usam **nomes lógicos**, `inline-start` e `inline-end`. O início em linha está na esquerda num documento de esquerda para direita e na direita num documento de direita para esquerda.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

Lados horizontais e alinhamento usam apenas nomes lógicos, como em `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start` e `float-inline-start`. Estes utilitários não têm formulários `left` ou `right`. Veja o [Tema e direção da escrita](/pt-br/guide/utilities/conditions/#tema-e-direção-da-escrita) para a justificativa.

Para definir ambos os lados de um eixo, use `x` ou `y` para acolchoar (`p-x-2`, `p-y-2`) e `inline` ou `block` para as margens (`m-inline-auto`, `m-block-2`). Ambos usam propriedades lógicas. Por exemplo, `p-x-2` define `padding-inline-start` e `padding-inline-end`. Não há formulários pareados chamados `m-x-*` ou `p-inline-*`.

**Corners.** Nomeie primeiro o lado vertical, depois o lado horizontal lógico, como em `radius-top-inline-start-2` e `radius-bottom-inline-end-1/2`. Para redondo ambos os cantos ao longo de um lado, nomeie apenas aquele lado, como em `radius-top-2` e `radius-inline-end-2`.

Um parâmetro sempre tem um valor depois dele. Em `p-top-2`, `top` é um parâmetro. Em `bg-top` e `text-start`, a palavra final é o valor.

## Limites com `min-` e `max-`

Coloque o limite **antes de** o nome da propriedade, como em `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen` e `max-h-screen`.

```text
max-w-screen
│   │ └──── value
│   └────── property
└────────── limit
```

A posição determina como ler o `min`. No `w-min`, é o valor (largura mínima de conteúdo). No `min-w-0`, ele define um limite inferior.

## Valores negativos

Coloque o sinal de menos **antes da classe inteira**, incluindo qualquer condição, como em `-m-2`, `-m-top-1`, `-translate-x-1` e `-lg:m-2`. Só propriedades como margem, posição e tradução suportam valores negativos. O revestimento não pode ser negativo.

Em `z--1`, o sinal menos pertence ao valor `z-index` `-1`, por isso segue o separador.

## Caracteres especiais nos nomes das classes

Os nomes de utilitários podem conter um cólon (`md:p-2`) ou uma barra (`w-1/2`). Escreva estes caracteres literalmente no atributo `class`. Escape-os num seletor CSS ou um seletor passado para `querySelector`, como em `.md\:p-2` e `.w-1\/2`.

**Veja também:** [Valores](/pt-br/guide/utilities/values/), [Condições](/pt-br/guide/utilities/conditions/) e [Tema e direção da escrita](/pt-br/guide/utilities/conditions/#tema-e-direção-da-escrita) para lados lógicos.
