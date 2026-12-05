---
title: "Menu administrativo"
description: "Crie a navegação da interface administrativa a partir das respostas da aplicação: barra de seções, coluna da seção ativa, busca, favoritos, notificações e perfil."
---

# Menu administrativo

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

O menu de administração organiza a navegação em uma barra de seções e uma coluna para a seção aberta. Ele inclui busca, favoritos, notificações e perfil. O aplicativo decide o que mostrar e quais operações permitir. O menu solicita as informações e as exibe. Use-o em interfaces de administração ou em outros aplicativos com menu lateral. O [cabeçalho da página](/pt-br/smart/composite/page-header/) exibe o título, a contagem de registros e as ações da página.

**Componente do conjunto `admin`.** Este componente é distribuído no conjunto [`admin`](/pt-br/sets/admin/), mantido no repositório `simai/ui-admin`, sob a licença [Pro](/pt-br/sets/licence/). A documentação completa, a estrutura da interface administrativa e as notificações estão em [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/).

## Exemplo

Clique na seção na barra, abra a busca com a lupa ou com as teclas `Cmd+K` / `Ctrl+K`, marque a linha com uma estrela, mude o servidor para o quadrado no topo, abra o perfil na parte inferior. O log abaixo do exemplo mostra que o menu perguntou aa aplicação.

:::example {id="smart-components/admin-menu/overview" label="Menu conectado à porta de navegação" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

As respostas nos exemplos são fornecidas por um servidor de demonstração na página; a página de trabalho responde a partir do seu próprio servidor.

## Quando usar

### Como carregar um conjunto

O elemento carrega quando a página declara o conjunto `admin` no script principal:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Para confirmar a versão, ela é escrita após o nome: `data-sf-sets="admin@1.2.2"`. O endereço de compilação é definido no `SF_BOOT_CONFIG.packages.admin` antes do script do núcleo. Mais detalhes — na seção [Como carregar um conjunto](/pt-br/sets/connect/).

### Porta de navegação

A porta é um objeto com campos `port`, `version`, `capabilities` e um método `raise(intent, payload)`, que retorna a resposta da aplicação. O menu recebe portas `simai.admin-navigation-port` com versões de `1.0.0` a `1.2.0` e obtém sua ação `connectPort(port)`; outras portas são simplesmente descartadas. Enquanto não há portas, o menu exibe um modelo de navegação.

`capabilities` lista os recursos que a aplicação suporta. O menu exibe controles apenas para recursos suportados.

| Recurso | O que é exibido | Intenções |
|:---|:---|:---|
| — | Menu e navegação por linhas. | `navigation.load`, `item.open` |
| `site-switch` | Escolha do site, caso existam mais de um. | `site.switch`, `sites.search` |
| `search` | Janela de pesquisa: [`sf-search`](/pt-br/smart/composite/search/) por `Cmd+K` ou `Ctrl+K`: seções, entradas e comandos, grupos de aplicaçãos como filtros, consultas recentes, atalhos via [`sf-kbd`](/pt-br/components/content/kbd/) | `search.query`, `search.choose` |
| `favourites` | Estrela em linhas e na lista salva. | `favourite.toggle` |
| `menu-profiles` | perfis de menu e modo de configuração | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | Campana com o número de mensagens não lidas. | `notifications.load`, `notifications.read` |
| `preferences` | Tema e idioma como configurações de uma pessoa; tema – a string [`sf-settings`](/pt-br/smart/navigation/settings/) no menu de perfil. | `preference.theme`, `preference.language` |
| `sign-out` | acesso ao menu de perfil | `session.sign-out` |

A resposta para a intenção é um objeto com o campo `answer`: `applied`, `refused` ou `unavailable`. A exceção no `raise` do menu é considerada uma resposta `unavailable`. A resposta `applied` em `navigation.load` contém todo o menu: `revision`, `current`, `items`, `favourites`, `profiles`, `rights` e `person`, e para objetos abertos, seu menu `context`. A linha em `items` — `{key, kind, level, label, icon, href, children}`; `kind` aceita os valores `root`, `section`, `page`, `divider`, `heading`, `link`, e `level="install"` destaca as linhas comuns a todos os sites. As contagens nas linhas são apenas o não lido e o aguardando; o número de registros mostra [Cabeçalho da página](/pt-br/smart/composite/page-header/).

A navegação através de uma linha de menu não executa: ele levanta `item.open`, e após a resposta `applied`, envia `sf-admin-menu-navigate` com `{key, href}`. A aplicação, com seu roteador, navega por este evento. Uma página que não está pronta para sair (com alterações não salvas) cancela o evento `preventDefault`: a linha atual, a tela e o foco permanecem no lugar. Cada intenção é duplicada por um evento relacionado ao seu verbo – `sf-admin-menu-open`, `-toggle`, `-save`, `-query` e outros (lista – consulte o manual abaixo): a página vê que a pessoa solicitou, mas responde apenas com a porta.

Se as opções ou seções foram alteradas fora do menu – por exemplo, através de uma estrela na barra superior – por favor, acione `refresh()`: o menu solicitará novamente `navigation.load`.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### Menu do objeto

Quando um servidor, site ou outro objeto está aberto, a aplicação retorna seu menu em `context`. A segunda coluna exibe esse menu no lugar da seção.

:::example {id="smart-components/admin-menu/object" label="Menu do servidor aberto"}
:::

### A primeira resposta na página.

O servidor pode imprimir a primeira resposta no `navigation.load` no canal `data-sf-settings` (configuração `first-answer`): o menu gera as seções imediatamente, sem a necessidade de um prévio, e o canal responde em seguida. O exemplo abaixo funciona completamente sem um canal.

:::example {id="smart-components/admin-menu/first-answer" label="Menu criado a partir da primeira resposta"}
:::

Enquanto não houver resposta, o menu de demonstração em tela grande ocupa tantas colunas quanto o servidor especificou em `expected-columns`: `1` – na página sem seção aberta, `2` – com seção aberta. O menu correto não altera a largura após receber a resposta.

### Coluna da seção

O usuário esconde e exibe a coluna, `Ctrl/Cmd+B` e faz o mesmo com o teclado; a seleção é memorizada em [Em formato pessoal.](/pt-br/guide/smart-components/view-preferences/) sob a chave `sf-admin-menu/main`. Para isso, a página utiliza as ações `showColumn()`, `hideColumn()` e `toggleColumn()`, e o evento `sf-admin-menu-column-change` com `{open}` indica que a coluna foi aberta ou fechada.

Em uma tela estreita, o menu está recolhido, até que a página seja salva. `open`: assim, o menu abre através do botão da própria página.

## Acessibilidade

- O menu é um marco do `navigation`. Dê-lhe um `aria-label` no idioma da página, como ”Seções de administração”. O padrão é em inglês.
- As linhas – links e botões, na ordem padrão `Tab`; `Enter` e `Space`, abrem a linha ou seção.
- Os menus contextuais, após serem abertos, direcionam o foco para o primeiro item disponível; `Escape` retorna o foco para o botão que abriu o menu.
- `Cmd+K` ou `Ctrl+K` (`search-shortcut`) inicia a busca na página, e `Escape` fecha a busca, a seleção de sites e o menu de perfil de forma sequencial.
- Feito, `Escape` e terminar o modo de personalização de saída de personalização e retornar o foco para o botão que abriu.

## Referência da API

Esta referência vem do manifesto componente do pacote `admin` no lançamento `admin-5e9efe2d552a`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-admin-menu>` |
| Finalidade | Navegação na interface administrativa através do painel de navegação da aplicação: barra de ícones, coluna de seções, pesquisa, favoritos, notificações e modo de configuração. |
| Contrato | `smart.admin-menu`, versão `1.18.0` |
| Distribuição | Pacote `admin` ( `SF_BOOT_CONFIG.packages.admin` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está registrando `data-sf-skeleton="menu"`; não possui um esqueleto definido ao carregar os dados ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)) |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `search-shortcut` — `string`, por padrão `mod+k`. O botão que abre a busca a partir de qualquer lugar da página; um valor vazio desativa-o.
- `current` — `string`, por padrão, está vazio. A string na qual a página está localizada é definida pelo seu identificador; vazio — a string no endereço da página que está aberta.
- `expected-columns` — `integer`, por padrão `2`, valores: de 1 a 2. Quantas colunas tem o modelo de menu em tela grande, enquanto a aplicação não responde: `1` — em uma página sem seção aberta (por exemplo, painel de controle), `2` — com a seção aberta. Com o número correto de colunas, o menu não altera a largura após a resposta; isso não é um limite.
- `open` — `boolean`, por padrão `false`. A página define o atributo quando usa seu próprio botão para abrir o menu. No celular, o menu permanece oculto enquanto o valor for `false` (`data-open`). Se o atributo for omitido em um menu fora de `sf-admin-shell`, o menu oferece seu próprio botão Menu e um painel deslizante. Dentro de `sf-admin-shell`, o botão da barra superior da estrutura abre o menu.
- `first-level` — `string`, por padrão `overlay`. Valores: `expanded`, `overlay`, `rail`. No computador, `overlay` exibe uma barra de ícones. Deixe o ponteiro sobre a barra por 300 ms ou mova o foco para ela para expandir o primeiro nível sobre o conteúdo. Ele fecha 150 ms depois que o ponteiro sai. `expanded` mostra nomes e ícones no fluxo da página. `rail` mostra só os ícones, com o nome e o contador em uma dica. A preferência Exibição do menu no perfil tem prioridade e fica em `SF.Preferences`, chave `sf-admin-menu/main`, campo `firstLevel`. No tablet com `adapt="auto"`, `expanded` passa a `overlay` (R10). No celular, o menu sempre usa um painel deslizante (R11). Com entrada por toque, `overlay` se comporta como `rail` (R14). Refletido em `data-first-level` (`expanded`, `overlay`, `rail` ou `drawer`) e `data-resolved`.
- `panels` — `string`, por padrão `two`. Valores: `one`, `two`. `two` exibe o primeiro nível junto à coluna da seção. `one` reúne os dois níveis em um painel. O atributo `branches` define como abrir as linhas raiz. O controle da coluna vira um botão de fixação que alterna o painel entre expandido e recolhido. A preferência é guardada por usuário em `sf-admin-menu/main`, campo `collapsed`. Refletido em `data-panels`.
- `branches` — `string`, por padrão `inline`. Valores: `inline`, `flyout`, `drill`. Aplica-se ao layout de um painel. `inline` abre as linhas raiz no próprio local. `flyout` abre um painel ao lado da raiz apenas no modo barra de ícones (R7). Em `expanded` e `overlay`, as linhas abrem no próprio local (R8). `drill` entra na linha raiz e oferece uma linha Voltar. No celular, `flyout` passa a `drill` (R12). O layout de dois painéis ignora o atributo. Refletido em `data-branches`.
- `side` — `string`, por padrão `start`. Valores: `start`, `end`. Define a borda lógica da página onde fica o menu. A borda é espelhada em páginas com texto da direita para a esquerda. Sobreposições e painéis flutuantes abrem em direção ao interior da página, e o painel do celular desliza a partir da borda. Com `side="end"`, `sf-admin-shell` coloca o menu no fim da linha. Refletido em `data-side`.
- `adapt` — `string`, por padrão `auto`. Valores: `auto`, `none`. Com `auto`, em tablets de 44rem a 72rem, `expanded` é exibido como `overlay` para liberar espaço para o conteúdo (R10). `none` mantém o modo configurado até a largura do celular. Ambos os modos usam um painel deslizante no celular.
- `aria-label` — `string`, por padrão `Admin menu`, valores: mínimo 1.
- `first-answer` — `object`. A primeira resposta da aplicação ao `navigation.load`, exibida juntamente com a página (JSON em `data-sf-settings`): o menu é gerado imediatamente a partir dele, sem a necessidade de uma estrutura prévia, e o servidor responde em seguida.

### Propriedades no documento de layout.

O nó do tipo `smart.admin-menu` em [Layout do documento](/pt-br/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) aceita:

- Propriedades: `template`, `search-shortcut`, `current`, `expected-columns`, `open`, `first-level`, `panels`, `branches`, `side`, `adapt` e `aria-label`.

Os valores das propriedades são os mesmos dos atributos correspondentes, e do mesmo tipo que na lista de atributos: um valor de string é escrito como `"size": "1"`, e não como `1` — um número é desviado com a detecção `schema_enum` ou `schema_type`, e um valor lógico é `true` ou `false`.

### Métodos

- `refresh()` — retorna `object`.. Recarregue o menu da aplicação após uma alteração externa, como marcar um favorito no cabeçalho da página. Não tem efeito antes que a porta se conecte.
- `toggle(args: object)` — retorna `object`. Adiciona ao favorito do usuário ou remove dele (`favourite.toggle`). Sem porta, não funciona.
- `showColumn()` — retorna `object`. Novamente exibir a coluna de seções: o menu da página ou a seção onde a página está localizada. Se a coluna não tiver nada para exibir, nada é aberto. É chamado pelo botão da página ”Exibir coluna”.
- `hideColumn()` — retorna `object`. Ocultar a coluna de seções: a barra de ícones permanece, mas a coluna não deixa espaço vazio.
- `toggleColumn()` — retorna `object`. Ocultar a coluna aberta ou mostrar a coluna oculta – usando Ctrl/Cmd+B.
- `setHostPort(host: object)` — retorna `object`. Habilita a aplicação que responde pelo(a) porta `simai.admin-navigation-port`; após isso, exibe um menu de navegação baseado na resposta, em vez do modelo padrão.
- `connectPort(port: object)` — retorna `object`. A ação básica do Framework SIMAI `connect-port {port}`: transmite a porta de navegação, que é armazenada como `sfPort`; responde com a saída (`refused other-port` – para outra porta, `port-unsupported` – para a versão que o menu não aceita). O mesmo faz `setHostPort`.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-admin-menu-query` — `detail`: `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. Solicitação: um site amigável ou mecanismo de busca.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` — `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`. A aplicação aplicada `item.open`, tornando esta a linha da página. Uma aplicação com seu próprio roteador navega neste evento. A página pode chamar `preventDefault` quando ele não foi salvo muda. A linha atual, tela e foco, em seguida, permanecer no lugar e o link do menu objeto não abre. Se a navegação for aprovada mais tarde, a página navega e identifica a linha através `current`Caso contrário, a linha se torna atual quando o evento é concluído sem cancelamento.
- `sf-admin-menu-refresh` — `detail`: `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. A aplicação requer `navigation.load` ou `notifications.load`.
- `sf-admin-menu-open` — `detail`: `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. Solicita-se `item.open`, `site.switch`, `view.profile` ou `search.choose`.
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. Solicita `favourite.toggle` com `kind: "favourite"`. Quando uma camada é aberta ou fechada, informa `kind: "layer"`, a camada (`layer`), se está aberta (`open`), a origem (`source`) e o `id` da raiz de um painel flutuante ou de uma ramificação no próprio local. Em sobreposições e painéis deslizantes, `id` é `null`.
- `sf-admin-menu-save` — `detail`: `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. Solicita-se a preservação da preferência ou `view.save`.
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`. Pedidos `view.create`.
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`. Pedidos `view.rename`.
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. Pedidos `view.delete`.
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. Solicitação: `notifications.read`: `ids` — chaves lidas (vazio — todas); `payload` — `{keys, all}` porta.
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`. Pedidos `session.sign-out`.
- `sf-admin-menu-column-change` — `detail`: `{ open: boolean }`. O usuário ou página mostrou ou escondeu a coluna de seção. `open` relata sua visibilidade. A preferência é salva por usuário (`SF.Preferences`, `sf-admin-menu/main`, `second`).
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. O layout exibido do menu mudou. O campo `resolved` contém os identificadores das regras que alteraram os valores configurados. `source` é `user` quando a alteração vem de Exibição do menu no perfil, de Cmd/Ctrl+B ou do botão de fixação. É `adapt` quando a faixa de largura ou o método de entrada muda e `method` quando a página altera o painel deslizante por meio de `open`. O evento não é emitido na renderização inicial.
- `sf-host-port-request` — `detail`: `{ component: object, context: object }`. Ao conectar, perguntar à página qual é o número da porta da aplicação. A página que responder com a porta `simai.admin-navigation-port` recebe o menu; a página que não responder com nada exibe um menu padrão até que se conecte à porta. Método anterior: a página transmite a porta através de `connectPort({port})`; o evento é enviado até 01/01/2026.

### Acessibilidade

- Função: navegação (`navigation`).
- Nome acessível: obrigatório.
- Teclas: `Tab`, `Enter`, `Space`, `Escape`.
- Foco: Os menus contextuais, após serem exibidos, direcionam o foco para o primeiro item disponível. A tecla Escape retorna o foco para o botão que abriu o menu, enquanto Tab e Shift+Tab fecham o menu e retornam o foco para esse mesmo botão. O foco fora do menu não é alterado. Os botões ”Concluir” e ”Cancelar”, juntamente com a tecla Escape, fecham o modo de configuração e retornam o foco para o botão que o abriu.

### Marcação mínima

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### Origem

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## Veja também

- [Cabeçalho da página](/pt-br/smart/composite/page-header/) — barra de título na parte superior, ao lado do menu.
- [Apresentação das propriedades](/pt-br/sets/view/properties/) – cartão de anotações do conjunto `view`.
- [Administração](/pt-br/sets/admin/) — componentes, versão e carregamento do conjunto `admin`.
- [Documentação do conjunto `admin`](https://admin.simai.io/) — estrutura da administração, notificações e menu.
- [Admin Menu](/pt-br/components/internal/admin-menu/) para as classes SIMAI Framework subjacentes ao menu.
