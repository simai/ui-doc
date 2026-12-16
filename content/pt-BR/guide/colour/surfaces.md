---
title: "Superfícies"
description: "Escolha os fundos de páginas, regiões, cartões, painéis flutuantes e dicas. Use camadas translúcidas para controles, interações, seleção e estados."
---

# Superfícies

Escolha o fundo conforme a posição do elemento: na página, ao lado do conteúdo principal, em um cartão ou em um painel flutuante. Cada papel de superfície se adapta aos temas claro e escuro e à cor do tema. Os fundos dos controles, os realces sob o ponteiro, os estados desabilitados e os fundos de janelas modais são translúcidos para funcionar sobre diferentes superfícies.

Use duas regras:

- **Dê à superfície um fundo opaco** usando um dos cinco papéis de colocação.
- **Use uma camada translúcida sobre a superfície**, com um passo do [Escala de opacidade](/pt-br/guide/colour/transparency/).

Os componentes do framework usam esses papéis de fundo. Aplique a mesma regra aos componentes do projeto: a posição determina o fundo, a cor do texto e a sombra.

## Cinco posições de superfície

| Posição | Papel | Utilitário | Exemplos | Sombra |
|:---|:---|:---|:---|:---|
| Página | `--sf-surface-page` | `bg-surface-page` | Conteúdo principal, espaço de trabalho, coluna de conteúdo da gaveta | Nenhuma |
| Região | `--sf-surface-area` | `bg-surface-area` | Barra lateral, lista ao lado de um espaço de trabalho, trilho de navegação, rodapé | Nenhuma. Use uma linha na borda. |
| Cartão | `--sf-surface-card` | `bg-surface-card` | Cartão, bloco ou painel no fluxo da página | Uma borda em repouso. Use o `--sf-shadow-raised` no paira para um cartão interativo. |
| Popup | `--sf-surface-popup` | `bg-surface-popup` | Menu, menu suspenso, popover, calendário, notificação, diálogo ou gaveta superposta | `--sf-shadow-overlay`, ou `--sf-shadow-modal` para um modal |
| Inversa | `--sf-surface-inverse` | `bg-surface-inverse` | Dica curta ou chip escuro em uma página de luz | Nenhuma |

Use `--sf-on-surface` para o texto primário e `--sf-on-surface-variant` para o texto secundário. Use `--sf-on-surface-inverse` em uma superfície inversa.

Duas variantes refinam essas posições. **Elevada** (`--sf-surface-raised`) serve para um cartão sob o ponteiro, um segmento selecionado ou a alça de um controle deslizante. **Popup aninhado** (`--sf-surface-popup-nested`) serve para um submenu aberto a partir de outro menu. No tema escuro, cada nível acima da página é mais claro que o anterior. No tema claro, as superfícies têm a mesma cor da página, e as sombras e bordas distinguem os níveis.

Compare as cinco posições nos dois temas: uma região com uma lista de seções, uma página com um cartão, um menu e uma dica.

:::example {id="guide/colour/surfaces-places" label="Cinco posições de superfície"}
:::

No tema claro, página, cartão e popup são brancos. Bordas `--sf-outline-variant` e sombras os distinguem. No tema escuro, as sombras são menos visíveis, e o fundo mais claro indica um nível superior. Use **o fundo e a sombra correspondentes ao nível**. Veja [Superfícies e sombras](/pt-br/guide/colour/elevation/).

### Erros comuns

- Usar diretamente um nível da paleta, como `--sf-surface-2` a `--sf-surface-5` ou `--sf-neutral-95`. O nível não indica posição e pode produzir um resultado inadequado em outro tema.
- Aplicar outro preenchimento a um cartão dentro de um cartão. Use uma borda `--sf-outline-variant` e deixe o fundo do cartão externo aparecer.
- Usar uma superfície de popup para uma dica curta. Use uma superfície inversa. Se o conteúdo incluir botões ou links, use um popover.

## Camadas translúcidas sobre uma superfície

Uma camada translúcida deixa a cor de baixo aparecer. Assim, o mesmo papel funciona em uma página, um cartão ou um menu suspenso.

| Camada | Passos de opacidade | Papéis | Exemplos |
|:---|:---|:---|:---|
| Preenchimento do controle | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | Campo preenchido, botão tonal neutro, etiqueta |
| Camada de Estado | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | Hiver, seleção dentro de um conjunto, ou pressione em um item não preenchido, como um item de menu ou uma linha de tabela |
| Desabilitado | 12 para preencher, 80 / 48 para o texto | `--sf-surface-disabled`, `--sf-on-surface-disabled` | Fundo e texto de controles desabilitados |
| Fundo escurecido | 64 | `--sf-scrim-color` | Página atrás de um diálogo ou gaveta modal |
| Vidro sobre mídia | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active`. Classe: `sf-surface-media`. | Legendas e botões sobre imagens ou vídeo |

Uma camada de estado pode cobrir o preenchimento de um controle. Por exemplo, um item de menu preenchido ganha uma camada adicional quando o ponteiro passa sobre ele. Para texto secundário sobre um preenchimento ou sob uma camada de estado, use `--sf-on-surface-container-variant`. Em um cartão escuro com uma camada adicional, o contraste de `--sf-on-surface-variant` comum pode cair abaixo de 4,5:1. Veja [Contraste](/pt-br/guide/colour/contrast/).

:::example {id="guide/colour/surfaces-layers" label="Camadas de estado em três superfícies"}
:::

Os mesmos níveis se aplicam a todas as posições e aos dois temas. O tom neutro de base passa de cinza no tema claro para quase branco no escuro. Assim, as linhas permanecem igualmente discretas em páginas, cartões e menus.

### Fundos escurecidos e efeito de vidro

Uma caixa de diálogo modal ou gaveta impede a interação com a página ao fundo. Cubra a página com o **fundo de proteção**, `--sf-scrim-color`, preto a 64% de opacidade nos dois temas. O utilitário é `bg-scrim`. Coloque a caixa de diálogo acima do fundo, sobre uma superfície de popup com `--sf-shadow-modal`.

Para legendas e botões sobre fotografias, use o efeito de **vidro**. A classe `sf-surface-media` fornece fundo preto desfocado a 48% de opacidade, texto branco e camadas de estado próprias. Como a fotografia permanece igual nos dois temas, o efeito de vidro também permanece.

:::example {id="guide/colour/surfaces-scrim-glass" label="Fundos escurecidos e efeito de vidro"}
:::

Use o mesmo fundo de proteção em diálogos, gavetas, menu móvel do cabeçalho e caixas de busca. O véu discreto `--sf-surface-veil` (8%) serve para atenuar conteúdo e é inadequado como fundo de um modal.

## Itens selecionados e atuais

Use **`--sf-primary-container`** com texto `--sf-on-primary-container` para indicar a seção atual em uma lista, um item de menu selecionado, uma aba em cápsula, um chip selecionado ou o dia escolhido no calendário. O papel acompanha a cor do tema e permanece visível nas superfícies da página, região, cartão e popup. Compare com o primeiro exemplo acima.

O papel mais discreto `--sf-surface-state-select` (8%) marca elementos escolhidos em um conjunto, como uma linha marcada ou um item sendo arrastado. No tema escuro, o preenchimento selecionado se distingue menos do preenchimento sob o ponteiro. Acrescente um segundo indicador ao item de navegação atual, como texto em negrito, uma barra ou uma marca de seleção.

## Cores de estado e de destaque

Os sete papéis `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, e `error` compartilham o mesmo padrão:

| Intensidade | Fundo | Texto | Borda | Estados |
|:---|:---|:---|:---|:---|
| Sutil | `--sf-{role}-container` (mais `-hover`, `-active`) | `--sf-on-{role}-container` | `--sf-{role}-outline` | `--sf-{role}-state-hover`, `-select`, `-active` |
| Forte | `--sf-{role}` (mais `-hover`, `-active`) | `--sf-on-{role}` | — | — |

Um fundo de cor suave também é uma superfície. Os controles sobre ele usam a mesma família de cor: `--sf-{role}-outline` para a borda, `--sf-on-{role}-container` para o texto e `--sf-{role}-state-hover` sob o ponteiro. Uma borda cinza neutra pode perder contraste em um contêiner colorido. A borda específica do papel mantém o contraste.

:::example {id="guide/colour/surfaces-colour" label="Cores de estado e de destaque"}
:::

## Como combinar a cor do recorte com a superfície

Alguns detalhes parecem recortes por usarem a cor da superfície abaixo deles. É o caso do anel em torno de um emblema ou indicador de presença, do espaço entre avatares sobrepostos, da folga junto ao botão de um interruptor e do fundo da moldura de uma tabela. Essas partes leem **`--sf-surface-place`**, cujo padrão é a página. Os utilitários `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup` e `bg-surface-popup-nested` definem essa variável, assim como `bg-{role}`, `bg-{role}-container` e os componentes de popup do framework.

O exemplo desenha três círculos sobrepostos com uma borda `3px solid var(--sf-surface-place)`. Em cada superfície, a borda acompanha o fundo e cria um espaço visual entre os círculos.

:::example {id="guide/colour/surfaces-place-cutout" label="Os recortes correspondem à superfície circundante"}
:::

Um componente do projeto que estabelece o seu próprio fundo também declara a sua cor da superfície:

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## Fundos dos componentes

Os componentes seguem a mesma regra das páginas: escolha uma superfície opaca de acordo com a posição e aplique camadas translúcidas sobre ela. Assim, o mesmo campo, tag ou botão funciona em uma barra lateral, página, cartão ou popup sem configuração adicional.

| Componente ou estado | Fundo | Detalhes |
|:---|:---|:---|
| Campo delineado, gatilho suspenso, área de texto | Transparente | O contorno define a forma, e a colocação fornece o fundo. |
| Campo preenchido | `--sf-surface-container`, ou `--sf-surface-container-hover` no pairamento | O preenchimento translúcido adapta- se à superfície. |
| Trilha do controle segmentado, trilha de progresso e esqueleto de carregamento | Fundo do contêiner | Adapta-se à superfície. |
| Indicador de segmento selecionado | Superfície elevada com sombra no tema claro, `--sf-surface-container-active` sobre a trilha no tema escuro | O indicador permanece mais claro que a trilha. |
| Tag, botão tonal e selo | Preenchimento do contentor, ou um preenchimento de estado sutil para uma variante de estado | — |
| Aba da pílula selecionada, botão pressionado, item da lista selecionada | `--sf-primary-container` | Papel de seleção compartilhado. |
| Item do menu de navegação atual | Mais forte `--sf-primary-container-active` e um rótulo semi-abreviado | Distingue-se tanto do painel quanto do estado sob o ponteiro. |
| Linha de menu ou lista sob o ponteiro | `--sf-surface-state-select` | Visível em cada superfície e mais silencioso do que a seleção. |
| Linha de tabela alternada ou sob o ponteiro | `--sf-surface-state-hover`. Uma linha verificada usa o `--sf-surface-state-select`. | — |
| Caixa de seleção, interruptor ou botão de opção | `--sf-surface-place` | O recorte corresponde ao seu fundo. |
| Código, acordeão, mensagem neutra ou área interna de um cartão | Fundo do contêiner | Um único papel para o conteúdo rebaixado. |
| Cartão | Superfície do cartão. Dentro de um cartão ou diálogo, use apenas uma borda `--sf-outline-variant`. | O cartão aninhado dispensa fundo adicional. |
| Abrir lista, menu, popover, notificação, diálogo | `--sf-surface-popup` | — |
| Lista ou menu aberto a partir de um diálogo ou menu | `--sf-surface-popup-nested` | Mais clara que a superfície que a contém no tema escuro. |
| Dica curta | `--sf-surface-inverse` | — |
| Elemento desabilitado | `--sf-surface-disabled` | — |

### Áreas rebaixadas nos cartões

Um total, um grupo de campos relacionados ou um conjunto de condições pode ocupar uma área interna do cartão. Use `--sf-surface-container` com `--sf-radius--ui`. O tom neutro discreto distingue essa área do cartão nos dois temas. Use campos com contorno para que seus limites permaneçam visíveis. Um preenchimento sólido de região pode desaparecer em uma barra lateral ou parecer uma cavidade profunda em um cartão escuro.

### Sobre superfícies coloridas

Um fundo de cor suave como `bg-primary-container` adapta os preenchimentos e as camadas de estado à própria matiz. Campos preenchidos, tags ou trilhas segmentadas aparecem nessa cor com maior opacidade. Um fundo de cor intensa, como um cabeçalho `bg-primary`, também adapta os papéis neutros e de destaque. Botões preenchidos, caixas marcadas e interruptores ligados usam a cor de primeiro plano da superfície. Por exemplo, o botão pode ficar branco em um cabeçalho azul. Um cartão, menu ou notificação opacos dentro da área colorida restabelecem a cor de texto normal do tema.

### Densidade

A densidade compacta altera as dimensões. As cores de fundo dos componentes permanecem iguais na densidade normal e compacta.

## Como escolher um fundo

1. **Conteúdo principal:** use `--sf-surface-page`.
2. **Coluna ao lado do conteúdo**, como uma lista, área de navegação ou trilho: use o `--sf-surface-area` com um divisor `--sf-outline-variant`.
3. **Bloque independente no fluxo de página:** use o `--sf-surface-card` com uma borda `--sf-outline-variant`. Adicione uma sombra para um link de cartão pendurado.
4. **Popup temporário:** use `--sf-surface-popup` com `--sf-shadow-overlay`. Para uma caixa de diálogo modal ou gaveta, use `--sf-shadow-modal` e o fundo de proteção `--sf-scrim-color`.
5. **Dica curta:** use `--sf-surface-inverse`.
6. **Resposta de um controle ou ao ponteiro:** aplique sobre a superfície um preenchimento translúcido de controle, uma camada de estado ou um papel de estado desabilitado.
7. **Item selecionado ou atual:** use `--sf-primary-container`.
8. **Mensagem de status:** use um fundo sutil `--sf-{role}-container` com controles na família de cores do mesmo papel.

Se nenhuma dessas colocações se encaixar, solicite uma colocação da equipe de framework antes de introduzir uma nova sombra.

## Nomes

Os papéis de fundo seguem o padrão **papel, variante e estado**. Seus nomes descrevem a finalidade de cada um, independentemente da numeração da escala.

| Parte | Exemplos |
|:---|:---|
| Papel de posição da superfície | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| Variante | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| Estado | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| Borda no matiz do papel | `--sf-primary-outline`, `--sf-error-outline` |

Nomes antigos, incluindo níveis numerados como `surface-0`, classes de elevação, sufixos `-transparent-*`, `outline-{role}` e `disable`, continuam como aliases até 1º de janeiro de 2027. Substitua `elevation-N` por um par de classes de superfície e sombra. Veja [Novos nomes de sombra](/pt-br/guide/connection/updating/#novos-nomes-de-sombras) e [nomes antigos das variáveis](/pt-br/guide/connection/updating/#nomes-anteriores-de-variáveis), gerado a partir do histórico de alterações.

## Veja também

- [Superfícies e sombras](/pt-br/guide/colour/elevation/) — sombras por colocação e croquis modais.
- [Transparência](/pt-br/guide/colour/transparency/) — passos de opacidade e as três famílias.
- [Papéis de cor](/pt-br/guide/colour/colour-roles/) — funções disponíveis e seus propósitos.
- [Contraste](/pt-br/guide/colour/contrast/) — limiares e medições para o texto secundário.
- [Cor de fundo](/pt-br/utilities/background/background-color/) — a referência do utilitário `bg-*`.
