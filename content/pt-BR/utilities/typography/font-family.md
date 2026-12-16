---
title: "Família de fontes"
description: "Use uma família de fontes sem serifa, com serifa ou monoespaçada."
---

# Família de fontes

`sans`, `serif` e `mono` selecionam famílias de fontes através de tokens de temas. Use o `mono` para código, identificadores e números comparados dígito por dígito. Use o `serif` para uma aparência semelhante a um livro.

## Exemplo

A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/typography/font-family" label="sem, serif, mono"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sem-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"`
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Mônaco, Consolas, "Mono de Libertação",
    "Novo curso", monoespaço` .

## Como usar

Cada classe lê o seu próprio token: `--sf-sans`, `--sf-serif` ou `--sf-mono`. Cada token lista fontes em ordem. O navegador usa a primeira fonte disponível.

```html
<p>Comando de compilação: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">Citação com tipografia de livro.</blockquote>
```

Para usar uma fonte de marca em toda parte que o token é usado, sobrepasse-a no tema do projeto:

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## Limitações

- O tema define a fonte de página com `--sf-text--family`. A classe `sans` usa a pilha do sistema, que pode diferir da fonte do corpo.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Tipografia](/pt-br/guide/size-and-type/typography/)
- [Todos os tokens](/pt-br/guide/colour/all-tokens/)
