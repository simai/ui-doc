---
title: "Copiar texto"
description: "Copie texto para a área de transferência com SF.copyText, inclusive em navegadores que restringem a Clipboard API."
---

# Copiar texto

Use o `SF.copyText` para copiar uma chave, link ou número de ordem na área de transferência. Se a área de transferência API não estiver disponível numa página insegura, em um quadro incorporado ou por causa da política do navegador, a função tenta um resumo. Seu resultado identifica o método usado ou explica por que a cópia falhou. Tanto o [Botão copiar](/pt-br/smart/actions/copy-button/) como o [componente da área de transferência baseada em classes](/pt-br/components/actions/clipboard/) usam esta função.

## Como usar

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' ou 'legacy'
} catch (error) {
  // selecione o texto e peça à pessoa que pressione Ctrl+C
}
```

| Parâmetro | Finalidade |
|:---|:---|
| `text` | Texto para escrever na área de transferência. |
| `{document}` | Document no qual copiar. Para um elemento em outra janela, passe `element.ownerDocument`. |

A promessa resolve para `'native'` para a área de transferência API ou `'legacy'` para o retalho, que usa um campo oculto e remove-lo imediatamente.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

Clique no botão para copiar o número da factura. O registro mostra qual método conseguiu. Colar o número no campo abaixo para verificar o resultado.

:::example {id="guide/functions/copy-text" label="Copiar texto" preview=sandbox log_console=true}
:::

## Casos especiais

- Se nenhum dos dois métodos funcionar, a promessa rejeita com um erro cuja mensagem é `copy_unsupported`. Se o navegador bloquear a cópia, poderá rejeitar com um erro do navegador como `NotAllowedError` ou `SecurityError`. O botão de cópia manipula isso selecionando o texto e insistindo para que o usuário pressione Ctrl+C.
- Os navegadores permitem gravar a área de transferência em resposta à interação do usuário. Chame a função a partir de um manipulador de cliques.
- O `SF.Clipboard` capitalizado é o script para o componente baseado em classes.

## Resposta visual de um botão personalizado

Use o `SF.copyFeedback` para dar um controle personalizado o mesmo feedback que o botão de cópia. Copia o texto, rastreia o estado e fornece as mensagens para o seu controle para exibir. Para um botão padrão, use o `data-sf-copy` ou `data-sf-copy-target`. Veja o [Botão Copiar](/pt-br/smart/actions/copy-button/#adicionar-cópia-a-um-botão-existente).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending, success, error e, após dois segundos, idle novamente
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} ou {outcome: 'refused', reason}
});
```

Se o navegador recusar, o `run()` seleciona o texto fonte e passa pelo .Selecionado — pressione Ctrl+C («C» no Mac) para o `onPhase`. Um segundo `run()` enquanto uma cópia está em progresso retorna o `{outcome: 'refused', reason: 'busy'}`.

## Veja também

- O [Botão Copiar](/pt-br/smart/actions/copy-button/) fornece um botão pronto para fazer com um indicador.
- O [Copiar código no texto](/pt-br/guide/functions/actions/code-copy/) torna o código em um parágrafo clicável.
