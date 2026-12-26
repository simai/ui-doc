---
title: "Aparência"
description: "Escolha entre configuração, template e novo componente. Use variáveis CSS públicas para estilizar estados no tema, na composição ou na parte."
---

# Aparência

A personalização depende do que precisa mudar. Veja como escolher a abordagem, quais variáveis CSS podem ser definidas pela página, como os estados aparecem no elemento hospedeiro e como as variáveis chegam às partes de uma composição.

## Configurações, templates e novos componentes

| O que muda | O que usar |
|:---|:---|
| Cor, tamanho, densidade, raio de canto ou ícone | A **configurando** no modelo existente |
| A disposição das mesmas partes ou dos componentes que as renderizaram, com a mesma interface | Um **template** |
| A interface ou a porta hospedeira | Um **novo componente** nomeado para seu propósito |

Os modelos de nome para o seu layout, tais como `rows`, `cards` ou `rail`. Mantenha os nomes dos produtos fora dos nomes dos modelos. O exemplo usa o `sf-record-list` como uma rótulo ilustrativa. A distribuição não inclui-o.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## O que a página pode estilizar

O componente declara quais aspectos de sua aparência uma página pode personalizar:

- `css-variables` é **required**. Declare 5-10 variáveis públicas, cada uma com seu tipo e o estado que estilo.
- O `parts` é opcional. Ele lista as classes CSS que a página pode alvo. Os componentes renderizar no DOM de luz, por isso as páginas alvom estas partes com seletores de classes em vez de `::part`.

O componente `sf-switch` incorporado declara:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

Outras classes são internas ao componente. Uma mudança de modelo pode quebrar os estilos de página que os alvo.

## Uma variável para cada estado

- Dê a cada estado visível a página pode recolorar sua própria variável pública, como o `--sf-switch-checked-background-color`.
- Na regra de estilo do estado, leia a variável pública e use o token de papel como seu relevo:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- Reflete qualquer estado que determine a aparência no elemento hospedeiro e declare-o em `host-states`. Veja [Marcação e templates](/pt-br/guide/smart-components/markup/).
- Quando o código lê uma variável `--sf-<tag>-<name>` com um retalho, declare a variável no `css-variables`. A validação rejeita as variáveis não declaradas usadas desta forma.

## Prioridade das variáveis

Você pode definir uma variável em quatro níveis: tema, montagem externa, montagem aninhada e parte individual. O valor mais próximo tem prioridade. Um valor definido em uma parte não afeta um irmão com a mesma rótulo.

```css
/* tema inteiro */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* uma composição */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* uma parte da composição, escolhida pelo papel */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## Expor variáveis por meio da composição

Uma montagem declara quais variáveis das suas partes estão disponíveis na página. Defina-as no elemento host do conjunto ou alveje uma parte pelo seu papel, por exemplo `[data-sf-role=gift]`. Uma camada renderizada através de um portal transporta os valores calculados das variáveis declaradas do host com ele.

## Veja também

- O [Marcação e templates](/pt-br/guide/smart-components/markup/) descreve como o marcado expõe o estado.
- [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/) explica por que um nome de rótulo omite a aparência.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) cobre camadas reproduzidas através de portais.
