---
title: "Configurações e tamanho"
description: "As configurações dos componentes controlam aparência, estado, conteúdo, tamanho e esquema de cores."
---

# Configurações e tamanho

Esta página cobre as configurações compartilhadas para o esquema de aparência, status, conteúdo e cores, juntamente com a escala de tamanho que todos usam.

## Configurações comuns dos componentes

Uma configuração controla um aspecto de um componente. As seções seguintes listam os nomes e valores canônicos para estas configurações.

### O que cada configuração controla

Um componente pode ter várias configurações independentes. Os componentes padrão expressam-os através de classes de modificadores. Os componentes inteligentes usam os mesmos nomes de configuração que os atributos no elemento.

| Nome | O que ele controla | Exemplo |
|:---|:---|:---|
| `appearance` | Como o elemento é desenhado | `sf-button--outline`, `sf-input--filled` |
| `status` | O que o elemento comunica | `sf-alert--error`, `sf-badge--success` |
| `kind` | O que o elemento contém ou representa | Valores como `icon`, `avatar`, `checkbox` e `file` |
| `size` | Um passo na escala de tamanho compartilhado | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | Qual família de cores semânticas usar | `sf-button--primary`, `sf-button--on-surface` |

Os valores comuns incluem:

- `appearance`: Botões suportam `default`, `tonal`, `outline` e `ghost`. Os campos suportam `bordered` e `filled`.
- `status`: Mensagens compartilham os valores `neutral`, `info`, `success`, `warning` e `error`. Botões, botões de ícones e itens do menu têm um estado, `danger`, para uma ação destrutiva.
- `scheme`: `primary`, `secondary`, `on-surface` e `on-surface-variant`.
- `size`: Um passo no [escala de tamanho compartilhado](#uma-escala-de-tamanhos-para-todos-os-componentes).

As configurações podem trabalhar em conjunto. Por exemplo, uma etiqueta pode conter uma caixa de seleção (`kind`), indicar sucesso (`status`) e usar uma aparência fantasma (`appearance`).

### Esquema de cores e estado

`scheme` seleciona uma **família de cores**. Cada aparição está disponível em cada esquema. Por exemplo, `outline primary` e `outline on-surface` dão a um botão a mesma aparição de contorno em cores diferentes.

O `status` especifica **o que o elemento comunica**. Um botão suporta apenas o `status="danger"`, que marca uma ação destrutiva. Um botão toma um modificador de cores, por isso quando um estado é definido, ele tem prioridade sobre o esquema:

```html
<!-- Excluir: botão com contorno para uma ação destrutiva -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">Excluir</span>
</button>
```

### Nomes canônicos e compatibilidade

No marcador, use os nomes e valores canônicos listados em [O que cada configuração controla](#o-que-cada-configuração-controla). Para detalhes sobre como o Framework lida e aposenta nomes anteriores, consulte [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/).

Um nome ou valor de configuração anterior continua a funcionar durante o seu período de compatibilidade. Quando um elemento especifica tanto os nomes anteriores como canônicos, o nome canônico tem prioridade. Você pode encontrar nomes anteriores no [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) e nas tabelas na referência do componente.

**Escolher uma configuração.** Comece com o que deseja mudar. Use o `appearance` para alterar o aspecto do elemento, o `status` para indicar um erro e o `kind` para alterar o seu conteúdo. Se um componente ainda oferece apenas o `type`, veja os valores suportados para ver quais desses propósitos serve.

### Comportamento, atributos HTML e configurações específicas

- Controles do `mode` **comportamento**. Por exemplo, um diálogo pode carregar imediatamente ou sob demanda, e uma lista pode selecionar ou adicionar etiquetas.
- O atributo nativo `type` no `<input>` e `<button>` pertence ao HTML.
- Os componentes individuais também podem suportar `height` e `radius`. A mudança do `height` ajusta o espaçamento interno vertical e, assim, a altura do controle enquanto preserva o seu passo de tamanho. Os botões inteligentes usam o atributo `height`. Os botões baseados em classes usam `sf-button--height-low`, `sf-button--height-high` ou `sf-button--height-highest`. A altura padrão não precisa de classe. Veja o [Altura](/pt-br/guide/size-and-type/size-ladder/#altura).

**Veja também:** [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) para a compatibilidade e atualizações, [Altura](/pt-br/guide/size-and-type/size-ladder/#altura), [Uma escala de tamanhos para todos os componentes](#uma-escala-de-tamanhos-para-todos-os-componentes) e [O componente e sua versão inteligente](/pt-br/guide/components/smart-twin/).

## Uma escala de tamanhos para todos os componentes

Todos os componentes usam o [escala do mesmo tamanho](/pt-br/guide/size-and-type/size-ladder/), por isso os componentes na mesma etapa alinham-se sem ajuste. Cada componente suporta os passos que necessita e usa os nomes compartilhados. Cada passo define a altura da linha de texto, a altura do controle, o tamanho dos ícones e o intervalo entre uma imagem e a sua etiqueta.

** Um campo e um botão com o mesmo `size` têm a mesma altura.** Um campo de tamanho `1` se alinha com um botão de tamanho `1` sem ajuste.

**Os campos de formulários vêm em três tamanhos: `1/2`, `1` e `2`.** Os botões e outros componentes suportam mais passos. Cada página de referência do componente lista os seus tamanhos suportados.

As partes do componente do tamanho [padrão de geometria](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) para a altura da linha para o seu passo. Se uma parte não cabe, ajuste o revestimento. As bordas contam para a altura do controle, por isso um botão delineado é a mesma altura que uma sem um contorno. As partes relacionadas compartilham uma borda inicial do conteúdo. Isto alinha um campo com a sua lista aberta e uma etiqueta com o seu controle. Para as fórmulas, ver [Peças de componentes usam o mesmo passo](/pt-br/guide/size-and-type/size-ladder/#as-partes-do-componente-usam-o-mesmo-nível) e [Controle de espaçamento interno e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados). Verificações do navegador medem cada regra na área de trabalho e larguras móveis com tolerância zero.

**Veja também:** [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/), [Padrões de geometria e verificações](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) e [Aparência e tamanho do campo](/pt-br/guide/components/form-fields/#aparência-e-tamanho-do-campo).
