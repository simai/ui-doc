---
title: "Camadas do Framework"
description: "Conheça as camadas do Framework e saiba quando usar cada uma."
---

# Camadas do Framework

O Framework se organiza em camadas, dos tokens de design e utilitários aos componentes inteligentes e layouts. Veja o que cada camada oferece e como escolher a adequada para sua tarefa.

## Camadas do Framework

Cada camada se apoia nas anteriores, que continuam disponíveis quando você precisa delas.

| Camada | O que oferece | Exemplo | Quando usar |
|:---|:---|:---|:---|
| Tokens de design (Core) | Valores compartilhados de cor, tamanho, espaçamento, fonte e tema | `--sf-primary`, `--sf-space-1` | Sempre: são a base das outras camadas |
| Utilitários | Uma propriedade do elemento por classe | `p-4`, `gap-2`, `bg-surface-container` | Para posicionamento e ajustes pontuais de estilo |
| Componentes | Estrutura e estilo prontos para um elemento recorrente | `.sf-button` | Para um elemento sem comportamento próprio |
| Componentes inteligentes | Tag própria com comportamento, estado e eventos | `<sf-button>`, `<sf-tabs>` | Quando há entrada de dados, estado ou eventos |
| Componentes inteligentes compostos | Vários componentes inteligentes com lógica compartilhada | `<sf-input-date>`, tabela com busca e filtros | Quando um fluxo inteiro se repete |
| Layouts | Página completa como dados que podem ser validados | Documento JSON da página | Quando é preciso gerenciar a estrutura da página |

### Tokens de design e Core

O **Core** é a base obrigatória. Inclui estilos básicos, tokens de design, temas, a ordem das camadas da cascata e o Loader.

Um **token de design** é uma variável CSS com nome iniciado por `--sf-` que registra uma decisão de design. Há dois níveis:

- **Primitivos** são valores básicos, como os tons da paleta (`--sf-primary-40`, `--sf-neutral-90`) e os incrementos da escala de tamanhos.
- **Papéis semânticos** representam o uso do valor na interface: cor principal (`--sf-primary`), texto sobre uma superfície (`--sf-on-surface`), borda de um controle (`--sf-outline`) ou primeiro nível de espaçamento (`--sf-space-1`).

Um papel semântico referencia um primitivo. Por exemplo, o Core define:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

Os temas claro e escuro atribuem dois valores ao mesmo papel. A marcação usa os papéis semânticos, sem referenciar diretamente os primitivos. O Core alterna o tema com a classe `theme-light` ou `theme-dark` no elemento `<html>`. Por padrão, segue a configuração do sistema.

Os estilos seguem uma ordem fixa de camadas da cascata: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides` e `sf.states`. Essa ordem define a precedência das regras entre camadas, independentemente da especificidade dos seletores. Consulte [Tokens, cores e temas](/pt-br/guide/colour/), [Tokens de design](/pt-br/guide/colour/design-tokens/), [Camadas da cascata](/pt-br/guide/colour/cascade-layers/) e [Temas](/pt-br/guide/colour/themes/#temas). Para personalizar a aparência, veja [Como alterar o design](/pt-br/guide/colour/themes/#personalização-do-design). Para os tamanhos, veja [Uma escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/).

### Utilitários

Um **utilitário** é uma classe CSS curta que define uma propriedade, como espaçamento, cor, arredondamento, posição ou tamanho da fonte. O valor vem dos tokens: `gap-2` significa `gap: var(--sf-space-2)`, sem fixar o espaçamento em 16 pixels.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">Título</h1>
  <p class="color-on-surface-variant">Texto da página.</p>
</div>
```

#### Exemplo

O painel usa apenas utilitários para definir o espaçamento e a posição dos elementos.

:::example {id="guide/utility-panel" label="Espaçamento e posicionamento"}
:::

As classes de componentes usam o prefixo `sf-`. Os utilitários dispensam esse prefixo e podem ter condições de aplicação. Por exemplo, `md:gap-2` passa a valer a partir de uma determinada largura de tela. Veja [Como ler o nome de um utilitário](/pt-br/guide/utilities/naming/), [Condições de aplicação](/pt-br/guide/utilities/conditions/) e [Layout](/pt-br/guide/utilities/layout/).

### Componentes

Um **componente** tem uma estrutura HTML estável, com estilo e variantes para um elemento, como botão, campo, cartão ou abas. Os nomes das classes começam com `sf-`, e as variantes usam dois hífens:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Salvar</span>
</button>
```

O projeto escreve a marcação. O Framework fornece o estilo e, quando necessário, comportamentos simples, como abrir e fechar. Os componentes usam os mesmos tokens dos utilitários e seguem os temas e a escala de tamanhos. Consulte a página de cada componente na referência para encontrar a classe exata, as variantes e os estados.

#### Exemplo

:::example {id="components/buttons/basic" label="Botão com classes CSS"}
:::

Veja [Anatomia: raiz, partes, modificadores e estados](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados) e [Configurações: a linguagem comum dos componentes](/pt-br/guide/components/settings/#configurações-comuns-dos-componentes).

### Componentes inteligentes

Um **componente inteligente** é um elemento com tag HTML própria. Ele é carregado automaticamente, lê suas configurações, mantém o estado, atualiza a interface e emite eventos para comunicar as ações do usuário à aplicação.

```html
<sf-button text="Salvar" scheme="primary" size="1"></sf-button>
```

Por exemplo, o filtro de um catálogo exibe as opções selecionadas e informa à aplicação quando a seleção muda. A aplicação recebe o evento, busca os produtos correspondentes e devolve os dados à interface.

:::internal_preview {size="tall" title="Botão inteligente"}
[Abrir demonstração](/pt-br/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.pt-BR.html" lang="html" title="index.html"}
:::

O componente comum define a aparência. O componente inteligente acrescenta o comportamento, gerando a mesma marcação com as mesmas classes. Por isso um botão inteligente e um botão feito com classes têm a mesma aparência.

As configurações usam os mesmos nomes em todas as camadas: `appearance` define a aparência, `status` comunica a situação, `kind` identifica o tipo, `size` indica o nível na escala de tamanhos e `scheme` define a cor semântica. Cada componente inteligente possui um **manifesto**, um arquivo legível por máquina que descreve configurações, eventos, estados e grau de maturidade. Veja [Componentes inteligentes](/pt-br/guide/smart-components/), [Modelo de componente](/pt-br/guide/smart-components/model/) e [Pasta e manifesto do componente](/pt-br/guide/smart-components/folder/).

### Componentes inteligentes compostos

Um **componente inteligente composto** coordena outros componentes inteligentes em uma única tarefa. Uma tabela com busca, filtros, ordenação e paginação reúne tudo em um só componente. O projeto não precisa integrar quatro controles por conta própria. O seletor de data (`<sf-input-date>`) também é composto: campo, botões e calendário funcionam em conjunto.

Um seletor de produtos pode combinar variantes, preço, disponibilidade e botão de compra. Mudar a variante atualiza os demais elementos, mantendo a aparência e a interação consistentes.

:::internal_preview {size="tall" title="Componente composto"}
[Abrir demonstração](/pt-br/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.pt-BR.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.pt-BR.js" lang="javascript" title="index.js"}
:::

O componente composto coordena as partes. Os dados, as permissões e as decisões cabem ao projeto: o componente informa, por exemplo, que alguém quer excluir determinados registros. A aplicação decide o que fazer e devolve o resultado. Veja [Composição de componentes](/pt-br/guide/smart-components/assemblies/) e [Dados do servidor](/pt-br/guide/smart-components/data/).

Cada componente composto é mantido por quem o distribui. O Framework fornece os de uso geral. Um componente específico de um produto, como uma visualização de registros do painel administrativo, acompanha o pacote desse produto. Veja [Pacotes de componentes de produtos](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos). Para acessar dados da aplicação, o componente usa uma [porta pública do Framework](/pt-br/guide/smart-components/data/#porta).

### Layouts e blocos

Um **layout** descreve a página em um documento JSON validável pelo esquema `simai.composition.document`. O documento registra seções, colunas, componentes e a ordem em que aparecem. O Core transforma essa árvore em HTML pela interface de navegador `SF.Composition`. O layout guarda referências aos dados. Os dados em si, as permissões e as operações ficam fora dele.

Uma página comum pode usar HTML diretamente. Adote um layout quando precisar armazenar a estrutura da página, transferi-la entre sistemas, editá-la em uma ferramenta ou montá-la a partir das configurações do site. Veja [Layouts e composição](/pt-br/guide/layouts/).

Em um catálogo, por exemplo, o nó raiz representa a página, uma seção contém o título e as colunas separam os filtros dos cartões de produto. Uma referência indica quais produtos o projeto deve buscar. O documento não armazena os produtos, as permissões ou as operações.

:::internal_preview {size="tall" title="Catálogo criado a partir de um layout JSON"}
[Abrir demonstração](/pt-br/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.pt-BR.json" lang="json" title="JSON do layout do catálogo"}
:::

Um **bloco** é um exemplo de composição para uma finalidade, como a primeira seção de uma página, uma lista de benefícios ou uma vitrine de produtos. O projeto pode guardá-lo e reutilizá-lo como um template de Recipe. Veja [Templates, inserções e variantes](/pt-br/guide/layouts/building/recipe-templates-and-variants/). O bloco é composto pelas mesmas seções, colunas e componentes comuns ou inteligentes de qualquer layout, sem esquema próprio nem uma camada adicional no Framework.

O exemplo abaixo mostra um bloco de produto em HTML, com título, descrição, preço e botão. É uma composição do projeto que usa os tipos existentes do Framework.

:::internal_preview {size="tall" title="Bloco de produto"}
[Abrir demonstração](/pt-br/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.pt-BR.html" lang="html" title="index.html"}
:::

### Como as camadas se relacionam

Acompanhe o exemplo de um botão em cada camada:

1. O token `--sf-primary` contém a cor principal e assume outro valor no tema escuro.
2. Os utilitários e os estilos do componente obtêm as cores e os espaçamentos dos tokens.
3. A classe `sf-button` aplica esses estilos ao botão.
4. A tag `<sf-button>` gera a mesma marcação com a classe `sf-button` e acrescenta comportamento: estado de carregamento, bloqueio e eventos.
5. Um componente composto coloca esses botões numa barra de ações e os associa à seleção de linhas de uma tabela.
6. O layout determina onde a tabela aparece na página.

Assim, **uma alteração nas camadas inferiores se propaga às superiores**. Mudar o valor de um papel semântico atualiza utilitários, componentes e componentes inteligentes sem exigir alterações no projeto.

## Como escolher a camada

**Escolha a camada mais simples que resolva a tarefa inteira sem duplicação.**

- Para uma propriedade, como espaçamento, cor ou alinhamento, use um utilitário.
- Para um elemento recorrente que precisa manter a mesma aparência, use um componente.
- Para entrada de dados, estado ou eventos, use um componente inteligente.
- Para um fluxo recorrente com várias partes interativas, use um componente inteligente composto.
- Para armazenar e montar a estrutura da página como dados, use um layout.

Uma legenda estática dispensa um componente inteligente. Um único espaçamento também não justifica um novo componente. Para ajustar uma propriedade dentro de um componente, use um utilitário.
