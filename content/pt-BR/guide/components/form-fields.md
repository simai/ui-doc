---
title: "Campos de formulário"
description: "Os campos de formulário compartilham a mesma estrutura e as mesmas regras para rótulos, textos de ajuda, erros, tamanhos e agrupamento."
---

# Campos de formulário

Os campos de formulário constituem a maior família de componentes com estrutura comum. Veja as partes de um campo, como associar rótulos e mensagens ao controle e como configurar erros, aparência, tamanho e grupos.

## Partes de um campo

Um campo inclui o `<input>` nativo e várias partes circundantes:

| Parte | Classe ou elemento | Finalidade |
|:---|:---|:---|
| Inverter | `label.sf-input` | Associa a etiqueta ao controle e mostra o estado de todo o campo. |
| Marca | `sf-input-label` > `sf-input-text` | Mostra o nome do campo. |
| Marcador necessário | `sf-input-required` | Mostra um asterisco. O nome acessível vem do `sf-input-text`, excluindo o asterisco. O atributo `required` comunica que o campo é necessário. |
| Área de entrada | `sf-input-field` | Fornece o limite, preenche e anel de foco. Contém o ícone, o controle e qualquer texto que se segue. |
| Controle | `<input>` nativo | Manipula o nome, valor, tipo, foco, validação, submissão e redefinição. |
| Mensagem | `sf-input-hint-text-wrap` | Mostra uma dica ou uma mensagem de erro. |

Os campos multi- linhas, os campos suspensivos, os campos telefônicos e os contadores usam as mesmas partes para os mesmos fins. As caixas de seleção, os interruptores e os botões de rádio têm um indicador, uma etiqueta e uma descrição opcional. Uma caixa de seleção usa `sf-checkbox-box`, `sf-checkbox-label` e `sf-checkbox-description`. Os botões de rádio e os interruptores nomeiam suas partes segundo as respectivas raízes, como em `sf-radio-button-box`, `sf-radio-button-description` e `sf-switch-description`.

**O controle nativo é dono do valor.** O navegador gerencia o valor, valida-o, envia o formulário e o reinicia. O componente manipula a apresentação.

## Nome, rótulo e texto de ajuda

Cada um tem um propósito diferente:

- O `name` identifica o campo nos dados enviados.
- O rótulo nomeia o campo para as pessoas que usam o formulário, incluindo aquelas que usam tecnologia assistiva.
- A dica explica o formato esperado ou o que acontece quando o usuário introduz um valor.

Use o placeholder apenas para dar um exemplo curto do formato esperado. **Mantenha o rótulo**, pois o exemplo desaparece assim que a pessoa começa a digitar. Em um painel compacto, você pode ocultar o rótulo visualmente e mantê-lo na árvore de acessibilidade.

Com a marcação correta, o script do campo atribui um ID ao controle e associa o rótulo por `aria-labelledby`, caso você ainda não tenha fornecido um nome acessível. Ele associa a mensagem por `aria-describedby` e, em caso de erro, define também `aria-invalid` e `aria-errormessage`.

## Erro

Adicione a classe `error` tanto ao contêiner quanto ao controle. Coloque a mensagem de erro no mesmo elemento usado para o texto de ajuda e marque-a como erro. O script do campo define `aria-invalid`, `aria-describedby` e `aria-errormessage`:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Código do projeto</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">Use letras latinas sem espaços</span>
</label>
```

Para definir o erro pelo código, chame `SF.Input.setState(element, {invalid: true, errorMessage: '…'})`. Também é possível usar `error` no lugar de `invalid`. A função atualiza as classes e os atributos de acessibilidade. Para remover o erro e restaurar a ajuda, passe `{invalid: false, errorMessage: 'Texto de ajuda'}`. Se o campo não tiver ajuda, passe uma string vazia em `errorMessage`. Usar apenas `invalid: false` remove as classes de erro e `aria-invalid`, mas mantém o texto da mensagem.

## Aparência e tamanho do campo

Os campos têm duas aparências: `bordered`, com borda, e `filled`, com preenchimento tonal. Enquanto o foco estiver dentro de um campo preenchido, ele assume a aparência com borda para indicar que aceita digitação. Campos com erro, desabilitados ou somente leitura mantêm suas aparências específicas.

Todos os campos do formulário usam os mesmos passos de tamanho (`1/2`, `1` e `2`) e geometria. Campos de texto, campos multi- linhas, dropdowns e campos telefônicos do mesmo tamanho se alinham em uma coluna com bordas correspondentes. Uma lista desplegável aberta alinha-se com o seu campo. Veja [Uma escala de tamanhos para todos os componentes](/pt-br/guide/components/settings/#uma-escala-de-tamanhos-para-todos-os-componentes) e [Controle de espaçamento interno e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados). O indicador numa caixa de seleção, botão de rádio ou interruptor alinha-se com o texto e está centrado verticalmente na primeira linha do rótulo.

## Grupos e evento change

As caixas de seleção ou os botões de rádio do grupo em um `<fieldset>` com um `<legend>` para dar ao grupo um nome acessível compartilhado. Um controle padrão relata uma alteração de valor através do evento nativo `change`, que bolhas do `<input>`. Os componentes inteligentes também usam o `change`. Para as caixas de seleção, os botões de rádio, os interruptores e os campos de entrada, ele bolhas do controle nativo dentro do componente. Os deslizamentos, os seletores de datas e os grupos de botões enviam-o no próprio elemento componente. A configuração do valor programáticamente não envia o `change`.

## Formulário completo

O formulário de inscrição abaixo usa o tamanho `1` para os seus três campos, caixa de seleção e botão de envio. Os campos e botão têm a mesma altura e bordas alinhadas. O indicador da caixa de seleção começa na mesma borda. Como em outros formulários, use o `gap-1` (`--sf-space-1`) entre campos e o `gap-3` (`--sf-space-3`) entre os campos e o botão. A classe `measure` limita o formulário de uma única coluna a cerca de 65 caracteres, de modo que os campos permaneçam líveis em telas largas. Veja o [Comprimento da linha](/pt-br/utilities/typography/text-max-width/).

O atributo `novalidate` desliga as configurações de validação do navegador. As restrições dos `required`, `type`, `minlength` e `pattern` ainda determinam se o valor é válido. O script verifica o resultado com o `checkValidity()` e exibe mensagens no campo `sf-input-hint-text-wrap`, onde aparece a dica. Tente enviar o formulário vazio ou deixar um campo em branco obrigatório. As guias de exemplo contêm o marcador e o script. A demonstração mostra o resultado localmente.

:::example {id="guide/form-fields/signup" label="Forma de inscrição" preview=sandbox}
:::

O formulário trata da validação da seguinte forma:

1. Inicialmente, os campos não mostram erros. A validação é executada quando o usuário deixa um campo (`blur`) ou envia o formulário.
2. Ao submeter, o formulário verifica cada campo. Se encontrar erros, ele cancela a submissão e move o foco para o **primeiro campo inválido**. Um leitor de tela pode anunciar sua etiqueta e mensagem, e um usuário de teclado pode corrigi-la imediatamente.
3. Quando o usuário corrigir um campo, restaure a sua dica. Salve o texto da dica antes do primeiro erro e passe-o de volta no `errorMessage`.
4. O aplicativo manipula a validação do lado do servidor. Use o `SF.Input.setState` no campo relevante para mostrar a resposta do servidor. Se o servidor renderizar a página com um erro existente, o `sf-input-hint-text-wrap` já contém a mensagem de erro. Armazene a dica original no `data-hint` no envoltório do `sf-input`. O script de exemplo lê-a lá e restaura-a uma vez que o campo é válido. O script de campo define o `aria-invalid` e o `aria-errormessage` na carga. Inclua o `aria-invalid` no marcado entregue pelo servidor se a página também precisa funcionar sem o JavaScript.
5. Esconder o asterisco necessário dos leitores de tela com `aria-hidden`. O atributo `required` transmite o requisito. Explique o asterisco aos usuários avistados antes do primeiro campo: `<p class="text-1/2 color-on-surface-variant">Fields marked with * are required.</p>`.
6. Coloque o `required` na caixa de consentimento `input`. Nem o `SF.Input` nem o `SF.Checkbox.setState` definem o texto de erro da caixa de seleção. O script do formulário adiciona `error` para `sf-checkbox`, define o `aria-invalid="true"` no `input`, e escreve a mensagem de erro no `sf-checkbox-description`, referenciado pelo `aria-describedby`. Uma vez que o usuário marca a caixa, o script elimina o erro. Veja o [Erros na caixa de seleção](/pt-br/components/forms/checkbox/#erro).
7. Dentro do `sf-modal`, os campos de formulário são cópias que um render subsequente pode substituir (ver [Os slots são renderizados como cópias](/pt-br/smart/overlays/modal/#os-slots-são-renderizados-como-cópias)). Armazene as dicas pelo campo `name` e procure os elementos de campo atuais cada vez que valida.

**Veja também:** [Uma escala de tamanhos para todos os componentes](/pt-br/guide/components/settings/#uma-escala-de-tamanhos-para-todos-os-componentes), [Estados](/pt-br/guide/components/states/), [Superfícies e acessibilidade](/pt-br/guide/components/surfaces-and-accessibility/#acessibilidade-dos-componentes) e [Controle de espaçamento interno e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados).
