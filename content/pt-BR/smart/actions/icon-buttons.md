---
title: "Botões de ícone"
description: "Acione uma operação com um botão compacto que exibe um único ícone e tem um nome acessível."
---

# Botões de ícone

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

Um botão de ícone usa um único ícone para uma ação como editar, compartilhar, fechar ou abrir um menu. Use-o em barras de ferramentas e linhas de tabelas onde o espaço é limitado e o ícone é reconhecível. Se o significado for incerto, use um [botão rotulado](/pt-br/smart/actions/buttons/).

Para marcação estática sem JavaScript, veja [botões de ícones baseados em classes](/pt-br/components/actions/icon-buttons/).

## Exemplo

:::example {id="smart-components/icon-buttons/overview" label="Botões de ícone lado a lado"}
:::

Forneça um ícone e um nome:

```html
<sf-button-icon icon="edit" aria-label="Editar"></sf-button-icon>
```

Um ícone não fornece nome acessível, por isso é necessário o `aria-label`. Actualizar o nome após a renderização atualiza o botão imediatamente.

## Quando usar

- **O ícone é reconhecível.** Um lápis, lixo, cruz ou elipse pode funcionar sem um rótulo visível. Para um ícone desconhecido, use um [botão rotulado](/pt-br/smart/actions/buttons/).
- **O espaço é limitado.** Exemplos incluem barras de ferramentas, linhas de tabela e cabeçalhos de cartas.
- **A ação se repete.** Nas linhas da tabela, um ícone consistente é mais rápido de digitalizar do que o texto repetido.
- **Indique a ação e seu alvo.** “Excluir linha” explica o que o botão faz. “Lixeira” descreve apenas o ícone.

## Aparência

Separar o estilo de controle dos atributos, cor, tamanho e forma, como acontece com o [botões rotulados](/pt-br/smart/actions/buttons/#aparência).

### Estilo

`appearance` • default `default` • [referência](#atributos)

Use o estilo para indicar a importância relativa da ação.

:::example {id="smart-components/icon-buttons/appearance" label="Estilos" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `default` | Ação da barra de ferramentas primária |
| `tonal` | Ação importante mas secundária |
| `outline` | Ação secundária ao lado da primária |
| `ghost` | Baixa ênfase. Nenhum preenchimento ou borda até passar. Use nas linhas da tabela, na janela ou nos cabeçalhos da carta, ou ao lado do texto. |
| `plain` | Nenhum fundo ou borda em qualquer estado. Apenas a cor do ícone muda. Use para uma ação dentro de outro elemento, como uma ação de campo, ícone de ajuda, botão de copiar em um bloco de código ou engrenagem de configurações de colunas em um cabeçalho de tabela. |
| `toggle` | Baixa ênfase comuta em uma linha de controle, como a visualização da lista, painel ou favoritos. Sem fundo quando desligado. Quando ligado (`pressed`), um fundo primário suave e borda fina marcam o estado enquanto o ícone permanece delineado. |

### Cor e status

`scheme`, `status` • padrão `scheme="primary"` • [referência](#atributos)

Cor distingue uma ação de destaque de uma neutra. Status marca uma ação destrutiva.

:::example {id="smart-components/icon-buttons/scheme" label="Cor" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `primary` | Ação de destaque |
| `on-surface` | Ações neutras em uma linha ou barra de ferramentas |
| `on-surface-variant` | Botão de baixa ênfase próximo a um campo ou em um cabeçalho do painel. O estilo `default` parece o mesmo que `on-surface`. |

O `status="danger"` aplica a cor vermelha do erro para ações destrutivas ou irreversíveis. De outra forma, o botão se comporta normalmente.

### Ícone

`icon`, `filled`, `kind` • padrão `icon="add"` • [referência](#atributos)

O ícone identifica a ação. Um ícone preenchido pode indicar um estado ativo. O botão fechar desenhar a sua própria cruz.

:::example {id="smart-components/icon-buttons/content" label="Ícones" preview=inline}
:::

| Atributo | Finalidade |
|:---|:---|
| `icon` | Nome do ícone Símbolos de Material |
| `filled` | Versão preenchida do mesmo ícone, por exemplo um favorito marcado |

Use uma criança com `slot="icon"` para fornecer uma imagem personalizada.

Use o [Componente `<sf-button-close>`](/pt-br/smart/actions/close/) dedicado para fechar o botão.

### Tamanho

`size` • default `1` • [referência](#atributos)

Correlate o tamanho do botão com os campos próximos e a linha que ocupa.

:::example {id="smart-components/icon-buttons/sizes" label="Tamanhos" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `1/3` | Colocações mais densas, como linhas e células de tabela |
| `1/2` | Barras de ferramentas e formulários compactos |
| `1` | Formulários, diálogos e painéis |
| `2` | Ação de página destacada |
| `3` | Ação primária em uma tela vazia |

Um botão de ícone corresponde à altura de um botão ou campo marcados do mesmo tamanho.

### Raio de canto

`radius` • [referência](#atributos)

Alinhe os cantos do botão aos controles adjacentes.

:::example {id="smart-components/icon-buttons/radius" label="Raio de canto" preview=inline}
:::

O `square` remove o arredondamento e o `rounded` torna o botão circular. Omite o atributo para usar o raio de controle padrão.

### Grupo de botão

`segment` • [referência](#atributos)

Ações relacionadas se sentam flush e aparecem como um controle com várias partes. Cada botão ainda executa uma ação independente.

:::example {id="smart-components/icon-buttons/segments" label="Botões de ícone de flush"}
:::

Para valores e orientações de acessibilidade do `segment`, consulte o [Grupo de botão](/pt-br/smart/actions/buttons/#grupo-de-botão). Para selecionar uma única opção, como o alinhamento de texto, use o [controle segmentado](/pt-br/smart/actions/segmented/).

### Emblemas de contagem e pontos

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [referência](#atributos)

Uma contagem no canto do botão mostra quantos itens são novos. Um ponto indica que existem itens novos sem dar uma contagem.

:::example {id="smart-components/icon-buttons/badge" label="Emblemas de contagem e pontos" preview=inline}
:::

| Atributo | Finalidade |
|:---|:---|
| `badge-count` | Um número maior que `0`. Defina o `0` ou deixe vazio para esconder o distintivo. |
| `badge-dot` | Um ponto indicando novos itens, sem um número |
| `badge-cap` | Limitação, padrão `99`. Valores mais elevados aparecem como `99+`. |
| `badge-label` | Redação personalizada para itens não lidos. Separe formulários com `\|` e substitua o `{count}` pelo número |

O distintivo escama com o botão. Nos tamanhos `1/3` e `1/2`, aparece como um ponto:

:::example {id="smart-components/icon-buttons/badge-sizes" label="Insignia em diferentes tamanhos" preview=inline}
:::

O nome acessível sempre inclui a contagem exata, por exemplo, “Notificações, 3 não lidas”. Consulte [Insígnia ancored](/pt-br/components/feedback/badges/#selo-ancorado).

## Estados

O botão responde automaticamente ao foco, ao pressionamento e à passagem do ponteiro. Use atributos para definir os demais estados.

### Botão desabilitado

`disabled` • [referência](#atributos)

Um botão desabilitado indica que a ação está atualmente indisponível.

:::example {id="smart-components/icon-buttons/state-disabled" label="Botões desativados" preview=inline}
:::

Um botão desabilitado ignora a ativação e mantém a ordem de tab. Explicar o motivo no texto adjacente.

### Carregamento

`loading` • [referência](#atributos)

Enquanto a ação se executa, um spinner substitui o ícone e o botão ignora cliques repetidos.

:::example {id="smart-components/icon-buttons/loading" label="Carregamento em tamanhos diferentes" preview=inline}
:::

O indicador de carregamento corresponde ao tamanho do ícone, preservando as dimensões do botão e o seu nome acessível. O [spinner](/pt-br/smart/feedback/spinner/) usa um único arco.

### Alternar ligado e desligado

`pressed`, `label-pressed` • [referência](#atributos)

Use o botão de alternância para configurações como texto em negrito ou favoritos.

:::example {id="smart-components/icon-buttons/toggle" label="Botões de alternância" preview=sandbox log_console=true log_open=false}
:::

`pressed` marca o botão como ligado e `pressed="false"` marca como desligado. Omita o atributo para um botão regular. A página atualiza o estado do interruptor.

Use o `appearance="toggle"` para uma linha de visualização ou painel comutar. O estado em uso usa um fundo primário suave e um borda de entrada fina 1 px `primary`. O ícone permanece delineado, por isso o estado tem uma pista visual além da cor.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="Lista"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="Cartões"></sf-button-icon>
```

Se o nome indica o estado, defina `label-pressed` para que “Adicionar aos favoritos” mude para “Remover dos favoritos” enquanto o botão estiver ativo. O botão mantém a aparência de pressionado e o leitor de tela anuncia o novo nome em vez de “pressionado”.

```html
<sf-button-icon pressed="false" icon="star" aria-label="Adicionar aos favoritos" label-pressed="Remover dos favoritos"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Alternar entre valores

`cycle`, `theme-cycle`, `value` • [referência](#atributos)

Um botão de ciclo avança um valor por clique e retorna ao primeiro após o último. Use-o para repetir o modo ou tema da página. Clique nos botões de exemplo para registrar os seus eventos `change`.

:::example {id="smart-components/icon-buttons/cycle" label="Botões de ciclo" preview=sandbox log_console=true log_open=false}
:::

O site de documentação controla o tema Exemplos, assim o botão do tema Exemplo não o altera nem emite `change`. Na sua própria página cada ativação aplica o tema seguinte.

`cycle` lista as entradas `{value, label, icon, pressed?}`. `value` identifica a atual. O nome acessível e o ícone descrevem seu valor, por exemplo, “Repetir: uma faixa”. A dica indica o valor atual e o próximo. O ciclo não requer `aria-label`. A ativação emite `change` com `{previous, value, item}`.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"Repetição: desativada","icon":"repeat"},{"value":"one","label":"Repetir: uma faixa","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` passa por temas de página como no [botões rotulados](/pt-br/smart/actions/buttons/#alternar-entre-valores). A combinação de `pressed` ou `label-pressed` com `cycle` não tem efeito.

## Usando o componente do código

Crie, configure e escute o botão em JavaScript como qualquer outro elemento.

### Ativação

`native-type` • default `button` • [referência](#atributos)

Ativação emite `click`. Com `native-type="submit"`, o botão envia seu formulário como um botão nativo de envio.

:::example {id="smart-components/icon-buttons/press" label="Ativação e submissão de formulários" preview=sandbox log_console=true log_open=false}
:::

O `onClick(handler)` subscreve o `click` e retorna o elemento.

### Propriedades e métodos

| Propriedade ou método | Finalidade |
|:---|:---|
| `loading`, `disabled`, `pressed` | Indicadores de estado: `true` ou `false` |
| `setDisabled(true)` | Desativa o botão e retorna o elemento |
| `dataAttributes` | Atributos `data-*` definidos no hospedeiro |

Veja o [referência do método](#métodos) para detalhes.

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: 'Excluir linha',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## Acessibilidade

Todo botão precisa de `aria-label`, pois o ícone não fornece um nome. Identifique a ação e, se houver vários botões, o objeto, por exemplo, “Excluir linha”. Leitores de tela ignoram o ícone.

O botão interno recebe foco. A aba atinge-o e Enter ou Space o ativa. Um anel de foco aparece para a navegação do teclado, mas não para a ativação do ponteiro. Use o método host para definir o foco programáticamente:

```js
document.querySelector('sf-button-icon').focus();
```

Um botão de comutação expõe seu estado através do `aria-pressed`, para que o nome possa permanecer o mesmo quando ativado.

Uma dica de ferramentas SIMAI Framework mostra o nome acessível após 0,5 segundos sob um ponteiro estacionário, imediatamente no foco do teclado ou em uma pressão de toque. O `Escape` o rejeita. Defina o `tooltip` para a formulação personalizada ou o `tooltip="off"` se o nome já estiver mostrado ao lado do botão.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `kind` | string | `icon` | `icon`, `close` | Finalidade do botão: `icon` para uma ação regular ou `close` para descartar. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | O tamanho e o tamanho do Ícone são passos, padrão `1`. Corresponde ao texto próximo: `size="1/2"` ao lado do tamanho `1/2` dá um controle de 32 px com um ícone de 20 px, e o `1` ao lado do tamanho `1` dá um controle de 40 px com um ícone de 24 px. Numa linha de botão ou campo, corresponde ao tamanho do controle circundante. A densidade muda o botão e a linha juntos (C103). |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Controle a altura, como em `sf-button`. `size` define o ícone e a escala interna. `height` seleciona `low`, `default`, `high`, ou `highest` a esse tamanho. O botão fica quadrado com um acolchoamento igual em todos os lados. Alturas do desktop em px: 1/3: 24/28/32/40, 1/2: 28/32/40/48, 1: 32/40/48/56, 2: 40/48/56/68, 3: 48/56/68/80. Alturas do telefone: 1/3: 20/24/28/36, 1/2: 24/28/36/44, 1: 28/36/44/52, 2: 36/44/52/64, 3: 44/52/64/76. Regiões compactas (`data-sf-density`) descer um passo. `kind="close"` usa as mesmas alturas. Um valor não suportado recai para `default`. |
| `appearance` | string | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | Estilos de botão de ícone na ênfase descendente: `default` (cheio), `tonal`, `outline`, `ghost` (sem preenchimento ou borda até que o ponteiro passe ou foque no teclado), e `plain`. Um ícone simples não tem preenchimento ou borda em qualquer estado. Sua cor muda de `on-surface-variant` em repouso para `on-surface` ao passar o ponteiror e `primary` na imprensa. Use-o dentro de outro elemento, como uma ação de campo, ícone de ajuda ao lado de um título ou cópia de ação em um bloco de código. Ele permanece neutro com qualquer esquema ou estado. Usar `toggle` para controles binários de baixa ênfase em uma linha. Off usa neutro `ghost`, sem preenchimento, um `on-surface-icon` ícone, e um tom de contedor de superfície ao passar o ponteiro.`pressed`) usa um soft `primary-container` preencher e um inset 1 px `primary` borda com um ícone delineado. A opção também permanece neutra com qualquer esquema ou status. Legado `link` significa `ghost`. O aposentado `surface` estilo renderiza como `tonal` com `on-surface`. Os botões de ícones destrutivos usam `default`, `outline`, ou `ghost`Até 2027-01-01, `tonal` e `surface` com `danger` voltar a `outline` com um aviso de console. |
| `scheme` | string | `primary` | `primary`, `on-surface`, `on-surface-variant` | Esquema de cores (C15). O `primary` é a cor primária, o `on-surface` é a cor de texto neutro e o `on-surface-variant` é silenciado neutro para cabeçalhos de diálogo, linhas de tabela ou controles claros. Ao passar o ícone silenciado escurece para o `on-surface`. Os botões preenchidos do `on-surface-variant` usam o `on-surface` devido ao fundo escuro. O `secondary` retirado torna-se como o `on-surface-variant`. Um `status` tem prioridade sobre o esquema. |
| `status` | string | vazio | vazio, `danger` | Usar o perigo para a exclusão, descartar ou ações irreversíveis. Aplica papéis de erro vermelho e se comporta como um botão primário. O nome do legado é erro. Só é suportado o perigo. Outros nomes, incluindo sucesso, aviso e informações, não aplicam estilo de status e registram um aviso por página. |
| `segment` | string | vazio | vazio, `start`, `middle`, `end` | Posição do botão dentro de um grupo. O grupo configura-o automaticamente. |
| `icon` | string | `add` | — | Ícone de botão nomeado, como `edit`. |
| `filled` | booleano | falso | — | Use um ícone preenchido em vez de um contorno. |
| `radius` | string | vazio | vazio, `default`, `square`, `rounded` | Forma de canto: `square` para cantos quadrados ou `rounded` para extremidades totalmente arredondadas. |
| `loading` | booleano | falso | — | Mostrar um spinner em vez do ícone e bloquear a ativação durante o carregamento. |
| `disabled` | booleano | falso | — | Desativar o botão. |
| `native-type` | string | `button` | `button`, `submit`, `reset` | Comportamento do formulário: `button` não tem ação do formulário, `submit` submete e `reset` reinicia. |
| `href` | string | vazio | — | URL de navegação. Renderiza `<a href>` com a aparência de um botão de ícone, como em sf-button. Exemplo: um link discreto “Baixar &lt;nome>” no final de uma linha da tabela. Aceita URLs relativas, âncoras, http(s), mailto e tel. Outros esquemas geram um botão. Os links ignoram native-type, pressed e cycles. Um link desabilitado ou em carregamento não tem href e expõe aria-disabled. Use aria-label para fornecer seu nome. |
| `target` | string | vazio | — | Alvo do link, como em um link nativo. O `_blank` abre uma nova aba. Ignorou nos botões. |
| `rel` | string | vazio | — | Relação de ligação, como no `<a rel>`. Um link com alvo _blank e nenhum rel recebe um noopener noreferrer. Ignorado nos botões. |
| `download` | string | vazio | — | Baixa o arquivo do link, como em `<a download>`. Forneça o nome do arquivo para download ou deixe o atributo vazio para usar o nome definido pelo servidor. O atributo é ignorado em botões. |
| `badge-count` | string | vazio | — | Contagem do indicador, por exemplo `5`. Defina `0` ou deixe o valor vazio para ocultá-lo. Valores acima de `badge-cap` aparecem com um sinal de mais, como “99+”, mas a dica e o nome acessível mantêm a contagem exata. Nos tamanhos `1/3` e `1/2`, aparece um ponto. |
| `badge-dot` | booleano | falso | — | Mostra um ponto para indicar novos itens sem exibir um número. Com `badge-count`, representa a contagem por um ponto. Os leitores de tela anunciam “novos itens”. Use `badge-label` para personalizar o texto. |
| `badge-cap` | inteiro | `99` | 1 ou maior | Contagem máxima visível. As contagens mais elevadas são exibidas com um sinal de mais, como o  ça99+. |
| `badge-label` | string | vazio | — | Texto do indicador para leitores de tela e para a dica. Para um ponto, forneça a frase completa, como “novos itens”. Para contagens, separe as formas com “\|” e use `{count}` para inserir o número, por exemplo `{count} new item\|{count} new items\|{count} new items`. |
| `pressed` | booleano | falso | — | Comuta o estado exposto como `aria-pressed` no botão interno. Os controles `outline` e `ghost` neutros pressionados usam o `primary-container` e a sua cor correspondente com um ícone preenchido. A variante delineada mantém o seu limite. O Ghost não tem nenhum. Um botão preenchido (`default`) usa o seu esquema, o passo pressionado, a sua própria cor e um ícone preenchido. Um `toggle` ativo usa o `primary-container` e um inset 1 px `primary` enquanto mantém o ícone delineado. Outros estilos mantêm a aparência com o `aria-pressed` e registram um aviso. Para uma única escolha entre as alternativas, use `sf-segmented`. O `pressed="false"` significa desligar. Omitir o atributo deixa o botão sem um estado de comutação anunciado. |
| `label-pressed` | string | vazio | — | Nome acessível enquanto o botão está ativo, por exemplo “Remover dos favoritos” no lugar de “Adicionar aos favoritos”. Quando fornecido, esse nome comunica o estado. |
| `tooltip` | string | vazio | — | A dica de ferramentas Framework (C160 (1)) mostra o nome após 0,5 segundos sob um ponteiro estacionário, imediatamente no foco do teclado ou em uma longa pressão. Ela aparece abaixo do botão e vira acima perto da parte inferior da janela. Escape ou ativação o rejeita. Por padrão, ele usa o `aria-label`, o nome de comutação ativa, ou os valores do ciclo atual e seguinte. Um host `title` substitui a formulação e suprime a dica de ferramenta nativa do navegador. A dica é criada ao passar o ponteiro, receber foco ou tocar e segurar pela primeira vez. Uma dica de ferramentas fornecida por página associada através do `data-tooltip` tem prioridade. Use o `"off"` quando o nome estiver visível perto ou o botão abrir a sua própria explicação, como o ponto de interrogação em `sf-help-mark`. |
| `theme-cycle` | string | vazio | — | Alternância de tema integrada. Cada ativação avança para o tema seguinte. Um atributo vazio percorre três configurações nesta ordem: o tema oposto ao visível, o outro tema e, por fim, a preferência do sistema (D11d). `"light dark"` alterna entre claro e escuro. O controle usa os ícones `contrast`, `light_mode` e `dark_mode` e mensagens localizadas como “Tema: claro. Clique para mudar para escuro”. Tem precedência sobre `cycle`. |
| `value` | string | vazio | — | Ciclo atual `value`. A ativação escreve o valor seguinte. Leia o atributo ou evento `change`. A propriedade `value` continua a devolver o objeto de configurações. |
| `aria-label` | string | vazio | — | Nome acessível. |
| `button-attributes` | objeto | — | — | Atributos para o botão em um modelo de projeto personalizado. Ignorado pelo modelo integrado. |
| `cycle` | lista | `[]` | Por exemplo `[{"value":"off","label":"off","icon":"repeat"},{"value":"all","label":"all tracks","icon":"repeat","pressed":true},{"value":"one","label":"one track","icon":"repeat_one","pressed":true}]` | Percorre uma lista de itens `{value, label, icon, pressed?}` (D11d). `value` identifica o item atual. O nome e o ícone descrevem o valor atual, como “Repetir: uma faixa”. A dica informa também o próximo valor. A ativação anuncia o novo valor sem interromper a leitura e emite `change` com `{previous, value, item}`. O componente ignora `pressed` e `label-pressed` em um ciclo e registra um aviso se esses atributos estiverem definidos. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o botão. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `setButtonAttributes(attributes?: object)` | objeto | Defina atributos para o botão em um modelo de projeto personalizado. Ignorado pelo modelo integrado. Retorna o hospedeiro. |
| `onClick(handler: function, options?: object\|boolean)` | objeto | Assine o `click` no host. Devolve o host. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Assine o `focusin` no host. Devolve o host. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Assine o `focusout` no host. Devolve o host. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | objeto | Assine o `mouseenter` no host. Devolve o host. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | objeto | Assine o `mouseleave` no host. Devolve o host. |
| `setDisabled(nextValue?: boolean)` | objeto | Desativar (`true`) ou ativar (`false`) o botão. Devolve o hospedeiro. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | Um botão de ciclo (`cycle` ou `theme-cycle`) avançou após ser acionado pelo usuário. O evento é emitido no elemento após `press` e se propaga pelo DOM. No ciclo de temas, ele ocorre depois de aplicar o tema. Botões comuns não emitem esse evento. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-button-icon>`, contrato `smart.button-icon` versão `1.14.3` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Seu comportamento foi documentado e testado no cenário próprio do componente. A integração em produtos ainda precisa ser verificada. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um botão. Forneça um rótulo ou `aria-label`. Teclas de navegação: `Tab`, `Enter` e `Space`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-icon` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-icon` |

### Notas do desenvolvedor

**Atributos de dados.** O host encaminha os atributos `data-*` para o botão interno, que possui as dimensões, foco e ativação. Um seletor `[data-…]` encontra, portanto, o botão interno. O host não tem área de acerto própria. Encontre-o com o `closest('sf-button-icon')`. Um atributo removido apenas do botão interno retorna no próximo render. Use o `removeHostDataAttribute` para removê-lo.

```js
const inner = menu.querySelector('[data-search-toggle]'); // botão interno
const tag = inner.closest('sf-button-icon');              // o próprio elemento
tag.dataAttributes.searchToggle;                          // Valor do atributo
```

O host encaminha `focus()` e `blur()` para o botão interno.

## Veja também

- [Botões](/pt-br/smart/actions/buttons/) para um botão marcado.
- [Botão de fechar](/pt-br/smart/actions/close/) para descartar um diálogo, painel ou mensagem.
- [Botões de ícones baseados em classes](/pt-br/components/actions/icon-buttons/) para o mesmo controle em marcação estática.
- Receitas: [Quadro de administração](/pt-br/recipes/navigate/admin-frame/), [Cartão de registro](/pt-br/recipes/edit/record-card/), [Cópia](/pt-br/recipes/notify/copy/), [Lista de notificações](/pt-br/recipes/notify/notifications/), [Exclusão](/pt-br/recipes/remove/delete/) e [Cabeçalho do site](/pt-br/recipes/navigate/site-header/).
