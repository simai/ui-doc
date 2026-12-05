---
title: "Destaque de sintaxe"
description: "Destaque a sintaxe de blocos de código e exiba a linguagem e o botão de cópia na barra de ferramentas."
profile: reference
---

# Destaque de sintaxe

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Sintaxe com sinais de cores em blocos `pre code` e adicione uma superfície com uma barra de ferramentas que mostra a língua e um botão de cópia. Use-o para exemplos de código na documentação e interfaces de desenvolvedores. Use um elemento simples `code` para um identificador curto em linha.

## Exemplo

:::example {id="components/highlight/overview" label="Bloco de código com destaque"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<pre><code data-lang="html">` contendo o código. O script compila automaticamente a embalagem, barra de ferramentas e região de rolamento do `sf-highlight sf-code-surface`.

- Defina a língua com `data-lang` ou uma classe `language-*` em `code`. As línguas suportadas incluem `xml` (também `html`), `css`, `scss`, `javascript` (`js`), `typescript` (`ts`), `json`, `bash` (`sh`, `shell`), `php`, `python`, `sql`, `yaml` (`yml`), `markdown` (`md`), `blade`, `dotenv` (`env`), `1c`, e `plaintext` (`text`).
- O script corta espaços e linhas em branco desde o início e o fim do código.
- Código de fuga dentro do `code`, por exemplo `&lt;` para `<`.
- As linhas longas rolam horizontalmente até que o usuário ativar a embalagem na barra de ferramentas. O código sempre corre de esquerda para direita, incluindo nas páginas de direita para esquerda.

## Variantes

### Barra de ferramentas

Defina o `data-chrome` no `code` ou o envoltório para escolher a barra de ferramentas. O `auto` padrão mostra o idioma e o botão de cópia. Use o `none` apenas para código em extractos curtos, ou o `static` para omitir tanto a barra de ferramentas como o envoltório de rolo quando a página for a sua própria. O Framework não adiciona desloque nem foco para um bloco `static`. Para tornar as linhas longas acessíveis ao teclado, dê o bloco `tabindex="0"` e desloque como mostrado no exemplo.

:::example {id="components/highlight/chrome" label="Bloco de código com e sem barra de ferramentas"}
:::

### Nome do arquivo

Defina o `data-title` no `code`, `pre`, ou o envoltório para substituir a etiqueta de idioma da barra de ferramentas com um nome de arquivo. A realce ainda segue o `data-lang`. Num bloco de terminal (`sf-highlight--terminal`), o nome do arquivo substitui a etiqueta de terminal e o ícone permanece visível.

:::example {id="components/highlight/title" label="Nome do arquivo na barra de ferramentas"}
:::

### Quebra de linhas longas

Ao lado do botão de cópia, a barra de ferramentas fornece um botão de enrolamento que se alterna entre o rolamento horizontal (por padrão) e o enrolamento. A página não precisa de controle adicional.

Defina o `data-wrap="true"` no envoltório de blocos para habilitar a embalagem inicialmente. Use o `data-wrap-control="none"` para esconder o botão onde a embalagem não é adequada. O botão expõe o seu estado através do `aria-pressed`. Sobrepasse o seu rótulo com o `data-wrap-label`.

:::example {id="components/highlight/wrap" label="Quebra de linhas longas"}
:::

### Números de linha

Defina o `data-lines` no `code` para exibir cada linha com o seu número em uma coluna separada. Use o `data-lines="false"` para desativar a numeração. Os números começam em um. Use o `data-start` para especificar a linha de partida real de um trecho. Selecionar ou copiar código exclui os números da linha.

:::example {id="components/highlight/line-numbers" label="Números de linha"}
:::

### Linguagem

Os idiomas suportados usam a sua própria gramática de realce. Se o idioma está ausente ou não suportado, o bloco mostra texto simples e a barra de ferramentas mostra o nome do `data-lang`. O atributo WrapperŞs `data-highlight-state` aceita `ready` e `unsupported`.

:::example {id="components/highlight/fallback" label="Linguagens com e sem suporte"}
:::

## Acessibilidade

- O botão de cópia tem o nome acessível “Copiar código” no idioma da página. Uma região de status oculta visualmente anuncia o resultado. Para personalizar o texto, defina `data-copy-label` e `data-copy-success` em `code` ou no contêiner.
- A região de rolagem leva o foco do teclado para que os usuários possam ler uma linha longa usando as teclas de seta.
- Os números de linhas estão ocultos da tecnologia assistiva, para que os leitores de tela anunciem apenas o código.
- Mantenha o código lível sem realce. A cor por si só não pode transmitir significado.
- No modo de alto contraste, a superfície tem uma borda na cor do texto do sistema.

## JavaScript

O script destaca os blocos `pre code` na carga da página e quando novos blocos são inseridos. O objeto `SF.Highlight` expõe duas funções.

- O `SF.Highlight.highlight(code)` destaca um elemento `code` a menos que já esteja destacado. Ele retorna uma promessa com o `true`.
- O `SF.Highlight.refresh(target, source)` destaca novamente todos os blocos dentro do `target`. Se for fornecido, a cadeia `source` substitui o texto do código. Devolve uma promessa com a lista de blocos.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

O componente não emite eventos. Expõe o seu motor de destaque como `window.hljs` e o registra sob `hljs`. O `SF.Loader.ready('hljs', callback)` invoca a função uma vez que o registro termina. O `SF.Loader` está disponível no evento `sf-loader-init` no `window`.

## Classes

**`sf-highlight`**

| Item | Classes |
|:---|:---|
| Bloco | `sf-highlight` |
| Partes | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| Modificadores | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| Item | Classes |
|:---|:---|
| Bloco | `sf-code-surface` |
| Partes | `sf-code-surface__scroll` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-code-surface`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-highlight-radius` | O raio de canto do bloco de código. Um hospedeiro, como uma mensagem de chat contendo código, pode definir isto para corresponder ao seu próprio raio. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | O fundo preenche atrás da barra de ferramentas e do código. | `var(--sf-surface-container)` |
| `--sf-highlight-color` | Cor padrão do texto para código sem cor específica de token. | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | Cor da borda do bloco e da linha abaixo da barra de ferramentas. | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | Largura da borda do bloco e da linha abaixo da barra de ferramentas. | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## Veja também

- [Copiar para a área de transferência](/pt-br/components/actions/clipboard/)
- [Document](/pt-br/components/content/doc/)
- Receitas: [Copiar para a área de transferência](/pt-br/recipes/notify/copy/)
