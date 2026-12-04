---
title: "Esqueleto de carregamento"
description: "Enquanto os dados carregam, reserve espaço com formas que reproduzem o contorno do conteúdo."
---

# Esqueleto de carregamento

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Enquanto os dados carregam, o esqueleto reserva espaço com formas cinza que representam linhas de texto, avatares, imagens ou cartões. A pessoa vê a disposição do conteúdo e a página mantém o layout quando os dados chegam. Se o layout ainda for desconhecido, use [Indicador de carregamento](/pt-br/smart/feedback/spinner/). Se a fração concluída for conhecida, use [Barra de progresso](/pt-br/smart/feedback/progress-bar/).

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Esqueleto de carregamento](/pt-br/components/feedback/skeleton/).

## Exemplo

:::example {id="smart-components/skeleton/overview" label="Carregamento do cartão de autor"}
:::

## Marcação

Uma linha de texto — o elemento sem atributos:

```html
<sf-skeleton></sf-skeleton>
```

O esqueleto é colocado no local do conteúdo futuro dentro da área que espera por dados; a área é marcada `aria-busy="true"` (ver «Acessibilidade»).

## Variantes

### Formulário

`kind` • padrão `text` • [referência](#atributos)

`kind` define a forma do elemento: `text` — texto (padrão), `circle` — círculo, `square` — quadrado no local do botão ou miniatura, `rounded` — bloco no local da cartão ou imagem. Linhas de texto e quadrados são arredondados, como botões e campos (`--sf-radius--ui`), o bloco — como uma cartão (`--sf-radius--surface`). Círculo, quadrado e bloco sem `width` e `height` — são quadrados da mesma etapa: no tamanho `1`, sua altura é igual à do botão e do avatar; círculo sem `type` — espaço sob o avatar, como no exemplo. `type="icon"` torna a forma com o tamanho da ícone da sua etapa — espaço sob o ícone.

:::example {id="smart-components/skeleton/kind" label="Formatos dos elementos"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` — altura de cada figura na escala de texto, de `1/7` até `7`, padrão `1`: use o nível de texto que cair nesse local.

:::example {id="smart-components/skeleton/sizes" label="Altura dos elementos na escala tipográfica"}
:::

### Linhas

`count`, `width`, `height` • [referência](#atributos)

`count` (de 1 até 20) define o número de figuras de um elemento. `width` e `height` recebem uma lista separada por vírgula; os valores são aplicados às figuras na sequência e repetem-se em círculo. Assim, três linhas de comprimentos diferentes são descritas por um único elemento: `width="100%,80%,60%"`. O valor — em porcentagem, nome do token de tamanho ( `a8`, `b4`) ou `var(--sf-…)`; os demais valores são ignorados.

:::example {id="smart-components/skeleton/lines" label="Linhas"}
:::

### Animação

`animation` • padrão `pulse` • [referência](#atributos)

`animation` escolhe o movimento: `pulse` — mudança suave de transparência (padrão), `wave` — brilho conforme a forma, `none` — sem movimento. Na configuração sistemática da redução do movimento, as formas permanecem estáticas.

:::example {id="smart-components/skeleton/animation" label="Animação dos elementos"}
:::

## Comportamento

### Substituição pelo conteúdo

A aplicação mantém o esqueleto no lugar do conteúdo e o substitui quando os dados chegam.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

No exemplo, a resposta chega em meia-segunda; o botão retorna um esqueleto e recarrega a ficha novamente.

:::example {id="smart-components/skeleton/replace" label="Cartão após a resposta" preview=sandbox}
:::

## Acessibilidade

- As figuras estão ocultas do leitor de tela e não recebem foco: elas não fornecem nenhuma informação.
- Ao carregar, informa a área onde está o esqueleto: defina para ela `aria-busy="true"` e remova o atributo quando o conteúdo estiver presente.
- Se a espera for longa, informe-a com um texto com `role="status"` uma vez, e não para cada figura.
- Não use o esqueleto como mensagem de erro ou resultado vazio: quando não houver dados, exiba o texto.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | texto | `100%` | — | A largura de cada forma — lista separada por vírgula, os valores são tomados na ordem e repetidos: porcentagem, tamanho `a0` – `a9` ou `b0` – `b9` ou `var(--sf-...)`; outros valores não são considerados. Por padrão, 100%. |
| `height` | texto | vazio | — | A altura de cada forma — lista separada por vírgula, os valores são tomados na sequência e repetidos: porcentagem, tamanho `a0` – `a9` ou `b0` – `b9` ou `var(--sf-...)`; outros valores não são considerados. Vazio — altura da etapa de tamanho. A forma `type="icon"` não considera nem um nem outro. |
| `count` | inteiro | `1` | de 1; até 20 | — |
| `animation` | texto | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | texto | `text` | `text`, `circle`, `square`, `rounded` | Forma do tampão: linha de texto, círculo, quadrado ou bloco arredondado. |
| `type` | texto | vazio | vazio, `icon` | `type="icon"` marca a tampa no local do ícone; combina com qualquer `kind`. |
| `items` | texto | vazio | — | — |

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
| `setState(nextState: object)` | objeto | Converte cada chave em atributo no formato kebab-case. false, null, undefined ou uma string vazia removem o atributo. true cria o atributo vazio. Os demais valores são convertidos em texto. |

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-skeleton>`, contrato `smart.skeleton`, versão `1.3.3` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Sua função para o leitor de tela não existe; recomendada uma rótulo ou `aria-label`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/skeleton` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-skeleton` |

## Veja também

- [Esqueleto de carregamento](/pt-br/components/feedback/skeleton/) — figuras de carregamento nos classes.
- [Indicador de carregamento](/pt-br/smart/feedback/spinner/) — espera sem disposição conhecida.
- Receitas: [“Eleção de cartões”](/pt-br/recipes/find/choice-cards/), [“Primeira Página”](/pt-br/recipes/progress/first-paint/)
