---
title: "Direção do texto"
description: "Use propriedades lógicas e controles que respeitem a direção da escrita em layouts da esquerda para a direita ou da direita para a esquerda."
---

# Direção do texto

O SIMAI Framework oferece suporte à escrita da esquerda para a direita (LTR) e da direita para a esquerda (RTL). Use propriedades de posicionamento que acompanham a escrita para que o mesmo layout funcione nas duas direções.

## Início e fim da linha

Em RTL, espaçamentos, ícones, menus e navegação também podem acompanhar a direção do texto. Para os lados que acompanham a escrita, o framework usa **início da linha (`start`)** e **fim da linha (`end`)**. Na escrita RTL, a linha começa à direita.

Defina o atributo `dir` no documento ou em um contêiner. Os componentes consultam a direção no CSS e no DOM. Os dados mantêm a ordem original.

```html
<div dir="rtl" class="p-inline-start-4">A linha começa à direita</div>
```

### Exemplo

Os dois painéis usam o mesmo espaçamento interno no início da linha. Compare a posição do rótulo em cada direção de escrita:

:::example {id="guide/directions" label="O mesmo espaçamento interno na linha"}
:::

Mantenha estes comportamentos em mente:

- **Defina `dir` separadamente de `lang`.** Uma página em árabe ou hebraico precisa dos dois atributos, por exemplo `<html lang="ar" dir="rtl">`. Core só define `dir` em `<html>` quando o atributo está ausente e, nesse caso, usa a direção calculada no CSS. A página fornece `lang`.
- **Os componentes espelham suas próprias setas**, inclusive na paginação, nos menus e nas trilhas de navegação. **Os ícones fornecidos pelo projeto** são exibidos como recebidos, incluindo `icon-start` e `icon-end` de um botão ou ícones na marcação. Escolha um ícone adequado para RTL ou inverta-o no CSS do projeto, por exemplo com `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`. A fonte de ícones não espelha os glifos, inclusive `arrow_*`, `chevron_*` e `keyboard_arrow_*`.
- **Alteração de `dir` em tempo de execução.** Regras com `[dir="rtl"]` e `:dir()` entram em vigor imediatamente. Os componentes que calculam posições em JavaScript, como calendários e popovers, consultam a direção na próxima abertura.
- **Painéis renderizados em outro ponto do DOM.** A lista de `sf-dropdown`, o calendário de `sf-input-date`, as gavetas e as dicas obtêm a direção do componente ou do elemento que os abre. Consultam o ancestral mais próximo com `dir` e, na ausência dele, usam `html`. Basta definir `dir` no contêiner, mesmo que o painel seja renderizado sob `body`.

## Regras

- Use **propriedades lógicas** para posicionar elementos e definir espaçamentos na direção da linha: `padding-inline-start`, `margin-inline-end` e `inset-inline-start`. As classes de espaçamento horizontal também usam lados lógicos: `p-inline-start-N`, `p-inline-end-N`, `p-x-N` e `m-inline-start-N`. Elas não têm variantes físicas `left` ou `right`.
- Os lados verticais (`top` e `bottom`) permanecem os mesmos em LTR e RTL.
- Coordenadas da área de visualização, posições ao arrastar, geometria de controles deslizantes e cálculos de bibliotecas externas continuam a usar coordenadas físicas. Esses valores representam medidas no espaço.
- Um `translateX` que dependa da direção precisa de um valor explícito para RTL. Mudar apenas a propriedade de posicionamento é insuficiente.
- Para navegadores mais antigos, a compilação insere uma alternativa física antes de cada propriedade lógica. Nos navegadores compatíveis, a declaração lógica tem precedência.

## Nomes das opções dos componentes

As configurações dos componentes inteligentes usam a mesma terminologia. Botões e emblemas usam `icon-start` e `icon-end`, campos usam `icon-start` e `text-end`, e gavetas usam `inline-start` e `inline-end`. Consulte a referência de cada componente.

- Teste também em RTL as páginas normalmente exibidas em LTR. Assim é mais fácil identificar o uso acidental de posicionamento físico.

## Veja também

- [Tipos de valor](/pt-br/guide/size-and-type/scales/#tipos-de-valor) — valores de direção e alinhamento.
- [Nomes de utilidade](/pt-br/guide/utilities/naming/) e [Valores](/pt-br/guide/utilities/values/) — sintaxe de utilidade lógica.
- [Componentes](/pt-br/components/) e [Componentes inteligentes](/pt-br/smart/) — configurações laterais para componentes individuais.
- [Idioma da interface](/pt-br/guide/size-and-type/language/) — definir o idioma da página independentemente da direção.
