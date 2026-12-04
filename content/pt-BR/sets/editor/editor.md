---
title: "Editor de páginas"
description: "Edite o layout e o texto de uma página no mesmo documento com o editor de blocos sf-editor."
---

# Editor de páginas

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2}:badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

O componente `<sf-editor>` é o editor de blocos de páginas do SIMAI. Layout e texto fazem parte do mesmo documento. A interação depende do nível selecionado: clique no texto para escrever ou ao lado dele para selecionar o bloco. Use `Esc` para subir um nível e `Enter` para descer.

Este elemento não armazena nada: após cada alteração, ele envia `change` com um novo documento, mas mantém a aplicação. As novas páginas são criadas em `<sf-editor>`: ele ajusta a formatação, o layout, o texto e abre os documentos do editor anterior em um único fluxo de texto, [Editores de conteúdo](/pt-br/pro/editor/editor-content/). `<sf-editor>` fornece um conjunto de [`editor`](/pt-br/sets/editor/). As seções para o catálogo do editor são descritas na página [Blocos personalizados](/pt-br/sets/editor/blocks/).

## Exemplo

Clique no texto para digitar ou clique ao lado dele para selecionar o bloco. Pressione `Esc` para subir um nível. O log mostra um evento `change` após cada edição. A página salva o documento.

:::example {id="smart-components/editor/overview" label="Página Entrega e pagamento no editor" preview=sandbox log="change" log_console=true log_open=false}
:::

## Dados pessoais

```js
editor.document = doc;           // Composition Document, Perfil ui-layout
editor.types = [cardsType];      // seus tipos de blocos de host
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // blocos do site criados no construtor
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: 'Proprietário.', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

Uma página com um modelo de site usa `layout.regions` com `banner`, `main` e `contentinfo` regiões. O cabeçalho e o rodapé pertencem ao modelo. Eles aparecem escurecidos com um bloqueio até que o usuário selecione explicitamente o modelo de edição (`edit-template`). A `change` com `scope: 'template'` atualiza o cabeçalho ou rodapé em todas as páginas.

## Barra de ferramentas e host slots

Uma única barra de ferramentas na parte superior contém desfazer e refazer, um interruptor de tela no centro e botões de ícone para ajuda e saída. Um botão de tema só aparece se a aplicação fornecer um `theme`. O exemplo não tem tema ou botão de tema. Controles de host, como seletores de página ou idioma, compartilham a mesma linha através de slots:

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="Páginas"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="Idioma"></sf-dropdown>
</sf-editor>
```

- `start` aparece no início da linha, antes de desfazer e refazer.
- `actions` aparece no final da linha, antes de ajuda, saída e tema.
- `page` — configurações próprias da página no painel direito quando nenhum bloco está selecionado (consulte [Configurações da página](#configurações-da-página)).

Tal como acontece com o `sf-header-page`, o editor coleta elementos entalhados em sua primeira conexão. Use `setSlot(name, element)` para elementos adicionados mais tarde. Os controles da barra de ferramentas usam o tamanho `1/2`.

Use `heading` para o título da página e `caption` para a linha abaixo dela. Eles aparecem no início da linha:

```html
<sf-editor heading="Principal" caption="Página do site · Projeto"></sf-editor>
```

O modelo de edição aparece ao lado deles como um link de texto subjugado sem um ícone.

A biblioteca à esquerda lista as seções do SIMAI Framework com ícones e contagens de blocos. Os favoritos e os blocos recentes aparecem no topo. Uma pequena dica aparece quando Favoritos está vazio. Cada seção abre no lugar com um controle traseiro. Os resultados da pesquisa mostram sua seção. Variantes de bloco aparecem como cartões com uma imagem gerada a partir da árvore variante. A estrela Adicionar aos favoritos é um botão de alternância. Quando ativo, tem um fundo primário mudo e uma fronteira fina. A estrela mantém seu contorno.

A página aparece como uma folha com uma sombra em um fundo subjugado. O bloco selecionado tem um contorno e uma barra de ferramentas flutuante acima dele com seu caminho, alça de arrastar, Mover para cima, Mover para baixo, Duplicar e Mais. O painel à direita mostra o ícone, nome e seção do bloco, juntamente com os separadores Parâmetros, JSON e HTML. Os campos são agrupados em Conteúdo, Layout e Avançado. Cada campo mostra um ponto indicando de onde vem seu valor, uma ação de Reset e sua ligação ao SIMAI Framework em texto monoespacial pequeno. Restaura o valor da variante se o bloco foi inserido como uma variante, em seguida, cai de volta para o tema e tipo padrões. Uma instância de bloco expõe apenas os parâmetros habilitados pelo construtor e não tem campo de classes adicionais.

## Configurações da página

Enquanto nenhum bloco for selecionado, a barra lateral à direita exibe as configurações da própria página, caso a aplicação as forneça através da propriedade `pageSettings` (atributo `page-settings`) ou através de marcação no local `page`:

```js
editor.pageSettings = {
  name: 'Principal', address: '/', status: 'Projeto · As alterações não foram publicadas.',
  template: {value: 'main', options: [{value: 'main', text: 'Principal: chapéu e porão'}, {value: 'none', text: 'Sem chapéu e sem porão.'}]},
  theme: {label: 'Normal', settings_url: '/admin/site'},
  publish: {note: 'Enquanto a página não for publicada, os visitantes veem a versão anterior..'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

Todas as chaves são opcionais. O painel omite entradas ausentes. Um modelo com `options` aparece como um dropdown. Sem opções, ele exibe apenas o nome do modelo. A entrada do tema mostra seu nome e um link para suas configurações. Alterações no nome, endereço ou modelo enviam `sf-editor-page-change` com `{key, value}`, onde `key` é `name`, `address`, ou `template`. Clicar em Publicar ou Histórico envia `sf-editor-page-action` com `{action}` (`publish` ou `history`). A aplicação salva a mudança e fornece `pageSettings` novamente. Se não houver configurações ou conteúdo de slots `page`, o painel exibe uma pequena dica.

```html
<sf-editor>
  <div slot="page">…suas configurações de página…</div>
</sf-editor>
```

## Permissões e tema

A aplicação fornece permissões. O editor não tem trocador de papéis. Com o `layout: false`, os autores podem digitar apenas dentro das áreas de texto (`layout.area`). O conteúdo restante é esmaecido e marcado com uma fechadura e explicação. Use o `reasons` para fornecer as explicações do própria aplicação.

O tema é somente leitura no editor. Seus padrões contribuem com uma camada de valores de parâmetros, e seus atributos se aplicam à página renderizada. O `settings_url` leva ao lugar onde os usuários podem mudar o tema.

## Inserção, movimento e colunas

Os usuários podem abrir o mesmo catálogo de ”+” entre blocos, ”/” em uma linha vazia, ou arrastando ou clicando na biblioteca da esquerda. Os menus ”+” e ”/” listam as mesmas seções da biblioteca. Cada seção mostra um ícone e bloco de contagem e abre no lugar. Use Voltar, ou pressione `←` ou `Backspace` em um campo de pesquisa vazio, para retornar às seções. Os resultados da pesquisa mostram sua seção. Digitar ”/” no texto abre a seção Texto diretamente. Um tipo com `catalogue.also_in`, como um botão, aparece em sua própria seção e nas seções adicionais listadas lá, mas apenas uma vez nos resultados de pesquisa. Seções sem itens elegíveis para o ponto de inserção estão ocultas.

Arraste um bloco pela alça e siga a linha de inserção, use Alt+Up ou Alt+Down no bloco selecionado ou use Alt+Shift+Up ou Alt+Shift+Down enquanto digita. Caindo ao lado da borda de um bloco vizinho divide o espaço em colunas. Dividido em colunas também está disponível no menu alça e no painel.

## Parâmetros e dados

O painel à direita mostra a fonte de cada valor: tipo, tema, variante, bloco ou tela. O comutador de desktop, tablet e telefone pré-visualiza a página na tela selecionada e determina a qual tela um valor se aplica. A guia Dados liga um bloco a uma fonte host através da porta de fontes. Selecione a fonte, os campos do mapa, defina a contagem de itens e o texto em estado vazio, escolha um estado de visualização (povoado, vazio, erro ou carregamento) e link para um bloco na mesma seção. O bloco não busca dados em si.

## construtor bloco

Crie um bloco personalizado e faça com que o bloco do site abra o construtor. Monte um bloco a partir das mesmas partes disponíveis no editor, escolha os parâmetros que os autores podem alterar e salve-o como um bloco de site (`sf-editor-block-save`). A edição de um bloco de site salva uma nova versão e migra suas instâncias na página (`upgradeComposed`), preservando o texto e os valores do autor.

## Resultado

A saída exibe a página como JSON, HTML com classes de utilidade e Markdown para suas áreas de texto. A ação `output` fornece os mesmos formatos.

## Teclas

A notação corresponde ao atributo `data-sf-shortcut` para [Teclado](/pt-br/components/content/kbd/#combinações-de-teclas-no-texto). `mod` significa `⌘` no Mac e `Ctrl` em outros lugares. `alt` significa `⌥` no Mac e `Alt` em outros lugares. O editor aceita ambas as formas.

| Localização | Chave | Descrição |
|:---|:---|:---|
| Página | `enter` / `escape` | Mover para baixo / para cima um nível |
| Página | `up`, `down` | Selecione o bloco adjacente |
| Página | `alt+up`, `alt+down` | Mover o bloco |
| Página | `backspace` ou `delete`, `mod+d` | Apagar ou duplicar o bloco |
| Texto | `enter`, `backspace` no início | Dividir ou juntar blocos |
| Texto | `/` | Abrir o catálogo |
| Texto | `alt+shift+up`, `alt+shift+down` | Mova o bloco sem interromper a digitação |
| em qualquer lugar | `mod+z`, `mod+shift+z` | Desfazer ou refazer usando o texto compartilhado e o histórico da estrutura |

## Referência da API

Esta referência vem do manifesto componente do pacote `editor` no lançamento `editor-bf638d73f3ea`, construído contra o lançamento Framework `ui-da57c86bfa12`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-editor>` |
| Finalidade | Edite layout e texto em um Documento de Composição em diferentes níveis. Clique no texto para digitar, clique ao lado dele para selecionar um bloco, pressione Esc para mover-se para cima e pressione Enter para mover-se para baixo. O ”+” entre blocos, ”/” no texto, e a biblioteca compartilham um catálogo com Texto e Blocos, grupos, variantes ilustradas, pesquisa, favoritos e itens recentes. Mova blocos usando as linhas de alça e inserção ou teclas Alt + seta. Deixe cair ao lado de um bloco para dividir o espaço em colunas. O painel de parâmetros mostra a origem de cada valor (tipo, tema, variante, bloco ou tela) e suporta valores por tela. A guia Dados liga um bloco a uma fonte de aplicação através da porta de fontes. O construtor cria e atualiza blocos de sites em todos os lugares em que são usados. Editar o modelo do site é uma ação explícita separada. A aplicação fornece permissões e o tema. O editor usa um desfazer história e exporta JSON, HTML e Markdown. |
| Contrato | `smart.editor`, versão `1.6.3` |
| Distribuição | Pacote `editor` ( `SF_BOOT_CONFIG.packages.editor` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |

### Atributos

- `template` — `string`. Padrão: `default`. Renderização de nome de modelo. `default` está construído em.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `screen` — `string`, padrão `desktop`. Valores permitidos: `desktop`, `tablet`, `phone`. Determina a tela usada para renderização e edição de valores: desktop (lg), tablet (md) ou telefone (xs).
- `readonly` — `boolean`, padrão `false`. Abre a página sem a biblioteca, inserção, movimento, exclusão, parâmetros, uploads ou salvamento. Seleção, estrutura, o switcher de tela e saída permanecem disponíveis. O editor também entra no modo somente leitura quando sua porta de documento retorna `rights.save: false` ou a língua cai fora `rights.languages`.
- `preferences-key` — `string`, vazio por padrão. Armazena blocos favoritos e recentes através de SF.Preferences e- sf-editor/&lt;key&gt;. Uma chave vazia os mantém apenas para a sessão.
- `heading` — `string`, vazio por padrão. O título da página fornecido pela aplicação no início da barra de ferramentas.
- `caption` — `string`, vazio por padrão. Texto curto abaixo do cabeçalho descrevendo a localização ou o status da página na aplicação.
- `label` — `string`. Nome acessível da página.
- `document` — `object`, padrão `null`. Um Documento de Composição usando o perfil ui-layout: layout.page e layout.regions com banner, principal e contentinfo para um modelo de site. Um novo documento inicia uma nova sessão de edição. O editor reconhece seu próprio documento de um evento de mudança e o retém.
- `types` — `array`, padrão `[]`. Tipos de blocos de aplicação ao lado SIMAI Tipos de estrutura. Forneça seus renderizadores em renderizadores.
- `renderers` — `object`, padrão `null`. Renderizadores para tipos de aplicaçãos, então o editor renderiza a página da mesma maneira que o site.
- `editor-manifests` — `array` de `object`, padrão `[]`. Descrições de parâmetros para tipos de blocos de aplicaçãos ou substituições para os built-ins. O editor usa estes para construir o painel de parâmetros.
- `site-blocks` — `array`, padrão `[]`. Blocos específicos do local do construtor. O catálogo oferece a versão mais recente de cada um.
- `words` — `object`, padrão `null`. Cordas de bloco de aplicação por localidade.
- `rights` — `object`, padrão `null`. Permissões de aplicação. Definir layout para falso restringe a edição de áreas de texto. Definir modelo para falsos bloqueios do modelo do site. Definir construtor para falso esconde o construtor de blocos. O editor não tem switcher de função.
- `theme` — `object`, padrão `null`. Tema do site. Seus padrões fornecem uma camada de valores de parâmetros, e seus atributos se aplicam à página renderizada. O editor nunca muda o tema. As configurações_url apontam para suas configurações.
- `media` — `object`, padrão `null`. Host uploads junto à porta do documento. Os campos de imagem mostram um botão de upload que passa o arquivo para `upload(file)`. O campo armazena a referência de mídia retornada. A tela resolve isso com `url(ref)`. Sem este objeto, os uploads estão ocultos, e a referência da mídia permanece uma corda opaca.
- `page-settings` — `object`, padrão `null`. Configurações de página personalizadas no painel de parâmetros quando nenhum bloco é selecionado: nome e endereço editável, modelo do site (uma lista se `options` são fornecidos), tema e configurações link, publicação e história. Edites e ações produzir `page-change` e `page-action` aplicação salva as alterações e fornece as configurações novamente. Sem configurações ou `page` conteúdo slot, o painel exibe uma dica curta.

### Métodos

- `select(args?: object)` — retorna `object`.. Seleciona um bloco como se clicado. Omitir o ID para limpar a seleção.
- `edit(args: object)` — retorna `object`.. Coloca o cursor no final de um bloco de texto.
- `insert(args: object)` — retorna `object`.. Adiciona um bloco do tipo e variante especificados após um bloco ou no primeiro local elegível. O valor é o ID do novo bloco.
- `undo()` — retorna `object`. Desfaz uma mudança (mod+Z: ⌘Z em dispositivos Apple, Ctrl+Z em outro lugar). Texto e estrutura compartilham um histórico.
- `redo()` — retorna `object`. Refaz uma mudança (shift+mod+Z: ⌘Z em dispositivos Apple, Ctrl+Shift+Z em outro lugar).
- `setParameter(args: object)` — retorna `object`.. Define um parâmetro de bloco para a tela especificada quando os valores variam de acordo com a tela.
- `editTemplate(args?: object)` — retorna `object`.. Começa a editar o modelo do site (o cabeçalho e rodapé de todas as páginas). Falso para terminar.
- `buildBlock(args?: object)` — retorna `object`.. Abre o construtor para criar um bloco de site, criar um a partir do bloco selecionado ou atualizar um bloco de site em todos os lugares.
- `output(args: object)` — retorna `object`.. Retorna a página como JSON, HTML com classes Framework ou Markdown para o texto. O valor é uma string.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`. A página foi alterada. A aplicação salva o documento. O escopo do modelo significa que a mudança afeta o cabeçalho ou rodapé em todas as páginas.
- `sf-editor-select` — `detail`: `{ ids: array }`. Um bloco foi selecionado. A matriz está vazia quando nada é selecionado.
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`. Um bloco de site foi salvo. Armazene seu manifesto em blocos de site.
- `sf-editor-page-change` — `detail`: `{ key: "name" | "address" | "template", value: string }`. Uma configuração de página alterada (`{key: name | address | template, value}`). Salve-o e definir `page-settings` mais uma vez.
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`. O usuário clicou em Publicar ou Histórico (`{action: publish | history}`). A aplicação executa a ação.

### Acessibilidade

- Função: grupo (`group` ).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Meta+Z`.
- Foco: a página é um Tab stop. Entre e Esc se mova entre os níveis, e as teclas de seta selecione blocos vizinhos. A guia passa pelos painéis. Uma linha de status anuncia mudanças.

### Marcação mínima

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### Origem

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## Veja também

- [Editor de conteúdo](/pt-br/pro/editor/editor-content/) descreve o editor anterior e a migração para `<sf-editor>`.
- [Blocos personalizados](/pt-br/sets/editor/blocks/) explica como adicionar um bloco ao catálogo do editor.
- [Editor de layout](/pt-br/guide/layouts/editor/overview/) descreve as partes que compõem o editor.
