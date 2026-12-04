---
title: "Ícones"
description: "Exiba ícones do Material Symbols. O Loader do Framework carrega apenas os símbolos necessários."
---

# Ícones

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Exiba um símbolo do Material Symbols pelo nome e carregue apenas os glifos necessários. Defina o tamanho, a família, o preenchimento e a espessura com atributos que seguem a escala do SIMAI Framework. Para um ícone que executa uma ação, use [botões de ícones](/pt-br/smart/actions/icon-buttons/).

O elemento usa as classes de [ícone baseado em classes](/pt-br/components/content/icons/), disponíveis também para marcação estática sem JavaScript.

## Exemplo

:::example {id="smart-components/icons/overview" label="Variantes de ícone"}
:::

## Marcação

Apenas o nome do símbolo é necessário:

```html
<sf-icon icon="home"></sf-icon>
```

Defina `icon` como o nome de um Material Symbols, como `home` ou `settings`. Para um ícone independente que transmite significado, defina `label` (veja [Acessibilidade](#acessibilidade)).

## Variantes

### Espessura do traço

`weight` • padrão `400` • [referência](#atributos)

`weight` define o peso da tração do `100` ao `700` em passos de 100. O valor padrão é `400`.

:::example {id="smart-components/icons/weights" label="Espessuras do traço de 100 a 700"}
:::

### Preenchimento

`filled` • [referência](#atributos)

Defina `filled` para preencher o ícone, por exemplo, para indicar seleção.

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="Ícones contornados e preenchidos"}
:::

### Cor

`class="color-*"` • [Três papéis de cores de ícones](/pt-br/guide/colour/colour-roles/#três-papéis-de-cor-para-ícones)

Ícones herdam a cor do texto ao redor. Defina uma utilidade `color-*` no ícone ou em um ancestral para escolher uma cor diferente. Adapte seu peso visual ao texto ao redor:

- `color-on-surface` para um ícone com a mesma importância do texto, como em um rótulo ou item de menu.
- `color-on-surface-variant` para um ícone de suporte, como um manipulador de arraste, controle de fechar ou dica.
- `color-on-surface-disabled` para um elemento com deficiência.

Dentro de um botão ou campo colorido, o ícone herda a cor do texto do controle.

:::example {id="smart-components/icons/colour" label="Três funções de cor para ícones"}
:::

### Tamanho

`size` • [referência](#atributos)

`size` seleciona o tamanho de ícone: `1/4`, `1/3`, `1/2`, ou `1` até `7`. Omissão de `size` seleciona `3`. Ao lado de um rótulo, escolha o tamanho que corresponde à sua altura de linha.

:::example {id="smart-components/icons/sizes" label="Tamanhos de 1/4 a 7"}
:::

### Eixos da fonte

`grade`, `optical-size` • [referência](#atributos)

Use `grade` (`-50` a `200`) e `optical-size` (`20` a `48`) para ajustar os eixos da fonte. Valores fora do intervalo são limitados ao limite mais próximo.

:::example {id="smart-components/icons/axes" label="Eixos da fonte"}
:::

### Contador e ponto

`badge-count`, `badge-dot`, `badge-cap` • [referência](#atributos)

- `badge-count` exibe um contador de inteiro positivo. `0` ou um valor vazio oculta o badge.
- O `badge-dot` exibe um ponto sem número para indicar algo novo.
- O `badge-cap` define o limite, que padroniza em `99`. Contagens mais altas aparecem como `99+` por padrão.
- `badge-label` substitui "não lido" ou "itens novos". Formas plurais são separadas por `|` e usam `{count}` para o número.

Um ícone com um badge está em um contêiner `sf-badge-anchor` do mesmo tamanho. Nos tamanhos `1/4` até `2`, o badge aparece como um ponto. O tamanho `3` ou um `size` omitido apresenta um contador pequeno, `4` e `5` um contador médio, e `6` e `7` um grande. Com `label`, o contêiner se torna uma imagem nomeada, como “E-mail, 3 não lidos”. Sem `label`, o texto visivelmente oculto fornece a notificação. Veja [Insígnia ancored](/pt-br/components/feedback/badges/#selo-ancorado).

:::example {id="smart-components/icons/badge" label="Contador e ponto"}
:::

## Comportamento

### Carregando glifos

O Carregador de Framework monitora cada `<sf-icon>` e carrega os glyphs da fonte que a página precisa, incluindo após alterações no `icon`. Até que o glyph seja carregado, o ícone colapsa para tamanho zero para que o nome do símbolo não brilhe como texto. O componente define `loaded` quando estiver pronto. Omita-o do seu markup.

## Acessibilidade

- Sem `label`, o ícone é decorativo e oculto para leitores de tela (`aria-hidden="true"`). Utilize isso quando o texto adjacente ou o botão contendo já nomeia a ação. Omita `label` em ícones dentro de botões com nome.
- Dê a um ícone significativo um `label`. Ele recebe `role="img"` e esse nome acessível.
- O ícone não recebe o foco nem trata a entrada do teclado. Use um botão para ações.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `icon` | string | vazio | — | O nome Símbolos de Material do glifo (casa, correio, estrela); somente o subconjunto do glifo da fonte ícone é solicitado. |
| `filled` | booleano | não | — | Desenhe o formulário preenchido do glifo (o eixo FILL da fonte em 1); desligue, o contorno. |
| `weight` | inteiro | `400` | 100 a 700 | O peso do traço no eixo wght da fonte, 100 a 700 em passos de 100. Desativado, o glifo leva o peso do texto ao redor dela -- regular ao lado do texto executado, médio ao lado de uma etiqueta média (uma tecla, uma aba) -- e as faces regulares e médias vêm em um pedido; qualquer outro valor desenhar 400. |
| `size` | string | vazio | Vazio, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | O passo do glifo. Numa região (ou no ícone) com o `data-sf-icon-scale="ladder"` um tamanho é o passo da escala UI do seu hospedeiro: 1/3, 1/2, 1, 2, 3 sorteio 16, 20, 24, 28, 36 em uma área de trabalho e um passo para baixo num telefone e numa região compacta, como o botão, campo ou linha desse tamanho; 4 a 7 são os grandes glifos de estados vazios (28, 32, 36, 40, um passo para baixo num telefone). Em outros lugares, a antiga escala de ícones responde até o 2027-01-01: 1/4, 1/3, 1/2, 1, 2, 3 sortear 12, 12, 14, 16, 20, 24 (notado no `SF.deprecations` com o nome da escada; diário value- icon- tame- ladder). Vazio: o tamanho do componente em torno dele dá (`--sf-icon--font-size`), caso contrário 24 (telefone 20), o tamanho-1 passo. |
| `mirror` | string | `auto` | `auto`, `on`, `off` | Virar em uma parte direita- à- esquerda (dir="rtl"): auto gira os glifos que apontam ao longo da linha (setas, chevrons, enviar, responder, desfazer e refazer, listas e travessões, abertos em novo, entra e sai), em turnos qualquer glifo, desligado nenhum. Relógios, cheques, mídia e logotipos permanecem como desenhados sob auto. |
| `type` | string | vazio | vazio, `outlined` | O estilo da fonte de ícones: delineado, a única família que as naves Framework. arredondados e afiados são valores anteriores até 2027-01-01 e desenho delineado (as suas fontes nunca foram enviadas: elas caíram de volta para a fonte antiga de Ícones de Material com um aviso de console). |
| `grade` | inteiro | `0` | - 50 a 200 | O eixo GRAD da fonte, -50 a 200: um peso mais fino que não altera a largura do glifo. Desligar, 0 em um tema de luz e -25 em um tema escuro (a tinta de luz em escuro lê mais pesado). |
| `optical-size` | número | `24` | 20 a 48 | O eixo opsz da fonte, 20 a 48: o desenho afinado para esse tamanho em px. Desdefinido, segue o tamanho do glifo (20 até 20 px, em seguida, o tamanho, 48 no máximo). |
| `label` | string | vazio | — | O nome acessível. Definir: o ícone é uma imagem com este nome (role img). Vazio: o ícone é decorativo e oculto da tecnologia assistiva. |
| `badge-count` | string | vazio | — | Um inteiro positivo exibe um badge de contagem. Zero ou vazio o oculta. Contagens acima do limite do badge são exibidas como o limite mais um sinal de mais, por exemplo “99+”. O nome do ícone e a dica do badge incluem o valor exato, por exemplo “E-mail, 3 não lidos”. Um ancoragem de tamanho 1/3 ou 1/2 exibe um ponto. |
| `badge-dot` | booleano | não | — | Indica atividade nova com um ponto. Sem badge-count, não possui número. Com um contador, o número aparece como um ponto. O nome acessível inclui seu equivalente textual (“novo” por padrão), que pode ser sobrescrito pelo badge-label. |
| `badge-cap` | inteiro | `99` | 1 ou maior | Maior contagem exibida como número. Acima desse limite, aparece o valor máximo seguido de “+”. |
| `badge-label` | string | vazio | — | Texto para leitores de tela e para o tooltip. Para um ponto, forneça uma frase como “novos itens”. Para contagens, separe as formas plurais com “\|” e inclua `{count}`, por exemplo `{count} new item\|{count} new items`. |
| `loaded` | booleano | não | — | O subconjunto de fonte exato para este glifo está disponível. O Loader sincroniza automaticamente esta bandeira. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

O componente não define eventos próprios. Consulte [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos herdados do elemento base.

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-icon>`, contrato `smart.icon`, versão `1.4.5` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como uma imagem. Forneça um rótulo ou `aria-label`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/icon` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-icon` |

## Veja também

- [Ícones baseados em classes](/pt-br/components/content/icons/) — ícones em marcação estática.
- [Botões de ícone](/pt-br/smart/actions/icon-buttons/) — botões que mostram um único ícone.
