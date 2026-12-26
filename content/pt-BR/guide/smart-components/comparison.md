---
title: "Comparação com o modelo anterior de componentes"
description: "Compare as classes SfBaseElement e os arquivos smart.manifest.json escritos à mão com seus equivalentes no padrão de componentes inteligentes do SIMAI Framework."
---

# Comparação com o modelo anterior de componentes

Antes do padrão, os componentes inteligentes do SIMAI Framework estendiam `SfBaseElement` e os autores escreviam `smart.manifest.json` à mão. As tabelas relacionam os conceitos anteriores aos atuais. A migração ocorreu por família de componentes, a cada lançamento do par de distribuições, de `ui-8e0b5505db8f` até `ui-363de49bdfa8`. Desde `ui-e84590925e63`, todos usam o formato de diretório 1.4. Os nomes antigos de eventos e métodos ainda funcionam como aliases. Consulte os prazos em [Nomes e vocabulário](/pt-br/guide/smart-components/names/#aliases-de-nomes-anteriores).

Novos componentes seguem o padrão desde a primeira versão. Um adaptador fornece a interface durante a migração para um componente que ainda não tem um manifesto. Este é o único propósito do adaptador.

## Estrutura e interface

| Conceito anterior | Equivalente atual | Referência |
|:---|:---|:---|
| Atributos e propriedades (`static props`, `inputs`) | **Configurações** (`settings`) e **valores** (`values`). Declare um valor editável para o usuário uma vez no `values`. | [Modelo de componentes](/pt-br/guide/smart-components/model/) |
| Estado do componente | Exponha valores através da interface e estados visíveis através de atributos host em `host-states`. | [Estado na marcação](/pt-br/guide/smart-components/markup/#o-estado-aparece-na-marcação) |
| Métodos públicos (`methods`) | **Ações** (`actions`) retornam o `applied` ou `refused`. Os métodos são gerados. Leia diretamente os valores. | [Ações e resultados](/pt-br/guide/smart-components/model/#ações-e-resultados) |
| Classe `SfBaseElement`, `index.js`, `rule.js`, `meta.mjs` | Uma pasta tem cinco entradas mantidas pelo autor: `component.json`, `examples.json`, `index.js` com `js/`, `lang/<language>.json` e `docs.md`. A compilação gera a regra Loader, entrada de registro e outros arquivos. | [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) |
| Métodos superáveis (`onConnected`, `beforeRender`, etc.) | O `behaviour.js` contém valores calculados e implementações de ação. Use os eventos de renderização de base. | [Interface básica](/pt-br/guide/smart-components/model/#interface-básica) |
| Modelo literário e `templateContext()` | O padrão visa **HTML modelos** com `{{…}}`, `:attr`, `@event`, `if` e `each … key`, compilados para Lit no momento da construção. A maioria dos componentes atualmente renderizar marca em JavaScript (`js/templates/`). | [Marcação e templates](/pt-br/guide/smart-components/markup/) |
| Modelo externo (`template="compact"`) | Armazene `template.<name>.html` no diretório dos componentes. Nomeie modelos por layout. | [Aparência](/pt-br/guide/smart-components/look/) |
| Membros de elementos de base pública `refresh(reason)`, `set()` e `state` | Agora `rerender`, `assign` e `#state` privado, com pseudônimos para os nomes antigos. Isto liberta o `refresh` para a ação de vocabulário. | [Interface básica](/pt-br/guide/smart-components/model/#interface-básica) |
| Fendas povoadas a partir das crianças tagøs | Insira o conteúdo original sem copiá-lo. As fendas suportam `accepts` e `each`. | [Slots](/pt-br/guide/smart-components/slots/) |
| Marcadores e esqueletos antes das cargas de código | Cada exemplo fornece marcação estática que o componente toma em uma moldura. | [Marcação estática](/pt-br/guide/smart-components/markup/#marcação-estática) |
| Compatibilidade com a versão do componente e a tela | O registro e o arquivo de bloqueio armazenam uma impressão digital **contrato**. Um papel pode pin `part@<major>`. Se um membro que a montagem usa alterações, o carregamento rejeita a parte. | [Impressão digital do contrato](/pt-br/guide/smart-components/folder/#impressão-digital-do-contrato) |
| Manejadores e temporizadores limpos pelo componente | **O escopo de instância** liga um sinal de abortamento para que ele termine com a instância. | [Escopo da instância](/pt-br/guide/smart-components/assemblies/#escopo-da-instância) |
| Salvar um manifesto em uma ferramenta | Escreva novos arquivos em forma canônica e conserve bytes inalterados em arquivos existentes. Ferramentas de IA editar com o JSON Patch. | [Formato do arquivo de manifesto](/pt-br/guide/smart-components/folder/#formato-do-arquivo-de-manifesto), [Aplicar uma alteração ao manifesto](/pt-br/guide/smart-components/ai/#aplicar-uma-alteração-ao-manifesto) |

## Eventos

| Conceito anterior | Equivalente atual | Referência |
|:---|:---|:---|
| Eventos separados pelo colão (`sf-menu:navigate`, `modal:after-close`) | `<tag>-<verb>` e `<tag>-<verb>ed`. Os nomes antigos têm alias datados. | [Nomes de eventos](/pt-br/guide/smart-components/names/#nomes-de-eventos) |
| Nome do evento DOM no manifesto (`events.sf-modal-closed`) | Declare o verbo (`closed`). A compilação deriva o nome DOM. | [Eventos na página](/pt-br/guide/smart-components/page/#nomes-de-eventos) |
| Sufixo `-intent` (`sf-table-query-intent`) | Use verbos de vocabulário, como em `sf-view-table-query` e `sf-view-table-apply`. | [Verbos específicos do componente](/pt-br/guide/smart-components/names/#verbos-específicos-do-componente) |
| Convenção `change` | O `change` reporta apenas edições de usuários. Observe atualizações externas através do `data.<key>`. | [Evento change](/pt-br/guide/smart-components/page/#evento-change) |
| `modal:before-close` e eventos semelhantes antes de eventos | Um pedido cancelável, `<tag>-close {reason, unsaved}`. | [Motivos de fechamento](/pt-br/guide/smart-components/layers/#motivos-de-fechamento) |
| Fases do ciclo de vida `sf-connected`, `sf-before-render`, `sf-disconnected` | Use os eventos base `sf-props-change`, `sf-updated`, `sf-after-render` e `sf-component-error`. Os componentes não duplicam eventos do ciclo de vida. | [Interface básica](/pt-br/guide/smart-components/model/#interface-básica) |
| `data-sf-modal-*`, `data-sf-drawer-*` | Um atributo de botão único, `data-sf-action="<id>.<action>"`. | [Botões de ação](/pt-br/guide/smart-components/page/#botões-com-data-sf-action) |

## Componentes compostos e dados

| Conceito anterior | Equivalente atual | Referência |
|:---|:---|:---|
| Componente composto (`kind: "composite"`) | Uma **montagem** (`kind: "assembly"`) tem partes atribuídas a papéis, um único proprietário para cada pedaço de dados e regras. | [Composições de componentes](/pt-br/guide/smart-components/assemblies/) |
| Conectando componentes sem código de projeto, `composition` | Use `roles` e `bind` para conexões. Descreva reações com o ‡Quando → Apenas se → Regras do Do dans `rules`. | [Regras](/pt-br/guide/smart-components/rules/) |
| Eventos borbulhando de elementos ninhos | Os eventos das partes param no limite da montagem. Apenas o `emit` envia eventos para fora. | [Limites da composição](/pt-br/guide/smart-components/assemblies/#limites-da-composição) |
| Pacotes de componentes de produto com prefixos do proprietário | O SIMAI constrói componentes no framework e seus conjuntos (visualização, chat, e- mail, editor, efeitos, gráfico, pro), todos sob o `sf-`. As telas de produto são conjuntos. Os parceiros e projetos publicam sob seus próprios prefixos e se integram através de uma interface. | [Onde desenvolver componentes](/pt-br/guide/smart-components/folder/#onde-desenvolver-componentes), [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/) |
| Computações e bandeiras no código do projeto | **Teclas devidas** usam um conjunto fechado de leituras e condições. As regras têm os passos `append` e `remove`. Outra lógica pertence à parte. | [Chaves derivadas](/pt-br/guide/smart-components/assemblies/#chaves-derivadas), [Regras](/pt-br/guide/smart-components/rules/) |
| Esconder campos com estilos | `if` remove a parte do DOM, forma e validação. O `hidden` mantém-a no lugar e desativa os campos dentro. | [Mostrar e ocultar partes](/pt-br/guide/smart-components/assemblies/#mostrar-e-ocultar-partes) |
| Manejo de uma recusa de hospedagem após uma mudança incorreta | O ramo `otherwise` lê o resultado usando `{"outcome": "answer"}`, `"reason"` ou `"message"`. Use o `from` para ler o evento. | [Lendo o resultado](/pt-br/guide/smart-components/rules/#o-que-otherwise-lê) |
| Um manipulador para vários eventos | Dê ao `on` uma lista de gatilhos. O `from` pode ler apenas seus campos compartilhados. | [Gatilhos](/pt-br/guide/smart-components/rules/#gatilhos) |
| Construir notificação ou texto prompto em código | A regra passa por um código e contagem. O arquivo de idioma armazena strings e formulários plurales em `roles.<role>.words`. | [Mensagens selecionadas por códigos de regra](/pt-br/guide/smart-components/language/#mensagens-selecionadas-por-códigos-de-regra) |
| Opção, aba e rótulos de coluna nas configurações | O manifesto contém apenas `value` e `key`. Armazene as rótulos em `roles.<role>.items` e `roles.<role>.columns` no arquivo de idioma. | [Rótulos para listas fixas](/pt-br/guide/smart-components/language/#rótulos-para-listas-fixas) |
| Definir abas baseadas em registros com um método | Um papel por registro dentro de um painel de contêineres repete o painel. O contêiner usa a mesma lista. | [Dentro de um painel de contêiner](/pt-br/guide/smart-components/assemblies/#dentro-de-um-painel-de-contêiner) |
| Resubmeter enquanto espera uma resposta | Uma configuração `concurrency` (`parallel`, `queue`, `drop` ou `latest`), com `timeout`, `retry` e o resultado `cancelled`. | [Execuções simultâneas](/pt-br/guide/smart-components/rules/#execuções-simultâneas) |
| Transmissão de respostas de chat e uploads de arquivos (`upsert`, `file-complete`) | Ambos usam o mesmo ciclo de vida do fluxo: `begun`, `chunk`, `completed`, `failed`, `cancelled`. A tecla de entrada é `growing`. | [Fluxos](/pt-br/guide/smart-components/data/#fluxos) |
| Validando um formulário inteiro apenas através de um `<form>` nativo | Uma montagem pode atuar como um formulário. `form.aggregates` fornece `valid`, `value`, `check-validity` e `reset`. | [Composição como formulário](/pt-br/guide/smart-components/forms/#composição-como-formulário) |
| Recipe e Document como um segundo modelo de composição | A montagem é o modelo de composição única. Recipe e Document compilam para as montagens ou permanecem formatos de armazenamento. | [Um modelo de composição](/pt-br/guide/smart-components/assemblies/#um-modelo-de-composição) |
| Porta e intenções do hospedeiro | Declare o `port` no manifesto e use o adaptador gerado. O **source**, `sf-source`, fornece dados. O hospedeiro tem **quatro tipos de resposta**. | [Dados do servidor](/pt-br/guide/smart-components/data/) |
| Passando uma porta para cada componente manualmente | Chame o `connect-port` uma vez na montagem de nível superior. O tempo de execução entrega a porta para as peças em qualquer profundidade. | [Portas dentro de composições](/pt-br/guide/smart-components/data/#portas-dentro-de-composições) |
| Listar a consulta com vista, ordem e página | Use `saved-view`, `sort` como uma lista de `[{key, direction}]`, e numérico `page` e `page-size`. Os formulários anteriores permanecem pseudônimos até 2026-12-01. | [Chaves de dados da tela](/pt-br/guide/smart-components/names/#chaves-de-dados-da-tela) |
| Releia os dados por trás de uma aba fechada | Uma parte em execução num contêiner fechado adia a leitura e a leitura uma vez quando o contêiner se abrir. | [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/) |
| Estado dos dados (`populated` e outros) | O vocabulário define sete estados. Use o `ready` para o `populated`. | [Sete estados dos dados](/pt-br/guide/smart-components/data/#sete-estados-dos-dados) |
| Visão pessoal (`persistence.view_preference`) | O componente mantém o `persistence.view_preference` no seu manifesto. Uma chave de montagem usa o `"persist": "local"` ou o `"host"`. | [Histórico e persistência](/pt-br/guide/smart-components/assemblies/#histórico-e-persistência) |
| Campos por tipo de propriedade e células da tabela | Mostrar um valor de célula com marcador baseado em classes. Use um elemento inteligente apenas para editar. Uma gravação de célula espera pelo `settle`. | [Entradas, linhas e nós](/pt-br/guide/smart-components/entries/) |

## Migração do manifesto de `smart.manifest.json` para `component.json`

| Campo anterior | Equivalente atual |
|:---|:---|
| `inputs` (esquema JSON) | `settings` e `values` |
| `events` | `events` com nomes do vocabulário |
| `methods` | `actions`. Os métodos do leitor são removidos. |
| `state.machines` | Os componentes de dados usam o estado de dados `state`. Os campos expõem estados visíveis como `at-min` e `inherited` como atributos do hospedeiro. |
| `persistence` | `persist` na chave |
| `composition` | `roles` e `bind`. A compilação deriva `uses`. Mova `declarative.slots` para `slots` e `declarative.host_port` para `port`. |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | `catalogue.json` |
| `provenance`, `runtime_pair` | Construir arquivo de bloqueio |
| Dados do estúdio | `examples.json` |
| `readiness` | Verificações padrão |
| `contracts.*` (texto livre) | `docs.md` ou um exemplo |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` com ações e `accessibility.name.from` |
| `aria-label`, `role` como configurações de entrada | Atributos da máquina |
| Configurações de cadeias que contêm números (`min`, `max`, `step`, `heading-level`) | `number` com `integer`, `min`, `max` e `step` |
| `keys` para um comportamento de teclado parte | `keyboard`. Assembleias reservam o `keys` para os dados. |
| Efeitos colaterais de forma livre | `side-effects` |
| Superior `announces` | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | Mantenha os campos existentes. |

Com o formato de diretório 1.4, a compilação gera `smart.manifest.json`, `rule.js`, `aliases.json`, `meta.mjs`, arquivos Studio e `probe.json` de `component.json`, `examples.json` e `lang/`.

Um script migra manifestos antigos. Ele lista itens não mapeados por componente para revisão durante a validação do manifesto migrado. Veja o [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/).

## Diferenças conhecidas na distribuição atual

As discrepâncias padrão de rastreamento nos componentes enviados. Cada um é abordado à medida que sua família migra.

Os seguintes itens foram resolvidos e removidos da tabela:

- O Core não mais esconde toda a página. A hidratação de base compartilhada impede que o elemento se entregue junto com as suas crianças estáticas (simai/ui-source#39, #40, liberação do `ui-133dc02b833d`).
- O `sf-tree` renderiza uma lista plana de linhas com teclados, baseadas em classes. Acima de 300 itens visíveis, ele renderiza apenas as linhas na janela (simai/ui-source#43, `sf-tree` 2.0, liberação `ui-363de49bdfa8`).
- O `sf-view-properties` mantém uma versão por registro e lê seções através do `group.load` (itens de migração 25 e 35, porta 1.15.0 no lançamento `ui-dde3ef154c34`, ui-pro `c6f3cfc`).
- Peças sob um `if` falso, dentro de um contêiner fechado, ou com o `start` definido para `opened` ou `visible` adiar carregando seu código. Os editores de campo no `sf-view-properties` também carregam preguiçosamente (simai/ui-source#47, liberação do `ui-6d7ee4232223`, ui-pro `41956dc`).
- Cada elemento inteligente tem a ação base `connect-port`, e `SF.Assembly` entrega a porta para as peças (release `ui-8ae9162049f4`).
- Verificar 36 executa uma sonda do navegador contra o candidato à liberação. Remover um componente não deixa nenhum manipulador, temporizador ou solicitação para trás (item migração 36, liberação `ui-5b5b8543358e`).
- Antes de carregar o código, um elemento ocupa apenas o espaço que a página lhe dá. Ele renderiza após a carga dos seus estilos. O Loader mantém o rolo principal no máximo para 50 ms (ambiente de teste 25, liberte o `ui-f528fb4a3c0a`).
- Todos os elementos inteligentes em uma página compartilham um tempo de execução, eliminando a cópia da camada de elementos em cada pacote (release `ui-1fe369009512`).
- Quando um elemento declara uma porta, o Core solicita as primeiras linhas antes das cargas de código de componente (`SF.EarlyPort`, liberte o `ui-9d72994c3163`).
- A compilação gera a entrada de registro `smart.manifest.json` do `component.json`, mantendo-os em sincronização (padrão 1.4, todos os componentes inteligentes de framework desde o `ui-e84590925e63`).

itens notáveis:

| Edição | Item de rastreamento |
|:---|:---|
| `sf-modal` copia conteúdo de slot com `outerHTML`, perdendo os gestores de eventos da página. | Simai/ui- fonte#42 |
| IDs gerados por contadores colidem entre campos baseados em classes e campos inteligentes. | Simai/ui- source#41 |
| Existem três listas de camadas e duas bases de índices z. | Simai/ui-source#36, #37 |
| O `sf-view-table` renderiza mais de cem nós por linha e falta janelas. | Simai/ui- pro#2 |
| A descrição `sf-switch` torna-se parte do seu nome acessível. `sf-menu` declara `Escape` para todos os layouts. | Simai/ui- fonte#44 |
| O `SF.language.use` tem prioridade sobre o `[lang]`. Faltam formulários pluriais, e o par de frameworks não entrega arquivos de língua. | Simai/ui-source#45 |
| Mover o `sf-modal` para o `body` perde a língua, o tema e as variáveis do hospedeiro. O estado do `sf-switch` usa apenas um token de papel para a sua cor. | Simai/ui- fonte#46 |
| Um `sf-switch` assinalado sem o `value` envia uma string vazia em vez do `on`. | simai/ui- fonte#38 |
| A configuração de um erro de campo através de uma ação muda apenas a sua cor. O formulário ainda se apresenta. | Escenário padrão A2 |
| Configurações usam nomes protótipo: `aria-label`, `title`, `role`, `blur`, `prefix` e `spellcheck`. Remova `aria-label` e `role` das configurações e renomeie os outros com pseudônimos. | Item migração 26 |
| O conversor de manifestos escreve nomes DOM como chaves de evento. Ele está se movendo para verbos. | Item migração 27 |
| O teclado `keys`, efeitos colaterais e o `announces` ainda ocupam os seus locais antigos. Os formulários antigos são lidos com um aviso até 1.4.0. | Item migração 28 |
| Algumas configurações armazenam números como strings. Migra-os para o `number`. | Item migração 29 |
| Alguns componentes têm um segundo texto de documentação ao lado do `docs.md`, e a referência é construída a partir da versão liberada em vez do candidato. | Item migração 30 |
| O `sf-message-log` substitui o nó de mensagem em cada pedaço de resposta, deixando o foco para o `body`. O feed só pode ser definido através de métodos. | Item migração 31 |
| O `sf-chat-composer` foi construído no produto. Os eventos `sf-chat-send` e `sf-chat-stop` tornam-se `sf-chat-composer-submit` e `sf-chat-composer-stop`. | Item migração 32 |
| O estúdio não pode abrir um manifesto. Um único salvamento perde `id`, `version`, `family`, nomes de funções, a bandeira automática e o arquivo de idioma. | Item migração 33 |
| Todas as rótulos usam um registro de elementos compartilhados, para que duas versões principais de uma tag não possam coexistir em uma página. | Item migração 34 |
| ui- admin passa a porta manualmente para cada componente (`setHostPort`) e responde ao próprio `sf-host-port-request`. O tempo de execução da montagem entrega a porta, repete painéis, adia as leituras e resolve strings por código. | Item migração 37 |
| A porta de visualização de dados 1.12 rejeita o `confirm` na operação a granel `bulk.apply_selected`, embora os hosts solicitem confirmação. A porta 1. 13.0 adiciona o campo. | simai/ui-source#48, item de migração 38 |
| O `sf-view-properties` não emite o `saved` e não tem estado fechado, por isso a página cria e remove o painel em si. | simai/ui-pro#4, item de migração 39 |
| O parque de jogos ui- admin atualiza a lista duas vezes ao iniciar. O host de referência usa hífens nos códigos de razão, enquanto a Larena usa sublinhações. O host de referência não responde ao `record.delete`. | simai/ui-admin#1, item de migração 40 |
| A chave `view` usa um nome reservado, e a ordem de ordenação é escrita como `{field, dir}`. | Item migração 41 |
| O `sf-tabs` leva os itens através do `setItems` e declara o `items` como uma cadeia. O `sf-modal` e o `sf-toast` não aceitam o `code` e o `count`. | Item de migração 42 |
| No catálogo de peças, alguns eventos usam nomes DOM, alguns campos de eventos contêm o elemento em si, algumas configurações são atributos do host, alguns membros usam nomes protótipos e várias configurações de string têm listas. O evento de stream `started` é renomeado `begun`. | Item migração 43 |
| Algumas configurações de string contêm texto orientado para o usuário. Mova os seus valores padrão para `runtime` no arquivo de idioma. O stand- in do `sf-source` tomou o `page` como objeto. | Item migração 44 |

## Questões em aberto no padrão

O padrão 1.3.12 deixa as seguintes perguntas abertas:

- Como a versão principal do ui-pro deve se relacionar com pares SIMAI Framework?
- Como o valor do documento de composição pode ser definido para os tipos chave? A abordagem geral está definida. A tabela de mapeamento acompanhará as compilações do primeiro documento Docara ou Larena.
- Que componentes de comportamento seguem o `sf-source`? Os candidatos incluem o `sf-form-state` (uma tecla alterada pelo... lida por uma camada `unsaved`) e atalhos de teclado.
- Como a barra de validação do Studio deve lidar com as alterações otimistas para as teclas individuais da linha e seu rollback?
- Como uma página deve lidar com marcação estática para duas versões principais da mesma rótulo?
- Quais operadores vinculativos além do `debounce`, ou que lêem além da lista fechada, são necessários? Cada um requer um ambiente de teste demonstrando a necessidade.
- O `do` deve ter um `answer` opcional como o `ask`? Atualmente, o `do` não retorna nada à regra. O resumo de confirmação do hospedeiro e a impressão digital atingem a regra através dos valores de fonte. Um `answer` removeria-os da interface de origem.
- O que o host deve fornecer para `persist: "host"` para armazenar uma configuração no host em vez do navegador?
- Se uma montagem é uma camada, deve declarar o `layer` e juntar-se à pilha de camadas compartilhada?
- Como a validação deve verificar se existem arquivos nomeados pelo manifesto, tais como `docs.md`, layouts e arquivos de idioma?
- Deve uma interface de caracteres listar as suas próprias strings? O caracter `field-inherit@1` fornece as configurações de texto `inherited-text` e `reset-label` para seis campos.

## Veja também

- O [Componentes inteligentes](/pt-br/guide/smart-components/) introduz este capítulo.
- O [Aliases de nomes anteriores](/pt-br/guide/smart-components/names/#aliases-de-nomes-anteriores) lista nomes antigos e suas datas de validade.
