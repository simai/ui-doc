---
title: "Quebra de palavras"
description: "Permite ou evita quebras em palavras longas e ligações que não se encaixam em uma linha."
---

# Quebra de palavras

Estas classes controlam se uma palavra pode quebrar para se ajustar à largura de um bloco. Use-as para links, endereços de e-mail, identificadores e outras longas strings sem espaços em colunas estreitas.

## Exemplo

Cada bloco tem a mesma largura e contém o mesmo texto com um link longo.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Efeito |
|:---|:---|
| `text-break-word` | quebra uma palavra apenas se a palavra inteira não puder caber em uma linha |
| `text-break-all` | quebra qualquer palavra no final da linha para preencher a linha |
| `text-break-normal` | mantém as palavras intactas, permitindo que as palavras longas transbordem |

Os estilos base do Framework já quebram palavras que transbordam em parágrafos, listas, tabelas e citações de blocos. O `text-break-normal` desativa este comportamento. O `text-break-word` o habilita em outros elementos:

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## Limitações

- O `text-break-all` também quebra palavras curtas, o que torna o texto mais difícil de ler. Reserve-o para código e identificadores.
- Estas classes não inserem guiões. Para a sincronização com o conhecimento de linguagem, defina a propriedade `hyphens` e o atributo `lang`.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Quebra de linhas do texto](/pt-br/utilities/typography/text-wrap/)
- [Espaços em branco](/pt-br/utilities/typography/white-space/)
