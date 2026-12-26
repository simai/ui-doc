---
title: "Avatar"
description: "Represente pessoas e organizações com uma foto, iniciais ou ícone, com ou sem identificação ao lado."
---

# Avatar

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

O avatar identifica uma pessoa ou organização por foto, iniciais ou ícone. Também pode indicar disponibilidade ou perfil verificado. Para combinações prontas com links ou grupos, consulte [Avatares](/pt-br/smart/content/avatars/).

O elemento usa [classes de avatar](/pt-br/components/content/avatars/), disponíveis também para marcação estática sem JavaScript.

## Exemplo

:::example {id="smart-components/avatar/overview" label="Iniciais, status e rótulo"}
:::

## Marcação

Forneça o nome da pessoa em `aria-label` e forneça uma imagem, texto ou um nome a partir do qual derivar iniciais.

```html
<sf-avatar text="AB" aria-label="Ana Braga"></sf-avatar>
```

Escolha um layout com `template`: `default` para um avatar simples, `label` para um avatar com rótulo, e `card` para um cartão (veja [Rótulo](#rótulo) e [Cartão](#cartão)). Sobrescreva o ícone de status correspondente com o slot `online-indicator`, `company-badge` ou `verified-badge`.

## Variantes

### Conteúdo

`image-url`, `text`, `heading` • [referência](#atributos)

O avatar exibe a fonte disponível: uma imagem do `image-url`, texto do `text`, ou iniciais do `heading` ou um `aria-label` explícito. Caso contrário, exibe um ícone de pessoa. A imagem é decorativa. O `aria-label` fornece o nome da pessoa.

:::example {id="smart-components/avatar/content" label="Conteúdo do avatar"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe um tamanho a partir de `1/4` até `3` (padrão `1`).

:::example {id="smart-components/avatar/sizes" label="Tamanhos de 1/4 a 3"}
:::

### Ajuste à altura da linha

`line` • [referência](#atributos)

Para um avatar ao lado de um rótulo ou em uma célula de tabela, defina `line` para `1/2`, `1` ou `2` para corresponder a uma linha de texto nesse tamanho de controle e manter a altura da linha.

:::example {id="smart-components/avatar/line" label="Ajuste à altura da linha"}
:::

### Formato

`shape` • padrão `circle` • [referência](#atributos)

Defina `shape="square"` para um avatar quadrado, útil para organizações e projetos. O valor padrão é `circle`.

:::example {id="smart-components/avatar/shapes" label="Círculo e quadrado"}
:::

### Status

`status`, `aria-label` • [referência](#atributos)

O `status` adiciona um indicador de canto: os `online` e `offline` são pontos de presença, enquanto os `company` e `verified` são marcas de organização e verificação. O indicador é decorativo, portanto, inclua um status significativo no `aria-label`. Os slots `online-indicator`, `company-badge` e `verified-badge` sobrescrevem os ícones correspondentes.

:::example {id="smart-components/avatar/status" label="Quatro valores de status"}
:::

### Contagem e ponto

`badge-count`, `size`, `badge-dot` • [referência](#atributos)

- `badge-count` coloca um valor inteiro positivo count no topo do avatar. `0` ou um valor vazio oculta o badge. Nos tamanhos `1/4`, `1/3` e `1/2`, o count aparece como um ponto.
- `badge-dot` exibe a nova atividade como um ponto sem número.
- `badge-cap` define o limite (valor padrão `99`). Contagens maiores exibem-se como `99+` por padrão.
- Sobrescreva "não lido" e "atividade nova" com `badge-label`. Separe as formas plurais com `|` e use `{count}` para o número.

A frase torna-se parte do nome do botão, como “Anna Bell, 3 não lidos”. O nome sempre fornece a contagem exata. O indicador `status` permanece na extremidade inferior. Veja [Insígnia ancored](/pt-br/components/feedback/badges/#selo-ancorado).

:::example {id="smart-components/avatar/badge" label="Contagem e ponto"}
:::

### Rótulo

`heading`, `description`, `no-wrap` • [referência](#atributos)

`template="label"` coloca `heading` (o nome) e `description` (uma segunda linha) ao lado do avatar. `no-wrap` trunca ambas as linhas com três pontos.

:::example {id="smart-components/avatar/label" label="Rótulo"}
:::

### Cartão

`heading`, `meta`, `description` • [referência](#atributos)

`template="card"` exibe um cartão: uma imagem, `heading` e a linha `meta` (ou `description`) com o ícone `meta-icon`. `card-variant` define as proporções da imagem como `square` ou `portrait`, e `image-alt` define seu texto alternativo. Sem foto, o cartão mantém o espaço da imagem na mesma proporção: com um nome em `heading`, mostra as iniciais sobre um matiz (`hue="auto"` se `hue` estiver vazio); sem nome, um ícone de pessoa sobre um preenchimento neutro.

:::example {id="smart-components/avatar/card" label="Cartões com e sem foto" preview=sandbox}
:::

### Cor das iniciais

`hue`, `heading`, `aria-label` • [referência](#atributos)

As iniciais são cinzas por padrão. Defina `hue` para uma tonalidade [paleta estática](/pt-br/guide/colour/palettes/#paleta-estática) para dar ao quadro um tom claro e às letras um tom escuro em ambas as temáticas. Isso ajuda os leitores a diferenciar os participantes em uma lista de conversas.

`hue="auto"` escolhe um dos oito tons (`pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo`, `violet`) com base em `heading`, depois em `aria-label`, depois em `text`. O mesmo nome dá o mesmo tom no servidor e em todos os navegadores, então o servidor pode emitir a classe correta antes que o código carregue. Um avatar sem nome permanece em cinza.

Apenas as iniciais adotam a cor. As fotos mantêm sua imagem e o ícone da pessoa permanece em cinza. `--sf-avatar-background-color` sobrescreve a cor. As classes estáticas equivalentes são `sf-avatar sf-avatar--text sf-hue-teal`.

:::example {id="smart-components/avatar/tones" label="Cor das iniciais"}
:::

## Estados

### Desativado

`disabled` • [referência](#atributos)

O `disabled` desativa o botão de avatar nos modelos `default` e `label`.

:::example {id="smart-components/avatar/state-disabled" label="Avatares habilitados e desativados"}
:::

## Comportamento

### Ativação e criação a partir do script

Nos modelos `default` e `label`, o avatar é um botão nativo. Escute o evento comum `click` para abrir um perfil ou um menu. O elemento não possui eventos personalizados.

```js
const avatar = await SF.createAsync('avatar', {
  text: 'AB',
  ariaLabel: 'Ana Braga',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## Como usar

### Menu do usuário

Um avatar em um cabeçalho abre um [menu](/pt-br/smart/navigation/context-menu/) de itens específicos para a conta. Comece com um título exibindo o nome e o e-mail atuais. Em seguida, inclua perfil, notificações, tema e configurações, e coloque "Sair" no final, em seu próprio grupo. O `badge-count` indica atividade nova antes que o menu seja aberto. Utilize um nome acessível que inclua a pessoa e o propósito, como "Anna Bell, menu de usuário". O `aria-haspopup="menu"` indica que o menu está sendo aberto.

:::example {id="smart-components/avatar/user-menu" label="Avatar"}
:::

### Visitante e acesso à conta

Mostre aos convidados um botão “Entrar” no mesmo local. Dê ao botão e ao avatar o mesmo tamanho (`size="1/2"`) para manter a altura do cabeçalho estável após o login.

:::example {id="smart-components/avatar/sign-in" label="Visitante e acesso à conta"}
:::

## Acessibilidade

- Nos modelos `default` e `label`, o avatar é um botão na ordem `Tab`. Defina `aria-label` como o nome da pessoa. O nome padrão localizado ("Avatar" em inglês) não identifica ninguém.
- Imagens e marcadores de status são ocultos para leitores de tela. Inclua um status significativo no nome, por exemplo “Maria Clark, on-line”.
- Com `label`, o `heading` visível e o botão com `aria-label` devem transmitir o mesmo nome. Um rotula o botão e o outro permanece visível ao lado dele.
- O modelo `card` não possui botão. Defina `image-alt` para o texto alternativo da imagem.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Tamanho do avatar na escala. Use 1/4 ou 1/3 ao lado de um texto pequeno, 1 para o tamanho padrão e 2 ou 3 para um perfil. No desktop, os seis tamanhos correspondem a 16, 24, 32, 40, 48 e 56 px. O tamanho 1/4 mede 16 px em qualquer tela e densidade (C132 (5)). Em uma região com `data-sf-density="compact"`, cada tamanho a partir de 1/3 recua um nível, resultando em 16, 20, 24, 32, 40 e 48 px. No celular, a sequência é 16, 20, 28, 36, 44 e 52 px. O avatar mostra uma inicial no tamanho 1/4 e duas a partir de 1/3 (C152 (3)). |
| `line` | string | vazio | vazio, `1/2`, `1`, `2` | Toma a linha de texto deste tamanho do formulário em vez de uma altura de controle, para um avatar ao lado de uma etiqueta em uma linha ou uma célula de tabela. |
| `shape` | string | `circle` | `circle`, `square` | círculo (o padrão) para uma pessoa; quadrado para uma organização, um projeto, um grupo ou um canal, um bot ou um aplicativo (decisão do proprietário C152 (4)). O canto do quadrado cresce com o passo: 4 px em 1/4 e 1/3, 8 em 1/2 e 1, 12 em 2 e 3. |
| `href` | string | vazio | — | Faz do avatar um link para este endereço (um perfil): uma parada da Aba, nomeada pela pessoa (decisão do proprietário C152 (1)). Sem ele o avatar é uma imagem -- papel img com o nome, sem parada da Aba, sem anel de hover -- a menos que tenha uma ação própria: o gatilho de um menu ou um popover (slot="trigger", ou aria- haspoup no hospedeiro) é um botão. |
| `image-url` | string | vazio | — | O endereço da imagem. As iniciais do texto (ou do título), caso contrário o glifo do texto de exemploes, ficam debaixo dela: a foto desvanece-se sobre elas quando ela chega e é abandonada quando falha (decisão do proprietário C152 (2)). Vazio: as iniciais, caso contrário o glifo (icon, pessoa por padrão). |
| `image-alt` | string | vazio | — | O texto alternativo da imagem, quando a imagem diz algo que o nome visível não faz. |
| `no-wrap` | booleano | não | — | Mantém o título e a descrição em uma linha cada no rótulo e modelos de carta, cortados com reticências quando o lugar é mais estreito; no modelo de rótulo o texto completo é o título de cada linha. Sem ele eles enrolam, uma palavra mais longa do que a linha incluída. |
| `text` | string | vazio | — | As iniciais desenhadas quando não há imagem, e sob uma imagem até que ela apareça; vazio as retira do título (formatações legais, títulos e partículas de nome ignoradas; um endereço fornece a primeira letra antes do “@”). Em tamanho 1/4, uma letra é desenhada. |
| `icon` | string | vazio | — | O glifo do texto de exemploes (um nome de Símbolos de Material) para um bot, um sistema ou um serviço: mostrado quando não há imagem e nenhum texto, no lugar das iniciais do nome, que ainda nomeia o avatar. Vazio: as iniciais do nome, outra pessoa. Desenhar na placa neutra, como o glifo da pessoa é. |
| `hue` | string | vazio | Vazio, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | A tonalidade da paleta estática em que as iniciais são desenhadas (decisão do proprietário C17): a placa é o recipiente da tonalidade, a tinta do seu contêiner. Vazio: o olhar neutro. auto: um dos oito tons (rosa, âmbar, limão, verde, teal, céu, índigo, roxo) escolhidos a partir do nome (rubrica, caso contrário `aria-label`, texto) por um hash fixo, o mesmo em cada navegador e em um servidor; sem nome, o olhar neutro. Apenas as iniciais tomam uma tonalidade: uma imagem e o marcador de local permanece como eles são. O modelo de carta sem foto desenhar as iniciais na tonalidade também, auto quando a tonalidade está vazia (decisão do proprietário C124). `--sf-avatar-background-color` e `--sf-avatar-color` ainda ganham. |
| `expressive` | booleano | não | — | O nível decorativo (decisão do proprietário C91, nível 2): iniciais com um tonelado em um avatar de 64 px ou mais (C65: cobre apenas nos marcadores de posição de 64) estão em uma capa desse tonelado -- a placa entrando em um segundo passo do contêiner para o canto distante -- sob a mesma tinta. A escada de tamanho termina no tamanho 3 (56 px), por isso seus avatares permanecem planos; um avatar tamanho de 64 px ou mais toma a capa. Uma foto, o marcador de posição e o olhar neutro permanecem planos. Desligado por padrão; data- sf-style="expresso" na raiz ou um container o liga para cada avatar abaixo dele, data- sf-style="strict" desliga novamente. |
| `status` | string | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | Indicador de canto: `online` para um ponto, `away` para um anel delineado quando solicitado pelo hospedeiro, `company` ou `verified` para o ícone correspondente. `offline` deixa o canto vazio porque os pontos cinzas podem implicar atividade em uma longa lista (C152 (5)). `none` também oculta o indicador. O nome acessível inclui o status localizado online, afastado ou offline. |
| `heading` | string | vazio | — | O nome da pessoa: impresso nos modelos de etiqueta e cartão, a fonte das iniciais e o nome acessível do avatar quando não é dado o rótulo aria. |
| `description` | string | vazio | — | A linha sob o nome nos modelos de etiqueta e cartão: um papel, uma equipe. |
| `meta` | string | vazio | — | Um fato curto no modelo de carta, como uma cidade, com meta- icon antes dela. |
| `meta-icon` | string | vazio | — | O glifo antes do meta no modelo de carta (um nome de Símbolos de Material). |
| `card-variant` | string | `square` | `square`, `portrait` | A imagem do modelo de carta: quadrado (o padrão) ou retrato, uma imagem alta sobre o texto. |
| `disabled` | booleano | não | — | Desenvolve o avatar indisponível e, onde é um botão, torna-o inerte. |
| `badge-count` | string | vazio | — | Um inteiro positivo exibe um badge. Zero ou vazio o oculta. Valores acima do limite do badge exibem o limite mais um sinal de mais, como “99+”. O nome acessível do avatar e a dica do badge incluem o número exato, por exemplo “Anna Bell, 3 não lidos”. Um ancoragem de tamanho 1/3 ou 1/2 exibe um ponto. |
| `badge-dot` | booleano | não | — | Indica atividade nova com um ponto. Sem badge-count, não possui número. Com um contador, o número aparece como um ponto. O nome acessível inclui seu equivalente textual (“novo” por padrão), que pode ser sobrescrito pelo badge-label. |
| `badge-cap` | inteiro | `99` | 1 ou maior | Maior contagem exibida como número. Acima desse limite, aparece o valor máximo seguido de “+”. |
| `badge-label` | string | vazio | — | Texto do badge para leitores de tela e o tooltip. Para um ponto, forneça uma frase completa, como “nova atividade”. Para contagens, separe as formas plurais com “\|” e use `{count}`, por exemplo `{count} unread item\|{count} unread items`. |
| `aria-label` | string | vazio | — | Vazio: o título, senão o texto, senão a palavra da língua da página ("Avatar" em inglês). |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

O componente não define eventos próprios. Consulte [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos herdados do elemento base.

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-avatar>`, contrato `smart.avatar`, versão `1.8.8` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como uma imagem. Forneça um rótulo ou `aria-label`. Teclado: `Tab`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## Veja também

- [Avatares baseados em classes](/pt-br/components/content/avatars/) — a mesma aparência em marcação estática.
- [Avatares](/pt-br/smart/content/avatars/) — combinações predefinidas de avatares.
- Recipe: [Lista de correio e conversa](/pt-br/recipes/find/mail-chat-list/).
