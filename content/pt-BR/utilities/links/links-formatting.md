---
title: "Links"
description: "Como as cores Core ligam no texto corporal, como herdar a cor do texto circundante e como estilizar um sublinhado."
---

# Links

O Core usa o papel de cor da ligação para os links no texto corporal e muda a sua cor no paira, na imprensa e após uma visita. Use as classes do `link-*` para herdar a cor ou estilo do texto circundante um sublinhado.

## Exemplo

### Cor padrão

Um link sem uma classe e um link com uma classe `link-…` usam o papel de cor do link. Passe por cima de cada link e pressione-o para ver os estados.

:::example {id="utilities/links/links-formatting" label="Links with and without a link-… class"}
:::

### Cor do texto ao redor

A classe aparece abaixo de cada exemplo. Passe por cima dos links. O `link-inherit` usa a cor do texto circundante apenas em repouso. O `link-inherit-link` também a usa no painel.

:::example {id="utilities/links/links-inherit" label="link-inherit e link-inherit-link"}
:::

### Sublinha estilo

Use `underline` ou `hover:underline` para mostrar um sublinhado. Use `link-dotted` ou `link-dashed` para estilizar a linha.

:::example {id="utilities/links/links-underline" label="link-dotted e link-dashed"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | mesmo em repouso e no paira- | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` em repouso e no paira- espera | — |

Cada classe aplica-se ao link em si ou aos links dentro do elemento que transporta a classe.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

## Como usar

### Cor padrão

O Core aplica o papel de cor da ligação a três tipos de links:

- uma ligação sem um atributo `class`
- um link com um nome de classe contendo `link-`, como `link-dotted`
- um link precedido por um elemento irmão com tal classe

| Estado | Texto e cor de sublinhação |
| :--- | :--- |
| em repouso | `--sf-link` |
| pairar | `--sf-link-hover` |
| ativo | `--sf-link-active` |
| visitado | `--sf-link-visited` |

Veja o [Link](/pt-br/guide/colour/colour-roles/#papéis-de-cor-nos-utilitários) para os valores de papel em temas claros e escuros. O sublinhado fica o `--sf-a3` abaixo do texto.

O Core define as cores ativas, ativas e visitadas para todos os links, exceto os botões `sf-button`. Um link com outras classes tira a sua cor de repouso do seu componente.

Um utilitário de cores na própria ligação (`color-on-surface` ou outra classe `color-*`) sobrepõe essas cores de estado porque a camada de utilitário segue a camada base do Core. Dê ao link outra pista de hover, como um sublinhado. Veja o [Camadas de cascata](/pt-br/guide/colour/cascade-layers/).

A terceira regra mantém as ligações adjacentes da mesma cor. No `<a class="link-dotted" href="/a">First</a> · <a class="font-bold" href="/b">Second</a>`, a segunda ligações pega a cor da ligações porque a ligações precedentes tem uma classe `link-`, mesmo que a sua própria classe não defina nenhuma cor.

Uma ligação dentro de um elemento com a classe `disabled` usa a cor do texto circundante e o cursor padrão.

### Cor do texto ao redor

Um link em um bloco colorido, como um alerta ou uma legenda em um fundo colorido, deve corresponder ao texto circundante.

- O `link-inherit` usa a cor do texto ao redor em repouso. Ao passar e pressionar, o link usa os papéis `--sf-link-hover` e `--sf-link-active` como uma pista interativa.
- O `link-inherit-link` usa a cor do texto ao redor em repouso, no pairar e na imprensa. Mantenha um sublinhado como uma pista visual.

```html
<p class="color-error">Não foi possível salvar. <a href="/help" class="link-inherit">Saiba mais</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">Termos</a>
</div>
```

### Sublinhar

As ligações não têm sublinhado por padrão. Use o [classes de decoração de texto](/pt-br/utilities/text-formatting/text-decoration/) para adicionar uma. O `underline` sempre mostra a linha. O `hover:underline` mostra-a no paira. A linha segue a cor da ligação em cada estado.

Estilo `link-dotted` e `link-dashed` uma linha existente. Emparelhe-os com `underline` ou `hover:underline` para ver o efeito.

```html
<a href="/docs" class="underline link-dotted">Documentação</a>
<a href="/faq" class="hover:underline link-dashed">Perguntas</a>
```

O `link-underline-none` remove sublinhamentos do link e dos links dentro do bloco, tanto em repouso como ao passar o ponteiro.

## Limitações

- A adição de `underline` ou `hover:underline` dá uma ligação uma classe. Para manter a cor da ligação, junte-a com uma classe `link-…` como `link-dotted`. As classes `link-*` não têm uma opção de sublinhar sólida. Para dar links sem classe em um artigo um sublinhar sólido, estilize-as no seu CSS do projeto.
- No repouso, um link visitado com `link-inherit` ou `link-inherit-link` usa `--sf-link-visited`.
- As classes `link-*` pertencem à camada base do Core. Utilitários, componentes e CSS do projeto podem sobrepor-as. Por exemplo, o `link-underline-none` não pode remover o `underline` no mesmo link.
- Estas classes não têm largura de tela ou prefixos de estado.
- Os leitores reconhecem o texto sublinhado como um link. Um link sem sublinhado precisa de uma cor distinta.

## Veja também

- [Formatação de texto](/pt-br/utilities/text-formatting/text-decoration/)
- [Estilo da decoração do texto](/pt-br/utilities/text-formatting/text-decoration-style/)
- [Link](/pt-br/guide/colour/colour-roles/#papéis-de-cor-nos-utilitários)
- [Link](/pt-br/components/navigation/link/)
