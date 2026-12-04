---
title: "Selos"
description: "Identifique o status, a categoria, a versão ou a quantidade com um rótulo curto e não interativo ao lado do item."
---

# Selos

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

O selo identifica um item com um texto curto, como o status de um registro, a categoria, a versão ou o número de novos eventos. Para etiquetas que a pessoa pode selecionar ou remover, use [Tags](/pt-br/smart/content/tags/).

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Selos](/pt-br/components/feedback/badges/).

## Exemplo

:::example {id="smart-components/badges/overview" label="Status e contador"}
:::

## Marcação

Forneça o texto do selo.

```html
<sf-badge text="Rascunho"></sf-badge>
```

Defina o texto em `text`. Os slots `text`, `icon-start` e `icon-end` permitem substituir partes do selo por marcação própria.

## Variantes

Configure separadamente o destaque visual (`appearance`), a função da cor (`scheme`), o significado (`status`), o tamanho, a altura da linha, os ícones e o estado de execução.

### Estilo

`appearance` • padrão `tonal` • [referência](#atributos)

`appearance` define o destaque do selo. `tonal` usa um fundo discreto e é o padrão. `outline` usa contorno e `main` usa fundo intenso. Reserve o fundo intenso para contadores que exigem atenção e combine-o com `status="error"`.

:::example {id="smart-components/badges/appearance" label="Estilos do selo"}
:::

Escolha o estilo conforme a função do selo.

| Trabalho | Estilo |
| :--- | :--- |
| Status ou valor: seção, rótulo, escolha em célula da tabela | `tonal` com `status` ou com a cor do rótulo |
| Rótulo ao lado do nome: versão, tipo | `outline` |
| Quantidade | `tonal`, cinza |
| Contador que chama a pessoa | `main` com `status="error"` |
| Onde está o trabalho atualmente | `activity` |

Escolha o tamanho conforme o local em que o selo aparece, seguindo a mesma convenção dos componentes do Framework.

| Onde está | Tamanho | Como está |
| :--- | :--- | :--- |
| Elemento da lista, célula da tabela, linha de campos com tamanho `1/2` ou `1` | `1/3` | `line` do mesmo tamanho; na lista e na tabela — `tight` |
| Linha de tamanho `2` | `1/2` | `line="2"` |
| Título do seção de tamanho `3` | `1` | `line="text"` |
| Ao lado do rótulo da página | `1/2` | `outline` para rótulo, cinza `tonal` para número |
| Sumário, aba | — | `line="text"`: altura com a linha, um dígito — círculo |
| Mudança na decoração com indicador | uma etapa menos de azulejo | `tonal` com `status` |

### Seletor de cores

`scheme`, `status` • [referência](#atributos)

`scheme` seleciona a função da cor entre `neutral`, `primary`, `secondary`, `tertiary` e `on-surface`. `status` identifica o estado: `info`, `success`, `warning` ou `error`. `status` tem prioridade sobre `scheme`. Use cores de função para categorias e status para o estado do item. Escreva o estado no texto do selo para que seja compreensível sem a cor.

:::example {id="smart-components/badges/color" label="Funções das cores e status"}
:::

### Tamanho

`size` • padrão `1/3` • [referência](#atributos)

`size` aceita os tamanhos `1/3` (padrão), `1/2` e `1`.

:::example {id="smart-components/badges/sizes" label="Tamanhos do selo"}
:::

`--sf-space-1/2` define a distância do texto até a borda, com 12 px em computadores e 8 px em celulares. O estilo compacto `sf-badge--tight` usa o espaçamento próprio do tamanho.

:::example {id="smart-components/badges/tight" label="Tamanho"}
:::

### Em uma linha de texto

`line` • [referência](#atributos)

Em uma tabela ou linha de campos, use `line` com `1/2`, `1` ou `2` para o selo acompanhar a altura de linha do formulário sem aumentá-la.

:::example {id="smart-components/badges/line" label="Em uma linha de texto"}
:::

### Ícones

`icon`, `icon-position`, `icon-start` • [referência](#atributos)

`icon` coloca o ícone antes do texto e `icon-position="end"` o move para depois do texto. Use `icon-start` e `icon-end` para exibir dois ícones.

:::example {id="smart-components/badges/icons" label="Ícones no selo"}
:::

### Estado da tarefa

`activity`, `status`, `text` • [referência](#atributos)

`activity` indica a etapa atual: `running`, `waiting`, `done`, `stopped` ou `failed`. Cada estado tem ícone e texto no idioma da página. `running` usa um indicador de carregamento. `status` descreve o resultado da operação. Se ambos forem definidos, `activity` determina ícone, texto e cor. `text` e `icon` substituem o texto e o ícone.

`icon-only` mantém apenas o ícone visível e usa o texto como nome acessível. Assim, o selo cabe em uma linha de lista. A linha não é uma região dinâmica, portanto o selo não gera anúncio automático. Com movimento reduzido, o indicador fica parado.

:::example {id="smart-components/badges/activity" label="Estado da tarefa"}
:::

## Acessibilidade

- O selo é texto. Ele não recebe foco nem responde ao teclado.
- O leitor de tela lê o texto visível. Se for um número ou uma abreviação que depende do contexto, como “3” ou “β”, forneça o significado completo em `aria-label`, por exemplo “3 erros”. Nesse caso, o leitor anuncia `aria-label` no lugar do texto visível.
- Um selo sem texto e sem `aria-label` fica oculto para leitores de tela, como um ponto ou um ícone isolado. Disponibilize a mesma informação em texto ao lado.
- Ícones decorativos.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | texto | vazio | vazio, `1/2`, `1`, `2`, `text` | Pega a string de texto desse tamanho da forma — para a célula da tabela ou para a linha de campos, para que a linha mantenha a altura do elemento. text pega a string de texto, ao lado da qual está: o tamanho e a altura da linha são herdados, sem margens internas verticais, por isso o contador no índice, na aba ou na linha da lista tem altura igual à linha, e um número — círculo. |
| `appearance` | texto | `tonal` | `main`, `tonal`, `outline` | Tipo de badge: tonal (padrão, preenchimento suave da cor própria), outline (marcação ao lado do título: versão, tipo) ou main — preenchimento completo, apenas para o contador de atenção (com status error). main com qualquer outra cor é desenhado como tonal; esse registro é escrito em SF.deprecations até 2027-01-01. |
| `scheme` | texto | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | A cor do rótulo, por exemplo `primary`. A palavra do estado, por exemplo `error`, funciona aqui também. |
| `status` | texto | vazio | vazio, `info`, `success`, `warning`, `error` | Cor por significado, por exemplo, `success` ou `error`. `danger` também é aceito e significa `error`. |
| `hue` | texto | vazio | vazio, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Cor da paleta estática para o rótulo, cuja cor provém dos dados: seção, etiqueta, escolha na célula da tabela. Um dos dezesseis tons desenha a classe `sf-badge--<hue>`: tom 50 de tons na escala de preenchimento 24 abaixo do texto `--sf-on-surface`, igualmente em tema claro e escuro. Vazio — determina o papel cromático ou o status. O status é mais forte que o tom, e o visual `outline` mantém suas cores. `--sf-badge-background-color` e `--sf-badge-color` continuam sendo mais fortes. |
| `activity` | texto | vazio | vazio, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | Onde está o processo: `running` desenha o spinner no local da ícone, `waiting` (necessita de entrada do usuário), `done`, `stopped`, `failed`, `paused` (pausado e continuará) e `queued` (na fila) — sua própria ícone, sua própria palavra e sua cor. Mais importante `status` e `scheme` para a ícone, texto e cor; `text` e `icon` os sobrescrevem. |
| `icon-only` | booleano | não | — | Mostra apenas o ícone — para uma linha compacta da lista; o texto permanece como nome acessível e a borda torna-se um quadrado. É necessário o ícone: sem ele, o texto permanece visível. O visual não muda. O sinal anterior compact desenha o mesmo até 2027-01-01 (cada uso é registrado em SF.deprecations). |
| `tight` | booleano | não | — | Deixa campos estreitos nos lados para áreas densas — tabelas, contador, pala de linha: -- sf-space-1 /3, com passo menor do que -- sf-space-1 /2 por padrão (8 · 4 em compacto · 8 no telefone). |
| `text` | texto | vazio | — | — |
| `value` | texto | vazio | — | Segundo texto após o nome, no separador fino no mesmo ícone: « sf-wizard \| 1.5.3» — chave e seu valor. O par não é quebrado: o nome longo é truncado, o valor — não. Sem esse atributo, o ícone é desenhado com um único texto. O slot `value` recebe a marcação nesse local. A propriedade `value` permanece como objeto de estado do ícone; esse texto está nele sob a chave `value`. |
| `value-label` | texto | — | — | Palavra que o leitor de tela anuncia antes do valor e que fica oculta visualmente. O selo é lido como “texto, value-label valor”, por exemplo “sf-wizard, versão 1.5.3”. Se estiver vazia, o componente usa a palavra equivalente a “valor” no idioma da página. |
| `icon` | texto | vazio | — | — |
| `icon-start` | texto | vazio | — | — |
| `icon-end` | texto | vazio | — | — |
| `icon-position` | texto | `start` | `start`, `end` | — |
| `aria-label` | texto | vazio | — | — |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-badge>`, contrato `smart.badge`, versão `1.9.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Sua função para o leitor de tela não existe; recomendada uma rótulo ou `aria-label`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/badge` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-badge` |

## Veja também

- [Selos](/pt-br/components/feedback/badges/) — rótulos nos classes.
- [Tags](/pt-br/smart/content/tags/) — rótulo, que escolhem e removem.
