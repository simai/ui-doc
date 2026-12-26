---
title: "Configurações"
description: "Reúna interruptores, opções e controles deslizantes em um painel compacto ao lado de um botão ou no fluxo da página."
---

# Configurações

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

Use um painel dedicado para escolhas alteradas no próprio local: tema e tamanho de texto do leitor, densidade da tabela ou sons do chat. As configurações são entradas de dados que mantêm os próprios valores. A página aplica o resultado, como o tema escuro ou a tabela compacta. Para apenas uma ou duas configurações junto a comandos, use linhas com valores em [Menu de contexto](/pt-br/smart/navigation/context-menu/).

## Exemplo

:::example {id="smart-components/settings/overview" label="Configurações" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Marcação

Forneça uma lista `items` através de um bloco JSON renderizado no servidor dentro do elemento ou na propriedade `settings.items = [...]`. Coloque o botão de ativação dentro do elemento sem o atributo `slot`.

```html
<sf-settings look="drill" label="Preferências de leitura">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="Preferências de leitura"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "Tema", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "Usar tema do sistema", "icon": "computer"},
        {"id": "light", "text": "Claro", "icon": "light_mode"},
        {"id": "dark", "text": "Escuro", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "Áudio", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

O campo `type` determina a linha.

| `type` | Linha | `value` |
|:---|:---|:---|
| `switch` | Marcar e trocar | `true` ou `false` |
| `choice` | Etiqueta e `options: [{id, text, icon?}]` | Opção selecionada `id` |
| `range` | Etiqueta, deslizante e número. Suporta `min`, `max`, `step` e `unit`. | número |
| `color` | Relógio de cores atual e nome. Abre tons de paleta e cor personalizada. Suporta `options` e `custom`. | Nome da sombra (`blue`) ou `#rrggbb` |
| `heading` | Título da Seção | — |
| `separator` | Divididor | — |
| `group` | Configurações em `items` sob um título `text` | — |

Cada configuração tem um `id` para eventos e métodos, `text`, e opcional `icon`, `caption` (uma segunda linha) e `disabled`. O valor vive na configuração em si. Leia todos os valores atuais através do `values` como um mapa como o `{theme: 'dark', font: 'm', sound: true}`.

O componente usa o [Menu de contexto](/pt-br/smart/navigation/context-menu/) para suas linhas, switches, escolhas, deslizadores e comportamento do teclado. As variáveis públicas do menu se aplicam ao painel.

## Variantes

### Aparência

`look` • padrão `drill` • [referência do atributo](#atributos)

Use o `look` para definir as mesmas configurações de duas maneiras, ou escolha o `panel` para um painel de configurações de lista dedicada. O nome `tiles` anterior é aceito como `drill` até 1 de Janeiro de 2027. Seus interruptores são renderizados como linhas.

#### Navegação de perfuração

O estilo padrão mostra o valor atual abaixo de cada rótulo e uma seta no final. Pressione uma linha para abrir as suas opções no mesmo painel com uma ação de trás. Opções preencha a largura do painel. Uma preenchimento suave marca a opção selecionada sem marcar. Muda de linha. Use este layout para várias ou longas escolhas, como tema, idioma ou tamanho de texto.

:::example {id="smart-components/settings/drill" label="Navegação por níveis" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Layout de linhas

A etiqueta inicia a linha e o controle termina com ela. As opções curtas, um interruptor ou um deslizante permanecem visíveis sem abrir um nível mais profundo. Use este layout para apresentação de tabelas ou listas.

:::example {id="smart-components/settings/rows" label="Linhas" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Painel de configurações da lista

`look`, `apply`, `search` • [referência do atributo](#atributos)

Use o `look="panel"` para filtros, colunas e encomendas em uma lista ou tabela. Coloque o seu gatilho dentro do `sf-settings`. O painel abre abaixo do botão acima da página, ou como uma folha inferior nos telefones.

- **Seções ou abas.** Grupos (`type: 'group'`) formam seções em uma área de percurso. Se o painel tiver pesquisa e um grupo contenha uma lista de campos, os grupos se tornam abas.
- **Lista de campos.** Use o `type: 'fields'` para uma longa lista de verificação, como colunas da tabela. Um campo assinalado mostra uma marca de preenchimento e rastreamento do tema leve. Com o `sortable`, reordene usando o manequim principal ou o `Alt` e as teclas de seta. Com o `pinnable`, os campos de pins para o topo.
- **Pesquisa.** Use o `search` para um campo acima das linhas que filtram enquanto digita. Considere-o para dez ou mais linhas.
- **Aplicando alterações.** Com o `apply="instant"` (por padrão), as alterações aplicam-se imediatamente e o rodapé oferece Reset. Com o `apply="button"`, as alterações permanecem no painel até Aplicar (N), como com um filtro. Fechar sem aplicar as elimina.

:::example {id="smart-components/settings/panel" label="Filtro e colunas" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="Filtrar">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtrar"></sf-button>
</sf-settings>
```

### Tamanho

`size` • padrão `1` • [referência do atributo](#atributos)

Nível da escala de tamanhos do menu: `1` (padrão) gera linhas de 40 px, e `1/2`, de 32 px. Uma tela densa é definida pela região (veja "Densidade" abaixo), não pelo `size`. A largura do painel não depende do tamanho.

:::example {id="smart-components/settings/sizes" label="Tamanhos 1/2 e 1" preview=sandbox}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), as linhas do painel recuam um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/settings/density" label="Normal e compacta" preview=inline}
:::

## Estados

### Desativado

Defina o `disabled` em uma opção para desativar a sua linha. As teclas de seta não funcionam e seu valor permanece inalterado. Em uma opção de escolha, o `disabled` afeta apenas essa opção.

:::example {id="smart-components/settings/state-disabled" label="Desativado" preview=sandbox}
:::

## Comportamento

### Ao lado de um botão ou inline

Com um disparador, o painel abre acima da página. Forneça o botão como conteúdo não encaixado (o slot `trigger`) ou use `for` com um ou mais IDs de elementos de página separados por espaço. O painel abre abaixo do seu botão na camada superior da página, livre de clipping de contêiner de rolagem. `Escape` ou clique fora fecha-o e restaura o foco no botão.

```html
<sf-button id="table-view-settings" icon-start="tune" text="Aparência"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="Visualização da tabela">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="Botão" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

Sem um botão ou `for`, o painel permanece aberto no fluxo da página, como em uma barra lateral ou em uma página de configurações.

### Tema e cor

`type: color` • [referência do atributo](#atributos)

Coloque o tema e a cor de destaque em um mesmo menu compacto. A linha de cores começa com a variação atual e exibe o nome da cor abaixo do rótulo. Abra para ver dez variações de paleta e Cor personalizada. Essa ação fecha o menu e abre [Cor](/pt-br/smart/forms/color/) na sua vista personalizada. Seu valor é o nome de uma tons (`blue`) ou cor personalizada (`#00838f`). Defina `options` para uma paleta personalizada ou `custom: false` para remover a cor personalizada.

O menu contém valores. A página aplica o tema com `theme-light` ou `theme-dark` na sua região e aplica a paleta gerada pelo `SF.ThemePalette`. Veja a guia JavaScript.

:::example {id="smart-components/settings/theme-color" label="Tema e cor em um menu de configurações" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### Largura

Os três layouts têm uma largura padrão de 280 px. As etiquetas longas enrolam-se em uma segunda linha. Valores longos mostram reticências com o texto completo em uma dica de ferramenta. Defina o `--sf-context-menu-inline-size` para alterar a largura.

:::example {id="smart-components/settings/long" label="Nomes e valores longos" preview=sandbox}
:::

### Telefone e área de trabalho

`device` • padrão `auto` • [referência do atributo](#atributos)

Use o `devices: ['phone']` ou `devices: ['desktop']` em um item, opção de escolha ou campo para mostrar apenas no layout. Os itens ocultos retêm os seus valores em `values`, resets e `remember`. O menu usa o `phone` abaixo de 600 px do espaço disponível no contêiner de tamanho mais próximo, ou a página se não existir, e o `desktop` em 600 px ou acima. Veja o [Telas de toque](/pt-br/guide/size-and-type/touch-screens/). Um host pode especificar `device="phone"` ou `device="desktop"` explicitamente.

Use uma lista de campos com `phoneSwitch: true` para colunas de desktop e telefone. O checkbox controla a visibilidade no desktop. Um interruptor separado "No telefone" controla o valor `phone`. Ambos compartilham a mesma ordem. O valor da opção se torna `[{id, checked, pinned, phone}]`. Uma opção com `phoneSwitch: false`, como uma coluna de sistema, reserva o espaço do interruptor, mas omite o interruptor. Seu alvo para toque tem 44 px em um touchscreen.

:::example {id="smart-components/settings/phone-columns" label="Colunas no computador e no celular" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: 'Colunas', items: [{
  id: 'columns', type: 'fields', text: 'Colunas', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: 'Pedido', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: 'Cliente', checked: true, phone: true},
    {id: 'manager', text: 'Gerente', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'Texto em uma linha', value: false, devices: ['desktop']}];
```

### Mudança de valor

Uma mudança de usuário emite primeiro um pedido, depois uma notificação.

| Evento | Quando ele dispara |
|:---|:---|
| `sf-settings-change` | Um usuário solicita uma alteração antes de o valor ser escrito. Cancelável. `{id, value, previous, item}` |
| `sf-settings-changed` | O valor é escrito e mostrado. `{id, value, previous, item}` |
| `sf-settings-reset` | Um usuário solicita os valores originalmente declarados. Cancelável. |

Aplicar a configuração em resposta ao `sf-settings-changed`. Para aprovação do servidor, cancele o `sf-settings-change` e ligue para o `setValue` quando o servidor aceitar. Até então, a linha mostra o seu valor anterior. Os eventos internos do menu permanecem dentro do componente.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

O servidor de exemplo aceita todas as alterações, exceto a habilitação de notificações push. Esse desligue permanece desligado.

:::example {id="smart-components/settings/server" label="Servidor" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Métodos

| Método | Descrição | Resultado |
|:---|:---|:---|
| `setValue(id, value)` | Escreva uma configuração sem emitir eventos. | `applied`, ou `refused` com `not-found` ou `invalid` |
| `setAll(values)` | Escreva um mapa `{id: value}` sem emitir eventos, por exemplo quando restaurar preferências. | `{outcome: 'applied', count}`, ou `refused` com `not-found` se nenhum ID corresponder |
| `show(id)` | Abra o popup, faça a simulação para baixo na configuração no modo `drill` e foque-o. | `applied`, `refused` com `not-found`, `unavailable` com `no-trigger`, ou `cancelled` se a abertura foi cancelada |
| `reset()` | Solicite o `sf-settings-reset`, restaure os valores declarados e emite o `sf-settings-changed` para cada configuração alterada. | `{outcome: 'applied', count}` ou `cancelled` |

Os valores declarados são os fornecidos originalmente na `items` pela página.

:::example {id="smart-components/settings/api" label="Métodos" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Como salvar o idioma selecionado

Use o `remember="<name>"` para salvar valores em `sf-settings/<name>` no `SF.Preferences`. O navegador armazena-os em `localStorage` no `sf-pref:sf-settings/<name>`. Um host de preferências de usuário registrado no `SF.Preferences.useHost` também os recebe. Os valores são escritos após cada alteração e restaurados antes da primeira pintura sem flash ou eventos. Leia o `values` depois que o elemento é definido.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

Altere uma configuração e selecione Redibujar. Um novo elemento com os mesmos valores padrão declarados mostra os valores salvos.

:::example {id="smart-components/settings/remember" label="Valores" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Acessibilidade

- O painel é um menu nomeado `label`, que por padrão exibe a localização "Configurações". Os interruptores usam `menuitemcheckbox`, as opções `menuitemradio` e os deslizantes `slider`.
- O gatilho recebe `aria-haspopup="menu"` e `aria-expanded`. Abrir o popup concentra a primeira linha. O fechamento restaura o foco no botão. Os painéis inline deixam o foco no lugar.
- `↓` e `↑` se mover entre as linhas. `Home` e `End` alcançar o primeiro e último. `Enter` e `Space` comutar, selecionar uma opção ou abrir opções em `drill`. `→` entra em um nível. `←` e `Escape` subir. No nível superior `Escape` fecha a popup. Em um deslizador, `←` e `→` ajustam por um passo. `Tab` sai do painel e fecha uma popup.
- Dê um acionamento apenas de ícones um `aria-label`, como nos exemplos.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `look` | string | `drill` | `drill`, `rows`, `panel` | O arranjo. brow: o valor atual sob o nome e um chevron, as opções abrem no mesmo painel com uma volta. linhas: o nome no início, o controle no final -- opções silenciosas, um interruptor, um deslizante; uma escolha cujas opções não se encaixam ao lado do seu nome torna-se uma linha de browboard por si só, o valor sob o nome e as opções um nível mais profundo. painel: uma configuração da vista de uma lista em um painel próprio -- os grupos como seções em um rolo, ou como abas quando o painel tem uma pesquisa e um grupo tem uma lista de campos; um campo assinalado é a luz do tema preencher com uma verificação no final da linha, uma escolha de uma única a preencher; uma janela sobre a página, uma folha inferior em um telefone. os cartões são um nome antigo de browboard até 2027-01-01 (C176 (5)): seus interruptores são linhas, e uma página que pede notas de |
| `apply` | string | `instant` | `instant`, `button` | No modo painel, o instantâneo aplica cada alteração imediatamente, emitindo alterações e oferecendo a opção Reset no pé de página. O botão mantém as alterações pendentes até Aplicar (N), emite os eventos e fecha. N contagem dos campos assinalados e interruptores habilitados. Reset restaura os valores declarados no painel, e fechamento das alterações não aplicadas. Outros layouts aplicam-se imediatamente. |
| `search` | booleano | não | — | Uma pesquisa sobre as linhas do painel (C106 (7), C30 R071: uma configuração, nunca pelo número de linhas; os documentos aconselham-no a partir de dez linhas: um cabeçalho sobre o corpo; as linhas são filtradas como o campo é digitado em -- nenhum caso, variantes de e tratadas iguais, no texto, legenda e palavras-chave de uma linha. Com ele, um grupo que contém uma lista de campos faz com que as páginas dos grupos. A partir do campo entra nas linhas |
| `size` | string | `1` | `1/2`, `1` | Nível da escala do menu. As linhas têm 40 px no tamanho 1 (padrão no site e na documentação) e 32 px no tamanho 1/2. A densidade compacta é definida na região com `data-sf-density="compact"`. Uma linha que exibe o valor abaixo do nome cresce para acomodá-lo. |
| `for` | string | vazio | — | O id de um elemento de página, ou vários separados por espaços, que abre o painel quando pressionado; a fenda do gatilho é o contrário. Sem nenhum dos painéis está aberto no fluxo da página |
| `remember` | string | vazio | — | Armazene o objeto de configuração completo após cada alteração e restaure-o antes da primeira pintura. A tecla de preferência é `sf-settings/<name>` e a tecla do navegador é `sf-pref:sf-settings/<name>`. O hospedeiro também recebe preferências do usuário. O formato público JSON mapeia cada ID ao seu valor: booleano, ID de escolha, número, nome da sombra ou cor hexadela, ou uma lista de campos ordenada de `[{id, checked, pinned}]`. Antes da primeira pintura, o site pode chamar o leitor principal `sfPreference('sf-settings/<name>')` (PREPAINT_ READER em `core/js/preferences.js`) para ler o mesmo objeto ou nulo. |
| `device` | string | `auto` | `auto`, `phone`, `desktop` | O layout dos itens é mostrado para (estudo S- A; `SF.device`) do núcleo: auto mide o lugar do elemento -- o seu tamanho mais próximo, caso contrário a página -- e é o telefone abaixo de 600 px, desktop a partir de 600; telefone ou desktop é a palavra de um hospedeiro (um hospedeiro que já conhece seu layout). Um item com dispositivos é mostrado apenas nos layouts que ele nomeia |
| `label` | string | — | — | Nome acessível do painel. O padrão é a tradução de “Configurações” para o idioma atual. |
| `apply-count` | número | — | — | Sobressai N no Aplicar (N) com um inteiro não negativo quando a página conta condições fora do painel. Caso contrário, o painel conta os campos assinalados e ativa os interruptores. |
| `close-label` | string | — | — | Nome do botão de fechar das janelas flutuantes e dos painéis em `sf-modal`, `sf-drawer` ou `<dialog>` que não tenham um botão próprio. O padrão é “Fechar” no idioma atual. |
| `reset-label` | string | — | — | Texto do botão de redefinição no rodapé. O padrão é “Redefinir” no idioma atual. |
| `search-placeholder` | string | — | — | Texto de instrução e nome acessível da busca. O padrão é “Buscar” no idioma atual. |
| `empty-text` | string | — | — | O que o painel diz quando a busca não encontrar nenhum registro; "Nenhum resultado" / "Nada encontrado" na linguagem da página quando não definido |
| `pin-label` | string | — | — | Dica e prefixo do nome acessível do botão que fixa uma linha, como “Fixar: data de vencimento”. Por padrão, o componente usa a tradução de “Fixar” para o idioma atual. |
| `unpin-label` | string | — | — | Nome da ação que solta uma linha fixada. O padrão é “Desafixar” no idioma atual. |
| `move-label` | string | — | — | Instruções de teclado para listas reordenáveis. O texto padrão orienta a usar Alt com as setas para cima e para baixo. |
| `items` | array | `[]` | — | Cada configuração tem seu próprio valor. Interruptores aceitam um booleano. Controles de seleção usam o ID da opção e uma lista de opções com `id`, `text` e, opcionalmente, `icon` e `swatch`. `swatch` aceita uma cor CSS ou um par `{light, dark}`. Uma cor válida aparece como um círculo antes do rótulo em qualquer apresentação e tem prioridade sobre o ícone. Cores inválidas são ignoradas. Controles de intervalo aceitam `min`, `max`, `step` e `unit`. Cores aceitam o nome de um tom ou `#rrggbb`. A paleta padrão tem dez tons. Use `options` para alterá-la, `custom: false` para desativar a cor personalizada ou abra `sf-input-color` no modo de cor personalizada. Títulos aceitam `text`, separadores dividem linhas e grupos aceitam `text` e `items`. As configurações aceitam `icon`, `caption` e `disabled`. Opções também podem ser desabilitadas. O componente ignora o sinalizador legado `tile`. Forneça os dados pela propriedade ou como JSON gerado no servidor. No modo de painel, listas de campos aceitam opções com `id`, `text`, `checked`, `pinned` e `disabled`. Com `sortable`, o usuário pode reordenar os campos pela alça ou com Alt e as setas. Com `pinnable`, os campos fixados vêm primeiro. O valor é a lista ordenada `[{id, checked, pinned}]`. Nos modelos de filtros salvos, opções de escolha também admitem reordenação e fixação. O preenchimento destaca a seleção, com a alça no início e o botão de fixar no fim. O valor continua sendo o ID selecionado. `arrange` e `arranged` informam a ordem em `[{id, pinned}]`. Use `sortable: false` ou `pinnable: false` nas opções fixas para manter a posição e reservar o espaço da alça ou do botão. Itens, filhos de grupos e opções de campos ou de escolha aceitam `devices: ["phone"]` ou `["desktop"]`. O componente consulta `SF.device` e oculta essas opções nos demais layouts, preservando seus valores. Com `phoneSwitch: true`, cada campo ganha a opção “No celular” e o valor passa a `[{id, checked, pinned, phone}]`. Uma opção com `phoneSwitch: false` apenas reserva esse espaço. |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `setValue(args: object)` | objeto | Escreve o valor de uma configuração no seu item: a resposta da página a uma alteração cancelada, ou um valor restaurado na carga. Não levanta nada. Recusa com o não encontrado quando nenhum item carrega o identidade, com inválido quando o item não pode segurar o valor |
| `setAll(args: object)` | objeto | Escrever um mapa de valores -- {id: valor} -- nos itens que carregam esses ids: um painel restaurado do armazenamento em uma chamada. Não levanta nada. Recusado com não encontrado quando nenhum id do mapa é um item |
| `show(args: object\|string)` | `Promise<object>` | Vai direto para uma configuração: um popup abre contra o seu gatilho, o olhar de broca abre os níveis para baixo para ele, e o foco vai para a sua linha. Rejeitado com não encontrado quando nenhum item carrega o id; indisponível com nenhum- gatilho para um popup cujo gatilho não está na página; cancelado quando o menu foi cancelado |
| `reset()` | objeto | Recoloca os valores declarados -- os valores que os itens foram carregados quando a página lhes deu -- após pedir a reset; a mudança sai uma vez para cada configuração que se moveu. Um ouvinte que cancela a reset mantém os valores atuais |
| `open(args?: object)` | `Promise<object>` | A janela do painel de visualização abre-se contra o seu primeiro gatilho, à medida que a pressão do gatilho o abre, na aba dada pelo seu índice quando os grupos são páginas (um painel aberto se volta para essa página). Recusado com não- popup para outro olhar ou um painel no fluxo da página; indisponível com nenhum- gatilho quando o gatilho não está na página; cancelado quando a página cancela abrir |
| `close()` | objeto | Fecha a popup aberta do painel como um script (feche com a raciocínio api, cancelável); o que é mantido em suspenso um rascunho de aplique="botão". Rejeitou-se com não aberto quando não está aberto; cancelado quando a página fecha |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | Uma pessoa pede que altere uma configuração: o pedido, enviado antes de o valor ser escrito. Cancelado, nada muda e a linha mantém o valor que tinha até que a página responda com o setValue |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | O fato: o valor está escrito no seu item, a linha mostra e lembra-se dele. A página aplica a configuração aqui. reset levanta-o uma vez para cada configuração que moveu; setValue e setAll não levanta nada |
| `sf-settings-reset` | objeto vazio | Os valores declarados são solicitados de volta (a ação de reset): o pedido. Cancelado, os valores atuais permanecem |
| `sf-settings-open` | objeto vazio | Um painel popup de aparência="panel" exige abrir (seu gatilho, mostrar): a solicitação, enviada antes de ser desenhado. Se cancelado, permanece fechado. Os outros tipos abrem seu menu interno sf-menu-context, que envia sua própria abertura |
| `sf-settings-opened` | objeto vazio | O painel popup do look="panel" é aberto e desenhado |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | O painel popup de look="panel" exige que seja fechado: tecla Escape, fora (ao pressionar fora), fechar (botão de fechar, reativar o disparador) ou API (Aplicar, tab para fora, script); quando não salvo, indica um rascunho do aplicar="botão" que moveu algo. Cancelado, permanece aberto. Um painel em fluxo dentro da janela de uma página exige que também seja fechado quando o botão de fechar é pressionado (motivo: fechar, C438 (1)); não cancelado, a janela é fechada por sua própria ação de fechar. |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | O painel popup do look="panel" está fechado; para um painel na janela de uma página, a janela concordou em fechar pelo seu botão de fechamento (razão fechar) |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | Um usuário solicita uma mudança de reordem ou de pin para uma escolha sortável ou pinnável em um painel, como modelos de filtro. Cancele antes de escrever para manter a ordem. No modo botão o evento dispara no Aplicar. Para os campos lista a ordem faz parte do valor e usa a alteração e, em vez disso, a alteração. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | O fato: a nova ordem da escolha é escrita nas suas opções e as linhas mostram-na; lembre-se de manter apenas os valores (a opção escolhida), não a ordem |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-settings>`, contrato `smart.settings` versão `1.13.4` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Menú nomeado com uma parada de Aba. Setas, Casa e Fim se movem entre linhas. Digite ou Space comuta, selecione ou abra uma lista ninhada. Entra à direita e retorna Esca ou esquerda. Ajuste os deslizadores esquerdo e direito. No topo, Esca fecha o painel e restaura o foco no gatilho. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## Veja também

- O [Menu de contexto](/pt-br/smart/navigation/context-menu/) fornece o painel subjacente e as linhas de valor para menus que também contêm comandos.
- O [Seletor de idioma](/pt-br/smart/navigation/language/) fornece um controle de linguagem do site separado.
- O [Botões de ícone](/pt-br/smart/actions/icon-buttons/) pode abrir o painel.
- Recipe: [Barra de ferramentas da lista](/pt-br/recipes/find/list-toolbar/)
