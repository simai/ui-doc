---
title: "Campo de texto"
description: "Receba uma linha de texto, como nome, e-mail, senha, telefone ou endereço, com rótulo, dica, mensagem de erro e máscara de entrada."
---

# Campo de texto

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.0]{variant=outline scheme=on-surface size=1/2}

O campo recebe uma linha de texto, como nome, e-mail, senha, telefone, endereço de site ou termo de busca. Pode ter rótulo, dica e mensagem de erro. O formulário envia o valor como faria com um campo nativo.

O mesmo para as classes — [Campos de texto](/pt-br/components/forms/inputs/): para marcação estática sem JavaScript.

## Exemplo

Preencha o formulário e clique em «Agendar». Um campo obrigatório vazio ou e-mail incompleto exibirá um erro; corrija o valor e saia do campo — o erro desaparecerá. O diário de exemplo mostra eventos e valores enviados.

:::example {id="smart-components/inputs/overview" label="Solicitação" preview=sandbox log_console=true log_open=false}
:::

O campo precisa de rótulo e nome para a forma:

```html
<sf-input label="E-mail corporativo" name="email" input-type="email" required></sf-input>
```

## Quando usar

- **Valor em uma linha, que a pessoa digita sozinha**: nome, e-mail, senha, telefone, endereço do site, consulta.
- **Número impresso inteiro**: soma, peso, dimensão — campo com `input-type="number"`, veja [Tipo de valor](#tipo-de-valor).

## Quando evitar

- **Texto em várias linhas** — [Campo de texto multilinha](/pt-br/smart/forms/textarea/).
- **Um pequeno número inteiro que é alterado passo a passo**: quantidade de produto, hóspedes — [Quantidade](/pt-br/smart/forms/quantity/).
- **Escolha entre opções conhecidas** — [Botões de opção](/pt-br/smart/forms/radio/) para várias visíveis, [Seleção por busca](/pt-br/smart/forms/lookup/) para lista longa de pessoas ou objetos.
- **Data ou hora** — [Seletor de data e hora](/pt-br/smart/forms/datepicker/).
- **Telefone com seleção de país** — [Código do país](/pt-br/smart/forms/country-code/).

## Tarefas comuns

### Rótulo e dica

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [Referência](#atributos)

O rótulo identifica o campo visualmente e para o leitor de tela. A dica abaixo permanece visível. `placeholder` mostra um exemplo de formato enquanto o campo está vazio e desaparece após a digitação. `required` acrescenta um asterisco ao rótulo e impede o envio sem valor. `help` acrescenta uma interrogação que abre uma explicação sem aumentar a altura do rótulo.

:::example {id="smart-components/inputs/label" label="Rótulo e busca" preview=inline}
:::

Se a página exibir o rótulo separadamente, ou se o campo estiver em um painel sem rótulo visível, como a busca do exemplo, informe `aria-label`. O leitor de tela recebe o nome na entrada interna. Quando há um rótulo visível, `aria-label` não tem efeito. Use os slots `hint` e `error` para incluir marcação na dica e na mensagem de erro.

Lugares para [Botão de ajuda](/pt-br/smart/feedback/help-mark/) na linha de rótulo não existem. O campo com dica para o rótulo agrupa em classes — veja [Faixas de texto com explicação para assinatura](/pt-br/components/forms/inputs/#campo-com-ajuda-junto-ao-rótulo).

### Tipo de valor

`input-type`, `autocomplete`, `inputmode` • por padrão `input-type="text"` • [referência](#atributos)

O tipo informa ao navegador qual o valor do campo: ele verifica o e-mail e o endereço do site, oculta a senha, sugere preenchimento automático e a tecla de entrada apropriada. `minlength`, `maxlength` e `pattern` o navegador também verifica antes de enviar o formulário.

:::example {id="smart-components/inputs/types" label="Tipos de valor" preview=inline}
:::

| Valor | Quando usar |
| :--- | :--- |
| `text` | nome, título, qualquer texto na linha |
| `email` | e-mail: o navegador verificará o endereço, o número de telefone exibirá a tecla com «@» |
| `password` | senha: os símbolos estão ocultos |
| `tel` | telefone: teclado com dígitos; formato define [Masca](#máscara) |
| `url` | endereço do site: o navegador verificará que ele é completo |
| `search` | busca por página ou lista |
| `number` | número impresso inteiro: total, peso; `min`, `max` e `step` definem limites e passo |

Para um pequeno número inteiro, que é mais fácil de alterar com os botões «−» e «+», use [Quantidade](/pt-br/smart/forms/quantity/).

### Ícone e texto no campo

`icon-start`, `text-start`, `text-end`, `hint-icon` • [Referência](#atributos)

O ícone inicial indica o conteúdo esperado. O texto inicial mostra um prefixo fixo, como “https://” ou “+55”, que fica fora do valor. O texto final pode mostrar uma unidade ou moeda, e um ícone na extremidade pode indicar ajuda. Início e fim seguem a direção da escrita, inclusive em páginas da direita para a esquerda. Os slots `start` e `end` aceitam conteúdo personalizado.

:::example {id="smart-components/inputs/composition" label="Ícone e texto" preview=inline}
:::

Ícones decorativos: o significado que eles carregam, repita na etiqueta ou dica.

### Limite de caracteres e contador

`maxlength`, `counter`, `minlength` • [Referência](#atributos)

Com `maxlength`, o contador de caracteres aparece no final da linha, ao lado do campo, quando o valor atingir 80% do limite; acima do limite, o contador e a caixa tornam-se a cor de erro. `counter` mostra o contador sempre. Se o campo for curto, `minlength` a forma não será enviada.

:::example {id="smart-components/inputs/counter" label="Contador de caracteres" preview=inline}
:::

### Ícones de ação no campo

`clearable`, `input-type`, `shortcut` • [Referência](#atributos)

Ações do campo — ícones dentro da caixa, no final: sem fundo, em repouso com a cor de explicações, ao passar o mouse e ao clicar com a cor do texto. Zona de clique — toda a altura do campo, a borda de foco delimita o ícone em si.

- `clearable` coloca o rótulo "Limpar", enquanto houver texto no campo: ele limpa o campo, notifica sobre isso por meio dos eventos `input` e `change` e devolve o foco para o campo. O ícone de exclusão no campo de busca (`input-type="search"`) já está presente sem configuração — em vez do ícone do navegador.
- No campo da senha (`input-type="password"`) — ícone "Mostrar senha"; após o clique, o ícone fica com risco, e a senha pode ser novamente ocultada.
- `shortcut` desenha no final do campo a combinação de teclas, por exemplo ⌘K.. Isso é apenas uma dica: ouve a combinação de página.

Do texto até a borda, os ícones estão dispostos da seguinte forma: limpeza, em seguida a ação do campo (olho), depois seta ou calendário nos campos com seleção. Os botões fora dos campos — nas painéis, tabelas, cabeçalhos de janelas — permanecem com fundo.

:::example {id="smart-components/inputs/actions" label="Limpar, mostrar senha e usar atalhos"}
:::

### Máscara

`mask`, `mask-pattern`, `mask-options` • [Referência](#atributos)

A máscara ajuda a digitar um telefone, número de documento ou código no formato esperado. No exemplo, digite o DDD e os nove dígitos do celular. A máscara acrescenta parênteses, espaço e hífen.

:::example {id="smart-components/inputs/mask" label="Telefone com máscara" preview=sandbox log_console=true log_open=false}
:::

Na máscara, `0` representa um dígito, `a` uma letra, `*` qualquer caractere e `{…}` uma parte fixa, como `+{55}` no exemplo. `\` permite usar o caractere seguinte literalmente. Os demais caracteres apenas aparecem no campo. O valor conserva o formato, por exemplo `+55 (11) 91234-5678`. `mask-lazy="false"` mostra a máscara inteira desde o início. `mask-placeholder-char` define o caractere de posição vazia. `mask-options` aceita todas as opções em uma string JSON, por exemplo, a máscara numérica `{"mask": "Number"}`. Consulte a sintaxe e as opções numéricas em [“Fóis de texto”](/pt-br/components/forms/inputs/#máscara-de-entrada).

A máscara orienta a digitação. Valide o valor também no servidor.

### Valor herdado

`inherited-value`, `inherited-text`, `reset-label` • [Referência](#atributos)

Enquanto o campo não tiver valor próprio, ele pode mostrar um valor herdado, como o nome definido nas configurações do site. Esse texto aparece com a cor de dica e a indicação “herdado”, mas o formulário não o envia. Digite um nome e acione o botão de restauração no fim do campo para voltar ao valor herdado.

:::example {id="smart-components/inputs/inherited" label="Nome do remetente" preview=sandbox log_console=true log_open=false}
:::

Antes do reset chega um evento cancelável `sf-field-reset`; do código do reset faz `resetToInherited()`.

## Aparência

### Estilo

`appearance` • padrão `bordered` • [referência](#atributos)

Campo com borda — visual padrão em qualquer lugar e em qualquer forma. Preenchimento — apenas para busca e filtros acima de tabelas ou listas, em áreas brancas; em áreas cinzas, na placa cinza e em fundo colorido, ele se mistura ao local. Os tipos não se misturam em uma mesma forma ( [Forma: Fonte e grupo](/pt-br/guide/colour/forms/#como-escolher-a-aparência-dos-campos)).

:::example {id="smart-components/inputs/appearance" label="Estilos" preview=inline}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

O tamanho coloca o campo em uma linha com os botões: cada campo de tamanho tem uma altura igual com o botão do mesmo tamanho, conforme o exemplo. `1/3` — busca compacta na panela, `3` — busca grande na página inicial.

:::example {id="smart-components/inputs/sizes" label="Tamanhos" preview=inline}
:::

### Arredondamento dos cantos

`radius` • padrão `default` • [referência](#atributos)

Arredondamento repete os botões ao redor: `rounded` — para busca ao lado dos botões arredondados, `square` — para o campo que se conecta com os outros.

:::example {id="smart-components/inputs/radius" label="Arredondamento dos cantos" preview=inline}
:::

## Estados

### Desabilitado

`disabled` • [Referência](#atributos)

O campo inacessível não pode ser modificado e permanece na forma.

:::example {id="smart-components/inputs/state-disabled" label="Campo desabilitado"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

O valor apenas para leitura pode ser destacado e copiado, e ele sai com o formulário.

:::example {id="smart-components/inputs/state-readonly" label="Somente leitura"}
:::

### Erro

`invalid`, `error-message` • [Referência](#atributos)

O erro mostra que o valor deve ser corrigido: a mensagem aparece no lugar da dica e está associada ao campo. A página exibe e remove o erro. Adicione o endereço no exemplo e saia do campo — o erro desaparecerá.

:::example {id="smart-components/inputs/state-error" label="E-mail com erro" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

O campo retorna ao seu aspecto normal — a borda de erro, a mensagem e o `aria-invalid` desaparecem.

## Uso por código

### Valor e eventos

`value`, `default-value` • [Referência da classe](#eventos)

`<sf-input>` contém uma entrada nativa `<input>` com `name`. Por isso, o valor aparece em `FormData` e acompanha o envio. `value` é um valor controlado pela página: ao renderizar novamente, o campo o exibe. `default-value` define apenas o valor inicial e permite que o componente mantenha as edições da pessoa. A propriedade `value` lê ou define o valor atual.

| Evento | Quando é disparado |
| :--- | :--- |
| `input` | a cada alteração durante a digitação |
| `change` | valor aceito: pessoa saiu do campo |
| `sf-field-reset` | Pessoa clicou em reset para o valor herdado |

`input` e `change` — eventos do próprio campo, eles surgem através de `<sf-input>`; `detail` não possui, o valor é lido em `event.target.value`. Os eventos são visíveis no log sob [Exemplo](#exemplo).

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` move o foco para o campo; `getInputElement()` retorna o próprio `<input>`, se forem necessários seus métodos, por exemplo, `checkValidity()`.

## Acessibilidade

- Defina a legenda visível no `label`: ela está ligada ao campo e dá a ele um nome. Um único nome `placeholder` é atribuído. Se a legenda exibir a página, passe o `aria-label`.
- A dica e a mensagem de erro estão ligadas ao campo através do `aria-describedby`; quando `invalid`, o campo recebe `aria-invalid` e `aria-errormessage`, e sem isso, `aria-invalid` é removido.
- Ícones nos cantos do campo são decorativos: o significado que eles carregam, repita na etiqueta ou dica.
- O campo ocupa uma posição na ordem de `Tab`, mantém visível o indicador de foco pelo teclado e usa a edição de texto nativa.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Nível da escala de controles. A altura corresponde a sf-button e sf-button-icon do mesmo tamanho. sf-input e os campos da família aceitam os cinco tamanhos: busca, quantidade, data, código, cor, telefone, texto multilinha, texto formatado, lista suspensa, arquivos e imagem. |
| `width` | texto | vazio | vazio, `short`, `medium`, `long` | Largura do campo de acordo com o valor para o qual foi criado: `short` — 20 caracteres de largura da escada (`--sf-field--width-short`; data, número, código), `medium` — 28 (nome, telefone), `long` — 44 (caminho, e-mail, endereço). O campo não é mais largo do que isso nem do que o contêiner abaixo dele; os caracteres seguem o tamanho da fonte, densidade e telefone (160 / 224 / 352 px com texto de 16, 140 / 196 / 308 em densidade compacta e no telefone). Vazio por padrão — toda a largura do contêiner. |
| `radius` | texto | vazio | vazio, `default`, `square`, `rounded` | Arredondamento do campo, como no botão `radius`: vazio e `default` — quadrado arredondado, `square` — sem arredondamento, `rounded` — bala (campo de busca ao lado dos botões circulares). `--sf-input-radius` mais forte. |
| `appearance` | texto | `bordered` | `bordered`, `filled`, `hidden`, `plain` | Tipo do campo: dentro de uma caixa, com preenchimento ou oculto. `plain` — sem borda, preenchimento e arredondamento, texto no lado do campo, ao focar a linha de cor no final `primary`: assim o valor está na posição de busca da panela (linha do valor da janela de filtro pelo campo). |
| `label` | texto | vazio | — | Rótulo visível acima do campo, cor do texto uma degradação abaixo do valor (14 ao lado do valor 16, 14 e no telefone; C153 (1)); ela indica o elemento integrado. Sem ela defina `aria-label`. |
| `required` | booleano | não | — | O campo deve conter um valor: a assinatura recebe a marcação de obrigatoriedade — «*» na cor da assinatura (C153 (2); o componente integrado informa uma única vez que isso significa: «* — campos obrigatórios»), e o elemento integrado — restrição `required`. |
| `placeholder` | texto | vazio | — | Exemplo de texto em campo vazio, cor suave; desaparece com o primeiro caractere e a etiqueta não é usada. |
| `input-type` | texto | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | Tipo da entrada nativa `input`: `text`, `email`, `password`, `search`, `tel`, `url` ou `number` (com `min`, `max` e `step`). A entrada numérica oculta as setas do navegador e usa dígitos de largura fixa (C153 (7)). Para números exatos com unidade ou incrementos, use sf-input-quantity (`steppers="none"`). |
| `autocomplete` | texto | vazio | — | Dica de preenchimento automático para o navegador, como `autocomplete` (email, tel, current-password, off). Vazio — não é escrito. |
| `inputmode` | texto | vazio | vazio, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Qual teclado será aberto pelo telefone, como `inputmode` do navegador (numeric, decimal, tel, email, url, search). Vazio — teclado do tipo campo. |
| `minlength` | texto | vazio | — | Número mínimo de caracteres do valor, como `minlength` do navegador; um valor mais curto é incorreto. Vazio — sem limite. |
| `maxlength` | texto | vazio | — | Número máximo de caracteres (C153 (10), C141 (1)). O contador aparece no fim da linha de mensagem a partir de 80% do limite. Acima dele, contador e borda indicam erro, o campo fica inválido (`too-long`) e o formulário bloqueia o envio. O texto é preservado, diferentemente do limite nativo `maxlength`. Campos com máscara conservam o limite nativo. Sem valor, não há limite nem contador. |
| `counter` | booleano | não | — | Com `maxlength`: o rótulo é exibido sempre, e não apenas com 80 % do limite (C153 (10), C141 (1)). |
| `pattern` | texto | vazio | — | Expressão regular a que deve corresponder todo o valor, como o de `pattern` do navegador; um valor que não coincidir será incorreto. |
| `min` | texto | vazio | — | O menor número no campo numérico (`input-type="number"`); se o número for menor — erro. Válido apenas para outros tipos. |
| `max` | texto | vazio | — | O maior valor no campo numérico (`input-type="number"`); o número maior — erro. Válido apenas para outros tipos. |
| `step` | texto | vazio | — | Passo do campo numérico: por padrão `1`, `any` — qualquer número; número não no passo — erro. Para outros tipos não é aplicado. |
| `hint` | texto | vazio | — | Linha de dica abaixo do campo; em caso de erro, exibe a mensagem de erro no local. |
| `help` | texto | vazio | — | Explicação exibida ao acionar a interrogação após o rótulo (sf-help-mark, estilo C133; C153 (8)). O botão usa o tamanho do rótulo, um nível abaixo do valor, com `--sf-space-1/4` após a última palavra. A altura da linha permanece a mesma. O nome informa o assunto (“Saiba mais sobre [rótulo]”). Sem explicação, o botão fica oculto. |
| `default-value` | texto | vazio | — | O valor com o qual o campo começa e ao qual retorna ao resetar o formulário, sem controle sobre ele posteriormente. Vazio — é usado o `value`. |
| `name` | texto | vazio | — | Nome, pelo qual o valor é removido da forma, como `name` do navegador. |
| `icon-start` | texto | vazio | — | Ícone no início do campo antes do valor (lupa, envelope). Vazio — não há ícone. |
| `text-start` | texto | vazio | — | Curto texto no início do campo, antes do valor: par `text-end` (C153 (9)): «https://», «@», «+7». Cor da dica, com margem no campo, não parte do valor; descreve o elemento integrado. Vazio — não há texto. |
| `text-end` | texto | vazio | — | Texto curto no final do campo após o valor: unidade ou moeda (kg, BRL, %). Vazio — não há texto. |
| `shortcut` | texto | vazio | — | Atalho exibido no fim do campo em teclas discretas, um nível de texto abaixo do valor. Separe as teclas com `+`, por exemplo `mod+k` (⌘K no Mac, Ctrl K nos demais sistemas), `shift+mod+p`, `/` ou `escape`. `mod` representa Cmd nos aparelhos Apple e Ctrl nos demais. O atalho também aparece em `aria-keyshortcuts` do campo. A aplicação deve implementar a ação. Se estiver vazio, não há indicação de teclas. |
| `hint-icon` | texto | vazio | — | Ícone de dica no final do campo (info, help). Vazio — ícone não há. |
| `disabled` | booleano | não | — | O campo não aceita digitação nem foco e não sai da forma; parece inacessível. |
| `readonly` | booleano | não | — | O valor pode ser lido, destacado e copiado, mas não alterado; ele desaparece com o formulário. Em vez da borda do campo — uma linha da área. |
| `clearable` | booleano | não | — | Mostra um botão “Limpar” (×) no fim do campo quando há valor (C123). Acioná-lo limpa o campo, dispara `input` e `change` e devolve o foco à entrada. O botão fica fora da ordem de Tab. Pelo teclado, Escape limpa o campo e, se ele já estiver vazio, o evento segue normalmente. Em campos de busca (`input-type` `search`), o componente oferece esses recursos por padrão e substitui o botão nativo do navegador. |
| `invalid` | booleano | não | — | A página pode marcar o valor como inválido, aplicar a borda de erro e `aria-invalid` na entrada interna e mostrar `error-message` abaixo. Sem erro externo, o campo usa a validação própria (C153 (3)). Ao tentar enviar, todos os campos inválidos mostram o erro e o primeiro recebe foco. Depois, a validação ocorre ao sair de um campo alterado. A mensagem do componente desaparece assim que o valor se torna válido. A página dispensa o balão nativo do navegador. |
| `error-message` | texto | vazio | — | Texto abaixo do campo, enquanto o valor estiver incorreto, em cor de erro, em vez de dica; para tecnologias de auxílio — mensagem de erro do campo. |
| `mask` | booleano | não | — | Habilita a máscara de entrada: o conjunto é mantido `mask-pattern` (ou `mask-options`), os símbolos constantes desenham a máscara. |
| `mask-pattern` | texto | vazio | — | Máscara com o `mask` habilitado: `0` — dígito, `a` — letra, `*` — qualquer símbolo, `{...}` — parte constante, que permanece no valor, `[ ]` — rabo opcional, `\` bloqueia o próximo símbolo; os demais símbolos são exibidos apenas. Exemplo: `+{55} (00) 00000-0000`. |
| `mask-lazy` | texto | vazio | — | Com a máscara: `true` (ou vazio) exibe símbolos constantes apenas ao digitar, `false` — toda a máscara com símbolos de preenchimento imediatamente. |
| `mask-placeholder-char` | texto | vazio | — | Com máscara e `mask-lazy` false, define o caractere das posições ainda vazias. Se omitido, usa o caractere da máscara, `_`. |
| `mask-options` | texto | vazio | — | Configuração completa da máscara no JSON — para o que não pode ser expresso `mask-pattern`; mais importante `mask-pattern`. O JSON incorreto não é considerado. |
| `value` | texto | vazio | — | Valor atual. Se a página o escrever, ela controla o campo; a propriedade `value` lê o digitado. |
| `aria-label` | texto | vazio | — | Nome do campo para o leitor de tela, se não houver rótulo visível. |
| `inherited-value` | texto | vazio | — | Valor herdado da configuração superior, da marca ou do tema quando o campo não tem valor próprio. Aparece na cor de dica com a indicação “herdado”, e o valor enviado pelo formulário continua vazio. Depois que a pessoa define um valor próprio, o botão de restauração permite voltar ao herdado. O campo numérico, sf-input com inputmode numeric ou decimal, também aceita esse atributo. |
| `inherited-text` | texto | vazio | — | Palavras do rótulo, que são visíveis, enquanto o valor herdado está ativo. Se não estiver definido — na língua da página («herdado», «inherited»). |
| `reset-label` | texto | vazio | — | Nome disponível do rótulo do botão que retorna o campo ao valor herdado. Se não especificado — na linguagem da página («Resetar para herdado», «Reset to inherited»). |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `getInputElement()` | objeto ou vazio | Retorna o campo de entrada dentro do elemento ou `null`, enquanto ele não for desenhado. |
| `onInput(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `input` no elemento e retorna o próprio elemento. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `change` no elemento e retorna o próprio elemento. |
| `onKeyUp(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `keyup` no elemento e retorna o próprio elemento. |
| `onKeyDown(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `keydown` no elemento e retorna o próprio elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusin` no elemento e retorna o próprio elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusout` no elemento e retorna o próprio elemento. |
| `resetToInherited()` | booleano | Retorna o campo para o valor herdado, como um botão de reset: envia o `sf-field-reset` cancelável, limpa seu valor e coloca o foco no campo. Retorna o `false` se não houver nada para resetar, o campo estiver inacessível ou somente para leitura, ou se o evento foi cancelado. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `null` | O valor foi aceito — a pessoa saiu do campo; `detail` não. |
| `input` | `null` | O valor muda conforme a digitação; `detail` não. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | A pessoa clicou em "reiniciar para herdado". Esse evento é comum para todos esses campos: o formulário ouve imediatamente e diferencia por `detail.tag`. Chega até a limpeza; `preventDefault()` salva o valor. Caso contrário, o campo é limpo, envia um `change` normal, novamente exibe o valor herdado e recebe o foco. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input>`, contrato `smart.input`, versão `1.17.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como um campo de texto; precisa de rótulo ou `aria-label`; com teclado: `Tab`; edição normal do texto. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input` |

## Veja também

- [Campo de texto multilinha](/pt-br/smart/forms/textarea/) — texto em várias linhas.
- [Seletor de data e hora](/pt-br/smart/forms/datepicker/) — escolha da data.
- [Campos de texto](/pt-br/components/forms/inputs/) — o mesmo campo na marcação estática.
- Receitas: [“Cópia”](/pt-br/recipes/notify/copy/), [“Funda com forma”](/pt-br/recipes/edit/dialog-form/), [“Painel acima da lista”](/pt-br/recipes/find/list-toolbar/), [“Gaste e erros na forma”](/pt-br/recipes/edit/save-and-errors/), [“Lista de registros”](/pt-br/recipes/find/resource-list/), [“A remoção”](/pt-br/recipes/remove/delete/), [Filtros em cortinas](/pt-br/recipes/find/filter-drawer/), [“Fórma de configuração”](/pt-br/recipes/edit/settings-form/)
