---
title: "Painel deslizante"
description: "Painéis que deslizam a partir das bordas da tela, com variantes modais, não modais, fixas e inferiores."
profile: reference
---

# Painel deslizante

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

Um painel desliza a partir de uma borda da tela. Use-o como um painel modal com fundo (padrão), um painel não modal (`modal="false"`), uma coluna de página anexada (`docked`), ou uma folha no fundo (`placement="bottom"`). Drawers funcionam bem para filtros, detalhes de registros, ajuda ao lado de um formulário, uma biblioteca de blocos ou propriedades de editor de página. A configuração `modal` pode ser combinada com as demais configurações.

`sf-modal` com `position="inline-start"`, `"inline-end"` ou `"bottom"` é a forma antiga de criar um painel ou bottom sheet. Funciona até 2027-01-01 e aparece em `SF.deprecations.list()`. Use `sf-drawer` para novos drawers.

## Exemplo

:::example {id="smart-components/drawer/overview" label="Painel não modal" preview=sandbox}
:::

## Marcação

Dê ao painel um `id`, um rótulo e um modo. Um botão pode abri-lo sem código personalizado.

```html
<button type="button" data-drawer="toggle" aria-controls="help">Dica</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="Dica">
  <p>O nome é exibido na aba do navegador.</p>
</sf-drawer>
```

No botão, defina `data-drawer="toggle"` (ou use `open` ou `close`), e defina `aria-controls` para o painel’s `id`. O atributo `open` no `<sf-drawer>` o mostra imediatamente. O painel fornece seu próprio botão de fechamento de cabeçalho. Defina `show-close="false"` para esconder, `close-placement="outside"` para posicioná-lo fora do limite, ou `close-label` para alterar seu nome. Use `close-on-esc` e `close-on-overlay` para controlar a remoção com cliques em `Escape` e no fundo.

Por padrão, o painel escurece a página, retém o foco, impede o rolagem e retorna o foco para o seu disparador ao fechar. Ao abrir, o foco vai para um elemento com `autofocus`, em seguida para o primeiro campo, se houver, caso contrário, para o próprio drawer, nomeado pelo seu rótulo. Detalhes de registro em modo de leitura, um valor com botão de cópia ou uma lista de links, por isso, não recebem automaticamente o foco no primeiro botão. Defina `modal="false"` para remover o fundo, o bloqueio de rolagem e o cative de foco. Em um painel modal, `overlay="false"` oculta apenas o fundo.

O controle próximo utiliza o [botão de fechar](/pt-br/smart/actions/close/), `sf-button-close`.

Use `heading` para um título visível ou `label` para um nome acessível sem título.

## Variantes

### Lado

Use `placement="inline-start"` ou `inline-end` para seguir a direção do texto. Os espelhos laterais em texto de direita para esquerda. Use `placement="bottom"` para um [sheet de baixo](#painel-inferior).

:::example {id="smart-components/drawer/placement" label="Borda de abertura do painel" preview=sandbox}
:::

### Tamanho

Escolha entre três larguras ou tela cheia. As configurações `size="1/2"`, `"1"` (padrão) e `"2"` correspondem a 44, 52 e 64 caracteres na escala de largura (`--sf-measure-44/52/64`), ou a 352, 416 e 512 px com 16 px de texto. As larguras se adaptam ao tamanho do texto. `full` preenche a largura com cantos quadrados. Cada tamanho descreve a largura do painel externo. Em desktop, o conteúdo possui 20 px de preenchimento em cada lado. Para uma largura personalizada, adicione um [resizer](/pt-br/smart/overlays/resizer/) com limites definidos por `1/2` a `2`. Um `width` fora da escala é suportado até 2027-01-01 e relatado uma vez no console e em `SF.deprecations.list()`.

Um painel com uma coluna lateral para seções de registros ou um sumário declara a largura adicional da coluna no `aside-width`. A coluna aumenta o tamanho do painel, para que os campos mantenham o passo completo. O tamanho `1` com `aside-width="240px"` dá 416 + 240 px. O painel permanece dentro da área visível. Nos celulares, a coluna não adiciona largura.

Abaixo de 44rem, qualquer drawer lateral preenche a tela sem bordas ou cantos arredondados. Deslize para a sua borda para fechá-lo. O painel acompanha o dedo e se fecha após um deslize de um quarto da largura ou um toque rápido. O gesto deixa campos, botões e conteúdo horizontal rolável independente inalterados.

O exemplo utiliza uma viewport de desktop com 1280 px e realiza uma rolagem horizontal em sua coluna. Em uma viewport com menos de 44rem, todos os quatro painéis preencheriam a tela.

:::example {id="smart-components/drawer/sizes" label="Tamanhos" preview=sandbox viewport=desktop}
:::

### Painel fixo

Use `docked` para tornar o painel uma coluna `role="region"` ao lado da página, sem fundo, travamento de rolagem ou armadilha de foco. Marque o contêiner da página com `data-sf-drawer-dock-host`. SIMAI Framework o acomoda pelos totais da largura dos dockers abertos em cada lado, suportando ambas as laterais ao mesmo tempo.

:::example {id="smart-components/drawer/docked" label="Painéis fixos" preview=sandbox}
:::

A largura do `data-sf-drawer-dock-host` determina se o compartimento reserva espaço. No ou acima do ponto de quebra, desloca a página. Abaixo do ponto de quebra, sobrepor a página. O componente monitora o elemento hospedeiro para mudanças de largura ou utiliza a largura da área visível, se não houver elemento hospedeiro. O exemplo de elemento hospedeiro é mais estreito que o ponto de quebra. Abra a prévia responsiva do exemplo na largura de Desktop para ver o rolagem da página.

### Painel inferior

Use `placement="bottom"` para o folheto inferior compartilhado. Ele desliza para cima ao longo da largura disponível com cantos arredondados no topo e uma alça de 24 × 4 em todos os tamanhos de tela. Ele é centralizado e tem no máximo 44rem de largura. Menus para celulares, configurações, formulários pop-up e diálogos utilizam a mesma aparência do folheto e o comportamento de deslize para baixo.

- Defina `snap="auto|half|full"` para escolher a altura de repouso. Utilize a altura do conteúdo até o espaço disponível abaixo do cabeçalho do aplicativo, metade desse espaço ou todo o espaço.
- O controle é um botão de tamanho 1/2. Clicar nele ou pressionar `Enter` alterna entre altura parcial e total. As teclas Cima e Baixo percorrem `auto`, `half` e `full`. Cada alteração emite `sf-drawer-snapped`. Use `setSnap()` para definir a altura a partir do código.
- Deslize para baixo no manipulador ou no cabeçalho para fechar o elemento, ou mova de `full` para `half`. Deslize para cima para altura total. O elemento acompanha o dedo.
- A modal sheet retém o foco e o restaura ao fechar. `Escape` fecha apenas a camada mais superior.
- O elemento hospedeiro respeita a área segura inferior. Com movimento reduzido, exibe-se sem animação.

A bottom sheet sempre sobrepuja a página. A configuração `docked` não tem efeito sobre ela.

:::example {id="smart-components/drawer/sheet" label="Painel inferior" preview=sandbox}
:::

## Comportamento

### Largura de tela para fixar o painel

O breakpoint padrão é 48rem. Sobrescreva para um painel individual com `dock-breakpoint`, ou defina `--sf-drawer-dock-breakpoint` no elemento hospedeiro, no elemento hospedeiro ou em um ancestral. O atributo tem prioridade. Especifique um comprimento com `rem`, `em` ou `px`. Cada drawer avalia seu próprio breakpoint. Uma página com uma coluna de leitura e painéis laterais pode precisar de um breakpoint mais amplo para que os painéis se sobrepõem ao texto antes de a coluna ficar demasiadamente estreita. Por exemplo, defina `--sf-drawer-dock-breakpoint: 64rem` no elemento hospedeiro da página e `dock-breakpoint="80rem"` em um painel.

Uma coluna anexada utiliza o fundo da página (`--sf-surface-page`), com uma borda que a separa da página e sem sombra. Quando o espaço se esgota, o painel se torna uma sobreposição elevada com sombra. O nó raiz relata a posição com `data-sf-drawer-column="true"` ou `"false"`. Sobrescreva o fundo em ambas as formas com `--sf-drawer-background`.

As larguras de abertura do painel são expostas como `--sf-drawer-dock-inline-start` e `--sf-drawer-dock-inline-end`. Use `--sf-drawer-dock-block-start` para a altura da barra acima dos drawers fixos.

### Painéis abaixo do cabeçalho do aplicativo

Por padrão, um painel deslizante começa na borda superior da viewport e cobre o cabeçalho do aplicativo, incluindo seu botão de volta, título e ações. Defina `--sf-drawer-block-start` para a altura do cabeçalho para que todos os painéis, incluindo os painéis modais, folhas do fundo e seus backdrops, iniciem abaixo dele. O cabeçalho permanece disponível. Use `block-start` para deslocar um painel. Para drawers ancorados, `--sf-drawer-dock-block-start` tem precedência e cai em `--sf-drawer-block-start`.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="Estrutura">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="Visualizar">…</sf-drawer>
```

### Painel com botão de alternância externo

Se um controle externo, como a navegação no fundo do telefone ou um botão no cabeçalho, abrir e fechar o painel, adicione `controlled`. O painel oculta seu próprio botão de fechamento, enquanto um controle visível externo identifica seu `id` em `aria-controls`. Se o botão de alternância desaparecer em outro layout, o botão de fechamento retorna. `Escape` continua fechando o painel. Para ocultar o botão de fechamento em todos os momentos, defina `show-close="false"`.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">Estrutura</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="Estrutura">…</sf-drawer>
```

O mesmo botão de alternância pode ocultar um painel anclado e devolver seu espaço à página. Seu `aria-expanded` é `true` quando o painel está visível e `false` quando oculto. Sem `controlled`, um painel anclado mantém seu próprio botão de fechar.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">Chats</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="Chats">…</sf-drawer>
```

### Rodapé

Coloque as ações do painel no `slot="footer"`. O rodapé permanece no final, enquanto o corpo scrolla. Assim como em outros diálogos e painéis, os botões começam no início da linha, primário primeiro, seguido por Cancelar, com espaçamento de 8 (4 em densidade compacta). Para filtros, use "Aplicar (N)" seguido por "Reset". A ação no nível de registro marcada `data-apart` está no extremo oposto. Nos dispositivos móveis, os botões dividem a linha igualmente. O divisor acima do rodapé aparece apenas quando o conteúdo se estende abaixo dele. O divisor abaixo do cabeçalho aparece apenas quando o conteúdo foi scrollado para baixo.

```html
<sf-drawer id="filters" heading="Filtros" size="1/2">
  …Campos…
  <div slot="footer">
    <sf-button text="Aplicar (3)"></sf-button>
    <sf-button text="Redefinir" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="Filtros com ações no rodapé" preview=sandbox}
:::

### Cabeçalho e títulos dentro do painel

O painel `heading` utiliza o tamanho do título do diálogo: 20 em desktop e 16 em phones, em negrito, independente da densidade.

Os títulos de conteúdo são uma unidade de tamanho menor do que o título do painel: 20 e 16, respectivamente, no desktop, 16 e 14 no tablet e no celular. Dentro do corpo e do rodapé, o `h1` é exibido no tamanho `h5` e os `h2`–`h4` no tamanho `h6`. Leitores de tela mantêm os níveis de cabeçalho especificados no markup. O espaçamento e a ordem diferenciam as seções dentro do painel. Os tamanhos explícitos definidos pela página são preservados.

Ao lado do título e do botão de fechar, o cabeçalho pode exibir uma ação em `slot="header-action"`, como Editar para um registro. Defina os botões de ação e `edge` com `size="1/3"` para corresponder ao botão de fechar. Um botão padrão seria mais alto. Coloque ações adicionais no rodapé. Em telas de toque, o botão de fechar, Back e a ação do cabeçalho têm alvos de 44 px.

### Botões nas bordas

Botões no slot `edge`, como “Abrir visual completo” e “Copiar link”, formam uma coluna fora do painel ao lado do botão de fechar (`close-placement="outside"`). Assim como controles sobre uma foto, possuem uma superfície circular escura e um ícone branco em ambas as temáticas. Permanecem fora apenas quando há espaço. Para um painel em tela cheia (em celulares ou com `size="full"`) ou quando a coluna não caber, transformam-se em botões de ícone normais na linha do cabeçalho, com o botão de fechar no final.

```html
<sf-drawer id="record" heading="Pedido 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="Editar"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="Abrir totalmente"></sf-button-icon>
  …
</sf-drawer>
```

### Abrir um painel a partir de outro

Abrir outro painel a partir do mesmo bordo substitui o conteúdo do painel atual no local e adiciona uma seta para trás no cabeçalho. Back e `Escape` restauram o conteúdo anterior. O botão de fechar, o fundo e o gesto de deslize encerram todo o painel. Ambas as visualizações compartilham um único fundo. Use a borda oposta ou um [dialogo modal](/pt-br/smart/overlays/modal/) para uma camada separada.

O exemplo mostra detalhes de pedido com uma ação no cabeçalho e botões no bordo. Selecionar o nome da empresa abre o registro do cliente no mesmo drawer.

:::example {id="smart-components/drawer/record" label="Registro com botões nas bordas e painel aninhado" preview=sandbox}
:::

### Alinhar o botão de fechar ao botão de abertura

O botão de fechamento alinha-se com o botão de abertura quando esse trigger identifica o painel (`aria-controls` ou `data-drawer`), está localizado no lado do painel na tela e é o botão mais externo da sua linha, como um botão de menu na borda de um cabeçalho. Para um painel de início inline, o botão de fechamento vem primeiro, seguido pelo título. Isso é refletido no RTL. Se o trigger estiver no outro lado ou se o painel abrir sem tal trigger (por exemplo, via `open()` ou a partir de uma linha de lista), o botão de fechamento permanece no final do cabeçalho. Folhas no fundo, drawers aninhados, colunas ancoradas e botões de fechamento externos mantêm suas posições atuais.

```html
<header><sf-button-icon icon="menu" aria-label="Seções" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="Seções">…</sf-drawer>
```

### Alinhamento do cabeçalho e espaçamento do conteúdo

O cabeçalho e o corpo compartilham o mesmo preenchimento inline, alinhando o título com o conteúdo. Aumente ambos com `gutter`, por exemplo `gutter="var(--sf-space-3)"`, ou defina `--sf-drawer-gutter` no tema. Um preenchimento adicional apenas dentro do corpo desalinharia o conteúdo. Defina as classes usando `overlay-class`, `panel-class`, `header-class`, `body-class` e `close-class`. Defina as variáveis do painel com `panel-style`.

### Painel dentro de um contêiner

Por padrão, o painel é exibido no final do `body` acima da página. Quando o `<sf-drawer>` está dentro de um elemento com `data-sf-overlay-container`, ele é exibido dentro dos limites desse elemento e coincide com sua altura. O contêiner recebe o `contain: layout`, e um painel modal dentro dele deixa o rolagem da página desbloqueado. Isso permite que regiões de edição e exemplos de documentação contenham seus próprios drawers. Ambos os exemplos nessa página utilizam esse padrão. O mesmo atributo contém um [dialogo modal](/pt-br/smart/overlays/modal/#diálogo-dentro-de-um-contêiner).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="Dica">…</sf-drawer>
</div>
```

A página define a altura do contêiner. O painel o preenche.

### Métodos e eventos

Use `open()`, `close()`, `toggle()`, `getState()` e `setState(state)` para controlar uma instância. Os eventos `sf-drawer-open` e `sf-drawer-close` são canceláveis. Os eventos `sf-drawer-opened` e `sf-drawer-closed` são disparados em uma transição concluída, e `drawer:ready` e `drawer:update` relatam o renderizado.

Os eventos propagam-se até o `document`, assim como outros eventos `sf-*`. Leia o `event.detail.drawerId` para identificar a origem. Utilize o `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()` e `onAfterClose()` para eventos provenientes de um único drawer. Um ouvinte comum em um painel externo também recebe eventos de um painel aninhado, portanto verifique o `event.detail.drawerId`.

No exemplo, `unsaved` marca alterações não confirmadas no painel. A alça `onBeforeClose()` impede que o botão de fechamento, a tecla Escape ou um clique na área de fundo fechem o elemento até que o usuário salve ou descarte as alterações. O log abaixo do exemplo mostra cada solicitação de fechamento e a sua razão.

:::example {id="smart-components/drawer/unsaved" label="Painel com alterações não salvas" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## Acessibilidade

- Dê um nome acessível ao painel. O `heading` fornece tanto um título visível quanto o nome. Use o `label` para dar um nome ao painel sem título visível.
- O painel modal retém o foco, bloqueia o rolagem da página e retorna o foco para seu disparador quando é fechado.
- Deslizantes modais e ancorados permitem interação com a página. `Tab` move-se livremente entre o deslizante e a página. O foco permanece no acionador quando o deslizante é aberto e retorna à sua localização anterior ao fechamento.
- `Escape` fecha o painel mais interno a menos que um editor ou interação de arrastar já o tenha tratado. Um `sf-popover` aberto dentro de um painel é fechado primeiro. Cada pressionamento fecha apenas a camada mais interna, como um calendário, lista ou tooltip. O painel permanece aberto e preserva o texto digitado em seus campos.
- O botão de fechar tem o nome acessível localizado “Fechar painel”.
- O posicionamento segue a direção de escrita. `prefers-reduced-motion` desativa a animação.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `placement` | string | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | Edge do painel abre a partir de. Prefira `inline-start` e `inline-end`, que seguem a direção do documento. Os físicos `left` e `right` não refletem. O padrão `right` permanece à direita em RTL. Use `bottom` para uma sheet no fundo. |
| `snap` | string | `auto` | `auto`, `half`, `full` | Altura da folha em repouso: adapte o conteúdo, ocupe metade do espaço abaixo do cabeçalho do aplicativo ou utilize todo esse espaço. |
| `overlay` | boolean | verdadeiro | — | Mostre o fundo atrás de um painel modal. Drawers não modais não possuem fundo. |
| `modal` | boolean | verdadeiro | — | O modal drawer utiliza um fundo compartilhado, retém o foco, bloqueia o rolagem da página e restaura o foco ao fechar. Este é o comportamento padrão (C157 (1): use sf-drawer para painéis no bordo da tela). Com `false`, o painel é não modal e a página permanece disponível. Um painel anclado é não modal enquanto houver espaço suficiente. |
| `docked` | boolean | falso | — | Reserve space for a page column quando o elemento hospedeiro (ou viewport) for pelo menos `dock-breakpoint` amplo. Em larguras menores, o painel sobreporá a página. |
| `size` | string | `1` | `1/2`, `1`, `2`, `full` | Três larguras nomeadas e tela cheia. `1/2`, `1` (padrão) e `2` dão 44, 52 e 64 caracteres (`--sf-measure-44/52/64`): 352, 416 e 512 px em tamanho de texto de 16 px, escalando com o texto. `full` preenche a tela. O passo especifica a largura externa. O conteúdo fica dentro do preenchimento `--sf-space-2` (20 px por lado em desktop, 16 em densidade compacta e em celulares), deixando 312, 376 ou 472 px em desktop. Para larguras ajustáveis, use sf-resizer entre `1/2` e `2`. Um `width` explícito sobrescreve o passo. |
| `close-on-esc` | boolean | verdadeiro | — | Permita Escape para fechar o painel mais externo. |
| `close-on-overlay` | boolean | verdadeiro | — | Permita que o clique em um fundo desative o painel mais visível. |
| `preserve-scroll-gap` | boolean | verdadeiro | — | Adicione a largura da barra de rolagem ao preenchimento final da página enquanto um painel modal bloqueia a rolagem. Isso evita um deslocamento de layout. Com `false`, mantenha o preenchimento inalterado. |
| `show-close` | boolean | verdadeiro | — | Mostrar o botão de fechar, exceto quando um toggle externo de um painel controlado estiver visível. Um painel que cobre seu próprio trigger ainda exibe o botão se o conteúdo não tiver outro botão de fechar (C104). |
| `controlled` | boolean | falso | — | Use um interruptor externo (um elemento que nomeia o painel no `aria-controls`). Esconde o botão de fechar enquanto o interruptor estiver visível e não obscurecido pelo drawer aberto. |
| `close-placement` | string | `inside` | `inside`, `outside` | Coloque o botão de fechar dentro da barra de cabeçalho ou fora, na fundação, na borda do painel. Fora, sf-button-close usa `appearance="media"` com uma placa circular escura, cruz × em branco e anel de foco em branco. Se um painel em tela cheia ou espaço lateral reduzido deixar muito pouco espaço, mova os controles de borda para a linha do cabeçalho como botões de ícone regulares, com o fechar no final (C14). |
| `heading` | string | vazio | — | Título no cabeçalho, usando o tamanho do rótulo do diálogo (h4: em negrito, 20 no desktop, 16 em celulares, C157 (7), como no sf-modal, C159 (5)). A densidade não o altera (C44). Indica o nome do painel quando `label` está vazio. |
| `label` | string | vazio | — | Nome acessível (`aria-label`). Recurso ao título. |
| `close-label` | string | — | — | Se vazio, use o texto da página localizado, "Fechar painel" em inglês. |
| `width` | string | vazio | — | Largura do painel como comprimento CSS (define `--sf-drawer-width`). Se vazio, utilize o passo de tamanho. Uma largura fora da escala (44, 52, 64 caracteres ou tela inteira) é suportada até 2027-01-01 e relatada uma vez por elemento no console e `SF.deprecations.list()`. Use um passo de tamanho, ou sf-resizer entre `1/2` e `2` para largura ajustável. |
| `aside-width` | string | vazio | — | Largura da coluna lateral declarada como comprimento CSS. Utilize o valor do sistema quando disponível. A coluna acrescenta ao tamanho do painel de conteúdo (ou `width`). Para o tamanho `1` com 240px de `aside-width`, o total é 416 + 240 px e o passo permanece em 52 caracteres. Cada passo especifica a largura do painel. Com 16 px de texto e preenchimento `--sf-space-2` (20 px por lado no desktop, 16 em densidade compacta e em celulares), os passos do desktop de 352, 416 e 512 px deixam 312, 376 e 472 px para o conteúdo. Define `--sf-drawer-aside-width`. O painel permanece dentro da área visível. No celular, ele preenche a tela e a coluna não acrescenta largura. Este atributo não gera aviso de largura fora de escala. |
| `stack-offset` | string | vazio | — | Mantido para compatibilidade. Não mais desloca caixas no mesmo bordo (C157 (6)). Abertura de outra caixa a partir de uma caixa flutuante no mesmo bordo exibe o novo conteúdo dentro dela com Back no cabeçalho. Anteriormente definia quanto de cada caixa subjacente permanecia visível. |
| `dock-breakpoint` | string | vazio | — | Largura mínima do elemento hospedeiro (ou largura da área visível sem elemento hospede) para uma coluna de página anexada. Abaixo disso, o painel sobrepuja a página e se torna modal a menos que `modal=false`. Use rem, em ou px. Se vazio, use o valor local `--sf-drawer-dock-breakpoint`, caindo em 48rem. |
| `block-start` | string | vazio | — | Top offset do painel, geralmente a altura da barra de cabeçalho do aplicativo. Use --sf-drawer-block-start para definí-lo para todos os painéis. |
| `gutter` | string | vazio | — | Alineamento interno compartilhado para o cabeçalho e o conteúdo. Forneça um valor de comprimento, por exemplo var(--sf-space-3), para alinhar as bordas iniciais deles. O valor padrão é --sf-space-2 (20 px). |
| `z-index` | string | vazio | — | Sobrescreva o `z-index` do painel na escala da camada compartilhada. Padroniza para `var(--sf-drawer-z-index)` elevado pela sua profundidade na pilha. |
| `overlay-class` | string | vazio | — | Classes de fundo. |
| `panel-class` | string | vazio | — | Classes para o painel de drawer. |
| `panel-style` | string | vazio | — | Defina declarações no próprio painel para as propriedades personalizadas que ele lê, tais como fundo, raio e sombra. Estilizar apenas o conteúdo deixa o título e o preenchimento na cor original do painel. |
| `header-class` | string | vazio | — | Classes do cabeçalho do painel. |
| `body-class` | string | vazio | — | Classes do corpo do painel. |
| `close-class` | string | vazio | — | Classes do botão de fechar. |
| `unsaved` | boolean | falso | — | O painel contém alterações não salvas. A solicitação de encerramento (`sf-drawer-close`) inclui isso como `detail.unsaved`, permitindo que a página solicite confirmação. |
| `dismissible` | boolean | verdadeiro | — | Com `false`, Escape e cliques no fundo não encerram o painel. O botão de fechar, `close()`, e os botões da página ainda funcionam. |
| `open` | boolean | falso | — | — |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O modelo integrado é `default`. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, tais como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente do tipo camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | objeto | Abra o painel ou traga um painel aberto para a frente. Emite sf-drawer-open cancelável seguido por sf-drawer-opened, a menos que options.emit seja falso. Retorna o elemento. |
| `close(args?: object)` | objeto | Feche o painel. Se for o mais superior, retorne o foco para seu disparador. Fechar um painel situado abaixo de outra camada deixa o foco no lugar. Emite eventos canceláveis sf-drawer-close seguidos por sf-drawer-closed, a menos que options.emit seja falso. Ambos os eventos carregam options.reason (close, escape, outside, cancelled ou api, padrão api). Retorne o elemento. |
| `toggle()` | objeto | Chame close() se aberto, caso contrário, abra(). Retorne o elemento. |
| `setState(state?: object)` | objeto | Use `open` para abrir ou fechar o painel. Outras teclas tornam-se atributos do elemento. Retorna o elemento. |
| `getState()` | objeto | Retorne o contexto atual do modelo e o estado aberto. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-drawer-open` nessa instância apenas. Retorna o elemento. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-drawer-opened` nessa instância apenas. Retorna o elemento. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-drawer-close` nessa instância apenas. Retorna o elemento. |
| `onAfterClose(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-drawer-closed` nessa instância apenas. Retorna o elemento. |
| `setSnap(snap: string)` | objeto | Defina a altura de repouso de um elemento hospedeiro (auto, metade, ou inteira). Emite sf-drawer-snapped em alteração. Retorna o elemento. |

### Eventos

Eventos são disparados no elemento e propagam. Os nomes dos eventos utilizam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Consulte o [modelo de componente](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | A superfície do portal está pronta. Bubbles e é composta. detail.drawer identifica o painel que disparou o evento. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | A superfície do portal foi atualizada. Bubbles e é composta. detail.drawer identifica o painel que disparou o evento. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-drawer>`, contrato `smart.drawer` versão `1.22.2` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Utilizado em produtos. Pode mudar em versões futuras. |
| Antes do código carregar | No placeholder. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como um diálogo. Forneça um rótulo ou `aria-label`. Controles com teclado incluem `Tab`, `Shift+Tab` e `Esc`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/drawer` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-drawer` |

## Veja também

- [Caixa de diálogo modal](/pt-br/smart/overlays/modal/) — painel lateral modal e diálogo.
- [Painel flutuante](/pt-br/smart/overlays/popover/) — um pequeno painel ao lado de um botão.
- Receitas: [Layout de administração](/pt-br/recipes/navigate/admin-frame/), [Filtros em um painel](/pt-br/recipes/find/filter-drawer/)
