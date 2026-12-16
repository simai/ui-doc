---
title: "Emoji"
description: "Componente obsoleto, com suporte até 2027-01-01. Insira emojis diretamente no texto, sem classe."
profile: reference
---

# Emoji

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` está em processo de descontinuação no SIMAI Framework (C187 (8)). A aparência será mantida até 2027-01-01. O primeiro uso em cada página é registrado em `SF.deprecations`. Em marcações novas, insira o caractere emoji diretamente no texto. Use [ícones](/pt-br/components/content/icons/) e palavras para comunicar estados e ações.

As seções a seguir documentam a marcação antiga para páginas que ainda a utilizam.

## Exemplo

:::example {id="components/emoji/overview" label="Emoji no texto"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<span class="sf-emoji">` contendo o caractere.

- Sem uma classe de tamanho, o emoji usa o tamanho `1` como texto regular.
- Dê um emoji `role="img"` e `aria-label` significativo. Para um emoji decorativo, use o `aria-hidden="true"` (ver Acessibilidade).

## Variantes

### Tamanho

Os tamanhos `1/3`, `1/2`, `1`, `2` e `3` correspondem à escala de texto. Escolha o tamanho da linha circundante. Um emoji de tamanho excessivo aumenta a altura da linha: um emoji de tamanho 2 em uma linha de tamanho 1 eleva-o de 24 px para 28 px, e um emoji de tamanho 3 eleva-o para 36 px. Coloque um emoji grande fora do parágrafo.

:::example {id="components/emoji/sizes" label="Tamanhos de emoji"}
:::

## Acessibilidade

- Dê um caractere significativo `role="img"` e um `aria-label` descritivo. Caso contrário, um leitor de tela pode anunciar o seu nome do sistema ou pulá-lo.
- Esconder caracteres decorativos com o `aria-hidden="true"`.
- Adicionar texto sempre que um emoji indicar um estado, erro ou ação.

:::example {id="components/emoji/semantics" label="Emojis informativos e decorativos"}
:::

## JavaScript

O marcador `sf-emoji` funciona sem JavaScript. O componente registra a classe `Emoji`, que constrói um elemento a partir destes parâmetros: `emoji` para o caractere, `name` para um código curto, `label` ou `title` para o nome acessível, `decorative` para esconder o caractere da tecnologia assistiva e `size`. Sem `decorative`, o elemento recebe `role="img"` e `aria-label`. O componente não emite eventos.

O `skin` define o tom da pele. Use o `1`– `5` ou `light`, `medium-light`, `medium`, `medium-dark` ou `dark`. O tom da pele faz parte do personagem. A classe anexa um modificador para emoji que o suporta, como mãos e pessoas, e deixa outros caracteres inalterados.

O `SF.Loader` fica disponível no evento `sf-loader-init` em `window`. O `SF.Loader.ready('Emoji', callback)` fornece a classe uma vez que ela está registrada.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Comemoração', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'Mão acenando', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## Classes

| Item | Classes |
|:---|:---|
| Tamanhos | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas da tabela, e o componente as utiliza para controlar sua aparência. Os nomes e a estrutura podem mudar. Para personalizar o projeto, use os tokens compartilhados. Para alterar a apresentação interna de um componente inteligente, use seu template (consulte [Variáveis dos componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-emoji`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## Veja também

- [Ícones](/pt-br/components/content/icons/)
