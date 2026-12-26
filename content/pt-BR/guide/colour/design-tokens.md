---
title: "Tokens de design"
description: "Use variáveis CSS nomeadas para controlar a aparência de componentes e utilitários em diferentes temas."
---

# Tokens de design

Os tokens de design fornecem os valores de estilo usados pelos componentes e utilitários do framework. Ao alterar um token compartilhado, você atualiza a interface sem editar cada componente.

## O que é um token de design?

Um **token de design** é um valor de estilo representado por uma propriedade personalizada do CSS com o prefixo `--sf-`. Alguns exemplos são `--sf-primary`, `--sf-surface-page`, `--sf-space-2` e `--sf-focus--width`.

O token dá nome a um valor previsto no design. Um botão pode usar a cor de destaque primária, `--sf-primary`, sem especificar uma cor como `#005bbe`. O tema e a paleta do projeto determinam a cor aplicada.

Os tokens fornecem três benefícios:

- **Atualizações compartilhadas.** Altere um token para atualizar cada componente que o usa.
- **Nomes significativos.** Um nome como o `--sf-on-error-container` indica onde usar a cor antes de procurar o seu valor.
- **Temas reutilizáveis.** Mantenha o marcador e os nomes de símbolo iguais entre os temas. Apenas os valores mudam.

## Duas origens para os valores

Os valores de design numérico vêm de duas fontes:

1. **As primitivas coloridas** definem tons de paleta e suas variantes translúcidas, como `--sf-neutral-50` e `--sf-primary-50--alfa-12`.
2. **A escala de tamanho** define os passos de dimensão e o valor de um pixel. Veja [Unidade de base e escala de primitivas](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva) e [Valores proporcionais da escala](/pt-br/guide/size-and-type/scales/#níveis-proporcionais).

Papéis, tokens de componentes e tokens de utilitários fazem referência a essas fontes. Assim, a substituição de uma escala ou paleta atualiza todos os elementos que a utilizam.

Literais são permitidos nestes casos:

- Um retorno dentro do `var()`, como o `var(--sf-black, #000)`. O literal é usado apenas quando a variável não está disponível.
- Zero, que tem o mesmo significado em cada escala.
- O raio da pílula `1000px`, intencionalmente grande o suficiente para produzir extremidades totalmente arredondadas.

O contrato `token-derivation` rejeita tokens que definem cores ou comprimentos próprios fora das primitivas e das exceções permitidas.

## Três níveis: primitiva, papel e token do componente

Cada nível faz referência ao anterior.

| Nível | O que contém | Exemplo | Depende do tema? |
|:---|:---|:---|:---|
| Primitiva | Uma cor ou dimensão específica | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | Não |
| Papel (token semântico) | O propósito de uma cor ou dimensão | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | Sim |
| Token do componente | Uma propriedade de uma parte do componente | `--sf-button--background-color`, `--sf-icon--color` | Por meio do papel |

Um botão preenchido com a cor de destaque primária usa os três níveis:

```css
/* Primitiva: declarada em :root */
--sf-primary-40: #005bbe;

/* Papel: ambos os valores do tema são definidos na classe de tema */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* Token do componente: estilos de botão */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

O componente refere um papel, e o papel refere primitivos. Mude o nível que é dono da decisão:

- **Primitivos** definem as próprias cores. Mude-as para atualizar a paleta da marca.
- **Papéis** definem a finalidade e o comportamento em cada tema. Altere um papel para ajustar uma regra, por exemplo, para tornar as bordas dos campos mais discretas.
- **Tokens de componentes** permitem que variantes e estados ajustem internamente a aparência de cada parte. Eles ficam fora da interface pública de personalização do projeto.

**Qual nível o projeto deve usar?**

- Use **roles** na interface e nos estilos de projeto.
- Faça referência direta a uma primitiva ao configurar um tema ou escolher intencionalmente uma cor que deve permanecer igual em todos os temas.
- Personalize o design por meio dos tokens compartilhados. Para alterações mais profundas em um componente inteligente, use seu template. Veja [Personalização do design](/pt-br/guide/colour/themes/#personalização-do-design).

## Convenções de nomenclatura

O nome de um símbolo indica como interpretá- lo.

**Prefixo.** Os tokens do framework começam com `--sf-`. Use um prefixo próprio para os tokens do projeto, como `--project-…`, para manter a distinção nas atualizações do framework.

**Hífens simples** unem palavras em um nome, como em `--sf-surface-container` e `--sf-on-primary-container`.

**Hífens duplos** separam o nome do elemento do nome da propriedade ou variante.

| Nome | Responsável | Propriedade |
|:---|:---|:---|
| `--sf-focus--color` | Anel de foco | Cor |
| `--sf-primary-50--alfa-12` | Tom 50 na paleta primária | Opacidade de 12% |
| `--sf-button--background-color` | Botão | Cor de fundo |
| `--sf-input-field--border-color` | Parte que representa o campo de entrada | Cor da borda |

**Os números identificam níveis da escala.** Nas cores, indicam um tom da paleta (`-40`) ou uma porcentagem de opacidade (`--alfa-12`). Nas dimensões, indicam um tamanho, como em `--sf-space-2` ou `--sf-radius-1\/2`. Ao referenciar um nível fracionário, escape a barra: `var(--sf-space-1\/2)`. Sem a barra invertida, o navegador descarta a declaração inválida.

**Modificadores de role** recorrem entre famílias de cores:

| Parte do nome | Significado | Exemplo |
|:---|:---|:---|
| `on-` | Conteúdo como texto ou ícones no fundo do papel | `--sf-on-primary` |
| `-container` | Preencha a tonalidade do papel para uma pequena área | `--sf-error-container` |
| `-hover`, `-active` | Mesmo papel ao passar o ponteiro ou pressionar | `--sf-primary-hover` |
| `-state-…` | Camada de estado translúcido sobre uma superfície: `-hover`, `-select` ou `-active` | `--sf-primary-state-select` |
| `-strong` | Camada translúcida mais intensa no matiz do papel | `--sf-primary-container-strong` |
| `-variant` | Versão de contraste inferior de um papel | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<level>` | Fundo para um local específico: `page`, `area`, `card`, `raised`, `popup`, ou `popup-nested`. Veja [Superfícies](/pt-br/guide/colour/surfaces/). | `--sf-surface-card` |
| `-inverse` | Um par que reverte a luz e a escuridão | `--sf-surface-inverse` |
| `-fixed` | Valor que permanece o mesmo entre os temas | `--sf-on-surface-fixed` |
| `-outline` | Borda no matiz do papel | `--sf-error-outline` |
| `-disabled` | Elemento desabilitado | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

Nomes primitivos translúcidos usam a ortografia `alfa`, como em `--sf-primary-50--alfa-12`. O [valores alfa neutros](/pt-br/guide/colour/transparency/#valores-alfa-neutros) usa o `--sf-alpha-*`.

## Onde os tokens são declarados

Core distribui seus tokens em `core.css`. As primitivas e os papéis de cor, os níveis das escalas, as sombras e os valores de opacidade estão em `sf.base`. As variáveis internas da área de visualização estão em `sf.tokens`. As unidades básicas de tamanho (`--sf-px`, de `--sf-a0` a `--sf-i9`) e os níveis `z-index` são definidos em `:root`, fora das camadas. Veja [Camadas de cascata](/pt-br/guide/colour/cascade-layers/).

- **Os primitivos de cores** são declarados uma vez no `:root`, independentemente do tema.
- **Os papéis de cor** são declarados no [classes de tema](/pt-br/guide/colour/themes/#temas), `.theme-light` e `.theme-dark`.
- **Tokens componentes** são declarados nos próprios estilos do componente em seu seletor de raiz ou em uma das suas partes.

**Os papéis de cor só ficam disponíveis onde há uma classe de tema.** Normalmente Core define a classe em `<html>` (veja [Como a página seleciona o tema](/pt-br/guide/colour/themes/#como-a-página-seleciona-o-tema)). Se o script Core estiver ausente ou desativado, defina a classe na marcação. Sem ela, os papéis ficam indefinidos e os componentes perdem as cores.

A referência [Todas as variáveis](/pt-br/guide/colour/all-tokens/) é gerada a partir dos arquivos Core compilados e lista seus valores padrão. As primitivas de paleta, tamanho e opacidade têm referências próprias. Para conferir um valor de uma versão específica, consulte `distr/core/css/core.css` nessa distribuição. Os valores de desktop dos tokens responsivos ficam na consulta de mídia para desktop.

## Tamanhos dos ícones

A escala para um ícone depende de onde ele aparece.

Um **ícone independente**, como um símbolo de status, marcador ou elemento decorativo, usa `--sf-icon-size-*`. Esses tamanhos permanecem fixos em todas as larguras de tela.

| Token | Tamanho | Token | Tamanho |
|:---|---:|:---|---:|
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
| | | `--sf-icon-size-6` | 36 px |
| | | `--sf-icon-size-7` | 40 px |

Um **ícone dentro de um controle**, como um botão, campo, tag ou item de lista, acompanha a altura de linha do controle. A caixa do ícone e o glifo têm essa altura, por isso cabem em uma linha sem aumentá-la. O exemplo mostra a regra para um botão de tamanho `1`:

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

No nível `1`, em uma tela larga, o ícone independente tem o mesmo tamanho da fonte. O texto usa [tamanho responsivo](/pt-br/guide/size-and-type/adaptive-sizing/), enquanto a escala do ícone independente permanece fixa. Em uma tela estreita, o texto no nível `1` usa 14 px com altura de linha de 20 px, e `--sf-icon-size-1` permanece com 16 px. Dentro de um controle, o ícone acompanha a altura de linha e diminui com o texto.

| Passo `1` | Tela larga | Tela estreita |
|:---|---:|---:|
| Tamanho da fonte | 16 px | 14 px |
| Altura da linha e ícone dentro de um controle | 24 px | 20 px |
| Ícone isolado (`--sf-icon-size-1`) | 16 px | 16 px |

Para as cores dos ícones, consulte [Três papéis de cor para ícones](/pt-br/guide/colour/colour-roles/#três-papéis-de-cor-para-ícones).

## Outros tokens de Core

O Core também define as seguintes famílias. Procure seus padrões em [Todas as variáveis](/pt-br/guide/colour/all-tokens/).

- **Larguras de contêiner:** de `--sf-container-1--size-max` a `--sf-container-8--size-max`, de 60 a 112 rem. Aplicam-se a partir do ponto de interrupção `lg`.
- **Opacidade do elemento:** `--sf-opacity-10` através de `--sf-opacity-90`, de 10% a 90% em incrementos de 10.
- **Ordem de empilhamento:** `--sf-z-index--1` (`-1`), `--sf-z-index-0` (`0`) e de `--sf-z-index-1` a `--sf-z-index-9` (de `10` a `90`, em incrementos de `10`).

Os passos do `z-index` definem ordem relativa. Dê- lhes papéis específicos do projeto quando úteis, por exemplo, o `--project-layer-modal: var(--sf-z-index-8)`.

## Como usar tokens em um projeto

**Escolha um papel para o propósito pretendido.** Esta nota usa símbolos compartilhados para seu fundo, texto e borda:

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

A nota funciona em ambos os temas e em diferentes fundos sem regras adicionais.

**Dar nomes descritivos e valores de referencial de papéis do projeto:**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

O nome escolhido no projeto descreve a finalidade na interface. Referenciar um token do framework mantém o valor coerente quando o framework é personalizado.

**Use os níveis existentes.** Para uma nova cor, procure primeiro um papel com o significado desejado. Para opacidade, escolha um nível da [escala de transparência](/pt-br/guide/colour/transparency/). Valores arbitrários não têm nome semântico e são reprovados pelos testes de contrato.

**Onde substituir os valores:**

- Defina os primitivos e os papéis de dimensionamento no `:root`.
- Defina os papéis de cor nas classes temáticas. Veja [Temas personalizados do projeto](/pt-br/guide/colour/themes/#temas-personalizados-do-projeto).

Carregue o CSS do projeto depois de `core.css` e siga a [ordem das camadas de cascata](/pt-br/guide/colour/cascade-layers/) para que as substituições tenham precedência. Veja quais tokens alterar em [Personalização do design](/pt-br/guide/colour/themes/#personalização-do-design).

## Veja também

- [Camadas de cascata](/pt-br/guide/colour/cascade-layers/) — posição dos tokens na cascata.
- [Todas as variáveis](/pt-br/guide/colour/all-tokens/) — variáveis e padrão do Core.
- [Primitivas de cor e paletas](/pt-br/guide/colour/palettes/) e [Papéis de cor](/pt-br/guide/colour/colour-roles/) — o sistema de cores.
- [Unidade de base e escala de primitivas](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva) e [Valores proporcionais da escala](/pt-br/guide/size-and-type/scales/#níveis-proporcionais) — escalas de dimensionamento.
- [Verificações](/pt-br/guide/colour/themes/#verificações) — contratos token.
- [Personalização do design](/pt-br/guide/colour/themes/#personalização-do-design) — personalização do projeto.
