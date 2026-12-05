---
title: "Seletor de cores"
description: "Escolha uma cor da paleta do SIMAI Framework, uma cor do produto ou uma cor personalizada. Restaure a cor herdada ou gere um tema a partir da cor da marca."
---

# Seletor de cores

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.4]{variant=outline scheme=on-surface size=1/2}

O campo mostra a cor selecionada com uma amostra e seu código. Ao abrir o seletor do SIMAI Framework, a pessoa pode escolher uma cor da paleta, do produto, das cores recentes ou uma cor personalizada. Use o campo para etiquetas, séries de gráficos e aparência do site. No cabeçalho ou nas configurações de aparência, ele também permite escolher a cor da marca usada para gerar o tema.

## Exemplo

:::example {id="smart-components/color/overview" label="Resultado" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Marcação

O campo precisa de uma rótulo, e para a forma — o nome do campo:

```html
<sf-input-color name="accent" label="Cor de destaque" value="blue"></sf-input-color>
```

`label` mostra o rótulo acima do campo e fornece seu nome acessível. Quando não houver rótulo visível, por exemplo, em uma célula de tabela ou painel, use `aria-label`. `value` é a cor selecionada, informada pelo nome da paleta (`blue`, `green`) ou pelo código personalizado `#rrggbb`. O campo expande a forma abreviada `#rgb` e armazena o código em minúsculas.

## Variantes

### Estilo

`appearance` • padrão `bordered` • [referência](#atributos)

O tipo define como o amostra de cor está limitada: por uma linha fina (`bordered`, padrão), por uma borda do campo (`outlined`) ou por nada (`plain`). A cor permanece sempre dentro da borda, por isso os três tipos diferem apenas no contorno.

:::example {id="smart-components/color/appearance" label="Estilos da amostra de cor"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Tamanho — nível da escala de campos `1/3`, `1/2`, `1`, `2` ou `3`: use o mesmo que os campos vizinhos, para que a cor fique alinhada com eles.

:::example {id="smart-components/color/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Paleta e cor personalizada

`palette`, `custom` • por padrão ambos `true` • [referência](#atributos)

A janela abre na paleta: cores SIMAI Framework com nomes. A cor da paleta é armazenada pelo nome (`blue`), igual em qualquer idioma, e o tom é escolhido pela temática: na tema escura, o mesmo "Azul" é mais claro. Por isso, a marcação pintada com a cor da paleta é lida em ambas as temáticas.

«O próprio» abre a escolha de qualquer cor: o campo de saturação e brilho, a faixa de tons, a pipeta (onde o navegador a fornece) e a linha de código — o tipo de código (Hex, RGB, HSL ou HSB) e o próprio código. A cor própria é adicionada à lista «Cores recentes».

`custom="false"` deixa apenas a paleta — assim escolhem a cor da marcação ou da série de gráfico, onde a cor própria não é necessária. `palette="false"` remove a paleta, e a janela abre imediatamente "Própria".

:::example {id="smart-components/color/palette" label="Paleta com e sem cores personalizadas"}
:::

### Cores do produto

`swatches` • [Referência](#atributos)

A primeira linha da janela exibe as cores que o produto já possui: o usuário escolhe uma cor pronta, e não a seleciona visualmente. As cores são listadas separadas por vírgula, cada uma como `#hex`, `#hex|Nome` ou o nome da cor da paleta: `#3375d9|Azul, green|Verde`. O nome pode conter várias palavras.

No exemplo, cada série de gráfico recebe uma cor do seu campo: escolha a cor do produto ou personalizada, e as colunas dessa série serão recorridas.

:::example {id="smart-components/color/swatches" label="Cores das séries do gráfico" preview=sandbox}
:::

### Transparência

`alpha` • padrão `false` • [referência](#atributos)

Com `alpha`, aparecem uma faixa de transparência e um campo de opacidade em porcentagem, e o valor pode ser `#rrggbbaa`. Um exemplo de cor parcialmente transparente é dividido ao meio: à esquerda, a mesma cor sem transparência, à direita — a cor como está sobre um padrão de xadrez. Assim, a cor clara mostra seu tom.

Sem `alpha`, o código semi-transparente perde a transparência e mantém a cor.

:::example {id="smart-components/color/alpha" label="Cor com transparência"}
:::

### Cor do tema

`variant` • padrão `field` • [referência](#atributos)

`variant="theme"` — apenas o círculo da cor atual, como na barra do site. Ele abre a mesma janela, sem texto. Enquanto a cor está sendo selecionada, o tema é reconstruído a partir dela, e o site exibe imediatamente para o usuário a sua cor. A escolha é confirmada quando a cor é selecionada.

Com `clearable` ao lado do círculo surge uma segunda opção — «Restaurar a cor original do tema»: o tema volta para a cor que a página tinha antes do campo — para a cor SIMAI Framework, se o site não definir uma cor própria.

:::example {id="smart-components/color/theme" label="Cor do tema no cabeçalho do site"}
:::

### Cor da marca

`variant`, `target` • [Referência](#atributos)

`variant="brand"` — campo para tela de configuração "Formatação". Abaixo dele, linhas que indicam o que a pessoa precisa saber sobre a cor: o texto no botão é difícil de ler, a cor é semelhante à de erro ou quase cinza, os botões receberão um tom mais claro ou mais escuro. A temática é reconstruída da mesma forma que um copo.

A cor oficial move quatro paletas de tema e a cor da barra de cabeçalho e da capa ( `--sf-brand`, `--sf-on-brand`); as cores de estado — erro, aviso, sucesso, informações — não seguem. `target` — CSS-selector de seção, para a qual é aplicada a temática, por exemplo, o pré-visualização na tela de configuração, para que a própria administração mantenha suas cores. Sem `target` a temática é aplicada a toda a página. O valor `theme` e `brand` — sempre um código, sem transparência.

Como são construídas as paletas com uma única cor — no capítulo [Palácio](/pt-br/guide/colour/palettes/#como-gerar-paletas-a-partir-de-uma-cor).

:::example {id="smart-components/color/brand" label="Cor da marca e indicador circular no cabeçalho" preview=sandbox log="change" log_open=false}
:::

## Estados

### Cor herdada

`value`, `inherited-value`, `clearable` • [Referência](#atributos)

Enquanto nada não for selecionado, o cor é aplicado que veio do topo — da temática ou da configuração pai; ele é definido pelo `inherited-value`, e o `value` permanece vazio. A cor herdada exibe com a rótulo «herdada», e não como valor: «não definido» e «o mesmo cor definido» são distintos, e ao mudar a temática, segue apenas o primeiro.

Com `clearable` no campo, ao lado da cor selecionada, está o ícone de retorno «Retornar herdados», e para a cor personalizada (`variant="brand"`) — «Retornar a cor SIMAI». É um ícone igual ao de limpeza e ao «olho» nos campos de texto: sem fundo, em repouso com a cor de explicações, ao passar o mouse com a cor do texto; o foco por teclado — ao redor do ícone. O botão de retorno no círculo da temática (`variant="theme"`) está fora do campo e permanece como um botão com fundo. Antes do retorno chega um evento cancelável `sf-field-reset`: `preventDefault()` salva a cor selecionada. Do código, o mesmo é feito por `clear()`.

:::example {id="smart-components/color/state-inherited" label="Cor herdada"}
:::

### Erro

`invalid`, `error-message`, `hint` • [Referência](#atributos)

`hint` — dica para o campo. A partir do `invalid`, o quadro e a linha abaixo do campo são pintados com a cor de erro, e em vez da dica aparece o `error-message`.

:::example {id="smart-components/color/state-invalid" label="Dica e erro"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

O campo inacessível exibe a cor, mas a janela não se abre.

:::example {id="smart-components/color/state-disabled" label="Campo desabilitado"}
:::

## Comportamento

### Painel de cores

A janela é aberta ao clicar no exemplo ou ao pressionar as teclas `Enter` e `Space`, quando o campo está em foco. As setas, `Home` e `End`, navegam entre as cores, `Enter` e `Space` selecionam a cor, `Escape` fecha a janela sem seleção. A escolha da paleta de cores ou da cor do produto fecha a janela imediatamente. Tente no exemplo do bloco [Paleta e cor personalizada](#paleta-e-cor-personalizada).

Palavras no exemplo (`choose-label`) e no botão de volta (`clear-label`) seguem o idioma da página; defina-os explicitamente, se forem necessários outros.

### Valor e eventos

Enquanto o usuário desliza o cor — arrasta no campo de tom ou faixa — o elemento envia, em cada passo, um evento pop-up `input`. Quando o cor é fixado — cor da paleta ou do produto é escolhida, a faixa é solta, o campo de código é deixado ou o botão `Enter` é pressionado, o botão de retorno ao herdado é pressionado — o elemento envia, uma vez, o `change`. Ambos os eventos têm o mesmo `event.detail`:

| Campo | Conteúdo |
| :--- | :--- |
| `value` | nome da cor da paleta ou código; string vazia — novamente ativo herdados |
| `name` | valor do atributo `name` |
| `theme`, `variables`, `css`, `checks` | com `theme` e `brand` com cor: tema, suas variáveis, regra CSS para `:root` e strings de verificação de cor |

Exemplo de seção [Cor da marca](#cor-da-marca) escreve esses eventos no log. `setValue(value)` define a cor da mesma forma que uma pessoa e envia `change`, se a cor mudou; `clear()` — o mesmo que `setValue('')`.

### Valor no formulário

Com o atributo `name`, o elemento coloca em forma um campo oculto com esse nome. O seu valor é a cor selecionada, e enquanto isso, o herdado — uma string vazia — continua ativo, portanto, a forma transmite "não definido" sem código adicional. Tente no exemplo no início da página.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### Tema por código

A cor personalizada é conveniente para salvar uma única vez e depois não manter o campo na página: `css` em `detail` eventos `change` — regra pronta para tema. Salve-o em CSS do site (conforme acordado — em `@layer project`), e o tema será aplicado em cada página.

O mesmo cálculo está disponível no código: `SF.ThemePalette` chega à página juntamente com o campo de cor do tipo `theme` ou `brand`.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| Função | Descrição |
| :--- | :--- |
| `themeFromColor(color, options)` | tema do cor `#rgb` ou `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | tema de tom e intensidade |
| `colorToHct(color)` | como a cor é lida: `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | variáveis de tema `{nome: valor}`: tons e níveis parcialmente transparentes |
| `themeToCss(theme, selector)` | regra CSS com as mesmas variáveis do seletor, padrão `:root` |
| `applyTheme(theme, target)` | Escreve as variáveis no estilo integrado `target` e retorna uma função que as remove |

Servidor ou build do projeto invoca os mesmos métodos a partir dos fontes SIMAI Framework: arquivo `src/core/js/theme-palette.js` do repositório aberto [ `simai/ui-source` ](https://github.com/simai/ui-source). Modelo HCT — do pacote Google `material-color-utilities` (licença Apache-2.0).

## Acessibilidade

- Campo — grupo; seu nome — `label`, sem legenda visível — `aria-label`.
- Exemplo — botão: `Tab` transfere o foco para ele, `Enter` ou `Space` abrem a janela, `Escape` a fecham.
- Ícone de retorno no campo — próxima parada `Tab` após o valor; seu nome e dica — «Retornar herdados» ou, com a cor própria, «Retornar cor SIMAI»; `clear-label` define suas palavras.
- Na janela de cor — botões com os nomes: «Azul», «Cor personalizada #1f6feb»; a cor selecionada está marcada. O campo de intensidade, as faixas de tom e de transparência são chamados com seus valores: «tom 210°», «nível de transparência 50 %».
- As linhas de validação do `brand` — texto normal abaixo do campo, que é lido pelo leitor de tela juntamente com o campo.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Altura do campo, como no sf-input (1/3, 1/2, 1, 2, 3), para que a cor ao lado do campo de texto fique alinhada com ele. |
| `appearance` | texto | `bordered` | `bordered`, `outlined`, `plain` | Borda da amostra: bordered usa uma linha fina de outline-variant, outlined usa uma borda mais visível e plain não tem borda. A cor fica dentro da amostra em todos os estilos. |
| `variant` | texto | `field` | `field`, `theme`, `brand` | field mostra amostra, valor e seta e abre o seletor de cores do Framework. theme mostra apenas o círculo da cor atual e abre o mesmo seletor, sem texto ou linha de tema. brand mostra o campo na tela de aparência, com as observações de themeChecks abaixo. theme e brand atualizam o tema do target durante a escolha (SF.ThemePalette gera quatro paletas dinâmicas e o preenchimento --sf-brand e --sf-on-brand do cabeçalho e da capa). As cores de status permanecem fixas. Ao confirmar, o campo guarda o código da cor sem transparência. |
| `target` | texto | vazio | — | Variante theme ou brand: CSS- seleção de elemento, para o qual é aplicada a temática variáveis em style (visualização na tela de configurações, para que a administração mantenha suas cores); vazio — raiz do documento. Seleção que não encontra nada, não aplica a temática em nenhum lugar. |
| `swatches` | texto | vazio | — | Cores que já estão no produto, separadas por vírgula: cada #hex, #hex|Nome ou nome da paleta (blue|Nome); o nome pode conter espaços. A parte sem nome pode listar vários cores separadas por espaço. Elas aparecem na primeira linha da paleta na janela, para que a pessoa escolha a cor do brand, e não tente descobrir o código com o olho. |
| `palette` | booleano | sim | — | Exibe as dezesseis cores da paleta estática. O valor armazenado é um nome estável, como blue. O campo mostra o nome traduzido e o tema escolhe o tom 50 no tema claro ou 70 no escuro. Com palette="false", exibe apenas as cores do produto ou a opção de cor personalizada. |
| `custom` | booleano | sim | — | Sugere a janela "O meu", a cor: faixa de tons, pincel, onde há no navegador, faixa de tom e a linha inferior "código \| Aplicar". `custom="false"` deixa apenas a paleta (rótulos, séries de gráficos). Sem paleta, "O meu" é sempre sugerido. |
| `alpha` | booleano | não | — | Pode o seu cor ter transparência parcial: são desenhadas faixas de transparência e o campo %, o valor pode ser #rrggbbaa. Sem isso, o código de transparência mantém a cor e perde a transparência, enquanto os códigos de cor parcial recentes não são exibidos. |
| `clearable` | booleano | não | — | É possível retornar a cor selecionada à herdada. Com o opção `theme`: o segundo botão retorna a temática para o que estava na página antes da alteração (cor SIMAI Framework, se a página não definir sua própria). |
| `disabled` | booleano | não | — | — |
| `readonly` | booleano | não | — | Exibe a cor sem permitir alterações, como `readonly` em sf-input. A amostra e o nome ou código usam a cor do texto, e a borda usa `outline-variant`. Não há seta, painel nem restauração. O campo não acrescenta uma parada de Tab. O leitor de tela lê nome e valor, e o formulário envia o valor. O modo de leitura do cartão de registro usa essa apresentação (`module.smart-field-renderers`). Já `disabled` indica um campo temporariamente indisponível. |
| `name` | texto | vazio | — | Nome no formulário. Abaixo dele, oculto input transmite o valor; está vazio enquanto o cor atualizado é herdado. |
| `label` | texto | vazio | — | Rótulo do campo acima da linha, como no `sf-input`; esse mesmo é o nome do campo de escolha de cor. Para o nome sem rótulo visível, escreva `aria-label`. |
| `hint` | texto | vazio | — | Dica abaixo do campo, como em sf-input. Usa a tipografia do rótulo, um nível abaixo do valor. |
| `help` | texto | vazio | — | Explicação exibida após o rótulo pelo botão de interrogação (sf-help-mark, estilo C133), conforme C153 (8) e `help` de sf-input. O botão usa o tamanho do rótulo e mantém a altura da linha. O nome inclui o assunto (“Saiba mais sobre [rótulo]”). Sem texto de ajuda ou rótulo, o botão fica oculto. |
| `invalid` | booleano | não | — | Estado de erro: a borda extrema e a linha abaixo do campo adotam a cor de erro. |
| `error-message` | texto | vazio | — | Erro no campo em vez de dica, enquanto o campo possui erro. |
| `choose-label` | texto | — | — | Palavras do exemplo de cor. Sem atributo do componente, pega o texto na linguagem da página (em inglês — «Choose a colour»). |
| `clear-label` | texto | — | — | Palavras no elemento que retorna a cor herdada. Sem configuração — no idioma da página; com `variant`  `theme` por padrão as palavras do tema, com `variant`  `brand` — as palavras do marca («Retornar a cor SIMAI»). |
| `value` | texto | vazio | — | Cor: nome da paleta (red, orange, amber, yellow, lime, green, teal, cyan, sky, blue, indigo, violet, purple, pink, brown, gray), o mesmo em todos os idiomas, ou código de cor próprio #rrggbb (ou #rrggbbaa com transparência; #rgb e #rgba são lidos e armazenados na forma completa, minúscula). Vazio — nada selecionado, a cor herdada é aplicada. As opções theme e brand armazenam o código. |
| `inherited-value` | texto | vazio | — | Cor que é aplicada enquanto nada não está selecionado. Exibida como herdada, e não como selecionada: assim, "não definido" e "o mesmo cor" não se confundem, e ao mudar o tema a cor também muda com ele. |
| `inherited-text` | texto | vazio | — | Texto exibido no lugar do valor, enquanto nada não foi selecionado. Se não for especificado, é usado o idioma da página. |
| `reset-label` | texto | vazio | — | Nome disponível do botão que retorna à cor herdada; `clear-label` também o define. Se não definido — na linguagem da página («Restaurar a cor herdada», «Reset to inherited»). |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Modelo usado para desenhar o elemento. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `clear()` | booleano | Retorna a cor herdada; o mesmo que setValue(""). Retorno se o valor mudou. |
| `setValue(value: string)` | booleano | Define e fixa a cor da mesma forma que o usuário: normaliza, reflete no value e envia o input, em seguida o change, se a cor for diferente da fixada. Retorna se o valor foi alterado. |
| `resetToInherited()` | booleano | Retorna o campo para o valor herdado, como um botão de reset: envia o `sf-field-reset` cancelável, limpa seu valor e coloca o foco no campo. Retorna o `false` se não houver nada para resetar, o campo estiver inacessível ou somente para leitura, ou se o evento foi cancelado. |
| `openPicker(options?: object)` | booleano | Abre a janela de cor na aba de onde foi obtido o valor, ou na {view: 'palette' \| 'own'}. {anchor} posiciona a janela no elemento da página e, ao fechá-la, devolve o foco a ele (por exemplo, à linha do menu de configurações), e não ao campo. Retorna se a janela está aberta (false, enquanto o campo está desligado). |
| `closePicker(options?: object)` | booleano | Fechar a janela de cores e retornar o foco para o botão, se não for especificado {restoreFocus: false}. Retornar true. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | A escolha do valor foi confirmada. O evento ocorre uma vez ao escolher uma amostra, soltar o ponteiro após arrastar, sair do campo de código, pressionar Enter, soltar uma tecla na faixa ou limpar. Inclui valor e nome no formulário. Um valor vazio volta à cor herdada. Para variant theme ou brand com valor, também inclui o tema, suas variáveis (quatro paletas e preenchimento da marca), o CSS como regra:root e as verificações, com os mesmos nomes dos eventos de sf-theme-generator. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | A cor mudou: em cada passo de arrastre no campo de tons ou na faixa, em cada tecla no campo de código, que fornece a cor, e antes de cada change. carrega valor e nome na forma. Em variant, theme ou brand — o tema, as variáveis, css e as verificações, como change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | A pessoa clicou em "reiniciar para herdado". Esse evento é comum para todos esses campos: o formulário ouve imediatamente e diferencia por `detail.tag`. Chega até a limpeza; `preventDefault()` salva o valor. Caso contrário, o campo é limpo, envia um `change` normal, novamente exibe o valor herdado e recebe o foco. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-color>`, contrato `smart.input-color`, versão `1.20.4` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como grupo. Forneça um rótulo ou `aria-label`. Teclas: `Tab`, `Enter`, `Espaço` e `Esc`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-color` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-color` |

## Veja também

- [Palácio](/pt-br/guide/colour/palettes/) — cores da paleta e como as paletas de tema são construídas a partir de uma única cor.
- [Temas](/pt-br/guide/colour/themes/) — tema clara e escura e tema próprio do projeto.
- Exemplos de uso: [“Fonte e cor”](/pt-br/recipes/edit/brand-theme/)
