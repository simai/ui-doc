---
title: "API JavaScript"
description: "Encontre as funções e os objetos públicos de window.SF, agrupados pela etapa em que ficam disponíveis."
---

# API JavaScript

O framework disponibiliza funções e objetos em `window.SF`. Este índice agrupa os nomes públicos pelo código que os disponibiliza e aponta para o [guia de funções](/pt-br/guide/functions/) ou a página de referência correspondente. A referência de cada componente documenta sua API de scripts, como `SF.Input` ou `SF.Tabs`.

Os nomes públicos seguem o mesmo [ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) dos atributos. Renomeações e remoções passam pelo registro de alterações. Os nomes internos do runtime em `SF.__internal` podem mudar a cada versão. Use a API pública no código das páginas. Os nomes legados diretamente em `SF`, como `SF.send` e `SF.litHtml`, permanecem disponíveis até a data indicada no registro de alterações. Seu uso é registrado em `SF.deprecations`.

Os conjuntos de componentes (pro, view, chat, mail, editor, effects e chart) disponibilizam funções por meio de `SF.package('<set>')`. Cada conjunto documenta suas funções. Veja [API dos conjuntos de componentes](/pt-br/guide/functions/loading/package/).

## API por camada

Este índice acompanha `core/contracts/public-js-api.json` da versão `ui-87018fb0417e` e é atualizado junto com a distribuição.

### Core

Estes nomes ficam disponíveis assim que `core.js` é executado.

| Nome | Finalidade | Referência |
|:---|:---|:---|
| `SF.aliases` | Lista nomes legados de eventos, opções e atributos de um elemento. | [Nomes e termos comuns](/pt-br/guide/smart-components/names/) |
| `SF.Assembly` | Fornece o runtime de montagem. | [Montagens](/pt-br/guide/smart-components/assemblies/) |
| `SF.breakpoints` | Expõe os pontos de quebra de largura aos scripts. | [Pontos de quebra](/pt-br/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | Permite copiar código em linha com um clique. | [Copiar código em linha](/pt-br/guide/functions/actions/code-copy/) |
| `SF.Composition` | Fornece funções auxiliares de composição e do editor de blocos. | [API de composição](/pt-br/guide/layouts/reference/api/) |
| `SF.copyFeedback` | Mostra o resultado de um botão de cópia personalizado por meio de uma marca de confirmação, um anúncio ao leitor de tela ou uma dica em caso de falha. | [Copiar texto](/pt-br/guide/functions/actions/copy-text/) |
| `SF.copyText` | Grava texto na área de transferência. | [Copiar texto](/pt-br/guide/functions/actions/copy-text/) |
| `SF.deprecations` | Informa os nomes legados aceitos e seus substitutos. | [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) |
| `SF.device` | Identifica o layout móvel ou desktop do componente e o tipo de ponteiro da página. Filtra itens pela configuração de dispositivos. | [Layout do dispositivo e ponteiro](/pt-br/guide/functions/screen/device/) |
| `SF.displaySettings` | Fornece as preferências de tamanho do texto, esquema de cores, espaçamento e movimento da pessoa que usa o site. | [Configurações de exibição](/pt-br/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | Inicia a primeira solicitação de uma porta declarada na marcação antes do carregamento do código do componente. | [Dados do servidor](/pt-br/guide/smart-components/data/) |
| `SF.Effects` | Nome legado do mecanismo de efeitos de fundo. Use `SF.package('effects')`. | [Efeitos de fundo](/pt-br/guide/layouts/building/background-effects/) |
| `SF.format` | Formata datas, dias, números e tamanhos de arquivos no idioma da página. | [Datas, números e tamanhos](/pt-br/guide/functions/text/format/) |
| `SF.FragmentRefresh` | Atualiza um bloco por meio de seus links e formulários sem recarregar a página. | [Atualização de um bloco](/pt-br/guide/layouts/building/block-refresh/) |
| `SF.icons` | Fornece uma lista de ícones para seleção. | [Seleção de ícones](/pt-br/guide/functions/person/icons/) |
| `SF.language` | Fornece o idioma da página e traduções adicionais dos componentes. | [Idioma da página](/pt-br/guide/functions/text/language/) |
| `SF.loadRuntime` | Carrega o runtime compartilhado dos componentes inteligentes. O Loader chama esta função. | [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) |
| `SF.locales` | Lista de idiomas do SIMAI e escolha do idioma do sistema entre eles. | [Idioma da página](/pt-br/guide/functions/text/language/) |
| `SF.longPress` | Trata o gesto de manter pressionado em listas, cartões e quadros. | [Pressão prolongada](/pt-br/guide/functions/screen/long-press/) |
| `SF.Mask` | Aplica uma máscara ao campo e formata valores conforme essa máscara. | [Máscaras de entrada](/pt-br/guide/functions/text/mask/) |
| `SF.menu` | Abre o menu de ações da página junto a um botão ou ponto e retorna o item selecionado. | [Menu de contexto](/pt-br/smart/navigation/context-menu/#um-menu-para-a-página) |
| `SF.newTabLink` | Adiciona ou reaplica o indicador e o texto acessível dos links que abrem uma nova aba. | [Links](/pt-br/components/navigation/link/#nova-aba) |
| `SF.notifications` | Expõe as configurações da área de notificações e as mensagens exibidas. | [Notificações](/pt-br/guide/functions/actions/notify/) |
| `SF.notify` | Exibe uma mensagem na área de notificações da página. | [Notificações](/pt-br/guide/functions/actions/notify/) |
| `SF.package` | Retorna a API registrada por um conjunto de componentes. | [API dos conjuntos de componentes](/pt-br/guide/functions/loading/package/) |
| `SF.pageLanguage` | Retorna o idioma efetivo de um nó da página. | [Texto do componente](/pt-br/guide/functions/text/page-text/) |
| `SF.pageText` | Retorna um texto do componente no idioma do nó. | [Texto do componente](/pt-br/guide/functions/text/page-text/) |
| `SF.Position` | Mantém um painel flutuante alinhado à sua âncora. | [Posicionamento por âncora](/pt-br/guide/functions/screen/position/) |
| `SF.Preferences` | Armazena preferências pessoais, como ordem, largura e classificação. | [Preferências da visualização](/pt-br/guide/functions/person/preferences/) |
| `SF.readingPosition` | Salva a posição de leitura em uma coluna com rolagem. | [Posição de leitura](/pt-br/guide/functions/screen/reading-position/) |
| `SF.ready` | Aguarda o início do Loader. Pode ser usada como promessa ou chamada como função. | [Inicialização do Loader](/pt-br/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | Navega substituindo a região de conteúdo da página. | [Navegação por região da página](/pt-br/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | Fornece regras de carregamento e registra pacotes de componentes. | [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes) |
| `SF.runtimeModule` | Disponibiliza um módulo compartilhado do runtime para um componente inteligente compilado. | [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) |
| `SF.safeHref` | Verifica se uma URL pode ser mantida no link. | [HTML externo](/pt-br/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | Higieniza o HTML externo antes de inseri-lo na página. | [HTML externo](/pt-br/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | Atalhos de teclado da página: registro, conflitos e gravação de teclas. | [Dica: atalho de teclado](/pt-br/smart/feedback/tooltip/) |
| `SF.tags` | Lista as tags legadas dos componentes inteligentes renomeados. | [Nomes e termos comuns](/pt-br/guide/smart-components/names/) |
| `SF.workspace` | Controla a lista, a área principal e o painel do espaço de trabalho. | [Espaço de trabalho](/pt-br/guide/layouts/building/workspace/) |

### Loader

Estes nomes ficam disponíveis juntos quando o Loader inicia, após `sf-loader-init` ou `await SF.ready`.

| Nome | Finalidade | Referência |
|:---|:---|:---|
| `SF.create` | Cria um elemento de componente pelo nome. | [Criar um elemento](/pt-br/guide/functions/loading/create/) |
| `SF.createAsync` | Cria um elemento e aguarda a definição de sua tag. | [Criar um elemento](/pt-br/guide/functions/loading/create/) |
| `SF.Loader` | Carrega componentes sob demanda e observa a inserção de nova marcação. | [Carregamento sob demanda](/pt-br/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | Carrega a base dos componentes inteligentes. | [Carregar a base dos componentes inteligentes](/pt-br/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | Fornece uma promessa para a base dos componentes inteligentes, independentemente de como ela for carregada. | [Carregar a base dos componentes inteligentes](/pt-br/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | Nome legado de `SF.whenDefined`. | [Aguardar um elemento](/pt-br/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | Aguarda a definição de um elemento inteligente. | [Aguardar um elemento](/pt-br/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | Carrega o conjunto de renderizadores de campos. | [Campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/) |

### Base dos componentes inteligentes

Estes nomes ficam disponíveis ao carregar o primeiro componente inteligente da página ou após `await SF.loadSmartBase()`.

| Nome | Finalidade | Referência |
|:---|:---|:---|
| `SF.html` | Tag de template para renderizar elementos inteligentes. | [Componentes inteligentes personalizados](/pt-br/guide/functions/loading/smart/) |
| `SF.nothing` | Representa uma posição vazia no template. | [Componentes inteligentes personalizados](/pt-br/guide/functions/loading/smart/) |
| `SF.render` | Renderiza um template em um nó. | [Componentes inteligentes personalizados](/pt-br/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Classe-base de um elemento inteligente. | [Componentes inteligentes personalizados](/pt-br/guide/functions/loading/smart/) |
| `SF.smart` | Fornece a classe-base e os auxiliares para componentes inteligentes personalizados. | [Componentes inteligentes personalizados](/pt-br/guide/functions/loading/smart/) |

### Scripts dos componentes

Cada objeto fica disponível quando o Loader carrega o componente correspondente à marcação da página. Consulte os métodos na referência do componente.

| Nome | Referência |
|:---|:---|
| `SF.AdminMenu` | [Base do menu administrativo](/pt-br/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [Distintivos](/pt-br/components/feedback/badges/#selo-ancorado) |
| `SF.ButtonGroup` | [Grupo de botões](/pt-br/components/actions/button-group/#javascript) |
| `SF.Carousel` | [Carrossel](/pt-br/components/overlays-media/carousel/) |
| `SF.Checkbox` | [Caixa de seleção](/pt-br/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [Área de transferência](/pt-br/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [Camada do editor](/pt-br/smart/editor/composition-overlay/#métodos) |
| `SF.CountryCode` | [Código do país](/pt-br/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [Download de arquivo](/pt-br/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [Campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [Envio de arquivos](/pt-br/components/forms/file-upload/#javascript) |
| `SF.Flag` | [Bandeira](/pt-br/components/content/flag/#javascript) |
| `SF.Gallery` | [Galeria](/pt-br/smart/content/gallery/#visualizador-sem-um-elemento-de-galeria) |
| `SF.Highlight` | [Realce de código](/pt-br/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [Editor em linha](/pt-br/smart/editor/inline-editor/#métodos) |
| `SF.Input` | [Campos de texto](/pt-br/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [Barra de progresso](/pt-br/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [Escala de progresso](/pt-br/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [Botões de opção](/pt-br/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [Controle deslizante de intervalo](/pt-br/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [Redimensionamento](/pt-br/smart/overlays/resizer/#métodos) |
| `SF.Scrollbar` | [Barra de rolagem](/pt-br/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [Carrossel de conteúdo](/pt-br/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [Arrastar e soltar](/pt-br/smart/editor/sortable/#métodos) |
| `SF.Spinner` | [Indicador de carregamento](/pt-br/components/feedback/spinner/#javascript) |
| `SF.Switch` | [Interruptor](/pt-br/components/forms/switch/#javascript) |
| `SF.Tab` | [Abas: nomes legados](/pt-br/components/navigation/tabs/#nomes-anteriores) |
| `SF.Tabs` | [Abas](/pt-br/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [Área de texto](/pt-br/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [Cores: temas no código](/pt-br/smart/forms/color/#tema-por-código) |
| `SF.Toast` | [Notificações temporárias](/pt-br/components/feedback/toast/#javascript) |
| `SF.Tree` | [Árvore](/pt-br/components/navigation/tree/#javascript) |
| `SF.Verification` | [Código de verificação](/pt-br/components/forms/verification/#javascript) |

## Veja também

- [Funções](/pt-br/guide/functions/) organiza os exemplos de funções por tarefa.
- [Como funciona o Loader](/pt-br/guide/connection/loader/) explica a inicialização da página e quando cada nome fica disponível.
- [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) descreve como os nomes públicos são renomeados e removidos.
