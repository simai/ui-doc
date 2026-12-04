---
title: "Botão de copiar"
description: "Copie um valor ou o texto de um elemento, mostre a confirmação visual e anuncie o resultado aos leitores de tela."
---

# Botão de copiar

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.8]{variant=outline scheme=on-surface size=1/2}

O botão copia um valor, como chave, comando ou link, para a área de transferência. O ícone muda brevemente para uma marca de confirmação, e os leitores de tela anunciam “Copiado”. Se a área de transferência estiver indisponível, o botão seleciona o texto para que o usuário possa copiá-lo manualmente.

Para marcação estática sem JavaScript, veja [Copiar para a área de transferência](/pt-br/components/actions/clipboard/).

## Exemplo

Clique no botão ao lado de um valor para copiá-lo. O ícone torna-se brevemente uma marca de seleção. O log abaixo do exemplo mostra o que foi copiado. Colar em qualquer campo para verificar o resultado.

:::example {id="smart-components/copy-button/overview" label="Conexão" preview=sandbox log_console=true log_open=false}
:::

Dê ao botão uma fonte de texto e um nome, como nesta linha de comandos:

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="Copiar comando"></sf-button-copy>
```

## Quando usar

- **Um valor que o usuário precisa de outra parte**, como uma chave, um identificador, um comando ou uma ligação de registro.
- **Um valor longo ou um que é difícil de selecionar** com um ponteiro.
- **Identifique o que será copiado.** Se houver vários botões na tela, dê um nome específico a cada um, como “Copiar comando”.

## Quando escolher outro componente

- **O usuário precisa abrir o destino:** use um [link](/pt-br/smart/content/reference-link/) ou um [botão](/pt-br/smart/actions/buttons/) com uma URL.
- **Um valor curto no texto**, como um número, nome ou palavra, é fácil de selecionar. Um botão extra adiciona desordens.
- **Código Inline:** habilitar o clique para a cópia no contêiner com `data-sf-code-copy`. Veja [Copiando código inline](/pt-br/guide/functions/actions/code-copy/). Não é necessário nenhum botão separado.

## Tarefas comuns

### O que copiar

`value`, `target` • [referência](#atributos)

Escolha uma fonte. Defina o `value` no próprio texto, ou use o `target="#id"` para copiar um valor do campo ou um texto do elemento. O exemplo acima usa o `target` para os três valores, de modo que os usuários vejam exatamente o que irão copiar. Use o `value` quando a tela não mostrar o valor completo:

```html
<sf-button-copy value="npm install @simai-studio/ui" text="Copiar" label="Copiar comando"></sf-button-copy>
```

O componente lê ambos os atributos em cada operação de cópia, para que você possa atualizar a fonte atribuindo o `button.value = …`. A configuração do `value` e do `target` é um erro.

### Copiar um valor completo de campo

`target` • [referência](#atributos)

Coloque um botão no final de um campo e coloque o `target="#id"` no ID do campo. Copia todo o valor mesmo que apenas a parte se ajuste na tela. O exemplo registra o conteúdo da área de transferência abaixo.

:::example {id="smart-components/copy-button/field" label="Valor do campo" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bloqueio de código sem números de linha

`target` • [referência](#atributos)

Quando `target` aponta para um bloco de código, a área de transferência recebe apenas o código. Os números de linha, se ativados, permanecem na tela. Este exemplo oculta o cabeçalho do bloco (`data-chrome="none"`) e coloca o botão acima do bloco. O texto copiado aparece abaixo.

:::example {id="smart-components/copy-button/code" label="Bloqueio de código" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

Um bloco de código com seu próprio cabeçalho já tem um botão Copy code. Use esse botão sozinho.

### Múltiplos botões de cópia

`label` • [referência](#atributos)

Dê a cada botão um nome distinto. Os leitores de tela podem listar os botões, e os nomes indicam aos usuários o que cada cópia. O exemplo lista os nomes dos botões abaixo.

:::example {id="smart-components/copy-button/names" label="Nomes dos botões" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Adicionar cópia a um botão existente

`data-sf-copy`, `data-sf-copy-target`

Um elemento nativo `<button>`, `sf-button` ou `sf-button-icon` também pode copiar texto. Adicione `data-sf-copy="text"` ou `data-sf-copy-target="#id"`. Nenhuma classe adicional é necessária. A resposta é a mesma do botão de copiar: uma marca de confirmação por dois segundos, o anúncio “Copiado” ou, se o navegador negar o acesso, o texto selecionado e o atalho de cópia. Use o atributo para manter a aparência de um botão existente igual à dos controles ao redor, como uma ação com rótulo em uma barra de ferramentas ou um ícone em uma linha de tabela.

:::example {id="smart-components/copy-button/attribute" label="Botões com atributos de cópia" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="Copiar o número do pedido" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="Copiar comando de instalação" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

O botão reporta o resultado através do `sf:copy-success` (`text`, `method`) ou `sf:copy-error` (`code`). O log abaixo do exemplo mostra ambos os eventos. Como em um botão de cópia dedicado, use um nome que identifica o que é copiado.

Veja o [Copie receita](/pt-br/recipes/notify/copy/) para exemplos nos campos, tabelas e blocos de código e para lidar com a negação do navegador.

## Aparência

### Estilo

`appearance` • default `ghost` • [referência](#atributos)

O estilo controla como o botão aparece ao lado do valor.

:::example {id="smart-components/copy-button/appearance" label="Estilos" preview=inline}
:::

| Valor | Quando usar |
|:---|:---|
| `ghost` | Nenhum preenchimento ou borda até passar. Use ao lado de um valor em uma linha, tabela ou cabeçalho. |
| `outline` | Próximo a um campo de entrada |
| `tonal` | Uma ação independente proeminente |

### Tamanho

`size` • default `1` • [referência](#atributos)

Corresponde ao tamanho do botão ao campo ou texto adjacente. Um botão tamanho `1` tem a mesma altura que um tamanho de entrada ou botão `1`. O exemplo usa botões delineados para tornar suas alturas visíveis.

:::example {id="smart-components/copy-button/sizes" label="Tamanhos" preview=inline}
:::

Dentro de uma região compacta (`data-sf-density="compact"`), o botão desce automaticamente um tamanho. Deixe o ajuste de tamanho para a região.

### Ícone e rótulo

`icon`, `success-icon`, `text` • padrão `icon="content_copy"` • [referência](#atributos)

O ícone sugere o que será copiado, e um rótulo opcional visível explica a ação. Clique no botão para ver o ícone de sucesso.

:::example {id="smart-components/copy-button/icons" label="Ícone e rótulo" preview=inline}
:::

| Atributo | Finalidade |
|:---|:---|
| `icon` | Ícone padrão, por exemplo `link` para uma ligação ou `key` para uma chave |
| `success-icon` | Ícone mostrado após a cópia, padrão para `check` |
| `text` | Marca visível ao lado do ícone |

## Estados

### Resultado

`success-text`, `error-text`, `duration` • padrão `duration="2000"` • [referência](#atributos)

Após a cópia, o ícone muda temporariamente e os leitores de tela anunciam o resultado. Clique nos botões de exemplo para experimentá-lo.

:::example {id="smart-components/copy-button/result" label="Resultado" preview=sandbox log_console=true log_open=false}
:::

Personalize as mensagens com `success-text` e `error-text`. Defina o `duration` para o número de milisegundos que o resultado permanece visível. Os cliques adicionais não têm efeito enquanto uma cópia está em andamento.

Se o navegador negar acesso à área de transferência, por exemplo, em um frame sem permissão de escrita, o botão seleciona o texto e mostra “Texto selecionado — pressione Ctrl+C” (⌘C no Mac). A dica permanece visível durante o tempo de exibição do resultado sem deslocar o conteúdo ao redor. Os leitores de tela a anunciam sem interromper a leitura. Consulte o [Exemplo de acesso à área de transferência](/pt-br/recipes/notify/copy/#acesso-à-área-de-transferência-negado).

## Usando o componente do código

### Eventos

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [referência](#eventos)

O botão relata o texto copiado ou a razão pela qual não foi possível copiar. Veja o registro de eventos abaixo do [exemplo](#exemplo).

| Evento | `detail` |
|:---|:---|
| `sf-button-copy-copied` | `text` é o texto copiado e `method` identifica o mecanismo de cópia |
| `sf-button-copy-copy-failed` | `code` é `empty_source`, `missing_target`, `ambiguous_source` ou `denied` |

Chame `copy()` para copiar programáticamente, assim como clicar no botão.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## Acessibilidade

Use `label` para identificar o que o botão copia. O padrão é “Copiar”. Se a página tiver vários botões de cópia, dê um nome específico a cada um para que leitores de tela possam distingui-los.

Quando o botão tiver `text`, inicie o seu nome acessível com o rótulo visível. Para o `text="Copiar"`, use o `label="Copiar comando"`. Isto permite que os usuários do controle de voz ativem o botão dizendo as palavras que vêem.

Para um botão apenas com ícones, uma dica de contexto SIMAI Framework mostra o `label` ao passar o ponteiro ou no foco do teclado. Ativação ou `Escape` o rejeita. Os usuários do toque não vêem esta dica de ferramenta. Forneça `text` visível onde os usuários necessitarem de um nome visível. O resultado usa um anúncio educado e não interrompedor.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `value` | string | vazio | — | Texto para copiar. |
| `target` | string | vazio | — | Seletor de ID (`#id`) de um campo ou elemento. Copia um valor do campo ou um texto do elemento, omitindo números de linha para blocos de código. Mutualmente exclusivo com o `value`. |
| `text` | string | vazio | — | rótulo de botão visível. Sem ele, só aparece o ícone. |
| `label` | string | vazio | — | Nome acessível que identifica o conteúdo copiado, por exemplo “Copiar comando”. O padrão é “Copiar”. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Passo de tamanho do controle. O padrão, `1`, corresponde ao campo e botão ao lado dele (C22). Numa linha de texto, corresponde ao passo de texto: `size="1/2"` próximo ao texto do tamanho `1/2` dá um controle de 32 px com um ícone de 20 px. Tamanho `1` ao lado do texto do tamanho `1` dá um controle de 40 px com um ícone de 24 px. Numa linha de botão ou campo, corresponde ao seu tamanho. A densidade muda o botão e a linha juntos (C103). |
| `appearance` | string | `ghost` | `ghost`, `outline`, `tonal`, `plain` | O `ghost` (por padrão) não tem preenchimento até que o painel passe. Outros estilos incluem o `outline`, o `tonal` e o `plain`. Use o `plain` para copiar apenas ícones dentro de outro elemento, como um bloco de código ou uma linha de valores (C201). Ele não tem fundo em nenhum estado: o ícone é o `on-surface-variant` em repouso, o `on-surface` em painel e o `primary` em pressionar. Um botão de cópia rotulado solicitado como `plain` torna-se `ghost`. O nome do legado `link` é lido como `ghost` a 2027-01-01 (C15). |
| `icon` | string | `content_copy` | — | Ícone antes da ativação, por exemplo `link` ou `key`. |
| `success-icon` | string | `check` | — | Ícone exibido para `duration` após a cópia. |
| `success-text` | string | vazio | — | Mensagem de sucesso personalizada. O padrão é “Copiado”. |
| `error-text` | string | vazio | — | Mensagem personalizada quando a cópia falha. |
| `duration` | inteiro | `2000` | 0 ou maior | Número de milisegundos o resultado da cópia permanece visível. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `copy()` | objeto | Copiar como se estivesse clicado. Os cliques adicionais não fazem nada enquanto a cópia está em andamento. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | O texto foi copiado para a área de transferência. `text` contém o texto copiado. `method` informa como a cópia foi feita: `native` usa a API de área de transferência do navegador e `legacy` usa o mecanismo alternativo. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | A cópia falhou. `empty_source` significa que não havia texto, `missing_target` significa que o elemento `target` estava ausente, `ambiguous_source` significa que ambos os `value` e `target` foram definidos, e `denied` significa que o navegador recusou o acesso à área de transferência e o botão selecionou o texto para Ctrl+C. |

### Variáveis

Os nomes das variáveis públicas estão estáveis. Defina os seus valores no elemento ou em qualquer ancestral.

| Variável | Finalidade |
|:---|:---|
| `--sf-copy-button-display` | Como o botão participa no layout da linha (`display`). |
| `--sf-copy-button-vertical-align` | Como o botão se alinha com a linha de texto (`vertical-align`). |
| `--sf-copy-button-pending-opacity` | Opacidade do botão durante a cópia. |
| `--sf-copy-button-success-color` | Ícone e cor do rótulo após uma cópia bem sucedida. |
| `--sf-copy-button-error-color` | Ícone e cor do rótulo após uma cópia falhada. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-button-copy>`, contrato `smart.button-copy` versão `1.7.8` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Funciona no Studio e ainda não foi verificado em produtos. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um botão. Forneça um rótulo ou `aria-label` sempre que possível. Teclas de navegação: `Tab`, `Enter` e `Space`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-copy` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-copy` |

## Veja também

- [Copie receita](/pt-br/recipes/notify/copy/) para um campo chave, bloco de código, linha de tabela e acesso negado à área de transferência
- [Copiar para a área de transferência](/pt-br/components/actions/clipboard/) para classes de cópia sem o componente Smart
- [Botões](/pt-br/smart/actions/buttons/)
- [Botões de ícone](/pt-br/smart/actions/icon-buttons/)
