---
title: "Recorte do fundo"
description: "Recorte o fundo na borda, no espaçamento interno, no conteúdo ou nos contornos do texto."
---

# Recorte do fundo

O `bg-clip-*` define o `background-clip`, controlando onde o fundo está visível: atrás da borda, até a borda de espaçamento interno, atrás apenas do conteúdo ou dentro das letras. Use-o para manter o fundo fora de uma borda translúcida ou traçada, ou para preencher o texto com um gradiente.

## Exemplo

### Borda, espaçamento interno e conteúdo

Todas as três amostras têm uma borda e um espaçamento interno traçado. Apenas o `bg-clip-border` mostra o fundo nas lacunas entre os traços. Com o `bg-clip-content`, a área de espaçamento interno permanece clara.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding e bg-clip-content"}
:::

### Fundo dentro do texto

O `bg-clip-text` mantém o fundo dentro das letras. Faça a cor do texto transparente para revelá-lo.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text with a gradient"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:bg-clip-border`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um utilitário

| Classe | Onde o fundo aparece |
| :--- | :--- |
| `bg-clip-border` | Até a borda exterior (o navegador padrão) |
| `bg-clip-padding` | Até a borda interna, deixando a borda limpa |
| `bg-clip-content` | Atrás do conteúdo apenas, excluindo o espaçamento interno |
| `bg-clip-text` | Apenas dentro das letras |

### Texto de gradiente

Combinar `bg-clip-text` com texto transparente e um gradiente ou fundo de imagem.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  Título com gradiente
</h2>
```

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica-se nessa largura e acima, por exemplo `md:bg-clip-padding`.

## Limitações

- Com `bg-clip-text` e `color-transparent`, o texto é invisível sem uma imagem de fundo. Verifique o contraste do gradiente com a página em temas claros e escuros.
- Esta família não tem prefixos de estado.

## Veja também

- [Origem do fundo](/pt-br/utilities/background/background-origin/)
- [Tipo de gradiente](/pt-br/utilities/background/background-gradient-type/)
- [Cor do texto](/pt-br/utilities/text-formatting/text-color/)
