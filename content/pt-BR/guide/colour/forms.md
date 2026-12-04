---
title: "Formulários: fundos e agrupamento"
description: "Escolha a superfície e a aparência dos campos, agrupe campos relacionados e dimensione cada um conforme a resposta esperada."
---

# Formulários: fundos e agrupamento

O formulário usa o fundo da página, do cartão ou do painel lateral onde foi inserido. Delimite os campos com contornos e separe os grupos com títulos e espaçamento. O formulário curto a seguir reúne essas regras.

## Exemplo

:::example {id="guide/colour/forms/page" label="Formulário curto na página"}
:::

Observe os seguintes detalhes:

- O formulário fica logo abaixo do título da página, sem cartão nem fundo próprio ([Onde colocar o formulário](#onde-colocar-o-formulário)).
- Todos os campos têm contorno ([Como escolher a aparência dos campos](#como-escolher-a-aparência-dos-campos)).
- O espaço entre os campos é menor que o espaço antes dos botões. Quando há um único grupo, ele dispensa título ([Espaçamento e grupos](#espaçamento-e-grupos)).
- O campo de código é mais curto que o de nome porque a resposta esperada é menor ([Linhas e larguras](#linhas-e-larguras)).

## Onde colocar o formulário

Coloque formulários curtos com uma só finalidade diretamente na página, por exemplo, para criar um projeto, entrar na conta ou enviar uma solicitação. Um cartão acrescentaria uma borda sem separar o formulário de outro conteúdo.

Em uma página de configurações, cada seção pode ser alterada separadamente. Dê a cada seção um cartão com título próprio. Coloque um único conjunto de botões abaixo do último cartão.

:::example {id="guide/colour/forms/cards" label="Página de configurações com um cartão por seção"}
:::

Painéis laterais e janelas de diálogo já fornecem uma superfície para o formulário. Dentro deles, identifique os grupos com títulos e, se necessário, use uma divisória entre eles.

:::example {id="guide/colour/forms/panel" label="Formulário em um painel lateral"}
:::

Em uma barra lateral cinza ou superfície de fundo cinza, coloque o formulário em um cartão. Consulte [Superfícies](/pt-br/guide/colour/surfaces/) para conhecer os fundos disponíveis.

:::example {id="guide/colour/forms/do-place" label="Exemplos de posicionamento de formulários"}
:::

## Como escolher a aparência dos campos

Campos com contorno são o padrão para formulários. Seu limite permanece visível em fundos brancos, cinza e coloridos.

Reserve os campos preenchidos (`appearance="filled"`) para busca e filtros acima de tabelas ou listas, sobre uma superfície branca como página, cartão ou painel flutuante. Em superfícies cinza ou coloridas, o preenchimento pode se confundir com o fundo.

:::example {id="guide/colour/forms/filter" label="Filtros acima da tabela"}
:::

Use a mesma aparência para todos os campos do formulário.

:::example {id="guide/colour/forms/do-field" label="Escolha da aparência dos campos"}
:::

## Espaçamento e grupos

| Entre | Espaçamento |
|:---|:---|
| Campos de um mesmo grupo | `--sf-space-1` (`gap-1`) |
| Opções de uma pergunta | `--sf-space-1/2` (`gap-1/2`) |
| Título do grupo e primeiro campo | `--sf-space-1` |
| Dois grupos, ou o último grupo e os botões | `--sf-space-3` (`gap-3`) |
| Cartões por seção | `--sf-space-3` (`gap-3`) |

Os tokens se ajustam automaticamente à [densidade](/pt-br/guide/size-and-type/density/). Dê títulos aos grupos quando houver mais de um e não os envolva em bordas. Para uma pergunta com vários controles, como botões de opção, caixas de seleção ou partes de uma data ou endereço, use `fieldset` sem borda e coloque a pergunta em `legend`. Use divisórias entre grupos apenas junto aos títulos e dentro de um painel lateral, janela de diálogo ou cartão único.

:::example {id="guide/colour/forms/do-groups" label="Agrupamento de campos"}
:::

## Linhas e larguras

Coloque campos lado a lado apenas quando formarem uma única resposta, como nome e sobrenome, cidade e CEP ou início e fim de um intervalo. Use a largura para indicar o tamanho esperado da resposta. Para CEP ou código, use um campo curto (`w-e6`, 8rem); para telefone ou data, um médio (`w-f6`, 16rem); para nome, e-mail ou endereço, a coluna inteira. Limite a coluna do formulário a `max-w-h0` (40rem). Defina a largura no elemento que envolve o campo, por exemplo, `<div class="w-e6"><sf-input …></sf-input></div>`. Coloque os rótulos acima dos campos para facilitar a leitura em coluna e mantê-los na mesma posição no celular.

:::example {id="guide/colour/forms/widths" label="Linhas e larguras dos campos"}
:::

:::example {id="guide/colour/forms/do-widths" label="Organização de campos em linhas"}
:::

Em celulares, reorganize as linhas em uma só coluna. Mantenha os rótulos acima dos campos, preserve o espaçamento interno dos cartões e deixe os botões no fim do formulário.

## Como conferir o formulário

- **Posição.** Use como fundo a própria página, o cartão da seção ou o painel lateral. Em uma superfície cinza, coloque o formulário em um cartão. [Onde colocar o formulário](#onde-colocar-o-formulário)
- **Campos.** Use contornos de forma consistente. Reserve os campos preenchidos para busca e filtros acima de uma tabela ou lista. [Como escolher a aparência dos campos](#como-escolher-a-aparência-dos-campos)
- **Espaçamento.** Use `gap-1` entre os campos e `gap-3` entre grupos e antes dos botões. [Espaçamento e grupos](#espaçamento-e-grupos)
- **Grupos.** Se houver vários grupos, identifique-os por títulos e dispense as bordas. Para uma pergunta com várias opções, use `fieldset` sem borda. [Espaçamento e grupos](#espaçamento-e-grupos)
- **Largura.** Ajuste a largura ao tamanho esperado da resposta, limite a coluna a 40rem e coloque na mesma linha apenas partes da mesma resposta. [Linhas e larguras](#linhas-e-larguras)
- **Celulares.** Use uma coluna, com os rótulos acima dos campos e os botões no fim. [Linhas e larguras](#linhas-e-larguras)

## Veja também

- [Formulário de configurações](/pt-br/recipes/edit/settings-form/) — receita de uma página de configurações.
- [Superfícies](/pt-br/guide/colour/surfaces/) — papéis de fundo.
- [Campo de texto](/pt-br/smart/forms/inputs/) — aparências disponíveis para os campos.
- [Cartão](/pt-br/components/content/card/)
