---
title: "Configurações de exibição"
description: "Use SF.displaySettings para aplicar preferências de tamanho do texto, esquema de cores, espaçamento, imagens e movimento em todo o site."
---

# Configurações de exibição

Os usuários podem ampliar o texto, alterar o esquema de cores, aumentar o espaçamento, ocultar imagens ou reduzir o movimento. O `SF.displaySettings` armazena estas opções no navegador atual e as aplica em todas as páginas do site, incluindo páginas sem painel de configurações. As preferências permanecem no navegador.

## Como usar

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // o que está sendo exibido agora
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // visualização padrão do site
```

| Membro | Comportamento |
|:---|:---|
| `read()` | Devolve as preferências armazenadas no navegador, ou as configurações da página atual se nenhuma delas estiver armazenada. |
| `current()` | Leia as configurações atualmente em vigor a partir dos atributos do `<html>`. |
| `write(settings)` | Salva as preferências no navegador e as aplica imediatamente. Ignora campos e valores desconhecidos. |
| `reset()` | Limpa as preferências salvas e restaura a aparência padrão do site. |
| `subscribe(listener)` | Chama o `listener(settings)` quando as preferências mudam, incluindo alterações feitas em outra aba no mesmo site. Devolve uma função de cancelamento da assinatura. |
| `reducedMotion()` | Devolve o `true` se quer o dispositivo quer as preferências do site do usuário solicitarem movimento reduzido. |
| `forcedColors()` | Devolve o `true` se o sistema controlar as cores, como com os temas de contraste do Windows. |
| `installSkipLink(doc?)` | Adiciona um .Skip para o link conteúdo se um está faltando. |
| `storageKey` | A chave de armazenamento do navegador, `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | Esquemas de cores suportados, passos de tamanho de texto e configurações padrão. |

## Campos

| Campo | Valores | Atributo no `<html>` |
|:---|:---|:---|
| `scheme` | `''` (colores do local), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200`, como uma percentagem do tamanho do texto do navegador | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

Um valor padrão deixa o atributo correspondente desajustado. Os estilos Core leem diretamente estes atributos. Se o servidor incluir um no `<html>`, seu efeito é visível na primeira pintura. As preferências salvas no navegador têm prioridade.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

Os botões guardam preferências com o `write()`. O botão de restauração chama o `reset()`, a linha abaixo do texto lê o `current()`, e o registro mostra chamadas de subscritor. O armazenamento do navegador não está disponível no quadro de exemplo, por isso as configurações duram até recarregar.

:::example {id="guide/functions/display-settings" label="Alterar as configurações de exibição a partir de um script" preview=sandbox log_console=true}
:::

## Casos especiais

- O Core insere o .Passear para o conteúdo como o primeiro link no início do `<body>` em páginas com uma região principal e nenhum link de pulo existente. Use o `<html data-sf-skip-link="off">` para desativá-lo.
- Se o armazenamento do navegador não estiver disponível, as preferências se aplicam até que o usuário deixe a página.
- Até 1 de janeiro de 2027, os nomes do esquema de acessibilidade legado (`white`, `black`, `yellow`, `blue` e `green`) mapeiam os seus equivalentes mais próximos. O seu uso é registrado no `SF.deprecations`.
- As configurações da exibição por si só não estabelecem a conformidade com um padrão de acessibilidade.

## Veja também

- O [Acessibilidade](/pt-br/guide/accessibility/) cobre o comportamento do quadro, os padrões e o painel de configurações da exibição.
- O [Preferências de visualização](/pt-br/guide/functions/person/preferences/) salva a visão preferida de uma tabela ou lista.
