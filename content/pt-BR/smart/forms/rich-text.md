---
title: "Editor de texto formatado"
description: "Escreva texto com títulos, listas, links e citações. O campo retorna HTML com um conjunto restrito de elementos permitidos."
---

# Editor de texto formatado

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

O editor aceita parágrafos, títulos dos níveis dois a quatro, negrito, itálico, links, listas e citações. A barra de ferramentas inclui ações para desfazer e refazer. O valor do campo é HTML limitado aos elementos permitidos. Para texto simples, use o [Campo de texto multilinha](/pt-br/smart/forms/textarea/).

A formatação de texto exige o componente inteligente. Este campo não oferece uma versão em classes CSS.

## Exemplo

:::example {id="smart-components/rich-text/overview" label="Texto da página"}
:::

## Marcação

O campo precisa de rótulo e nome para a forma:

```html
<sf-input-rich label="Texto da página" name="body"></sf-input-rich>
```

`label` — rótulo visível; sem ele, nomeie o campo por meio do `aria-label`. `hint` — linha abaixo do campo, `placeholder` visível, enquanto não houver texto. `value` — HTML de um conjunto de tags autorizadas.

### Explicação ao lado do rótulo

`help` • [Referência](#atributos)

`help` acrescenta uma interrogação após o rótulo. O botão abre a explicação sem aumentar a altura da linha. O nome indica o assunto, por exemplo, “Saiba mais sobre a descrição do produto”. `hint` fica sempre visível abaixo do campo.

:::example {id="smart-components/rich-text/help" label="Botão de ajuda ao lado do rótulo"}
:::

## Variantes

### Estilo

`appearance` define a aparência: `bordered` com borda ou `filled` com preenchimento, como em [Campo de texto multilinha](/pt-br/smart/forms/textarea/).

:::example {id="smart-components/rich-text/appearance" label="Estilos"}
:::

### Tamanho

`size` escolhe o nível dos campos da forma: `1/2`, `1` ou `2`. Juntamente com o campo, cresce a panela: seus botões e ícones estão um nível abaixo do campo, por isso, no tamanho `2`, eles são maiores do que no `1/2`.

:::example {id="smart-components/rich-text/sizes" label="Tamanhos"}
:::

### Altura

`rows` — quantas linhas o campo exibe no mínimo (padrão: 6); com texto, o campo aumenta. `max-rows` — quantas linhas é o máximo, além disso, o texto é rolando dentro.

:::example {id="smart-components/rich-text/rows" label="Altura"}
:::

### Comprimento do texto

`maxlength`, `counter` • [Referência](#atributos)

Regra é a mesma que a do [Campo de múltiplas](/pt-br/smart/forms/textarea/#comprimento-do-texto): o contador de caracteres aparece quando atinge 80% do limite, acima do limite, o contador e a caixa tornam-se a cor de erro e o formulário não é enviado, mas o texto não é truncado. A marcação não entra no contador. O `counter` exibe o contador sempre.

:::example {id="smart-components/rich-text/counter" label="Resumo com contador"}
:::

## Estados

### Erro

`required` exige texto não vazio, `invalid` e `error-message` exibem erro no campo.

:::example {id="smart-components/rich-text/state-error" label="Erro"}
:::

### Somente leitura

`readonly` deixa o texto acessível para leitura e destaque; a panela é inacessível, o valor é enviado com o formulário.

:::example {id="smart-components/rich-text/state-readonly" label="Somente leitura"}
:::

### Desabilitado

`disabled` desabilita todo o campo e o exclui do envio.

:::example {id="smart-components/rich-text/state-disabled" label="Campo desabilitado"}
:::

## Comportamento

### Valor

Valor — string HTML dos atributos `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote` e `br`.

- Na ligação permanece apenas o `href`, e apenas com o endereço `https:`, `mailto:`, `tel:` ou por meio do site (`/ru/guide/`). A ligação com outro endereço torna-se apenas texto.
- Outros rótulos são removidos, seu texto permanece; `script`, `style` e semelhantes são removidos juntamente com o conteúdo. `b` e `i` tornam-se `strong` e `em`.
- Texto fora de um bloco é colocado em `p`. Um campo vazio retorna uma string vazia em vez de `<p></p>`.
- O valor recebido também é limpo: o campo não confia no que chegou do servidor e exibe apenas a marcação permitida.

O servidor verifica o valor ao salvar: a limpeza no navegador protege a pessoa atrás do visor, e não o armazenamento.

:::example {id="smart-components/rich-text/cleaning" label="Limpar o valor"}
:::

### Barra de ferramentas e atalhos

A barra reúne em uma linha parágrafo e títulos de níveis 2 a 4, negrito, itálico, link, listas com marcadores ou numeradas, citação, desfazer e refazer. Os botões de cada grupo ficam próximos. Uma linha fina separa os grupos. Os botões ficam um tamanho abaixo do campo.

Quando o texto longo é rolando, a panela permanece no canto superior da parte visível do campo, e o design está sempre à disposição. Na página com cabeçalho fixo, o espaço acima define a variável `--sf-rich-text-sticky-top`. Rolar o texto no exemplo.

:::example {id="smart-components/rich-text/toolbar" label="Barra de ferramentas fixa no topo durante a rolagem"}
:::

| Ação | No Mac | Nos demais sistemas |
| :--- | :--- | :--- |
| Negrito | ⌘ B | Ctrl B |
| Itálico | ⌘ I | Ctrl I |
| Link | ⌘ K | Ctrl K |
| Desfazer | ⌘ Z | Ctrl Z |
| Tentar novamente | ⇧ ⌘ Z | Ctrl Shift Z ou Ctrl Y |

Edite o link no painel com o campo de endereço e os botões “Aplicar” e “Remover link”, nessa ordem. Enter aplica o endereço. Esc fecha o painel.

A filtragem também se aplica ao conteúdo colado ou arrastado. Do Word e de páginas da web, o editor conserva apenas a formatação permitida. Em texto simples, linhas vazias separam parágrafos. Copie um parágrafo desta página e cole-o em [Exemplo](#exemplo). Os links são preservados, mas cores e fontes são removidas.

### Painel estreito

`overflow` • padrão `more` • [referência](#atributos)

Quando as ferramentas não couberem em uma linha, `more` mantém a barra em uma linha e move grupos inteiros, com seus separadores, para o menu “Mais”. Primeiro move desfazer e refazer, depois listas e citação. Estilos de parágrafo e título, negrito, itálico e link ficam na barra. `overflow="wrap"` permite levar os grupos para outra linha.

:::example {id="smart-components/rich-text/overflow" label="Campo estreito com menu Mais e quebra de linha"}
:::

### Valor no formulário e eventos

O campo participa da forma como um campo normal da forma: o valor é passado pelo nome `name`, `form.reset()` retorna o valor original.

- `input` chega uma vez por cada alteração — digitação, inserção, botão da panela, cancelamento ou repetição — já após a limpeza;
- `change` ocorre quando o foco saiu do campo inteiramente e o valor mudou; transições entre a panela, campo de link e texto ao sair não são consideradas;
- Atribuir um valor por código, redefinir o formulário ou restaurá-lo pelo navegador não dispara eventos.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## Uso

### Notícia

Notícia — título no campo de texto e texto com formatação nesse campo. Mude o texto e clique em "Publicar": o jornal de exemplo mostrará qual HTML será removido da forma.

:::example {id="smart-components/rich-text/news" label="Notícia" preview=sandbox log_console=true log_open=false}
:::

## Acessibilidade

- Defina a submissão visível no `label`; sem ela, nomeie o campo no `aria-label`.
- Painel — uma parada `Tab`: setas, `Home` e `End` andam pelos botões, o próximo `Tab` muda para texto. `Tab` no texto retira do campo, e não insere tabulação.
- Botões de formatação informam seu estado através do `aria-pressed`; o botão que atualmente não é aplicável (título dentro da lista) permanece acessível e marcado com `aria-disabled`.
- Contraste entre o texto e os botões — não abaixo de AA em tema claro e escuro.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho da unidade do campo, como o sf-input (1/3, 1/2, 1, 2, 3): borda, margens e texto do mesmo tamanho; botões da barra de ferramentas um tamanho menor (no caso de 1/3 — 1/3). |
| `appearance` | texto | `bordered` | `bordered`, `filled` | Aparência com borda ou fundo preenchido, as mesmas opções do campo de texto multilinha. |
| `overflow` | texto | `more` | `more`, `wrap` | Comportamento da barra quando as ferramentas não cabem em uma linha (C155). `more` (padrão) mantém uma linha e transfere grupos completos para o menu “Mais”, começando por desfazer e refazer, depois listas e citação. Níveis de título, negrito, itálico e link permanecem na barra. `wrap` permite quebrar a linha. |
| `label` | texto | vazio | — | Rótulo visível que dá nome à área de edição. Na ausência dele, o elemento usa aria-label. |
| `required` | booleano | não | — | O formulário exige um valor antes do envio (value-missing). |
| `placeholder` | texto | vazio | — | Aparece quando o campo está vazio e é anunciado como aria-placeholder. |
| `hint` | texto | vazio | — | Texto abaixo do campo que descreve a área de edição. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio — o sinal não existe. |
| `name` | texto | vazio | — | Nome usado para enviar o valor com o formulário. |
| `rows` | número | `6` | — | Número mínimo de linhas no campo de texto; ela aumenta junto com o texto. |
| `max-rows` | número | — | — | Número máximo de linhas, após o qual o texto é rolando dentro. Não definido — sem limite; valor menor que rows considerado igual a rows. |
| `maxlength` | número | — | — | Número máximo de caracteres do texto sem marcação (regra sf-input-textarea). O contador aparece a partir de 80% do limite. Acima do limite, o contador e a borda indicam erro, o campo fica inválido (too-long) e o formulário bloqueia o envio. O texto é preservado. Sem limite, o contador fica oculto. |
| `counter` | booleano | não | — | Com maxlength: o contador é exibido sempre, e não apenas a partir de 80 % do limite. |
| `disabled` | booleano | não | — | Não é editável, não recebe foco e não é enviado com o formulário; também funciona com o interruptor desligado fieldset. |
| `readonly` | booleano | não | — | O texto é lido e destacado, mas não é alterado; a panela está desligada, o valor é enviado com o formulário. |
| `invalid` | booleano | não | — | A página controla o erro. O campo usa o estilo de erro e aria-invalid e mostra error-message abaixo. |
| `error-message` | texto | vazio | — | Exibe em vez da dica, enquanto o campo possui erro. |
| `value` | texto | vazio | — | HTML do conjunto p, h2, h3, h4, strong, em, a[href], ul, ol, li, blockquote, br; href apenas https:, mailto:, tel: ou o caminho no site. Limpa-se ao definir e ao editar; linha vazia, quando não houver texto. |
| `aria-label` | texto | vazio | — | Nome acessível da área de entrada quando não houver rótulo visível. O rótulo visível tem prioridade. |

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
| `runCommand(command: string)` | booleano | Executa um comando da barra sobre a seleção atual: paragraph, heading-2, heading-3, heading-4, bold, italic, link (abre o campo do endereço), bulleted-list, numbered-list, quote, undo ou redo. O resultado é filtrado, entra no histórico de desfazer e dispara input. Retorna se o comando foi executado. Retorna false se o campo estiver desabilitado ou for somente leitura. |
| `undo()` | booleano | Restaura o estado anterior, já filtrado, e dispara input. Retorna false se não houver o que desfazer. |
| `redo()` | booleano | Reaplica um estado filtrado e dispara input. Retorna false se não houver o que refazer. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `input` | `null` | O texto foi alterado durante a edição: digitação, inserção, arraste, botão da barra, cancelamento ou repetição; uma vez por alteração. |
| `change` | `null` | O texto alterado foi confirmado ao sair do campo. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-rich>`, contrato `smart.input-rich`, versão `1.11.1` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como campo de texto. Forneça um rótulo ou `aria-label`. `Tab` leva à barra de ferramentas (uma parada), ao texto e depois ao próximo elemento. `←`, `→`, `Home` e `End` percorrem os botões. `Ctrl/Cmd+B` e `Ctrl/Cmd+I` alternam negrito e itálico. `Ctrl/Cmd+K` abre o campo de link. `Ctrl/Cmd+Z` desfaz; `Ctrl/Cmd+Shift+Z` e `Ctrl/Cmd+Y` refazem. No campo de link, `Enter` aplica o endereço e `Esc` fecha o campo. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-rich` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-rich` |

## Veja também

- [Campo de texto multilinha](/pt-br/smart/forms/textarea/) aceita texto simples.
