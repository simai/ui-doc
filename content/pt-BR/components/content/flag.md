---
title: "Bandeira"
description: "Exiba a mesma bandeira em todas as plataformas usando um arquivo de imagem."
profile: reference
---

# Bandeira

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Uma bandeira identifica um país em um campo de telefone, lista de países, preço ou endereço. Use uma imagem para renderização consistente em todas as plataformas. A fonte do sistema renderiza o emoji da bandeira, por isso a sua aparência varia ou pode aparecer como duas letras, como no Windows.

## Exemplo

:::example {id="components/flag/overview" label="Bandeiras de países"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: um `<span class="sf-flag sf-flag--rect" data-country="ru">` vazio.

- Defina o `data-country` para um código de país de duas letras ISO 3166-1 alfa-2 em ambos os casos. O script insere a imagem `<img>`.
- Use o `sf-flag--rect` ou o `sf-flag--circle` para selecionar a relação de ativos e aspectos. O padrão é retangular.
- Use o `data-alt` para dar à imagem uma alternativa de texto. Sem ela, a bandeira é decorativa (ver Acessibilidade).
- Use o `data-lazy="false"` para carregar o arquivo imediatamente. Por padrão, carregar bandeiras ao aproximar-se do viewport, de modo que uma longa lista de países só solicita imagens próximas.
- Para usar um conjunto próprio, defina `data-flag-base` no elemento ou em um ancestral. Siga a estrutura de diretórios do Framework: `<base>/rect/<code>.svg`, `<base>/circle/<code>.svg` e `<base>/index.json` com a lista de códigos de cada formato. Sem o atributo, o Framework fornece o caminho em tempo de execução.

## Variantes

### Forma

`sf-flag--rect`, `sf-flag--circle` • [Referência](#classes)

Use `sf-flag--rect`, o retângulo padrão de 28 × 20 px, em campos, listas e tabelas. Ao lado de avatares, use o círculo de 24 × 24 px com `sf-flag--circle`. As versões circulares têm desenhos próprios: a bandeira do Nepal mantém sua forma e a de Singapura preserva a lua crescente e as estrelas. Escolha a forma pela classe, sem recorrer a `border-radius`. Se a forma solicitada estiver ausente para um código, o script usa a outra e atualiza a classe.

Cada forma suporta 247 códigos. Para 37 códigos, a obra vem do [icones de bandeira](https://github.com/lipis/flag-icons) sob a licença MIT, adaptado a esta paleta de conjuntos. Suas versões circulares são recortadas a partir dos retângulos. Veja o componente `flags/index.json` para atribuição.

:::example {id="components/flag/shapes" label="Bandeiras retangulares e circulares"}
:::

### Tamanho

A variável pública `--sf-flag-size` define a altura. A largura segue a relação de aspecto da forma. Por padrão, uma bandeira retangular corresponde a uma linha de texto de tamanho 1/2 (20 px, ou 16 nos telefones e em regiões compactas). Uma bandeira circular corresponde a uma linha de tamanho 1 (24 ou 20 px). Escolha um valor de escala como o `var(--sf-text-height-1)` e defina a variável no elemento ou na sua camada de estilo. O nome `--sf-flag--size` legado ainda é suportado.

:::example {id="components/flag/sizes" label="Tamanhos de bandeira"}
:::

## Estados

### Sem uma imagem

Até que um arquivo se carregue ou se nenhum código é especificado, o elemento reserva suas dimensões com um fundo neutro para evitar mudanças de layout.

:::example {id="components/flag/state-empty" label="Bandeira sem imagem"}
:::

## Acessibilidade

- Sem o `data-alt`, a imagem tem o `aria-hidden="true"` e um `alt` vazio, por isso os leitores de tela não o usam. Use isto quando o nome ou código do país aparecer ao lado da imagem.
- Defina o `data-alt` para o nome do país apenas quando a imagem transmitir informações por si mesma, por exemplo ao lado de um código de chamada de telefone.
- As bandeiras identificam países. Uma língua pode ser usada em vários países e um país pode ter várias línguas. Mostrar o nome do país junto com uma bandeira. Num seletor de idioma, mostrar cada idioma nome nesse idioma e aplicar `lang` ao seu rótulo.
- Os cantos arredondados e a borda fina seguem o tema. A borda `--sf-outline-variant` mantém as bandeiras brancas visível na página.

:::example {id="components/flag/accessibility" label="Bandeiras com rótulos"}
:::

## JavaScript

O script inicializa bandeiras na carga da página e quando novas bandeiras são inseridas. O objeto `SF.Flag` fica disponível com o script do componente, que o Loader carrega quando encontra o `.sf-flag` na página. O componente não emite eventos.

- O `SF.Flag.render(element)` redesenhar a bandeira. Ligue para o `render` após alterar o `data-country` ou a forma porque o script não observa essas alterações.
- `SF.Flag.mount(element)` e `SF.Flag.mountAll(root)` inicializam uma bandeira ou todas as bandeiras dentro do `root`, respeitando o carregamento preguiçoso.

`SF.flag` refere-se ao mesmo objeto.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-flag` |
| Modificadores | `sf-flag--circle`, `sf-flag--rect` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-flag`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-flag-size` | A altura da bandeira como um comprimento da escala (var(-- sf- icon- tamanho- 3)). A largura segue a relação de aspecto. O padrão usa a própria altura da obra: 20 para um retângulo (28×20) e 24 para um círculo. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | Raio de canto do rectângulo. Um círculo permanece em volta quando a variável está desativada. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | Borda fina que separa uma bandeira branca de uma página branca. | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | Largura da borda desenhada dentro da borda da imagem. | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | O marcador de localização preenche enquanto a imagem da bandeira carrega. | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-flag`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-flag--default-size` | Sem valor padrão. Definida por modificadores, como `.sf-flag--circle`: `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## Veja também

- [Código de chamada de país](/pt-br/components/forms/country-code/)
