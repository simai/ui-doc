---
title: "Caixa de diálogo modal"
description: "Apresente uma tarefa em uma caixa de diálogo sobre a página e devolva o foco ao usuário quando ele a fechar."
profile: reference
---

# Caixa de diálogo modal

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.4]{variant=outline scheme=on-surface size=1/2}

O diálogo modal apresenta uma tarefa única, limitada, como confirmar uma ação, preencher um formulário curto ou visualizar detalhes. Enquanto estiver aberto, a página subjacente fica indisponível e o foco permanece no diálogo. Ao fechá-lo, o foco é retornado à localização anterior. A aplicação fornece os dados e define o que as ações fazem. Utilize uma página separada para um fluxo longo e independente.

O [dialogo modal baseado em classe](/pt-br/components/overlays-media/modal/) fornece o mesmo componente através de um script que o constrói a partir de parâmetros sem tag `<sf-modal>`.

## Exemplo

:::example {id="components/modal/smart-overview" label="Resultado"}
:::

## Marcação

Dê ao diálogo um `modal-id`, um cabeçalho e conteúdo em slots. Um botão pode abri-lo sem código personalizado.

```html
<button type="button" data-sf-modal-open="confirm">Excluir</button>
<sf-modal modal-id="confirm" heading="Excluir projeto?" size="question">
  <p slot="content">O projeto será excluído sem possibilidade de restauração.</p>
  <button slot="footer" type="button" data-sf-modal-close>Cancelar</button>
</sf-modal>
```

Defina o controle de abertura `data-sf-modal-open` para o diálogo `modal-id`. Dentro do diálogo, os botões utilizam `data-sf-modal-close` para fechar essa instância. Forneça conteúdo através dos slots `header`, `content` e `footer`. Defina `heading` para o título padrão. As ações no rodapé iniciam no início da linha, com a ação principal primeiro, seguidas pelas demais ações e, por fim, o Cancelar de baixa prioridade. Forneça uma ação separada, como imprimir ou excluir um registro, usando `data-apart` para colocá-la no final. Nos dispositivos móveis, as ações dividem a linha igualmente, com a ação principal primeiro. Defina o espaçamento com `--sf-modal-footer-gap` (padrão `--sf-space-1/3`). Uma utilidade em `footer-class` pode sobrescrever essa disposição.

## Variantes

### Posicionamento

`position` • default `center` • [referência](#atributos)

Coloque o diálogo no centro (`center`) ou no topo (`top`). Use um [drawer](/pt-br/smart/overlays/drawer/) para um painel que desliza a partir de um lado, incluindo uma folha no fundo.

:::example {id="components/modal/smart-positions" label="Centro e topo"}
:::

### Tamanho

`size` • default `form` • [referência](#atributos)

Escolha o tamanho para a tarefa: `question` para uma pergunta simples, `form` para um formulário com até cinco a sete campos, `wide` para uma tabela, comparação ou texto longo, e `full` para preencher a tela. Um `width` explícito sobrescreve o tamanho nomeado. Em celulares, diálogos centralizados até o tamanho `form` se tornam folhas no fundo com largura total. Um diálogo `wide` ou um formulário com mais de três campos preenche a tela.

:::example {id="components/modal/smart-sizes" label="Pergunta, formulário e diálogos amplos"}
:::

### Fundo

`overlay-preset="default"` aplica dimming consistente. O preset `focus` também desfoca o fundo. Reservar `fullscreen` para uma tarefa limitada que exige a tela inteira.

:::example {id="components/modal/smart-overlay" label="Resultado"}
:::

### Diálogo no fluxo da página

`display="inline"` mantém a superfície no fluxo normal da página. Ele não cria uma camada separada, bloqueia a página, retém o foco ou restaura o foco.

Um diálogo inline aparece imediatamente sem `open`. Chame `close()` para removê-lo da página e `open()` para restaurá-lo no local. Use `toggle()` para alternar entre esses estados. O botão de fechamento próprio também encerra o diálogo se estiver exibido. O exemplo omite `open`.

:::example {id="components/modal/smart-inline" label="Resultado"}
:::

## Estados

### Minimizado

Adicione `minimizable` para mostrar uma ação de minimização. A instância minimizada permanece aberta, mas já não apresenta uma camada interativa visível. Forneça um botão externo com `data-sf-modal-show` para restaurá-la, já que seu conteúdo é inacessível enquanto estiver minimizada.

:::example {id="components/modal/smart-minimized" label="Resultado"}
:::

## Comportamento

### Fechamento

Por padrão, pressione `Escape`, clique no fundo ou use o botão de fechamento para encerrar o diálogo. Utilize `dismissible="false"` quando uma decisão é necessária e forneça ações claras dentro do diálogo. Quando vários diálogos estão abertos, apenas o mais superior trata `Escape`, `Tab` e o bloqueio da página.

### Fonte do conteúdo

O padrão `mode="inline"` utiliza os slots. O `mode="ajax"` aceita uma URL ou um seletor para um elemento da página no `src`. Um seletor não exige requisição de rede. O `mode="iframe"` cria um documento separado. Durante o carregamento, o diálogo exibe um [spinner](/pt-br/smart/feedback/spinner/) de tamanho 3 acima de uma etiqueta localizada "Loading...". A região de carregamento possui um `role="status"` com a mesma etiqueta no `aria-label`, para que leitores de tela anunciem a espera. O diálogo também exibe esse estado se for aberto enquanto o `preload` ainda estiver em execução.

Se a solicitação falhar, o diálogo exibe o texto de erro da solicitação. Se nenhuma mensagem estiver disponível, informa que o conteúdo ou a página incorporada não foi carregado. Essas mensagens seguem o [linguagem da página](/pt-br/guide/size-and-type/language/). Registre outra linguagem com `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="Resultado"}
:::

Markup dentro de `<sf-modal>` sem atributo `slot` também se torna conteúdo de diálogo. Segue o slot `content`, como no caso de `sf-drawer`. Por exemplo, `<sf-modal modal-id="about" heading="About"><p>…</p></sf-modal>` exibe o parágrafo dentro do diálogo.

Para fontes remotas, o aplicativo define permissões, CSP, tratamento de erros e o conteúdo a ser confiado. Um documento incorporado ocupa um `Tab` stop. O diálogo não lê um documento de origem diferente e mantém seu próprio botão de fechar.

### Os slots são renderizados como cópias

Quando `<sf-modal>` se conecta, ele obtém os elementos com fenda e o conteúdo sem fenda do seu markup e renderiza cópias. Um diálogo regular renderiza esses elementos em um contêiner separado `[data-sf-modal-portal]` no final de `body`. Um diálogo inline renderiza os elementos dentro do próprio elemento. Uma atualização de renderização pode substituir as cópias. Assim, uma referência capturada antes da renderização aponta para um nó desligado, e uma alça `addEventListener` anexado a esse nó não será disparado no diálogo renderizado.

Delegue eventos dentro do diálogo: escute por `submit` ou `click` em `document` e inspeccionar `event.target`. Para acessar o elemento renderizado em si, procure por ele após `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="Resultado"}
:::

Use a abordagem semelhante para validação de campo. Ouça `focusout` e `submit` em `document` e obtenha o campo do evento. `SF.Input.setState` atualiza a cópia visível do campo. Chamando `close()` da alça retorna o foco para o elemento que abriu o diálogo.

### Validação de formulário em um diálogo

:::example {id="smart-components/modal/validation" label="Resultado"}
:::

### Personalização da superfície

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width` e `height` controlam aspectos independentes do diálogo. Estilizem as partes com `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class` e `footer-class`. Utilize tokens SIMAI Framework para dimensões. A superfície utiliza o raio de bloco grande `--sf-radius--surface`. Os controles de fechar e minimizar são botões de ícones compactos com seus próprios raio.

### Diálogo dentro de um contêiner

Por padrão, um diálogo é exibido no final do `body` e cobre a área de visualização do navegador. Se o `<sf-modal>` estiver dentro de um elemento com `data-sf-overlay-container`, o fundo e a superfície são exibidos dentro desse elemento e cobrem apenas seus limites. O contêiner recebe o `contain: layout`, e a página pode continuar a scrollar. Isso permite que uma região de edição ou exemplo de documentação contenha seu próprio diálogo. Os exemplos de formulário, fonte de conteúdo e validação nesta página usam esse método. O mesmo atributo contém um [drawer](/pt-br/smart/overlays/drawer/#painel-dentro-de-um-contêiner).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="Exemplo">…</sf-modal>
</div>
```

Defina a altura do container na página. O diálogo segue seus limites.

### Métodos e eventos

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()` e `reloadContent()` controlam a mesma instância. Os eventos `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize` e `sf-modal-expand` são canceláveis. Suas correspondentes `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized` e `sf-modal-expanded` são disparados apenas após a transição ser aceita e concluída. Os eventos `sf-modal-content-upload` e `sf-modal-content-uploaded` relatam o carregamento de conteúdo.

Eventos propagam-se até o `document`, assim como o `sf-drawer`. Leia o `event.detail.modalId` para identificar a origem. O `modal:ready` e o `modal:update` relatam o renderizado. Ajuda como o `onBeforeOpen()` e o `onAfterOpen()`, bem como os manipuladores passados para o `SF.create`, recebem apenas os eventos do diálogo atual. Um ouvinte comum em um diálogo externo recebe eventos de diálogos aninhados, portanto verifique o `event.detail.modalId`. O segundo argumento do auxiliar aceita opções do `addEventListener`. Por exemplo, o `modal.onAfterClose(handler, {once: true})` executa na próxima fechamento desse diálogo e se desinscreve.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'Excluir projeto?',
  html: '<p slot="content">O projeto e seus arquivos são apagados e não podem ser recuperados..</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## Acessibilidade

- Dê um nome acessível ao diálogo com um `heading` ou `aria-label` visível. Caso contrário, utilize um nome genérico na língua da página, "Dialog" em inglês.
- Um diálogo aberto tem o papel `dialog` e o atributo `aria-modal="true"`. O foco é movido para o painel. `Tab` e `Shift+Tab` permanecem dentro, e o restante da página fica indisponível. Após a remoção por botão, `Escape` ou `close()`, o foco retorna ao elemento que o abriu. Pressione `Tab` para alcançar o primeiro campo de formulário.
- `Escape` fecha o diálogo superior a menos que `dismissible="false"` ou `close-on-esc="false"`. Um `sf-popover` aberto dentro do diálogo fecha primeiro. Cada pressão encerra apenas a camada mais interna, como um calendário, lista ou tooltip. Se `dismissible="false"`, forneça ações visíveis que completem a tarefa.
- Os botões de fechar e minimizar possuem nomes localizados, "Close" e "Minimize" em uma página em inglês.
- Um diálogo inline (`display="inline"`) é um `region` e não retém o foco.
- SIMAI Framework não define `aria-haspopup`, `aria-expanded` ou `aria-controls` em um disparador `data-sf-modal-open`. Defina os atributos que seu botão precisa, tais como `aria-haspopup="dialog"`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `modal-id` | string | vazio | — | Dialog `id` usado por botões com `data-sf-modal-close` e `data-sf-modal-hide`. Se omitido, o componente utiliza o `id` do elemento, seguido de um nome baseado na posição do diálogo na página. |
| `heading` | string | — | — | Título no cabeçalho padrão. Se vazio, utiliza o título padrão da linguagem da página, "Dialog" em inglês. |
| `text` | string | vazio | — | Texto simples quando nenhum conteúdo é fornecido. |
| `autoload` | boolean | falso | — | Abra uma vez sem animação imediatamente após o renderizado. |
| `minimizable` | boolean | falso | — | Mostre um botão de minimizar no cabeçalho, exceto para diálogos inline. `minimize()` e `minimized` mantêm a instância aberta mas a escondem. |
| `hide-modifier` | string | vazio | — | Classes para o botão de minimizar. |
| `overlay` | boolean | verdadeiro | — | Desenhe um fundo atrás do diálogo. Diálogos inline nunca possuem um fundo. |
| `show-header` | boolean | verdadeiro | — | Mostrar o cabeçalho com seu título (ou slot de cabeçalho) e botões. |
| `show-close` | boolean | verdadeiro | — | Mostre o botão de fechar do cabeçalho se o diálogo pode ser encerrado. |
| `show-footer` | boolean | verdadeiro | — | Render o slot do rodapé. |
| `close-on-esc` | boolean | verdadeiro | — | Permita Escape para fechar o diálogo mais recente, desejável. |
| `close-on-overlay` | boolean | verdadeiro | — | Um clique no backdrop fecha o diálogo superior se ele for dismissível e não conter campos de formulário (C159 (6)). |
| `initial-focus` | string | `auto` | `auto`, `safe`, `first`, `panel` | Foco inicial (C25, C39). Com `auto`, prefira o elemento `[autofocus]` da página, em seguida a ação segura de cancelamento em um diálogo de pergunta com ação destrutiva ou sf-confirm, em seguida o primeiro campo em um formulário (C159 (9)), em seguida o painel. Use `safe` para uma ação segura quando presente, `first` para o primeiro elemento de conteúdo (excluindo o × do cabeçalho) ou `panel` para o painel. |
| `preserve-scroll-gap` | boolean | verdadeiro | — | Enquanto a página estiver bloqueada, adicione a largura da barra de rolagem ao preenchimento final do seu padding para evitar um deslocamento de layout. Com `false`, mantenha o preenchimento inalterado. |
| `position` | string | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | Coloque um diálogo no `center` ou `top`. Painéis laterais (`inline-start`, `inline-end`, ou os físicos `left` e `right`) e folhas inferiores pertencem ao sf-drawer (C157 (1)). As posições antigas são válidas até 2027-01-01 e são relatadas no `SF.deprecations`. Os painéis laterais usam o tamanho do painel `1` (24rem). A folha inferior padrão tem no máximo 44rem de largura, possui uma alça de arrastar e se fecha com um deslize para baixo. |
| `size` | string | `form` | `form`, `question`, `wide`, `full`, `auto` | Largura nomeada (C159 (1), C39 para perguntas). O valor padrão `form` é 36rem (32rem compacto) para tarefas com até cinco a sete campos. O `question` é 28rem (26rem compacto), com o quadro, título, conteúdo e rodapé alinhados no início, o × no canto do quadro e as ações no início. O `wide` é 48rem (44rem compacto) para leitura, tabelas e comparações. O `full` preenche a tela. O `auto` é o nome padrão antigo. Abaixo do `sm` (32rem), diálogos centralizados tornam-se folhas no fundo com largura total, com um passo de espaço acima e ações igualmente largas. Um diálogo `wide` ou `full`, ou um formulário com mais de três campos, preenche a tela (C159 (2)). O explícito `width` tem prioridade. Painéis laterais (`position` `inline-*`) mantêm sua própria largura. |
| `mode` | string | `inline` | `inline`, `ajax`, `iframe` | Fonte de conteúdo: `inline` para o conteúdo do elemento, `ajax` para uma URL do tipo `src` ou o conteúdo de um elemento do tipo `#id`, ou `iframe` para exibir `src` em um quadro. |
| `display` | string | `modal` | `modal`, `inline` | `modal` exibe um diálogo acima da página. `inline` exibe uma região no fluxo da página sem exigir `open`. |
| `src` | string | vazio | — | Para `ajax`, a URL para buscar ou o `#id` de um elemento de origem. Para `iframe`, a URL do frame. |
| `preload` | boolean | verdadeiro | — | Carregue `src` antes de abrir. Com `false`, carregue na primeira abertura. |
| `fullscreen` | boolean | falso | — | Preencha a área visível. |
| `width` | string | vazio | — | Largura do painel como comprimento CSS. Define `--sf-modal-width`. |
| `height` | string | vazio | — | Altura do painel como comprimento CSS. Define `--sf-modal-height`. |
| `backdrop-blur` | string | vazio | — | Desfoque a página por trás do fundo. Um atributo vazio ou `true` usa `blur-type`. Alternativamente, especifique `none`, `small`, `medium` ou `large`. |
| `blur-type` | string | `medium` | `none`, `small`, `medium`, `large` | Força utilizada pelo `backdrop-blur`. |
| `overlay-preset` | string | `default` | `default`, `focus` | O padrão utiliza um fundo preto compartilhado com opacidade de 64%. O preset de foco também adiciona um desfoque de fundo claro. |
| `overlay-class` | string | vazio | — | Classes de backdrop. Aplicadas no final, sobrescrevendo o estilo padrão. |
| `close-class` | string | vazio | — | Classes do botão de fechar. |
| `surface-class` | string | vazio | — | Classes para a superfície do diálogo. |
| `surface-padding` | string | vazio | — | Surface padding como um comprimento CSS. Define `--sf-modal-surface-padding`. |
| `panel-class` | string | vazio | — | Classes para o painel que contém a superfície. |
| `header-class` | string | vazio | — | Classes de cabeçalho. |
| `body-class` | string | vazio | — | Classes para o corpo rolável. |
| `content-class` | string | vazio | — | Classes para o elemento hospedeiro do conteúdo do slot. |
| `footer-class` | string | vazio | — | Classes de rodapé. Os botões do rodapé estão alinhados à direita com uma pequena margem. As classes personalizadas têm precedência. |
| `unsaved` | boolean | falso | — | Indica alterações não salvas. Editar um campo também define esse sinal, que o `sf-modal-close` carrega como `detail.unsaved`. Se a alça permitir a fechamento, um diálogo com campos pergunta se é possível fechar sem salvar (C159 (6)) antes de Escape, ×, Cancelar ou um clique fora. A primeira ação, um vermelho “Não salvar”, fecha o diálogo. A ação de baixa prioridade, inicialmente com foco, “Continuar editando” mantém o diálogo aberto. A ação principal, uma resposta aceita ou uma resposta programada `close()`, evita esse aviso. |
| `dismissible` | boolean | verdadeiro | — | Com `false`, Escape, o fundo e o botão de fechar não conseguem encerrar o diálogo. Use `close()` ou os botões de ação da página. |
| `open` | boolean | falso | — | — |
| `minimized` | boolean | falso | — | — |
| `aria-label` | string | vazio | — | — |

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
| `open(args?: object\|boolean)` | objeto | Abre o diálogo ou traz uma instância aberta para a frente. Gera eventos canceláveis sf-modal-open, seguidos por sf-modal-opened após a projeção. Carrega conteúdo remoto se src for definido. options.animate (ou um argumento booleano) controla a animação de abertura. Retorna o elemento. |
| `close(args?: object)` | objeto | Fechar após sf-modal-close cancelável, animar a transição de fechamento, restaurar o foco e disparar sf-modal-closed. Ambos os eventos transportam options.reason (close, escape, outside, cancelled ou api, padrão api). Retorna o elemento. |
| `minimize()` | objeto | Minimize o diálogo. |
| `expand()` | objeto | Expanda o diálogo. |
| `toggle()` | objeto | Chame close() se aberto, caso contrário, abra(). Retorne o elemento. |
| `reloadContent()` | objeto | Limpa conteúdo remoto e carrega src novamente, mesmo se o diálogo estiver fechado e preload estiver desligado. Retorna o elemento. |
| `confirm(args?: object)` | objeto | Execute a ação de confirmação. |
| `getSlotHtml(name: string)` | string | Retorne o HTML capturado de uma posição nomeada para inspeção. O diálogo coloca os nós próprios da página ao renderizar. |
| `hide()` | objeto | Minimiza a sobreposição aberta após cancelar sf-modal-minimize e emite sf-modal-minimized. Não tem efeito no modo inline. Retorna o elemento. |
| `show()` | objeto | Restaura um diálogo minimizado após sf-modal-expand cancelável e emite sf-modal-expanded. Retorna o elemento. |
| `setSrc(src: string)` | objeto | Defina o atributo src, cancela e limpa o conteúdo remoto atual, e carregue a nova fonte se o carregamento está atualmente permitido. Retorna o elemento. |
| `getModalRoot()` | objeto ou nulo | Retorne o elemento .sf-modal renderizado, ou nulo antes do renderizado. |
| `onKeyDown(event: KeyboardEvent)` | vazio | Document manipulador de tecla down vinculado pelo próprio diálogo. Escape fecha o diálogo mais superior quando close-on-esc o permite. Tab permanece dentro. Aplicações não devem chamar esse manipulador diretamente. |
| `resetRemoteContent()` | vazio | Limpe o remoto HTML, erros e estado de carregamento, e interrompa qualquer requisição pendente. |
| `clearPortal()` | vazio | Desmonte o conteúdo renderizado e remova sua raiz de portal, se presente. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-open` nessa instância apenas. Retorna o elemento. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-opened` nessa instância apenas. Retorna o elemento. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-close` nessa instância apenas. Retorna o elemento. |
| `onAfterClose(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-closed` nessa instância apenas. Retorna o elemento. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-minimize` nessa instância apenas. Retorna o elemento. |
| `onAfterHide(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-minimized` nessa instância apenas. Retorna o elemento. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-expand` nessa instância apenas. Retorna o elemento. |
| `onAfterShow(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `sf-modal-expanded` nessa instância apenas. Retorna o elemento. |
| `onModalReady(handler: function, options?: object\|boolean)` | objeto | Chame a alça imediatamente com modal:ready se o diálogo já foi renderizado. Caso contrário, inscreva-o no evento modal:ready do diálogo. Retorna o elemento. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | objeto | Inscreva-se no `modal:update` nessa instância apenas. Retorna o elemento. |

### Eventos

Eventos são disparados no elemento e propagam. Os nomes dos eventos utilizam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Consulte o [modelo de componente](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Fogo após o primeiro render. Propaga com composed: true. detail.modal identifica o sf-modal que o disparou. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Fogo após renders subsequentes. Propaga com composed: true. detail.modal identifica o sf-modal que o disparou. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-modal>`, contrato `smart.modal` versão `1.11.4` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A validação do produto está pendente, e o componente pode mudar em versões futuras. |
| Antes do código carregar | No placeholder. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como um diálogo. Forneça um rótulo ou `aria-label`. Controles com teclado incluem `Tab`, `Shift+Tab` e `Esc`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/modal` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-modal` |

## Veja também

- [Painel deslizante](/pt-br/smart/overlays/drawer/) — painéis de borda, incluindo painéis modais com fundos, painéis não modais, painéis anexados e folhas do fundo.
- [Painel flutuante](/pt-br/smart/overlays/popover/) — um pequeno painel ao lado de um botão.
- [Diálogo modal baseado em classe](/pt-br/components/overlays-media/modal/) — o mesmo diálogo sem uma etiqueta `<sf-modal>`.
- Receitas: [Seleção de linhas e ações em lote](/pt-br/recipes/remove/bulk-actions/), [Dialog com um formulário](/pt-br/recipes/edit/dialog-form/), [Exclusão](/pt-br/recipes/remove/delete/)
