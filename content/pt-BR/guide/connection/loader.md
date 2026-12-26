---
title: "Como funciona o Loader"
description: "O Loader identifica classes e tags do framework na marcação da página e carrega os módulos necessários."
---

# Como funciona o Loader

O Loader encontra as classes e tags do framework na página e carrega apenas os módulos necessários. As regras, dependências, entradas de cache, eventos e pacotes de componentes determinam quais arquivos são carregados e quando ficam disponíveis.

## Como o Loader escolhe os módulos

Em geral, uma página usa apenas parte do framework. O Loader examina a marcação renderizada, identifica as classes e tags do framework e carrega os módulos CSS e JavaScript correspondentes.

**Escreva as classes e tags do framework na marcação.** O Loader descobre os arquivos correspondentes, inclusive os necessários para a [marcação inserida depois](#observação-de-mudanças-na-página).

## Regras de carregamento

Cada módulo do repositório de origem tem um `rule.js` que ensina o Loader a reconhecê-lo na marcação. A compilação reúne as regras no registro `SF.RuleLoader` (`distr/rule/` na distribuição). Cada [pacote de componentes](#pacotes-de-componentes) fornece seu próprio arquivo de regras.

Há três tipos de regra.

**Utilitário.** Uma expressão regular identifica o nome da classe. A chave da regra indica o módulo e o ponto de quebra:

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

A expressão acima está abreviada. A classe `gap-2` corresponde à regra, então o Loader carrega `gap/default`.

**Componente baseado em classes.** A regra especifica uma expressão de correspondência e os recursos que devem ser carregados:

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Componente inteligente.** A regra especifica as tags e dependências:

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

Internamente, as regras de componentes inteligentes usam o prefixo `cl-`. Os diretórios da distribuição o omitem: `cl-input-date` corresponde a `smart/input-date/`. Na marcação e no código do projeto, use a tag `<sf-input-date>`.

O registro completo da versão, `distr/rule/rule.json`, lista nome, tags, tipo e dependências de cada regra. O Core inclui as mesmas regras em `distr/core/js/core-rules.js`.

## Módulos de utilitários e pontos de quebra

Os utilitários são agrupados por finalidade (`gap`, `display`, `font-size`, entre outras). Cada módulo tem arquivos próprios para os pontos de quebra `default`, `sm`, `md`, `lg`, `xl` e `xxl`. Alguns também incluem arquivos para os estados `hover`, `focus`, `focus-visible` e `active`. A classe `gap-2` carrega apenas `utility/gap/default/`. Uma classe com a condição `md:` carrega também `utility/gap/md/`. Veja [Condições dos utilitários](/pt-br/guide/utilities/conditions/).

Alguns módulos têm extensões, como `width-ext` ou `background-size-ext`. Elas contêm valores menos comuns e só são carregadas se a página usar esses valores.

O Loader monta a URL a partir do nome e do tipo do módulo:

| Módulo | URL |
|:---|:---|
| Utilitário `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| Componente `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` e `…/js/buttons.min.js` |
| Componente inteligente `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| Componente inteligente `cl-catalog` do pacote `shop` | `<base>/catalog/js/catalog.min.js`, em que `<base>` é o [diretório do pacote](#pacotes-de-componentes) |

A tabela mostra os arquivos minificados solicitados por padrão. No modo de depuração, o Loader usa as mesmas URLs sem `.min`. Veja [Arquivos minificados](#arquivos-minificados).

Por padrão, um componente inteligente recebe os estilos de um componente baseado em classes, carregado como dependência. Assim, não precisa carregar uma folha de estilo própria.

## Dependências

O campo `relation` lista os módulos necessários. Para `<sf-input-date>`, a lista inclui o calendário baseado em classes, o campo de entrada inteligente, os botões, os botões de ícone e os ícones. O Loader carrega as dependências antes do componente e aguarda sua disponibilidade. Na página, basta adicionar a tag do campo de data.

Cada dependência é carregada uma única vez por página, mesmo que vários componentes a utilizem.

**Dependências sob demanda.** Alguns recursos só aparecem após uma interação: um editor de filtros, um seletor de data ou um editor de um tipo de célula que talvez nem seja exibido. Marque essas dependências com `lazy: true`. O trecho a seguir vem da regra `sf-table` do pacote `pro`:

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

Nem o componente nem a primeira exibição da página aguardam uma dependência sob demanda. Após `sf-loader-ready`, o Loader busca essas dependências aos poucos enquanto o navegador está ocioso. Se o elemento aparecer na marcação ou o código o solicitar explicitamente, por exemplo com `SF.Loader.ensurePlugin('cl-input-date')`, o carregamento é imediato. Se o código cria o elemento e precisa usá-lo logo em seguida, aguarde `customElements.whenDefined('sf-input-date')` antes.

## O que acontece ao abrir a página

1. **Core.** `core.js` atribui a classe de tema a `<html>` com base no cookie `sf-theme` ou na preferência do sistema. Se necessário, define `dir` e oculta `body` até a página estar pronta para evitar uma exibição momentânea sem estilos.
2. **Regras e Loader.** O Core carrega o registro de regras e o Loader.
3. **Cache.** Se a página já foi visitada e `cacheVersion` e `pluginListVersion` estão definidos, o Loader começa a buscar os módulos da [lista em cache](#cache-e-versões-nas-urls) antes de examinar a marcação.
4. **Leitura da marcação.** Após carregar o documento, o Loader percorre o DOM e compara tags de componentes inteligentes, ícones, atributos e classes com as regras. Ignora `script`, `style`, `head`, `meta`, `link` e elementos marcados com `data-sf-observer="ignore"`, inclusive seus descendentes. Examina SVG em linha: as classes `svg-*`, `fill-*` e `stroke-*` em `<svg>`, `<g>` e nas formas carregam os módulos correspondentes.
5. **Carregamento.** O Loader busca em paralelo os módulos descobertos e as dependências, priorizando contêineres, flex, grid, espaçamento e dimensões. Assim que o primeiro elemento inteligente entra na fila, o Core solicita a [base comum dos componentes inteligentes](#base-comum-dos-componentes-inteligentes).
6. **Página pronta.** Quando o primeiro lote termina de carregar e a base comum chega, caso tenha sido solicitada, o Loader dispara `sf-loader-ready` e exibe `body`.
7. **Dependências sob demanda.** Após `sf-loader-ready`, o Loader busca as [dependências sob demanda](#dependências) restantes.

Se o carregamento demorar mais de 300 ms, aparece um indicador. Para desativá-lo, use `SF_BOOT_CONFIG = {preloader: {enabled: false}}`.

## Observação de mudanças na página

Após a primeira leitura, o Loader usa `MutationObserver` para observar novos nós e mudanças de classes ou atributos. Agrupa as alterações em intervalos de cerca de 100 ms. Assim, a inserção de um fragmento grande resulta em uma única leitura do lote.

A marcação obtida via AJAX, gerada por um modelo no navegador ou inserida por um script carrega os módulos da mesma forma que a marcação inicial.

Para excluir uma subárvore, como um widget externo ou editor de código, marque sua raiz com `data-sf-observer="ignore"`.

Em páginas com Hotwire Turbo, o Loader reinicia seu estado durante a navegação e examina a nova página.

## Cache e versões nas URLs

O Loader acompanha separadamente os módulos da página, os identificadores de versão e os arquivos ausentes.

**Lista de módulos da página.** Após o carregamento, o Loader salva a lista de módulos em `localStorage`. A lista e os registros de arquivos ausentes só sobrevivem a um recarregamento quando `cacheVersion` e `pluginListVersion` estão definidos. Na ausência de um deles, o Loader limpa os dados armazenados ao iniciar. A chave deriva da URL da página. Em URLs que terminam com um ID, o Loader descarta o último segmento para que páginas de detalhes do mesmo tipo compartilhem a lista. Na próxima visita, inicia imediatamente o carregamento dos módulos salvos e ainda examina a marcação em busca do que faltar.

**Identificador de versão na URL.** Quando `cacheVersion` ou `pluginListVersion` está definido, o Loader acrescenta `sf_v=<version>` à URL de cada arquivo. Alterar o identificador gera novas chaves de cache para o navegador e a CDN. O Loader também limpa a lista de módulos salva.

**Escolha dos identificadores.** Use uma string não vazia. O Loader a compara diretamente com o valor salvo. Para uma cópia local, defina os dois identificadores com o ID da versão, como `ui-87018fb0417e`: o identificador muda exatamente quando a versão muda. Veja [Configurações globais](/pt-br/guide/connection/project-setup/#configurações-globais).

**Arquivos ausentes.** O Loader registra quando falta um módulo JavaScript e evita repetir a requisição. Se uma folha de estilo falhar, ele remove a entrada incompleta e tenta de novo no próximo carregamento da página.

Para limpar a lista salva, abra a página com `?loader_clear=Y`. Os registros do cache usam um formato com prefixo. O Loader ignora registros em outros formatos e reconstrói o cache.

## Plano pré-compilado para produção

Na descoberta dinâmica, a primeira exibição aguarda a leitura da marcação pelo Loader. Projetos com etapa de compilação podem identificar e incluir os módulos iniciais antecipadamente. A distribuição `ui` contém `scripts/plan-framework-assets.py`, que lê o HTML final e o mesmo registro de regras usado pelo Loader e gera um plano de recursos para a primeira exibição.

Declare os módulos pré-carregados em `window.SF_PRELOADED` antes de iniciar o Core. A partir disso, o Loader:

- Considera carregados os módulos da lista.
- Mantém `body` visível e sinaliza imediatamente que está pronto.
- Ignora a lista de módulos em `localStorage`.
- Continua descobrindo e carregando módulos para a marcação adicionada depois.

Sem `SF_PRELOADED`, o Loader faz sua leitura dinâmica habitual. Projetos sem etapa de compilação não precisam mudar.

## Arquivos minificados

O Loader solicita módulos minificados (`<name>.min.js` e `<name>.min.css`). A página pode incluir o Core minificado (`core/css/core.min.css` e `core/js/core.min.js`) ou legível (`core/css/core.css` e `core/js/core.js`). A entrada minificada carrega as partes minificadas do Core. Quando um módulo não tem arquivo minificado, o Loader carrega a versão legível uma vez.

Para solicitar módulos legíveis durante a depuração, use uma das opções:

- Defina `window.SF_BOOT_CONFIG = {minified: false}` antes de `core.js`.
- Adicione `?sf-debug` à URL da página.
- Adicione `data-sf-debug` a `<html>`.

Essas opções afetam os módulos buscados pelo Loader. O script de entrada do Core determina o formato das próprias partes: `core.js` carrega arquivos legíveis e `core.min.js` carrega arquivos minificados. Se a página já incluiu qualquer uma das formas de um arquivo, o Loader não o carrega de novo.

Os módulos legíveis estão na distribuição completa do repositório `ui`. O [pacote npm `@simai-studio/ui`](/pt-br/guide/connection/delivery/#pacote-npm) servido pelas CDNs inclui o Core nos dois formatos, mas só distribui os módulos de utilitários, componentes e componentes inteligentes na forma minificada. Quando um script ou folha de estilo legível está ausente, o Loader tenta a versão minificada uma vez. Assim, o modo de depuração funciona com o pacote npm e os elementos inteligentes são definidos mesmo com os módulos minificados. Para inspecionar módulos legíveis, hospede a distribuição completa.

## Base comum dos componentes inteligentes

Os componentes inteligentes da página compartilham `core/js/smart-base.js` (ou `smart-base.min.js`). Esse arquivo inclui Lit, a classe-base, o suporte ao idioma da página, o posicionamento e o espaçamento dos controles. Assim que o primeiro elemento inteligente entra na fila de carregamento, o Core busca a base ao lado do script de entrada, no mesmo formato: `smart-base.min.js` para `core.min.js` ou `smart-base.js` para `core.js`. Páginas sem elementos inteligentes não carregam a base automaticamente.

Os módulos dos componentes inteligentes não incluem a base. Cada um aguarda a base por meio de `SF.runtimeModule(id)` e depois registra seu elemento. A tag pode ainda não estar definida ao terminar o carregamento do script. Aguarde `SF.whenDefined(name)` ou `customElements.whenDefined(name)`. Quando a base chega, `window` recebe `sf-runtime-ready`.

Se incluir scripts manualmente, sem o Loader, coloque `smart-base.js` depois de `core.js`. Se também omitir o Core, coloque a base antes dos módulos de componentes inteligentes.

## Ícones

Uma página costuma usar apenas algumas dezenas dos muitos glifos da fonte Material Symbols. O Loader encontra os ícones em `.sf-icon` e `<sf-icon>`, solicita ao serviço uma fonte contendo apenas esses glifos e a aplica quando estiver pronta. Quando surgem outros ícones, solicita um subconjunto ampliado. Os estilos `outlined`, `rounded` e `sharp` são tratados separadamente.

Os ícones visíveis permanecem no lugar enquanto a fonte ampliada é baixada. Só o novo ícone aguarda. Por exemplo, se um botão de tema troca `light_mode` por `dark_mode`, o novo ícone permanece oculto até a chegada do glifo, para não exibir o nome do ícone como texto.

Se o serviço estiver indisponível, o Loader usa as fontes completas de `<sfPath>/component/icons/fonts/` e registra um diagnóstico por estilo. Nenhuma URL `@latest` é usada. A marcação não precisa de configuração especial para essa alternativa. Para configurar o carregamento, o estilo padrão ou a URL do serviço, use `SF_BOOT_CONFIG.icons`.

Cada requisição retorna uma fonte com todos os ícones identificados até aquele momento. Um ícone descoberto apenas após a chegada dos dados pode provocar uma segunda requisição. Declare os ícones esperados em `SF_BOOT_CONFIG.icons.preload` como nomes ou entradas `{icon, weight, filled, grade, opticalSize, type}`. Um componente que descobre ícones durante a execução pode passar essas mesmas entradas a `SF.Loader.preloadIcons([...])` a tempo da primeira requisição. Durante o carregamento inicial da fonte, a raiz tem `data-sf-icons="subset-pending"` e os ícones ficam ocultos. Veja [Ícones](/pt-br/components/content/icons/#javascript).

## Eventos do Loader

| Evento | Alvo | Quando ocorre |
|:---|:---|:---|
| `sf-loader-init` | `window` | O Loader foi inicializado. `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers` e `SF.RuleLoader.registerPackage` estão disponíveis. `SF.ready` é resolvida nesse momento. Um listener registrado mais tarde perde o evento. Use `SF.ready` quando não souber em que momento o código será executado. |
| `sf-loader-ready` | `window` | O primeiro lote de módulos terminou de carregar. O evento ocorre uma única vez. |
| `sf-runtime-ready` | `window` | A [base comum dos componentes inteligentes](#base-comum-dos-componentes-inteligentes) chegou, incluindo os módulos do runtime usados na compilação dos scripts dos componentes. |
| `sf-smart-base-ready` | `window` | A classe-base foi carregada e `SF.smart` está disponível. Ocorre uma vez por página. Use `await SF.loadSmartBase()` para tratar também o caso em que a base já chegou. |
| `sf-theme-change` | `window` | O tema ou sua preferência mudou. Contém `detail: {theme, preference}`. Também ocorre quando o Loader seleciona o tema inicial. Veja [Como a página seleciona o tema](/pt-br/guide/colour/themes/#como-a-página-seleciona-o-tema). |
| `component:ready` | `document` | Um componente baseado em classes foi registrado. `detail.name` é o nome no registro, por exemplo `Inputs`. O objeto `SF.<Name>` já foi atribuído. |

**Quando cada nome de `SF.*` fica disponível.** O Core é carregado em etapas. Uma chamada antes da etapa correspondente pode produzir `undefined` ou um `TypeError`.

| API | Disponibilidade | Como aguardar |
|:---|:---|:---|
| `SF.Composition`, `SF.Position`, `SF.Mask`, [`SF.RegionNavigation`](/pt-br/guide/layouts/building/region-navigation/), [`SF.Effects`](/pt-br/guide/layouts/building/background-effects/), [`SF.Preferences`](/pt-br/guide/smart-components/view-preferences/), [`SF.notify` e `SF.notifications`](/pt-br/guide/functions/actions/notify/), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready` e `SF.RuleLoader` (inicialmente vazio) | Assim que `core.js` é executado | Disponível imediatamente |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Juntos, após o carregamento assíncrono do Loader | `await SF.ready` |
| `SF.Loader.theme` (`light` ou `dark`, o tema ativo) e `SF.Loader.themePreference` (`system`, `light` ou `dark`, a preferência do usuário) | As propriedades chegam com `SF.Loader` e recebem valores quando o Loader seleciona o tema inicial. | `sf-theme-change` ocorre pela primeira vez durante a inicialização. |
| `SF.smart` (`SfBaseElement`, `html`, `nothing` e funções auxiliares) | Ao carregar o primeiro elemento inteligente ou após `await SF.loadSmartBase()`. Não está presente em páginas sem esses elementos, salvo se carregada explicitamente. | Após `sf-loader-init`, use `await SF.loadSmartBase()`. |
| Objetos de componentes baseados em classes, como `SF.Input`, `SF.Toast` e `SF.Tabs` | Quando o Loader encontra a marcação do componente e o carrega. Sem a marcação, o objeto não existe. | Após `sf-loader-init`, use `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`. O callback é executado imediatamente se o componente já estiver carregado. Caso contrário, aguarda o registro e a atribuição de `SF.<Name>`. O nome no registro (`Inputs`, `Modal`) pode diferir do nome do objeto (`SF.Input`). |
| Elemento inteligente na página | Após carregar e registrar a tag | Para criar um elemento, use `await SF.createAsync('input-date')`. Para marcação existente, use `await SF.whenDefined('sf-input-date')` e, depois, `await element.whenRendered()`. Veja [Aguardar a definição do elemento](/pt-br/guide/smart-components/page/#aguardar-a-definição-do-elemento). |

Este exemplo aguarda o Loader e a base dos componentes inteligentes. Funciona antes e depois de `sf-loader-init`:

```js
const SF = await window.SF.ready;   // window.SF com o Loader pronto
await SF.loadSmartBase();           // SF.smart já está disponível
```

**`SF.ready` sinaliza a inicialização do Loader.** Está disponível em `window.SF` assim que `core.js` é executado, antes do próximo script.

- `await SF.ready`, `SF.ready.then(fn)` e `Promise.resolve(SF.ready)` são resolvidas com `window.SF` quando o Loader dispara `sf-loader-init`. Chamadas posteriores recebem uma promessa já resolvida. A promessa nunca é rejeitada.
- Chamar `SF.ready(fn)` executa `fn` quando o Loader está pronto e o documento foi analisado. Se as duas condições já estiverem satisfeitas, o callback será executado de forma síncrona.
- A página tem uma única `SF.ready`. Um segundo script do Core ou pacote de componentes a preserva.
- Para scripts executados antes de `core.js`, coloque um callback em `SF_ON_READY`. Ele recebe `window.SF` quando `SF.ready` é resolvida:

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

Ao criar ou aguardar elementos:

- `SF.whenDefined()` aguarda o registro sem carregar o módulo. Coloque o elemento na marcação ou carregue-o de outra forma. Para criar um elemento que ainda não está na página, use `SF.createAsync()`. Essa função cria o elemento, carrega seu módulo e aguarda o registro da tag.
- Nomes curtos em `SF.create()`, `SF.createAsync()` e `SF.whenDefined()` designam elementos do framework. Por exemplo, `'button'` significa `sf-button`. Uma tag completa de pacote como `shop-catalog` conserva o nome quando declarada nas [regras do pacote](#pacotes-de-componentes).
- **É possível aguardar uma tag de pacote antes da chegada das regras.** Antes do registro do pacote, `SF.whenDefined('shop-catalog')` aguarda tanto `shop-catalog` quanto `sf-shop-catalog` e é resolvida assim que uma das duas é definida. Um nome sem hífen sempre designa um elemento do framework.
- Para chamar `SF.RuleLoader.registerPackage()` logo depois de `core.js`, use primeiro `await SF.ready`.

## Pacotes de componentes

Um **pacote de componentes** reúne componentes inteligentes em um diretório próprio com regras de carregamento próprias. O mesmo Loader carrega componentes do framework e dos pacotes. A distribuição `ui` e suas regras não incluem esses componentes de pacote. O produto declara o pacote com um nome próprio. Veja [Pacotes de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos).

O pacote de produto `pro` contém dezessete elementos, entre eles `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, elementos de conversa `sf-chat-*`, elementos do editor de e-mail `sf-mail-*` e `sf-content-editor`. Declare [`pro`](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos) nas páginas que os utilizam. O pacote pré-compilado é publicado como uma versão de `simai/ui-pro`. Veja [Pacote pro pré-compilado](/pt-br/guide/introduction/structure/#distribuição-pronta-do-pacote-pro). Os exemplos abaixo usam um pacote fictício `shop` para ilustrar o mesmo processo.

Até 1º de janeiro de 2027, o Loader trata a [declaração legada `packages.larena`](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos) como `pro` e registra o uso em `SF.deprecations`.

Os pacotes seguem a [norma `simai.component-package`](/pt-br/guide/standards/map/#pacote-de-componentes-simai-component-package) e são compilados com [`sf-build`](/pt-br/guide/introduction/structure/#compilar-um-pacote-com-sf-build). A declaração do pacote e seu arquivo de regras estendem o Loader sem alterar o código ou os arquivos do framework. Veja o princípio 8 em [Princípios](/pt-br/guide/introduction/principles/). A edição 1.1.1 da norma valida os manifestos dos pacotes com o esquema 2.5.0, o mesmo dos componentes do framework. A edição 1.0.0 fixava o esquema 2.2.0. Os requisitos permanecem os mesmos.

**Declare o pacote.** Defina o local de cada pacote em `window.SF_BOOT_CONFIG.packages` antes de incluir `core.js`. Este exemplo carrega cópias locais do framework e do pacote `shop`:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Com essa configuração:

- O Loader carrega `<base>/rule.js` antes da primeira leitura da marcação. A página dispensa uma tag de script separada para as regras.
- Use tags de pacote, como `<shop-catalog>`, do mesmo modo que outras tags de componentes inteligentes. O Loader encontra os arquivos no diretório do pacote.
- Componentes de pacote estendem `SfBaseElement`. Seus textos seguem o idioma da página, e os componentes são renderizados novamente quando `SF.language.use()` muda o idioma.

**Prefixos de tags de pacote.** Use o [prefixo do responsável pelo pacote](/pt-br/guide/standards/map/#pacote-de-componentes-simai-component-package) para uma nova tag, por exemplo `shop-catalog`. O framework reserva `sf-` para seus próprios elementos. O Loader carrega qualquer tag declarada por uma regra do pacote. Somente regras de pacotes podem declarar tags fora de `sf-`. Como a regra declara a tag completa, não há configuração de prefixo separada. `SF.create('shop-catalog')` preserva o nome, enquanto `SF.create('button')` corresponde a `sf-button`. Componentes transferidos do framework para um pacote mantêm as tags `sf-` originais, como `sf-table`, `sf-data-view`, `sf-property-view` e `sf-admin-menu` em `pro`.

Campos da declaração de pacote:

| Campo | Significado |
|:---|:---|
| Nome (chave em `packages`) | Letras latinas minúsculas, dígitos e hífens, começando por uma letra. O Loader registra as regras do pacote com esse nome. |
| `base` | Diretório com as pastas dos componentes, estruturado como `distr/smart/`: `<base>/<folder>/js/<folder>.js` e `<base>/<folder>/css/<folder>.css` |
| `rule` | URL opcional do arquivo de regras. O padrão é `<base>/rule.js`. |

**Arquivo de regras.** Use um script comum que chame `SF.RuleLoader.registerPackage` uma vez:

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

Use o mesmo formato das [regras de componentes inteligentes do framework](#regras-de-carregamento). O Loader associa cada regra ao nome do pacote e carrega o componente do diretório desse pacote. Cada dependência mantém sua origem. Por exemplo, quando uma regra de pacote depende de `cl-icons`, os ícones vêm do diretório `distr/smart/` da distribuição do framework.

O segundo argumento de `registerPackage` também pode incluir o diretório em `{rules, base}`. Se tanto ele quanto a declaração da página indicarem um diretório base, prevalece a declaração da página. O local dos arquivos depende da implantação.

Você pode chamar `registerPackage` depois da inicialização. O Loader examina a página novamente e carrega os elementos correspondentes que apareceram antes das regras.

**Falhas no carregamento de pacotes.** O Loader distingue as buscas em pacotes das buscas por componentes inteligentes do framework. Ele emite um aviso por regra, identificando a tag e o motivo da falha:

- A regra menciona um pacote não declarado.
- O pacote não tem diretório `base`.
- O arquivo de regras não carregou ou não registrou regras.

**Arquivos ausentes.** O Loader registra os arquivos de pacote ausentes com um nome qualificado, como `shop::cl-catalog`. Portanto, um `404` de pacote não oculta um arquivo do framework de mesmo nome, nem o contrário. Veja [Cache e versões nas URLs](#cache-e-versões-nas-urls).

**Idioma.** Os componentes de pacote usam o mesmo idioma da página que os do framework. `SF.language.use()` atualiza ambos. Veja [Idioma da interface](/pt-br/guide/size-and-type/language/).

**Referência do pacote.** Uma versão do framework pode fornecer uma referência de pacote legível por máquina em `distr/core/contracts/packages/<name>.package.json`. Ela lista os elementos, as regras, os diretórios e as dependências do pacote no framework. Os arquivos dos componentes são fornecidos separadamente. Quando a referência está presente, o comprovante do pacote confere suas regras com ela. Uma divergência impede a geração do comprovante. Veja [Pacotes de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos).

Requisitos dos pacotes:

- Declare o pacote em `SF_BOOT_CONFIG.packages` antes de `core.js`.
- Carregue uma compilação cujo comprovante indique a [versão do framework](/pt-br/guide/connection/versions/) da página.
- Prefira um caminho separado para cada compilação do pacote que inclua o commit de origem, como `/assets/pro/<package-commit>/smart`. Os exemplos da documentação seguem essa convenção. Os arquivos dos pacotes e do Core recebem o mesmo [identificador de versão](#cache-e-versões-nas-urls). Um caminho distinto garante novas URLs para uma nova compilação.
- Mantenha os arquivos do pacote fora de `distr/smart/`. O Loader os procura no diretório declarado.
