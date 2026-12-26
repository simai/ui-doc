---
title: "Seleção com cartões"
description: "Selecione uma ou mais opções com um preço, prazo de entrega ou descrição, como envio, pagamento, planos, módulos ou modelos."
---

# Seleção com cartões

Use cartões quando cada opção precisa de contexto: entrega, pagamento, plano, modelo de site ou módulo a instalar. Coloque preço, prazo ou explicação junto ao nome e permita selecionar a opção clicando em qualquer ponto do cartão.

## Exemplo

Experimente fazer o checkout em uma loja de bombas. Selecione um método de envio para atualizar o total abaixo. Selecione Colocar ordem sem escolher um método de pagamento para ver o erro e mover o foco para o grupo.

:::example {id="recipes/choice-cards/overview" label="Envio e pagamento" preview=sandbox log="change" log_console=true log_open=false}
:::

## Quando usar

| Se | Layout |
|:---|:---|
| Duas a seis opções, cada uma com uma descrição, preço ou estimativa de tempo | Linhas com `layout="list"`: uma fronteira, separadores entre linhas e um indicador de rádio no início. Adequado para envio e pagamento. |
| Compare duas a quatro ofertas | Azulejos com `layout="tile"`: um indicador de rádio no canto superior direito e um preço abaixo de um divisor. Adequado para planos e módulos. |
| Escolha por aparência | Use `layout="picture"` com uma imagem de ponta a ponta e um rótulo abaixo, por exemplo, para modelos de site. |
| Permitir várias seleções | Use `multiple` para exibir caixas de seleção dentro dos cartões. |
| Mais de seis opções | Exiba os primeiros seis e um botão “Mostrar todos N” abaixo. |
| Opções curtas sem explicação | Use [botões de rádio](/pt-br/smart/forms/radio/), a [controle segmentado](/pt-br/smart/actions/segmented/)ou a [dropdown](/pt-br/smart/navigation/dropdown/). |

## Variações

### Azulejos e imagens

Use azulejos com o preço abaixo de um divisor para planos. Use fotos para modelos de site.

:::example {id="recipes/choice-cards/variants" label="Plano e modelo" preview=sandbox log="change" log_console=true log_open=false}
:::

### Muitas opções

O instalador Larena oferece nove módulos. Ele mostra os primeiros seis e um botão “Mostrar todos os 9”. Um módulo selecionado permanece visível mesmo que de outra forma estaria escondido.

:::example {id="recipes/choice-cards/variants-2" label="Módulos" preview=sandbox log="change" log_console=true log_open=false}
:::

## Estados

:::example {id="recipes/choice-cards/states" label="Estados de seleção" preview=sandbox}
:::

## No celular

Abra os exemplos na largura do telefone. As linhas da lista permanecem linhas, os azulejos empilham verticalmente e os cartões de imagem se transformam em linhas com a imagem à esquerda e o rótulo à direita.

## Densidade

A loja usa densidade regular. O instalador Larena e a área de administração usam densidade compacta, com preenchimento e texto um passo menor.

:::example {id="recipes/choice-cards/density" label="Densidade regular e compacta" preview=sandbox}
:::

## Textos da interface

- Dê ao grupo um rótulo que nomeie a escolha: “Envio”, “Pagamento” ou “Plano”.
- Mantenha os nomes das opções curtos. Use a descrição para distingui-los: “Mais de 2.000 locais de coleta. Realizado por 7 dias.”
- Mostre o preço e o prazo em campos separados na extremidade: “R$ 150,00”, “1–2 dias.” Escreva “Gratuito” para uma opção gratuita.
- Explique por que uma opção não está disponível: “Temporariamente indisponível para bombas com mais de 20 kg”.
- Indique a próxima ação em um erro: “Escolha um método de pagamento”.
- Inclua o número de opções no rótulo do botão: “Mostrar todos os 9”.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Grupo | [Cartões de seleção](/pt-br/smart/forms/input-choice/) | Lugar `label` acima dos cartões. Escolha `list`, `tile`, ou `picture` E `layout`. Defina `multiple` permitir várias seleções. |
| Cartão | [Cartões de seleção](/pt-br/smart/forms/input-choice/) | Uma entrada de `items`: `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image`, `disabled`. |
| Sugestão e erro | [Cartões de seleção](/pt-br/smart/forms/input-choice/) | `hint`, `required`, `invalid`, e `error-message` |
| Mostrar tudo | [Botão](/pt-br/smart/actions/buttons/) | Use `appearance="ghost"` e `scheme="on-surface"` A página mostra os primeiros seis e quaisquer cartões selecionados. |
| Sem opções | [Alerta](/pt-br/smart/feedback/alert/) | Use `status="warning"` e explicar a razão e a próxima ação. |
| Carregando | [Esqueleto](/pt-br/smart/feedback/skeleton/) | Combine as dimensões da linha. |

## Acessibilidade

Navegação pelo teclado:

1. A guia entra no grupo no cartão selecionado ou no primeiro cartão se nenhum estiver selecionado. As teclas de seta se movem e selecionam, pulando as opções desativadas.
2. Em `multiple` Modo, cada cartão é uma parada de tabulação. Espaço alterna seleção.
3. “Mostrar todos os 9” é um botão regular. Após a ativação, o foco se move para o primeiro cartão recém-descoberto.
4. Submeter sem um método de pagamento concentra o grupo e anuncia o erro como sua descrição.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Grupo | “Envio, grupo, prazos de entrega começam no pagamento” | `label`, `hint` |
| Cartão | “Ponto de retirada, melhor custo-benefício, R$ 150,00, 1–2 dias, selecionados” | `label`, `badge`, `price`, `term` |
| Cartão com deficiência | “Comida e atendimento atencioso, mas...” | `disabled`, `caption` |

## Boas práticas

:::example {id="recipes/choice-cards/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Faça com que o cartão inteiro seja clicável.** Dê aos usuários ponteiros e toque um alvo maior do que o indicador de rádio.
- ** Mostrar a seleção com uma borda, um preenchimento de luz e o indicador de rádio.** Manter o indicador visível ao lado do preenchimento.
- **Limite o conjunto inicial a seis cartões.** “Mostrar todos N” mantém uma longa lista de opções de sobrecarregar o formulário.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Seleção com cartões, versão ui-1ed6b6c9a040.
Regras:
1. Em opções com descrição, preço ou prazo, use sf-input-choice com label. Use layout="list" para entrega e pagamento, layout="tile" para planos e módulos e layout="picture" para escolhas visuais. Habilite multiple quando mais de uma opção puder ser selecionada.
2. Cada cartão é uma entrada de items com value, label, caption, price, term, badge, icon, image e disabled. Explique em caption por que uma opção foi desabilitada.
3. Marque os grupos obrigatórios com required. Em caso de erro, defina invalid e error-message e foque o grupo.
4. Com mais de seis opções, mostre as seis primeiras e todas as já selecionadas. Acrescente sf-button appearance="ghost" scheme="on-surface" com “Mostrar todas (N)”. Após ativá-lo, foque o primeiro cartão recém-exibido.
5. Sem opções, explique o motivo e o próximo passo em sf-alert status="warning". Durante o carregamento, reserve as dimensões das linhas com sf-skeleton.
6. Para opções curtas, sem explicação, use sf-radio, sf-segmented ou sf-dropdown. -->
<sf-input-choice name="delivery" label="Entrega" layout="list" value="pickup" hint="O prazo de entrega começa quando o pagamento é recebido." items='[
  {"value":"courier","label":"Entrega de correio","caption":"Escolha uma janela de entrega. Ligaremos uma hora antes da chegada.","price":"R$ 350,00","term":"2–3 dias"},
  {"value":"pickup","label":"Local de pickup","caption":"Mais de 2.000 locais, com coleta de sete dias","price":"R$ 150,00","term":"1–2 dias","badge":"Melhor custo-benefício"},
  {"value":"post","label":"Post russo","caption":"Indisponível temporariamente para bombas com mais de 20 kg","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="Pagamento" layout="list" required error-message="Escolha um método de pagamento." items='[
  {"value":"card","label":"Pagar online com cartão","caption":"Elo, Visa, Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"Sistema de Pagamentos Mais Rápido","caption":"Digitalize o código QR no seu aplicativo bancário","icon":"qr_code_2"}]'></sf-input-choice>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Lojas Larena e Bitrix | Checkout: envio e pagamento |
| instalador Larena | Modelo de site e módulos |
| simai.io portal | Plano |

## Observações de implementação

A página fornece o esqueleto de carregamento para cartões de escolha porque o campo não tem nenhum dos seus próprios. Ele também implementa o limite de seis cartas e “Mostrar tudo N.”

## Veja também

- [Cartões de seleção](/pt-br/smart/forms/input-choice/) — todas as configurações
- [Botões de rádio](/pt-br/smart/forms/radio/) — Opções curtas sem descrições
- [Formulário de configurações](/pt-br/recipes/edit/settings-form/) — escolhas dentro de uma forma maior
