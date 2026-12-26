---
title: "Consumo do plano"
description: "Mostrar os limites de armazenamento, local e usuário em um cartão de plano, em uma linha de configurações ou menu do usuário, ou em uma célula de tabela."
---

# Consumo do plano

Um plano pode incluir cinco sites, dez gigabytes ou vinte usuários. Mostre quanto já foi usado e quanto resta. Avise antes que o limite seja atingido e indique o próximo passo. Use um medidor (`meter`): o consumo representa uma fração de um limite, sem avançar por si só até uma conclusão.

## Exemplo

Mova o controle deslizante usado Storage. Em 80% a barra e o número mudam para aviso, e em 95% eles mudam para erro. A linha abaixo do cartão mostra quanto espaço resta. Veja a guia JavaScript para o código.

:::example {id="recipes/quota-usage/overview" label="Plano de negócios" preview=sandbox}
:::

## Quando usar

| Cenário | Use |
|:---|:---|
| Utilização num plano ou página de armazenamento | Cartão com `sf-progress-bar meter text-position="top"` e uma linha abaixo da barra mostrando as unidades |
| Uso em uma linha de configurações, menu do usuário, linha de lista ou célula da tabela | Inline: `sf-progress-bar meter inline` |
| Limite de contagem, como “3 de 5 sites” | Use um bar e mostre “3 de 5” ao lado dele. |
| Sem limite | Mostrar apenas o valor, como “12 sites · ilimitado”. |
| O progresso aumenta automaticamente à medida que o trabalho avança | [Operação demorada](/pt-br/recipes/progress/long-job/) |
| Nível ou classificação, como “4 de 5” | [Escala de progresso segmentada](/pt-br/components/feedback/progress-scale/) Em vez de um bar |

## Uso em linha

Em uma linha de configurações, menu do usuário ou tabela, coloque o medidor no final da linha (`inline`). A faixa é 64 px de largura e 4 px de espessura, com “72%” sempre visível antes. O número fica fora da largura da faixa para que as barras se alinhem em uma coluna. Em um limite, tanto o número quanto a barra tomam a cor do status. Coloque o nome e as unidades no início. Em espaços apertados, reduza o nome e preserve a largura da faixa.

:::example {id="recipes/quota-usage/rows" label="Configurações de linha, menu do usuário e tabela de sites" preview=sandbox}
:::

## Mensagens

| Localização | Use | Evite |
|:---|:---|:---|
| Percentagem | “72 %” com um espaço não-quebra | “72%” |
| Unidades | “7.4 de 10 GB” ou “3 de 5” abaixo da barra ou na linha | 74% sozinho |
| Perto do limite | Mostrar o que resta: “1.4 GB grátis” | “Aviso!” ou “Limite quase excedido” |
| Limite atingido | Explique o que deixa de funcionar: “Armazenamento completo: novos arquivos não podem ser salvos”. | “Erro de Quota” |
| Botão | “Aumentar o armazenamento” ou “Alterar plano” | “Comprar” ou “Saiba mais” |

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Uso em um cartão | [Barra de progresso](/pt-br/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label`, e `value-text` com unidades |
| Uso em linha | [Barra de progresso](/pt-br/smart/feedback/progress-bar/) | `meter`, `inline`. Defina a largura da faixa com `--sf-progress-bar-track-size`. |
| Lim limiares | [Barra de progresso](/pt-br/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| linha do menu | [Lista item](/pt-br/smart/content/list-item/) | Bar em `trailing` slot |
| Quadro | [Tabelas](/pt-br/utilities/tables/) | `table` classe |
| Botão de ação do plano | [Botão](/pt-br/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## Acessibilidade

- `meter` Expõe um papel de medidor por uma fração de um limite.
- Use `value-text` como “74%, 7,4 de 10 GB” para que os leitores de tela anunciem tanto a porcentagem quanto as unidades. Dê à barra um `label`. Em uma tabela, identifique o site e a coluna.
- Sempre mostre o número e adicione texto como “1.4 GB grátis” ou “Armazenamento completo” abaixo da barra.
- Mantenha o medidor fora da ordem de foco. Evite anunciar todas as mudanças.

## Boas práticas

- **Par unidades com percentagens.** Adicione “7.4 de 10 GB” para que os usuários possam interpretar “74%”.
- **Defina os limiares na página e deixe a barra aplicar as cores do status.**Usar `warning-at` e `error-at` para avaliar o uso.
- **Omita a barra para planos ilimitados.** Um metro mostrando 0% seria deturpar o uso.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Consumo do plano.
Regras:
1. Para consumo em relação a um limite, use sf-progress-bar meter com o papel meter. Informe a porcentagem em value, o nome em label e uma descrição como “74%, 7,4 de 10 GB” em value-text.
2. Use warning-at="80" e error-at="95". Deixe o componente escolher as cores de status.
3. Em cartões, use text-position="top" e mostre as unidades abaixo da barra, por exemplo, “7,4 de 10 GB · 2,6 GB livres”.
4. Em uma linha de configurações, menu do usuário (sf-list-item slot="trailing") ou célula de tabela, use inline com uma trilha de 64 × 4 e o número antes dela. Omita text-position.
5. Em planos ilimitados, apresente a contagem em texto e omita a barra. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="Armazenamento" value-text="74%, 7,4 de 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>Armazenamento</span><span class="text-1/2 color-on-surface-variant">7,4 de 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="Armazenamento" value-text="74%, 7,4 de 10 GB"></sf-progress-bar>
</div>
```

## Veja também

- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) para variantes de barras.
- [Operação demorada](/pt-br/recipes/progress/long-job/) para o progresso que avança à medida que o trabalho prossegue.
