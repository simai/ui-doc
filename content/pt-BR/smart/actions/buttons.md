---
title: "Botões"
description: "Acione uma operação com um botão que pode exibir texto, ícones e um indicador de carregamento."
---

# Botões

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

Use um botão para executar uma ação, como salvar, enviar ou abrir uma janela. Os atributos definem estilo, cor, tamanho, ícones e indicador de carregamento. Use o componente Smart quando o botão for criado por um modelo ou script e seu estado mudar durante a execução.

Para marcação estática sem JavaScript, veja [botões baseados em classe](/pt-br/components/actions/buttons/).

## Exemplo

:::example {id="smart-components/buttons/overview" label="Botões lado a lado"}
:::

Um botão exige apenas um rótulo:

```html
<sf-button text="Salvar"></sf-button>
```

Você também pode fornecer o rótulo como texto dentro da tag ou em um elemento com `slot="text"`.

## Quando usar

- **Botão ou link.** Utilize um botão para salvar, enviar ou abrir um diálogo. Utilize um link para navegar para outra página. Veja [Estilizar um link como um botão](#estilizar-um-link-como-um-botão).
- **Uma ação principal por tela.** Atribua `default` à ação que o usuário veio a realizar. Utilize um estilo mais leve para o restante: `tonal`, `outline` ou `ghost`.
- **Use um verbo no rótulo.** “Salvar” e “Enviar relatório” indicam o que vai acontecer. Evite rótulos vagos como “OK” ou “Sim”.
- **Ação destrutiva.** Marque a exclusão com `status="danger"` e identifique no rótulo o que será perdido, por exemplo, “Excluir projeto”.

## Tarefas comuns

### Salvar com indicador de carregamento

Enquanto a requisição estiver pendente, o botão exibe um carregador e ignora ativações repetidas.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### Exclusão

A cor vermelha `danger` e um rótulo que nomeia o objeto indicam uma ação irreversível.

```html
<sf-button status="danger" icon-start="delete" text="Excluir projeto"></sf-button>
```

Botões destrutivos possuem três estilos comuns. Use `appearance="outline"` para o botão que abre uma confirmação, um botão preenchido `default` para confirmação final em um diálogo, ou `ghost` com ícone para uma ação em uma linha de lista ou tabela.

### Botão de menu

`menu` • [referência](#atributos)

Quando o usuário escolhe entre várias ações e nenhuma delas é principal, defina `menu` para transformar o botão em um disparador de menu. Ele adquire uma seta no final e abre um [menu de contexto](/pt-br/smart/navigation/context-menu/) abaixo do botão. A seleção de um item emite `sf-button-select` com `{id, entry}`. O botão do menu não emite `sf-button-press`. Defina as entradas usando a propriedade e o mesmo formato de entrada do menu de contexto.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Tabela Excel', icon: 'table_view'},
  {id: 'csv', text: 'Texto com separadores', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="Escolha um formato de arquivo" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### Botão de divisão

`split`, `menu` • [referência](#atributos)

Use um botão de divisão para uma ação frequente e várias alternativas menos comuns. A parte com rótulo executa a ação frequente e emite `sf-button-press`. A seta abre o menu de alternativas. A escolha de uma opção emite `sf-button-select`. Mantenha a ação principal fora do menu. As duas partes estão alinhadas na mesma altura, com um divisor de 1 px, e recebem foco sequencialmente.

Apenas os botões primários (`default` com `primary`) e os botões normais (`outline` com `on-surface`) suportam o modo de divisão. Utilize dois botões para duas ações frequentes ou um botão de menu quando nenhuma ação for mais frequente.

:::example {id="smart-components/buttons/split" label="Adicionar produto e Salvar com alternativas" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### Estilizar um link como um botão

A navegação permanece como um link mesmo com estilização de botão. A tecla "Enter" o segue, o navegador pode abri-lo em uma nova aba, e ao passar o mouse exibe o destino. O exemplo registra a URL em vez de navegar.

:::example {id="smart-components/buttons/link" label="Links" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/pt-br/guide/" appearance="outline" text="Guia"></sf-button>
```

Caminhos relativos, anéis, URLs HTTP e HTTPS, endereços de e-mail e links de telefone são exibidos como links. Esquemas diferentes, como FTP, são exibidos como um botão. Links desativados e em processo de carregamento não possuem URL e não permitem navegação.

### Enviar um formulário

O botão de envio inclui seu nome e valor na submissão do formulário, assim como um botão nativo.

:::example {id="smart-components/buttons/form" label="Formulário" preview=sandbox log_console=true log_open=false}
:::

Defina `native-type="submit"` para enviar o formulário. O tipo padrão, `button`, não envia.

## Aparência

Controle separado de atributos para estilo, cor, tamanho e forma. Defina um valor por atributo.

### Estilo

`appearance` • default `default` • [referência](#atributos)

Use o estilo para indicar a importância relativa da ação.

:::example {id="smart-components/buttons/appearance" label="Estilos" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `default` | Principal: ação principal do tela, normalmente apenas uma |
| `tonal` | Destaque suave: importante, mas secundário |
| `outline` | Regular: ações secundárias, como Voltar ou Editar |
| `ghost` | Baixa ênfase: sem fundo ou borda até o momento do hover. Utilize para Cancelar ou para ações em linhas de tabela ou ao lado de texto. |
| `plain` | Sem fundo nem borda em qualquer estado, incluindo ao passar o mouse. Um controle de texto de baixa prioridade ao lado de texto ou campos. O rótulo adquire um sublinhado ao passar o mouse. |

Em uma barra de ferramentas, com fundo colorido ou imagem, use `tonal` com `scheme="on-surface"`.

Para um botão com apenas ícone que permaneça sem fundo em todos os estados, como o ícone de configuração de coluna em um cabeçalho de tabela, use um [botão de ícone](/pt-br/smart/actions/icon-buttons/#estilo) com `appearance="plain"`.

### Cor e status

`scheme`, `status` • padrão `scheme="primary"` • [referência](#atributos)

Cor distingue uma ação de destaque de uma neutra. Status marca uma ação destrutiva.

:::example {id="smart-components/buttons/scheme" label="Cor" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `primary` | Ação de destaque |
| `on-surface` | Ação neutra ao lado de uma ação principal, como um botão `ghost` Cancelar ou um controle de barra de ferramentas |
| `on-surface-variant` | Botão semelhante a campo, como o botão Search localizado ao lado de campos de entrada, usando `outline` ou `tonal`. Com `default`, apresenta a mesma aparência que `on-surface`. |

`status="danger"` sobrescreve qualquer esquema com a cor vermelha de erro para ações destrutivas ou irreversíveis. Seu comportamento é, caso contrário, o mesmo de um botão regular.

### Tamanho

`size` • default `1` • [referência](#atributos)

Correlate o tamanho do botão com os campos próximos e a linha que ocupa.

:::example {id="smart-components/buttons/sizes" label="Tamanhos" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `1/3` | Colocações mais densas, como linhas e células de tabela |
| `1/2` | Barras de ferramentas e formulários compactos |
| `1` | Formulários, diálogos e painéis |
| `2` | Ação de página destacada |
| `3` | Ação principal em uma tela vazia ou tela de carregamento |

Botões e campos com o mesmo tamanho possuem a mesma altura. Alinhe os tamanhos quando colocá-los em uma linha.

### Altura

`height` • default `default` • [referência](#atributos)

Altura altera a altura do botão de forma independente das dimensões do texto e do ícone definidos pelo `size`. Utilize-o para alinhar com vizinhos mais altos ou mais baixos ou para destacar uma ação sem aumentar a suo rótulo.

:::example {id="smart-components/buttons/height" label="Altura" preview=inline}
:::

| Valor | Altura no `size="1"` | Quando usar |
|:---|:---|:---|
| `low` | 32 | Tabelas densas e barras de ferramentas |
| `default` | 40 | Mais colocação |
| `high` | 48 | Ação independente destacada |
| `highest` | 56 | Ação independente mais grande |

Os inserts laterais crescem com a altura para preservar o espaçamento entre borda e ícone. Em regiões compactas (`data-sf-density="compact"`), todos os passos deslocam-se para baixo em uma unidade. Os controles de botão baseados em classe definem a altura. O atributo `height` adiciona `sf-button--height-{value}`, conforme descrito em [Altura do botão](/pt-br/components/actions/buttons/#altura).

### Raio de canto

`radius` • [referência](#atributos)

Alinhe os cantos do botão aos controles adjacentes.

:::example {id="smart-components/buttons/radius" label="Raio de canto" preview=inline}
:::

`square` remove o arredondamento nos cantos. `rounded` dá os extremos totalmente arredondados. Sem o atributo, o botão utiliza o raio padrão do controle.

### Largura total

`full-width` • false padrão • [referência](#atributos)

Preencha a largura do contêiner e centralize o ícone e o rótulo. Utilize em uma coluna estreita, como um formulário de login, uma planilha ou um cartão móvel com botões empilhados.

:::example {id="smart-components/buttons/full-width" label="Largura total da coluna" preview=inline}
:::

A altura permanece a mesma. Sem o atributo, o botão adapta-se ao seu rótulo.

### Ícones

`icon-start`, `icon-end` • [referência](#atributos)

Um ícone antes ou depois do rótulo ajuda os usuários a identificar a ação rapidamente.

:::example {id="smart-components/buttons/icons" label="Ícones" preview=inline}
:::

| Atributo | Posição de ícone | Quando usar |
|:---|:---|:---|
| `icon-start` | Antes do rótulo | Ações reconhecíveis, como Download ou Adicionar |
| `icon-end` | Após o rótulo | Navegação ou divulgação, como Próximo ou Mais |

```html
<sf-button text="Baixar relatório" icon-start="download"></sf-button>
```

Para um único ícone, defina `icon` e escolha o lado com `icon-position`. Para fornecer uma imagem personalizada, utilize um filho com `slot="icon-start"` ou `slot="icon-end"`. Para um botão sem rótulo, veja [Botões de ícone](/pt-br/smart/actions/icon-buttons/).

### Grupo de botão

`segment` • [referência](#atributos)

Coloque ações relacionadas juntas para que o grupo seja lido como um único controle composto por várias partes.

:::example {id="smart-components/buttons/segments" label="Grupos de botão"}
:::

| Valor | Quando usar |
|:---|:---|
| `start` | Primeiro botão no grupo |
| `middle` | Qualquer botão entre o primeiro e o último |
| `end` | Últão botão no grupo |

Dê o grupo `role="group"` e um `aria-label` compartilhado. Utilize o `segment` para ações independentes. Para selecionar uma opção de um grupo, use o [controle segmentado](/pt-br/smart/actions/segmented/) com seleção integrada, suporte de teclado e evento `change`.

## Estados

O botão responde automaticamente ao foco, ao pressionamento e à passagem do ponteiro. Use atributos para definir os demais estados.

### Botão desabilitado

`disabled` • [referência](#atributos)

Um botão desabilitado indica que a ação está atualmente indisponível.

:::example {id="smart-components/buttons/state-disabled" label="Botões desativados" preview=inline}
:::

Um botão desabilitado ignora a ativação e mantém a ordem de tab. Explicar o motivo no texto adjacente.

### Carregamento

`loading` • [referência](#atributos)

Enquanto a ação executa, o botão exibe um carregador e ignora cliques repetidos.

:::example {id="smart-components/buttons/loading" label="Carregamento" preview=inline}
:::

| Botão | Posição do Spinner |
|:---|:---|
| Com um ícone | Substitui o ícone inicial, ou o ícone final, se não houver ícone inicial |
| Sem ícone | Sobre o rótulo, mantendo a largura do botão |
| [Apenas ícone](/pt-br/smart/actions/icon-buttons/) | No lugar do ícone |

O spinner escala com o botão:

:::example {id="smart-components/buttons/loading-sizes" label="Carregamento em tamanhos diferentes" preview=inline}
:::

O [spinner](/pt-br/smart/feedback/spinner/) utiliza um único arco.

### Alternar ligado e desligado

`pressed`, `text-pressed` • [referência](#atributos)

Use o botão de alternância para configurações como texto em negrito ou favoritos.

:::example {id="smart-components/buttons/toggle" label="Botões de alternância" preview=sandbox log_console=true log_open=false}
:::

`pressed` marca o botão como ligado e `pressed="false"` marca como desligado. Omita o atributo para um botão regular. A página atualiza o estado do interruptor.

Se o rótulo descreve o estado, defina `text-pressed` para que “Adicionar aos favoritos” mude para “Nos favoritos” enquanto o botão estiver ativo. O botão mantém a aparência de pressionado e o leitor de tela anuncia o novo rótulo em vez de “pressionado”.

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="Negrito"></sf-button>
<sf-button pressed="false" icon-start="star" text="Adicionar aos favoritos" text-pressed="Nos favoritos"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Alternar entre valores

`cycle`, `theme-cycle`, `value` • [referência](#atributos)

Um botão pode percorrer vários valores, retornando ao primeiro após o último. Utilize-o para velocidade de reprodução, ordem de classificação ou tema. Clique nos exemplos para registrar um evento `change`. O botão de velocidade exibe o valor atual ao lado de um ícone compartilhado. O botão de classificação utiliza um ícone distinto para cada valor.

:::example {id="smart-components/buttons/cycle" label="Botões de ciclo para velocidade e ordenação" preview=sandbox log_console=true log_open=false}
:::

O botão tema altera o tema da página. Este exemplo possui um tema escopo, portanto, a alteração se aplica apenas dentro dele.

:::example {id="smart-components/buttons/cycle-theme" label="Botão de tema" theme_switch=true log_console=true log_open=false}
:::

`cycle` é uma lista de entradas `{value, label, icon, pressed?}`. `value` identifica a entrada atual. O rótulo e o ícone indicam o valor atual, e a dica de ferramenta informa também o próximo. Uma entrada com `icon` exibe apenas o ícone, mas mantém o rótulo no nome acessível. Use ícones diferentes para valores diferentes. Sem `icon`, o rótulo aparece como texto. Use `icon-start` para compartilhar um ícone e `aria-label` para definir um prefixo do nome, como “Velocidade: 1,5×”. Defina `pressed: true` na entrada que deve aparecer pressionada. A ativação emite `change` com `{previous, value, item}`.

```html
<sf-button icon-start="speed" aria-label="Velocidade" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1,5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` percorre os temas das páginas. Com valor vazio, percorre três configurações, começando pelo oposto do tema visível e incluindo a configuração do sistema. `theme-cycle="light dark"` alternância entre claro e escuro apenas. Um botão de ciclo ignora `pressed` e `text-pressed` juntamente com `cycle`.

## Atalho do teclado

`shortcut`, `shortcut-listen` • [referência](#atributos)

Mostre o atalho no botão e defina `shortcut-listen` para permitir a ativação pelo teclado. No exemplo, pressione Alt+K (⌥ K no Mac) para acionar a busca e registrar o evento.

:::example {id="smart-components/buttons/shortcut" label="Atalhos do teclado" preview=sandbox log_console=true log_open=false}
:::

| Notação | No Mac | Em outros sistemas |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

Separe as partes com `+` e coloque a tecla no final. `mod` significa Cmd no Mac e Ctrl em outros sistemas. [Teclas do teclado](/pt-br/components/content/kbd/) exibe os contornos das teclas.

| Notação | Chaves |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | Modificadores |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Digite, Esc, Aba, Espaço, Excluir |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | Setas e navegação de página |
| `plus` | Mais chave |

Um atalho sem um modificador, como `/`, é ignorado enquanto o foco está em uma entrada.

## Usando o componente do código

Crie, configure e escute o botão em JavaScript como qualquer outro elemento.

### Ativação

Ouça o `sf-button-press` para lidar com a ativação do usuário.

| Interação | `sf-button-press` | `click` |
|:---|:---|:---|
| Clique, Insira ou Espaço no botão ou link | sim | sim |
| Um atalho `shortcut-listen` | sim | sim |
| Chamando `click()` no hospedeiro do código | falso | sim |
| Clicando em um link desabilitado | falso | sim |
| Um botão desabilitado ou carregado, ou um link de carregamento | falso | falso |

O `detail` do `sf-button-press` é um objeto vazio. Use o `onClick(handler)` para se subscrever ao `click`.

### Propriedades e métodos

As propriedades frequentemente usadas estão listadas abaixo. Cada atributo também tem uma propriedade camelCase correspondente. Veja o [referência do atributo](#atributos).

| Propriedade | Finalidade |
|:---|:---|
| `loading`, `disabled` | Indicadores de carregamento e desabilitação, cada um com o valor `true` ou `false` |
| `pressed` | `true`, `false` ou `undefined` para um botão que não é uma opção |
| `text` | Rótulo |
| `dataAttributes` | Atributos `data-*` no hospedeiro, por exemplo, mapas `data-add` para `.add` |

Veja o [referência do método](#métodos).

```js
const button = await SF.createAsync('button', {
  text: 'Exportar',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## Acessibilidade

O rótulo do botão fornece o seu nome acessível. Dê um botão apenas com ícones `aria-label` ou use o [Botões de ícone](/pt-br/smart/actions/icon-buttons/):

```html
<sf-button-icon icon="close" aria-label="Fechar"></sf-button-icon>
```

O botão interno recebe foco. A aba atinge-o e Enter ou Space o ativa. Para o focar programáticamente, chame o método host:

```js
document.querySelector('sf-button').focus();
```

Explique por que uma ação está indisponível e associe esse texto ao botão:

```html
<sf-button text="Enviar" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">Preencha o endereço para enviar.</p>
```

Um botão que abre um menu ou painel informa se ele é expandido:

```js
menuButton.expanded = true; // aria-expanded="true" no botão interno
```

As teclas visuais estão escondidas dos leitores de tela. O botão expõe o atalho através do `aria-keyshortcuts` automaticamente. Use um rótulo significativa ao lado do estilo vermelho (ver [Exclusão](#exclusão)).

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho do botão, de `1/3` (mais pequeno) a `3` (mais grande). |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | A altura do controle é independente do tamanho (decisão C27 do proprietário). O tamanho define o texto, os ícones e a escala interna. A altura seleciona o passo baixo, padrão, alto ou mais alto da escala de altura do controle responsivo. Alturas do desktop em px: 1/3: 24/28/32/40, 1/2: 28/ 32/ 40/ 48/ 48 56, 2: 40/ 48/56/68, 3: 48/56/68/ 80. Alturas do telefone: 1/3: 20/24/28/ 36, 1/2: 24/28/ 36/444, 1: 28/36/ 44/ 52, 2: 36/ 44/52/64, 3: 44/52/64/ 76. O acolchoamento lateral aumenta pela metade do aumento da altura para manter o espaçamento entre o bordo e o ícone. As regiões compactas (densidade de dados) descem um passo antes de a altura selecionar uma altura vizinha. Um valor não suportado cai de volta ao padrão com um aviso de console. |
| `appearance` | string | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | Estilo de botão: `default` (cheio), `tonal`, `outline`, `ghost` (transparente e sem bordas até passar), ou `plain`. Um botão simples encaixa o seu conteúdo e permanece transparente e sem bordas em todos os estados. Use-o como uma ação de texto de baixa enfase perto do texto ou campos. Suo rótulo usa a cor `ghost` e ganha um sublinhado semelhante a um link no passar, pressionar, focar teclado, e enquanto o menu estiver aberto. Isto corresponde ao botão ícone do estilo `plain`. O nome legado `link` significa `ghost`. Definir `href` para criar um link. Até 2027-01-01, o legado `surface` torna como `tonal` com `on-surface` e registra um aviso por página. Os botões destrutivos usam `default`, `outline`, ou `ghost`. Através de 2027-01-01, `tonal` e `surface` com `danger` tornam como `outline`. |
| `scheme` | string | `primary` | `primary`, `on-surface`, `on-surface-variant` | Família de cores do botão. `on-surface-variant` usa o preenchimento e a borda de `on-surface`, com a cor mais discreta `--sf-on-surface-variant` para o rótulo e os ícones. Use essa opção, por exemplo, em botões de busca que se parecem com campos. Até 2027-01-01, o nome anterior `secondary` funciona como `on-surface` e gera um aviso por página. O núcleo mantém `secondary` para selos, abas e segmentos. O atributo `status` tem prioridade sobre `scheme`. |
| `status` | string | vazio | vazio, `danger` | Estado do botão. Use o perigo para a exclusão, descartar ou uma ação irreversível. Usa papéis de erro vermelho e se comporta como um botão primário. O nome do estado do legado é erro. Só é suportado o perigo. Outros valores, incluindo sucesso, aviso e informações, não aplicam estilo de status e registram um aviso por página. |
| `text-position` | string | `center` | `start`, `center`, `end`, `justify` | Alinhamento do rótulo quando o botão é mais largo do que o seu conteúdo: `start`, `center` ou `end`. |
| `text` | string | vazio | — | rótulo de botão, como `Save`. |
| `segment` | string | vazio | vazio, `start`, `middle`, `end` | Posição em um grupo de flush. `start`, `middle` e `end` quadrados de cantos para os vizinhos. Omite um botão independente. |
| `icon` | string | vazio | Por exemplo, `home`, `settings`, `search`, `edit`, `check`, `close` | Ícone de botão nomeado, como `edit`. |
| `icon-start` | string | vazio | Por exemplo, `home`, `settings`, `search`, `edit`, `check`, `close` | Icona antes do rótulo, como `add`. |
| `icon-end` | string | vazio | Por exemplo, `home`, `settings`, `search`, `edit`, `check`, `close` | Icona após o rótulo, como `arrow_forward`. |
| `icon-position` | string | `start` | `start`, `end` | Posição do `icon`: `start` antes do rótulo ou `end` depois dela. |
| `radius` | string | vazio | vazio, `default`, `square`, `rounded` | Forma de canto: `square` para cantos quadrados ou `rounded` para extremidades totalmente arredondadas. |
| `full-width` | booleano | falso | — | Preencha a largura do contêiner como `full-width` no `sf-segmented`, mantendo o conteúdo centrado e a altura inalterada. Sem o atributo, o botão se encaixa no seu conteúdo. |
| `overflow` | string | `wrap` | `wrap`, `truncate` | Define como tratar rótulos que excedem a largura disponível. Aceita os mesmos valores que `overflow` em `sf-list-description`. O padrão `wrap` preserva o rótulo completo. `truncate` limita o rótulo a uma linha e acrescenta reticências quando ele atinge `max-width` ou a largura do contêiner, o que for menor. Os ícones, a seta do menu e as teclas de atalho mantêm suas dimensões. Ao passar o ponteiro ou receber foco pelo teclado, uma dica Framework exibe o rótulo completo ou o `title` do elemento hospedeiro, se houver. Essa dica substitui a dica nativa de título, e o nome acessível permanece completo. Se o rótulo couber, nenhuma dica aparece. |
| `max-width` | string | vazio | — | Com o `overflow="truncate"`, a largura máxima do botão antes da truncação. Use um comprimento CSS como rem ou vw, uma expressão `min()` ou `var(--sf-...)`. Isto substitui o `--sf-button-max-width` no botão ou um ancestral. Sem uma largura explícita, use a variável se estiver definida, caso contrário a largura do contêiner. Valores contendo `;`, `{`, `}`, `<`, `>`, `"` ou um retroslâmpago são rejeitados. |
| `loading` | booleano | falso | — | Mostra um indicador de carregamento do tamanho do ícone no lugar do ícone inicial ou, na ausência dele, do ícone final. Sem ícone, o indicador aparece sobre o rótulo e preserva o espaço dele para manter a largura do botão. O indicador usa o estilo `data-sf-spinner` da página e a cor do rótulo. Durante o carregamento, o botão mantém as cores do esquema e não permite ativação. Se também estiver desabilitado, adota a aparência desabilitada. |
| `disabled` | booleano | falso | — | Desativar o botão. |
| `native-type` | string | `button` | `button`, `submit`, `reset` | Tipo de botão nativo: `button`, `submit` ou `reset`, como em um botão regular. |
| `form` | string | vazio | — | `id` do formulário a enviar ou reiniciar. Isto permite que um botão externo, como um em um rodapé de assistente, envie o formulário. Ignorou os links. |
| `name` | string | vazio | — | Nome sob o qual o botão envia o seu `value` com o formulário. |
| `value` | string | vazio | — | Valor enviado sob o `name` quando este botão envia o formulário, como `next` ou `skip`. Para um ciclo, o valor identifica o item atual e a ativação passa para o seguinte. |
| `href` | string | vazio | — | URL de navegação. Uma URL suportada torna o botão um link regular, estilizado como um botão e permite a abertura em uma nova aba. Os formulários suportados são caminhos relativos, identificações de fragmentos, `http(s)`, `mailto` e `tel`. Outros esquemas deixam o elemento um botão. As ligações ignoram o `native-type`, `expanded` e `pressed`. Desabilitado ou carregando links não podem navegar. |
| `target` | string | vazio | — | Alvo do link, como em um link nativo. O `_blank` abre uma nova aba. Ignorou nos botões. |
| `rel` | string | vazio | — | Relação de ligação, como em um link nativo. Um link com `target="_blank"` e nenhum `rel` obtém o `noopener noreferrer` para evitar que a nova página controle o atual. Ignorou nos botões. |
| `shortcut` | string | vazio | — | Atalho de teclado no final do botão, como teclas discretas do componente kbd na cor do rótulo. Separe as palavras com +, por exemplo `mod+k` (⌘K no Mac, Ctrl K em outros sistemas), `shift+mod+p` (⇧⌘P, Ctrl Shift P), `shift+/`, `/` ou `escape`. `mod` significa Cmd nas plataformas Apple e Ctrl nas demais. Esta é a única entrada: a página não estiliza as teclas. O atalho também é gravado em `aria-keyshortcuts` do botão interno. O id de uma ação registrada em `SF.shortcuts` (`block.duplicate`) exibe as teclas dessa ação. Vazio: sem teclas. |
| `shortcut-listen` | booleano | não | — | O botão escuta o próprio atalho na página e é acionado por ele como por um clique, pelo registro único da página (`SF.shortcuts`): de dois botões com o mesmo atalho, só o mais recente entre os que podem ser acionados responde. Um atalho que digita um caractere não é ouvido enquanto o foco está em um campo editável; um id de ação é exibido, mas não escutado. |
| `shrink` | string | `none` | `none`, `icon` | Define como o botão libera espaço quando a barra que o contém solicita. `icon` o reduz a um botão quadrado `ghost`, com apenas um ícone e a mesma altura do original. Ele conserva o nome acessível (o rótulo, salvo se `aria-label` o substituir), `aria-keyshortcuts` e uma dica Framework com o rótulo e o atalho, como “Buscar ⌘K”. `none` impede essa redução. Um `sf-header-site` com `collapse="auto"` solicita a redução pelo estado `data-shrunk` do elemento hospedeiro antes de recolher a navegação. É necessário ter um ícone. |
| `expanded` | booleano | falso | — | Se um painel ou menu controlado pelo botão está aberto. `true` anuncia expandido e `false` desmoronou. Sem o atributo, nenhum estado expandido é anunciado. |
| `pressed` | booleano | falso | — | Comuta o estado, exposto como `aria-pressed` no botão interno. Um controle `outline` ou `ghost` com pressão neutra usa o preenchimento do `primary-container` e a sua cor correspondente, com um ícone preenchido. O estilo delineado mantém a sua borda. O Ghost não tem nenhum. Um botão preenchido (`default`) de qualquer esquema usa esse esquema é o passo pressionado, a cor e um ícone preenchido. Outros estilos mantêm a aparência com o `aria-pressed` e registram um aviso de que o estilo não é adequado para uma comutação. Use `sf-segmented` para escolher uma entre várias opções. O `pressed="false"` significa desativar. Sem o atributo não há nenhum estado de comutação a anunciar. |
| `text-pressed` | string | vazio | — | Rótulo exibido enquanto o botão estiver ativado, como “Nos favoritos” no lugar de “Adicionar aos favoritos”. Quando fornecido, o rótulo comunica o estado. |
| `theme-cycle` | string | vazio | — | Alternância de tema integrada. Cada ativação avança para o tema seguinte. Um atributo vazio percorre três configurações nesta ordem: o tema oposto ao visível, o outro tema e, por fim, a preferência do sistema (D11d). `"light dark"` alterna entre claro e escuro. O controle usa os ícones `contrast`, `light_mode` e `dark_mode` e mensagens localizadas como “Tema: claro. Clique para mudar para escuro”. Tem precedência sobre `cycle`. |
| `split` | booleano | falso | — | Quando há um menu, divide o controle entre a ação principal com rótulo (press) e uma seta quadrada da mesma altura, chamada “Mais opções: &lt;rótulo>”. A seta abre o menu abaixo dela, alinhado ao fim. Há duas paradas de Tab. Com foco na seta, Enter, Espaço e Seta para baixo abrem o menu no primeiro item; Seta para cima abre no último. Esc fecha o menu e devolve o foco à seta. Os cantos internos são retos e a divisória tem 1 px. Esse modo é compatível com o botão principal padrão e o botão comum com contorno. Para outros estilos ou ações destrutivas, o componente exibe um botão de menu simples e registra um aviso no console. Não repita a ação principal no menu. Sem itens de menu, o controle é um botão comum. |
| `aria-label` | string | vazio | — | Nome acessível, necessário para um botão sem rótulo. |
| `cycle` | lista | `[]` | Por exemplo `[{"value":"off","label":"off","icon":"repeat"},{"value":"all","label":"all tracks","icon":"repeat","pressed":true},{"value":"one","label":"one track","icon":"repeat_one","pressed":true}]` | Percorre as entradas `{value, label, icon, pressed?}` (D11d). `value` identifica a entrada atual. O nome acessível e o ícone descrevem o valor atual, por exemplo “Velocidade: 1,5×”. A dica mostra também o próximo valor. A ativação anuncia o novo valor sem interromper a leitura e emite `change` com `{previous, value, item}`. Se o ciclo estiver combinado com `pressed` ou `text-pressed`, o componente ignora esses atributos e registra um aviso. |
| `menu` | lista | `[]` | — | Itens do menu no formato de `sf-menu-context`: `{id, text, icon?, caption?, shortcut?, disabled?, status?}`, além de separadores e títulos. Quando se usa apenas `menu`, acionar o botão abre o menu em vez de emitir `press`. O botão expõe `aria-haspopup="menu"` e `aria-expanded` e mostra `expand_more` no fim, salvo se `icon-end` estiver definido. Selecionar um item emite `select {id, entry}`. O componente ignora `menu` com `href` ou um ciclo e registra um aviso no console. |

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
| `sf-button-press` | objeto vazio | Ativação por clique, Ingresso ou Espaço no botão ou link, ou uma tecla do `shortcut-listen`. Não emitida enquanto desativada ou carregada. |
| `change` | `{ previous: string, value: string, item: object\|null }` | Um botão de ciclo (`cycle` ou `theme-cycle`) avançou após ser acionado pelo usuário. O evento é emitido no elemento após `press` e se propaga pelo DOM. No ciclo de temas, ele ocorre depois de aplicar o tema. Botões comuns não emitem esse evento. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | O usuário selecionou um item do menu de um botão com menu ou de um botão dividido. O menu fecha e o foco volta ao acionador. O evento é emitido no componente, propaga-se pelo DOM e atravessa o limite do shadow DOM. O evento sf-menu-context-select do próprio menu permanece dentro do componente. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-button>`, contrato `smart.button` versão `1.20.0` |
| Distribuição | Framework release `ui-87018fb0417e` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Seu comportamento foi documentado e testado no cenário próprio do componente. A integração em produtos ainda precisa ser verificada. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um botão. Forneça um rótulo ou `aria-label` sempre que possível. Teclas de navegação: `Tab`, `Enter`, `Space`, `↓`, `↑`, e `Esc`. |
| [Documento de layout](/pt-br/guide/layouts/building/smart-component/#contrato-declarativo) | Nodo `smart.button`. As propriedades são os atributos listados acima, exceto `root-class`, `root-style`, `cycle` e `menu`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| Regra de classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### Notas do desenvolvedor

**Atributos de dados.** O host encaminha os atributos `data-*` para o botão interno, que possui dimensões, foco e ativação. Um atributo removido apenas do botão interno retorna no próximo render. Use o `removeHostDataAttribute` para removê-lo.

```js
const inner = panel.querySelector('[data-action="save"]'); // botão interno
const tag = inner.closest('sf-button');                    // o próprio elemento
tag.dataAttributes.action;                                 // 'save'
```

**Valor do botão.** A propriedade `value` do elemento hospedeiro contém um objeto com as configurações do botão. O envio do formulário usa o atributo `value`.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — enviado com o formulário
```

**Outros atributos.** Os atributos fora da referência, tais como `title` e `aria-describedby`, são copiados para o botão interno. Os atributos documentados, `class`, `style`, `id` e `slot` permanecem no hospedeiro.

## Veja também

- [Botões de ícone](/pt-br/smart/actions/icon-buttons/) para uma ação apenas com ícones.
- [Controle segmentado](/pt-br/smart/actions/segmented/) para escolher uma opção entre botões ou segmentos.
- [Botões baseados em classes](/pt-br/components/actions/buttons/) para o mesmo controle em marcação estática.
- [Indicador giratório](/pt-br/smart/feedback/spinner/) para o estilo de spinner da página.
- [Teclas do teclado](/pt-br/components/content/kbd/) para teclados de atalho.
- Receitas: [Cartões de seleção](/pt-br/recipes/find/choice-cards/), [Seleção de linhas e ações em lote](/pt-br/recipes/remove/bulk-actions/), [Cartão de registro](/pt-br/recipes/edit/record-card/), [Cópia](/pt-br/recipes/notify/copy/), [Infértil de uma lista](/pt-br/recipes/find/list-bottom/), [Dialog com um formulário](/pt-br/recipes/edit/dialog-form/), [Confirmar](/pt-br/recipes/edit/checkout/), [Cores e temas da marca](/pt-br/recipes/edit/brand-theme/), [Barra de ferramentas da lista](/pt-br/recipes/find/list-toolbar/), [Começando](/pt-br/recipes/progress/onboarding-checklist/), [Primeira pintura](/pt-br/recipes/progress/first-paint/), [Seções e promoções de heróis](/pt-br/recipes/decorate/hero-and-promo/), [Estado vazio e primeira ação](/pt-br/recipes/progress/empty-state/), [Salvar e enviar erros](/pt-br/recipes/edit/save-and-errors/), [Lista de registros](/pt-br/recipes/find/resource-list/), [Lista de notificações](/pt-br/recipes/notify/notifications/), [Exclusão](/pt-br/recipes/remove/delete/), [Filtros em um drawer](/pt-br/recipes/find/filter-drawer/), e [Formulário de configurações](/pt-br/recipes/edit/settings-form/).
