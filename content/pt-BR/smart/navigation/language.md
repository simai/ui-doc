---
title: "Seletor de idioma"
description: "Troque o idioma do site pelo botão com o código do idioma atual. A partir de oito idiomas, o menu oferece busca."
---

# Seletor de idioma

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

O seletor permite mudar o idioma do site. No cabeçalho, um botão com ícone e código do idioma atual, como “PT ▾”, abre o menu. A busca aparece a partir de oito idiomas. Em configurações, os idiomas podem ser exibidos em linha. Em um formulário, use um campo. O cabeçalho do site e as configurações de perfil são locais comuns para o seletor.

## Exemplo

:::example {id="smart-components/language/overview" label="Número de idiomas" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

Forneça os idiomas como códigos BCP 47 separados por espaço ou vírgula.

```html
<sf-language languages="ru en"></sf-language>
```

Cada idioma aparece em seu próprio idioma, como inglês, alemão ou العربية. O menu também exibe seu nome na linguagem da página ("deutsch alemão"), omitindo duplicatas. Nomes comuns vêm junto com o componente. O navegador fornece o restante. Para nomes personalizados, forneça `items` como uma propriedade ou bloco JSON. Isso sobrescreve `languages`.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| Campo | | Valor |
|:---|:---|:---|
| `code` | obrigatório | Código de idioma BCP 47. |
| `label` | | Nome a usar no lugar do rótulo do navegador. |
| `short` | | rótulo curto a usar em vez do código em maiúsculas para `labels="code"`. |
| `href` | | URL do site nesta língua. |
| `missing` | | Defina para `true` se a página não tiver tradução neste idioma. Veja o [Língua sem tradução](#idioma-sem-tradução). |

Sem `value`, o seletor corresponde ao `<html lang>` a um código listado ou idioma primário. Se nenhum deles corresponde, ele seleciona o primeiro item.

O seletor usa um [Botão](/pt-br/smart/actions/buttons/) com o ícone `translate`, um [Menu de contexto](/pt-br/smart/navigation/context-menu/) pesquisable e um [Controle segmentado](/pt-br/smart/actions/segmented/) para a lista inline. As línguas são identificadas pelo nome e código em vez de bandeiras nacionais.

## Variantes

### Aparência

`mode` • padrão `auto` • [referência do atributo](#atributos)

O `mode="auto"` padrão usa o mesmo botão independentemente de quantas línguas estão disponíveis.

- Com um idioma, nada é mostrado.
- Com dois ou mais, o botão exibe um ícone, o código atual e uma seta (“EN ▾”). A largura permanece constante em todas as seleções. Abre um menu com a largura do painel de configurações. Um preenchimento suave marca a linguagem selecionada.
- Com oito ou mais idiomas (`search-from`), o menu inclui pesquisa. A pesquisa encontra nomes nacionais, nomes localizados e códigos. Por exemplo, "alemão", "deutsch" e "de" encontram alemão. Em um telefone, abre uma folha no fundo com pesquisa no topo e deixa o teclado fechado.

Use o `mode="inline"` em uma página de configurações para mostrar todos os idiomas. As teclas de seta movem foco, e o `Enter` ou Espaço seleciona. Use o `mode="field"` para um campo de formulário marcado (ver [Campo de forma](#campo-de-formulário)). Force um menu sem ou com pesquisa usando o `mode="menu"` ou `"search"`. Leia o estilo renderizado através da propriedade `look` ou do atributo `data-look` do host.

:::example {id="smart-components/language/looks" label="Menu, menu com busca e lista em linha" preview=inline}
:::

### Botão do menu

`trigger` • padrão `code` • [referência do atributo](#atributos)

Em `mode="auto"`, `"menu"` e `"search"`, três gatilhos abrem o mesmo menu.

- O `code` (por padrão) mostra o ícone de tradução, o código atual e a seta (EN ). Tornando a língua atual visível.
- O `icon` exibe apenas o ícone de tradução em um botão quadrado. Seu legenda nomeia a linguagem atual, como “Linguagem: Inglês”. Utilize-o em um cabeçalho lotado.
- O `name` mostra o ícone e o nome nativo da língua atual como um link tão largo quanto o nome. Use-o em um pé de página ou em qualquer lugar onde a língua deve ser escrita.

:::example {id="smart-components/language/triggers" label="Código, ícone e nome" preview=sandbox log="change" log_console=true log_open=false}
:::

### Códigos em uma lista em linha

`labels` • padrão `name` • [referência do atributo](#atributos)

Com o `mode="inline"`, o `labels="code"` mostra códigos como EN · DE · AR. Cada nome acessível do segmento permanece o nome da língua completa. Forneça uma etiqueta curta personalizada através do `short` em `items`. O botão padrão do menu mostra um código e os itens do menu mostram nomes.

:::example {id="smart-components/language/compact" label="Nomes e códigos em uma lista em linha" preview=inline}
:::

### Tamanho

Escolha o `size` da escala compartilhada: `1/3`, `1/2`, `1` (por padrão), `2` ou `3`. O botão e a lista de linhas correspondem a um [Botão](/pt-br/smart/actions/buttons/) do mesmo tamanho. Os menus usam linhas compactas até `1/2` e linhas mais altas do `1`. Num cabeçalho do site, o `1/2` corresponde ao interruptor do tema vizinho.

:::example {id="smart-components/language/sizes" label="Tamanhos de 1/3 a 3" preview=inline}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), o seletor de idioma recua um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/language/density" label="Normal e compacta" preview=inline}
:::

## Estados

### Idioma sem tradução

`missing`, `home` • [referência do atributo](#atributos)

Se faltar uma tradução, mantenha o idioma no menu e explique abaixo do nome que a selecioná-lo abre a página inicial. O modelo de URL `home` usa o `{code}` para o idioma. No exemplo, as traduções em alemão e francês não estão disponíveis.

:::example {id="smart-components/language/missing" label="Alemão e francês sem tradução" preview=sandbox log="change" log_console=true log_open=false}
:::

### Desativado

Defina o `disabled` para manter a língua atual visível enquanto evita alterações. Um campo de formulário desativado é excluído da submissão.

:::example {id="smart-components/language/state-disabled" label="Desativado" preview=inline}
:::

## Comportamento

### O que a seleção faz

A seleção emite primeiro um evento `change` cancelável com o `{value, previous, href, dir, reason}`. O `reason` é `press` para entrada do usuário ou `api` para `select()`. Cancelar preserva a língua anterior. Caso contrário, os seguintes passos se aplicam.

1. O `value` torna-se o código selecionado, e o `remember` o salva quando ativado.
2. Se o idioma tem `href`, o navegador abre com `location.assign(href)`.
3. Sem URL, o `apply="page"` por padrão chama o `SF.language.use(code)` para localizar as cadeias de componentes e definir o `lang` no `<html>`. O `dir` no `<html>` torna-se `rtl` para idiomas da direita para esquerda ou `ltr` de outra forma.

Use o `apply="none"` para um formulário de configuração onde o servidor aplica a língua. Apenas o valor muda.

O exemplo aplica a língua dentro do seu quadro. A paginação abaixo do seletor responde na língua escolhida.

:::example {id="smart-components/language/apply" label="Idioma" preview=sandbox log="change" log_console=true log_open=false}
:::

### URL para cada idioma

Para URLs específicas do idioma, como `/de/` e `/en/`, fornecer um modelo `href` contendo `{code}`. Um item individual `href` em `items` sobrepõe o modelo.

```html
<sf-language languages="ru en" href="/{code}/"></sf-language>
```

Se o site preservar o resto do caminho (por exemplo, `/de/docs/install/` → `/en/docs/install/` em um site Docara) ou usar um router, cancele o `change` e navegue no manipulador.

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="Modelo de URL" preview=sandbox log="change" log_console=true log_open=false}
:::

### Como salvar o idioma selecionado

Use o `remember="site"` para salvar o código em `sf-language/site` no `SF.Preferences`. O navegador armazena-o em `localStorage` em `sf-pref:sf-language/site` como JSON, por exemplo `"en"`. Um host de preferências registrado no `SF.Preferences.useHost` também o recebe.

Restaure o idioma antes da primeira pintura para evitar a mudança de idiomas após a renderização. Coloque este script no início do `<head>`, antes do núcleo.

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

O seletor lê o `<html lang>` e mostra essa língua como selecionada. Sites com uma URL por idioma redirecionado no servidor em vez disso.

### Campo de formulário

`mode="field"`, `name`, `label` • [referência do atributo](#atributos)

Use o `mode="field"` para mostrar uma suspensão com uma etiqueta acima dela, combinando com outros campos de configuração.

:::example {id="smart-components/language/field" label="Idioma da interface em um formulário" preview=sandbox log="change" log_console=true log_open=false}
:::

### Em um formulário

Com o `name`, o componente envia o código de idioma selecionado. Redefinir o formulário restaura o seu valor original. Um campo desativado é excluído. Não é necessário entrar em separado.

:::example {id="smart-components/language/form" label="Em um formulário" preview=sandbox log="change" log_console=true log_open=false}
:::

### A partir do JavaScript

`select({value})` seleciona como se fosse pressionado, com o `reason: "api"`. Ele retorna o `{outcome: 'applied', value}` ou o `{outcome: 'refused', reason}`. As razões são `unknown` para um código não listado, `unchanged` para o idioma atual, `disabled` para um componente desabilitado, ou `prevented` para um `change` cancelado. Use o `toggleMenu()` para abrir ou fechar o layout `menu` ou `search`.

:::example {id="smart-components/language/api" label="Uso com JavaScript" preview=sandbox log="change" log_console=true log_open=false}
:::

## Como usar

### No cabeçalho do site

Use o `size="1/2"` na ranhura `tools` de um [Cabeçalho do site](/pt-br/smart/composite/site-header/) ao lado de um interruptor temático da mesma altura.

```html
<sf-header-site>
  <sf-language slot="tools" languages="ru en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### Em um menu de configurações

Em um cabeçalho lotado, coloque a língua ao lado do tema e tamanho do texto em um menu [Configurações](/pt-br/smart/navigation/settings/) com `look="drill"`. A linha mostra a língua atual e abre uma lista de línguas no lugar. Ouça o `sf-settings-changed` com `id: "language"` e navegue para a página selecionada. Use cada idioma no nome nativo, como em `sf-language`.

:::example {id="smart-components/language/settings-menu" label="Idioma em um menu de configurações" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### Num pé de rodapé

Em um rodapé, o idioma fica ao lado de outros links: `trigger="name"` mostra o nome do idioma atual como um link com a cor e o tamanho do seu lugar, então o texto pequeno do rodapé também define o tamanho dele. O menu é o mesmo do botão do cabeçalho.

:::example {id="smart-components/language/footer" label="Idioma no rodapé" preview=sandbox log="change" log_console=true log_open=false}
:::

### Idiomas de direita para esquerda

O árabe, o hebraico, o persa, o urdu e outros idiomas da direita à esquerda definem o `dir="rtl"`. Os espelhos de layout, movendo-se em linha começam para a direita. Uma navegação de manuseio de sites pode ler a direção com antecedência do `detail.dir` no `change`.

:::example {id="smart-components/language/rtl" label="Árabe" preview=sandbox log="change" log_console=true log_open=false}
:::

## Acessibilidade

- O botão é nomeado com o rótulo e o nome nativo da linguagem, como “Linguagem: Inglês”. O código visível é excluído do nome acessível. O botão anuncia que abre um menu e se ele está expandido.
- A lista inline é um grupo de opções de rádio nomeado `label`, localizado como "Idioma". Cada opção de rádio possui o código `lang` correspondente ao idioma, de modo que um leitor de tela pronuncia "Deutsch" em alemão. O código `Tab` atinge o idioma selecionado. Os setas, `Home` e `End`, movem o foco. `Enter` ou Space seleciona.
- O menu usa o `label` como nome. Cada linha é um item de menu de rádio na sua própria língua. Setas se mover, digitando um salto de letras, `Enter` seleciona e `Escape` fecha e restaura o foco para o gatilho. Com a pesquisa, o campo recebe foco e baixa se move para as linhas.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `languages` | string | vazio | — | Idiomas como códigos BCP 47 separados por espaço ou vírgula: "ru en de ar", "pt-BR". Cada um é nomeado no próprio idioma e em inglês: os nomes dos 56 idiomas suportados vêm com o componente (`data/names.json`, CLDR), e qualquer outro é nomeado pelo navegador (`Intl.DisplayNames`). Um `published` definido ocupa o seu lugar, e um `items` definido ocupa o lugar de ambos. |
| `published` | string | vazio | — | Idiomas publicados do site como códigos ("en ru ar"; cada um é uma localidade, slug ou alias do registro de idiomas do SIMAI): o seletor do §6 do padrão de localização (1.10.0). A lista vem do registro (`SF.locales`, núcleo): os idiomas publicados na ordem do registro, cada um com seu nome do registro no próprio idioma, com o slug do registro como segmento do endereço (zh-Hans: zh-hans) e a direção de escrita do registro; um código ausente do registro é ignorado (decisão do proprietário C278). Ocupa o lugar de `languages`; um `items` definido ocupa o lugar de ambos. Com um núcleo que não publica o registro, os códigos são lidos como `languages`. |
| `href` | string | vazio | — | Endereço do site em cada idioma como modelo: `{code}` é o código de idioma BCP 47, `{slug}` é seu segmento de endereço (slug do registro, `zh-hans`; caso contrário, o código em minúsculas), `{path}` é o restante do caminho desta página. "/{code}/" gera /ru/ e /en/; "/{slug}/{path}" é a regra do §6 do padrão de localização (1.10.0): em /ru/framework/button/?tab=api#props, a linha do inglês leva a /en/framework/button/?tab=api#props; o segmento do idioma é substituído, e o restante do caminho, a consulta e a âncora são mantidos (se o caminho da página não começa com o idioma, nada é mantido). Um idioma com `href` próprio o mantém. Um idioma com endereço é navegado, e não aplicado na página, e sua linha do menu é um link real: uma âncora com esse `href`, `hreflang` e `aria-current="page"` no idioma em que a página está aberta. |
| `missing` | string | vazio | — | Lista códigos cujas traduções estão ausentes, como o `de fr`. Eles permanecem no menu com uma nota que selecionando um abre a sua página inicial do idioma. |
| `home` | string | vazio | — | Endereço da página principal do site em cada idioma, como modelo com `{code}` ou `{slug}` ("/{slug}/"): para onde leva um idioma de `missing`. Se não definido, um idioma ausente leva ao próprio `href`. |
| `mode` | string | `auto` | `auto`, `inline`, `menu`, `search`, `field` | O aspecto. auto: duas línguas e mais são um botão com o código atual (“RU ▾”) e um menu (menu), oito e mais o menu com busca (busca), em um telefone uma folha no fundo — um botão para cada contagem. inline é o interruptor segmentado, para uma página de configurações onde cada língua está visível (os ícones se movem, Enter ou Space seleciona); campo é um campo de formulário (sf-dropdown com seu rótulo acima, C142 (8)); menu e busca fixam esses aspectos. Uma língua não desenha nada em nenhum modo |
| `inline-max` | inteiro | `1` | 1 ou maior | No modo automático, a maioria dos idiomas desenhados como um interruptor segmentado; 1, o padrão desde 1.4.0, nunca: auto desenhar o botão e menu de dois idiomas. Uma página de configurações escreve modo="inline" para o interruptor |
| `search-from` | inteiro | `8` | 2 ou superior | No modo automático, o número de idiomas a partir dos quais o menu tem um campo de pesquisa |
| `labels` | string | `name` | `name`, `code` | Os segmentos inline mostram nomes nativos ou códigos em maiúsculas mantendo o nome completo acessível. Não altera o menu nem o seu gatilho. O legado compacto booleano é um alias datado para `labels="code"`. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | O comando da escada: o gatilho é um botão desse tamanho, o interruptor um controle segmentado desse tamanho; as linhas do menu são 32 px até 1/2 e 40 px de 1. 1/2 se encaixa na fenda de ferramentas do `sf-header-site` |
| `trigger` | string | `code` | `code`, `icon`, `name` | Para os layouts do menu e da pesquisa, o código mostra o ícone de tradução, código e seta. O Ícone usa um botão fantasma quadrado com o nome acessível localizado e a dica de ferramentas. O nome usa um gatilho estilo link tão largo quanto o nome nativo, herdando cor e tamanho do texto local, sem preenchimento e sublinhando o plano de sobrevolação, pressione, foco do teclado e enquanto está aberto. Usa o anel de foco do link, omite a dica de ferramentas e mantém o nome acessível. Todos abrem o mesmo menu. O núcleo das reservas ativa espaço através do `--sf-language--trigger` antes das cargas do JavaScript. |
| `shrink` | string | `none` | `none`, `code` | Com o código, o gatilho do código pode descartar o ícone de tradução quando solicitado pela barra de encerramento. O código e a seta permanecem, com o mesmo nome acessível e dica de ferramentas. Nenhuma desativa o encolhemento. Um `sf-header-site` com recolhimento automático, ou um passo de recolhimento com ajuste, configura o `data-shrunk` antes de colapsar a navegação. Icon, nome, linha e layouts de campo não encolhem. |
| `apply` | string | `page` | `page`, `none` | O que uma escolha de um idioma sem um href faz após o seu evento de mudança: a página define-o para a página (SF.language.use(code), lang e dir no &lt;html>); nenhuma altera apenas o valor, para uma configuração do formulário que o servidor aplica |
| `remember` | string | vazio | — | Um nome para manter a escolha em: o código escolhido é uma preferência da pessoa (SF.Preferences key sf-language/&lt;name>; no navegador localStorage sf-pref:sf-language/&lt;name>, e um host que mantém as preferências para o seu usuário o recebe. Lendo-o de volta antes da primeira pintura é o do site (docs.md); o elemento mostra o idioma do &lt;html lang> |
| `label` | string | — | — | Nomeia o grupo e o menu. O disparador combina com o nome nativo da linguagem atual, como “Linguagem: Inglês”. Padroniza para a palavra da linguagem da página que significa “Linguagem”. |
| `name` | string | vazio | — | Nome do campo de formulário nativo: o elemento envia o código escolhido com o seu formulário, uma redefinição do formulário restaura o valor com que foi escrito e um elemento desabilitado é deixado de fora |
| `disabled` | booleano | não | — | Desativa o gatilho ou o interruptor |
| `value` | string | vazio | — | O código da língua escolhida. Não definido, o elemento mostra a língua do & lt;html lang> quando é uma das listas (o mesmo código, senão a mesma língua primária), caso contrário o primeiro |
| `items` | array | `[]` | — | As linguagens como uma lista, cada {code, label?, short?, href?, missing?}: label substitui o nome da linguagem fornecido ou do navegador ("Deutsch" escrito caso contrário), short o código que ativa e labels="code" exibe, href o endereço do site naquela linguagem, missing verdadeiro para uma linguagem para a qual essa página não possui tradução (como ausente). Uma propriedade, ou o JSON island impresso por um servidor; quando contém uma linguagem, é a lista, e languages não é lido |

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
| `select(args: object\|string)` | objeto | Escolhe um idioma pelo seu código como uma imprensa faria, enviando a mudança com a razão api: recusado {razão: desconhecido} para um código não na lista, {razão: inalterado} para o mostrado, {razão: desabilitado}, {razão: impedido} quando uma página cancela a alteração |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | Um idioma foi escolhido: a solicitação, enviada antes de qualquer alteração. Se cancelado, nada muda (o seletor volta); um site que navega sozinho (um roteador, uma página Docara que mantém o caminho) o cancela e navega. Se não cancelado, o valor é o código, `remember` o guarda, e o elemento navega para `href` (uma linha-link do menu aberta em nova aba não envia change) ou, com `apply page`, aplica o idioma à página. Nome para vincular. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-language>`, contrato `smart.language` versão `1.10.4` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Grupo de rádio nomeado. No modo inline A aba atinge a seleção, setas e Home/ Fim move foco, e Digite ou Espaço seleciona. No modo de menu A aba atinge o gatilho. Digite ou Space abre, setas se movem, digite saltos para uma língua, Digite seleções e Escape restaura o foco para o gatilho. A linha selecionada é mantida visível e recebe foco sem pesquisa. Com a pesquisa, o campo recebe foco e Baixo atinge as linhas. Uma folha de telefone pesquisable inicialmente concentra a linha selecionada para manter o teclado fechado. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## Veja também

- O [Cabeçalho do site](/pt-br/smart/composite/site-header/) fornece um lugar para a seleção de idiomas.
- O [Controle segmentado](/pt-br/smart/actions/segmented/) fornece o layout inline para dois ou três idiomas.
- O [Menu de contexto](/pt-br/smart/navigation/context-menu/) fornece as layouts `menu` e `search`.
- Recipe: [Cabeçalho do site](/pt-br/recipes/navigate/site-header/)
