---
title: "Bordas, raios dos cantos e elevação"
description: "Escolha os papéis das bordas, combine o raio dos cantos com o espaçamento interno e associe cada superfície à sombra do seu nível de elevação."
---

# Bordas, raios dos cantos e elevação

As bordas e os raios dos cantos definem a forma de um elemento. A elevação indica sua posição em relação à página. Veja quais escalas e papéis usar em cada caso.

## Bordas

Uma borda pode identificar um controle ou delimitar uma região. Seu papel determina a cor. A espessura também afeta o espaço disponível dentro do controle.

### Duas finalidades da borda

Algumas linhas ajudam a **localizar um controle**. Outras **delimitam uma região** ou separam seu conteúdo. Escolha o papel conforme a finalidade:

| O que você está desenhando | Papel |
|:---|:---|
| Limitação de um campo, botão delineado, caixa de seleção, botão de rádio ou interruptor | `--sf-outline` |
| Linha sólida que ajuda a localizar um elemento, como a alça de uma barra de rolagem ou o contorno de uma tag, de um emblema ou de um alerta | `--sf-outline` |
| Margem de um painel, carta ou tabela | `--sf-outline-variant` |
| Divididor entre linhas de tabela ou itens da lista | `--sf-outline-variant` |
| Fronteira de um controle desabilitado | `--sf-outline-disabled` |
| Erro, sucesso ou estado de aviso | `--sf-error-outline` ou o papel de status correspondente |

A borda do controle mantém um contraste de 3:1 com a superfície (WCAG 1.4.11). A borda de uma região é mais discreta, e a de um controle desabilitado recebe menos destaque de propósito. A cor muda quando o ponteiro está sobre o controle, durante o pressionamento e no foco. Veja valores, contraste e comportamento nos temas em [Bordas](/pt-br/guide/colour/colour-roles/#bordas) e [Contraste](/pt-br/guide/colour/contrast/).

Os utilitários usam os mesmos papéis de cor:

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

Por padrão, a classe `border` de Core desenha uma borda de região de um pixel com `--sf-outline-variant`. As bordas de regiões são mais comuns que os controles com contorno próprio. Para usar uma cor de status, aplique `border-error` ou outra classe de status. Defina a espessura das divisórias horizontais com `divide-y-1` e das verticais com `divide-x-1`. A cor é definida separadamente. Veja [Largura da borda](/pt-br/utilities/border/border-width/), [Cor da borda](/pt-br/utilities/border/border-color/) e [Divisores](/pt-br/utilities/divider/).

### Espessura

Para uma linha de cabelo, use `--sf-px`, exatamente um pixel. Veja [Valores especiais](/pt-br/guide/size-and-type/scales/#valores-especiais).

- Defina a espessura das bordas em pixels. Quando o tamanho da fonte raiz aumenta, uma borda definida em `rem` engrossa, enquanto uma borda adjacente definida em pixels conserva a espessura.

Use `border-0`, `border-1`, e os outros utilitários de largura para definir uma espessura explícita.

A borda de um controle encaixa dentro do seu [altura total](/pt-br/guide/size-and-type/size-ladder/#como-calcular-a-altura-dos-controles). Permita-o no [espaçamento interno vertical](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados).

### Veja também

- [Bordas](/pt-br/guide/colour/colour-roles/#bordas) e [Contraste](/pt-br/guide/colour/contrast/) — cor de borda e contraste entre temas.
- [Valores especiais](/pt-br/guide/size-and-type/scales/#valores-especiais) — o valor `--sf-px`.
- [Espaçamento interno dos controles e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados) — espaçamento interno vertical e bordas.

## Raios dos cantos

Os cantos usam uma escala responsiva de raios e dois papéis, um para controles e outro para superfícies. Combinar o raio com o espaçamento interno de um bloco ajuda a distinguir os blocos aninhados.

### Escala de raios

A escala `--sf-radius-*` tem estes valores de móvel e desktop:

| Nível | Móvel | Desktop |
|:---|---:|---:|
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

Círculos e pílulas usam duas tokens com o mesmo valor, 1000 px:

- `--sf-radius-circle` é o valor de escala usado pela maioria dos componentes.
- `--sf-radius-rounded` fornece o valor para o utilitário `radius-rounded`.

Supere ambos ao alterar a forma da pílula ao longo de uma interface.

### Dois papéis

Escolha um papel no código do aplicativo:

- O `--sf-radius--ui` aplica- se a pequenos controles, como campos, botões, caixas de seleção e dicas de ferramentas. O seu padrão é o passo `1/2`, ou 4 px.
- O `--sf-radius--surface` aplica- se a blocos maiores, como cartões, painéis, janelas, menus, menus suspensos, calendários e alertas. O seu padrão é o passo `1`, ou 8 px.

Escape da barra em um nome fracional de variável CSS: `var(--sf-radius-1\/2)`. Omitir o backslash invalida a declaração.

Por padrão, uma superfície tem o dobro do raio de um controle. O raio menor na parte interna evidencia o aninhamento. Menus e listas suspensas contam como superfícies mesmo quando flutuam. Uma dica é tratada como rótulo.

Use o `radius-ui` ou o `radius-surface` para aplicar um papel e o `radius-N` para um passo particular. Veja o [Nomes de utilidade](/pt-br/guide/utilities/naming/).

**Um papel que referencia um nível da escala continua responsivo.** A consulta de mídia do desktop atualiza os níveis em `:root`, onde o papel recebe o valor atual. Por exemplo, definir `--sf-radius--surface: var(--sf-radius-2)` produz um raio de 12 px nas telas estreitas e 16 px nas largas. Um valor literal como `8px` permanece fixo.

**As partes redondas mantêm a forma.** Emblemas, botões flutuantes, trilhas e botões de interruptores e círculos de botões de opção usam `--sf-radius-circle`. Alterar `--sf-radius--ui` mantém essas partes redondas.

**Algumas partes referenciam diretamente um nível da escala.** Alterar o papel não afeta estas partes:

- A aparência quadrada do `sf-featured-icon` usa o passo `1/2`, `1`, ou `2` de acordo com o tamanho do ícone.
- Os botões `sf-quantity` usam o passo `1/2`.
- O quadro indicador de deslizamento `sf-slider-dots--framed` usa o passo `3`.
- Os relógios `sf-input-color` (`sf-color-chip` e `sf-color-preset`) usam o passo `1`.
- O rótulo, o painel e os botões de ação de texto de `sf-editor-overlay`, assim como o painel de `sf-editor-inline`, usam o nível `1`. Os contornos da sobreposição que indicam seleção ou a posição do ponteiro têm cantos retos.

Substituir um nível da escala em `:root` afeta todos os componentes que consultam esse nível, inclusive os utilitários `radius-N`.

### Elementos aninhados: combine o espaçamento interno e o raio dos cantos

Escolha o espaçamento interno e o raio de um bloco **no mesmo nível**: combine `p-3` com `radius-3`. Desça um nível a cada bloco aninhado.

| Nível | Classes | Padding (móvel / desktop) | Radius (móvel / desktop) |
|:---|:---|---:|---:|
| Exterior | `p-4 radius-4` | 24 / 32 | 24 / 32 |
| | `p-3 radius-3` | 16 / 24 | 16 / 24 |
| | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| Innermost | `p-1 radius-1` | 12 / 16 | 8 / 8 |

Em cada nível, o raio é menor ou igual ao espaçamento interno. Assim, o conteúdo cabe dentro do canto sem deixar lacunas. Ao escolher `p-N radius-N`, você define os dois valores em conjunto.

Parar no `radius-1`, o raio de superfície padrão. Os raios menores pertencem aos controles.

Este exemplo contém quatro níveis aninhados e um botão dentro do bloco mais interno:

:::example {id="guide/fundamentals/nesting" label="Blocos aninhados"}
:::

Escolha o nível inicial de acordo com a profundidade do layout. Um cartão isolado pode usar `p-2 radius-2`. Se ele contiver outro cartão, comece em um nível superior para que o cartão interno possa usar um nível menor.

- **Os controles mantêm seu próprio raio em qualquer profundidade.** Campos, botões e caixas de seleção usam `--sf-radius--ui`. Suas dimensões vêm da [controle escala de tamanho](/pt-br/guide/size-and-type/size-ladder/). No exemplo, o botão conserva seu raio habitual até no bloco mais interno.

### Veja também

- [Espaçamento interno do bloco](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-do-bloco) — espaçamento dentro de um bloco.
- [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) — dimensões para controles.
- [Nomes de utilidade](/pt-br/guide/utilities/naming/) — sintaxe para utilitários `radius-*`.

## Elevação

A elevação mostra que um elemento, como um menu, uma caixa de diálogo ou uma gaveta, flutua sobre a página. Escolha o nível conforme o local em que o elemento aparece.

Use em conjunto a superfície e a sombra do mesmo nível. Veja como combiná-las, como funcionam no tema escuro e qual usar em cada componente em [Superfície e sombras](/pt-br/guide/colour/elevation/).

| Nível | Sombra | Onde usar |
|:---|:---|:---|
| Na página | `--sf-shadow-flat` | Um cartão de entrada ou região com uma borda e sem sombra |
| Criado | `--sf-shadow-raised` | Um link de carta pendurada, um cabeçalho enquanto rola, um cabo ou um chip |
| Superposição | `--sf-shadow-overlay` | Menu, menu contextual, suspensão, calendário, dica de ferramentas ou notificação |
| Modal | `--sf-shadow-modal` | Diálogo ou gaveta acima de um fundo |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">Menu de contexto</div>
```

Uma carta delimitada na página precisa apenas da superfície e da borda da região.

### Erros comuns

- Usando o papel de borda da região para um limite de controle. Ele cai abaixo do limiar de contraste 3:1.
- Aplicar o papel de borda dos controles às divisórias internas de uma tabela. Uma grade em que todas as células têm a mesma ênfase compromete a hierarquia visual.
- Usando um valor de paleta bruto para a borda. O papel se adapta a ambos os temas.
- Aplicar elevação apenas com uma sombra ou com uma sombra escrita à mão. O efeito pode desaparecer no tema escuro. Combine uma das quatro sombras de elevação com a superfície correspondente.
- Configurando manualmente a cor de texto mudo em um painel elevado. Sua classe de fundo de superfície já fornece o valor apropriado.

### Veja também

- [Superfície e sombras](/pt-br/guide/colour/elevation/) — os quatro níveis, suas superfícies e sombras, e os utilitários `shadow-*` e `bg-surface-*`.
- [Duas finalidades da borda](#duas-finalidades-da-borda) — bordas da região.
