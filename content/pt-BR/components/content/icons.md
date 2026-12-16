---
title: "Ícones"
description: "Exiba símbolos da família Material Symbols com tamanhos, espessuras e cores das escalas do Framework."
profile: reference
---

# Ícones

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

Um ícone ajuda os usuários a reconhecer uma ação ou seção, como um lixo para excluir ou uma engrenagem para Configurações. Coloque-o ao lado de uma etiqueta ou em um botão com um símbolo familiar. Use um [ícone de destaque](/pt-br/components/content/featured-icon/) para adicionar um fundo colorido.

## Exemplo

:::example {id="components/icons/overview" label="Significado dos ícones"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<i class="sf-icon" aria-hidden="true">favorite</i>` é um elemento com classe `sf-icon` contendo um nome de símbolo.

- Use um nome do catálogo de Símbolos de Material, escrito em letras latinas com `_`, como `arrow_upward` ou `check_circle`.
- Sem uma classe de tamanho, o ícone usa o tamanho `3`. Os botões, campos e outros componentes dentro do ícone, o componente define o tamanho do ícone.
- O ícone herda a sua cor de texto (`currentColor`). Aplique um utilitário de cores ao ícone ou ao pai para alterá-lo.
- O Loader de ícones Framework adiciona o `sf-icon-loaded` quando a fonte estiver pronta. Até lá, o ícone permanece oculto para evitar que seu nome pisque na tela. Omite esta classe de marcação manuscrita.

## Variantes

### Família

`sf-icon--rounded`, `sf-icon--sharp` • [Referência](#classes)

A família padrão é Outlined. Use `sf-icon--rounded` para a família Rounded, com extremidades arredondadas, ou `sf-icon--sharp` para a família Sharp, com cantos angulares. Mantenha a mesma família em toda a interface.

:::example {id="components/icons/families" label="Famílias de ícones"}
:::

### Peso

`sf-icon--weight-thin` • [Referência](#classes)

Use `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular` (por padrão), `-medium`, `-semi-bold` ou `-bold` para definir o peso do traço. Escolha um peso próximo ao do texto adjacente.

:::example {id="components/icons/weights" label="Espessuras do traço"}
:::

### Preenchimento

`sf-icon--filled` • [Referência](#classes)

Use o `sf-icon--filled` para um símbolo preenchido. Um ícone preenchido pode indicar um estado selecionado junto com um contorno não selecionado, como um favorito salvo.

:::example {id="components/icons/fill" label="Ícones contornados e preenchidos"}
:::

### Tamanho

Sem uma classe de tamanho, um ícone corresponde a um ícone de botão de tamanho 1: 24 px, ou 20 nos telefones. As classes `sf-icon--size-1/4` até `sf-icon--size-7` usam a escala de ícones legados. Tamanhos `1` até `4` tamanhos de botão de correspondência 1/3, 1/2, 1, e 2 (16, 20, 24 e 28 px na área de trabalho). Outros tamanhos caem um passo nos telefones. Esta numeração permanece o padrão até 2027-01-01.

:::example {id="components/icons/sizes" label="Tamanhos antigos dos ícones"}
:::

Os novos tamanhos de ícones seguem a escala de tamanho do controle. Defina o `data-sf-icon-scale="ladder"` em uma região ou em `<html>`. As classes `sf-icon--size-1/3`, `1/2`, `1`, `2`, e `3` dão 16, 20, 24, 28 e 36 px. Os telefones e regiões compactas soltam cada tamanho por um passo (12, 16, 20, 24 e 28), mantendo cada passo distinto. O tamanho óptico segue o tamanho do ícone.

:::example {id="components/icons/ladder" label="Escala de tamanhos"}
:::

Um ícone em linha fica no centro da linha sem aumentar a sua altura. O intervalo entre um ícone e a sua etiqueta é de 12 px (`gap-1/2`), ou 8 px nos telefones e em regiões compactas. Dentro do texto em execução, o intervalo entre um ícone e uma palavra é de 4 px.

### Cor

Usar utilitários de cores: `color-on-surface` para o texto primário, `color-on-surface-variant` para o texto secundário, `color-primary` para um destaque e `color-success`, `color-warning` e `color-error` para os status.

:::example {id="components/icons/color" label="Cores dos ícones"}
:::

### Rotação

`sf-icon--rotate-315` • [Referência](#classes)

`sf-icon--rotate-45` até `sf-icon--rotate-315` gira o símbolo em torno do seu centro em incrementos de 45°, para que uma seta possa apontar em qualquer direção.

:::example {id="components/icons/rotation" label="Rotação dos ícones"}
:::

## Acessibilidade

- Esconder um ícone ao lado do texto com o `aria-hidden="true"`.
- Dê um ícone significativo sem uma etiqueta `role="img"` e um curto `aria-label`. Esconda um ícone dentro de um botão e dê ao botão o nome acessível.
- Comunicar o status com texto adjacente ou um nome acessível, bem como cor do ícone.
- Nas páginas direita a esquerda, o Framework espelha símbolos direcionais como setas, chevrons, Send e Desfazer. Sobrepasse este comportamento com o `data-mirror="off"`, `"on"` ou `"auto"` no ícone.
- Em temas escuros, os ícones usam traços ligeiramente mais finos (eixo GRAD −25) para compensar os traços de luz que aparecem mais pesados em um fundo escuro.

## JavaScript

O Loader encontra ícones na página e solicita uma fonte que contenha apenas os símbolos necessários do serviço de ícones. Cada pedido retorna uma fonte que cobre cada ícone encontrado até agora. Um ícone que chega com dados posteriores, como um ícone de nó de árvore ou um item de menu fornecido pelo servidor, requer outro pedido. Declare os ícones antecipados com antecedência para incluí-los no primeiro pedido.

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

Cada item é um nome de ícone ou um objeto `{icon, weight, filled, grade, opticalSize, type}`. Os componentes que descobrem ícones na execução passam os mesmos tipos de identidades para o `SF.Loader.preloadIcons([...])`.

Enquanto a fonte carrega, a raiz da página tem o `data-sf-icons="subset-pending"` e os ícones permanecem ocultos. O Loader administra tanto este atributo como o `sf-icon-loaded`. Não os configure manualmente.

### Sem o serviço de ícones

O serviço de ícones acelera o carregamento. Para usar uma configuração alternativa, defina uma das seguintes opções antes do `core.js` para que o Loader a leia no início.

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- O `icons.enabled = false` desativa a sub- configuração e pula tanto o pedido como a espera pelo `subset-pending`. A folha de estilo de ícones carrega a fonte completa de Símbolos de Material em bundled em `<sfPath>/component/icons/fonts/`. Esta configuração funciona offline. A fonte completa é de cerca de 409 KB. Um ícone recebe o `sf-icon-loaded` e aparece uma vez que a fonte carrega, por isso o texto da ligatura como `error` ou `upload_file` nunca pisca. A mesma marcação se aplica aos ícones adicionados mais tarde e ao `<sf-icon>`.
- O `icons.subsetHost = 'https://icons.example.com'` usa o mesmo mecanismo com o seu próprio serviço de sub- configuração.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (ou `icons.fallbackFontUrl` para uma única fonte) define a localização de fontes completas armazenadas fora do `<sfPath>/component/icons/fonts/`.
- O `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` fornece uma lista de ícones de compilação. O Loader faz um pedido para exatamente esses ícones sem digitalizar a página. Esta opção ainda requer acesso ao serviço.

A distribuição contém as fontes referenciadas pelos caminhos locais: `component/icons/fonts/MaterialSymbols-Outlined.woff2` e dois arquivos OTF para `rounded` e `sharp`.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-icon` |
| Partes | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| Modificadores | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| Tamanhos | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-icon`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-icon-color` | Cor do símbolo, a menos que o componente ao redor abasteça os seus próprios. Botões, campos e menus configuram as cores dos seus ícones. Caso contrário, o `currentColor` aplica-se. | `currentColor` |
| `--sf-icon-glyph-size` | Tamanho, largura e altura da fonte do símbolo. | `var(--sf-icon-size-3)`, dependendo do tamanho |
| `--sf-icon-weight` | Eixo de peso da fonte (wght), de 100 a 700. | `var(--sf-weight--regular)`, dependendo do peso |
| `--sf-icon-fill` | Eixo de preenchimento de fontes (FILL): 0 para o contorno, 1 para o sólido. | `0`, dependendo do preenchimento |
| `--sf-icon-line-height` | Bloqueio de inline para o símbolo. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-icon`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | Sem valor padrão. Definida por modificadores, como `:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | Sem valor padrão. Definida por modificadores, como `.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | Sem valor padrão. Definida por modificadores, como `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | Sem valor padrão. Definida por modificadores, como `[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | Sem valor padrão. Definida por modificadores, como `[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | Sem valor padrão. Definida por modificadores, como `[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | Sem valor padrão. Definida por modificadores, como `.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | Sem valor padrão. Definida por modificadores, como `:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | Sem valor padrão. Definida por modificadores, como `.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | Sem valor padrão. Definida por modificadores, como `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## Veja também

- [Ícone de destaque](/pt-br/components/content/featured-icon/)
- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
- [Componente inteligente de ícones](/pt-br/smart/content/icons/)
