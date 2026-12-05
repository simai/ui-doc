---
title: "Copiar para a área de transferência"
description: "Copie um valor ou o texto de outro elemento para a área de transferência e informe o resultado."
profile: reference
---

# Copiar para a área de transferência

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Um botão pode copiar um valor definido na marcação ou o texto de outro elemento, como um comando, uma chave ou um código de pedido. Coloque o botão ao lado do texto e mantenha o texto visível e selecionável para permitir a cópia manual. O [botão de cópia](/pt-br/smart/actions/copy-button/) já inclui rótulo e dica. Os atributos descritos aqui permitem implementar uma versão própria.

## Exemplo

:::example {id="components/clipboard/overview" label="Copiar um comando"}
:::

## Marcação

A marcação mínima contém um `<button type="button">` nativo, um ícone `sf-icon` e um atributo que indica o que copiar. Qualquer botão com esse atributo pode copiar. A aparência vem das classes do botão. Sem elas, o navegador mostra o controle padrão. Ao lado do texto, use um botão de ícone sem fundo com `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- Informe o valor diretamente em `data-sf-copy`, como em `data-sf-copy="ORD-2048"`.
- Em `data-sf-copy-target`, informe o `#id` do elemento cujo texto deve ser copiado. Para `<input>` e `<textarea>`, o componente usa `value`. Em blocos de código, exclui os números das linhas. Definir as duas fontes ao mesmo tempo causa erro.
- Os mesmos atributos funcionam em `sf-button` e `sf-button-icon`.
- Se o botão não tiver texto visível, defina `aria-label` para identificar o conteúdo da cópia, por exemplo, “Copiar código do pedido”.
- `data-success` e `data-error` personalizam as mensagens. A confirmação padrão é “Copiado”. Para o leitor de tela, o script escreve no elemento indicado por `data-status="#id"`. Na ausência dele, cria uma região de status visualmente oculta logo após o botão.
- Em `data-duration`, defina quantos milissegundos devem passar até o ícone original voltar. O intervalo aceito é de 1000 a 10000, com padrão de 2000.

## Variantes

### Aparência

Ao lado de um texto, dentro de um campo ou em um bloco de código, use um [botão de ícone sem fundo](/pt-br/components/actions/icon-buttons/#simples) com `sf-icon-button--plain`. O ícone fica discreto em repouso, ganha a cor normal sob o ponteiro e a cor primária ao pressionar. Em uma barra de ações, use um botão de ícone com fundo ou um [botão](/pt-br/components/actions/buttons/) com rótulo. A operação de cópia é a mesma.

:::example {id="components/clipboard/appearance" label="Aparência"}
:::

### Tamanho

O tamanho segue as classes do botão. Para um botão de ícone, use `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` ou `--size-3` conforme a escala comum de alturas. Em uma linha com texto de tamanho `1/2`, use o botão de tamanho `1/2`.

:::example {id="components/clipboard/sizes" label="Tamanhos do botão de cópia"}
:::

### Posicionamento

`sf-clipboard--overlay` • [Referência das classes](#classes)

`sf-clipboard--overlay` fixa o botão no canto superior final de um bloco com várias linhas. Aplique `position: relative` ao bloco com o utilitário `relative`. Em uma linha de comando, código ou link, mantenha o botão no fluxo, logo após o texto. Use `flex items-cross-center gap-1/2` na linha e coloque o botão por último.

:::example {id="components/clipboard/position" label="Botão sobreposto ou ao lado do texto"}
:::

## Estados

### Cópia

Enquanto a gravação na área de transferência está em andamento, o script define `aria-disabled="true"` e ignora novas ativações. Ao concluir, remove o atributo.

Nesse intervalo, o ícone perde destaque, o cursor permanece normal e o botão não reage ao ponteiro nem ao pressionamento. O foco permanece no botão.

:::example {id="components/clipboard/state-pending" label="Cópia em andamento"}
:::

### Resultado

Quando a cópia funciona, o ícone muda para `check` por dois segundos. O leitor de tela anuncia `data-success` (“Copiado”, por padrão) sem interromper a leitura. Se houver erro, o ícone muda para `error` e a mensagem `data-error` aparece acima do botão. Se o navegador bloquear a gravação, o script seleciona o texto e orienta a pressionar Ctrl+C (⌘C no Mac). Os elementos ao redor não mudam de posição. No exemplo, o segundo botão não tem fonte de texto e demonstra a falha.

:::example {id="components/clipboard/state-result" label="Cópia bem-sucedida e falha"}
:::

## Acessibilidade

- Use um `<button>` nativo para permitir foco e acionamento por Enter ou pela barra de espaço.
- Identifique o que será copiado no nome acessível, por exemplo, “Copiar comando”.
- A região de status recebe `role="status"`, `aria-live="polite"` e `aria-atomic="true"` para que o leitor de tela anuncie o resultado.
- O Framework mostra o nome do botão sem rótulo em uma dica ao passar o ponteiro ou ao receber foco. O atributo `title` é desnecessário.
- Mantenha o texto a copiar visível e selecionável na página.
- No modo de alto contraste, o ícone e o contorno de foco usam cores do sistema.
- Sobre um bloco de texto, o botão fica no canto final e muda de lado em interfaces da direita para a esquerda.

## JavaScript

O script inicializa os botões com `data-sf-copy` e `data-sf-copy-target` ao carregar a página e reconhece os que forem inseridos depois. `SF.Clipboard` oferece três funções:

- `SF.Clipboard.bind(button)` inicializa um botão manualmente.
- `SF.Clipboard.copy(button)` copia o valor do botão como se o usuário o tivesse acionado.
- `SF.Clipboard.unbind(button)` desconecta o botão e remove a região de status criada pelo componente.

Em uma página segura, o componente grava por `navigator.clipboard`. Se a API não estiver disponível, usa um campo oculto temporário. Para executar a mesma operação sem botão, chame `SF.copyText`.

O botão dispara eventos que se propagam:

| Evento | Quando é disparado | `detail` |
|:---|:---|:---|
| `sf:copy-success` | O texto foi copiado. | `method` vale `native` ou `legacy`. `text` contém o texto copiado. |
| `sf:copy-error` | Não foi possível copiar. | `code` vale `missing_source`, `missing_target`, `ambiguous_source`, `empty_source` ou `denied` (gravação bloqueada pelo navegador). |

No exemplo, a página escuta os dois eventos. Abaixo do botão, informa o que foi copiado ou por que a cópia falhou.

:::example {id="components/clipboard/events" label="Eventos da área de transferência" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

O componente registra a classe `Copy`, que cria o botão a partir de `text`, `copy`, `done`, `error`, `label`, `size`, `type` e `scheme`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Copy', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: 'Copiar código do pedido', done: 'Código do pedido copiado'}});
  document.querySelector('#order').append(copy.render());
}));
```

## Classes

| Função | Classes |
|:---|:---|
| Partes | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| Modificadores | `sf-clipboard--overlay` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis usadas pelas partes do componente. Essas variáveis são internas e podem mudar. Para ajustar o visual do projeto, use os tokens gerais. Para personalizar em profundidade um componente inteligente, use o template dele (consulte [Variáveis do componente](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra base `.sf-clipboard`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-clipboard--box` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## Veja também

- [Botão de cópia](/pt-br/smart/actions/copy-button/)
- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
- [Realce de sintaxe](/pt-br/components/content/highlight/)
