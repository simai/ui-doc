---
title: "Variação"
description: "Mostre o valor anterior e o novo valor de um campo em uma frase, em uma lista ou em dois blocos expansíveis para textos longos."
---

# Variação

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

Mostre o valor anterior e o novo valor de um campo, como “Separado → Enviado para entrega”. O valor anterior usa uma cor discreta. O novo aparece em seminegrito na cor normal do texto. O componente usa texto simples para evitar o excesso de selos e a impressão de erro ou exclusão que um texto riscado pode causar. Valores ausentes aparecem como “vazio”. Use-o em eventos de uma linha do tempo, na coluna de alterações de um registro, em notificações ou no histórico de versões.

## Exemplo

:::example {id="smart-components/change/overview" label="Em uma frase e em uma lista" preview=sandbox}
:::

## Marcação

Para um campo, defina os valores com `before` e `after` e o nome do campo com `label`:

```html
<p>Ana Braga alterou o status
  <sf-change label="Status" before="Separado" after="Enviado para entrega"></sf-change></p>
```

Para vários campos em uma atualização, passe uma lista de objetos `{label, before, after}` no `changes`, como JSON no atributo ou como array na propriedade. Números são exibidos como texto. `null` e strings vazias são exibidas como “vazia”.

```html
<sf-change layout="list"
  changes='[{"label":"Peso","before":"4,2 kg","after":"4,6 kg"},
            {"label":"Depósito","before":"Moscou-Norte","after":"Moscou-Sul"}]'></sf-change>
```

Quando não há nada para exibir, o componente renderiza nada e define `data-empty`.

## Variantes

### Na linha de texto

`layout` • padrão `inline` • [referência](#atributos)

`inline` coloca o par em uma frase. A seta permanece com a primeira palavra do novo valor. Valores curtos, como “4,6 kg”, um número de telefone ou um nome, permanecem juntos. Textos mais longos são quebrados dentro da largura disponível. Adicione `show-label` para exibir o nome do campo (“Atribuído: …”) em uma célula de tabela ou notificação. Omita se a frase já nomeia o campo.

:::example {id="smart-components/change/inline" label="Em uma frase e com rótulo do campo" preview=sandbox}
:::

### Lista

`layout` • padrão `inline` • [referência](#atributos)

Use `list` para vários campos em uma atualização. Os rótulos compartilham uma coluna dimensionada para o nome mais longo, com pares de valores ao lado. Abaixo de 24rem, cada rótulo move acima do seu par.

:::example {id="smart-components/change/list" label="Quatro campos em uma atualização" preview=sandbox}
:::

### Texto longo

`reveal` • padrão `auto` • [referência](#atributos)

Se um valor ultrapassar 80 caracteres, um botão "Mostrar alterações" expande dois blocos marcados "Antes" e "Depois" no local. "Ocultar alterações" os recolhe. Use `reveal="none"` para manter o par alinhado independentemente do comprimento.

:::example {id="smart-components/change/long" label="Valores expansíveis e valores no texto" preview=sandbox}
:::

## Como usar

### Confirmação de alterações

O [Confirmação de alterações](/pt-br/smart/actions/confirm-change/) utiliza este componente para sua lista de valores anteriores e propostos, dando à mudança pendente a mesma aparência das mudanças concluídas em uma linha do tempo.

:::example {id="smart-components/change-confirm/overview" label="Alteração aguardando confirmação" preview=sandbox}
:::

## Acessibilidade

- A seta é decorativa (`aria-hidden`). Uma palavra visualmente oculta conecta os valores para que o leitor de tela anuncie "Empacotado para Enviado".
- A lista é uma lista de descrição (`dl`), com o rótulo do campo como o termo e o par valor como sua descrição.
- O botão de divulgação informa seu estado com `aria-expanded` e identifica os blocos com `aria-controls`. Os blocos possuem rótulos "Antes" e "Depois".
- Valores vazios são anunciados como “vazios”.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `before` | string | vazio | — | Valor anterior como texto. Um valor vazio é exibido como "vazio". Atributo apenas (C279): `element.before` é um método nativo `ChildNode`. Scripts e ilhas de servidor `data-sf-settings` usam `changes`, mesmo para uma alteração única. Uma ilha pula `before` com aviso no console. |
| `after` | string | vazio | — | Novo valor como texto. Um valor vazio é exibido como "vazio". Atributo apenas (C279): `element.after` é um método nativo `ChildNode`. Scripts e ilhas de servidor `data-sf-settings` usam `changes`, mesmo para uma alteração única. Uma ilha pula `after` com aviso no console. |
| `label` | string | vazio | — | Nome do campo, como “Status”. Inclua `show-label` para exibi-lo antes do par. No `layout="list"`, cada rótulo de mudança é um termo. |
| `show-label` | booleano | não | — | Exiba o nome do campo antes do par, como “Status: ” em uma célula de tabela ou notificação. Omita-o em uma frase que já nomeie o campo. |
| `layout` | string | `inline` | `inline`, `list` | `inline` coloca "Packed → Shipped" dentro de uma frase, mantendo a seta com o novo valor. `list` exibe uma lista de descrição com uma coluna de rótulos e pares de valores adjacentes. Abaixo de 24rem, cada rótulo move acima do seu par. |
| `reveal` | string | `auto` | `auto`, `none` | Com `auto` e `layout="inline"`, valores com mais de 80 caracteres aparecem em dois blocos expandíveis "Antes" e "Depois" sob o botão "Mostrar alterações". O `none` mantém sempre o par em linha. |
| `changes` | lista | `[]` | — | Uma lista de alterações `{label, before, after}` em uma atualização para `layout="list"`. Passe a propriedade, um bloco de JSON renderizado no servidor, ou JSON no `changes`. Números exibem como texto e `null` ou strings vazias como “vazia”. Para `layout="inline"` sem `before` e `after`, a primeira alteração fornece o par. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo mapeia para uma propriedade em camelCase, por exemplo, `icon-start` para `iconStart`, com `template` mapeado para `templateName`. Defina `before` e `after` apenas como atributos. Use a propriedade `changes` do script.

### Métodos

O componente não expõe métodos públicos.

### Eventos

O componente não define eventos próprios. Consulte [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos herdados do elemento base.

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-change>`, contrato `smart.change`, versão `1.2.5` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Sem papel de leitor de tela explícito. Forneça um rótulo ou `aria-label`. Quando valores longos são colapsados, `Tab` atinge "Mostrar alterações". `Enter` ou `Space` exibe ou oculta os valores. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/change` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-change` |

## Veja também

- [Data e hora](/pt-br/smart/content/time/) — quando ocorreu uma alteração.
- [Linha do tempo](/pt-br/smart/content/list-timeline/) — eventos e alterações em ordem cronológica.
- [Confirmação de alterações](/pt-br/smart/actions/confirm-change/) — uma mudança que ainda precisa de aprovação.
