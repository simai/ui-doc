---
title: "Camadas de cascata"
description: "Como as camadas do framework e os estilos do projeto determinam qual declaração CSS prevalece."
---

# Camadas de cascata

As camadas de cascata definem a prioridade dos estilos do framework e do projeto. Quando declarações pertencem a camadas diferentes, a ordem das camadas pode resolver o conflito antes mesmo de se considerar a especificidade do seletor.

## Como funcionam as camadas

O framework declara estilos e tokens em **camadas de cascata nomeadas** com `@layer`. Somente `@font-face` e as unidades de base da escala de tamanhos ficam fora dessas camadas (consulte [Onde os tokens são declarados](/pt-br/guide/colour/design-tokens/#onde-os-tokens-são-declarados)). A primeira regra de `core.css` define a ordem:

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

**Nas declarações normais, uma camada posterior prevalece sobre uma anterior, independentemente da especificidade do seletor.** Dentro da mesma camada, a especificidade decide entre seletores concorrentes.

Sem camadas, a prioridade entre um utilitário e um componente dependeria da especificidade e da ordem dos arquivos. Com as camadas, o framework define essa prioridade uma única vez.

## Conteúdo de cada camada

| Camada | Conteúdo |
|:---|:---|
| `sf.reset` | Reservada para normalizar os estilos do navegador. No momento está vazia. |
| `sf.tokens` | Variáveis internas da área de visualização. |
| `sf.base` | Primitivas e papéis de cor, tamanho, opacidade e sombra. Estilos básicos de elementos como `body`, `input` e `mark`, além dos estilos dos ícones. |
| `sf.paint` | Preenchimentos, bordas e cores dos componentes. |
| `sf.utilities` | Todas as classes utilitárias. |
| `sf.components` | Geometria e estrutura dos componentes, incluindo tamanhos, espaçamentos internos e disposição das partes. |
| `sf.overrides` | Ajustes que um componente aplica a outro dentro dele. |
| `sf.states` | Valores específicos de cada estado, com prioridade sobre esses ajustes. |

Procure os tokens de cor em `sf.base`. A camada `sf.tokens` contém as variáveis da área de visualização.

A regra básica de `body` em `sf.base` define o fundo da página (`--sf-surface-page`) e a cor do texto (`--sf-on-surface`). A página pode usar esses valores diretamente. Uma [região com outro tema](/pt-br/guide/colour/themes/#região-com-outro-tema) precisa de fundo e cor de texto próprios.

## Três efeitos da ordem das camadas

**Os utilitários podem alterar as cores de um componente sem mudar sua geometria.** Preenchimentos, bordas e cores do texto ficam em `sf.paint`, antes de `sf.utilities`. Por exemplo, `sf-card bg-success-container` muda o fundo de um cartão e `sf-button border-primary` muda a cor da borda de um botão. Como a geometria fica em `sf.components`, depois de `sf.utilities`, `p-4` não altera o espaçamento interno padrão do botão. Para mudar cores ou geometria em vários componentes, ajuste os tokens compartilhados de papéis de cor, primitivas de paleta e raios. Consulte [Personalização do design](/pt-br/guide/colour/themes/#personalização-do-design).

Há duas exceções. A primeira são os modificadores de componentes que têm nomes de utilitários. Por exemplo, o [botão](/pt-br/components/actions/buttons/) define `.sf-button.radius-square`, `.sf-button.radius-rounded` e `.sf-button.radius-default` na própria camada `sf.components`, e esses modificadores se aplicam. A página de cada componente lista os modificadores aceitos.

A segunda é que `!important` inverte a prioridade das camadas. Alguns utilitários do framework usam esse recurso para mudar a cor de uma sombra em um estado específico. Os utilitários do projeto não precisam dele.

**CSS normal fora de uma camada tem prioridade sobre CSS normal dentro de camadas.** Uma regra de projeto fora de `@layer` pode prevalecer sobre qualquer camada do framework, inclusive `sf.states`. Pelo mesmo motivo, uma regra do framework colocada fora das camadas é difícil de substituir a partir de uma delas. Por isso, um teste de contrato verifica se a cor do ícone é declarada dentro de `sf.base`.

**A primeira declaração fixa a ordem.** Reabrir `@layer sf.components { … }` mais adiante na folha de estilos adiciona regras à camada existente sem mudar sua posição.

## Como substituir valores do framework

Para substituir tokens compartilhados, use uma **camada de cascata do projeto** em uma folha de estilos carregada após `core.css`. Uma camada introduzida nesse ponto vem depois das camadas do framework e prevalece sobre as declarações normais de `sf.base`, independentemente da especificidade. O exemplo altera os raios dos controles e das superfícies:

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

Siga estas regras:

- Substitua papéis compartilhados, primitivas ou valores da escala. Saiba como personalizar os componentes por meio desses valores em [Personalização do design](/pt-br/guide/colour/themes/#personalização-do-design).
- Declare a camada do projeto depois de `core.css`. Se ela aparecer pela primeira vez antes das camadas do framework, terá prioridade menor para declarações normais.
- Uma substituição de papel ou de primitiva fora das camadas também prevalece sobre `sf.base`. Assim, é possível declarar um [tema personalizado do projeto](/pt-br/guide/colour/themes/#temas-personalizados-do-projeto) sem aumentar a especificidade do seletor.
- Mantenha as regras do projeto em sua própria camada. As camadas `sf.*` pertencem ao framework.

Os componentes dos pacotes, inclusive os de `pro`, usam as mesmas camadas do framework: `sf.components` e, quando necessário, `sf.overrides` e `sf.states`. Seguem a mesma ordem de cascata dos componentes nativos.

## Como identificar a regra que prevalece

O CSS publicado inclui regras aninhadas de `@supports`, `@layer` e `:where()`. Nas ferramentas do desenvolvedor do navegador, examine os estilos calculados do elemento para saber qual declaração prevalece naquele contexto. Para o layout, consulte a [verificação do layout do componente](/pt-br/guide/utilities/layout/#organizar-as-partes-do-componente-na-marcação).

## Veja também

- [Onde os tokens são declarados](/pt-br/guide/colour/design-tokens/#onde-os-tokens-são-declarados) — onde encontrar os tokens em cada camada.
- [Temas personalizados do projeto](/pt-br/guide/colour/themes/#temas-personalizados-do-projeto) — papéis e primitivas no CSS do projeto.
- [Personalização do design](/pt-br/guide/colour/themes/#personalização-do-design) — como ajustar a aparência de componentes.
- [Cores](/pt-br/guide/utilities/values/#cores) — utilitários de cor.
- [Verificações](/pt-br/guide/colour/themes/#verificações) — o contrato `core-layer-order`.
