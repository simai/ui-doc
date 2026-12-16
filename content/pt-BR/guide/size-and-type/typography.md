---
title: "Tipografia"
description: "Escolha um papel de texto na marcação para manter o tamanho da fonte, a altura de linha, a família e o peso consistentes em toda a interface."
---

# Tipografia

O SIMAI Framework usa papéis de texto. Escolha a finalidade do texto na marcação, e o papel correspondente fornece tamanho da fonte, altura de linha e estilo. Alterar uma variável compartilhada atualiza a tipografia em toda a interface.

## Escolha um papel de texto

Escolha o papel de acordo com a **finalidade do texto**, como título, parágrafo ou rótulo. O papel define o tamanho da fonte, a altura de linha, a família e o estilo em qualquer largura de tela. Para alterar a fonte ou o tamanho em todos os lugares em que o papel é usado, ajuste suas variáveis.

Existem quatro famílias de papéis:

| Papel | Propósito | Tamanhos ou níveis | Classe | Passos de escala |
|:---|:---|:---|:---|:---|
| Marca | Rótulos de controles, anotações e texto complementar | pequeno, médio, grande | `.sf-label-small` até `.sf-label-large` | 1/4, 1/3, 1/2 ([fixo em diferentes tamanhos de viewport](#diferenças-entre-rótulos-e-texto-corrido)) |
| Corpo | Parágrafos | pequeno, médio, grande | `.sf-body-small` até `.sf-body-large` | 1/2, 1, 2 |
| Cabeçalho | Títulos de documentos | 1–6 | De `.sf-h-1` a `.sf-h-6` e de `h1` a `h6` | 6, 5, 3, 2, 1, 1 ([Escala de títulos](#escala-de-títulos)) |
| Exibir | Texto e números curtos e proeminentes | 1–6 | `.sf-display-1` até `.sf-display-6` | 12, 11, 10, 9, 8, 7 |

Os tamanhos de rótulos e do corpo do texto têm nomes próprios para distingui-los dos níveis de título. Os títulos estão em ordem decrescente de destaque: `h1` é o maior e usa o nível `6`.

## Escala de títulos

Um título de nível inferior nunca é maior que um de nível superior. Os dois primeiros níveis são grandes, e a diferença diminui entre os seguintes. O tamanho da fonte de `h5` e `h6` é igual ao do corpo do texto. O peso distingue os títulos.

| Nível | Nível | Tamanho da fonte do desktop / altura de linha | Tamanho da fonte móvel / altura de linha |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

A altura de linha dos títulos vem da família `title`. Em telas pequenas, `h3` usa o nível 3 para o tamanho da fonte e o nível 4 para a altura de linha (ver [Altura de linha](#altura-de-linha)). As margens acima e abaixo dos títulos são independentes do passo. Eles usam `--sf-heading--space-top` e `--sf-heading--space-bottom`. Veja [Texto padrão](/pt-br/guide/size-and-type/default-text/).

:::example {id="guide/fundamentals/heading-ladder" label="Títulos de h1 a h6"}
:::

Escolha o nível de cabeçalho HTML de acordo com a estrutura do documento. Use um [classe de tamanho de cabeça](/pt-br/utilities/typography/title-size/) para alterar o seu tamanho visual.

Este exemplo usa três papéis:

```html
<h2 class="sf-h-2">Título da seção</h2>
<p class="sf-body-medium">Texto principal da interface.</p>
<span class="sf-label-small">Rótulo complementar</span>
```

Para um controle mais fino, use classes numéricas do `.sf-text-1/4` até o `.sf-text-12`, ou o [Utilitários `text-N`](/pt-br/guide/utilities/values/#escala-de-espaçamento-da-interface). Cada uma configura o tamanho da fonte e a altura de linha por um passo.

## Escala de tamanhos de fonte

A escala de texto responsiva é executada de `1/4` para `12`. Na desktop ela tem três faixas:

| Gama | Passos | Incremento | Valores de desktop (px) |
|:---|:---|---:|:---|
| Pequeno | `1/4`–`1/2` | 2 px | 10, 12, 14 |
| Regular | `1`–`6` | 4 px | 16, 20 … 36 |
| Grande | `7`–`12` | 8 px | 40, 48 … 80 |

Nos dispositivos móveis, as faixas normal e grande usam metade do incremento do desktop. A diferença é maior nos níveis superiores: `12` mede 48 px em telas móveis e 80 px no desktop. Os três níveis pequenos no celular são 10, 12 e 12 px.

Veja o [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) para o tamanho da fonte e a altura de linha em cada passo em ambos os modos.

O menor nível de texto aceito é `1/4`. As variáveis descontinuadas `--sf-text--size-1/5`, `1/6` e `1/7` não possuem altura de linha nem papel de texto correspondentes. Evite-as em código novo. A data de remoção está em [Nomes de variáveis legados](/pt-br/guide/connection/updating/#nomes-anteriores-de-variáveis).

Nenhum papel de texto usa 13 px. Existe na escala primitiva como `b3`.

## Altura de linha

O texto usa duas famílias de altura de linha:

- **O corpo do texto** usa `--sf-text--height-*`, aproximadamente 1,5 vez o tamanho da fonte.
- **Rábados** use `--sf-title--height-*`, aproximadamente 1,2 vezes o tamanho da fonte.

Arredonde o resultado **para baixo** até um múltiplo de 4 px ou, a partir de 80 px, de 8 px. Há três exceções na altura de linha dos títulos: 18 px para `--sf-title--height-1` no desktop e `--sf-title--height-2` no celular, e 26 px para `--sf-title--height-5` no celular. No nível `6` no desktop, por exemplo, a fonte mede 36 px. Para o corpo do texto, 36 × 1,5 = 54 resulta em 52 px. No título, 36 × 1,2 = 43,2 resulta em 40 px. A altura maior facilita acompanhar o parágrafo. O intervalo menor mantém juntas as duas linhas de um título.

Os títulos comuns e de destaque usam a família `title`. Os rótulos e o corpo do texto usam `text`. Uma classe numérica `text-N` usa por padrão a altura de linha do corpo do texto. Acrescente `.heading` para escolher a altura de linha de um título, mantendo o tamanho da fonte:

```html
<div class="text-6 heading">Texto grande em duas linhas</div>
```

[Utilitários de altura de linha](/pt-br/utilities/typography/line-height/) também fornece valores sem unidade: `line-none` (1), `line-tight` (1.25), `line-snug` (1.375), `line-normal` (1.5), `line-relaxed` (1.625) e `line-loose` (2).

## Diferenças entre rótulos e texto corrido

Rótulos e corpo do texto podem ter o mesmo tamanho de fonte. Escolha o papel conforme o comportamento:

| Comportamento | `body` | `label` |
|:---|:---|:---|
| Cresce em telas largas | Sim | Não |
| Inclui uma margem inferior do parágrafo | Sim | Não |

O corpo do texto cresce com a área de leitura e inclui a margem antes do próximo parágrafo. O rótulo permanece associado ao seu controle. Nos dois modos, `small` usa 10/12 px, `medium` usa 12/16 px e `large` usa 14/20 px (fonte/altura de linha). Por comparação, `.sf-body-small` usa 12/16 px em telas estreitas e 14/20 px nas largas.

- Use um papel de corpo do texto quando o tamanho precisar crescer com a largura da área de visualização.

## Famílias e pesos de fonte

Defina o corpo, a direção e a exibição das fontes com `--sf-text--family`, `--sf-heading--family`, e `--sf-display--family`. Todos os três padrão para **Inter Variável** com a mesma pilha de reposição:

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

Os arquivos de fonte acompanham o framework. O navegador os carrega diretamente da distribuição. Os arquivos são separados por sistema de escrita por meio de `unicode-range`, e apenas os subconjuntos necessários aos caracteres da página são baixados.

Antes do carregamento de Inter, o navegador usa `Inter Fallback`, uma variante local de Arial com métricas ajustadas. Usa Arial normal para os pesos de 100 a 549 e Arial Bold de 550 a 1000, preservando a ênfase. Inter usa `font-display: optional`. Na primeira visita, a página pode manter a fonte substituta sem deslocar o layout caso a fonte chegue tarde. Nas visitas seguintes, a cópia de Inter em cache pode ser usada imediatamente. O projeto dispensa a reserva de altura e o pré-carregamento da fonte.

Use estes tokens de peso de fonte:

| Toque | Peso | Toque | Peso |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

Os utilitários e elementos básicos também têm nomes abreviados: `--sf-font-weight-light` (300), `--sf-font-weight-regular` (400), `--sf-font-weight-medium` (500) e `--sf-font-weight-bold` (700). Os pesos padrão são 400 para o corpo do texto, 700 para títulos e 300 para títulos de destaque. Os componentes usam 400 ou 500 em rótulos, botões e campos, e 600 ou 700 nos elementos selecionados. Títulos grandes `sf-display-*` usam 300. Disponibilize os pesos 300, 400, 500, 600 e 700 ou use um eixo de peso variável. Quando falta um peso, o navegador o sintetiza a partir da variante mais próxima, o que altera a aparência. As pilhas de fontes do sistema são `--sf-mono`, `--sf-sans` e `--sf-serif`. Para código, usa-se `--sf-mono`.

A fonte Inter incluída cobre o alfabeto latino e suas extensões, o cirílico, o grego e o vietnamita. Para árabe, hebraico e sistemas de escrita asiáticos fora desse conjunto, o navegador escolhe uma fonte do sistema. Forneça uma fonte do projeto se a página exigir uma fonte específica.

Campos, botões, listas e outros componentes, incluindo componentes inteligentes, todos leem `--sf-text--family`. Alterando essa variável também atualiza os controles.

Para substituir a fonte do projeto, sobrepor as variáveis família e peso. Os papéis, comportamento responsivo e espaçamento permanecem intactos. Este exemplo carrega uma fonte do projeto e a aplica a todas as três famílias:

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

As declarações Inter `@font-face` permanecem no `core.css`. O navegador baixa um arquivo de fonte somente quando o texto da página o usa. Se nenhuma família seleciona Inter, o navegador pula seus arquivos.

Para manter Inter e acrescentar um sistema de escrita que ela não cobre, coloque uma fonte compatível logo depois de Inter na lista. O navegador escolhe a fonte para cada caractere. No exemplo, o latim e o cirílico continuam usando Inter, e o árabe usa a segunda fonte:

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

Veja o [Texto padrão](/pt-br/guide/size-and-type/default-text/) para as variáveis lidas por texto não classificado e os estilos padrão para parágrafos, listas e títulos.

## Comprimento da linha

A escala de largura de leitura usa contagens aproximadas de caracteres: `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80` e `-96`. A largura nominal de um caractere (`--sf-measure--char`) corresponde à metade do tamanho da fonte do corpo. Cada nível contém N dessas unidades. Com fonte de 16 px, as larguras são 160, 224, 288, 352, 416, 512, 640 e 768 px. Elas acompanham o texto em regiões compactas, em celulares e quando o usuário altera a fonte do navegador, mantendo aproximadamente a mesma quantidade de caracteres por linha.

| Nível | Usar |
|:---|:---|
| `--sf-measure-20` | Menu mais estreito ou valor curto, como data, número ou código |
| `--sf-measure-28` | Valor de comprimento médio, como um nome ou número de telefone |
| `--sf-measure-36` | Menu mais largo |
| `--sf-measure-44` | Lista suspensa, painel, formulário, dica, texto de ajuda, rótulo, painel de tamanho `1/2` ou valor longo, como caminho, e-mail ou endereço |
| `--sf-measure-52` | Amplo formulário pop-up, janela de confirmação, área de notificação ou painel de tamanho `1` |
| `--sf-measure-64` | Tamanho painel `2` ou chat mensagem de boas-vindas |
| `--sf-measure-80` | Formar diálogo ou coluna de leitura |
| `--sf-measure-96` | Ampla janela ou coluna de leitura |

Limite a largura de uma coluna de leitura com `measure-narrow`, `measure` ou `measure-wide` (52, 80 ou 96 caracteres). Veja [Comprimento da linha](/pt-br/utilities/typography/text-max-width/). Use [`w-measure-*` ou `max-w-measure-*`](/pt-br/utilities/sizes/width/) para escolher qualquer nível. A largura do campo acompanha o valor esperado: `short` tem 20 caracteres, `medium` tem 28 e `long` tem 44. Veja [Larguras dos campos de texto](/pt-br/components/forms/inputs/#largura).

## Links

Links de texto sem classes usam `--sf-link`. Os estados sob o ponteiro, ativo e visitado usam `--sf-link-hover`, `--sf-link-active` e `--sf-link-visited`. Veja [Papéis de cor do utilitário](/pt-br/guide/colour/colour-roles/#papéis-de-cor-nos-utilitários). O sublinhado é afastado do texto em `--sf-a3`. Para a navegação por teclado, os links conservam [contorno do foco](/pt-br/guide/size-and-type/focus/).

## Nomes das variáveis

Os nomes da escala de texto base usam um hífen duplo: `--sf-text--size-*`, `--sf-text--height-*`, e `--sf-title--height-*`. Use estes formulários no seu código.

## Veja também

- [Papéis de cor do utilitário](/pt-br/guide/colour/colour-roles/#papéis-de-cor-nos-utilitários) — cores de ligação e foco.
- [Fluxo de texto](/pt-br/guide/size-and-type/spacing/#fluxo-de-texto) — espaçamento no texto em execução.
- [Escala de interface](/pt-br/guide/utilities/values/#escala-de-espaçamento-da-interface) — os utilitários `text-N`.
- [Texto padrão](/pt-br/guide/size-and-type/default-text/) — Estilos Core para texto não classificado.
- [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) — tamanho da fonte e altura de linha em cada passo.
