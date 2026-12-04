---
title: "Botão de ajuda"
description: "O botão de interrogação ao lado do rótulo abre uma explicação curta. Funciona em telas sensíveis ao toque e pode incluir links."
---

# Botão de ajuda

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Ao lado do rótulo, o botão de interrogação abre uma explicação curta sobre o campo ou a configuração. Para identificar um botão de ícone ao passar o ponteiro sobre ele, use as classes de [Dica de contexto](/pt-br/components/overlays-media/tooltip/).

## Exemplo

:::example {id="smart-components/help-mark/overview" label="Explicações para os campos"}
:::

## Marcação

Forneça uma explicação e um nome acessível para o botão.

```html
<sf-help-mark label="Saiba mais sobre o código da solução"
  text="Nome exclusivo do módulo em caracteres latinos, por exemplo, simai.billing."></sf-help-mark>
```

- `text` contém a explicação. Use o slot `content` se o conteúdo precisar de links ou listas.
- `heading` exibe um título curto acima da explicação.
- `label` define o nome acessível do botão. O padrão corresponde a “Saiba mais”.

```html
<sf-help-mark label="Saiba mais sobre níveis de acesso">
  <div slot="content">As permissões são definidas por função. Saiba mais no <a class="sf-link" href="/help/access">guia de acesso</a>.</div>
</sf-help-mark>
```

A largura máxima da explicação é de 20rem.

## Variantes

### Estilo

O botão usa apenas o ícone de interrogação, sem fundo ou borda. Sua cor é mais discreta que a do rótulo. Com o ponteiro sobre ele, assume a cor do texto. Ao receber foco pelo teclado, exibe um contorno.

:::example {id="smart-components/help-mark/look" label="Botão de ajuda junto ao rótulo e junto à linha"}
:::

### Tamanho

`size` • padrão `1/2` • [referência](#atributos)

`size` aceita `1/3`, `1/2` (padrão) ou `1`. O botão fica centralizado na linha e pode ultrapassar seus limites sem aumentar a altura do texto ou do rótulo. Ao lado de um campo, use `1/3`.

:::example {id="smart-components/help-mark/sizes" label="Tamanhos do botão de ajuda"}
:::

### Posição

`placement` • padrão `auto` • [referência](#atributos)

`placement` aceita `auto` (padrão, abaixo e com inversão se faltar espaço), `top`, `bottom`, `start` ou `end`.

:::example {id="smart-components/help-mark/placement" label="Posição"}
:::

## Comportamento

### Botão de ajuda ou dica de contexto

| | [Dica de contexto](/pt-br/smart/feedback/tooltip/) | Botão de ajuda |
| :--- | :--- | :--- |
| Para quê | nome curto do ícone de botão: «Excluir», «Copiar» | Explicação: o que significa o campo ou a configuração |
| Como abre-se | com o passar do mouse ou foco, desaparece automaticamente | ao clicar, permanece, enquanto não for fechado |
| No ecrã sensível | não funciona | funciona |
| Links dentro | não é possível | pode |

### Abertura e fechamento

Clique, toque, pressione `Enter` ou a barra de espaço para abrir. Passar o ponteiro sobre o botão mantém a explicação fechada. Acione novamente o botão, pressione `Escape` ou clique fora para fechar. Por código, use `open()` para abrir e `close()` para fechar. O componente dispara `sf-help-mark-opened` e `sf-help-mark-closed`, respectivamente.

### Ao lado do rótulo do campo

```html
<label for="solution-code">Código da solução</label>
<sf-help-mark label="Saiba mais sobre o código da solução" heading="Código da solução" size="1/3"
              text="Nome exclusivo do módulo em caracteres latinos, por exemplo, simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

Coloque o botão ao lado do rótulo, fora de `<label>`. Dentro do rótulo, um clique no texto abriria a explicação em vez de levar o foco ao campo. Veja a marcação completa em [Faixas de texto com explicação para assinatura](/pt-br/components/forms/inputs/#campo-com-ajuda-junto-ao-rótulo).

## Acessibilidade

- `label` define o nome acessível do botão. O padrão é “Saiba mais”, mas um nome como “Saiba mais sobre o código da solução” informa o assunto. O nome fica apenas em `aria-label`. O botão não usa `title`, evitando que leitores de tela anunciem o texto duas vezes.
- O botão expõe `aria-expanded`. Ao abrir, o leitor de tela anuncia a explicação na próxima pausa, e o foco permanece no botão.
- Se a explicação contiver um link ou controle, `Tab` leva o foco do botão para dentro dela. O painel fecha quando o foco sai tanto dele quanto do botão. Sem controles, `Tab` segue para o próximo elemento. Nesse caso, a explicação permanece até a pessoa pressionar `Escape`, acionar novamente o botão ou clicar fora.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `text` | texto | vazio | — | Explicação; no seu lugar, o slot `content` recebe links ou listas. |
| `heading` | texto | vazio | — | Curta linha de título acima da explicação, lida primeiro ao abrir; padrão sem. `title` — seu nome anterior até 2026-12-01. |
| `label` | texto | — | — | Nome da botão disponível; por padrão «Mais detalhes». Melhor nomear o que a dica explica («Mais detalhes: código da solução»). |
| `size` | texto | `1/2` | `1/3`, `1/2`, `1` | Nível do rótulo na escada de ícones: `1/3`, `1/2` (padrão) ou `1` — para ficar na linha do rótulo; a área de clique deve ser pelo menos 24 (28 por `1/3` no computador). |
| `placement` | texto | `auto` | `auto`, `top`, `bottom`, `start`, `end` | O rótulo é exibido a partir do sinal: `auto` (padrão, abaixo, com virada, quando não há espaço), `top`, `bottom`, `start` ou `end`. |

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
| `open()` | objeto | Abre a explicação. |
| `close()` | objeto | Fecha a explicação. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-help-mark-opened` | objeto vazio | — |
| `sf-help-mark-closed` | objeto vazio | — |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-help-mark>`, contrato `smart.help-mark`, versão `1.7.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Versão de teste: pode mudar nos próximos lançamentos; funciona na Estúdio, ainda não testado nos produtos. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como um botão; recomendável a presença de uma submissão ou `aria-label`; com teclado: `Enter`, `Barra de espaço`, `Esc`, `Tab`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## Veja também

- [Dica de contexto](/pt-br/smart/feedback/tooltip/)
- [Painel flutuante](/pt-br/smart/overlays/popover/)
