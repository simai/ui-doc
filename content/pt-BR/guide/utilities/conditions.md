---
title: "Condições"
description: "Uma condição determina quando um utilitário se aplica com base na largura da área de visualização, estado do elemento ou largura do contêiner."
---

# Condições

Uma condição determina **quando** um utilitário se aplica. Ela pode depender da largura da área de visualização, do estado do elemento ou da largura do contêiner. Escreva a condição antes do nome da classe, separada por dois-pontos. Uma classe sem condição vale para todas as larguras e estados, a menos que outra regra a substitua.

## Pontos de interrupção da área de visualização

Uma condição responsiva ativa um utilitário **at ou superior** uma dada largura de viewport. Comece com classes incondicionais para telas estreitas, em seguida, adicione classes para telas mais amplas. Este é um layout de primeira linha móvel.

| Condição | Largura mínima | Passo de escala | Visão típica |
|:---|---:|:---|:---|
| Nenhum | 0 | — | Telefone, layout de base |
| `sm:` | 32 rem | `--sf-g6` | Telefone grande ou janela estreita |
| `md:` | 44 rem | `--sf-h1` | Comprimido |
| `lg:` | 60 rem | `--sf-h5` | Laptop ou área de trabalho |
| `xl:` | 72 rem | `--sf-h8` | Ampla área de trabalho |
| `xxl:` | 80 rem | `--sf-i0` | Tela extra-larga |

Os pontos de interrupção usam passos do [escala de tamanho](/pt-br/guide/size-and-type/scales/). Por serem expressos em `rem`, eles ajustam ao tamanho da fonte que o usuário escolhe no navegador. As variáveis `--sf-breakpoint-sm` a `--sf-breakpoint-xxl` referem os mesmos passos. Use-os para as larguras que precisam alinhar com um ponto de interrupção. Nas suas próprias consultas de mídia CSS, use os valores da tabela diretamente. As consultas de mídia não podem ler essas variáveis.

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

Abaixo do `md`, os blocos formam uma coluna. No `md`, eles formam uma linha. No `lg`, o gap aumenta.

Quando se usam pontos de parada:

- Cada condição aplica-se apenas à sua própria classe. O prefixo `md:` em uma classe não tem efeito sobre as classes adjacentes.
- As regras carregam em ordem ascendente: base, `sm`, `md`, `lg`, `xl`, em seguida, `xxl`. Uma vez que um ponto de interrupção mais amplo se aplica, sua regra sobrepõe a regra para uma regra mais estreita. A ordem de nomes no atributo `class` não faz diferença.
- As variantes responsivas estão disponíveis para exibição, layout, dimensionamento, espaçamento, alinhamento e posicionamento. As cores de texto e de fundo não têm variantes de viewport. Verifique o [Condições na linha de referência](#linha-de-condições-na-referência) para as variantes que um utilitário suporta.

## Modos para celulares e computadores

Além dos seus cinco pontos de interrupção, o Framework tem dois modos de dimensionamento. **Mobile** aplica-se abaixo de 60rem, e **desktop** começa em 60rem, o ponto de interrupção do `lg`. O modo muda **valores de token**: os passos espaçamentos, tamanhos de texto e alturas de controle são maiores na área de trabalho. Os nomes de classes não têm prefixos `mobile:` ou `desktop:`.

O mesmo marcado `p-2 gap-1 text-3` produz um layout mais apertado num telefone e um mais espaçoso no desktop. Use as condições de largura para alterar **estrutura**, como mudar de uma coluna para uma linha ou revelar um elemento oculto. Para detalhes sobre tamanho, consulte o [Tamanho adaptativo](/pt-br/guide/size-and-type/adaptive-sizing/).

## Estados do elemento

Uma condição de estado ativa um utilitário enquanto o elemento está em um estado particular:

| Condição | Quando ele se aplicar |
|:---|:---|
| `hover:` | O ponteiro está sobre o elemento. |
| `focus-visible:` | O elemento tem foco no teclado. |
| `focus:` | O elemento tem foco, incluindo após um clique no mouse. |
| `active:` | O elemento está sendo pressionado. |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  Salvar
</button>
```

Em `bg-primary hover:bg-primary`, cada classe tem uma finalidade. Um utilitário de fundo com estado lê o **token de estado** do papel de cor: `hover:bg-primary` usa `var(--sf-primary-hover)` e `active:bg-primary` usa `var(--sf-primary-active)`. O tema fornece as cores de passagem do ponteiro e pressionamento. Os utilitários de cor do texto e da borda usam os valores do próprio papel.

Os utilitários com variantes de estado incluem texto, fundo e cores de borda, preenchimento e traço do SVG, sombras, opacidade, filtros, transformações, peso da fonte, contornos e anéis de foco. Algumas famílias suportam apenas `hover:`. Outros também suportam `focus:`, `focus-visible:` e `active:`. Espaço, dimensionamento e layout não têm variantes de estado, por isso, passar por cima de um elemento não o redimensiona nem muda os seus vizinhos.

** Use `focus-visible:` para indicadores de foco.** Os componentes Framework mostram o anel de foco durante a interação com o teclado. A variante `focus:` também se ativa após um clique no mouse. Para contornos e anéis de foco, use classes como `focus-visible:ring-2` e `focus-visible:outline-primary`. Veja [Foco](/pt-br/guide/size-and-type/focus/).

Tornar informações importantes disponíveis sem passar o tempo para que as pessoas possam acessá-las nas telas sensíveis ao toque. Quando a cor indica um estado, também use texto, uma forma ou um ícone para transmiti-la.

## Largura do contêiner

Os pontos de interrupção da janela de visualização medem a janela ****. No entanto, o mesmo bloco pode aparecer numa área principal ampla ou numa barra lateral estreita. Use uma condição de largura do contêiner**** para adaptar o bloco ao seu espaço disponível.

Declare um contêiner com `query-container`. Seus descendentes podem então usar `cq-sm:`, `cq-md:`, `cq-lg:` e `cq-xl:`. Seus limiares correspondem a `sm`, `md`, `lg` e `xl`, medidos em relação à largura do contêiner.

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

Para os contêineres aninhados, você pode nomear aquele que deseja medir. Com o `query-container/sidebar`, a condição `cq-md/sidebar:flex-row` usa o contêiner mais próximo com esse nome. O contrato Framework define os nomes suportados. Atualmente, ele inclui apenas o `sidebar`.

As condições do contêiner estão disponíveis para exibição, direção flexível e quebra de linha, lacunas, colunas de grade, `justify-*` e `items-cross-*`. No marcador, escreva o `cq-sm:justify-between`. Loader mapeia-o para a classe de folha de estilo `cq-sm:content-main-between`. Estes utilitários de layout permitem que um bloco se adapte ao espaço que ocupa.

As consultas de contêiner também funcionam quando um painel adjacente tem uma largura ajustada pelo usuário, como um menu com um [alça de redimensionamento](/pt-br/smart/overlays/resizer/). A redimensionamento do painel deixa a largura da janela inalterada, de modo que o `md:` não pode detectar a perda de espaço de conteúdo. Faça da área de conteúdo em si um contêiner (`<main class="query-container">`) e use as condições `cq-*` para o layout dentro dele.

## Linha de condições na referência

Em cada página de referência de utilitário, a linha **Condições** abaixo da tabela de classes lista as condições que a família suporta:

```text
Conditions: viewport width — sm:, md:, lg:, xl:, xxl:; states — none. Example: sm:svg-1/4.
Conditions: viewport width — none; states — active:, hover:. Example: active:bg-surface-container.
```

- **Largura da porta de visualização** lista o [pontos de parada](#pontos-de-interrupção-da-área-de-visualização) suportado. Se ele listar `sm:` até `xxl:`, você pode usar qualquer um deles com uma classe nessa família, como em `md:p-2` ou `xl:hidden`.. .Nenhuma fusão significa que a classe se aplica a todas as larguras e não tem variantes responsivas como `md:bg-primary`.
- **Estados** lista o [estados do elemento](#estados-do-elemento) suportado. Se apenas `hover:` estiver listado, a família não tem nenhuma variante `focus:` ou `active:`.
- **Exemplo** mostra uma classe daquela família com uma condição suportada.

No [página de referência de consultas do container](/pt-br/utilities/layout/query-layout/), a mesma linha lista as condições de largura do contêiner `cq-sm:` até `cq-xl:` e suas variantes `/sidebar` chamadas (ver [Largura do contêiner](#largura-do-contêiner)).

Se uma condição estiver ausente dessa linha, a sua classe está ausente das folhas de estilo. O Loader não encontrará nenhum módulo correspondente, e a classe não terá efeito. Veja o [Correspondências exatas](/pt-br/guide/utilities/loading/#correspondências-exatas).

## Uma condição por classe

Cada classe aceita uma condição. O Loader não reconhece combinações como o `md:hover:bg-primary` ou o `cq-sm:hover:flex-row`. Para aplicar um estilo de hover apenas em telas largas, use um componente ou projeto CSS. Veja o [Utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/#quando-usar-utilitários-e-componentes).

## Tema e direção da escrita

Temas e direções de escrita funcionam sem prefixos condicionais.

**Tema.** Definir `theme-light` ou `theme-dark` na raiz da página ou num contêiner. Os papéis de cor dentro dela mudam automaticamente, assim o `bg-surface-container` funciona em ambos os temas. Não há nenhuma variante do `dark:bg-…`. Veja o [Temas](/pt-br/guide/colour/themes/#temas).

**Direção de escrita.** Utilitários laterais e de alinhamento usam nomes lógicos (`inline-start`, `inline-end`, `start`, `end`). Defina o `dir` no documento ou contêiner, e as mesmas classes espelhem automaticamente. Para navegadores mais antigos, a compilação adiciona regras físicas de retenção que respeitam o `dir`. Não é necessário prefixo `rtl:…`.

Ocasionalmente, um lado físico da tela importa, por exemplo quando se trabalha com coordenadas ou um gesto de arrasto. Use o projeto CSS para estes casos.

**Veja também:** [Temas](/pt-br/guide/colour/themes/#temas), [Tamanho adaptativo](/pt-br/guide/size-and-type/adaptive-sizing/), [Foco](/pt-br/guide/size-and-type/focus/) e [Utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/#quando-usar-utilitários-e-componentes).
