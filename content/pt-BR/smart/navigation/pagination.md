---
title: "Paginação"
description: "Navegue pelas páginas de uma lista longa com setas, campo de número, seletor de quantidade e carregamento de mais itens."
---

# Paginação

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

A paginação mostra a posição atual em uma lista longa e permite trocar de página. Use-a em catálogos, resultados de busca e tabelas administrativas. O aplicativo fornece as contagens e carrega os registros em resposta aos eventos.

Para acessar o artigo ou registro relacionado seguinte, use [Controle de página anterior e seguinte](/pt-br/smart/navigation/pager/). Para a marcação estática, consulte [paginação baseada em classes](/pt-br/components/navigation/pagination/).

## Exemplo

:::example {id="smart-components/pagination/overview" label="Resultado" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## Marcação

Forneça a contagem da lista, aparência e nome do marco de navegação.

```html
<sf-pagination appearance="numbers" aria-label="Páginas do catálogo"
  current="1" total="240" page-size="20"></sf-pagination>
```

Defina o `total` para o número de registro, o `page-size` para o número por página e o `current` para o número de página atual, começando em 1. O componente calcula o número de página e mantém o `current` dentro do intervalo.

## Variantes

Use o `appearance` para selecionar um layout. Em qualquer fim da lista, o botão indisponível permanece no lugar e está desativado. A linha mantém a sua largura à medida que os usuários navegam.

### Campo de página

`appearance` • padrão `field` • [referência do atributo](#atributos)

Use `appearance="field"` para uma tabela de administração compacta: “|‹ ‹ [3] de 12 › ›|.” Digite um número e pressione `Enter`. Valores fora do intervalo são limitados à primeira ou última página. O campo ajusta-se ao número mais longo possível, então sua largura permanece estável.

:::example {id="smart-components/pagination/field" label="Campo de página"}
:::

### Números de página

`appearance` • padrão `field` • [referência do atributo](#atributos)

Use `appearance="numbers"` para um site, catálogo ou pesquisa: “‹ 1 … 4 [5] 6 … 12 ›.” A linha tem até sete posições, ou cinco em um telefone. As primeiras e últimas páginas permanecem visíveis. Um ponto de interrogação marca uma falha.

:::example {id="smart-components/pagination/numbers" label="Números de página"}
:::

### Anterior e próximo

`appearance` • padrão `field` • [referência do atributo](#atributos)

Use `appearance="arrows"` para um número desconhecido ou aproximado de páginas: “‹ Anterior · Página 3 · Próximo ›.” Não há controle de página final ou campo de página. "Próximo" permanece disponível enquanto `has-next` indica outra página.

:::example {id="smart-components/pagination/arrows" label="Anterior e próxima"}
:::

### Iniciar e continuar

`appearance` • padrão `field` • [referência do atributo](#atributos)

Use `appearance="cursor"` para uma lista que retorna lote e sabe apenas se outro lote existe (`has-next`). Exibe "Início · Continuar ›" sem números de página ou controle de página final.

:::example {id="smart-components/pagination/cursor" label="Início e continuação"}
:::

### Carregar mais

`appearance` • padrão `field` • [referência do atributo](#atributos)

Use `appearance="more"` para um botão "Mostrar 20 mais" com uma linha de status "Exibindo 40 de 240" e uma barra de progresso fina. Ao pressionar o botão, solicita-se um novo lote para ser anexado (`sf-pagination-load-more`). O valor `current` conta os lotes exibidos. Quando todos os registros estiverem visíveis, o botão desaparece e a status permanece. Esse layout fica sempre separado dos ícones de navegação.

:::example {id="smart-components/pagination/more" label="Carregar mais" log="sf-pagination-load-more" log_open=false}
:::

### Tamanho

`size` • padrão `1` • [referência do atributo](#atributos)

O `size` é o nível da escala de tamanhos para campos, botões e números de página: `1` (padrão) ou `1/2`. A densidade do painel administrativo é definida pela região, não pelo `size` (veja "Densidade" abaixo).

:::example {id="smart-components/pagination/sizes" label="Dois tamanhos"}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), os campos, botões e números de página recuam um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/pagination/density" label="Normal e compacta" preview=inline}
:::

## Estados

### Listar limites

Na primeira página, Primeiro e Anterior estão desativados. Na última página, Próximo e Última estão desativados. Os botões permanecem em posição.

:::example {id="smart-components/pagination/ends" label="Primeira e última páginas"}
:::

### Carregando mais registros

`show-more-busy` • [referência do atributo](#atributos)

Defina o `show-more-busy` para marcar o botão Carregar mais ocupado enquanto o aplicativo recupera registros.

:::example {id="smart-components/pagination/show-more-busy" label="Botão Carregar mais ocupado"}
:::

### Contagem desconhecida

`count-known`, `has-next`, `can-count` • [referência do atributo](#atributos)

Se a lista não contar registros em cada requisição, defina `count-known="false"` e use `has-next` para indicar se existem mais páginas. O campo omite "de 12". Com `can-count`, a seta "Último" solicita um contagem primeiro, emitindo `sf-pagination-count` com a razão em `detail.reason`. O componente exibe um estado de espera breve. Forneça `total` e `count-known` e limpe `counting` quando a contagem chegar.

:::example {id="smart-components/pagination/unknown-count" label="Total desconhecido"}
:::

## Comportamento

### Dados de uma fonte

`data-sf-source` • `data-sf-for`

A paginação lê a fonte sozinha (`data-sf-source`) ou acompanha uma lista ao lado: `data-sf-for="<id>"` usa a fonte do elemento com esse id, mostra suas páginas, e a navegação, "Mostrar mais" e a troca de tamanho leem a mesma fonte. Seu `page-size` e sua página atual definem a primeira leitura da lista, e uma nova consulta a leva de volta à primeira página. Enquanto não há páginas, a paginação não as renderiza e define `aria-busy`; o erro e "Tentar novamente" são mostrados pela lista que ela acompanha. Mais detalhes em [Dados da página](/pt-br/guide/smart-components/data/#dados-da-página-data-sf-source).

```html
<sf-list id="orders" label="Pedidos" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### Navegação e eventos

O componente atualiza o `current` e emite um evento de borbulhação. O aplicativo carrega os registros. A carga útil do `event.detail` contém apenas dados e omite o elemento.

| Evento | Quando ele dispara | Campos `event.detail` |
|:---|:---|:---|
| `sf-pagination-change` | Uma página diferente abre. | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | O usuário pressiona Carregue mais. | `direction` (sempre `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | O componente solicita a contagem total. | `reason`, `current`, `pageSize` |

Use `goToPage(n)` e `showMore()` para as mesmas ações do código. O ajudante `onPageChange(handler)` passa o novo número de página como seu primeiro argumento.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### Ligações e URL da página

`href`, `page-param`, `page-in-title` • [referência do atributo](#atributos)

Defina `href` como um modelo de URL com `{page}` para o número e `{page-size}` para o tamanho, como `?page={page}`. Números e setas então se tornam links, incluindo `rel="prev"` e `rel="next"`, assim um lista renderizada no servidor funciona sem JavaScript. Cancelar `sf-pagination-change` para carregar uma página no local sem seguir o link. Use `page-param` para armazenar o número na URL e suporte ao botão Voltar e Avançar no navegador. Use `page-in-title` para anexar o número ao título do documento, como em "Notícias — Página 3".

```html
<sf-pagination appearance="numbers" aria-label="Páginas de notícias"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### Administrar o rodapé da lista

A faixa de registros (“41–60 de 240”) e o seletor de tamanho de página (“20 por página ▾”) pertencem à lista. O rodapé [visualização de dados](/pt-br/sets/view/table/) os exibe ao lado da paginação `field`, juntamente com ações para as linhas selecionadas.

### Etiquetas

As etiquetas de botão e os nomes acessíveis, incluindo Anterior, Próximo, Primeiro, Continuar, Carregar mais e Página, sigam o idioma da página. Sobrepasse os termos individuais com `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label`, ou os outros atributos na referência.

## Acessibilidade

- A raiz é um marcador `nav` chamado "Páginas de resultado" por padrão. Se uma página possui várias listas, forneça um `aria-label` distinto para cada uma.
- As setas são botões de ícones ou links com nomes acessíveis e dicas de ferramentas. No modo `numbers`, a página atual tem o `aria-current="page"`.
- O campo de número está marcado com "Página:" e navega no `Enter`. O campo e os botões são paradas ordinárias `Tab`.
- Um botão de limite desabilitado permanece no lugar e expõe o seu estado deshabilitado. Um link desabilitado perde o seu URL e ganha `aria-disabled`.
- No modo `arrows` a posição é uma região ao vivo. Um leitor de tela anuncia a nova página. Se os registros recém carregados aparecerem em outra parte da página, anuncie-os em uma região `role="status"`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `appearance` | string | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | Use o `field` para um campo de página compacto em uma tabela, o `numbers` para até sete posições (cinco abaixo do ponto de quebra do sm) com links quando o `href` estiver definido, o `arrows` para uma contagem de páginas desconhecida, o `cursor` para uma lista baseada em cursor, ou o `more` para um botão de carga com uma barra de contagem e progresso. Os botões de fronteira permanecem visíveis para preservar a largura da linha. Omitir o atributo mantém o rodapé legado até 2027-01-01: intervalo, seletor de tamanho da página, campo de página, separado Carregar mais linha e barra de progresso. Novas listas reúnem estas partes eles mesmos. |
| `middle` | booleano | sim | — | Mostrar o resumo da navegação e da coleção da página. |
| `main-class` | string | vazio | — | Classes de utilidade Framework para a seção de navegação. |
| `page-label` | string | — | — | Prefixo acessível para uma ação de página numerada. Vazio: o texto da língua da página ("Página" em inglês). |
| `previous-label` | string | — | — | Nome acessível da ação de página anterior. Vazio: o texto do idioma da página ("Pagina anterior" em inglês). |
| `next-label` | string | — | — | Nome acessível da ação da página seguinte. Vazio: o texto do idioma da página ("Page seguinte" em inglês). |
| `last-label` | string | — | — | Marca visível da ação compatível de última página. Vazio: o texto do idioma da página ("Último" em inglês). |
| `show-more-text` | string | — | — | Marca da ação show- more compatível. Vazio: o texto do idioma da página ("Mostrar mais" em inglês). |
| `total` | inteiro | `10` | a partir de 0 | Contagem total de itens não- negativo. |
| `page-size` | inteiro | `10` | 1 ou maior | Número positivo de itens por página. |
| `page-size-label` | string | — | — | Marca visível e acessível do seletor de tamanho de página. Vazio: o texto da língua da página ("Por página:" em inglês). |
| `count-known` | booleano | sim | — | Se o número de registros é conhecido. Um host que não conta todas as respostas o define como falso, e a vista oferece o número em vez de mostrá-lo. |
| `total-exact` | booleano | sim | — | falso quando o total é uma estimativa: a linha exibe “~N”, a última página e o número de páginas não são oferecidos como exatos, e o link de contagem solicita o número (vocabulário 1.1.5 total-exato; porta 29) |
| `can-count` | booleano | não | — | Se o hospedeiro pode contar com pedido. Sem ele, a vista não oferece nada e não pede nada. |
| `counting` | booleano | não | — | Uma contagem está a caminho; a vista mostra uma espera curta no lugar do número. |
| `has-next` | booleano | não | — | Se existe uma página adicional. É o que se move para a frente e mostra mais quando nenhum total foi enviado. |
| `loading` | booleano | não | — | Primeira página a caminho: a paginação não renderiza páginas, pois não as conhece, e um palpite ("1 2" a partir da contagem padrão) mostraria uma página inexistente; ela define `aria-busy`. Com fonte própria, mostra o indicador de carregamento; quando acompanha outro elemento, é esse elemento que o mostra. Qualquer valor remove o erro (`load-failed`); a fonte sf.data (`data-sf-source` ou `data-sf-for`) o define sozinha e o remove com a primeira página. |
| `show-count-label` | string | — | — | Texto do controle que pede ao hospedeiro o número. Vazio: o texto da língua da página ("Mostrar o número" em inglês). |
| `counting-label` | string | — | — | Nome acessível da espera curta mostrada enquanto a contagem está a caminho. Vazio: o texto do idioma da página ("Conteia" em inglês). |
| `first-label` | string | — | — | Nome acessível e dica de ferramentas do controle que vai para a primeira página. Vazio: o texto da língua da página ("Primeiro" em inglês). |
| `page-field-label` | string | — | — | Marca do campo que leva um número de página. Vazio: o texto da língua da página ("Página:" em inglês). |
| `show-more-busy` | booleano | não | — | Marque o Mostrar mais controle como funcionando enquanto o hospedeiro recupera a próxima porção; ele está desativado e mostra um carregador. |
| `shown-label` | string | — | — | Status abaixo do botão de carregamento. Use `{shown}` para o contador visível e `{total}` para o total. Padroniza-se com a mensagem localizada “Exibindo {mostrado} de {total}.” Uma região de status educada anuncia isso após cada lote ser carregado. |
| `load` | string | `button` | `button`, `auto` | Com `button`, pressione "Mostrar 20 mais" para solicitar o próximo lote. Com `auto`, rolar o botão para a tela também solicita um lote, por exemplo em painéis laterais e seletores. Ele nunca dispara apenas porque a página foi carregada. Ambos mantêm o botão para usuários com teclado e navegadores sem IntersectionObserver. Ambos emitem `sf-pagination-load-more`. |
| `size` | string | `1` | `1/2`, `1` | O passo do tamanho escada seus campos, botões, etiquetas e números de página tomam: 1, ou o denso 1/2 de um administrador. |
| `href` | string | vazio | — | O endereço de uma página como um modelo, {page} para o número e {page-size} para o tamanho da página (“?page={page}”). Definido, as setas são links com rel prev/next e uma página digitada no campo é aberta por seu endereço; um ouvinte que cancela sf-pagination-change realiza o movimento no lugar e o link não é seguido. Vazio: as setas são botões. |
| `page-param` | string | vazio | — | O nome do parâmetro de consulta do endereço que contém a página ("page"). Definido, a página é lida do endereço quando o elemento é inserido e em voltar e avançar (relatado como sf-pagination-change), e um movimento o escreve como uma nova entrada de histórico; a página 1 é o endereço sem esse parâmetro. Vazio: o endereço não é modificado. |
| `page-in-title` | booleano | não | — | Acrescenta o número da página ao título do documento, por exemplo, “Notícias — Página 3”. Voltar à primeira página ou remover o componente restaura o título original. Ative essa opção em apenas um componente de paginação por documento. |
| `current` | inteiro | `1` | 1 ou maior | a página a ser lida, a partir de 1 (vocabulário 1.1.5 página) |
| `aria-label` | string | vazio | — | Nome acessível do marco de navegação. Vazio: o texto da língua da página ("Paginas de resultado" em inglês). |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `goToPage(args: object\|number)` | objeto | Muda para uma página: o número é analisado como inteiro e limitado a 1..pageCount quando o contador é conhecido (apenas para pelo menos 1 quando não o é). Emite sf-pagination-change quando a página realmente muda; não age quando o total é zero conhecido. |
| `showMore()` | objeto | Emits `sf-pagination-load-more` com a chamada atual e o item dado; não executa nenhum pedido e altera nenhum estado. |
| `loadFailed(args: object)` | objeto | A primeira leitura falhou e não há nada para mostrar: a paginação não renderiza páginas e remove o carregamento. Com fonte própria, mostra o erro e, se a fonte estiver indisponível, "Tentar novamente". O elemento que ela acompanha mostra o próprio erro e o próprio "Tentar novamente". É removido por uma página escrita pelo host (alteração de `total`, `has-next`, `count-known`, `current` ou `page-size`) ou pela configuração `loading`. A fonte sf.data (`data-sf-source` ou `data-sf-for`) o chama sozinha. |
| `getTopSection()` | objeto ou nulo | Devolve a seção superior (`.sf-pagination-top`), ou nula se ausente. |
| `getMainSection()` | objeto ou nulo | Devolve a seção principal (`.sf-pagination-main`), ou nula se ausente. |
| `getBottomSection()` | objeto ou nulo | Devolve a seção inferior (`.sf-pagination-bottom`), ou nula se ausente. |
| `setPageSize(size: number\|string)` | objeto | Defini um tamanho de página positivo, mantém a página atual dentro da nova contagem de páginas e emite `sf-pagination-size-change`. Um tamanho não positivo, não numérica ou inalterado é ignorado. |
| `setAction(action: string)` | objeto | Seleciona uma ação em lote por valor (um valor vazio elimina a escolha) e emite `sf-pagination-action-change` quando difere da atual. |
| `setActionForAll(value: boolean)` | objeto | Defina se a ação em lote se aplica a cada registro sob o filtro e emite `sf-pagination-action-for-all-change`. Ligando- o também solicita a contagem (`sf-pagination-count` com ação de razão para todos) quando a contagem ainda não é conhecida. |
| `setState(nextState: object)` | objeto | Escreve cada tecla como seu atributo kebab- case: false, null, indefinido ou uma string vazia remove o atributo, true define-o vazio, qualquer outra coisa é stringificada. |
| `onPageChange(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para o `sf-pagination-change`; o manipulador é chamado com (corrente, detalhe, evento). Ignora um manipulador não funcional. |
| `onShowMore(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para o `sf-pagination-load-more`; o manipulador é chamado com (detalhe, evento). Ignora um manipulador não funcional. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-pagination-retry` | objeto vazio | "Tentar novamente" no erro da fonte própria da paginação (`load-failed error`; dicionário §5, `retry`): a paginação mostra o indicador de carregamento e o host repete a mesma solicitação (a fonte sf.data faz isso sozinha). Cancelar o evento mantém o erro. Uma paginação que acompanha outro elemento (`data-sf-for`) deixa o erro e o "Tentar novamente" para esse elemento e não envia nada. |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-pagination>`, contrato `smart.pagination` versão `1.11.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Marcação de navegação. Forneça uma etiqueta ou `aria-label`. Navegue com `Tab`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## Veja também

- O [Paginação baseada em classes](/pt-br/components/navigation/pagination/) fornece o mesmo layout em marcação estática.
- O [Menu suspenso](/pt-br/smart/navigation/dropdown/) usa o mesmo padrão de seleção que o controle de tamanho da página.
- Recipe: [Listar o pé de página](/pt-br/recipes/find/list-bottom/)
