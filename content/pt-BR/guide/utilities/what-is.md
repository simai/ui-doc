---
title: "O que é um utilitário?"
description: "Entenda como as classes utilitárias aplicam valores do sistema de design para organizar e estilizar a interface."
---

# O que é um utilitário?

Os utilitários são a principal maneira de estilizar e organizar elementos sem escrever CSS próprio. Veja o que uma classe utilitária faz e quando usá-la.

## Definição

Um **utilitário** é uma classe CSS que define uma propriedade do elemento, como espaçamento interno, largura, cor de fundo ou direção de um contêiner flex.

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

O elemento usa três utilitários. `p-2` define o espaçamento interno, `bg-surface-container` aplica a cor de fundo e `radius-2` arredonda os cantos. Os três estilos vêm da marcação.

### Exemplo

Os utilitários também organizam os elementos filhos. Neste exemplo, as classes de um único elemento criam um contêiner flex com quebra de linha e definem o espaço entre itens, o espaçamento interno, o fundo e o raio dos cantos.

:::example {id="guide/utility-panel" label="Espaço e layout"}
:::

**Os modificadores de componentes** servem para um propósito diferente. Uma classe como o `sf-menu--horizontal` seleciona uma variante de um componente em particular. Veja o [Anatomia dos componentes](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados).

## Por que usar utilitários?

- **Estilize os elementos na marcação.** Combine classes existentes sem inventar uma classe nova, abrir uma folha de estilos ou manter uma regra CSS cada vez maior.
- **Use os valores do sistema de design.** Os utilitários consultam os tokens. Por exemplo, `p-2` usa `var(--sf-space-2)` e `bg-primary` usa `var(--sf-primary)`. A marcação fica livre de valores arbitrários. Uma mudança no tema ou na escala se aplica a todos os elementos que usam esses tokens.
- **Mantenha o comportamento responsivo ao lado do estilo base.** Uma condição como `md:flex-row` descreve como o elemento se comporta em outra largura de tela.
- **Carregue apenas o que a página usa.** Loader lê as classes na página e carrega os módulos correspondentes. Veja [Como os utilitários são carregados](/pt-br/guide/utilities/loading/).

## Classes utilitárias não usam prefixo

As classes de componentes Framework começam com `sf-`, como em `sf-button` e `sf-menu`. Nomes de utilitário como `flex`, `p-2`, `hidden` e `container` não têm prefixo. Isto mantém o marcado curto nas páginas que usam dezenas de utilitários.

Nomes comuns como `hidden`, `container`, `table` e `content` podem colidir com classes no seu projeto ou numa biblioteca de terceiros. Por exemplo, uma regra existente do `.container` irá entrar em conflito com o utilitário. Verifique se os nomes se sobrepõem ao adicionar o Framework a um projeto existente.

**Veja também:** [Anatomia dos componentes](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados) para modificadores de componentes e [Como os utilitários são carregados](/pt-br/guide/utilities/loading/) para carregamento de módulos.
