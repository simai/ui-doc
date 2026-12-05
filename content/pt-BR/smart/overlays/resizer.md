---
title: "Redimensionador"
description: "Ajuste a largura de um painel com o mouse ou o teclado. Um clique duplo na alça restaura a largura inicial."
---

# Redimensionador

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Um resizer é uma alça no limite de um painel. Arraste-o com o mouse, caneta ou dedo, redimensione com as teclas de seta ou clique duas vezes para restaurar a largura. Utilize-o para uma coluna de menu, drawer ou lista ao lado de uma exibição detalhada.

## Exemplo

:::example {id="smart-components/resizer/overview" label="Largura do menu"}
:::

## Marcação

O elemento hospedeiro está na borda do `inline-end` do seu pai. Para redimensionar um ancestral diferente, defina `target` para um seletor correspondente ao ancestral mais próximo. Se o painel tiver `position: static`, o elemento hospedeiro muda para `relative`.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="Largura do menu"></sf-resizer>
</nav>
```

- Defina `min` e `max` como comprimentos ou tokens de CSS. Porcentagens são relativas ao pai do painel. Os valores padrão são `12rem` e `40rem`.
- Defina `property` na variável CSS que deverá receber a largura. Caso contrário, a alça grava a largura na `inline-size` do painel.
- As teclas de seta movem-se em incrementos de `step` pixels, 16 por padrão. Mantenha `Shift` para mover quatro passos. A área de impacto tem 24 px de largura, centralizada no bordo, ou 44 px de largura para toque. Em repouso, apenas a borda fina do painel é visível. Uma linha de 2 px aparece após um breve hover e imediatamente durante um arraste ou ao adquirir foco. O foco pelo teclado adiciona um anel de foco ao redor da área de impacto.

Se o painel for rolado ou cortar seu conteúdo (`overflow` diferente de `visible`, como nos casos de `.sf-workspace` regions), a alça fica fora da região de corte no limite medido. Ele permanece em posição fixa enquanto as linhas forem roladas. Ele ocupa a camada sete (`z-index: 70`), acima do conteúdo do painel posicionado, como o [menu de administração](/pt-br/sets/admin/admin-menu/) raiz na camada seis, e abaixo das sobreposições de página.

## Variantes

### Borda

Defina `edge="inline-start"` para colocar a alça no limite inicial da panela. O valor padrão é `inline-end`.

:::example {id="smart-components/resizer/edge" label="Alça na borda inicial do painel"}
:::

### Recolhimento

Adicione `collapsible` para permitir que os usuários coloquem o painel em modo compacto. Arrastar além do mínimo por metade da largura mínima compacta o painel até seu limite, deixando apenas a borda, a alça e o botão Mostrar. Arraste de volta ou pressione Mostrar para restaurar. Pressionar `Enter` na alça alterna entre o estado compacto e a largura anterior. O painel compacto possui `data-folded`, e seu conteúdo está oculto. O estado compacto é salvo com a largura. Um site que gerencia seu próprio armazenamento recebe `width: 0` e o restaura com `value="0"`.

:::example {id="smart-components/resizer/collapsible" label="Painel recolhível"}
:::

## Estados

### Desativado

Com `disabled`, o elemento hospedeiro permanece visível, mas não pode alterar a largura.

:::example {id="smart-components/resizer/state-disabled" label="Alça desativada"}
:::

## Comportamento

### Idioma

O elemento hospedeiro recebe seu nome e dica a partir do mais próximo `[lang]`, seguido pelo idioma do documento, caindo para o inglês. A distribuição inclui dois idiomas.

| Idioma | Nome | Dica | Valor | Colapsado | Botão |
|:---|:---|:---|:---|:---|:---|
| `ru` (gloss ingles) | Redimensionar | Arraste ou use as teclas de seta; clique duas vezes para restaurar a largura. | 27 % | Colapsado | Mostrar |
| `en` | Redimensionar | Arraste, ou use as teclas de seta; um clique duplo restaura a largura. | 27% | Colapsado | Mostrar |

As chaves de tradução são `label`, `hint`, `value` (`{n}` é o percentual), `folded` e `show`.

Chame `SF.language.use('en')` para alterar o idioma. Um elemento hospedeiro já presente na página atualiza seu nome imediatamente sem necessidade de recarregar. Registre outro idioma através do dicionário compartilhado:

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

O elemento hospedeiro `label` permanece o mesmo quando o idioma muda. Veja [Idioma da interface](/pt-br/guide/size-and-type/language/).

### Onde a largura é armazenada

O componente não envia nada para o servidor. Existem três maneiras de manter a largura.

1. Sem `storage-key` ou `value`, a largura persiste até a recarga da página.
2. Com `storage-key`, a largura é um [preferência de apresentação personalizada](/pt-br/guide/smart-components/view-preferences/) sob `sf-resizer/<storage-key>`. O navegador o armazena localmente. Com armazenamento do elemento hospedeiro (`SF.Preferences.useHost`), também é salvo na conta do usuário. Clicar com dois cliques apaga o valor salvo.
3. Um site com preferências de conta, mas sem `SF.Preferences.useHost`, escuta `sf-resizer-resize`. Salva a largura no account do usuário em `phase: 'end'` e `'reset'`, em seguida, passa-a como `value` na próxima visita. Como `value` tem prioridade sobre o armazenamento do navegador, os usuários recebem a mesma largura em todos os computadores.

Escolha um método. Um site usando `SF.Preferences.useHost` define apenas `storage-key` no manipulador e coloca `sf-resizer/<storage-key>` no bloco `data-sf-preferences` da página. Forneça `null` se o usuário não tiver valor salvo. Veja [Conecte um store hospedeiro](/pt-br/guide/smart-components/view-preferences/#conectar-o-repositório-de-estado-do-aplicativo).

O evento `sf-resizer-resize` carrega `{width, phase}`. A fase é `move` durante o arrastre, `end` após um arrastre ou tecla, e `reset` após a restauração da largura. Se a área visível estiver estreitando, a largura salva é limitada ao intervalo permitido.

O handle aplica a largura salva no primeiro quadro após o loader conectar o elemento. Até então, o painel utiliza sua largura padrão CSS. Em conexões lentas, sua borda pode deslocar. Um servidor que conhece a largura do usuário pode incluí-la no markup do painel para o primeiro desenho correto:

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

Sem um servidor, a página pode definir a variável imediatamente após `core.js`. Nesse momento, `SF.Preferences` está disponível, e `sf-resizer/<storage-key>` contém `{v: 1, width}`, com a largura em pixels:

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

Coloque o script após o markup do painel.

### Quando a alça fica oculta

O conteúdo ao lado do painel mantém pelo menos a largura `min`. Em telas estreitas, o painel encolhe para deixar esse espaço e retorna à sua largura anterior quando espaço se torna disponível. A alça desaparece quando a área contendo o painel e seus irmãos é mais estreita que 40rem (como em `.sf-workspace`), ou quando uma região `.sf-workspace` utiliza seu layout estreito.

A área disponível é o bloco vizinho mais próximo cuja largura é independente dos painéis. O componente pula envoltórios que apenas acomodam suas colunas, incluindo `display: contents`, blocos inline, flutuantes, larguras `max-content` ou `fit-content`, e itens de flex que não se esticam e são dimensionados conforme seu conteúdo. Ele mede o bloco que contém. Um bloco com `container-type` define sua própria área disponível. Duas colunas do menu de administração ao lado da região da página mantêm seus manipuladores em telas amplas. Em uma região estreita ou em um telefone, o layout exibe um único painel sem manipulador. A largura e o estado colapsado do usuário são mantidos para telas amplas.

### Painel que muda para coluna no celular

Um menu lateral em tela estreita costuma ocupar a largura total acima do conteúdo. No projeto CSS, aplique a variável de largura apenas a partir de `md` e oculte a alça abaixo de `md`. A utilidade `hidden` no `<sf-resizer>` não tem efeito porque a declaração própria do componente em `display` está na camada do componente, o que tem precedência sobre a camada de utilidades. Veja [Utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### Redimensionamento de outras bordas com `SF.Resizer.attach`

Para redimensionar uma borda que não pode ser um elemento dentro do painel, use `SF.Resizer.attach(root, {handles, session})`. As bordas das colunas de tabela utilizam este API. Defina `handles` como um seletor para os manipuladores dentro de `root`. Os manipuladores podem ser rerenderizados. Forneça `session(handle)` para descrever quais alterações ocorrem:

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

Todos os bordos compartilham o mesmo comportamento de arrastar, teclado, duplo-clicar, cursor e valor acessível.

## Acessibilidade

- A alça é um separador (`role="separator"`) no pedido `Tab`. Ele aponta para o painel usando `aria-controls` e atribui um `id` se o painel não tiver nenhum.
- Seu valor expressa a posição entre `min` e `max` como porcentagem de 0 a 100. Um leitor de tela anuncia, por exemplo, "Largura do menu, 27%" ou "Colapsado" para um painel colapsado.
- Use `label` para definir o nome acessível. O valor padrão é "Resize" na linguagem da página (veja [Idioma](#idioma)).
- As teclas de seta movem a borda de um passo na direção indicada pela seta, incluindo em layouts de direita para esquerda. `Home` e `End` selecionam os limites.
- Com `collapsible`, pressione `Enter` para colapsar ou restaurar o painel. Caso contrário, Enter restaura a largura definida no estilo da página. O duplo clique sempre restaura a largura CSS. O espaço não tem efeito.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `min` | string | `12rem` | — | Largura mínima do painel, por exemplo `12rem` ou `50%`. |
| `max` | string | `40rem` | — | Largura máxima do painel como o comprimento de um CSS. |
| `property` | string | vazio | — | Panel CSS variável que recebe a largura. Sem ela, a alça define o inline-size. |
| `target` | string | vazio | — | Seletor para o ancestral mais próximo que atua como painel. O valor padrão é o pai. |
| `edge` | string | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | número | `16` | 1 ou maior | Número de pixels por apertação de tecla de seta. Mantenha Shift para mover quatro passos. |
| `storage-key` | string | vazio | — | Salve a largura e o estado colapsado neste navegador como a preferência de exibição `sf-resizer/<key>` (`SF.Preferences`). Clique com o botão duplo para removê-la. |
| `label` | string | — | — | Nome acessível. Padrão é "Resize" na linguagem da página. |
| `disabled` | boolean | falso | — | — |
| `collapsible` | boolean | falso | — | Permita que o usuário coloque o painel em modo compactado arrastando pastas `min` por metade de `min`. O toggle entre o estado compactado e a largura anterior é ativado. O botão "Mostrar" na borda restaura o painel. Desativado por padrão. |
| `value` | número | — | — | Largura em pixels conforme as preferências do usuário no hospedeiro. Sobrescreve o armazenamento do navegador. Com `collapsible`, `0` significa colapsado. |
| `aria-label` | string | vazio | — | — |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O modelo integrado é `default`. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, tais como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente do tipo camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

Em métodos públicos.

### Eventos

Eventos são disparados no elemento e propagam. Os nomes dos eventos utilizam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Consulte o [modelo de componente](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### Preferências de exibição

A chave é `sf-resizer/<storage-key>` e a versão do formato é `v: 1`. "Sim" na coluna primeira pintura significa que o servidor pode incluir o campo no bloco `data-sf-preferences` da página.

| Campo | Tipo | Escrever | Para a primeira pintura | Descrição |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | verdadeiro | Largura com o valor selecionado, em pixels CSS. Limitada a `min` e `max` quando aplicada. |
| `folded` | `boolean` | `sf-resizer` | falso | Se o painel está colapsado (`collapsible`). O `width` mantém a largura para restaurar. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-resizer>`, contrato `smart.resizer` versão `1.5.2` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Utilizado no Studio. A validação do produto está pendente e o componente pode ser modificado em versões futuras. |
| Antes do código carregar | No placeholder. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como separador. Forneça um rótulo ou `aria-label`. Controles de teclado incluem `←`, `→`, `Home`, `End`, `PageUp`, `PageDown` e `Enter`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## Veja também

- [Arrastar e soltar](/pt-br/smart/editor/sortable/)
- [Visualização de dados](/pt-br/sets/view/table/)
