---
title: "Na página"
description: "Use componentes inteligentes em HTML e JavaScript por meio de atributos, propriedades, eventos change, solicitações canceláveis e botões com data-sf-action."
---

# Na página

Use componentes inteligentes diretamente na marcação da página ou por JavaScript. Forneça configurações como atributos ou propriedades, leia os valores do elemento, escute eventos do DOM e execute ações pelos métodos do elemento ou por botões com `data-sf-action`. A página pode fazer isso sem uma composição.

## Adicionar um componente à página

A distribuição `ui` inclui componentes inteligentes no `distr/smart/`. O Loader localiza-os usando o `window.sfPath`, que o modelo de projeto define uma vez antes de carregar o `core.js`. Veja [Ordem de carregamento](/pt-br/guide/connection/project-setup/#ordem-de-carregamento) e [Configurações globais](/pt-br/guide/connection/project-setup/#configurações-globais). Inclua estas três linhas na cabeça da página:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Uma vez que o Core é carregado, adicione a rótulo de componentes à página:

:::internal_preview {size="tall" title="Exemplo ao vivo"}
[Abrir a demonstração](/pt-br/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.en.html" lang="html" title="index.html"}
:::

Quando o Loader encontra o `<sf-button>`, carrega o botão inteligente e suas dependências. Também capta elementos adicionados mais tarde, como o marcado recebido do servidor.

- O primeiro componente inteligente carrega o [tempo de execução compartilhado](/pt-br/guide/smart-components/runtime/) uma vez para a página.
- Pin Core e componentes inteligentes para a mesma versão. Use todos os arquivos dessa versão. Veja o [Versão e registro da versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão).
- Para usar um componente de um pacote, declare o pacote em `SF_BOOT_CONFIG.packages` antes de carregar o Core, em seguida, adicione a rótulo do componente. Se o pacote está ausente da configuração, o Loader pula o componente e registra a rótulo e o motivo no console. Isto se aplica ao `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>` e outros componentes do pacote `pro`. Veja [Pacote pré-construído `pro`](/pt-br/guide/introduction/structure/#distribuição-pronta-do-pacote-pro) e [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/).

## Aguardar a definição do elemento

Se o seu script precisar usar um elemento assim que aparecer na página, aguarde que sua rótulo seja definida:

```js
await SF.whenDefined('button'); // o mesmo que customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- Aguarde mesmo que o script do componente já tenha carregado. A rótulo só pode ser definida após a execução compartilhada estar disponível.
- Configurações e valores estão prontos para usar assim que a rótulo for definida.
- O `SF.whenDefined()` não carrega o componente. Se a rótulo estiver ausente da página, a promessa permanece pendente. Para criar um novo elemento, use o `await SF.createAsync('button')`. Veja o [Eventos Loader](/pt-br/guide/connection/loader/#eventos-do-loader).
- O elemento envia o evento base `sf-after-render` após cada renderização. Veja o [Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

## Exemplo

```html
<sf-switch id="notify" label="Notificações" name="notify"></sf-switch>

<sf-modal id="confirm" heading="Excluir registro?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">Excluir</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| Membro da interface | Como usá-lo na página |
|:---|:---|
| Configuração | Defina um atributo de rótulo como `label` ou `size`. Listas de passe e objetos como propriedades, por exemplo `element.items = [...]`. |
| Valor | Leia uma propriedade no elemento, como `element.checked` ou `element.selected`. |
| Evento | Ligue para o `addEventListener` no elemento. |
| Ação | Chame um método como o `element.open()` ou use um botão com o `data-sf-action="<id>.<action>"`. |

## Nomes de eventos

Nomes de eventos e cargas úteis vêm do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). O manifesto declara um evento com um **verbo** como `close`, `saved` ou `change`. A compilação deriva o nome do evento DOM:

| Tipo | Padrão | Exemplo |
|:---|:---|:---|
| Pedido | `<tag>-<verb>` | `sf-view-properties-close` |
| Evento concluído | `<tag>-<verb>ed` | `sf-view-properties-saved` |
| Evento de traço compartilhado | `sf-<trait>-<verb>` com `tag` em `detail` | `sf-field-reset` |
| Eventos do navegador nativo | Nome nativo quando `"carries": "native"` | `change`, `input` |
| Evento do componente do pacote do parceiro | `<tag>-<verb>` com o prefixo do pacote | `acme-map-pick` |

As regras de assembléia recebem o evento como `<role>.<verb>`. Insira apenas o verbo na lista de manifestos `events`. Um nome `sf-…` existe um erro porque a compilação gera esse nome. Marque um verbo específico do componente com `"own-verb": true` e guarde a sua rótulo orientada para o usuário no arquivo de idioma em `events.<name>.label`.

- `detail` é sempre um objeto, como em `select {ids}` e `delete {ids, revisions}`.
- Inclua apenas identificadores e dados no `detail`. Deixe os elementos DOM fora da carga útil.
- Os nomes de eventos não usam nem os pontos nem o sufixo `-intent`. Nomes antigos como `sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset` e `sf-code-input:complete` permanecem disponíveis como alias com uma data de expiração enquanto os componentes adotam o padrão de nomeação.
- Cada ação produz um evento, enviado pelo componente que é dono da ação. Um passo do assembléia `emit` cria um evento de assembléia distinto. Ele não encaminha um evento parte do assembléia sob o nome do assembléia.

## Evento change

O `change` relata uma **ação do usuário**: o usuário mudou um valor diretamente ou pressionou um botão que invocou uma ação como a redefinição.

- A configuração de um valor externamente através de uma configuração, uma ação ou uma redefinição do formulário não envia uma notificação de mudança de volta. Os campos nativos HTML comportam-se da mesma forma.
- Uma regra de montagem que também precisa observar alterações externas ouve o `data.<key>` na tecla ligada ao valor.
- Um campo de formulário pode usar eventos nativos `input` e `change` (`"carries": "native"`). Eles devem alcançar o elemento host. Leia o valor do host no ouvinte porque o `event.target` pode ser o entrada interna.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // Leia o valor do elemento hospedeiro. event.target pode ser um campo interno.
  console.log(quantity.value);
});
```

## Solicitações canceláveis

Declare `"cancelable": true` quando um componente enviar um evento **antes de** atuar e aguarde uma decisão.

| Quem pode recusar | Como |
|:---|:---|
| Página | Ligue para `event.preventDefault()`. |
| Regra de montagem | Use o passo `refuse`. Veja [Regras](/pt-br/guide/smart-components/rules/). |

Se o pedido for recusado, a ação retorna o `refused`. Exemplos incluem recolocar um campo para o valor herdado e fechar uma janela.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // mantém o diálogo aberto
  }
});
```

## Botões com `data-sf-action`

Defina o `data-sf-action="<element ID>.<action>"` em um botão de página para invocar uma ação sem escrever o JavaScript. As ações disponíveis são geradas a partir da lista do componente `actions`.

```html
<sf-drawer id="filters" label="Filtros">…</sf-drawer>
<button type="button" data-sf-action="filters.open">Filtros</button>
<button type="button" data-sf-action="orders.refresh">Atualizar lista</button>
```

O conteúdo de slot simples também usa este atributo para solicitar uma ação da sua montagem. Veja o [Slots](/pt-br/guide/smart-components/slots/).

## Medir um componente

Muitas rótulos de componentes inteligentes usam o `display: contents`. Os filhos têm dimensões, mas o hospedeiro ocupa zero pixels. Por exemplo, o `<sf-button>` pode ter um `offsetHeight` de `0` mesmo que o botão esteja visível e funcione. Em testes automatizados e ferramentas de IA, meça o conteúdo renderizado, como o `element.querySelector('button')`, ou o primeiro elemento filho.

Os estilos definidos na rótulo ainda atingem a marcação renderizado. Junto com o `display: contents`, a rótulo retém estilos herdados para cores, fonte (exceto o tamanho da fonte), alinhamento e quebra de linha de texto e `direction`, bem como todas as propriedades personalizadas do `--sf-…`. O marcador do componente herda os estilos fornecidos através de um atributo `style`, `element.style.color` ou `element.style.setProperty('--sf-…', …)`. O tamanho da fonte é excluído do host para evitar aplicar um tamanho relativo duas vezes.

## Limites da interface da página

- Leia o estado através dos valores. A interface não tem métodos de getter.
- Escute os eventos da própria montagem. Suas partes são internas à montagem.
- O estado está visível no marcado sem classes de estado adicionadas por um script. Veja o [Marcação e templates](/pt-br/guide/smart-components/markup/).

## Veja também

- O [Modelo de componentes](/pt-br/guide/smart-components/model/) descreve as quatro partes da interface.
- [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) explica a ordem de carga.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) cobre as razões para o fechamento e o evento `<tag>-close`.
- [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/) lista os verbos de eventos e suas cargas úteis.
