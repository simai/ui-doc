---
title: "Formulário"
description: "Monte um formulário a partir da descrição dos campos. Configure rótulos, obrigatoriedade, dicas, erros, agrupamento, layout, botões, visualização e resposta."
---

# Formulário

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

Descreva os campos e seus valores para o componente montar rótulos, indicadores de obrigatoriedade, botões de ajuda, dicas, erros, grupos, layout, resumo de erros e botões. O formulário usa o mesmo módulo de campos dos cartões de registro, tabelas e filtros do SIMAI Framework. Use-o para editar registros, configurar páginas e blocos ou receber solicitações. Para um menu de configurações, consulte [Configurações](/pt-br/smart/navigation/settings/). Para montar o formulário manualmente, consulte [Campos de formulário](/pt-br/guide/components/form-fields/).

## Exemplo

Limpe "Texto" e "Link" e clique em "Salvar": erros aparecem nos campos, acima da forma — resumo com links. Código — na aba JavaScript.

:::example {id="smart-components/form/overview" label="Botão no e-mail" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## Marcação

Campos, grupos e valores são definidos pelo bloco de configurações `<script type="application/json" data-sf-settings>` ou pelas propriedades do script; `label` — nome do formulário para o leitor de tela.

```html
<sf-form label="Botão">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "Texto", "propertyType": "string", "required": true}],
     "value": {"text": "Saiba mais"}}
  </script>
</sf-form>
```

Descrição do campo — tipo e parâmetros do registro de campos ( `propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, dinheiro — `currency`, `currencies`, `currencyDisplay`) e chaves da forma:

| Chave | O que define |
| :--- | :--- |
| `key` | Nome do valor em `value`. |
| `label` | Rótulo acima do campo; com ele também é nomeado o elemento hospedeiro. |
| `hint` | Dica abaixo do campo; o erro aparece no local dele. O leitor de tela lê a dica juntamente com o campo. |
| `help` | Explicação sobre o sinal «?» após a etiqueta. |
| `width` | `short` — não maior que 20 caracteres, `medium` — 28 caracteres, `full` — preenche toda a linha. Sem ele, o campo fica alinhado com o vizinho. |
| `group` | Chave do grupo de `groups`. |
| `when` | Quando o campo é exibido, necessariamente e acessível — veja [Condições de exibição dos campos](#condições-de-exibição-dos-campos). |

`groups` — grupos `{key, label}` por ordem. De duas grupos cada — conjunto de campos com título, entre grupos linha. Escolha curta, até cinco opções, a forma desenha os botões de opção ou checkboxes em grupo; longa — com lista suspensa. `readonly: true` exibe o valor como texto, e não como campo desativado. O campo do tipo, que o módulo de campos não desenha, não é exibido.

## Variantes

### Rótulos

`labels` • padrão `top` • [referência](#atributos)

| Valor | Quando usar |
| :--- | :--- |
| `top` | Rótulo acima do campo: solicitação, revisão de registro, formulário na janela. |
| `start` | Nas páginas de configurações e nas fichas do painel administrativo, os rótulos ficam em uma coluna ao lado dos campos quando a janela tem pelo menos 44rem de largura e o formulário tem mais de 20rem. Nos demais casos, cada rótulo fica acima do campo. |

A distribuição da forma escolhe sua largura, e não a largura da janela: a partir de 44rem, os campos sem `width` ficam dois por linha, já a partir daí — um por coluna.

:::example {id="smart-components/form/labels" label="Rótulo acima e à esquerda do campo"}
:::

## Estados

### Visualização

`mode` • padrão `edit` • [referência](#atributos)

`mode="view"` exibe os valores como texto, como uma cartela de registro, e um botão «Editar» abaixo deles. «Editar» abre os campos; «Salvar» e «Cancelar» retornam a visualização. O valor vazio — é um silencioso «Não informado».

:::example {id="smart-components/form/view" label="Contato em modo de leitura e de edição" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### Resposta enviada

`apply="answer"`, `state` • [Referência](#atributos)

Formulário, respondido uma vez: mensagem no chat, registro na linha. Botões — «Enviar» e «Cancelar». Ao clicar, verifica-se os campos e a forma passa para o `pending`: os campos ficam bloqueados, a linha «Enviando…», e chega o `sf-form-answer`. O resultado define o atributo da página com o `state`: o `accepted` — valores com a marcação «Enviado», o `declined` — nada, o `expired` — «O tempo de resposta expirou», o `open` — os campos novamente, se a resposta não chegou. O `size="1/2"` torna os campos e os botões uma etapa menor — para a forma no mensagem.

:::example {id="smart-components/form/answer" label="Avaliação da resposta no chat" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## Comportamento

### Salvamento e erros

«Salvar» sempre está disponível: o formulário próprio informa o que está errado. O clique (e `Enter` em um campo único) verifica os campos. Se tudo estiver correto, chega `sf-form-submit` com `{value}` — os valores de todos os campos exibidos. Um evento não cancelado salva os valores; um evento cancelado mantém o formulário como está, até que o servidor responda. A resposta do servidor com erros nos campos — método `setErrors`:

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // aguarda a resposta do servidor
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // novo estado salvo
});
```

Erro aparece no campo incorreto após "Salvar", depois — no campo que foi alterado e deixado, e desaparece assim que o valor está correto. Ao surgirem duas erros acima da forma, exibe resumo "Corrija 2 campos" com link para cada campo, e o foco passa para ele; uma erro — o foco vai diretamente para o campo. Após a primeira alteração, abaixo dos botões aparece "Há alterações não salvas". "Cancelar" restaura os valores salvos e envia `sf-form-cancel`.

### Aplicação imediata das alterações

`apply="instant"` — cada alteração atua imediatamente, não há botão: painel de configurações, parâmetros do bloco no editor. A alteração de campo chega como evento `sf-form-change` com `{key, value}`; "sim / não" por padrão — interruptor.

:::example {id="smart-components/form/instant" label="Configurações do bloco" log="sf-form-change" log_console=true log_open=false}
:::

### Condições de exibição dos campos

`when` no rótulo do campo diz quando o campo está visível (`visible`), obrigatório (`required`) e acessível (`enabled`). A condição lê os valores de outros campos assim como eles aparecem na tela atual:

| Condição | Quando é verdadeiro |
| :--- | :--- |
| `{"field": "k", "op": "eq", "value": v}` | O valor do campo `k` é igual a `v`; `ne` — não é igual |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | um dos enumerados; `not_in` — nenhum |
| `{"field": "k", "op": "empty"}` | campo vazio; `not_empty` — preenchido |
| `{"field": "k", "op": "gt", "value": 1000}` | número ou data maior; `gte`, `lt`, `lte` — maior ou igual, menor, menor ou igual |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | todas as condições, embora uma, a condição está errada |

O campo oculto não é validado nem enviado, mas o formulário lembra seu valor: se o campo aparecer novamente, o valor será retornado. O campo inacessível é exibido como `readonly`.

:::example {id="smart-components/form/conditions" label="Endereço apenas para entrega por mensageiro" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### Definir os valores por código

- `value` — valores por chaves. Definido pelo script — estado salvo: a forma exibe isso, esquece erros e não é considerado modificado. Lido — o que está nos campos agora.
- `valid` — todos os campos estão corretos agora, `dirty` — há alterações não salvas; ambos são apenas lidos.
- `checkValidity()` verifica os campos e exibe erros sem envio; `reset()` retorna os valores salvos sem eventos.
- `fieldHost` — propriedade para registro que próprio percorre a seleção de registros e carrega arquivos (o cartão do registro transmite para a forma durante a edição do grupo).

### Aparência

Variáveis abertas: `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color` e `--sf-form-footer-background-color`. `footer="sticky"` coloca os botões na barra, que fica presa ao fundo da área de rolagem, enquanto a forma for maior que essa: página longa de configurações.

## Acessibilidade

- Formulário — orientador «formulário» com nome de `label`; melhor de todos — o cabeçalho, sob o qual ele está.
- Rótulo indica o campo, a dica e o erro estão relacionados ao campo e são lidos juntos com ele; grupos — conjuntos de campos com título.
- `Tab` percorre os campos na ordem, depois "Salvar" e "Cancelar" (no modo exibição — "Alterar").
- Após o envio com uma erro, o foco no campo, com dois ou mais — na tela de resumo ( `role="alert"`); o link da tela de resumo transfere o foco para o seu campo.
- «Alterar» move o foco para o primeiro campo, retorno à visualização — em «Alterar».

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `apply` | texto | `submit` | `submit`, `instant`, `answer` | `submit` salva por meio de “Salvar” e “Cancelar”. Uma escolha obrigatória de sim ou não usa uma caixa de seleção. Após alterações, o formulário indica que há mudanças não salvas. `instant` aplica cada alteração imediatamente, dispara um evento por campo e dispensa os botões. Nesse modo, uma opção obrigatória de sim ou não usa um interruptor, adequado a painéis de configuração. `answer` recebe uma resposta única, como em uma pesquisa no chat ou no feed. “Enviar” inicia a transmissão (estado `pending`) e a aplicação define o resultado. `accepted` mostra a resposta como texto com a indicação “Enviado”, sem reabrir a edição. `mode` é ignorado. |
| `size` | texto | `1` | `1`, `1/2` | Nível dos campos e botões na escala de tamanhos: `1` ou `1/2` — para o formulário no aviso. Rótulo, dica e erro estão no nível de texto `1/2` em ambos os casos. |
| `state` | texto | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | Apenas quando `apply="answer"`: onde a resposta, em palavras de confirmação superficial (`sf-confirm`). `open` — campos, «Enviar» e «Cancelar». `pending` — resposta em andamento, definida ao clicar: campos bloqueados, o botão pressionado espera, «Enviando…» («Cancelando…»). `accepted` — valores enviados exibidos como texto com «Enviado». `declined` — nada é desenhado: recusa não comunica nada. `expired` — apenas «O tempo de resposta expirou». O estado é definido pelo aplicativo; `open` — novamente, se a resposta não chegou (com `setErrors` para campos que precisam ser corrigidos). |
| `labels` | texto | `top` | `top`, `start` | `top` — rótulo acima do campo (padrão). `start` — rótulo ao lado do campo: rótulos de grupo — em uma coluna com largura igual à maior rótulo, mas não maior que 40% da linha, e todos os campos após eles — na mesma linha; assim se apresentam a linha da página de configurações, a cartilha da administração e o grupo de registro, que é editado no local. O comportamento é igual ao de `layout="auto"` e `sf-list-description`: ao lado — na forma com largura maior que 20rem, acima do campo — em uma coluna mais estreita e no celular (já é `md`). |
| `footer` | texto | `static` | `static`, `sticky` | `static` — botões abaixo do último campo, principal no início. `sticky` — os mesmos botões na barra que adere à parte inferior do local scrollável, enquanto a forma for maior que ele: página de configurações. |
| `label` | texto | vazio | — | Nome da forma disponível (`aria-label` formas): o leitor de tela o menciona como orientação «forma»; melhor é o rótulo, sob o qual está a forma. |
| `guard` | booleano | não | — | Proteção contra saída: enquanto há alterações não salvas na forma, o fechamento ou a recarga da aba exige que o navegador apresente uma pergunta, e o clique em um link que redireciona para outra página (ou para um caminho que a página desenha no local — endereço da página, não nomeando o elemento) é adiado: o evento cancelável `leave` é interrompido, e a forma exibe a pergunta «Sair sem salvar?» em uma janela com respostas «Não salvar» (vermelha, primeira; os campos são retornados, o link é clicado novamente) e «Continuar editando» (silenciosa, com foco; a página e o menu permanecem). Links dentro da forma, links para outra aba ou para download, e o clique com tecla modificadora passam sem pergunta. |
| `readonly` | booleano | não | — | Forma que a pessoa pode ler, mas não modificar: valores em texto, como exibidos no modo `view`, sem "Modificar" e "Salvar"; no lugar dos botões está a linha de justificativa (`readonly-reason`). Não é lido quando `apply="answer"`. |
| `readonly-reason` | texto | vazio | — | `readonly`: por que a forma não pode ser alterada — é mencionado nas botões («O administrador do site pode alterar as configurações do site»); por padrão «Apenas leitura». |
| `mode` | texto | `edit` | `edit`, `view` | `edit` — campos. `view` — valores em texto (tipo de módulo de campos para visualização, como em uma ficha de registro) e "Alterar" abaixo deles; "Alterar" abre a edição, "Salvar" e "Cancelar" retornam à visualização. |
| `busy` | booleano | não | — | Enquanto o aplicativo salva: "Salvar" exibe a carga com sua cor, "Cancelar" espera, todos os campos são somente leitura, o segundo clique e Enter não fazem nada; na forma `aria-busy`. O aplicativo que cancela `submit`, para salvar a própria, o coloca e responde com a ação `saved`, `set-errors`, com o novo valor ou `busy` false — qualquer um desses o retira. |
| `saved-at` | texto | vazio | — | Quando os valores eram salvos pela última vez — data e hora ISO: a mensagem no rótulo das botões diz «Salvo em 14:35» conforme o relógio do leitor de tela, até a próxima alteração, que limpa essa mensagem e diz «Há alterações não salvas». É registrado como não cancelável `submit` e pelo método `saved`; a aplicação pode definí-lo a partir do código. |
| `fields` | lista | `[]` | — | Campos na ordem de exibição. Use a mesma descrição de campo do SIMAI Framework enviada por `sf-view-properties`. Informe o tipo do registro de propriedades, o modelo e seus parâmetros: `propertyType`, `template` e `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency`, `currencies`, `currencyDisplay` e `holder`. Para o identificador fiscal russo, use `any`, `organization` (10 dígitos) ou `person` (12). Para telefone, `defaultCountry` informa o país inicial do campo vazio conforme ISO 3166 alpha-2. Sem ele, o campo usa o país da página. Consulte os parâmetros em `SF.fieldRenderers.registry`. As chaves de formulário são `key`, `label`, `hint`, `help`, `width` e `group`. `width` aceita `short` (20 caracteres ou 160 px com texto de 16 px), `medium` (28 caracteres ou 224 px) e `full`. Sem esse ajuste, o campo pode dividir uma linha com o próximo a partir de 44rem de largura do formulário. Tipos sem renderizador no módulo de campos não aparecem. |
| `groups` | lista | `[]` | — | Grupos que indicam os códigos `group` dos campos, na ordem: `{key, label}`. De duas grupos cada um — conjunto de campos com rótulo-de-título, entre os grupos 24 e uma linha. O campo sem grupo ou com grupo não no lista está na sua grupo após os mencionados. |
| `field-host` | objeto | `null` | — | Parte da interface do hospedeiro de campos fornecida pelo registro. Aceita apenas propriedade. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch` e `loadFieldOptions` paginam e buscam opções de registros, vínculos ou funcionários (modelo `reference_picker`). `getFieldUploads`, `startFieldUpload` e `retryFieldUpload` transferem arquivos (modelo `upload`). O formulário renderiza o componente de envio, que mostra os próprios erros. `getFieldText` e `formatFieldValue` fornecem os textos e o formato do hospedeiro. `renderField(field, value, host, {editing, size})` renderiza os tipos tratados pelo conjunto de componentes (`items`, `complex` e `ru.requisites`). Cada método recebe os argumentos do módulo de campos e, por último, o hospedeiro daquele campo. Seu `setFieldValue` grava no formulário um valor, como um arquivo armazenado. O formulário continua responsável pelos valores, pela validação e pelo envio. Sem a propriedade, a seleção pagina suas próprias `options` e o campo de arquivo mantém os arquivos escolhidos em seu valor (`{name, size, mime, file}`; a aplicação envia o próprio `File` junto com os valores). |
| `origin` | objeto | `{}` | — | Onde vêm os valores dos campos — palavras que indicam a origem de cada campo: `own` (rótulo do próprio valor, «Próprio para simai.ru »; padrão «Valor próprio»), `above` (nível superior antes do seu valor, «Para todos os sites»; padrão «comum»), `inherited` (linha silenciosa com valor herdado, «Como em todos os sites»; padrão não há — marcados apenas o próprio e o valor fechado) e `locked` (razão pela qual o campo está fechado em um nível superior; «Fechado no nível superior»). Os termos próprios de origem do campo têm mais força. |
| `value` | objeto | `{}` | — | Valores pelos campos por chave: `{text: "Saiba mais", tone: "accent"}`. Valor definido pelo código — estado salvo: a forma exibe esse valor, esquece erros e não é considerada alterada. Valor lido — o que está atualmente nos campos e que será perdido ao salvar: o campo oculto por condição ( `when.visible`), não é incluído, mas a forma lembra seu valor, e ele será retornado quando o campo for exibido novamente. Valores que a pessoa não definiu não existem. |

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
| `checkValidity()` | objeto | Verifica cada campo exibido e exibe todas as erros, como "Salvar", mas sem envio: `applied`, se tudo estiver correto, caso contrário, recusa `{reason: invalid}`. O foco não é transferido. |
| `reset()` | objeto | Cada campo retorna ao estado salvo, sem eventos; erros e resumo desaparecem. |
| `refreshFields()` | objeto | Respostas do componente hospedeiro dos campos mudaram — página de opções, processo de carregamento, arquivo salvo — e os campos são desenhados novamente com o que ele responde atualmente. Quando a chamada do componente hospedeiro responde com uma promessa, a forma é recriada automaticamente assim que isso for concluído. |
| `setErrors(args: object)` | objeto | Resposta do aplicativo ao envio: `{chave: mensagem}` — cada campo mencionado exibe a mensagem como sua erro, enquanto a pessoa não o alterar; quando dois erros são detectados, a resumo recebe o foco, como após "Salvar"; um objeto vazio remove os erros. O formulário em visualização abre a edição. Recusa `{reason: missing}`, se nenhum campo não mencionado exibir o campo. |
| `saved(args?: object)` | objeto | Resposta do aplicativo ao salvar, que ele assumiu (cancelado `submit`): os valores dos campos tornam-se salvos — `dirty` false, `busy` false, `saved-at` — o tempo definido ISO ou agora, na barra de avisos "Salvo em HH:MM"; a forma aberta a partir da visualização retorna ao modo de visualização. Recusa `{reason: mode}` no modo de visualização, quando `apply="instant"` e `apply="answer"`. |
| `confirmLeave()` | objeto | O próprio transição do aplicativo pede confirmação antes de sair: é aplicado imediatamente se a forma não tiver alterações não salvas, caso contrário, após a pergunta «Sair sem salvar?» — é aplicado a resposta «Não salvar» (os campos retornam ao salvo), recusa `{reason: stayed}` — resposta «Continuar editando». |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-form-input` | `{ key: string, value: any }` | Pessoa alterou o valor do campo: seu chave e novo valor ( `undefined`, se o campo recusou o texto não escrito). Chega como `sf-form-input`, e não `input`: os eventos próprios do campo `input` passam pela forma sem alterações. |
| `sf-form-change` | `{ key: string, value: any }` | Exclusivo de `apply="instant"`. Disparado uma vez quando o campo confirma um valor diferente do último aplicado. Para texto, isso ocorre no `change` do controle, ao sair do campo ou ao pressionar Enter. Seleções, caixas de seleção e arquivos aplicam a alteração imediatamente. O evento é `sf-form-change`, separado de `change`: os eventos `change` dos próprios campos continuam a se propagar pelo formulário. |
| `sf-form-submit` | `{ value: object, inherited: array }` | `apply="submit"`: a pessoa acionou “Salvar” ou pressionou Enter em um campo de linha única e todos os campos são válidos. `value` contém os valores dos campos visíveis por chave. Campos ocultos por condições ficam fora do envio. Se a aplicação não cancelar o evento, o formulário marca o valor como salvo (`dirty` false) e retorna à visualização quando ela tiver dado origem à edição. Se o evento for cancelado, o formulário permanece em edição até a aplicação responder por `set-errors` ou um novo `value`. No fluxo padrão, o status informa “Salvo às HH:MM” (`saved-at`). Para salvar por conta própria, a aplicação cancela o evento, define `busy` e responde com `saved`. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | `apply="answer"`: «Enviar» encontrou todos os campos como válidos ( `accepted` true, com valor) ou foi pressionado «Cancelar» ( `accepted` false). Chega ao estado `pending`; o estado inicial coloca o aplicativo no tratador ou posteriormente: `accepted`, `declined` ou novamente `open`. O evento cancelado — a resposta não foi aceita: a forma é novamente aberta, e é possível responder novamente. |
| `sf-form-invalid` | `{ fields: array }` | Envio ou `checkValidity()` encontraram campos incorretos: suas chaves na ordem. Para cada campo, sua erro; a partir de dois erros na forma surge um resumo com link para cada campo e recebe foco. Erro do aplicativo ( `setErrors`) para um campo oculto condicional é chamado de rótulo do campo no resumo, sem link, e não impede o envio seguinte. |
| `sf-form-cancel` | `{ value: object }` | «Cancelar»: os campos retornaram ao seu estado salvo (`value`), erros foram removidos; a forma aberta a partir da visualização retorna à visualização. |
| `sf-form-reset-field` | `{ key: string, value: any }` | «Retornar geral» abaixo do campo com o seu valor: chave do campo e valor do nível superior que ele recebe. Se não for anulado, o campo recebe esse como alteração do usuário — `dirty` até «Salvar», e na forma com `apply="instant"` é aplicado imediatamente (`change`) — e o foco passa para o campo; se for anulado, nada muda. |
| `sf-form-leave` | `{ href: string }` | `guard`: clique na ligação que redireciona para outra página, enquanto a forma possui alterações não salvas; `href` — para onde ela redireciona. O clique é adiado antes de ser percebido por qualquer outro. Se não for cancelado, a forma pergunta «Sair sem salvar?» e, após «Não salvar», clica novamente na ligação; se for cancelado, a pergunta é assumida pelo aplicativo (com a sua pergunta ou ação `reset` e seu redirecionamento). |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-form>`, contrato `smart.form`, versão `1.16.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Papel `form`; recomendável a submissão ou `aria-label`; com teclado: Tab avança pelos campos na ordem, depois "Salvar" e "Cancelar" (no modo exibição — "Alterar"); Enter em campo único envia o formulário; Após envio com duas erros ou mais, foco na resumo; Tab chega até os links dela, Enter ao clicar no link transfere o foco para o campo. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## Veja também

- [Configurações](/pt-br/smart/navigation/settings/) — linhas do menu de configurações em vez da forma.
- [Campos de formulário](/pt-br/guide/components/form-fields/) — forma, montada manualmente pelos campos.
- [Campo de texto](/pt-br/smart/forms/inputs/) — campo que a forma desenha para a linha.
- [Confirmação](/pt-br/smart/actions/confirm/) — pergunta com resposta no local, sem campos.
