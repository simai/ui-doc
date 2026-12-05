---
title: "Código do país"
description: "Receba um número de telefone com seletor de país, bandeira, código de discagem e máscara. O número é enviado com o formulário."
---

# Código do país

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

O campo de telefone oferece um botão para selecionar o país. A bandeira e o código de discagem aparecem antes do número, e a máscara acompanha a seleção. Para um número com DDD e máscara fixa, use [Campo de texto](/pt-br/smart/forms/inputs/).

Veja a versão em classes CSS em [Telefone com DDI](/pt-br/components/forms/country-code/). O componente `<sf-input-country>` monta a marcação a partir dos atributos.

## Exemplo

:::example {id="smart-components/country-code/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

O campo precisa de uma etiqueta, nome para a forma e país inicial:

```html
<sf-input-country label="Telefone" name="phone" iso2="BR"></sf-input-country>
```

`label` — rótulo visível do campo. Sem `label`, a linha de rótulo não é exibida, e a linha vazia acima do campo não permanece. Se o rótulo for exibido pela própria página — por exemplo, a panela de registro imprime o rótulo ao lado do campo — envie `aria-label`: o nome será exibido no campo nativo do número, e o rótulo não será impresso duas vezes. O rótulo visível `aria-label` não é válido. `hint` — explicação abaixo do campo, `placeholder` — exemplo de número em campo vazio. `required` torna o número obrigatório.

### Explicação ao lado do rótulo

`help` • [Referência](#atributos)

`help` acrescenta uma interrogação após o rótulo e abre a explicação ao ser acionada. O botão não aumenta a altura da linha. Seu nome indica o assunto, por exemplo, “Saiba mais sobre o telefone para o entregador”. A dica `hint` permanece visível abaixo do campo.

:::example {id="smart-components/country-code/help" label="Botão de ajuda ao lado do rótulo"}
:::

## Variantes

### Seleção do país

`iso2`, `dial-code`, `fixed-country` • [Referência](#atributos)

`iso2` define a país inicial com código de duas letras, `dial-code` — com código telefônico. Por padrão, o usuário pode mudar o país clicando no ícone do bandeira: uma seta pequena para baixo imediatamente após o bandeira indica que, ao ser clicada, abrirá a lista de países. `fixed-country` mantém o país fixo: as setas e a lista não estão presentes, o código permanece antes do número.

:::example {id="components/country-code/smart-modes" label="Seleção do país"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe o nível da escala de tamanho: `1/2`, `1` ou `2`. Rótulo, campo e dica mantêm uma mesma estrutura em todas as etapas.

:::example {id="components/country-code/smart-sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Máscara

`use-mask`, `fixed-mask`, `mask-pattern` • [Referência](#atributos)

`use-mask="true"` inclui a máscara do número. A máscara é obtida dos dados da país selecionado e muda juntamente com ele; `fixed-mask` desativa as máscaras de país, e então é aplicado o modelo geral do `mask-pattern`. A máscara ajuda no preenchimento do número, mas não verifica a existência do número: essa é a responsabilidade do aplicativo e do servidor.

:::example {id="smart-components/country-code/masks" label="Máscara"}
:::

### Opções frequentes

`preferred` • [Referência](#atributos)

`preferred` coloca no topo da lista o grupo «Frequentemente escolhidos»: códigos de países ISO separados por vírgula, por exemplo, `BR,AR,PT`. Os dois últimos votos do usuário aparecem primeiro no grupo, no máximo seis linhas. Sem `preferred`, o grupo não é exibido: a lista de países é exibida em ordem alfabética, e o idioma da página não adiciona o grupo. Um valor vazio `preferred=""` exibe apenas os últimos votos no grupo.

:::example {id="smart-components/country-code/preferred" label="Grupo de países mais usados" preview=sandbox}
:::

### Lista personalizada de países

`iso2`, `label`, `max-items` • [Referência](#atributos)

A propriedade `countries` aceita um array de objetos com campos `iso2`, `code` ou `dialCode`, `label` e opcionalmente `maskPattern`. Para códigos conhecidos ISO, campos omitidos são complementados por um dicionário integrado. O campo `max-items` limita o número de países na lista. Atribua a propriedade após a registro do elemento — `await customElements.whenDefined('sf-input-country')`.

:::example {id="components/country-code/smart-countries" label="Lista com dois países"}
:::

### Aparência

`root-class` adiciona a raiz da utilidade SIMAI Framework: a superfície, margens e raio do contêiner mudam sem seus estilos, e o próprio campo mantém o raio sistema.

:::example {id="components/country-code/smart-customization" label="Aparência"}
:::

## Estados

### Lista aberta

`open` • [Referência](#atributos)

`open` exibe a lista de países como aberto; o código `setState({open: true})` o abre.

:::example {id="smart-components/country-code/state-open" label="Lista de países aberta" preview=sandbox}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` desativa o campo; um campo inacessível não abre a lista.

:::example {id="smart-components/country-code/state-disabled" label="Campo desabilitado"}
:::

## Comportamento

### Valor no formulário

O número armazena um `<input type="tel">` com os `name`, `form` e `required` transmitidos, portanto ele é inserido em `FormData`, passa pela verificação nativa de obrigatoriedade e o reset da forma retorna os números e o país originais.

:::example {id="components/country-code/smart-form" label="Valor no formulário"}
:::

### Bandeiras e idioma

O rótulo padrão é o símbolo de emoji do país. `flag-base` define a pasta com as imagens dos bandeiras: o componente pega o arquivo de lá `<iso2>.svg`.

Os nomes dos países e os rótulos do campo seguem o idioma da página. Para escolher outro idioma, use, por exemplo, `locale="pt-BR"`. Para exibir o nome em português, o componente procura a tradução `country-<ISO2>` registrada para `sf-input-country` e, em seguida, consulta `Intl.DisplayNames` no navegador. Se não encontrar uma tradução, usa um nome dos dados do país ou o código do país.

### Controle do estado por código e evento

Quando o número ou o país estiverem fixos, o evento nativo `change` do campo interno surge através de `<sf-input-country>`; `detail` não possui. O número é lido de `event.target.value`, e o país e o código são obtidos do atributo `state`: `value`, `iso2`, `dialCode`, `open` e `disabled`.

`setState()` aceita os mesmos campos: `iso2` altera o país e preserva a parte local do número, `value` substitui o número, `open` abre a lista. A alteração do número ou do país a partir de `setState()` também envia `change`.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="Número e país definidos por código" preview=sandbox log="change" log_open=false}
:::

## Acessibilidade

- Defina a rótulo visível no `label`: o componente o vincula ao campo de número. Se a rótulo for exibida na página, passe o `aria-label`.
- O botão com fl ag abre a lista de países com seleção individual. As setas, `Home`, `End` e o conjunto das primeiras letras navegam pela lista, sem alterar o número; `Enter` ou `Space` seleciona o país, `Escape` fecha a lista sem seleção. Em ambos os casos, o foco volta para o botão.
- `Tab` sai do componente e não é mantido na lista. O campo de lista inativo não abre.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Etapa de tamanho do campo, como o sf-input (1/3, 1/2, 1, 2, 3): quadro, ícone e número de um tamanho. |
| `width` | texto | vazio | vazio, `short`, `medium`, `long` | Largura do campo de acordo com o valor para o qual foi criado: `short` — 20 caracteres de largura da escada (`--sf-field--width-short`; data, número, código), `medium` — 28 (nome, telefone), `long` — 44 (caminho, e-mail, endereço). O campo não é mais largo do que isso nem do que o contêiner abaixo dele; os caracteres seguem o tamanho da fonte, densidade e telefone (160 / 224 / 352 px com texto de 16, 140 / 196 / 308 em densidade compacta e no telefone). Vazio por padrão — toda a largura do contêiner. |
| `label` | texto | vazio | — | — |
| `required` | booleano | não | — | Campo obrigatório: um código de país não é suficiente. |
| `name` | texto | vazio | — | Nome do campo no formulário; com ele vai o número. |
| `hint` | texto | vazio | — | — |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio — o sinal não existe. |
| `invalid` | booleano | não | — | Indica erro pela borda e pela linha abaixo do campo. A entrada numérica recebe aria-invalid. |
| `error-message` | texto | vazio | — | Erro no campo em vez de dica, enquanto o campo possui erro. |
| `placeholder` | texto | — | — | — |
| `disabled` | booleano | não | — | — |
| `locale` | texto | vazio | — | Idioma dos nomes dos países e dos rótulos do campo. Por padrão, segue o idioma da página. |
| `use-mask` | booleano | não | — | — |
| `fixed-mask` | booleano | não | — | Com `use-mask`, uma máscara para todas as nações — `mask-pattern` — no lugar da própria de cada nação. |
| `hide-code` | booleano | não | — | O código do país não é escrito antes do número. |
| `mask-style` | texto | `native` | — | — |
| `fixed-country` | booleano | não | — | Apenas país de `iso2` ou `dial-code`: flag e código — imagem, e não lista. |
| `iso2` | texto | vazio | — | — |
| `dial-code` | texto | vazio | — | — |
| `mask-pattern` | texto | vazio | — | — |
| `flag-base` | texto | vazio | — | — |
| `eager-flags` | booleano | não | — | Todos os flage do lista são carregados imediatamente quando a lista é construída, e não conforme as linhas aparecem na tela. |
| `show-mask-placeholder` | booleano | não | — | — |
| `mask-placeholder-char` | texto | `_` | — | — |
| `max-items` | número | `0` | — | — |
| `preferred` | texto | vazio | — | Opcional. Países na parte superior da lista no grupo «Frequentemente escolhidos», códigos ISO: BR, AR, PT.. Os dois últimos escolhas do indivíduo aparecem primeiro, no máximo seis linhas. Sem atributo de grupo, não há país por idioma também; valor vazio mostra apenas os últimos escolhas. |
| `value` | texto | vazio | — | — |
| `open` | booleano | não | — | — |
| `aria-label` | texto | vazio | — | Nome do campo do telefone disponível sem legenda visível. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `setState(nextState?: object)` | booleano | Define `disabled`, `open` (ou `active`), `value`, `iso2` e `dialCode`; o novo `value` envia `input` e `change`. Retorna `true`, ou `false`, enquanto o campo não for desenhado. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `null` | Número ou país escolhidos definitivamente; `detail` não. Inscreva-se nesse evento. |
| `input` | `null` | — |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-country>`, contrato `smart.input-country`, versão `1.11.1` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como campo de texto. Forneça um rótulo ou `aria-label`. Navegação pelo teclado: `Tab`, `Enter`, `Espaço`, `Esc`, `↓`, `↑`, `Home` e `End`. Também é possível buscar pelas primeiras letras. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-country` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-country` |

## Veja também

- [Campo de texto](/pt-br/smart/forms/inputs/) — telefone sem escolha de país, com máscara.
- [Telefone com DDI](/pt-br/components/forms/country-code/) — o mesmo campo na marcação estática.
- Exemplos de uso: [“Fazer uma encomenda”](/pt-br/recipes/edit/checkout/)
