---
title: "Campo de texto multilinha"
description: "Receba comentários, descrições ou avaliações em várias linhas, com rótulo, dica e mensagem de erro."
---

# Campo de texto multilinha

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

Use o campo de texto multilinha para comentários, descrições de tarefas, avaliações e mensagens. O rótulo, a dica e a mensagem de erro seguem o mesmo padrão do [Campo de texto](/pt-br/smart/forms/inputs/).

O mesmo para as classes — [Área de texto](/pt-br/components/forms/textarea/): para marcação estática sem JavaScript.

## Exemplo

Preencha a solicitação e acione “Enviar”. Uma descrição muito curta gera um erro. Complete o texto e saia do campo para limpar a mensagem. O registro abaixo mostra os eventos e os valores enviados.

:::example {id="smart-components/textarea/overview" label="Solicitação de atendimento" preview=sandbox log_console=true log_open=false}
:::

O campo precisa de rótulo e nome para a forma:

```html
<sf-input-textarea label="O que aconteceu" name="details" rows="4"></sf-input-textarea>
```

## Quando usar

- **Texto livre com mais de uma linha**, como comentário, descrição, avaliação ou carta de apresentação.
- **Campo de mensagem que cresce conforme a digitação:** use a aparência `flush` dentro de um contêiner próprio. Consulte [Campo de mensagem](#campo-de-mensagem).

## Quando evitar

- **Valor de uma linha**, como nome, e-mail ou assunto: [Campo de texto](/pt-br/smart/forms/inputs/).
- **Texto com títulos, listas e links**: [Editor de texto formatado](/pt-br/smart/forms/rich-text/).

## Tarefas comuns

### Explicação ao lado do rótulo

`help` • [Referência](#atributos)

`help` acrescenta uma interrogação após o rótulo. O botão abre a explicação sem aumentar a altura da linha. O nome indica o assunto, por exemplo, “Saiba mais sobre as instruções para o entregador”. `hint` fica sempre visível abaixo do campo.

:::example {id="smart-components/textarea/help" label="Botão de ajuda ao lado do rótulo"}
:::

### Comprimento do texto

`maxlength`, `counter`, `minlength` • [Referência](#atributos)

Com `maxlength`, o contador aparece abaixo do campo a partir de 80% do limite. Acima do limite, a borda e o contador indicam erro e o formulário bloqueia o envio. O texto é preservado para que a pessoa decida o que remover. `counter` mantém o contador visível. O formulário também bloqueia textos com menos de `minlength` caracteres. Informe o limite na dica, como em [Exemplo](#exemplo), antes que ocorra um erro.

:::example {id="smart-components/textarea/counter" label="Contador de caracteres"}
:::

### Altura ajustada ao texto

`auto-grow`, `min-rows`, `max-rows` • padrão de `3` a `10` linhas • [referência](#atributos)

O campo cresce de três a dez linhas conforme a digitação e depois passa a ter rolagem interna. Ele diminui quando o texto é apagado. Use `min-rows` e `max-rows` para ajustar os limites. Digite algumas linhas no primeiro campo.

:::example {id="smart-components/textarea/auto-grow" label="Altura ajustada ao texto" preview=inline}
:::

Uma linha tem a altura de um campo de texto ou botão do mesmo tamanho. `Enter` insere uma quebra de linha. O envio ao pressionar `Enter` é definido pela aplicação de chat.

### Código e texto técnico

`spell-check`, `wrap` • [Referência](#atributos)

Para códigos, endereços e arquivos técnicos, desative a verificação ortográfica com `spell-check="false"`. `wrap="hard"` envia também as quebras de linha determinadas pela largura do campo.

:::example {id="smart-components/textarea/code" label="Arquivo técnico sem verificação ortográfica"}
:::

### Campo de mensagem

`appearance="flush"` • [Referência](#atributos)

Integre o campo sem borda ao mesmo contêiner do botão de envio. O contêiner fornece borda, fundo e indicador de foco. O campo ocupa toda a largura e cresce conforme a digitação.

:::example {id="smart-components/textarea/flush" label="Campo de mensagem"}
:::

No exemplo, a página envolve o campo em um contêiner que ocupa a largura disponível e posiciona ao lado o botão de envio. O contêiner indica quando o foco está dentro dele, por isso o campo não desenha outro contorno. Identifique o campo com `label` ou `aria-label`.

### Valor herdado

`inherited-value`, `inherited-text`, `reset-label` • [Referência](#atributos)

O texto herdado pode vir das configurações do site ou da seção superior. Enquanto não houver texto próprio, ele aparece na cor de dica e com a indicação “herdado”. Ele não é enviado com o formulário. Digite uma assinatura e acione o botão de restauração para voltar ao texto herdado.

:::example {id="smart-components/textarea/inherited" label="Rótulo" preview=sandbox log_console=true log_open=false}
:::

## Aparência

### Estilo

`appearance` • padrão `bordered` • [referência](#atributos)

O campo com borda é o padrão. Reserve o fundo preenchido para busca e filtros acima de tabelas. Consulte [Forma: Fonte e grupo](/pt-br/guide/colour/forms/#como-escolher-a-aparência-dos-campos).

:::example {id="smart-components/textarea/appearance" label="Estilos" preview=inline}
:::

| Valor | Quando usar |
| :--- | :--- |
| `bordered` | Aparência padrão para formulários em qualquer parte da página |
| `filled` | Para busca e filtros acima de tabelas ou listas, sobre fundo claro. Mantenha um único estilo visual no formulário. |
| `flush` | Campo dentro de um bloco próprio, por exemplo, [Linhas de entrada de mensagem](#campo-de-mensagem) |

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Use o mesmo tamanho dos outros campos do formulário. O espaçamento e a tipografia acompanham o campo de texto correspondente.

:::example {id="smart-components/textarea/sizes" label="Tamanhos" preview=inline}
:::

### Altura

`rows` • padrão `3` • [referência](#atributos)

`rows` sem `auto-grow` fixa a altura. Duas linhas servem a uma resposta curta e seis a uma descrição longa. O conteúdo excedente tem rolagem interna. `resize` acrescenta uma alça para redimensionar verticalmente, que fica oculta em telas sensíveis ao toque.

:::example {id="smart-components/textarea/rows" label="Duas e seis linhas" preview=inline}
:::

## Estados

### Desabilitado

`disabled` • [Referência](#atributos)

O campo inacessível não pode ser modificado e permanece na forma.

:::example {id="smart-components/textarea/state-disabled" label="Campo desabilitado"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

O texto somente leitura pode ser selecionado e copiado. O formulário envia seu valor.

:::example {id="smart-components/textarea/state-readonly" label="Somente leitura"}
:::

### Erro

`invalid`, `error-message` • [Referência](#atributos)

O erro indica o que corrigir. A mensagem substitui a dica e fica associada ao campo. A página controla quando mostrar e remover o erro, como em [Exemplo](#exemplo).

:::example {id="smart-components/textarea/state-error" label="Campo com erro"}
:::

## Uso por código

### Valor e eventos

`value` • [Referência da classe](#eventos)

`<sf-input-textarea>` contém uma entrada nativa `<textarea>` com `name`. O texto participa de `FormData` e do envio do formulário. O navegador verifica `required` e o comprimento antes de enviar. A propriedade `value` lê e define o texto atual.

| Evento | Quando é disparado |
| :--- | :--- |
| `input` | A cada alteração do texto |
| `change` | O texto foi confirmado ao sair de um campo alterado. |
| `sf-field-reset` | A pessoa restaurou o texto herdado. |

`input` e `change` são eventos da própria entrada e se propagam por `<sf-input-textarea>`. Não há `detail`. Leia o texto em `event.target.value`. Consulte o registro abaixo de [Exemplo](#exemplo).

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

Chame `focus()` no próprio `<sf-input-textarea>` para mover o foco ao campo, sem procurar o `<textarea>` interno.

## Acessibilidade

- Forneça um rótulo visível em `label` para identificar o campo. `placeholder` sozinho não fornece nome acessível. Sem rótulo visível, use `aria-label`.
- A dica e a mensagem de erro são associadas ao campo por `aria-describedby`. Quando `invalid` está ativo, o campo recebe `aria-invalid` e `aria-errormessage`.
- O campo recebe foco na ordem normal de `Tab`. `Enter` insere uma quebra de linha sem enviar o formulário.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho na escala de sf-input (1/3, 1/2, 1, 2, 3). Tipografia, espaçamento lateral e altura de uma linha coincidem com sf-input do mesmo tamanho. |
| `width` | texto | vazio | vazio, `short`, `medium`, `long` | Largura do campo de acordo com o valor para o qual foi criado: `short` — 20 caracteres de largura da escada (`--sf-field--width-short`; data, número, código), `medium` — 28 (nome, telefone), `long` — 44 (caminho, e-mail, endereço). O campo não é mais largo do que isso nem do que o contêiner abaixo dele; os caracteres seguem o tamanho da fonte, densidade e telefone (160 / 224 / 352 px com texto de 16, 140 / 196 / 308 em densidade compacta e no telefone). Vazio por padrão — toda a largura do contêiner. |
| `appearance` | texto | `bordered` | `bordered`, `filled`, `flush` | Aparência com borda, com fundo preenchido ou `flush`, para integrar o campo a um componente que fornece seu próprio contorno e indicador de foco. |
| `label` | texto | vazio | — | Rótulo visível acima do campo. Ele também fornece o nome acessível. Sem rótulo visível, defina `aria-label`. |
| `required` | booleano | não | — | O campo é obrigatório. O rótulo mostra a indicação de obrigatoriedade e o campo recebe a restrição `required`. |
| `placeholder` | texto | vazio | — | Exemplo de texto em campo vazio, cor suave; desaparece com o primeiro caractere e a etiqueta não é usada. |
| `autocomplete` | texto | vazio | — | Dica de preenchimento automático para o navegador, como `autocomplete` (email, tel, current-password, off). Vazio — não é escrito. |
| `inputmode` | texto | vazio | vazio, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Qual teclado será aberto pelo telefone, como `inputmode` do navegador (numeric, decimal, tel, email, url, search). Vazio — teclado do tipo campo. |
| `minlength` | número | — | — | Número mínimo de caracteres, como `minlength` no navegador. Um texto menor é inválido. O valor omitido desativa o limite. |
| `maxlength` | número | — | — | Número máximo de caracteres. O contador aparece a partir de 80% do limite. Se o texto ultrapassá-lo, a borda e o contador indicam erro, o campo fica inválido (too-long) e o formulário bloqueia o envio. O texto não é cortado como seria com maxlength nativo. Sem limite, o contador fica oculto. |
| `counter` | booleano | não | — | Com maxlength: o contador é exibido sempre, e não apenas a partir de 80 % do limite. |
| `spell-check` | booleano | sim | — | Ativa a verificação ortográfica do navegador, como `spellcheck`. Vem habilitada por padrão. Desative para códigos e identificadores. |
| `wrap` | texto | `soft` | `soft`, `hard` | Formato do texto enviado. `soft` preserva o que foi digitado. `hard` também inclui as quebras de linha determinadas pela largura do campo, como `wrap` no navegador. |
| `text` | texto | `plain` | `plain`, `code` | Tipo de conteúdo. plain é texto comum. code exibe código ou configurações, como um script de medição, robots.txt ou JSON, em fonte monoespaçada. Desativa verificação ortográfica e correção automática, preserva as linhas e oferece rolagem horizontal. Não inclui realce de sintaxe ou sugestões de código. |
| `hint` | texto | vazio | — | Linha de dica abaixo do campo; em caso de erro, exibe a mensagem de erro no local. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio — o sinal não existe. |
| `name` | texto | vazio | — | Nome, pelo qual o valor é removido da forma, como `name` do navegador. |
| `rows` | número | `3` | — | Número de linhas do campo de altura fixa. O conteúdo excedente tem rolagem interna. Sem auto-grow, fixa a altura. Com auto-grow, define o mínimo de linhas se min-rows estiver ausente. |
| `auto-grow` | booleano | sim | — | O campo cresce entre min-rows e max-rows. Depois de max-rows, o texto rola internamente. Em um formulário, o padrão é crescer de 3 a 10 linhas. O crescimento fica ativo salvo se houver auto-grow="false", rows sem auto-grow (altura fixa) ou se o campo estiver integrado a outro componente. Nesse último caso, o componente composto controla o tamanho. O campo só cresce com auto-grow, de uma linha em diante e sem limite, a menos que min-rows e max-rows definam outros limites. Usa CSS field-sizing onde houver suporte e script nos demais casos. |
| `min-rows` | número | `3` | — | Número mínimo de linhas no crescimento automático. Se omitido, usa rows se existir ou 3. Em um campo integrado, o padrão é 1. Uma linha tem a altura do campo de texto do mesmo tamanho. |
| `max-rows` | número | `10` | — | Número máximo de linhas antes da rolagem interna. O padrão é 10, exceto no campo integrado, que não tem limite padrão. Valores menores que min-rows são ajustados para min-rows. |
| `resize` | booleano | não | — | Mostra a alça nativa para ajustar a altura de um campo fixo (rows ou auto-grow="false"). Fica desativada por padrão. Campos com crescimento automático e telas sensíveis ao toque não exibem a alça. |
| `disabled` | booleano | não | — | O campo não aceita digitação nem foco e não sai da forma; parece inacessível. |
| `readonly` | booleano | não | — | O valor pode ser lido, destacado e copiado, mas não alterado; ele desaparece com o formulário. Em vez da borda do campo — uma linha da área. |
| `invalid` | booleano | não | — | Marca o valor como inválido: a borda indica erro, o campo recebe `aria-invalid` e `error-message` aparece abaixo. |
| `error-message` | texto | vazio | — | Texto abaixo do campo, enquanto o valor estiver incorreto, em cor de erro, em vez de dica; para tecnologias de auxílio — mensagem de erro do campo. |
| `mask` | booleano | não | — | Habilita a máscara de entrada: o conjunto é mantido `mask-pattern` (ou `mask-options`), os símbolos constantes desenham a máscara. |
| `mask-pattern` | texto | vazio | — | Máscara com o `mask` habilitado: `0` — dígito, `a` — letra, `*` — qualquer símbolo, `{...}` — parte constante, que permanece no valor, `[ ]` — rabo opcional, `\` bloqueia o próximo símbolo; os demais símbolos são exibidos apenas. Exemplo: `+{55} (00) 00000-0000`. |
| `mask-options` | texto | vazio | — | Configuração completa da máscara no JSON — para o que não pode ser expresso `mask-pattern`; mais importante `mask-pattern`. O JSON incorreto não é considerado. |
| `value` | texto | vazio | — | Texto atual. A página controla o campo quando atribui o texto. A propriedade `value` permite ler o que foi digitado. |
| `aria-label` | texto | vazio | — | Nome acessível aplicado à própria entrada quando não há rótulo visível. O rótulo visível tem prioridade. |
| `aria-labelledby` | texto | vazio | — | `id` dos elementos que dão nome ao campo. Defina no próprio campo. |
| `inherited-value` | texto | vazio | — | Valor herdado usado enquanto o campo não tiver valor próprio. Aparece na cor da dica com a indicação “herdado” sob o campo. O valor do formulário permanece vazio. Se houver um valor próprio, o botão de restauração permite voltar ao herdado. |
| `inherited-text` | texto | vazio | — | Palavras do rótulo, que são visíveis, enquanto o valor herdado está ativo. Se não estiver definido — na língua da página («herdado», «inherited»). |
| `reset-label` | texto | vazio | — | Nome disponível do rótulo do botão que retorna o campo ao valor herdado. Se não especificado — na linguagem da página («Resetar para herdado», «Reset to inherited»). |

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
| `setState(nextState: object)` | booleano | Aplica disabled, error ou invalid, errorMessage e value à textarea interna e sincroniza novamente a semântica do campo. Atribuir value dispara input. Retorna false se a textarea ainda não foi renderizada. |
| `resetToInherited()` | booleano | Retorna o campo para o valor herdado, como um botão de reset: envia o `sf-field-reset` cancelável, limpa seu valor e coloca o foco no campo. Retorna o `false` se não houver nada para resetar, o campo estiver inacessível ou somente para leitura, ou se o evento foi cancelado. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `null` | O valor foi confirmado ao sair do campo. |
| `input` | `null` | O valor é atualizado durante a digitação. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | A pessoa clicou em "reiniciar para herdado". Esse evento é comum para todos esses campos: o formulário ouve imediatamente e diferencia por `detail.tag`. Chega até a limpeza; `preventDefault()` salva o valor. Caso contrário, o campo é limpo, envia um `change` normal, novamente exibe o valor herdado e recebe o foco. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-textarea>`, contrato `smart.input-textarea`, versão `1.14.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como campo de texto. Forneça rótulo ou `aria-label`. `Tab` dá acesso à edição multilinha nativa. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-textarea` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-textarea` |

## Veja também

- [Campo de texto](/pt-br/smart/forms/inputs/) recebe um valor curto em uma linha.
- [Editor de texto formatado](/pt-br/smart/forms/rich-text/) aceita títulos, listas e links.
- [Área de texto](/pt-br/components/forms/textarea/) — o mesmo campo na marcação estática.
- Exemplos de uso: [“Fórma de configuração”](/pt-br/recipes/edit/settings-form/)
