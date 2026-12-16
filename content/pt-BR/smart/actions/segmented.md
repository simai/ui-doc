---
title: "Controle segmentado"
description: "Selecione um período, uma visualização, um filtro ou um tema usando botões unidos ou segmentos em uma faixa."
---

# Controle segmentado

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

O controle segmentado permite selecionar exatamente um valor e aplica a escolha imediatamente. Use-o para períodos de relatório, visualizações de lista, filtros ou temas. O estilo padrão tem uma faixa com um indicador atrás do segmento selecionado. A alternativa usa botões unidos e preenche o botão selecionado. Os dois estilos têm o mesmo comportamento de seleção, comandos de teclado, eventos e suporte a formulários.

Para ações independentes que os usuários podem ativar em qualquer combinação, use um [grupo de botões](/pt-br/smart/actions/buttons/#grupo-de-botão). Para botões unidos baseados em classes sem comportamento de seleção, consulte o [Grupo de botão](/pt-br/components/actions/button-group/).

## Exemplo

:::example {id="smart-components/button-group/overview" label="Visualização da lista de tarefas" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="Período do relatório"}
:::

Dê ao controle um nome, opções e um valor selecionado. Sem o `appearance` ele usa uma faixa. Defina o `appearance="buttons"` para os botões unidos:

```html
<sf-segmented aria-label="Período do relatório" value="week"
  items="day::Dia|week::Semana|month::Mês"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="Período do relatório" value="week"
  items="day::Dia|week::Semana|month::Mês"></sf-segmented>
```

Sem `value`, o controle deixa todas as opções não selecionadas.

## Quando usar

- **Uma opção entre dois a cinco valores.** Use para um período de relato, listar vista, modo ou filtro quando a seleção atualizar a página imediatamente.
- **Botões ou faixa.** Use botões para a escolha principal em uma tela. Use uma faixa de ênfase inferior para uma opção secundária ao lado da ação primária.
- **Rótulos curtos.** Use um [dropdown](/pt-br/smart/navigation/dropdown/) ou [botões de rádio](/pt-br/smart/forms/radio/) para rótulos mais longas ou muitas opções.
- **Panelagens de conteúdo de comutação:** use [abas](/pt-br/smart/navigation/tabs/), que têm painéis de conteúdo associados.
- **Ações independentes:** use [botões unidos](/pt-br/smart/actions/buttons/#grupo-de-botão).
- **Sala para um botão:** use um [botão ciclo](/pt-br/smart/actions/buttons/#alternar-entre-valores) para a velocidade de reprodução, classificação ou tema. Cada ativação avança para o valor seguinte.

## Tarefas comuns

### Seletor de tema

`theme-switch` • [referência](#atributos)

O seletor de tema integrado oferece três opções representadas por ícones: sistema, claro e escuro.

:::example {id="smart-components/segmented/theme-switch" label="Seletor de tema" preview=sandbox log_console=true log_open=false}
:::

O site de documentação controla o tema dos exemplos. Por isso, a seleção neste exemplo é fixa e não emite o evento `change`. Na sua página, o seletor muda o tema imediatamente.

Omita `items`. Os rótulos das opções e o nome acessível “Tema” usam o idioma da página. A seleção aplica e salva o tema imediatamente e emite `change`. A opção selecionada reflete a preferência do usuário: “Sistema” continua selecionada mesmo quando o sistema usa o tema escuro. O seletor também acompanha as mudanças de tema feitas em outros pontos da página.

Se apenas um botão se encaixar, use o `theme-cycle` em um [botão](/pt-br/smart/actions/buttons/#alternar-entre-valores) ou [botão de ícone](/pt-br/smart/actions/icon-buttons/#alternar-entre-valores). Cada ativação avança para o tema seguinte.

### Duas línguas em um cabeçalho

Para duas línguas, mostre as duas opções diretamente, de modo que a mudança leva um clique. No exemplo, o controle altera a língua do menu do cabeçalho.

:::example {id="smart-components/segmented/language" label="Dois códigos de língua em um cabeçalho" preview=sandbox log_console=true log_open=false}
:::

Use códigos de idioma curtos (`RU`, `EN`) que permaneçam iguais em todos os idiomas da página. Ao receber `change`, a página chama `SF.language.use(value)` e define `lang` no documento.

### Contagem em opções

`items` • Campo `count` • [referência](#atributos)

Mostrar um número após o rótulo para mostrar quantos registros correspondem a cada opção de filtro.

:::example {id="smart-components/segmented/counts" label="Filtro com contagens" preview=sandbox log_console=true log_open=false}
:::

A contagem faz parte do nome acessível da opção e está incluída no `event.detail.item`. Defina-o em um item `items` usando o formulário de array JSON.

## Aparência

Separar o estilo de controle dos atributos, cor, tamanho e forma, como acontece com o [botões rotulados](/pt-br/smart/actions/buttons/#aparência).

### Estilo

`appearance` • default `track` • [referência](#atributos)

A aparência controla o estilo. Ambos os estilos usam a mesma seleção e o mesmo comportamento do teclado.

:::example {id="smart-components/button-group/appearance" label="Estilos" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `track` | Rastrear com um indicador atrás da opção selecionada. A escolha padrão, de baixa enfase. |
| `buttons` | Juntado botões delineados com o selecionado preenchido. Use para uma escolha proeminente ao lado de outros botões. |

### Cor

`scheme` • default `primary` • [referência](#atributos)

Defini o botão selecionado preencher ou a cor do indicador de seleção em uma faixa.

:::example {id="smart-components/button-group/scheme" label="Cor" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `primary` | Escolha prominente sem uma ação primária nas proximidades |
| `secondary` | Escolha de baixa enfase ao lado da ação primária. Rastrear apenas (`appearance="track"`). |
| `on-surface` | Escolha neutra independente da cor do acento do projeto |

### Indicador de seleção

`plate` • padrão `raised` • apenas faixa • [referência](#atributos)

O indicador marca o segmento selecionado com uma cor ou uma superfície elevada.

:::example {id="smart-components/segmented/plate" label="Indicador de seleção e cor" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `raised` | Superfície neutra com uma sombra (por padrão). Reserva a cor do acento para a ação primária. |
| `scheme` | Indicador na cor `scheme`. Use como sotaque para um único controle na tela. |

### Tamanho

`size` • default `1` • [referência](#atributos)

Corresponde o tamanho aos campos e botões adjacentes usando a mesma escala de tamanho que os botões.

:::example {id="smart-components/button-group/sizes" label="Tamanhos" preview=inline}
:::

A faixa tem a mesma altura que um botão do mesmo tamanho. Seus segmentos internos são um passo mais curto e o acolchoamento da pista faz a diferença, por isso o controle alinha com os botões adjacentes.

:::example {id="smart-components/segmented/sizes" label="Rastrear ao lado dos botões" preview=inline}
:::

### Altura

`height` • default `default` • [referência](#atributos)

`height` seleciona `low`, `default`, `high` ou `highest` dentro do passo de tamanho, como em um [botão](/pt-br/smart/actions/buttons/). O tamanho do texto e dos ícones permanecem os mesmos. Altura e alteração de acolchoamento lateral. A faixa alinha-se com um botão do mesmo tamanho e altura.

:::example {id="smart-components/segmented/height" label="Quatro alturas" preview=inline}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Defina o `data-sf-density="compact"` na tela ou no painel para diminuir o controle de um tamanho junto com os botões e campos. O controle segmentado não tem atributo de densidade separado.

:::example {id="smart-components/segmented/density" label="Regular e compacto" preview=inline}
:::

### Raio de canto

`radius` • [referência](#atributos)

O arredondamento aplica-se aos cantos externos. Omita o atributo para o raio de controle padrão, use o `square` para os cantos quadrados, ou o `rounded` para as extremidades totalmente arredondadas.

:::example {id="smart-components/button-group/radius" label="Anéis de botão" preview=inline}
:::

Os cantos de faixa e indicador estão concêntricos. O `square` torna o indicador retangular. O `rounded` dá tanto o indicador como a forma de uma pílula.

:::example {id="smart-components/segmented/radius" label="Anéis de faixa"}
:::

### Orientação

`orientation` • default `horizontal` • [referência](#atributos)

Arranje as opções em uma linha ou coluna. As teclas de seta em ambos os eixos funcionam em qualquer orientação.

:::example {id="smart-components/button-group/options" label="Orientação" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="Pista vertical" preview=inline}
:::

### Ícones

Campos `items` • `icon` e `icon-only` • [referência](#atributos)

Coloque um ícone antes do rótulo ou use-o no lugar do rótulo visível.

:::example {id="smart-components/segmented/icons" label="Ícones" preview=inline}
:::

Com o `icon-only`, o rótulo está visualmente oculta. Dê à opção um `aria-label` para leitores de tela. Reserve apenas opções de ícones para símbolos familiares, como lista, grade ou tema.

### Largura total

`full-width` • apenas faixa • [referência](#atributos)

Faça a faixa ocupar a largura do contêiner e distribua o espaço igualmente entre os segmentos, por exemplo, abaixo do título de um cartão.

:::example {id="smart-components/segmented/full-width" label="Largura completa do cartão" preview=inline}
:::

### Container estreito

A faixa permanece em uma linha sem ampliar a página. Quando os segmentos não se encaixam, a faixa percorre internamente.

:::example {id="smart-components/segmented/narrow" label="Cinco opções em uma coluna estreita" preview=inline}
:::

Use a rolagem como último recurso. Se as opções frequentemente ultrapassarem a largura disponível, encurte os rótulos, use ícones ou adote uma lista suspensa.

### Cores personalizadas

Definir variáveis públicas para faixa, segmentos e indicador no `<sf-segmented>` ou em qualquer ancestral.

:::example {id="smart-components/segmented/variables" label="Variáveis personalizadas"}
:::

| Variável | Finalidade |
|:---|:---|
| `--sf-button-group-background-color` | Preenchimento da faixa |
| `--sf-button-group-padding` | Acolchoamento de faixas e intervalo entre segmentos |
| `--sf-button-group-radius` | Segmento e raio de canto indicador. A faixa adiciona seu acolchoamento a este raio. |
| `--sf-button-group-color` | rótulo e ícone do segmento não selecionados |
| `--sf-button-group-plate-background-color` | Preenchimento do indicador |
| `--sf-button-group-plate-color` | Marcar, ícone e contar com o indicador |
| `--sf-button-group-count-color` | Contagem de segmentos não selecionados |

Use papéis de tema como `--sf-secondary-container` e `--sf-on-secondary` para que o controle permaneça legível em ambos os temas. O rótulo não selecionado necessita de pelo menos 4.5:1 contraste com o preenchimento da faixa. O atributo `radius` sobrepõe-se ao `--sf-button-group-radius`.

## Estados

O controle controla o hover, pressiona e foca automaticamente. Use atributos e campos de opção para outros estados.

### Desativado

`disabled` • [referência](#atributos)

Defina `disabled` no controle para desabilitar todo o grupo ou o sinalizador `disabled` em uma opção para desabilitar apenas essa opção.

:::example {id="smart-components/button-group/state-disabled" label="Botões desativados" preview=inline}
:::

As opções desativadas não podem ser selecionadas e as teclas de seta não podem ser seleccionadas.

### Carregando uma opção

`items` • Campo `loading` • [referência](#atributos)

Enquanto uma opção está sendo preparada, ela mostra um spinner e não pode ser ativada.

:::example {id="smart-components/button-group/loading" label="Opções de carregamento" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="Estado de carga da opção" preview=inline}
:::

O indicador de carregamento substitui o ícone. Se não houver ícone, ele fica sobre o rótulo para preservar a largura da opção. Para encerrar o carregamento, forneça `items` novamente sem `loading`.

## Usando o componente do código

Crie, observe e atualize o controle segmentado do JavaScript como qualquer outro elemento.

### Opções

`items` • [referência](#atributos)

Defina o `items` usando atalho ou um array JSON.

:::example {id="smart-components/button-group/items" label="Ingressos da opção" preview=inline}
:::

Na sintaxe abreviada, separe as opções com `|` e as partes de cada opção com `::`: valor, rótulo e uma lista de sinalizadores separados por vírgula. Exemplo: `day::Day|year::Year::disabled`. Para adicionar um ícone, use o sinalizador `icon=name`.

| Campo JSON | Finalidade |
|:---|:---|
| `value`, `label` | Valor e rótulo |
| `icon`, `icon-only` | Ícone antes do rótulo ou no lugar dele |
| `count` | Contagem após o rótulo |
| `aria-label` | Nome acessível para uma opção apenas com ícones |
| `disabled`, `loading` | Desativado ou estado de carregamento |
| `lang` | Idioma do rótulo quando difere do idioma da página. Assim, o leitor de tela pronuncia “Deutsch” em alemão. |

Os valores devem ser únicos. As entradas com valores duplicados são ignoradas.

### Seleção

`value` • [referência](#eventos)

Clicando ou pressionando uma seta seleciona uma opção e emite um evento bubulante `change`. Chame `select({value})` ou `clear()` para alterar a seleção programáticamente e emite o mesmo evento.

:::example {id="smart-components/button-group/events" label="Seleção programática" preview=sandbox log_console=true log_open=false}
:::

| Campo `detail` | Conteúdo |
|:---|:---|
| `previous` | Valor anterior, ou uma string vazia se nada foi selecionado |
| `value` | Novo valor, ou uma string vazia após o `clear()` |
| `item` | Dados da opção selecionada, ou `null` após `clear()` |

Selecionar a opção atual novamente ou selecionar uma opção desativada não tem efeito. A página salva a opção e aplica a visão.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: 'Período do relatório',
  appearance: 'segmented',
  items: 'day::Dia|week::Semana|month::Mês',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### Numa forma

`name` • [referência](#atributos)

Defina o `name` para enviar o valor selecionado com o formulário.

:::example {id="smart-components/button-group/form" label="Formulário" preview=sandbox log_console=true log_open=false}
:::

O formulário recebe o `name=value` para a opção selecionada. Redefinir o formulário restaura o valor inicial do marcador. Os controles desativados são omitidos da submissão.

## Acessibilidade

Atribua `aria-label` ao grupo. Os rótulos das opções não dão nome ao grupo. O seletor de tema usa “Tema” por padrão. Uma opção apenas com ícone usa o próprio rótulo ou `aria-label` como nome acessível. O leitor de tela consegue ler o rótulo oculto visualmente.

O controle é um `radiogroup` com uma única parada de Tab na opção selecionada. As setas movem o foco e selecionam a opção imediatamente. Depois da última opção disponível, voltam à primeira e vice-versa. Home e End selecionam, respectivamente, a primeira e a última opção disponíveis.

A opção selecionada expõe o `aria-checked="true"`. O indicador de foco da faixa fica dentro do segmento focado sem sobrepor os seus vizinhos.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `name` | string | vazio | — | Nome do campo do formulário. O valor selecionado é enviado com o formulário. Reiniciar restaura o valor inicial. Os grupos deficientes são omitidos da submissão. |
| `theme-switch` | booleano | falso | — | Seletor de tema integrado com três botões de ícone: sistema, claro e escuro. Os rótulos usam o idioma da página. O seletor exibe o tema atual e permite alterá-lo. Omita `items`. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho de todos os botões do grupo, desde `1/3` (mais pequeno) até `3` (mais grande). |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | A altura do controle, como no `sf-button`. O `size` define o texto, ícone e escala interna. O `height` seleciona o `low`, `default`, `high` ou `highest` dentro desse tamanho. A faixa corresponde a um `sf-button` do mesmo tamanho e altura. O estilo dos botões renderiza os elementos do `sf-button` com essa altura. Um valor não suportado recai para o `default` com um aviso de console. |
| `scheme` | string | `primary` | `primary`, `secondary`, `on-surface` | Esquema de cores para a opção `buttons` selecionada ou o indicador de faixa quando `plate` é `scheme`. No estilo `buttons`, `secondary` torna como `on-surface`, o nome do botão sf para ele (C116). |
| `appearance` | string | `track` | `track`, `buttons` | Estilo de controle (D11c). O padrão, `track`, coloca um indicador abaixo da opção selecionada em uma faixa translúcida. O `buttons` usa botões delineados unidos e preenche o botão selecionado. Use-o em formulários ou barras de ferramentas em uma superfície regular ao lado de outros botões. Seleção, controles de teclado e eventos funcionam idênticamente. Mapas Legacy `segmented` e `default` para `track` e `buttons`, respectivamente. |
| `plate` | string | `raised` | `raised`, `scheme` | Indicador sob a opção selecionada na faixa. O padrão, o `raised`, usa uma superfície elevada neutra com uma sombra: branco em temas de luz, o passo de preenchimento pressionado em temas escuros, sempre mais leve do que a faixa. O `scheme` preenche-o com a cor do esquema para um único controle proeminente na tela. |
| `backdrop` | string | `surface` | `surface`, `color`, `media` | Fundo de faixa. O padrão, o `surface`, usa um contêiner preenchido em uma página, cartão ou painel. O `color` deriva cores de faixa e rótulo do texto circundante em superfícies coloridas, como um cabeçalho ou barra marcada. O `media` usa vidro escuro (48% preto com desfoque) sobre fotos ou vídeo, com rótulos brancos e indicador em ambos os temas. |
| `full-width` | booleano | falso | — | Preencha a largura do contêiner no modo de faixa e divida a largura igualmente entre as opções. |
| `radius` | string | vazio | vazio, `default`, `square`, `rounded` | Forma de canto, como no `sf-button`. Vazio usa o raio de controle padrão. O indicador de trilha usa o raio de botão e a trilha adiciona o seu acolchoamento. Com o `rounded`, ambos são em forma de pílula. |
| `orientation` | string | `horizontal` | `horizontal`, `vertical` | O `horizontal` organiza botões em uma linha e o `vertical` os empilha em uma coluna. As teclas de seta seguem o arranjo. |
| `disabled` | booleano | falso | — | Desativar todo o grupo. |
| `invalid` | booleano | falso | — | Mostrar uma borda de grupo cor de erro em torno da faixa ou dos botões unidos e definir o `aria-invalid` no grupo de opções. |
| `error-message` | string | vazio | — | Mensagem de erro abaixo do controle na cor do erro, como em `sf-input` e `sf-input-choice`. Descreve o controle nativo e aparece apenas quando o `invalid` está definido. |
| `value` | string | vazio | — | Valor do botão selecionado. |
| `aria-label` | string | vazio | — | Nome acessível para o grupo. |
| `items` | lista de objetos | `[]` | Por exemplo, `[{"value":"list","label":"List","icon":"list"},{"value":"grid","label":"Grid","icon":"grid_view"}]` ou `[{"value":"all","label":"All","count":24},{"value":"light","label":"Light","count":17},{"value":"dark","label":"Dark","count":7}]` | Lista de botões. Cada um tem `value` e `label` e, opcionalmente, `lang`, `icon`, `count`, `icon-only`, `disabled` e `loading`. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o grupo. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `select(args: object)` | objeto | Selecione um botão disponível por valor. |
| `clear()` | objeto | Limpar a seleção. |
| `focus()` | objeto ou vazio | Foque o botão selecionado, ou o primeiro botão disponível se nada estiver selecionado. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | A seleção mudou, incluindo através do `select()` ou `clear()`. Ouça este evento para atualizações da seleção. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-segmented>`, contrato `smart.segmented` versão `1.8.6` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Funciona no Studio e ainda não foi verificado em produtos. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um grupo de opções. Forneça um rótulo ou `aria-label`. Teclas de navegação: `Tab`, `←`, `→`, `↑`, `↓`, `Home` e `End`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### Notas do desenvolvedor

**Opções em código.** Forneça `items` como uma string ou um array JSON seriado no atributo. Passando um array para `SF.create` converte-o em valores separados pelo espaço.

**Tema.** O seletor de tema aplica temas através do Framework Loader (`SF.Loader.setTheme`). Sem o Loader, a seleção não muda.

**Clases de rastreamento.** O controle renderiza a faixa no [grupo de botões](/pt-br/components/actions/button-group/) bloco `sf-button-group` e define as classes para o estilo (`sf-button-group--segmented`) , segmentos (`sf-button-group-segment`) , indicador (`sf-button-group-plate`) , contagem (`sf-button-group-count`) , esquemas, cantos, tamanhos e estados de trilha (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded`, `sf-button-group-narrow`). Configure-os através `<sf-segmented>` atributos em vez de adicionar as classes manualmente.

**Nomes de legado.** O legado `sf-button-group` tag e `appearance` valores `segmented` e `default` são suportados até 2027-01-01. Usar `sf-segmented`, `track`e, e `buttons` em novo marcador.

## Veja também

- [Botões](/pt-br/smart/actions/buttons/) para os controles subjacentes e botões unidos para ações independentes.
- [Botão de ciclo](/pt-br/smart/actions/buttons/#alternar-entre-valores) para avançar para o valor seguinte em cada clique.
- [Abas](/pt-br/smart/navigation/tabs/) para trocar entre painéis de conteúdo.
- [Grupo de botões baseado em classes](/pt-br/components/actions/button-group/) para ações independentes dentro de um esquema compartilhado.
- [Tema](/pt-br/components/tools/theme/) para as classes temáticas e controles `sf-theme-button`.
- Receitas: [Cores e temas da marca](/pt-br/recipes/edit/brand-theme/), [Barra de ferramentas da lista](/pt-br/recipes/find/list-toolbar/), [Período do relatório](/pt-br/recipes/find/report-period/), [Barra de sistema](/pt-br/recipes/notify/system-bar/), [Lista de registros](/pt-br/recipes/find/resource-list/) e [Lista de notificações](/pt-br/recipes/notify/notifications/).
