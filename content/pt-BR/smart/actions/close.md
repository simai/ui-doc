---
title: "Botão de fechar"
description: "Feche uma janela, um painel ou uma mensagem com o botão de ícone ×."
---

# Botão de fechar

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Use o mesmo botão de fechar em janelas, painéis laterais, avisos, banners, rótulos, campos de busca e visualizadores de fotos. `<sf-button-close>` recebe foco pelo teclado e responde a Enter e Espaço. Seu nome acessível padrão é “Fechar”, no idioma da página. Para tratar o acionamento, escute `click`. O traço da cruz mede 2 px em todos os tamanhos para continuar legível mesmo em botões pequenos.

Para marcação estática sem JavaScript, consulte o [botão fechar baseado em classes](/pt-br/components/actions/close/).

## Exemplo

:::example {id="smart-components/close/overview" label="Botão de fechar" preview=inline}
:::

```html
<!-- Janela, painel, aviso, rótulo -->
<sf-button-close aria-label="Fechar alerta"></sf-button-close>
<!-- Rótulo, limpeza do campo, remoção na linha -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="Limpar busca"></sf-button-close>
<!-- sobre a foto e o vídeo -->
<sf-button-close appearance="media" size="1" aria-label="Fechar visualização"></sf-button-close>
```

## Quando usar

- **Descarte um diálogo, painel ou mensagem, ou remova um rótulo.** Use o `<sf-button-close aria-label="…">`. O elemento fornece tanto o botão como uma cruz de tamanho para caber.
- **A marcação existente com uma cruz dentro de um botão nativo** (`<button class="sf-icon-button …"><sf-button-close>`) ainda funciona. O elemento interno fornece apenas a cruz. O botão externo possui o nome e a ação. Migrar para o elemento independente: `<sf-button-close aria-label="…">`.
- **Eliminar dados.** Use um botão com um ícone de lixo para a exclusão. A cruz rejeita ou oculta um item.

## Aparência

### Estilo

`appearance` • default `ghost` • [referência](#atributos)

| Estilo | Aparência | Usar para |
|:---|:---|:---|
| `ghost` | A cruz herda a cor circundante e ganha um fundo ao passar o ponteiro. | Diálogos, painéis, alertas, cartões |
| `plain` | A cruz escurece ao passar o ponteiro e mostra um anel de foco, sem fundo. | Rótulos, campos de compensação, remoção de um item em linha |
| `media` | Uma cruz branca em um círculo escuro translúcido em ambos os temas. | Sobre fotos e vídeos |

O `radius="rounded"` dá ao fundo do `ghost` uma forma circular para combinar com os botões de ícones redondos adjacentes. Use o `backdrop="color"` em uma barra colorida ou em um banner, para que a cruz herde a sua cor de texto.

:::example {id="smart-components/close/appearance" label="fantasma, simples e mídia" preview=inline}
:::

### Tamanho

`size` • default `1/3` • [referência](#atributos)

Os tamanhos de controle `1/3`, `1/2`, `1`, `2` e `3` medem 28, 32, 40, 48 e 56 px na área de trabalho e 24, 28, 36, 44 e 52 px nos telefones, respectivamente. Estes correspondem às dimensões do `sf-button-icon` e à altura do `sf-button` em cada tamanho. O padrão é `1/3` (28 px na área de trabalho). Use o `size="1"` próximo aos botões do tamanho `1`.

:::example {id="smart-components/close/sizes" label="Tamanhos" preview=inline}
:::

O `height` ajusta a altura independentemente do tamanho, usando os mesmos valores `low`, `default`, `high` e `highest` que o `sf-button`. O botão fica quadrado e a cruz mantém o seu tamanho. Sem o `size`, o `<sf-button-close height="low">` mede 32 px ou 28 px em uma região compacta ou em um telefone, como em um alerta.

## Acessibilidade

`<sf-button-close>` participa da ordem de navegação por `Tab` e responde a `Enter` e à barra de espaço. Sem `aria-label`, seu nome acessível é “Fechar”, no idioma da página. Se houver vários botões para fechar elementos, identifique o alvo no nome de cada um, por exemplo, “Fechar notificação”. Definir `disabled` reduz a intensidade do ícone de fechar em todos os estilos.

Dentro de um botão nativo, o elemento fornece apenas o ícone. Ele está escondido dos leitores de tela e não recebe foco. O botão externo fornece o nome e manipula a ativação.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `size` | string | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Tamanho do controle. O botão quadrado segue a escala do botão ícone: 1/3, 1/2, 1, 2 e 3 correspondem a 28, 32, 40, 48 e 56 px na área de trabalho e 24, 28, 36, 44 e 52 px nos telefones. A cruz usa o passo correspondente. Os tamanhos 1/4 e 4– 7 aplicam-se apenas ao glifo. O botão usa o tamanho do controle mais próximo. O curso permanece 2 px em todo o. |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | A altura do botão, como no botão sf e no botão sf. O tamanho define o tamanho da cruz e o tamanho do controle da base. A altura seleciona uma das quatro alturas a esse tamanho: baixa, padrão, alta ou mais alta. O quadro permanece quadrado e a cruz mantém o seu tamanho. Ao tamanho 1 as alturas são 32/40/48/56 px na área de trabalho e 28/36//44/52 px nos telefones. Com a altura apenas, o controle usa o seu tamanho de colocação, começando em 1 e descendo em regiões compactas. Por exemplo, `<sf-button-close height="low">` mede 32 px, ou 28 px em regiões compactas e nos telefones, como em um alerta. Um tamanho explícito também desce em regiões compactas. Defina o `data-sf-density="normal"` para restaurar o passo regular. Sem tamanho ou altura, o padrão é 1/3. Dentro de um botão de máquina o elemento fornece apenas a cruz, por isso a altura não tem efeito. Um valor não reconhecido usa padrão. |
| `appearance` | string | `ghost` | `ghost`, `plain`, `media` | Estilo de cruz (C14). O padrão, o `ghost`, herda a cor circundante e mostra um fundo moldado pelo `radius` no painel e pressionado. Com o `plain`, o cruzamento escurece no painel e mostra um anel de foco sem fundo. Use-o para rótulos, controles claros e remoção inline. Use o `media` sobre fotos ou vídeos para uma cruz branca em um círculo escuro translúcido em qualquer dos temas. |
| `radius` | string | `default` | `default`, `rounded` | Forma do fundo `ghost`. Combinar os botões de ícones adjacentes com o `default` para um quadrado arredondado ou o `rounded` para um círculo. O estilo `plain` não tem fundo e o `media` sempre usa um círculo. |
| `scheme` | string | `on-surface` | `on-surface`, `on-surface-variant` | Cor do ícone de fechar. Pode ser a cor do texto ou um tom mais suave, que passa para `on-surface` quando o ponteiro está sobre o botão. No estilo `media`, o ícone é sempre branco. |
| `backdrop` | string | `surface` | `surface`, `color` | A superfície atrás da cruz. O padrão, o `surface`, se adapta a uma página, carta ou diálogo. Use o `color` em uma barra ou banner coloridos. A cruz herda a sua cor de texto e o fundo usa essa cor nos níveis de estado 8 e 12. |
| `disabled` | booleano | falso | — | Desativa o botão, remove o fundo, aplica a cor desativada à cruz e a remove da ordem da Aba. |
| `aria-label` | string | vazio | — | — |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

Em métodos públicos.

### Eventos

Nenhum evento específico do componente. Veja o [base interface](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados.

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-button-close>`, contrato `smart.button-close` versão `1.4.7` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Seu comportamento foi documentado e testado no cenário próprio do componente. A integração em produtos ainda precisa ser verificada. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um botão. Forneça um rótulo ou `aria-label` sempre que possível. Teclas de navegação: `Tab`, `Enter` e `Space`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-close` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-close` |

## Veja também

- [Botões de ícone](/pt-br/smart/actions/icon-buttons/) para outras ações apenas com ícones.
- [Caixa de diálogo modal](/pt-br/smart/overlays/modal/) para uma janela com o seu próprio botão de fechamento.
- [Botão fechar baseado em classes](/pt-br/components/actions/close/) para o mesmo ícone no marcador estático.
- Receitas: [Seções e promoções de heróis](/pt-br/recipes/decorate/hero-and-promo/)
