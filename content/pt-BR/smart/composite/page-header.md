---
title: "Cabeçalho da página"
description: "Identifica a página do aplicativo e reúne a trilha de navegação, o título, o botão de voltar, os favoritos, as ações e as abas."
---

# Cabeçalho da página

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

O cabeçalho identifica a página atual e reúne sua trilha de navegação, título, estrela de favoritos, ações e abas. Em aplicativos com menu lateral, como um painel administrativo, o SIMAI Pro ou um aplicativo de e-mail, não há uma barra superior separada. Cada página começa com esse cabeçalho na área de trabalho ao lado do [menu de administração](/pt-br/sets/admin/admin-menu/). O menu indica a seção; o cabeçalho indica qual página está aberta e quais ações estão disponíveis. Para sites, use o [cabeçalho do site](/pt-br/smart/composite/site-header/).

## Exemplo

:::example {id="smart-components/page-header/overview" label="Cabeçalho da lista de registros"}
:::

## Marcação

Defina um título. Use os slots para inserir a trilha de navegação e as ações:

```html
<sf-header-page heading="Catálogo de soluções">
  <sf-breadcrumbs slot="path" aria-label="Caminho para a página" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="Criar"></sf-button>
</sf-header-page>
```

`heading` define o título da página. O componente o renderiza como `h1` no nível tipográfico 4 (20/24 ou 16/18 no celular). Se o título for longo, ele permanece em uma linha e termina em reticências.

Use `count` para exibir a quantidade de registros em páginas sem rodapé de tabela, como uma pasta ou seção de configurações. Nas páginas de listagem, o rodapé da tabela já informa o intervalo e o total, por exemplo, “1–50 de 448”. Um valor vazio oculta o contador.

Slots:

- `path` recebe a trilha acima da linha do título, normalmente o componente de [trilha de navegação](/pt-br/smart/navigation/breadcrumbs/).
- `actions` recebe as ações no fim da linha, com 8 px de espaço entre elas. A ação principal, o único botão preenchido da página, fica por último. Antes dela aparecem as ações com contorno e as discretas, na ordem definida pela página. O cabeçalho move os próprios nós para que a ordem de leitura e a navegação com `Tab` acompanhem a ordem visual.
- `start` recebe um controle antes do título, como o botão de voltar de uma página aberta a partir de uma lista (um `sf-button-icon` sem fundo com o ícone `arrow_back`) ou o botão ☰ no celular.
- `tabs` recebe as abas das visualizações da página em um `sf-tabs` com `type="underline"`. A linha das abas forma a borda inferior do cabeçalho. Insira as abas diretamente no slot, sem espaçamento adicional.

A página define o estilo dos botões em `actions`. O cabeçalho os organiza e fornece, no idioma da página, os rótulos da estrela e do indicador “Todos os sites”.

## Variantes

### Ações que não se encaixam

`overflow`, `priority` • padrão: `more` • [referência](#atributos)

Quando falta espaço, o cabeçalho move as ações a partir do fim da linha para o menu “Mais” (⋯). O botão que abre o menu é discreto, tem apenas um ícone e acompanha o tamanho dos demais botões. Defina `priority` para controlar a ordem: `1` é a prioridade mais alta, números maiores vão para o menu antes e ações sem prioridade são movidas primeiro. Use `priority="pin"` para fixar uma ação. A ação principal e os botões de alternância pressionados permanecem visíveis. As ações ficam ao lado do título enquanto couberem; depois, as que precisam continuar visíveis ganham uma linha própria. Abaixo de 32rem, só permanecem a ação principal, os controles pressionados e as ações fixadas. Use `overflow="wrap"` para permitir que as ações ocupem mais linhas.

:::example {id="smart-components/page-header/overflow" label="Cabeçalhos amplos e estreitos"}
:::

### Botão de volta e abas

`start`, `tabs`

Coloque um botão de volta no início da linha em uma página aberta a partir de uma lista. Coloque os separadores das vistas da página no slot `tabs`, onde sua linha forma a borda inferior do cabeçalho.

:::example {id="smart-components/page-header/back-tabs" label="Detalhes da encomenda com um botão e abas de trás"}
:::

### Cabeçalho da conversa

`start`, `media`, `description`, `heading-level`

Coloque o botão de volta no `start`, o avatar do outro participante no `media` antes do nome, o nome no `heading` e as ações da conversa no `actions`. Utilize o `description` para uma linha de status, como "Online" ou "Último acesso ontem". Quando o avatar não possuir `size` explícito, ele ocupa o tamanho `1` com uma descrição e `1/2` com um cabeçalho apenas. Para uma conversa incorporada em uma página com seu próprio `h1`, use o `heading-level="2"`. O cabeçalho mantém a mesma aparência. O slot `heading` também pode conter um controle, como um picker de assistente em uma conversa com IA.

:::example {id="smart-components/page-header/conversation" label="Cabeçalho da conversa"}
:::

### Página compartilhada por todos os sites

Defina `level="install"` para exibir um indicador "Todos os sites" ao lado do título. Utilize-o nas páginas de nível de instalação, como usuários, pacotes ou atualizações. O valor padrão, `site`, mantém o indicador oculto.

:::example {id="smart-components/page-header/install" label="Página de instalação global"}
:::

## Estados

### Favoritos

O atributo `star` controla o botão de favorito. Omita-o para ocultar a estrela. Utilize `off` ou `false` para uma estrela não selecionada e `on` ou `true` para uma estrela selecionada. Exiba o botão apenas nas páginas em que os usuários realmente podem adicioná-las aos favoritos.

A estrela é um botão de interruptor (`sf-button-icon appearance="toggle"`). Quando desligado, apresenta aparência calma sem preenchimento. Quando ligado, possui um preenchimento primário suave e uma borda de 1 px de inserção. O ícone permanece em linha. Possui um nome e dica de tooltip: "Adicionar aos favoritos", e comunica seu estado por meio de `aria-pressed`.

:::example {id="smart-components/page-header/state-star" label="Estrela favorita desligada e ligada"}
:::

## Comportamento

### Cabeçalho adesivo

`sticky` • desativado por padrão • [referência](#atributos)

Com `sticky`, o cabeçalho fica fixo no topo da área de rolagem, com meio passo de espaçamento acima e abaixo. Quando o conteúdo passa por baixo dele, o cabeçalho ganha elevação e sombra. A trilha de navegação é recolhida, mas o título continua visível.

### Cabeçalho expressivo

`expressive` • [referência](#atributos)

Use `expressive` para aplicar um tom suave da cor primária que desaparece gradualmente na parte inferior. Abaixo de 30rem, o cabeçalho mantém a aparência simples. Para aplicar esse estilo a todos os cabeçalhos de uma raiz ou contêiner, defina `data-sf-style="expressive"` nesse ancestral. Para desativá-lo, use `data-sf-style="strict"`.

### Posição da página e tamanhos das ações

Os botões de tamanho em `actions` devem ter o mesmo tamanho dos controles da página. Ao lado dos campos `sf-input--size-1`, utilize botões de tamanho 1 (`size="1"` em um botão inteligente ou `sf-button--size-1` em um botão baseado em classe). Para botões com apenas ícones, atribua um nome acessível com o atributo apropriado: `label` em `<sf-button-copy>` ou `aria-label` em um botão baseado em classe.

O cabeçalho não adiciona espaçamento externo. Coloque-o no mesmo contêiner com espaçamento interno do restante da página. Caso contrário, a trilha, o título e as ações encostarão nas bordas da janela.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="Configurações da solução">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="Copiar link" label="Copiar link da página" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### Favoritos

`star`, `sf-header-page-toggle` evento • [referência](#atributos)

Ativar a estrela emite o evento cancelável `sf-header-page-toggle`. A propriedade `event.detail.on` contém o estado solicitado pelo usuário. Por padrão, o componente inverte o estado `star`. Se um servidor armazenar favoritos, anule o evento, aguarde a resposta e defina `star` com base nessa resposta. Assim, a estrela refletirá o estado salvo.

:::example {id="smart-components/page-header/favourite" label="Favoritos com suporte a servidor" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

Se a mesma página aparecer nos favoritos do menu de administração, chame `refresh()` em `<sf-admin-menu>` após o servidor responder para recarregar os favoritos do menu.

## Acessibilidade

- O cabeçalho fornece o `h1` da página. Evite adicionar um segundo `h1` à página.
- A estrela é um botão de alternância na sequência normal de `Tab`, com `aria-pressed`. Seu rótulo descreve a ação: “Adicionar aos favoritos” ou “Remover dos favoritos”. `Enter` e `Space` alternam o estado.
- O foco segue a ordem do markup: trajeto, estrela, depois ações. Para botões de ação com apenas ícone, atribua `aria-label`.
- Dê um nome acessível ao percurso, por exemplo, `aria-label="Breadcrumb"`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `heading` | string | Vazio | — | O título da página da aplicação no passo 4 (20/24). Trata-se de uma exceção ao h1 do passo 6 no C21 (C161 (2)). A página do site mantém seu próprio h1. |
| `heading-level` | inteiro | `1` | 1 a 6 | O nível do elemento de título. Utilize `h1` para o título da página ou `2` para um cabeçalho inserido em uma página com seu próprio `h1`, como em uma conversa. Apenas a tag é alterada. A aparência permanece no nível de título 4. |
| `description` | string | Vazio | — | Texto secundário abaixo do título no passo de texto `1/3` (12/16, formando juntamente com o título e a descrição o passo `1`). Em uma conversa, indica se a outra pessoa está online. Um valor vazio omite a linha. |
| `count` | string | Vazio | — | Contagem de registros formatada pelo hospedeiro, por exemplo, 448 ou aproximadamente 1.200, para uma página sem rodapé de tabela. As páginas de lista exibem totais no rodapé da tabela (C161 (6)). Um valor vazio oculta a contagem. |
| `level` | string | `site` | `site`, `install` | Use `install` para uma página compartilhada por todos os sites. |
| `expressive` | booleano | falso | — | Adiciona um fundo arredondado e com preenchimento em tom primário 50 com opacidade de 16 (24 no modo escuro), desbotando para a parte inferior. Abaixo de 30rem, o cabeçalho permanece simples. Desativado por padrão. Use `data-sf-style="expressive"` ou `data-sf-style="strict"` em um ancestral para habilitar ou desabilitar o tratamento para seus cabeçalhos. |
| `overflow` | string | `more` | `more`, `wrap` | Quando o espaço se esgota (C155 (7), C161 (4)), o `more` mantém uma linha e move as ações restantes para o menu ⋯ de acordo com o `priority` quando habilitado. A prioridade 1 é a mais alta. As ações fixas, a ação principal preenchida e os toggle pressionados permanecem visíveis. Com o `wrap`, as ações são distribuídas para linhas adicionais. |
| `sticky` | booleano | falso | — | Fixa o cabeçalho no topo do workspace mais próximo com rolagem, ou da janela, com metade de um passo de espaçamento acima e abaixo da linha. No topo, o cabeçalho permanece plano. À medida que o conteúdo rola abaixo, ele adquire elevação (C20) e oculta a trajetória (estado do hospedeiro `data-scrolled`). Desativado por padrão (C161 (7)). |
| `star` | booleano | falso | — | Omita o atributo para ocultar a estrela. Utilize `false` ou `off` para uma estrela não selecionada e `true` ou `on` para uma estrela selecionada. |

#### Atributos de componentes compartilhados

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | Vazio | — | Classes CSS adicionais aplicadas ao elemento renderizado. |
| `root-style` | string | Vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente em camelCase no elemento, como `iconStart` para `icon-start`. A propriedade correspondente a `template` é `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

Os eventos são disparados no próprio elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos comuns do elemento base, consulte [Modelo de componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-header-page-toggle` | `{ on: boolean }` | O usuário ativa a estrela para solicitar o cadastro da página como favorita (`on`) ou sua remoção (`off`). Um aplicativo que trata a solicitação cancela o evento e define `star` em si. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-header-page>`, contrato `smart.header-page` versão `1.12.0` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, documentado e testado em seu cenário de uso. Ainda não foi testado em produtos e pode mudar nas próximas versões. |
| Antes do código carregar | Um bloco de carregamento reserva espaço enquanto o código do componente é carregado. O servidor escreve `data-sf-skeleton="block"`. Consulte [A caixa antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | O componente fornece seu próprio nome e não possui papel dedicado para leitores de tela. Use `Tab` para acessar a estrela e as ações, e `Enter` ou `Space` para alternar a estrela. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## Veja também

- [Menu de administração](/pt-br/sets/admin/admin-menu/) — navegação de administração ao lado do cabeçalho da página.
- [Trilha de navegação](/pt-br/smart/navigation/breadcrumbs/) — a trajetória da página para a slot `path`.
- Receitas: [Shell de administração](/pt-br/recipes/navigate/admin-frame/), [Detalhes do registro](/pt-br/recipes/edit/record-card/), [Dashboard com tiles](/pt-br/recipes/notify/dashboard/), [Seção vazia e primeira ação](/pt-br/recipes/progress/empty-state/), [Lista de registros](/pt-br/recipes/find/resource-list/), [Formulário de configurações](/pt-br/recipes/edit/settings-form/).
