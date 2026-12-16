---
title: "Papéis de cor"
description: "Os papéis identificam a finalidade das cores e associam cada uma delas a um tom da paleta em cada tema."
---

# Papéis de cor

O papel de uma cor indica sua finalidade e seleciona um tom da paleta para cada tema. Assim, um componente usa o mesmo papel nos temas claro e escuro.

## O que é um papel de cor?

Um **papel de cor** é um token cujo nome indica sua finalidade: destaque principal, fundo de uma área, texto sobre um fundo de erro ou borda, por exemplo.

Componentes e utilitários usam esses papéis. O botão solicita `--sf-primary` e o tema fornece o tom correspondente.

Há papéis próprios para os estados de foco do ponteiro, seleção e pressionamento, entre eles `-hover`, `-active` e `-state-*`. Para aplicá-los, use uma propriedade CSS padrão ou um utilitário.

## Papéis, cores de conteúdo e fundos de contêiner

Cada cor de destaque ou de estado tem uma **família de papéis**. A estrutura é a mesma para `primary`, `secondary`, `tertiary`, `success`, `warning`, `error` e `info`. A tabela mostra a família `primary`.

| Papel | Finalidade | Tema claro | Tema escuro |
|:---|:---|:---|:---|
| `--sf-primary` | Cor sólida de destaque para fundo, texto e ícones | Tom 40 | Tom 80 |
| `--sf-primary-hover` / `-active` | Destaque ao passar o ponteiro ou pressionar | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | Texto e ícones sobre `--sf-primary` | Branco | Tom 20 |
| `--sf-primary-container` | Fundo sutil de destaque | Tom 50 com 12% de opacidade | Tom 50 com 24% de opacidade |
| `--sf-primary-container-hover` / `-active` | Contêiner ao passar o ponteiro ou pressionar | 16% / 20% | 28% / 32% |
| `--sf-on-primary-container` | Texto e ícones sobre o contêiner | Tom 10 | Tom 90 |
| `--sf-on-primary-container-graphic` | Elementos gráficos grandes sobre o contêiner | Tom 50 | Tom 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | Camada de estado sobre qualquer superfície | Tom 50 com 4%, 8% ou 12% de opacidade | Tom 90 com 4%, 8% ou 12% de opacidade |
| `--sf-primary-container-strong` | Sobreposição de destaque mais intensa | Tom 50 com 24% de opacidade | Tom 90 com 24% de opacidade |
| `--sf-primary-outline` | Borda de destaque | Tom 50 | Tom 60 |

Ao usar as famílias de papéis, siga estas orientações:

- **Combine o fundo com o conteúdo correspondente.** Use `--sf-on-primary` sobre `--sf-primary` e `--sf-on-primary-container` sobre `--sf-primary-container`. Cada par mantém o contraste nos dois temas. Uma combinação como `--sf-on-surface` sobre `--sf-primary` pode atender ao limite em apenas um deles.
- **Escolha a intensidade.** Use uma cor de destaque sólida para a ação principal da tela. Para um botão tonal, uma etiqueta de estado ou uma linha selecionada, use o fundo de contêiner.
- **Os contêineres são translúcidos.** O tom 50 se mistura à superfície abaixo. Assim, o contêiner continua visível em uma página branca, num fundo cinza ou num painel elevado. Veja [Opacidade](/pt-br/guide/colour/transparency/).
- **O tema escuro usa tons próprios.** A cor sólida de destaque fica mais clara (tom 80) e o texto sobre ela fica mais escuro (tom 20). Isso preserva a legibilidade.

Os botões aplicam os papéis da seguinte forma:

| Estilo de botão | Fundo | Texto e ícone |
|:---|:---|:---|
| Preenchido (`default`) | `--sf-primary` | `--sf-on-primary` |
| Tonal (`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| Com contorno (`outline`), `ghost` | Transparente | `--sf-primary` |
| Preenchido ou tonal, desabilitado | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

A configuração `scheme` do componente seleciona a família. Por exemplo, `scheme="primary"` usa a família primária, enquanto `scheme="on-surface"` usa as cores neutras de conteúdo. Consulte [Configurações dos componentes](/pt-br/guide/components/settings/).

As amostras abaixo usam as variáveis da versão atual. Alterne entre os temas claro e escuro nas configurações da documentação para ver o fundo e o texto mudarem juntos.

:::example {label="Pares de cores"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primária</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secundária</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Terciária</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Informação</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Sucesso</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Aviso</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Erro</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Superfície 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Fundo de contêiner</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Superfície inversa</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## Papéis de destaque

- **Primária:** identifica a ação mais importante ou o estado selecionado. Use um ou dois destaques primários por tela para preservar a ênfase.
- **Secundária:** é mais discreta que a primária e se aplica a elementos repetidos, como itens de menu, abas e botões em listas.
- **Terciária:** contrasta com a primária. Use-a para diferenciar um item sem ofuscar a ação principal. Links visitados e fundos de código também usam a terciária.

As três cores distinguem a ação principal (primária), as frequentes (secundária) e os casos especiais (terciária).

A ilustração mostra onde a cor primária e sua cor de conteúdo, on-primary, aparecem numa interface.

![Botão principal, aba selecionada e mensagem do próprio usuário no chat com a cor primária](/pt-br/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## Papéis de estado

- **Informação** comunica algo ao usuário.
- **Sucesso** indica que uma operação foi concluída com êxito.
- **Aviso** chama a atenção para uma situação que precisa ser analisada.
- **Erro** indica uma falha ou uma ação destrutiva.

Os papéis de estado seguem a mesma [estrutura de família das cores de destaque](#papéis-cores-de-conteúdo-e-fundos-de-contêiner). Correspondem aos valores `info`, `success`, `warning` e `error` da propriedade `status` em [configurações do componente](/pt-br/guide/components/settings/). O estado `neutral` usa `--sf-neutral`, `--sf-on-neutral` e `--sf-neutral-container`.

A [cor da marca](/pt-br/smart/forms/color/#cor-da-marca) altera as paletas de destaque e neutra. As paletas de estado usam matizes fixos. Por exemplo, `info` usa azul (`--sf-blue-50`), de modo que as mensagens informativas continuam azuis com qualquer cor de marca.

O estado transmite significado. Aplique o papel de erro à borda, à mensagem e ao ícone para que os três apareçam em vermelho. O contrato do framework detecta ícones de erro que usam cinza neutro por engano.

As ilustrações mostram a cor sólida de cada estado, o fundo de contêiner e a borda em uso.

![Mensagem de erro, botão de exclusão e faixa de erro](/pt-br/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![Etiqueta de desconto, faixa de aviso e indicador de bateria](/pt-br/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![Estado online, confirmação de pagamento e notificação de sucesso](/pt-br/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## Superfícies e seu conteúdo

Uma **superfície** é o fundo neutro de uma página, região ou painel. Veja como escolher o fundo em [Superfícies](/pt-br/guide/colour/surfaces/).

| Papel | Finalidade |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | Página e área adjacente. No tema claro, a página é branca. No tema escuro, usa o tom mais escuro. |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | Cartão, superfície elevada, painel flutuante e painel flutuante aninhado. Têm a mesma cor da página no tema claro e ficam progressivamente mais claros no tema escuro. |
| `--sf-surface-2` … `--sf-surface-5` | Passos neutros usados para construir superfícies do tema escuro. Os componentes usam as superfícies nomeadas. |
| `--sf-surface-container` (mais `-hover`, `-active`) | Fundo neutro translúcido para um campo cheio ou um botão tonal neutro |
| `--sf-surface-inverse` | Superfície inversa para dicas de ferramentas e brindes. Escura no tema da luz e luz no tema escuro. |
| `--sf-surface-veil` | Sobreposição de luz em preto ou branco em 8%. Use o `--sf-scrim-color` por trás de uma janela ou folha. |
| `--sf-on-surface` | Texto principal e ícones |
| `--sf-on-surface-hover` / `-active` | Texto principal sob o ponteiro ou ao pressionar |
| `--sf-on-surface-variant` | Texto secundário e ícones de ações auxiliares |
| `--sf-on-surface-container-variant` | Texto secundário no `--sf-surface-container`. Os componentes com este fundo aplicam-o automaticamente. |
| `--sf-on-surface-muted` | Mais baixa ênfase, reservada para elementos decorativos ou deshabilitados |
| `--sf-on-surface-inverse` | Texto na superfície inversa |

Os papéis com o sufixo `-fixed` (`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed` e `--sf-on-surface-inverse-fixed`) mantêm o mesmo valor nos dois temas. Use-os em elementos cuja aparência deve permanecer constante.

**Os níveis de superfície têm duas finalidades.**

A posição de cada *região da tela* é definida ao criar o layout. **Quanto mais próxima do conteúdo principal, mais a superfície da região deve se parecer com a da página.**

| Região | Superfície |
|:---|:---|
| Área de trabalho | `--sf-surface-page` |
| Painel de suporte, como uma lista ou barra lateral | `--sf-surface-area` |
| Estrutura visual do aplicativo, como uma barra de ícones ou um trilho de navegação | `--sf-surface-area` com um divisor `--sf-outline-variant` |

Dentro de uma região, o cartão usa `--sf-surface-card` e uma borda `--sf-outline-variant`. Aplique apenas a borda aos cartões aninhados para manter o contraste do texto secundário em qualquer nível.

O exemplo mostra três regiões, cartões na página e um menu acima deles.

:::example {id="guide/fundamentals/surfaces" label="Superfícies em um layout"}
:::

No tema escuro, a página usa o tom mais escuro. A área adjacente fica um tom mais clara. Acima da página, quanto maior a elevação, mais clara a superfície.

A *elevação* varia com o estado do componente, por exemplo, quando um menu ou uma caixa de diálogo se abre. Cada nível combina [superfície com uma sombra](/pt-br/guide/colour/elevation/). No tema escuro, essas superfícies usam os tons de `--sf-surface-2` a `--sf-surface-5`. Atribua uma superfície com nome próprio a cada região da tela.

![Fundo da página, cartão de produto, teclado e lista de resultados que ilustram os papéis de superfície](/pt-br/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**Três níveis de ênfase para texto.** Use `on-surface` no conteúdo principal, `variant` nas informações complementares e `muted` nos elementos desabilitados ou puramente decorativos. Com cerca de 3,2:1 no tema claro e 2,9:1 no escuro, `muted` oferece contraste insuficiente para textos ou gráficos informativos. Os testes de contrato verificam se rótulos, dicas, textos de exemplo nos campos e ícones evitam esse papel. Os utilitários de cor do texto são `color-on-surface` e `color-on-surface-variant`. Veja [Cor do texto](/pt-br/utilities/text-formatting/text-color/).

**Texto secundário em um contêiner.** No tema escuro, o fundo translúcido `--sf-surface-container` fica mais claro que a superfície abaixo dele, e o contraste do texto secundário comum cai abaixo de 4,5:1. Use `--sf-on-surface-container-variant`. Tags, avatares com iniciais, notificações, acordeões, campos de entrada, representações de teclas, avisos breves e outros componentes com esse fundo ajustam o papel automaticamente. Dentro deles, `var(--sf-on-surface-variant)` já corresponde ao valor correto. O utilitário `bg-surface-container` define o papel da mesma forma que `bg-surface-card` e `bg-surface-popup`. No CSS personalizado, substitua o papel como faria em uma superfície elevada:

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### Superfícies de papel e rebaixadas

Use esses papéis para exibir um documento na interface, como um e-mail, uma página ou um layout de impressão.

| Papel | Tema claro | Tema escuro | Finalidade |
|:---|:---|:---|:---|
| `--sf-paper` | Branco | Branco | Folha na qual o documento aparece |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | Texto na folha que é externa ao documento |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | Área rebaixada ao redor da tela de edição ou da folha |
| `--sf-paper-primary` | `primary-40` | `primary-40` | Esboço de seleção e outras anotações do editor na folha |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | Contorno na folha ao passar o ponteiro |
| `--sf-paper-hover` | `primary-50` em 4% | `primary-50` em 4% | Destaque no bloco sob o ponteiro |
| `--sf-paper-select` | `primary-50` em 8% | `primary-50` em 8% | Destaque no bloco selecionado |

**O papel mantém a cor nos dois temas.** As cores do documento foram definidas para papel branco. A folha permanece branca e o texto, escuro. A combinação de `--sf-on-paper` com `--sf-paper` oferece contraste de 17,2:1 nos dois temas. Coloque os controles sobre as superfícies da interface e use `--sf-on-surface` para o texto da interface.

**A área de fundo parece rebaixada.** No tema claro, fica um nível abaixo de `--sf-surface-area`, e `--sf-shadow-raised` a separa da folha branca. No tema escuro, essa área usa o tom mais escuro, o que destaca a folha. O texto nessa área, como um rótulo com a largura da prévia, usa `--sf-on-surface` e `--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="Prévia do e-mail" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**As anotações do editor na folha usam as cores do tema claro.** Bordas de seleção, contornos sob o ponteiro e destaques precisam continuar visíveis no papel branco mesmo quando o editor usa o tema escuro. Quatro papéis de anotação `--sf-paper-*` conservam os valores do tema claro. Na folha, `--sf-paper-primary` oferece contraste de 6,5:1 e `--sf-paper-outline` supera 3:1. Esses papéis também funcionam em uma camada da página hospedeira sobre um `iframe`. Dentro da folha, `class="theme-light"` atribui a todos os papéis os valores do tema claro, inclusive aos controles.

```js
// A sobreposição da página hospedeira destaca o bloco selecionado na tela.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## Papéis para interações

Escolha um papel de estado de acordo com se o elemento tem o seu próprio preenchimento.

**Nos elementos com preenchimento**, altere o tom de `--sf-primary` para `--sf-primary-hover` quando o ponteiro estiver sobre o elemento e para `--sf-primary-active` enquanto ele estiver pressionado. Nos contêineres, use `--sf-primary-container`, `--sf-primary-container-hover` e `--sf-primary-container-active`.

**Nos elementos sem preenchimento**, como itens de menu, linhas de tabela e botões de contorno, sobreponha uma camada de estado translúcida à superfície.

| Papel | Estado |
|:---|:---|
| `--sf-{role}-state-hover` | Sob o ponteiro |
| `--sf-{role}-state-select` | Item marcado num conjunto, como uma linha assinalada ou um item sendo arrastado |
| `--sf-{role}-state-active` | Pressionado |

A camada translúcida funciona sobre qualquer superfície. Nos elementos neutros, use `--sf-surface-state-*`. Para indicar o item atual ou selecionado, menus, abas em forma de cápsula e chips usam `--sf-primary-container` com texto em `--sf-on-primary-container`. Veja [Itens selecionados e atuais](/pt-br/guide/colour/surfaces/#itens-selecionados-e-atuais).

## Bordas

As bordas neutras têm **dois papéis distintos**.

- **`--sf-outline`** identifica um controle que o usuário precisa **localizar**, como um campo de entrada, uma área de texto, uma lista de seleção, uma caixa de seleção, um botão de opção, um interruptor ou um botão de contorno. O contraste com a superfície deve ser de pelo menos **3:1**. Veja [Contraste](/pt-br/guide/colour/contrast/).
- **`--sf-outline-variant`** delimita uma **região** ou separa seu conteúdo, por exemplo, em um painel, cartão, tabela ou linha. O contraste discreto (cerca de 1,3:1 e 1,9:1) basta para dividir o espaço, mas é insuficiente para identificar um controle.

A cor da borda indica o estado do controle. Sob o ponteiro, use `--sf-primary`. O foco usa o anel `--sf-focus`, os erros usam `--sf-error` e as bordas desabilitadas usam `--sf-outline-disabled`. Veja [Foco](/pt-br/guide/size-and-type/focus/). O exemplo mostra as regras do campo de entrada:

```css
--sf-input-field--border-color: var(--sf-outline);          /* em repouso */
--sf-input-field--border-color: var(--sf-primary);          /* sob o ponteiro */
--sf-input-field--border-color: var(--sf-error);            /* erro */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* desabilitado */
```

Bordas coloridas, como `--sf-primary-outline` e `--sf-error-outline`, seguem o padrão `--sf-{role}-outline`. Usam o tom 50 no tema claro e o 60 no escuro.

Controles preenchidos, como botões tonais e campos preenchidos, usam fundo, rótulo persistente e estado para indicar que são interativos. Eles não têm borda.

As bordas dos controles atendem ao mínimo de 3:1, com 3,1:1 no tema claro e 4,1:1 no escuro. Para aumentar o contraste de todos os controles, defina o papel compartilhado no CSS do projeto:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## Estado desabilitado

| Papel | Finalidade |
|:---|:---|
| `--sf-surface-disabled` | Fundo do elemento desabilitado |
| `--sf-on-surface-disabled` | Texto e ícone desabilitados |
| `--sf-outline-disabled` | Borda do controle desabilitado |

Quando o controle for desabilitado, substitua o preenchimento (`primary`, `primary-container`) por `surface-disabled`, a cor de primeiro plano (`on-primary`, `on-primary-container`) por `on-surface-disabled` e a borda por `outline-disabled`.

Siga estas regras:

1. **O estado desabilitado tem precedência sobre o estado marcado ou ligado.** Caixas marcadas, botões de opção selecionados e interruptores ligados normalmente usam a cor primária. Quando o usuário já não puder alterar o valor, aplique as cores do estado desabilitado para distinguir o controle bloqueado dos interativos.
2. **Use `--sf-surface-disabled` no preenchimento.** A opacidade de 12% é suficiente para o fundo e baixa demais para texto. Use `--sf-on-surface-disabled` no rótulo e no símbolo.
3. **Mantenha visível a borda desabilitada.** Reduza a ênfase sem perder o contorno do controle.

![Botão de catálogo indisponível, linha desabilitada no carrinho e botão de formulário inativo](/pt-br/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

WCAG dispensa os controles desabilitados dos requisitos de contraste. O framework mantém os rótulos legíveis com cerca de 3,1:1 no tema claro e 4,1:1 no escuro. A marca da caixa de seleção bloqueada também permanece visível, permitindo consultar seu valor.

## Papéis de cor nos utilitários

- **Links** usam `--sf-link` com os estados `-hover`, `-active` e `-visited`. Usam os tons primários, e os links visitados usam os terciários.
- **Foco.** Use `--sf-focus` no anel de foco. O anel segue a paleta primária, com `--sf-primary-50` no tema claro e `--sf-primary-90` no escuro. A cor sólida mantém o contraste exigido de 3:1. Veja largura, afastamento e regras de desenho em [Foco](/pt-br/guide/size-and-type/focus/).
- **Marcação.** Use `--sf-mark` para destacar um trecho, por exemplo, uma ocorrência na busca ou uma anotação. O fundo usa amarelo translúcido com 24% de opacidade, no tom 50 no tema claro e no tom 90 no escuro.
- **Code** usa `--sf-code`, um tom terciário translúcido, para o fundo de um fragmento de código.

![Anel de foco no campo do formulário e correspondências de busca realçadas no texto e nos resultados](/pt-br/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## Três papéis de cor para ícones

O leitor percebe o ícone e o texto adjacente em conjunto. Use um dos papéis abaixo para dar ao ícone a mesma ênfase do texto:

| Papel | Quando usar |
|:---|:---|
| `--sf-on-surface` | O ícone transmite significado ao lado do texto em um título, item de menu ou botão de ação. |
| `--sf-on-surface-variant` | O ícone representa uma ação auxiliar, como arrastar, fechar, abrir configurações, exibir uma dica ou ordenar uma coluna. |
| `--sf-on-surface-disabled` | O elemento está desabilitado. |

Dentro de um controle colorido, aplique ao ícone a cor de texto do controle, como `--sf-on-primary` em um botão preenchido ou `--sf-error` em um campo com erro. Fora do controle, use o papel sólido de destaque ou de status, como `--sf-primary` ou `--sf-error`.

Evite os seguintes papéis para ícones significativos:

- O `--sf-on-surface-muted` tem pouco contraste para gráficos significativos.
- `--sf-outline`, `--sf-outline-variant` e `--sf-outline-disabled` definem bordas. Usá-los nos ícones faria a cor dos ícones mudar sempre que um tema ajustasse as bordas.

Por padrão, o ícone herda `currentColor`, a cor do texto ao redor. Na marcação do projeto, aplique um utilitário de cor ao ícone ou a um de seus elementos ancestrais:

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

A regra do ícone fica em `sf.base`. Assim, os utilitários `color-*` podem substituí-la diretamente no ícone. Os componentes transmitem a cor do ícone pela variável interna `--sf-icon--color`. No CSS do projeto, use os utilitários públicos.

### Marcas e SVG embutido

Para um logotipo ou símbolo monocromático no cabeçalho, aplique os utilitários `fill-*` e `stroke-*` diretamente ao `<svg>` ou às suas partes. Por exemplo, use `fill-primary` para um símbolo em destaque e `fill-on-surface` para um símbolo neutro. Assim, a marca acompanha o tema. Veja [Cor de preenchimento](/pt-br/utilities/svg/svg-fill-color/).

```html
<a href="/" aria-label="Início">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Outra opção é definir `fill="currentColor"` ou `stroke="currentColor"` no SVG e aplicar um utilitário `color-*` ao símbolo ou ao link que o contém. O símbolo herda a cor do texto.

Preserve as cores originais dos logotipos multicoloridos e confira seu contraste sobre a superfície nos dois temas. Para marcas de redes sociais, use [utilitários de preenchimento da marca](/pt-br/utilities/svg/svg-fill-brand/).

## Veja também

- O [Opacidade](/pt-br/guide/colour/transparency/) lista os passos de opacidade para os papéis.
- O [Todas as variáveis](/pt-br/guide/colour/all-tokens/) lista os valores de papel em ambos os temas.
- O [Contraste](/pt-br/guide/colour/contrast/) cobre o contraste de funções.
- [Foco](/pt-br/guide/size-and-type/focus/) descreve o anel de foco.
- Documentos [Configurações dos componentes](/pt-br/guide/components/settings/) `scheme` e `status`.
