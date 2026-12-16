---
title: "Link de referência"
description: "Exiba um link acompanhado de um caminho, uma fonte ou uma breve explicação."
profile: reference
---

# Link de referência

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

Um link de referência combina um link com uma explicação curta, como um caminho, fonte ou ID de registro. O cartão inteiro é clicável. Use um [link](/pt-br/components/navigation/link/) normal para texto inline sem uma explicação.

## Exemplo

:::example {id="components/reference-link/overview" label="Link de referência com caminho"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: dentro do `sf-reference-link`, coloque o `sf-reference-link__main` contendo um ícone `sf-reference-link__icon` e uma ligação `sf-reference-link__link`, seguido do caminho ou número de registro no `sf-reference-link__meta`. A parte legado nomes `sf-reference-link-left` e `sf-reference-link-text` também funcionam.

- Use um `<a href>` nativo. Seu alvo de clique se estende por toda o cartão.
- O ícone e a explicação são opcionais. Marque um ícone decorativo com o `aria-hidden="true"`.
- O componente não tem nenhum JavaScript próprio.

## Variantes

### Tamanho

`sf-reference-link--size-1/2` • [Referência](#classes)

Sem uma classe de tamanho, o cartão encaixa em uma coluna. O caminho ou número de registro alinha-se abaixo do nome em uma única linha de texto de tamanho 1/2 mudo. Os nomes longos enrolam-se em duas linhas e terminam em uma elipse. Use `sf-reference-link--size-1/2`, `--size-1` ou `--size-2` para colocar o link e a explicação em uma linha com campos correspondentes a um espaçamento interno e tipografia desse tamanho.

:::example {id="components/reference-link/sizes" label="Tamanhos do link de referência"}
:::

### Corresponde à linha de texto

`sf-reference-link--line-1/2` • [Referência](#classes)

Use `sf-reference-link--line-1/2`, `--line-1` ou `--line-2` para remover o espaçamento interno e manter o link em uma linha na altura correspondente da linha de texto, por exemplo em texto ou em uma lista.

:::example {id="components/reference-link/line" label="Ajuste à altura da linha"}
:::

### Sem borda

`sf-reference-link--plain` • [Referência](#classes)

O `sf-reference-link--plain` remove a borda, o fundo e o espaçamento interno e encaixa o link para o seu texto. Use-o dentro de um campo de registro ou célula de tabela que já tem um quadro. Uma segunda borda pode parecer com um controle separado. Omita o ícone de seta neste contexto.

:::example {id="components/reference-link/plain" label="Links com e sem borda"}
:::

### No corpo do texto

`sf-reference-link--inline` • [Referência](#classes)

Aplicar o `sf-reference-link--inline` à raiz do `<span>` para colocar o link dentro de uma frase. Ele flui e enrola com o texto circundante, usa o mesmo tamanho e não tem borda ou espaçamento interno. Coloque o ícone e a primeira palavra do nome juntos no `sf-reference-link__start` sem espaço entre eles, de modo que o ícone nunca fique sozinho no final de uma linha. O nome inline `sf-reference-link__label` é sempre sublinhado, e o número `sf-reference-link__number` usa texto silenciado sem embrulhar. Num cartão ou linha, o sublinhamento aparece apenas no foco do painel ou do teclado. Um link inline usa a sua cor visitada somente dentro do `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="Link de referência no texto"}
:::

## Estados

O cartão controla os estados de flutuação e pressão mudando as cores de fundo e borda.

### Excluído ou acesso negado

`sf-reference-link--gone` • [Referência](#classes)

Se o registro foi excluído ou se a pessoa não tiver acesso, omita o link. Aplique `sf-reference-link--gone` à raiz, use `link_off` como ícone e informe o motivo em `sf-reference-link__reason` depois do nome, como “Excluído” ou “Acesso negado”. Use uma cor discreta para o texto e o ícone.

:::example {id="components/reference-link/gone" label="Registros excluídos e sem permissão de acesso"}
:::

### Desabilitado

Use o `disabled` ou o `aria-disabled="true"` para silenciar o cartão. Substitua o `<a>` por um elemento não interativo sem o `href`. A classe por si só não impede a navegação.

:::example {id="components/reference-link/state-disabled" label="Desativado"}
:::

### Foco

Quando aba dos usuários para o link, o anel de foco envolve toda o cartão. O exemplo aplica o `focus-visible` ao link, que o CSS manipula como o `:focus-visible`.

:::example {id="components/reference-link/state-focus" label="Link de referência com foco"}
:::

## Acessibilidade

- Escreva um texto de link que descreve o destino. Um caminho na explicação não pode substituir um nome acessível.
- Para um link que abre em outra aba, acrescente `rel="noopener"` e coloque `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` depois do texto. Acrescente a indicação “(abre em uma nova aba)” em `sf-reference-link__tab-words`, oculta visualmente e disponível para leitores de tela. O componente inteligente faz isso automaticamente.
- Omitir o `href` de um link desabilitado para que ele não receba foco.
- No modo de alto contraste, o anel de foco usa a cor realçada do sistema.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-reference-link` |
| Partes | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| Modificadores | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| Tamanhos | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-reference-link`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-reference-link-background-color` | O preenchimento do cartão de descanso. Os estados de reserva, pressionados e desativados têm seus próprios preenchimentos. | `transparent` |
| `--sf-reference-link-border-color` | A fronteira de carta em reposo. Os estados de Hover e deshabilitados têm suas próprias fronteiras. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | Raio de canto do cartão. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | Cor da ligação. | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | Padding no início e no fim do cartão. Omitido para `plain`. | `var(--sf-space-1)`, dependendo do tamanho, modo de linha e aparência |
| `--sf-reference-link-padding-block` | Padding acima e abaixo do conteúdo do cartão. Omitido para `plain`. | `var(--sf-space-1)`, dependendo do tamanho, modo de linha e aparência |
| `--sf-reference-link-gap` | Lacuna entre o link e o texto seguinte. | `var(--sf-space-1)`, dependendo do tamanho e modo de linha |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-reference-link`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | Sem valor padrão. Definida por modificadores, como `.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## Veja também

- [Ligação](/pt-br/components/navigation/link/)
- [Componente inteligente de ligação de referência](/pt-br/smart/content/reference-link/)
