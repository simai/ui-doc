---
title: "Seletor de perfil"
description: "Permite selecionar, criar, renomear, excluir e redefinir perfis no mesmo painel. O site armazena os perfis e controla as permissões."
---

# Seletor de perfil

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

O seletor reúne em um só painel perfis de menu, visualizações de registros e outros perfis nomeados. Fechado, ele aparece como um campo com o rótulo “Perfil: Padrão”. Ao abri-lo, o usuário pode gerenciar os perfis ali mesmo. O menu administrativo e a visualização de propriedades do Larena usam esse componente.

## Exemplo

:::example {id="smart-components/profile-picker/overview" label="Perfis"}
:::

## Marcação

Defina o rótulo e o perfil atual na marcação. Passe a lista de perfis e as permissões pelo código do aplicativo:

```html
<sf-profile-picker label="Perfil" current="regular" resettable></sf-profile-picker>
```

Use `label` para definir como os perfis são chamados nesse contexto, por exemplo, “Perfil” ou “Visualização”. Por padrão, o rótulo é “Perfil” no idioma da página. `current` identifica o perfil selecionado. Defina `resettable` para exibir “Restaurar padrão” no fim do painel e `message` para explicar por que o site recusou a última ação.

Defina estas propriedades no código:

- `profiles` é uma lista de objetos `{id, label, shared, builtin, editable}`. Um perfil com `editable: false` pode ser selecionado, mas não modificado. Um perfil `builtin` faz parte dos padrões do site e não pode ser renomeado nem excluído.
- `rights.create` é um objeto `{personal, shared}` que indica quais tipos de perfil o usuário pode criar. Cada usuário pode ter um perfil pessoal. Se ele já existir, o site passa `personal: false`.

## Variantes

### Tamanho

O `size` aceita `1/2` (o padrão neste exemplo) ou `1`.

:::example {id="smart-components/profile-picker/sizes" label="Tamanho"}
:::

## Estados

### Desativado

Defina `disabled` para desabilitar a seleção de perfil.

:::example {id="smart-components/profile-picker/state-disabled" label="Desativado"}
:::

## Comportamento

### Dentro do painel

- Cada linha mostra o nome, o rótulo “Pessoal” ou “Compartilhado” e um ícone que identifica o tipo de perfil: uma pessoa ou um grupo. Uma marca de seleção indica o perfil atual.
- As ações “Renomear” e “Excluir” aparecem na linha do perfil. A exclusão é confirmada na própria linha. Um cadeado identifica um perfil bloqueado. O perfil padrão não exibe essas ações.
- “Novo perfil…” abre um formulário dentro da lista. O usuário informa um nome e escolhe entre “Pessoal” e “Compartilhado”. O novo perfil começa como uma cópia do atual.
- Quando `resettable` está definido, a ação “Restaurar padrão” aparece no fim do painel.

Use `open()`, `close()` e `toggle()` para controlar o painel do código.

### O site controla os perfis e as permissões

O seletor emite a solicitação do usuário e aguarda o site atualizar a lista. O site responde com `profiles` e `current` atualizados ou usa `message` para explicar por que recusou a ação.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: 'Padrão', shared: true, builtin: true},
  {id: 'editors', label: 'Editores', shared: true},
  {id: 'mine', label: 'Meu', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| Evento | `detail` | Solicitação do usuário |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | Selecione um perfil. |
| `sf-profile-picker-create` | `{label, shared, from}` | Crie um perfil copiando `from`. |
| `sf-profile-picker-rename` | `{id, label}` | Renomeie um perfil. |
| `sf-profile-picker-delete` | `{id}` | Excluir um perfil. |
| `sf-profile-picker-reset` | `{id}` | Reinicie o perfil para o padrão. |

Veja [Nomes anteriores](/pt-br/guide/smart-components/names/) para nomes de eventos anteriores.

## Acessibilidade

- Use as teclas de seta, `Home` e `End` para navegar entre linhas. `Enter` seleciona, `F2` renomeia e `Delete` exclui.
- `Escape` fecha o formulário primeiro, em seguida o painel.
- Rótulos padrão seguem a linguagem da página.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `label` | string | — | — | Nome usado neste contexto, como “Perfil” ou “Visualização”. O padrão é “Perfil”, no idioma da página. |
| `size` | string | `1` | `1/2`, `1` | Nível de tamanho do botão que abre o seletor, das linhas e do painel. O padrão é `1`. Interfaces administrativas compactas recebem um nível menor de `data-sf-density`; no celular, o tamanho segue a escala responsiva (C22). Também é possível definir `1/2` explicitamente. |
| `resettable` | booleano | falso | — | Mostre a ação de restaurar os defaults compartilhados no final do painel. |
| `message` | string | Vazio | — | Explicar por que o aplicativo rejeitou a última ação. A mensagem aparece no painel. |
| `disabled` | booleano | falso | — | — |
| `current` | string | Vazio | — | ID do perfil atual. |
| `profiles` | Lista | — | — | Perfis fornecidos pelo aplicativo, no formato `[{id, label, shared, builtin, editable}]`. Um perfil `builtin` não pode ser renomeado nem excluído. Um perfil com `editable: false` pode ser selecionado, mas não modificado. O aplicativo é responsável por atualizar a lista. |
| `rights` | Objeto | — | — | Tipos de perfil que o usuário pode criar, no formato `{create: {personal, shared}}`. Se nenhum dos dois for permitido, o seletor não exibe a ação de criar perfil. `resettable` controla separadamente a restauração do padrão. |

#### Atributos de componentes compartilhados

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | Vazio | — | Classes CSS adicionais aplicadas ao elemento renderizado. |
| `root-style` | string | Vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente em camelCase no elemento, como `iconStart` para `icon-start`. A propriedade correspondente a `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | Objeto | Abra o painel. |
| `close()` | Objeto | Feche o painel. |
| `toggle()` | Objeto | Abra ou feche o painel. |

### Eventos

Os eventos são disparados no próprio elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos comuns do elemento base, consulte [Modelo de componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-profile-picker>`, contrato `smart.profile-picker` versão `1.9.1` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental. Funciona no Studio, ainda não foi testado em produtos e pode mudar nas próximas versões. |
| Antes do código carregar | Um bloco de carregamento reserva espaço enquanto o código é carregado. O servidor escreve `data-sf-skeleton="block"`. Consulte [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como um menu. Forneça um rótulo ou `aria-label`. Controles com teclado: ↑, ↓, Home, End, Enter, Space, F2, Delete e Esc. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/profile-picker` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-profile-picker` |

## Veja também

- [Visualização de propriedade](/pt-br/sets/view/properties/)
- [Menu de administração](/pt-br/sets/admin/admin-menu/)
