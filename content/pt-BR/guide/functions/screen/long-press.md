---
title: "Pressão longa"
description: "Use SF.longPress para reconhecer um toque de 500 ms, cancelá-lo durante a rolagem, suprimir o menu do navegador e ignorar o clique que segue a pressão longa."
---

# Pressão longa

O `SF.longPress` chama a sua função quando um usuário segura um dedo em um elemento para 500 ms. As listas, cartões e placas do Framework usam o mesmo gesto. Veja o [Pressão longa](/pt-br/guide/size-and-type/touch-screens/#toque-prolongado) nas diretrizes da tela tátil.

## Como usar

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // a pressão longa já ocorreu ao soltar
  openCard(card);
});

watch.stop();                      // interrompe a observação
```

| Membro | Comportamento |
|:---|:---|
| `ms` | `500`, a duração padrão em milisegundos. |
| `watch(target, {accepts, press, ms})` | Chama o `press(event)` quando um toque primário permanece no `target` para `ms` milissegundos e o `accepts(event)` aceitou o `pointerdown` inicial. Por padrão, o `accepts` aceita cada alvo inicial e o `ms` é 500. Devolve o `{swallowed(), stop()}`. |
| `swallowed()` | Devolve o `true` uma vez para o clique que o navegador envia após uma longa pressão reconhecida. Use-o para pular a ação normal do clique do elemento. |
| `stop()` | Remove todos os ouvintes. |

## Comportamento

- Apenas um toque primário com o `pointerType` definido para o `touch` pode ativar uma longa pressão. A entrada do mouse e da caneta não ativa.
- Se o navegador interpretar o toque como rolando, o `pointercancel` cancela o gesto antes do `press` correr.
- O menu de contexto do navegador .s de longa pressão permanece fechado enquanto o dedo está segurado.
- O callback `press` define a ação. Numa superfície com seleção múltipla, ele seleciona o item e entra no modo de seleção. Caso contrário, abre o menu do item. Forneça sempre uma alternativa visível, como um botão. Selecione ou.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr. Lançamentos antes do `core.runtime` 1.69.0 faltar este objeto. Marque o `window.SF?.longPress` quando suportar os lançamentos mais antigos.

## Exemplo

Abra a página num telefone ou active a emulação de toque nas ferramentas do desenvolvedor, e mantenha um dedo na placa. O registro registra a prensa longa. Uma pequena toque abre a carta. Liberando depois de uma prensa longa também não a abre.

:::example {id="guide/functions/long-press" label="Pressione longo em uma carta" preview=sandbox log_console=true}
:::

## Veja também

- O [Telas de toque](/pt-br/guide/size-and-type/touch-screens/) cobre os gestos e as suas alternativas visíveis.
- O [Layout do dispositivo e tipo de ponteiro](/pt-br/guide/functions/screen/device/) descreve o `SF.device`.
