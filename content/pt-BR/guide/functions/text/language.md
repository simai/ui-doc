---
title: "Idioma da página"
description: "Use SF.language para definir o idioma da página e adicionar ou substituir textos específicos de um componente em qualquer idioma."
---

# Idioma da página

Os componentes Framework usam a língua da página. Ligue para o `SF.language` de um script para alterá-lo, como o [seletor de idioma](/pt-br/smart/navigation/language/). Você também pode registrar strings para um novo idioma ou substituir uma rótulo enquanto mantém o resto. Os componentes na página se rendem automaticamente.

## Como usar

```js
SF.language.use('pt-BR');                                     // idioma de toda a página
SF.language.register('sf-pager', 'pt-BR', {next: 'Avançar'});  // personaliza uma palavra
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| Membro | Comportamento |
|:---|:---|
| `current(node)` | Devolve a localização, incluindo a sua região, em efeito para um nó. O padrão é o `<html>`. |
| `use(language)` | Seleciona o idioma da página e escreve-o para `<html lang>`. Ligue para o `use(null)` para restaurar o idioma a partir da marcação. Retorna o idioma selecionado. |
| `register(component, language, words)` | Adiciona ou substitui strings para um componente em um idioma. Novos itens se fundem com os existentes. Passe `null` para `words` para remover as adições registradas. |
| `registerAll(language, {component: words})` | Registra strings para vários componentes de uma vez. |
| `known(component)` | Lista idiomas com strings registrados para o componente. |
| `components()` | Lista componentes com strings registrados. |
| `onChange(listener)` | Chama o `listener` quando a língua ou strings mudarem. Devolve uma função que se cancela. |
| `forget()` | Limpa as strings registradas e a seleção do idioma. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

Os botões mudam a língua da página. O terceiro botão fornece uma rótulo personalizada do. O reencadeador do pager, e o registro mostra a língua após cada alteração.

:::example {id="guide/functions/language" label="Idioma da página" preview=sandbox log_console=true}
:::

## Casos especiais

- Uma região com o seu próprio `lang` mantém esse idioma depois que o `use()` muda a língua da página.
- Uma rótulo definida diretamente em um elemento, como o pager `next-label`, permanece em vigor quando a língua muda ou `register` fornece novas strings.
- Chamar o `register` sem um componente ou idioma lança um `TypeError`.

## Veja também

- O [Idioma da interface](/pt-br/guide/size-and-type/language/) explica como os componentes resolvem idiomas e strings.
- O [Seletor de idioma](/pt-br/smart/navigation/language/) fornece um switcher de idioma de site pronto para ser feito.
- O [Textos dos componentes](/pt-br/guide/functions/text/page-text/) recupera texto em um idioma node pour o código do projeto.
