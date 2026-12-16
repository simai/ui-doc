---
title: "Primeira renderização e carregamento sob demanda"
description: "Entenda como os instantâneos da compilação, os esqueletos e a hidratação mantêm o layout estável. Veja quando uma composição carrega código e dados ao exibir ou abrir uma parte."
---

# Primeira renderização e carregamento sob demanda

A pessoa deve reconhecer a estrutura da tela já no primeiro quadro, enquanto a página carrega apenas o necessário para aquele momento. Cada componente fornece uma visualização inicial. A composição combina as visualizações das partes na primeira renderização e decide quando cada uma inicia. A mesma política de inicialização vale para o código e os dados.

## Todo componente tem uma visualização inicial

A visão inicial é o que o usuário vê antes de o código chegar. **Todo componente inteligente** precisa de um, de um botão para uma tabela. Caso contrário, a montagem teria uma lacuna no seu primeiro quadro. Os dados disponíveis determinam o que mostrar.

| Componente | Visualização inicial |
|:---|:---|
| Aparência conhecida das configurações, como um botão, campo, conjunto de abas ou interruptor | Marcação estática mostrando a aparência final antes da interação estar disponível. |
| Os dados chegam mais tarde, como acontece com uma árvore, menu ou seletor de perfil | Um esqueleto com barras no lugar do texto, ocupando o mesmo espaço que a vista carregada. |
| Camada fechada, como um diálogo, gaveta, popover ou menu | A camada começa fechada. Só aparece o gatilho, se tiver um. |

Todos os componentes inteligentes SIMAI Framework enviam uma visão inicial, incluindo novos componentes adicionados.

## Instantâneos gerados na compilação

O build captura a visão inicial. Ele abre cada exemplo de componente num navegador usando o build de lançamento e o Loader real, e então salva o que o componente renderizado.

| Arquivo | Conteúdo |
|:---|:---|
| `static/<template>/<example>.html` | O hospedeiro com seus atributos, uma ilha JSON para listas e objetos, e a marcação renderizado marcado com o `data-sf-static`. |
| `static/<template>/<example>.skeleton.html` | O esqueleto para o mesmo exemplo, para os componentes cujos dados chegam mais tarde. |
| `static/sheets.json` | As folhas de estilos que a marcação necessita: Core, estilos de componentes, ícones, famílias de utilitários e a folha de utilitário Loader solicita durante o tempo inactivo. Também registra se o `<html>` precisa de uma classe temática. |

- A compilação lê exemplos do `examples.json`. Para um componente sem exemplos, ele captura a visão padrão.
- Uma instantânea é estável uma vez que três lidas consecutivas combinam.
- **Close skate permanece fechado.** Os snapshots de diálogos, gavetas, popovers, menus e suspensões incluem apenas o seu gatilho, se estiver presente. Eles omitem o conteúdo da camada fechada.
- **O limite é de 8 KB por instantâneo.** Para um instantâneo maior, o exemplo deve declarar `"first-paint": {"max-bytes": N, "why": "…"}`. Caso contrário, a verificação do instantâneo falha. Aplicando este limite reduziu o instantâneo `sf-input-country` de 107 KB para 1.7 KB.
- **Duas execuçãos de captura devem produzir bytes idênticos.** A compilação aplica isso de várias formas:
  - Ele captura a página usando a fonte corpo, Inter, e espera que a fonte seja carregada. As páginas ao vivo retêm o `font-display: optional`.
  - Ele corrige o relógio em `2026-10-27T12:00:00+03:00`, a menos que o exemplo especifique `"first-paint": {"now": "…"}`.
  - Ele exclui valores medidos por código, incluindo dimensões e desvios de pixels, recortes, traduções e variáveis CSS com valor de pixel definidas pelo componente.
  - Ele omite marcadores de carregamento como `loaded` e `sf-icon-loaded` no `sf-icon`.
  - Ele serializa uma lista ou configuração de objeto apenas uma vez, em uma única ilha JSON.
- Snapshots são cometidos com as fontes para que os builds de pacotes e documentação CI possam usá-los sem um navegador.
- O modo de verificação do snapshot da ferramenta falha quando falta um snapshot ou difere da renderização atual. O candidato do par de frameworks executa esta verificação, por isso **um snapshot estável bloqueia a versão**.

```sh
# atualiza todos os instantâneos a partir da saída da compilação
node scripts/snapshot-first-paint.mjs <build directory>
# verifica sem gravar arquivos
node scripts/snapshot-first-paint.mjs <build directory> --check
```

Um interruptor, por exemplo, precisa de dez folhas de estilos além do `core.css` e `theme-light` ou `theme-dark` no `<html>`. Uma página que incorpora um instantâneo deve carregar as folhas de estilo listadas no `sheets.json`.

## Esqueleto de carregamento

Um componente declara os dados que chegam tardiamente no seu manifesto e mantém o seu esqueleto visível até que esses dados cheguem:

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **A compilação deriva o esqueleto do instantâneo.** Ele substitui cada texto executado com uma barra com o mesmo tamanho de fonte, respeitando elipse ou recorte de uma única linha. Ele elimina valores e substitui imagens por preenchimentos sólidos. O hospedeiro do esqueleto carrega `data-sf-first-paint="skeleton"` e `aria-busy="true"`.
- ** Escreva `skeleton.html` somente quando o esqueleto gerado está incorreto.** Isto geralmente acontece quando uma configuração determina o número de linhas repetidas. Um modelo personalizado substitui a gerada e lê a contagem de suas linhas a partir da configuração:

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- Um esqueleto lê apenas as configurações. Não requer dados.
- O esqueleto e a vista final devem ter os mesmos limites independentemente dos dados. Reserve um número fixo de linhas para o texto de comprimento variável: uma com uma elipse, ou várias com recorte e uma altura mínima correspondente.
- Os esqueletos funcionam antes de qualquer script executar.
- Para um componente sem uma porta ou dados que chegam tarde, o marcado estático fornece a visão inicial.
- **Use um pulso por grupo.** Aplique o `.sf-skeleton--animation-pulse` no contêiner para que todo o esqueleto se junte. Fica quieto com o `prefers-reduced-motion`. Agrupar a animação acelera sensivelmente a renderização de linhas em uma CPU lenta.

**Um componente com um port** usa sua marcação real de linha ou carta para o esqueleto, com barras dentro. O número de repetições vem de uma configuração que limita os dados, como tamanho da página, limite de linha, ou uma contagem esperada. Por exemplo, `sf-view` e `sf-admin-menu` usam `expected-columns`. O esqueleto e os dados carregados compartilham os mesmos estilos, incluindo as consultas de mídia e container, e ocupam os mesmos limites em cada largura.

- Se nenhuma configuração previr o tamanho, como com um layout de registro ou o número de itens do menu, o componente mantém seus limites **exterior**. Preenche a área alocada ou o `min-block-size` declarado e permite que o conteúdo cresça dentro da sua própria área de rolagem.
- **As páginas da lista são uma exceção.** Uma página da lista tem uma área de rolamento, e a lista nunca se torna uma área separada (decisão do proprietário, 15 de outubro de 2026). Seu esqueleto deriva a forma dos dados das configurações.

**Os componentes publicam suas dimensões.** Para deixar que uma página reserve espaço com antecedência, um componente expõe as variáveis CSS derivadas de tokens de tamanho e documenta a fórmula. Por exemplo, `sf-view-table` expõe `--sf-table-row-block-size-<size>`, `--sf-table-head-block-size-<size>` e `--sf-table-toolbar-block-size-<size>`.

Componentes com esqueletos baseados em instantâneos de dados que chegam tardiamente: `sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed` e `sf-profile-picker`. Apenas o `sf-profile-picker` usa um esqueleto manuscrito: um botão colapsado com uma barra no lugar do nome do perfil (`{"file": "skeleton.html", "late": ["profiles"]}`).

## Hidratação no navegador

Quando o elemento vivo assumir o marcado pré- entregue, ele:

1. **Adota ou substitui** crianças marcaram `data-sf-static` no seu primeiro render, dentro de um único quadro, sem renderizar ao lado deles.
2. **Produzir o mesmo DOM** para as mesmas configurações.
3. **Leia os valores iniciais dos atributos do hospedeiro** e da ilha `<script type="application/json" data-sf-settings>`. Um desajuste em crianças pré- entregues não pode reverter o estado do componente.
4. **Envia o mesmo valor de formulário** como o marcado pré- entregue.

A base de elementos inteligentes compartilhados implementa hidratação uma vez para todos os componentes. Uma parte dentro de um pai pré- renderizado adota seu próprio marcador antes do primeiro render, evitando uma instância duplicada. Um componente com dados que chegam tarde mantém o seu esqueleto pré- renderizado até que os dados cheguem, então substitui-lo por conteúdo em um quadro.

O Core mantém a página visível. Antes de uma rótulo ser definida, ela esconde apenas elementos que não têm marcação pré- renderizada nem um esqueleto.

## Espaço reservado antes do carregamento do código

Até que o seu código chegue, um elemento inteligente ocupa o espaço alocado na página:

- **Com uma visão inicial pré- renderizada** (`data-sf-static`), o elemento mostra esse marcador e usa seus limites.
- **Sem uma visão inicial**, o elemento reserva apenas a altura declarada pela página através do `block-size`, `min-block-size` ou `--sf-skeleton-block-size`.
- **O Core não deduz a forma do componente.** A contagem de linhas (`--sf-skeleton-rows`) sozinha não reserva espaço. O Core não desenha barras nos espaços reservados `rows`, `record` e `menu`. Já `block` e `line` preenchem a área declarada com uma única barra.

A página ou a vista pré- renderizada determina os limites. Se a página não fornece marcação nem tamanho, o elemento cresce quando renderiza.

O componente renderiza depois de seus estilos chegarem, evitando um quadro de texto não estiloado. Veja [Ordem de carregamento](/pt-br/guide/smart-components/runtime/#ordem-de-carregamento).

O marcador do servidor seleciona um placeholder através do `data-sf-skeleton`. Cada componente gerado pelo manifesto de liberação (`smart.manifest.json`) declara sua forma no `presentation.skeleton.shape`.

| Valor | Comportamento antes das cargas de código |
|:---|:---|
| `rows`, `record`, `menu` | Reserve a altura declarada e fique vazio até que o componente desenhe seu próprio esqueleto. |
| `block` | Preencha os limites declarados com uma única barra. Sem uma altura, use a altura de um controle de tamanho 1. |
| `line` | Exibir uma barra dentro de uma linha de texto. |
| `none` | Não mostra nenhum marcador de lugar. Os elementos e sobreposições de página inline usam esta forma porque um marcador de lugar mudaria a linha circundante. |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

Um placeholder aparece apenas enquanto o elemento não está definido (`:not(:defined)`) e não tem visualização inicial pré- rended. Ele pulsa a menos que o usuário prefira um movimento reduzido. O Loader mostra o seu precarregador (`SF_BOOT_CONFIG.preloader`) somente em páginas sem visualização inicial pré- rended ou marcadores de localização. A tabela seguinte lista cada componente da forma. A referência do componente também lista-lo sob a marcação de localização mostrado antes das cargas de código.

### Formas dos componentes

Esta lista vem do `ui-87018fb0417e` e dos manifestos de pacotes e é atualizada com eles. O campo `presentation.skeleton.shape` declara a forma. Um componente com seu próprio esqueleto para carregar dados declara `while_loading: template`.

| Forma | Componentes |
|:---|:---|
| `rows` | `<sf-chat-threads>` (esqueleto personalizado), `<sf-view>` (esqueleto personalizado), `<sf-view-table>` (esqueleto personalizado) |
| `record` | `<sf-view-properties>` (esqueleto personalizado) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (esqueleto personalizado), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (esqueleto personalizado), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (esqueleto personalizado), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

Estes componentes não declaram uma forma: `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## Primeira renderização de uma composição

A construção de framework gera a primeira pintura do conjunto para cada layout e exemplo:

- Cada papel recebe o host da parte com marcação estática se seus dados forem conhecidos no momento da construção. Caso contrário, ele recebe o esqueleto, com a sua contagem de linhas tirada das configurações do papel.
- A saída é como `static/<layout>/<example>.html`. O arquivo `static/sheets.json` lista estilos para **cada parte**, incluindo partes que não começaram. A renderização dos seus esqueletos requer os seus estilos, mas nenhum código de componente.
- A cabeça de página inclui `<link rel="modulepreload">` para Core e para as peças que começam imediatamente. Em uma rede lenta, isto reduziu o tempo para uma tela utilizável de 2,5 a 1,5 segundos.

O `SF.Assembly` move os hosts de peças pré- entregues para o layout ao vivo no mesmo passo que insere as partes. Cada parte então hidrata o seu próprio marcador.

## Três fases sem deslocamentos de layout

| Fase | O que o usuário vê |
|:---|:---|
| HTML e os estilos chegam | O primeiro quadro mostra a visão inicial de toda a montagem. O pedido para uma porta declarada já começou. |
| O código chega | Cada parte hidrata o seu marcador dentro dos mesmos limites. |
| Os dados chegam | O conteúdo substitui o esqueleto em um quadro. |

:::diagram {engine=mermaid title="Três fases de carregamento: visualização inicial, hidratação e dados"}
flowchart LR
    html["HTML e estilos: visualização inicial da composição"] --> code["O código chega e as partes hidratam a marcação"]
    code --> data["Os dados chegam e o conteúdo substitui o esqueleto"]
:::

Verifique 24 verifica que nada muda entre fases:

- Render cada instantâneo com suas folhas de estilo, coloque o Core em `<head>`, e atrase o código do componente.
- Nas larguras do viewport de 1280 e 390 px, meça os limites do componente ou cada parte dos limites para uma montagem, em três pontos: quando as folhas de estilo chegam, quando o código hidrata a marcação e quando os dados atrasados chegam. Meça um contêiner fechado como se fosse aberto.
- Comece a medir apenas após as folhas de estilo da primeira pintura chegarem. Use o último quadro antes do código executado, com todas as fontes de página carregadas, para a primeira fase.
- Permitir ± 0.5 px. Grave a razão e a mudança medida para cada exceção conhecida.

As exceções conhecidas incluem um subconjunto de fontes de ícones que adiciona 1 px a uma linha e uma rótulo fornecida pela página como texto ao lado do marcado pré- rended.

## Quando uma parte inicia

Um papel de montagem pode especificar quando iniciar a sua parte:

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | Quando a peça começar |
|:---|:---|
| `now` (por padrão) | Quando a montagem começar. |
| `visible` | Quando a caixa de limites da parte entrar pela primeira vez na janela. |
| `opened` | Quando o usuário abrir a sua aba, seção, item de acordeão, diálogo ou painel. |

## Uma política de inicialização para código e dados

:::diagram {engine=mermaid title="Uma parte diferida mostra o seu esqueleto antes de iniciar, então carrega o código e os dados uma vez"}
stateDiagram-v2
    state "Em espera: só o esqueleto, sem código nem dados" as waiting
    state "Inicialização: carregando código e dados" as starting
    state "Iniciado" as started
    [*] --> waiting
    waiting --> starting: aberto ou visível
    starting --> started: os dados chegam
    started --> started: fechado e reaberto
:::

Antes de uma parte começar:

- A sua presença por si só não desencadeia um download de código.
- Ele não faz pedidos de hospedagem. Os dados usados apenas por peças que não foram iniciadas não são recuperados.
- Suas regras de papel nÃ£o são executadas, e seus eventos nÃ£o estão em fila.
- O primeiro quadro é visível com o `aria-busy="true"`.

Um papel portado pelo `if` se comporta da mesma forma. Enquanto a condição é falsa, a peça não inicia ou carrega código. Começa a primeira vez que a condição se torna verdadeira. O Loader também deferiu o código para elementos inteligentes dentro de um contêiner fechado, incluindo o `[hidden]`, o `[inert]`, ou um `<details>` ou o `<dialog>`, até que o contêiner abra.

Depois de uma parte começar:

- Ele permanece iniciado. Fechar e reabrir uma aba não recarrega nada que tenha permanecido igual.
- **Uma parte iniciada dentro de um contêiner que fecha novamente a lê-la ativação até que reabra.** Enquanto fechada, mantém o conteúdo anterior com o `aria-busy="true"`. Quando reaberta, lê uma vez usando os valores mais recentes, independentemente de quantas alterações ocorreram. Leia explicitamente solicitada através de uma ação de regra ainda executada. Mudar um painel de registro para um registro diferente, portanto, não releia seções atrás de abas fechadas.
- Código compartilhado por várias cargas de papéis com o primeiro papel. Outros papéis esperam pela sua própria condição de início.
- A montagem determina quando uma peça começa.
- Os controles que as partes diferidas abertas estão disponíveis imediatamente para os usuários do teclado e da tela, incluindo abas, títulos de seção e botões de diálogo. Para as abas acima dos painéis diferidos, as teclas de seta movem foco e Enter ou Space abrem o painel.

Cada elemento tem os valores base `shown` (visíveis em um contêiner aberto) e `started` (iniciado pela sua montagem). O elemento expõe as informações de início através do `data-sf-started` e `data-sf-start`.

Um contêiner pode aparecer fechado enquanto mantém os limites da parte, por exemplo quando colapsado através do `block-size: 0`. Ele comunica seu estado através do `aria-expanded` ou `hidden` para que o tempo de execução possa determinar sem medir a caixa.

## Abrir uma parte a partir de uma aba

Para que uma parte do `opened` comece quando uma aba, seção ou diálogo se abrir, coloque o papel dentro do seu painel de contêineres no layout. Este pode ser um painel `sf-tabs`, uma seção `sf-accordion`, conteúdo `sf-modal` ou um elemento `<details>`.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- Um componente do contêiner deve remover o `hidden` para mostrar o painel e definir o `hidden` para fechá-lo.
- O tempo de execução inicia um papel `opened` quando não há nenhum elemento com o `hidden`, fechado `<details>`, ou fechado `<dialog>` entre o papel e o hospedeiro da montagem.
- Isto não requer regras, chaves ou ligamentos. O próprio contêiner começa imediatamente, e as suas abas abrem as partes.
- Para as abas geradas a partir de uma lista de registros, coloque um papel por registro dentro do painel do contêiner. Veja o [Dentro de um painel de contêiner](/pt-br/guide/smart-components/assemblies/#dentro-de-um-painel-de-contêiner).

## Uma seção de registro

Uma carta de registro mostra uma seção. Se a porta do host suporta o `group.load {record_id, group, reason}` (a capacidade `group-load`), a primeira resposta fornece o título do registro, revisão, estrutura da seção e campos para uma seção. Cada seção subsequente solicita seus campos quando abertos. Para os hosts sem esta capacidade, o adaptador solicita o registro completo uma vez por revisão e serve seções dessa resposta.

A porta `simai.property-view-port` suporta o `group.load`. O conjunto `view` `sf-view-properties` usa-o para ler seções e cai de volta para `record.load` para um hospedeiro sem `group-load`. Abrir um registro solicita seu título e primeira seção. Abrir outra seção solicita essa seção. Uma aba fechada não faz nenhum pedido até que seja aberto, e voltar a uma aba previamente aberta não faz nenhum pedido adicional.

Todas as seções compartilham uma revisão de registro. A resposta `group.load` carrega toda a revisão de registro, e o `group.save` envia-a de volta para o host para comparar. Veja o [Alterações e conflitos](/pt-br/guide/smart-components/data/#alterações-e-conflitos).

## Outros conteúdos carregados sob demanda

- Uma parte excluída pelo `if`, dentro de um contêiner fechado, ou esperando pelo `start: "opened"` ou `start: "visible"` não carrega o seu código.
- Os editores de campos em `sf-view-properties` carregam preguiçosamente. O seu código não é recuperado até que o registro se abra.
- Os componentes no conjunto `view` também enviam uma visão inicial. O esqueleto `sf-view-properties` mostra as abas e cartões das seções para os grupos de campos.

## Onde usar carregamento sob demanda

- Seções e abas em um cartão de registro.
- Acordeões e abas com conteúdo caro.
- Diálogos e gavetas cujo conteúdo é necessário ao aberto.
- Páginas longas e painéis de administração com vários widgets.
- Tabelas abaixo da visão inicial.
- Páginas de documentação com dezenas de exemplos.

## Veja também

- O [Marcação e templates](/pt-br/guide/smart-components/markup/) cobre marcação estática e hidratação.
- O [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) cobre a ordem de carga, o renderização após a chegada dos estilos e o suporte do navegador.
- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) descreve papéis e layouts.
- [Dados do servidor](/pt-br/guide/smart-components/data/) explica as portas e fontes de dados.
- O [Verificações](/pt-br/guide/smart-components/quality/) descreve as verificações 24 e 33.
- O [Diretrizes de autoria](/pt-br/guide/smart-components/authors/) explica quando regenerar instantâneos e quando bater uma versão.
