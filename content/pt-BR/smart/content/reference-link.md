---
title: "Link de referência"
description: "Abra um endereço e mostre junto ao link uma referência curta, como caminho, fonte ou seção."
---

# Link de referência

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

O link de referência exibe um caminho, uma fonte ou o número de um documento ao lado de um link funcional. Use-o quando o leitor precisar conhecer o contexto do destino. Um link simples no texto ou uma ação sem destino dispensa esse componente.

O elemento usa as classes de [link de referência](/pt-br/components/content/reference-link/), disponíveis também em marcação estática sem JavaScript.

## Exemplo

:::example {id="smart-components/reference-link/overview" label="Cartão e link sem borda"}
:::

## Marcação

Forneça um rótulo e um destino:

```html
<sf-reference-link label="Guia" text="ui.simai.io/pt-br/guide/" href="https://ui.simai.io/pt-br/guide/"></sf-reference-link>
```

O `label` fornece o texto visível do link. Nomeie o destino. Utilize o `text` para detalhes de suporte, como um caminho, domínio ou número de seção. Um link funcional exige o `href`. Sem ele, o rótulo aparece como texto comum. Utilize os slots `label` e `text` para fornecer marcação para cada parte.

`target` define a janela de destino e o padrão é `_self`. Quando o destino é outra janela, o componente adiciona `rel="noopener noreferrer"` automaticamente. Com `target="_blank"`, um ícone de nova aba aparece após o rótulo, e as palavras "(abre em uma nova aba)" no idioma da página são adicionadas ao nome acessível.

## Variantes

### Sem borda

`appearance` • padrão `card` • [referência](#atributos)

O `appearance` define a variante:

- O `card` dá ao link seu próprio borda, fundo e preenchimento (padrão).
- O `plain` exibe um link com largura igual ao seu texto. Use-o dentro de um contêiner existente, como um campo de cartão de registro ou célula de tabela.

:::example {id="smart-components/reference-link/plain" label="Variantes em cartão e simples"}
:::

### Ícone

`icon` • padrão `arrow_forward` • [referência](#atributos)

O `icon` define um símbolo líder, com valor padrão o `arrow_forward` de seta. Defina `icon=""` para omiti-lo, por exemplo quando o link já está ao lado de uma etiqueta.

:::example {id="smart-components/reference-link/icon" label="Ícone"}
:::

### Tamanho

`size` • [referência](#atributos)

`size` (`1/2`, `1`, `2`) corresponde à altura dos controles de formulário adjacentes.

:::example {id="smart-components/reference-link/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Ajuste à altura da linha

`line` • [referência](#atributos)

`line` (`1/2`, `1`, `2`) alinha um link sem borda com uma linha de texto desse tamanho. Use-o em células de tabela para preservar a altura da linha.

:::example {id="smart-components/reference-link/line" label="Link alinhado ao texto"}
:::

## Estados

### Desativado

`disabled`, `href` • [referência](#atributos)

O `disabled` exibe o rótulo como texto, remove-o da ordem de foco e suprime cliques. Omita o `href` quando o link não tiver destino.

:::example {id="smart-components/reference-link/state-disabled" label="Link desativado sem URL"}
:::

## Comportamento

### Clique

`onClick(handler)` inscreve um manipulador no evento `click` comum; o componente não tem eventos próprios. Clique no link: o manipulador do exemplo cancela a navegação e grava o endereço no registro.

:::example {id="smart-components/reference-link/click" label="Manipulador de clique" preview=sandbox log_console=true log_open=false}
:::

## Acessibilidade

- `label` nomeia o link. O suporte a `text` é adjacente e está fora do seu nome. Se for essencial para compreender o link, defina um `aria-label` que transmite ambos.
- Um link que abre em nova aba (`target="_blank"`) informa isso sozinho: as palavras "(abre em uma nova aba)" são adicionadas ao seu nome.
- O ícone é decorativo e oculto para leitores de tela.
- O `Tab` foca o link uma vez. O `Enter` o segue. Links desabilitados têm o `aria-disabled="true"` e permanecem fora da ordem `Tab`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `appearance` | string | `card` | `card`, `inline`, `plain` | card é o referencial como sua própria caixa: frame, preenchimento e padding, o nome em até duas linhas, sublinhado sob o ponteiro e em foco. inline é um link em texto contínuo (C147): flui e se adapta ao parágrafo, ocupa o tamanho do texto ao redor e sempre está sublinhado; o ícone do tipo (ícone, nenhum por padrão) e o número do registro (texto) em tinta calma acompanham o nome. plain é o link sozinho em uma linha, ocupando a largura do texto, para uma referência dentro de algo que já é uma caixa — um campo do registro, uma célula de tabela — sublinhado sob o ponteiro; com linha ou tamanho, mantém uma linha e termina com três pontos. |
| `copy` | booleano | não | — | Cartão apenas. O ícone de "Copiar link" no final copia a URL completa usando o mecanismo `data-sf-copy` do componente de cópia (C48). Desativado por padrão. |
| `disabled` | booleano | não | — | Representar uma referência não disponível e não focalizada sem navegação. |
| `href` | string | vazio | — | Destino de navegação real. Necessário para uma referência ativada. |
| `icon` | string | `arrow_forward` | — | O ícone do tipo antes do nome. Ausente: a seta em um cartão, um tamanho ou em uma linha, nenhuma no texto (inline); vazio: nenhum ícone |
| `label` | string | vazio | — | rótulo de link visível orientado para destino. |
| `line` | string | vazio | vazio, `1/2`, `1`, `2` | Toma a linha de texto deste tamanho do formulário como um link sem o cartão, para uma célula de tabela, para que a linha mantenha a sua altura de controle. |
| `size` | string | vazio | vazio, `1/2`, `1`, `2` | Tamanho do formulário: a referência torna-se um controle desse tamanho, para uma linha de campos ou uma célula da tabela. Vazio mantém o espaçamento do cartão. |
| `state` | string | vazio | vazio, `missing`, `forbidden` | `missing` marca um destino removido e `forbidden` marca um que o usuário não pode acessar. O componente impede a navegação e exibe texto em tom neutro, um ícone de link quebrado e uma razão localizada após o nome (“removido” ou “acesso negado”). Vazios deixam o link ativo. |
| `target` | string | `_self` | — | Alvo de navegação no navegador. O `_blank` adiciona o `arrow_outward` após o rótulo e uma versão localizada de “(abre em uma nova aba)” ao nome acessível. |
| `text` | string | vazio | — | Rota compacta, fonte ou número mostrado ao lado da etiqueta: no fim de um cartão ou linha, após o nome em uma tinta silenciosa no texto (número de registro). |
| `aria-label` | string | vazio | — | Nome acessível do link no lugar do seu rótulo visível, para um rótulo que precisa de mais palavras fora de contexto. Vazio: o rótulo o nomeia. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `onClick(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte de clique no hospedeiro. |

### Eventos

O componente não define eventos próprios. Consulte [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos herdados do elemento base.

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-reference-link>`, contrato `smart.reference-link`, versão `1.3.6` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como um link. Forneça uma etiqueta ou `aria-label`. Teclado: `Tab`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## Veja também

- [Link de referência baseado em classes](/pt-br/components/content/reference-link/) — o mesmo link em HTML estático.
