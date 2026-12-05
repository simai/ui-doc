---
title: "Controle de página anterior e seguinte"
description: "Leve o usuário à página, ao registro ou à etapa adjacente em documentação, cadastros, assistentes e cursos."
---

# Controle de página anterior e seguinte

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Este componente leva ao item adjacente de uma sequência, como uma página de documentação, artigo, produto ou registro administrativo. Para uma lista numerada (1, 2, 3…), use [Paginação](/pt-br/smart/navigation/pagination/). Para etapas de um processo, use [Etapas](/pt-br/smart/navigation/steps/). Para seções da mesma página, use [Sumário](/pt-br/smart/navigation/contents/).

## Exemplo

:::example {id="smart-components/pager/overview" label="Dois cartões abaixo da página" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

As cartas nesta página ligam-se à documentação. Os exemplos cancelam a navegação para mantê-lo na página. O registro mostra o pedido `sf-pager-navigate`.

## Marcação

Forneça qualquer um dos dois inputs.

- **Destinos anteriores e próximos.** Use `prev-href`, `prev-title`, `next-href` e `next-title` para `cards` e `row`. O servidor renderiza links comuns que funcionam sem JavaScript.
- **Uma lista e sua posição atual.** Use o `items` para uma lista de entradas do `{id, title, href?}` e o `current` para o índice baseado em zero. O `counter` usa este formulário. Os estilos `cards` e `row` também leem seus destinos da lista quando os atributos de destino individuais estão ausentes.

```html
<sf-pager prev-href="/docs/install/" prev-title="Conexão"
  next-href="/docs/fields/" next-title="Campo de entrada"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "Solicitação nº 1040"}, {"id": "1041", "title": "Solicitação nº 1041"},
               {"id": "1042", "title": "Solicitação nº 1042"}, {"id": "1043", "title": "Solicitação nº 1043"}]}
  </script>
</sf-pager>
```

Passe `items` como uma propriedade ou em uma ilha JSON dentro do elemento, como na segunda etiqueta. Não é um atributo.

O pager renderiza links, botões e texto de posição, manipula entradas de teclado e solicita permissão antes de navegar. A página carrega o lote seguinte de registros e abre o registro selecionado.

## Variantes

Defina o `appearance` para escolher o layout. As etiquetas de trás e próxima e o texto da posição seguem a língua da página.

### Cartões

`appearance` • padrão `cards` • [referência do atributo](#atributos)

Use `appearance="cards"` (padrão) para duos cartões abaixo de uma página de documentação: “‹ Voltar / título” e “Próximo › / título”. Um destino ausente ainda reserva seu espaço, então o cartão Próximo permanece na segunda coluna na primeira página.

:::example {id="smart-components/pager/first-page" label="Cartões"}
:::

### Linha

`appearance` • padrão `cards` • [referência do atributo](#atributos)

Use o `appearance="row"` abaixo de um post de blog, item de notícias ou produto. Os títulos aparecem nos extremos opostos de uma linha, cada um tomando até duas linhas. Nos telefones que empilham. A direção é anunciada para tela dos leitores e oculta visualmente.

:::example {id="smart-components/pager/row" label="Linha"}
:::

### Contador

`appearance`, `total`, `has-next`, `list-href`, `keys` • [referência do atributo](#atributos)

Use `appearance="counter"` para exibição de registro com uma posição como “‹ 3 de 240 ›”. Alguém que abriu uma solicitação a partir de uma lista pode navegar entre solicitações vizinhas sem reabrir a lista.

- **Contenha a lista inteira.** Defina o `total` para a contagem completa de registros e o `current` para a posição de registro aberto nele. Mantenha apenas os registros carregados em `items`. No limite do lote carregado, o pager ainda solicita navegação. O evento `sf-pager-navigate` carrega o próximo registro `index` e um `id`. Carregue o lote seguinte e adicione-o ao `items`.
- **Contagem desconhecida.** Sem `total`, a posição exibe "3 de muitos". O próximo permanece disponível enquanto `has-next` indica outro registro.
- **Tipo de teclas.** Habilite o `keys` para navegar com o `←`, `→`, `[` ou `]` quando o foco estiver fora de um campo de entrada.
- **Volta à lista.** Defina `list-href` com a URL da lista original, preservando os filtros e o número da página. Um ícone de link "Volta à lista" de baixa prioridade aparece antes das setas.

A lista de exemplos tem 240 solicitações, com os primeiros 20 carregados. Navegue para solicitar 1060 para carregar a segunda página.

:::example {id="smart-components/pager/counter" label="Contador" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### Tamanho

`size` • padrão `1` • [referência do atributo](#atributos)

Use o `size` para escolher o `1` (por padrão) ou o `1/2` na escala de tamanho. Botões, texto, imagens e escala de acolchoamento de cartões juntos.

:::example {id="smart-components/pager/sizes" label="Dois tamanhos"}
:::

## Comportamento

### Cartões ou paginação

Use um pager para mover para uma página relacionada ou registro adjacente. Para as páginas numeradas de uma lista longa com um seletor de tamanho de página, use [Paginação](/pt-br/smart/navigation/pagination/). Para um processo, use [Etapas](/pt-br/smart/navigation/steps/). Para contadores e pontos de imagem, consulte [Galeria](/pt-br/smart/content/gallery/) e [Carrossel](/pt-br/smart/content/slider/).

### Permitir navegação

Antes de qualquer navegação do usuário, incluindo seguir um link, o pager emite uma solicitação `sf-pager-navigate` cancelável com `{direction, index, id, href}`. O `direction` é `prev`, `next` ou `go-to`. O `index` é a posição da lista de destinos ou `null` para um destino fornecido pelo `prev-href` ou `next-href`. Ligue para o `preventDefault()` para permanecer no registro atual quando tiver edições não salvas, ou para deixar a página lidar com a navegação.

:::example {id="smart-components/pager/validation" label="Permissão para navegar"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

No modo `counter`, um item com `href` abre quando o pedido é permitido.

### Após a navegação

Quando um usuário navega dentro do `items`, o `sf-pager-change` reporta o `{previous, current, complete, item}`. A navegação do navegador através de um link não emite este evento. As ações programáticas e os valores atribuídos externamente também não emitem.

### Ações

Use `prev()`, `next()` e `goTo({index})` para navegar após o mesmo pedido cancelável que um usuário pressionando. Estes métodos omitem `sf-pager-change`. Cada retorna `applied` ou `refused`. A navegação é recusada em um limite, para o item atual, ou se o pedido for cancelado.

### Etiquetas

Defina `label` como o nome do marcador de navegação. O nome padrão é “Páginas adjacentes”. Utilize `prev-label` e `next-label` para substituir Voltar e Próximo.

### Aparência

O pager usa papéis temáticos: `--sf-primary` para links, `--sf-on-surface-variant` para notas, `--sf-surface-card` paro cartãos e `--sf-outline-variant` para bordas de cartões (`--sf-primary-outline` no painel de pair).

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | Espaço entre as partes |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | Preenchimento do cartão |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | Borda de cartões |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | Raio de canto do cartão |
| `--sf-pager-link-color` | `var(--sf-primary)` | Títulos em cartas e linhas |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | rótulos de direção e texto de posição |

### Primeira pintura

As cartas e linhas são links definidos por configurações de string. O seu instantâneo corresponde ao marcador entregue pelo servidor, funciona antes das cargas JavaScript e reserva o mesmo espaço. O contador reserva espaço a partir das suas configurações e trunca o texto de sua única linha de posição com reticências.

## Acessibilidade

- O componente renderiza um `<nav>` nomeado pelo `label`.
- As links têm `rel="prev"` e `rel="next"`. Seus nomes incluem a direção e o título.
- O texto da posição é uma região ao vivo educada. Os leitores de tela anunciam a nova posição após a navegação.
- Botões com ícones de contador são nomeados como “Registro anterior” e “Próximo registro”. O link do ícone é nomeado “Voltar para a lista”.
- Se um botão se desativar no final da lista, o foco se move para o outro botão.
- O `keys` deixa as teclas de seta em campos de entrada e ignora as teclas já manipuladas por outro componente. As setas revertem em uma página direita- para- esquerda.
- As animações de transição param quando o `prefers-reduced-motion` está ativado.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `appearance` | string | `cards` | `cards`, `row`, `steps`, `course`, `counter` | Cards exibem títulos "Voltar" e "Próximo" em uma página de documentação. Uma linha exibe títulos de artigos adjacentes, até duas linhas cada, empilhadas em dispositivos móveis. Um contador mostra a posição de um registro em todas as páginas, com `total`, `has-next`, atalhos de teclado e `list-href`. Dois modos antigos permanecem disponíveis até 2027-01-01 (entrada no jornal `value-pager-steps-course-retired`): `steps` exibe "Voltar", "Passo 2 de 5" e "Próximo" em um assistente (use `sf-wizard` para o assistente em si), e `course` exibe pontos de aula e a próxima aula, sem implementação de produto. Contadores e pontos de imagem pertencem a `sf-gallery` e `sf-slider`. |
| `size` | string | `1` | `1/2`, `1` | Nível da escala de tamanhos dos botões. A altura das linhas, as dimensões das imagens e o espaçamento interno do cartão acompanham o nível escolhido. |
| `prev-href` | string | vazio | — | O endereço da página anterior (cartas, linha). Com um título, o lado é um link simples para as impressões de um servidor, que funciona sem o script |
| `prev-title` | string | vazio | — | O título da página anterior (cartas, linha). Sem prev-href e prev-title o lado é tirado dos itens, caso contrário ele permanece vazio e mantém o seu lugar |
| `next-href` | string | vazio | — | Endereço da página seguinte (cartões, linha) |
| `next-title` | string | vazio | — | O título da página seguinte (cartões, linha) |
| `total` | inteiro | `0` | a partir de 0 | Total de registros em todas as páginas. O contador exibe uma posição como "3 de 240". O `current` zero-based é relativo à lista inteira. Quando o usuário se move além do `items` carregado, a solicitação de navegação transporta o índice para que o hospedeiro possa carregar aquela página. Com 0, o contador segue o comprimento do `items`, ou permanece desconhecido com o `has-next`. |
| `has-next` | booleano | não | — | Sem `total`, indique que um outro registro segue. O contador exibe "3 de muitos" e mantém o botão Próximo habilitado enquanto for verdade. |
| `list-href` | string | vazio | — | URL da lista original, incluindo filtros e número da página fornecidos pelo elemento hospedeiro. Adiciona um link de "Voltar para a lista" antes dos ícones. |
| `label` | string | — | — | Nome do marcador de navegação. Padroniza-se como "Páginas adjacentes" em inglês. |
| `prev-label` | string | — | — | Rótulo para navegação para trás. O valor padrão é "Back" em inglês. |
| `next-label` | string | — | — | Rótulo para navegação avançada. Padronizado como "Próximo" em inglês. |
| `done-label` | string | — | — | Rótulo para concluir o passo final ou a lição. Padroniza-se como "Feito" em inglês. |
| `keys` | booleano | não | — | Seta Esquerda e Seta Direita na página movem-se para o item anterior e seguinte (membrou em uma página direita-esquerda), e para o contador [ e ] também, a menos que o foco esteja em um campo ou uma tecla tenha sido tomada por outro componente. Para a vista do contador |
| `current` | inteiro | `0` | a partir de 0 | O local do item atual nos itens, a partir de 0 |
| `complete` | booleano | não | — | A caminhada está terminada: o último passo foi feito ou o curso passou (passos, curso) |
| `items` | array | `[]` | — | Páginas, etapas, aulas ou registros ordenados com `{id, title, href?, meta?}`. O índice `current` identifica a posição. Passe uma propriedade ou um JSON island renderizado no servidor. Utilize `meta` para uma anotação de aula, como “6 minutos”. |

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
| `prev()` | objeto | Move-se para o item anterior. Ele pede sf-pager-navigate primeiro e é recusado quando uma página a cancela; não envia qualquer alteração, pois um conjunto de valores de fora não é reportado (§8). |
| `next()` | objeto | Move para o item seguinte; no último passo ou lição ele termina a caminhada (terminação da direcção, completa verdadeira). Ele pede sf-pager-navigate primeiro e não envia nenhuma alteração (§8). Rejeitado quando não há mais nada ou uma página cancela o pedido |
| `goTo(args: object)` | objeto | Move para o item no índice (clampado para itens) após o mesmo pedido, sem um evento de mudança; recusado para o item atual ou quando uma página cancela |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | Uma pessoa pediu outra página, passo ou registro: um pedido uma página cancela para manter o atual (um passo ainda não válido) ou para ir lá. índice é o lugar do alvo em itens (o atual para terminar), nulo em um lado dado pelo prev-href/next-href; após o pedido de um link o navegador segue o link |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | O fato após um movimento em itens que uma pessoa fez (uma pressão, uma tecla, um lado de itens): o anterior e o local atual, se a caminhada está terminada, e o item atual. As ações e um valor definido de fora não enviam nenhum (§8) |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-pager>`, contrato `smart.pager` versão `1.4.7` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Marca de navegação nomeada. O `Tab` passa por links e botões. O `Enter` ou o `Space` ativa um botão. O `Enter` segue um link. Com o `keys`, `←` e `→` navegar para registros adjacentes. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/pager` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-pager` |

## Veja também

- O [Paginação](/pt-br/smart/navigation/pagination/) navega uma lista por número de página.
- O [Etapas](/pt-br/smart/navigation/steps/) mostra etapas do processo sem botões de navegação.
- [Sumário](/pt-br/smart/navigation/contents/) contém links para as seções da página.
