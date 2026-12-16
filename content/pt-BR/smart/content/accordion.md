---
title: "Acordeão"
description: "Crie seções expansíveis a partir de dados ou marcação para agrupar campos, organizar configurações e apresentar perguntas frequentes."
---

# Acordeão

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

O acordeão organiza o conteúdo em seções que se expandem ou se recolhem ao ativar o título. Use-o para campos de um registro, configurações ou perguntas frequentes. Defina as seções com dados ou elementos `<details>`. Tamanhos, aparência, marcadores e o modo de seção única seguem o acordeão baseado em classes. Para alternar entre visualizações do mesmo objeto, use [abas](/pt-br/smart/navigation/tabs/).

Para marcação estática sem JavaScript, consulte [acordeão baseado em classes](/pt-br/components/content/accordion/).

## Exemplo

:::example {id="smart-components/accordion/overview" label="Três seções, uma expandida" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## Marcação

Defina `items` como um array de objetos `{id, title, content, open, disabled, icon, badge}`. Atribua o array à propriedade ou passe o mesmo array como JSON no atributo.

```html
<sf-accordion items='[{"id":"main","title":"Geral","content":"Nome e descrição."}]'></sf-accordion>
```

Métodos e eventos identificam uma seção pelo `id`. Se omitidos, a posição determina o ID (`section-1`, `section-2`, etc.).

- `content` aceita texto simples. Para marcação, declare um slot como `{"id": "help", "title": "Help", "slot": "help"}` e forneça uma criança com `slot="help"`.
- Sem `items`, o componente utiliza seus elementos filhos `<details>` e seus títulos `<summary>`, estilizando-os como seções impulsionadas por dados. Use este formulário para links, listas ou campos:

```html
<sf-accordion>
  <details open>
    <summary>Seção definida na marcação</summary>
    <p>Conteúdo com <a href="#">um link</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="Seções a partir de elementos details"}
:::

## Variantes

### Superfície

`appearance` • padrão `flush` • [referência](#atributos)

Escolha a superfície com `appearance`. A variante padrão `flush` utiliza divisórias sem preenchimento nem cantos arredondados. Ela se adapta diretamente a uma página, um cartão ou um painel. Utilize `default` para seções preenchidas ou `outline` para uma borda fina sem preenchimento. Um acordeão aninhado dentro de uma seção exibe divisórias em todas as variações.

:::example {id="smart-components/accordion/appearance" label="Variantes sem fundo, padrão e com contorno"}
:::

### Tamanho

`size` • [referência](#atributos)

Sem `size`, o título possui espaçamento generoso para uma página de texto. Defina `size` para corresponder à altura de um `sf-input` ou `sf-button` no mesmo tamanho, como em um painel de configurações.

:::example {id="smart-components/accordion/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Ícone

`marker` • padrão `chevron` • [referência](#atributos)

Defina `marker` para indicar expansão com um chevron (padrão) ou símbolos de mais e menos (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="Seta e sinais de mais e menos"}
:::

### Uma seção expandida de cada vez

`single` • [referência](#atributos)

Com `single`, ao abrir uma seção, a anterior é fechada. Isso funciona bem para perguntas frequentes.

:::example {id="smart-components/accordion/single" label="Perguntas frequentes com uma seção aberta por vez"}
:::

### Uma única seção

`single-section` • padrão `static` • [referência](#atributos)

Uma seção isolada exibe seu conteúdo sob um título estático. Use `single-section="toggle"` para mantê-la recolhível, por exemplo quando mais seções serão adicionadas posteriormente.

:::example {id="smart-components/accordion/single-section" label="Seção única"}
:::

## Estados

### Expandido

Defina `open: true` para expandir uma seção inicialmente. Outras seções permanecem fechadas até serem abertas.

:::example {id="smart-components/accordion/state-open" label="Seções expandidas e recolhidas"}
:::

### Desativado

O `disabled: true` desativa o título da seção. A seção não pode ser aberta e a navegação com teclado pula por ela.

:::example {id="smart-components/accordion/state-disabled" label="Seções habilitadas e desativadas"}
:::

## Comportamento

### Métodos e evento de expansão

`open(id)`, `close(id)` e `toggle(id)` alteram o estado da seção e retornam se houve mudança. `isOpen(id)` informa se está aberto. Cada alteração dispara `sf-accordion-toggle` com `id`, `open` e `source`. Uma ação do usuário define a fonte como `user` e uma chamada de método a define como `method`. No modo `single`, a seção que fecha dispara seu próprio evento posteriormente.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

Os botões de exemplo chamam `open()` e `toggle()`. A linha abaixo das seções exibe a URL da seção aberta, pois o exemplo de quadro não possui URL própria e o navegador proíbe `replaceState` nesse local. O log mostra se a seção foi aberta por `user` ou `method`.

:::example {id="smart-components/accordion/from-code" label="Controle das seções por código" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## Acessibilidade

- Cada cabeçalho de seção contém um botão com `aria-expanded` e `aria-controls` dentro de um título no `heading-level` (padrão 3).
- `Enter` e `Space` alternam a seção. `↓` e `↑` percorrem os títulos. `Home` e `End` movem para o primeiro e último. Títulos desabilitados são pulados.
- Com até seis seções, o conteúdo de cada seção é uma região nomeada pelo seu título.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `single` | booleano | não | — | Uma seção aberta de cada vez: abrir uma fecha a que estava aberta. |
| `size` | string | vazio | vazio, `1/3`, `1/2`, `1`, `2`, `3` | Um passo da escada de controle: o cabeçalho é exatamente a altura de controle do passo, a altura de um `sf-input` e um `sf-button` do mesmo tamanho. Sem ele o cabeçalho espaçoso de uma página de conteúdo. |
| `appearance` | string | `flush` | `default`, `outline`, `flush` | flush, o padrão (decisão do proprietário C154 (2)): sem preenchimento e sem raio, seções divididas por uma linha -- silenciosa em uma página, em um cartão e em um painel; padrão: placas preenchidas um passo aparte; contorno: uma borda de linha de cabelo, sem preenchimento. Um acordeão dentro de uma seção desenhar linhas independentemente da sua aparência (C154 (8)). |
| `marker` | string | `chevron` | `chevron`, `plus-minus` | O que marca uma seção aberta ou fechada: o chevron, ou mais e menos. |
| `single-section` | string | `static` | `static`, `toggle` | Uma seção é uma seção simples -- o conteúdo mostrado, o título não é um toggle; o toggle mantém uma divulgação, para uma lista que preenche mais tarde. |
| `heading-level` | inteiro | `3` | 2 a 6 | O nível do título de cada seção (título do papel, nível aria). |
| `link` | booleano | não | — | O id de uma seção é o seu endereço (decisão do proprietário C154 (5)): a seção o carrega como seu id de elemento, # id no endereço abre a seção e rola para ela (na carga e na mudança de hash), e abrir uma seção por uma imprensa escreve # id no endereço com o history. replaceState, sem uma nova entrada de histórico. |
| `expand-all` | booleano | não | — | Expandir tudo / Colapsar tudo (C154 (7)). Com cinco ou mais seções, exibe um botão `ghost` acima delas no final da linha, exceto no modo `single`. Ele expande todas as seções disponíveis e, em seguida, exibe "Colapsar tudo" para fechá-las. Cada seção alterada dispara `sf-accordion-toggle` com `source` definido como `user`. |
| `items` | lista de objetos | `[]` | por exemplo `[{"id":"main","title":"General","content":"Name and description","open":true},{"id":"seo","title":"SEO","content":"Page heading","badge":"3"}]` | Seções como `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`. Atribua um array à propriedade ou JSON ao atributo. Sem `items`, o elemento usa os seus elementos filhos `<details>` (`data-id`, `data-icon`, `data-badge`, `data-summary`, `data-disabled`). |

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
| `open(args: object\|string)` | booleano | Abra a seção com este id; em modo único, o aberto fecha. O `sf-accordion-toggle` dispara para cada seção que mudou, método fonte. Devolve se alguma coisa mudou. |
| `close(args: object\|string)` | booleano | Feche a seção com este id. Retorna se alguma coisa mudou. |
| `toggle(args: object\|string)` | booleano | Abra a seção se estiver fechada, feche-a se estiver aberta. Devolve se alguma coisa mudou. |
| `isOpen(id: string)` | booleano | Se a seção com este id está aberta. A única seção sempre está. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-accordion>`, contrato `smart.accordion`, versão `1.2.6` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Funciona no Estúdio e pode mudar nas futuras versões. A verificação em produtos está pendente. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | O componente define o próprio nome acessível. Controles com teclado: `Tab`, `Enter`, `Space`, `↓`, `↑`, `Home`, `End`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/accordion` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-accordion` |

## Veja também

- [Acordeão baseado em classes](/pt-br/components/content/accordion/) — o mesmo acordeão em HTML estático.
- [Abas](/pt-br/smart/navigation/tabs/) — alterne entre as visualizações de um mesmo objeto.
