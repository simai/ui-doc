---
title: "Copiar informações"
description: "Deixe os usuários copiarem uma chave completa, comando, número ou link. Nomeie o valor no rótulo do botão e selecione o texto se o navegador negar o acesso à área de transferência."
---

# Copiar informações

Uma chave, um comando, um número de pedido ou um link pode ser necessário em outro lugar. Coloque um botão ao lado do valor e identifique no rótulo o que será copiado. Copie o valor inteiro, mesmo que o campo mostre apenas parte dele. Se o navegador bloquear o acesso à área de transferência, o botão seleciona o texto e mostra o atalho de teclado.

## Exemplo

### Campo com uma chave

A chave é mais longa que o campo. Ative o botão no final do campo para copiar toda a chave. O exemplo mostra o valor total abaixo do campo.

:::example {id="recipes/copy/key" label="chave API" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bloco de código

O botão Copiar acima do bloco copia todo o texto. Os números de linha, quando ativados, são excluídos.

:::example {id="recipes/copy/code" label="Comandos" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Linha da tabela

Botões separados ao lado do número e link copiam seus respectivos valores. O nome acessível de cada botão inclui o número da ordem.

:::example {id="recipes/copy/rows" label="Pedidos" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Vários botões adjacentes

O exemplo lista os nomes de botões distintos que um leitor de tela anuncia.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Adicionar um atributo a um botão existente

Para um botão em uma linha de ação ou linha de tabela, mantenha sua aparência existente. Adicionar `data-sf-copy` com texto ou `data-sf-copy-target` com um elemento alvo para obter o mesmo feedback de cópia sem uma classe extra.

:::example {id="smart-components/copy-button/attribute" label="Botões com atributos de cópia" preview=sandbox log_console=true log_open=false}
:::

### Acesso à área de transferência negado

Uma política de quadro ou site incorporado pode impedir o acesso à área de transferência. Este exemplo simula a negação. Ative o botão para selecionar a chave e exibir o atalho acima do botão.

:::example {id="recipes/copy/denied" label="Acesso negado" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## Quando usar

| Conteúdo para copiar | Execução |
|:---|:---|
| Um identificador chave, token ou longo em um campo | Lugar `sf-button-copy` na `end` slot `sf-input readonly`. Defina `value` até a chave completa. |
| Um comando ou trecho de código | Um bloco de código com seu próprio cabeçalho fornece um botão Copiar código. Para um bloco sem um cabeçalho (`data-chrome="none"`), coloque um botão acima e defina `target`. |
| Um número ou link em uma linha de tabela | Coloque um pequeno botão ao lado do valor. Definir `value` para o número completo ou link. |
| Vários valores em um cartão | Dê a cada um o seu próprio botão com um nome distinto. |
| Uma ação em um grupo de botões ou um ícone em uma linha | Use um botão existente (`sf-button`, `sf-button-icon`, ou `<button>`) com `data-sf-copy="text"` ou `data-sf-copy-target="#id"`. |
| Código inline em um parágrafo | Use clique-para-cópia como descrito em [Copiar código em linha](/pt-br/guide/functions/actions/code-copy/). |

Valores curtos em linha, como números, nomes ou palavras simples são fáceis de selecionar e não precisam de botão.

## Estados

O botão mostra “Copied” no lugar. Se o navegador negar o acesso à área de transferência, o botão seleciona o texto e exibe o atalho acima de si mesmo, como no exemplo do Access negado. Não há necessidade de um brinde separado. Para valores frequentemente copiados, use um campo somente leitura com uma ação de cópia no final.

:::example {id="recipes/copy/states" label="Estados" preview=sandbox}
:::

## No celular

Em um telefone, o campo abrange a largura disponível e o botão de cópia permanece dentro dele. Um valor longo trunca com uma reticências, mas o botão ainda copia na íntegra. Abra o exemplo em tela cheia e selecione uma janela de exibição do telefone.

:::example {id="recipes/copy/phone" label="Celular" preview=sandbox}
:::

## Densidade

Em uma interface de administração, definir `data-sf-density="compact"` reduzir o campo e botão por um passo de tamanho.

:::example {id="recipes/copy/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Botão ao lado do valor | [Botão de cópia](/pt-br/smart/actions/copy-button/) | `target="#id"` copia um valor de campo ou texto de um elemento. `value` fornece o texto diretamente. |
| Nome do botão | [Botão de cópia](/pt-br/smart/actions/copy-button/) | `label` O valor, como “chave API de cópia” ou “número da ordem de cópia ORD-2026-0042”. |
| Ícone | [Botão de cópia](/pt-br/smart/actions/copy-button/) | Use `icon="link"` para um link ou `icon="key"` para uma chave. O padrão é `content_copy`. |
| Campo com uma chave | [Campo de texto](/pt-br/smart/forms/inputs/) | Defina `readonly` e `default-value`. Coloque um botão de cópia com `value` na `end` para mostrar uma ação sem um fundo na borda de fuga do campo. |
| Bloco de código | [Realce de sintaxe](/pt-br/components/content/highlight/) | Use `<pre><code data-lang="bash" data-lines>`. Um cabeçalho de bloco inclui código de cópia. Com `data-chrome="none"`, lugar `sf-button-copy target` acima do bloco. |
| Quadro | [Tabelas](/pt-br/utilities/tables/tables-default-parameters/) | Use `table` com `text-1/2`. A `size="1/2"` O botão ao lado do valor da célula corresponde à etapa de texto da linha. |
| Botão existente | [Botões](/pt-br/smart/actions/buttons/), [Botões de ícone](/pt-br/smart/actions/icon-buttons/) | `data-sf-copy="text"` ou `data-sf-copy-target="#id"`. Ouça por `sf:copy-success` ou `sf:copy-error` pelo resultado. |
| Quando o acesso é negado | [Botão de cópia](/pt-br/smart/actions/copy-button/) | Enquanto o resultado é visível, o botão exibe “Selecionado — pressione Ctrl+C” (⌘C no Mac) acima do botão. |

## Acessibilidade

- O botão nomeia o valor que copia, por exemplo, “Copiar chave da API”.
- O resultado é anunciado como “Copied”. Uma mensagem de erro explica uma falha.
- Os usuários de teclado podem selecionar e copiar o valor do campo somente leitura usando atalhos padrão.
- Para revelar um valor oculto, como uma chave, forneça um botão chamado “Mostrar chave”.

## Boas práticas

:::example {id="recipes/copy/do-dont" label="Boas práticas"}
:::

- **Identifique o valor no nome do botão.** Três botões consecutivos chamados “Copiar” soam idênticos a um usuário de leitor de tela. Em uma tabela, inclua o valor da linha, por exemplo “Copiar número de ordem ORD-2026-0042”.
- **Copie todo o valor.** Use o campo ou texto completo como fonte. Uma chave truncada como “sk_test_51Hq...TqA2” falhará no sistema de destino.
- **Exclua números de linha do código copiado.** Botão de cópia do próprio bloco de código e um botão de cópia com `target` Ambos os blocos copiam apenas o texto de origem.
- **Forneça um retorno quando o acesso é negado.** O botão seleciona o texto e exibe o atalho do teclado. Um leitor de tela anuncia a mesma dica educadamente.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Copiar informações, versão ui-1ed6b6c9a040.
Regras:
1. Coloque sf-button-copy junto ao valor. Use target="#id" para o valor de um campo ou o texto de um elemento, ou value para o próprio texto.
2. Copie o valor inteiro do campo ou da fonte, mesmo se a interface exibir apenas uma parte.
3. Identifique o que será copiado em label, por exemplo, “Copiar chave de API”. Em tabelas, inclua a identificação da linha: “Copiar número do pedido ORD-2026-0042”. Diferencie os nomes de botões adjacentes.
4. Para uma chave em um campo, use sf-input readonly com default-value. Insira sf-button-copy em slot="end" e defina value como a mesma chave completa. O botão funciona como ação do campo, sem fundo próprio.
5. Para comandos e código, use <pre><code data-lang="…" data-lines>. O cabeçalho já inclui “Copiar código”. Se o omitir com data-chrome="none", posicione sf-button-copy acima do bloco e aponte target para seu ID. Não inclua números de linha na cópia.
6. Na tabela, coloque sf-button-copy junto ao valor na mesma célula. Faça label, value e tamanho corresponderem ao conteúdo: size="1/2" para text-1/2 e size="1" para text-1. Use icon="link" quando o valor for um link.
7. Para um botão existente, defina data-sf-copy="texto" ou data-sf-copy-target="#id" em <button>, sf-button ou sf-button-icon. O controle apresenta o mesmo retorno e emite sf:copy-success {text, method} ou sf:copy-error {code}.
8. Se o navegador negar acesso (code "denied"), o botão seleciona o texto e exibe “Texto selecionado — pressione Ctrl+C” (⌘C no Mac). Dispense dicas adicionais. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">chave de acesso API</h2>
    <sf-input label="chave API" name="api-key" readonly root-class="max-w-sm" default-value="demo-teste-chave-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="Copiar chave API"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Copiar o segredo webhook"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="Número de ordem de cópia ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## Veja também

- [Botão de cópia](/pt-br/smart/actions/copy-button/) para todas as configurações de botão
- [Copiar texto](/pt-br/guide/functions/actions/copy-text/) a partir do código de aplicação
- [Cartão de registo](/pt-br/recipes/edit/record-card/) com um botão de cópia para um caminho ou chave
