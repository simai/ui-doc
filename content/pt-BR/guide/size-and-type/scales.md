---
title: "Escalas e unidade básica"
description: "Escolha dimensões nas escalas compartilhadas, converta níveis primitivos em pixels e interprete os nomes dos níveis responsivos."
---

# Escalas e unidade básica

As dimensões do framework vêm de escalas compartilhadas. Veja a unidade básica, a escala primitiva e os nomes dos níveis utilizados nas escalas responsivas.

## Escolha os valores nas escalas

Uma escala é um conjunto compartilhado de valores permitidos. As escalas dão à interface um ritmo consistente e permitem que um projeto ajuste as dimensões alterando uma variável.

### Por que usar escalas?

Um pequeno conjunto de dimensões ordenado torna uma interface mais fácil de ler. As escalas fornecem:

- **Rythm.** O espaçamento, as alturas e os tamanhos das fontes seguem a mesma grade.
- **Alterações centralizadas.** Alterar uma variável onde muitas declarações CSS dependem da mesma dimensão.
- **Comportamento responsivo.** Um papel muda o valor entre modos móvel e desktop sem exigir uma consulta de mídia em cada componente. Veja [Dimensionamento responsivo](/pt-br/guide/size-and-type/adaptive-sizing/).

### Três níveis de valores

| Nível | Significado | Exemplos | Quando usar |
|:---|:---|:---|:---|
| Primitivos | Passos fixos na escala de base em `rem`, mais valores especiais | `--sf-b6`, `--sf-c2`, `--sf-px` | Uma dimensão exata do sistema ou uma base para um token de projeto |
| Escalas responsivas | Passos nomeados com valores de móvel e desktop | `--sf-space-1`, `--sf-text--size-3`, `--sf-radius-2` | Interface e espaçamento de texto e dimensionamento |
| Papéis | Valores nomeados para o seu propósito | `--sf-content--space-block`, `--sf-heading-2--size`, `--sf-radius--surface`, `--sf-ui-1--control-height`, `--sf-focus--width` | A maioria dos CSS do aplicativo |

Um papel refere- se a um passo de escala, o que refere- se a um primitivo. Mudar a escala também muda os papéis que dependem dela.

### Ordem de preferência

Ao escolher um valor no projeto CSS, use esta ordem:

1. Um token de utilidade ou papel que já serve o propósito.
2. Um passo de escala sensível.
3. Um primitivo do `--sf-a0` até o `--sf-i9` para um tamanho exato.
4. Um token de projeto que refere um token de framework.

Regras:

- Evitar dimensões numericas arbitrárias no aplicativo CSS.
- Os equivalentes do pixel nas tabelas de referência ajudam você a ler a escala. Use os símbolos nos seus estilos.
- Mantenha as medições do navegador em pixels. As coordenadas popup, as posições de arrasto e as larguras das barras de pergaminho medidas descrevem a geometria real.

### Tipos de valor

Cada valor tem um tipo. Veja o [Valores](/pt-br/guide/utilities/values/) para saber como escrever valores em classes de utilidade.

| Tipo | Exemplos | Fonte |
|:---|:---|:---|
| Dimensões | `0`, `px`, `a4`, `c2` | [Escala primitiva](#unidade-básica-e-escala-primitiva) |
| Níveis proporcionais | `1/4`, `1/3`, `1/2`, `1` através de `12` | [Escalas responsivas](#níveis-proporcionais) |
| Percentagens e frações | `25`, `50`, `full` | Proporções de largura ou altura |
| Cores | `primary`, `surface-container` | [Papéis de cor](/pt-br/guide/colour/colour-roles/) |
| Direção e alinhamento | `inline-start`, `start`, `center` | [Lados lógicos](/pt-br/guide/size-and-type/directions/) |

### Veja também

- [Unidade básica e escala primitiva](#unidade-básica-e-escala-primitiva) — passos primitivos.
- [Dimensionamento responsivo](/pt-br/guide/size-and-type/adaptive-sizing/) — tamanhos de móvel e desktop.
- [Valores](/pt-br/guide/utilities/values/) — escrita de valores nas classes.

## Unidade básica e escala primitiva

A escala primitiva é uma sequência fixa de valores no `rem` subjacente às outras escalas. Use-a para selecionar dimensões precisas do sistema ou converter uma medida de projeto para o passo correspondente.

### Por que usar rem?

Os tamanhos do framework usam `rem`, unidade relativa ao tamanho da fonte raiz do navegador. O framework preserva esse tamanho em dispositivos móveis e computadores. Quando o usuário aumenta a fonte do navegador, texto, botões, espaçamentos e cantos crescem juntos.

As tabelas nesta seção assumem o `1rem = 16px`. Com um tamanho de fonte diferente, os equivalentes de pixels mudam, mas a escala permanece a mesma.

Defina o tamanho da fonte corporal da página no `body` ou no contêiner externo do aplicativo. Deixe o `html` no tamanho da fonte raiz do navegador.

### Letras e números

O nome de uma primitiva combina uma letra e um dígito, como `a4`, `b6` ou `d2`. A letra seleciona um grupo com valor inicial e incremento próprios. O dígito seleciona o nível dentro do grupo. Há nove grupos com dez níveis cada.

| Grupo | Início | Incremento | Último passo |
|:---|---:|---:|---:|
| A | 0 px | 1 px | a9 = 9 px |
| B | 10 px | 1 px | b9 = 19 px |
| C | 20 px | 2 px | c9 = 38 px |
| D | 40 px | 4 px | d9 = 76 px |
| E | 80 px | 8 px | e9 = 152 px |
| F | 160 px | 16 px | f9 = 304 px |
| G | 320 px | 32 px | g9 = 608 px |
| H | 640 px | 64 px | h9 = 1216 px |
| I | 1280 px | 128 px | i9 = 2432 px |

A partir de B, cada grupo sucessivo duplica tanto o valor inicial como o incremento. O grupo A cobre 0 a 9 pixels em passos de um só pixel.

Isto mantém a precisão relativa da escala consistente. Os tamanhos pequenos precisam de incrementos de um único pixel, enquanto os tamanhos maiores podem ser dezenas de pixels separados. Uma diferença de um ou dois pixels de um tamanho grande não justifica um passo separado.

Todos os 90 primitivos estão listados abaixo. Os equivalentes de pixel assumem `1rem = 16px`.

| Toque | rem | px | Toque | rem | px | Toque | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-a0` | 0 | 0 | `--sf-b0` | 0.625 | 10 | `--sf-c0` | 1.25 | 20 |
| `--sf-a1` | 0.0625 | 1 | `--sf-b1` | 0.6875 | 11 | `--sf-c1` | 1.375 | 22 |
| `--sf-a2` | 0.125 | 2 | `--sf-b2` | 0.75 | 12 | `--sf-c2` | 1.5 | 24 |
| `--sf-a3` | 0.1875 | 3 | `--sf-b3` | 0.8125 | 13 | `--sf-c3` | 1.625 | 26 |
| `--sf-a4` | 0.25 | 4 | `--sf-b4` | 0.875 | 14 | `--sf-c4` | 1.75 | 28 |
| `--sf-a5` | 0.3125 | 5 | `--sf-b5` | 0.9375 | 15 | `--sf-c5` | 1.875 | 30 |
| `--sf-a6` | 0.375 | 6 | `--sf-b6` | 1 | 16 | `--sf-c6` | 2 | 32 |
| `--sf-a7` | 0.4375 | 7 | `--sf-b7` | 1.0625 | 17 | `--sf-c7` | 2.125 | 34 |
| `--sf-a8` | 0.5 | 8 | `--sf-b8` | 1.125 | 18 | `--sf-c8` | 2.25 | 36 |
| `--sf-a9` | 0.5625 | 9 | `--sf-b9` | 1.1875 | 19 | `--sf-c9` | 2.375 | 38 |

| Toque | rem | px | Toque | rem | px | Toque | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-d0` | 2.5 | 40 | `--sf-e0` | 5 | 80 | `--sf-f0` | 10 | 160 |
| `--sf-d1` | 2.75 | 44 | `--sf-e1` | 5.5 | 88 | `--sf-f1` | 11 | 176 |
| `--sf-d2` | 3 | 48 | `--sf-e2` | 6 | 96 | `--sf-f2` | 12 | 192 |
| `--sf-d3` | 3.25 | 52 | `--sf-e3` | 6.5 | 104 | `--sf-f3` | 13 | 208 |
| `--sf-d4` | 3.5 | 56 | `--sf-e4` | 7 | 112 | `--sf-f4` | 14 | 224 |
| `--sf-d5` | 3.75 | 60 | `--sf-e5` | 7.5 | 120 | `--sf-f5` | 15 | 240 |
| `--sf-d6` | 4 | 64 | `--sf-e6` | 8 | 128 | `--sf-f6` | 16 | 256 |
| `--sf-d7` | 4.25 | 68 | `--sf-e7` | 8.5 | 136 | `--sf-f7` | 17 | 272 |
| `--sf-d8` | 4.5 | 72 | `--sf-e8` | 9 | 144 | `--sf-f8` | 18 | 288 |
| `--sf-d9` | 4.75 | 76 | `--sf-e9` | 9.5 | 152 | `--sf-f9` | 19 | 304 |

| Toque | rem | px | Toque | rem | px | Toque | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-g0` | 20 | 320 | `--sf-h0` | 40 | 640 | `--sf-i0` | 80 | 1280 |
| `--sf-g1` | 22 | 352 | `--sf-h1` | 44 | 704 | `--sf-i1` | 88 | 1408 |
| `--sf-g2` | 24 | 384 | `--sf-h2` | 48 | 768 | `--sf-i2` | 96 | 1536 |
| `--sf-g3` | 26 | 416 | `--sf-h3` | 52 | 832 | `--sf-i3` | 104 | 1664 |
| `--sf-g4` | 28 | 448 | `--sf-h4` | 56 | 896 | `--sf-i4` | 112 | 1792 |
| `--sf-g5` | 30 | 480 | `--sf-h5` | 60 | 960 | `--sf-i5` | 120 | 1920 |
| `--sf-g6` | 32 | 512 | `--sf-h6` | 64 | 1024 | `--sf-i6` | 128 | 2048 |
| `--sf-g7` | 34 | 544 | `--sf-h7` | 68 | 1088 | `--sf-i7` | 136 | 2176 |
| `--sf-g8` | 36 | 576 | `--sf-h8` | 72 | 1152 | `--sf-i8` | 144 | 2304 |
| `--sf-g9` | 38 | 608 | `--sf-h9` | 76 | 1216 | `--sf-i9` | 152 | 2432 |

Use primitivos no CSS do seu projeto como segue:

```css
.project-card {
    inline-size: var(--sf-f0); /* 160 px */
    padding: var(--sf-c2);     /* 24 px */
    gap: var(--sf-b2);         /* 12 px */
}
```

Quando um valor tem um propósito recorrente na interface, dê- lhe um papel descritivo do projeto e refira o primitivo a partir dessa variável.

### Conversão entre níveis e pixels

Para converter um passo para pixels, adicione o valor inicial do grupo ao seu incremento multiplicado pelo dígito:

```text
pixels = group start + step × digit

c8 = 20 + 2 × 8 = 36 px
d6 = 40 + 4 × 6 = 64 px
f2 = 160 + 16 × 2 = 192 px
```

Para converter pixels para um passo:

1. Encontre o grupo com o maior valor inicial que não excede a sua medida.
2. Subtrair o valor inicial.
3. Divida o restante pelo incremento do grupo para obter o dígito.

```text
48 px → group D (40): 48 − 40 = 8, 8 ÷ 4 = 2 → d2
16 px → group B (10): 16 − 10 = 6, 6 ÷ 1 = 6 → b6
```

Se o resultado não for um inteiro, use o passo mais próximo. Introduzir uma nova exceção geralmente custa mais do que uma diferença de dois pixels.

**Cálculo mental.** Começando com B, os valores de início do grupo são 10, 20, 40, 80, 160, 320, 640 e 1280. Os incrementos correspondentes são 1, 2, 4, 8, 16, 32, 64 e 128. A letra seleciona ambos os números.

### Valores especiais

- `--sf-0` é zero.
- O `--sf-auto` é o `auto`.
- O `--sf-px` é exatamente um pixel CSS. Use-o para bordas de linha de cabelo, divisores, contornos e anéis de foco. O `--sf-a1` primitivo está em `rem` e cresce com o tamanho da fonte. Um linha de cabelo deve permanecer fino.

### Dimensões do layout

Estas três regiões de tamanho de valores numa página com painéis. A página limita as dimensões resultantes ao espaço disponível.

| Variável | Valor | Propósito |
|:---|:---|:---|
| `--sf-layout-reading-width` | `var(--sf-h2)`, 48 rem | Coluna de leitura para uma conversa ou artigo entre painéis |
| `--sf-layout-floating-panel-width` | `g2 + b6`, 25 rem | Largura de um painel flutuando sobre um canto de página, como uma janela de chat ou painel de ajuda |
| `--sf-layout-floating-panel-height` | `h0 + d0`, 42,5 rem | Altura do painel flutuante |

A largura da leitura é um único passo em escala. As dimensões do painel flutuante cada um adicionam dois passos. Quando um conjunto de componentes necessita de um painel flutuante, use essas dimensões em vez de arredondar para o passo mais próximo.

```css
.conversation {
  inline-size: 100%;
  max-inline-size: var(--sf-layout-reading-width);
  margin-inline: auto;
}

.chat-window {
  position: fixed;
  inset-block-end: var(--sf-space-2);
  inset-inline-end: var(--sf-space-2);
  inline-size: min(var(--sf-layout-floating-panel-width), 100vi - 2 * var(--sf-space-2));
  block-size: min(var(--sf-layout-floating-panel-height), 100vb - 2 * var(--sf-space-2));
}
```

Um painel ao lado de uma coluna de leitura costuma precisar de um ponto de interrupção próprio para permanecer fixo. Veja [Painel fixo](/pt-br/smart/overlays/drawer/#painel-fixo).

### Múltiplos de quatro

A altura final de botões, campos, linhas de lista e linhas de texto visíveis é múltipla de `0.25rem`, o equivalente a 4 px quando `1rem = 16px`. As partes individuais podem ter valores intermediários. A regra vale para todas as alturas de controles e de linha do corpo do texto. Nos títulos, as alturas de 18 e 26 px são exceções. Veja [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) e [Tipografia](/pt-br/guide/size-and-type/typography/).

### Veja também

- [Níveis proporcionais](#níveis-proporcionais) — nomes de passo em escalas responsivas.
- [Espessura](/pt-br/guide/size-and-type/borders-and-radii/#espessura) — bordas da linha de cabelo usando o `--sf-px`.
- [Todas as variáveis](/pt-br/guide/colour/all-tokens/) — papéis e passos responsivos construídos em primitivos.

## Níveis proporcionais

Escalas responsivas compartilham um esquema de nomeação, por isso o nome indica o tamanho relativo de um passo sem uma tabela de busca.

Na maioria das escalas de framework responsive, o `1` é o passo normal, as frações são menores, e números inteiros maiores são maiores.

```text
… 1/4  1/3  1/2  [1]  2  3  4 …
          smaller    default    larger
```

Leia o `1/2` como.Melhor do que o normal. e o `3` como.Notificavelmente maior.. Os tamanhos dos componentes usam estes passos para distingui- los do [prefixos do ponto de interrupção da vista](/pt-br/guide/utilities/conditions/#pontos-de-interrupção-da-área-de-visualização), como o `sm` e o `lg`.

Um nível tem a **mesma finalidade relativa** nas diferentes famílias, mas seu valor em pixels depende de cada uma. Por exemplo, `--sf-space-1` (12/16 px), `--sf-text--size-1` (14/16 px) e `--sf-radius-1` (8 px) são os níveis normais de suas famílias. As escalas relacionadas têm ligações explícitas: a altura de um controle `1` vem da altura de linha do texto `1` ([Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/)), e um bloco no nível `3` combina o raio dos cantos com o espaçamento interno `3` ([Raios dos cantos](/pt-br/guide/size-and-type/borders-and-radii/#raios-dos-cantos)).

### Veja também

- [Dimensionamento responsivo](/pt-br/guide/size-and-type/adaptive-sizing/) — valores móveis e desktop para cada passo.
- [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) — tamanhos compartilhados entre os componentes.
- [Pontos de interrupção da área de visualização](/pt-br/guide/utilities/conditions/#pontos-de-interrupção-da-área-de-visualização) — prefixos de largura da área de visualização.
