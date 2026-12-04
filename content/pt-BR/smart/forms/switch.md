---
title: "Interruptor"
description: "Ative ou desative uma configuração com um único toque, sem uma confirmação adicional."
---

# Interruptor

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

O interruptor ativa ou desativa uma configuração imediatamente. Use um rótulo que identifique o recurso, como “Notificações” ou “Modo compacto”. A posição do controle indica se está ativo. Para enviar a opção somente após a confirmação do formulário, use [Caixa de seleção](/pt-br/smart/forms/checkbox/).

Veja a versão em classes CSS em [Interruptor](/pt-br/components/forms/switch/). O componente `<sf-switch>` monta a marcação a partir dos atributos.

## Exemplo

:::example {id="smart-components/switch/overview" label="Resultado" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Marcação

Informe um rótulo para o interruptor. Para enviá-lo com o formulário, defina nome e valor.

```html
<sf-switch name="compact" value="on" label="Modo compacto"></sf-switch>
```

- Nome obrigatório: visível em `label` ou, se a submissão exibir a página, em `aria-label`. Explicação define `description`; em vez de linhas é possível fornecer estrutura em slots `label` e `description`.
- Se a página exibir o rótulo ao lado do interruptor, omita `label` e forneça `aria-label`. O input nativo recebe o nome sem duplicar o texto visível. Quando há rótulo visível, `aria-label` não tem efeito.
- Para que o valor saia da forma, defina `name` e `value`; sem `value` o percorretor ativado envia `on`.
- Dentro do componente, desenha um `<input type="checkbox" role="switch">` com esses `name` e `value`; trilho e cursor — sua aparência.

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe a escala de tamanho: `1/2`, `1` ou `2`. Use a escala de campos e botões da mesma forma.

:::example {id="smart-components/switch/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Comprimento da trilha

`short` • padrão não • [referência](#atributos)

Em uma lista densa de configurações, o caminho curto — de altura em 1,5 vez ao invés de 2 — ocupa menos espaço na linha.

:::example {id="smart-components/switch/track" label="Trilha normal e curta"}
:::

### Estrutura

`label`, `description`, `help` • [Referência](#atributos)

`label` indica a configuração, `description` explica que ela é alterada. `help` coloca após o nome o sinal «?» com explicação, que não é exibida para todos: ela se abre ao ser clicada, e o sinal é chamado por rótulo («Mais detalhes: …»).

:::example {id="smart-components/switch/labels" label="Estrutura"}
:::

## Estados

### Ativado

`checked` • [Referência](#atributos)

`checked` inclui um interruptor. O atributo segue o estado: após o clique ele é definido ou removido.

:::example {id="smart-components/switch/state-checked" label="Desativado e ativado"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` impede alterar a posição. O interruptor desabilitado fica fora do envio do formulário.

:::example {id="smart-components/switch/state-disabled" label="Desabilitado"}
:::

## Comportamento

### Valor no formulário

O interruptor ligado é colocado em `FormData` e na envio do formulário, desligado — não. O reset do formulário retorna o estado definido pelo atributo `checked` na marcação.

### Aplicação da configuração e evento

O clique envia o evento nativo `change` do interno input; ele surge através de `<sf-switch>`, `detail`, ele não tem. O novo estado leia de `event.target.checked` e aplique a configuração imediatamente.

`setChecked()` e `setDisabled()` alteram a posição e a disponibilidade a partir do código, os eventos `change` não estão presentes. Se a configuração não pôde ser salva, retorne o percorretor para a posição anterior.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

No exemplo, o modo compacto estreita a lista imediatamente. Ative "Servidor não responde": a salvagem falhará, e o interruptor da lista retornará.

:::example {id="smart-components/switch/apply" label="Configuração com reversão" preview=sandbox}
:::

## Acessibilidade

- O interruptor precisa de um rótulo: visível no `label` ou, se a submissão exibir a página, no `aria-label`, que será exibido no input.
- input interno com `role="switch"` informa ao leitor de tela que se trata de um interruptor e seu estado — «ligado» ou «desligado».
- Cada interruptor — uma parada separada `Tab`; `Space` muda o estado.
- O corredor está oculto dos tecnologias assistivas: o estado transmite input.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/2`, `1`, `2` | Tamanho do interruptor. Números maiores ampliam o controle. |
| `short` | booleano | não | — | Caminho curto — uma altura em vez de duas — para linha densa. Isto é o mesmo que a classe `sf-switch--short` na hierarquia de classes. |
| `label` | texto | vazio | — | — |
| `description` | texto | vazio | — | — |
| `help` | texto | vazio | — | Explicação acessada pelo botão de interrogação (sf-help-mark) após a última palavra do rótulo, com espaçamento --sf-space-1/4. Se o rótulo quebrar, o botão fica na última linha. Acioná-lo abre a explicação sem alterar o controle. O slot help aceita um sf-help-mark personalizado. |
| `position` | texto | `start` | `start`, `end` | Posição lógica do indicador em relação ao texto, como em sf-checkbox (C251). `end` o coloca depois da coluna de texto, no fim da linha. O posicionamento acompanha a direção do documento. |
| `icon` | texto | vazio | — | Ícone decorativo no marcador, correspondente a `.sf-switch-inner .sf-icon` na marcação por classes (C251). Se houver somente um ícone, ele aparece nos dois estados. Com `icon-on`, o primeiro indica o estado desativado e os ícones são trocados quando o marcador chega à extremidade. O rótulo continua identificando o recurso. |
| `icon-on` | texto | vazio | — | Ícone no controle, enquanto o interruptor estiver ligado — `.sf-switch-icon--on` marcação de classe (C251); `icon` então — ícone de estado desligado ( `.sf-switch-icon--off`). |
| `disabled` | booleano | não | — | — |
| `name` | texto | vazio | — | — |
| `value` | texto | `on` | — | O que envia o interruptor ligado; sem valor — "on", como o interruptor nativo (simai/ ui-source #38). |
| `invalid` | booleano | não | — | Indicação de erro: a borda da trilha usa a cor de erro e o interruptor nativo recebe `aria-invalid`. |
| `error-message` | texto | vazio | — | Texto abaixo do elemento, enquanto ele está no estado de erro, com cor de erro: o que está errado, conforme indicado por todos os campos do grupo ( `sf-input`, `sf-input-choice`); descreve o elemento de controle nativo. Sem `invalid` nada é exibido. |
| `checked` | booleano | não | — | — |
| `aria-label` | texto | vazio | — | Nome do interruptor disponível sem legenda visível — por exemplo, em uma panela de registro que exibe a legenda por si só. |
| `inherited-value` | texto | vazio | — | Estado usado enquanto o interruptor não tiver valor próprio: true/on ou false/off. O marcador assume a posição indicada em tom discreto, com a indicação “herdado”, sem enviar um valor. Quando o atributo está presente, desativar explicitamente grava checked="false". A ausência de `checked` indica o estado herdado. O botão de restauração volta a esse estado. |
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
| `getInputElement()` | objeto ou vazio | Retorna o interruptor dentro do elemento ou `null`, enquanto ele não for desenhado. |
| `setChecked(nextValue?: boolean)` | objeto | Define a propriedade e o estado checked do input interno sem disparar change. |
| `setDisabled(nextValue?: boolean)` | objeto | Define ou remove disabled no rótulo e no input. interno |
| `setState(nextState: object)` | objeto | Define `checked` e `disabled`. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `change` no botão de opção. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusin` no elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusout` no elemento. |
| `resetToInherited()` | booleano | Retorna o campo para o valor herdado, como um botão de reset: envia o `sf-field-reset` cancelável, limpa seu valor e coloca o foco no campo. Retorna o `false` se não houver nada para resetar, o campo estiver inacessível ou somente para leitura, ou se o evento foi cancelado. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `null` | O interruptor foi ativado ou desativado. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | A pessoa clicou em "reiniciar para herdado". Esse evento é comum para todos esses campos: o formulário ouve imediatamente e diferencia por `detail.tag`. Chega até a limpeza; `preventDefault()` salva o valor. Caso contrário, o campo é limpo, envia um `change` normal, novamente exibe o valor herdado e recebe o foco. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-switch>`, contrato `smart.switch`, versão `1.10.3` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como interruptor. Forneça um rótulo ou `aria-label`. Teclas: `Tab` e `Espaço`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/switch` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-switch` |

## Veja também

- [Caixa de seleção](/pt-br/smart/forms/checkbox/) envia o valor com o formulário após a confirmação.
- [Interruptor](/pt-br/components/forms/switch/) apresenta o interruptor em HTML estático.
- Exemplos de uso: [“Fórma de configuração”](/pt-br/recipes/edit/settings-form/)
