---
title: "Slots"
description: "Forneça conteúdo da página por um slot simples, substitua uma configuração pelo conteúdo do slot ou declare requisitos de interface e slots por registro."
---

# Slots

Um slot é uma posição do componente onde a página pode inserir texto, botões, um bloco inteiro ou uma parte com determinada interface. Tanto as partes quanto as composições podem declarar slots. A página continua responsável pelo conteúdo que fornece.

## Declaração

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="Editar registro">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">Cancel</button>
  </div>
</sf-modal>
```

| Campo | Significado |
|:---|:---|
| `default` | Recebe conteúdo sem um atributo `slot`. |
| `replaces` | Dá prioridade ao conteúdo de slot sobre o texto da configuração nomeada. |
| `accepts` | Especifica a interface que uma parte deve implementar para preencher a fenda. |
| `each` | Repetiu a fenda para cada registro. |
| `bind` | Declarar as vinculações para a parte inserida, assim como para um papel. |

## Slots simples

- O componente **move os nós existentes** para o lugar. Ele não os copia nem os reconstrui a partir de uma string HTML. Isto preserva a identidade dos nós, o estado e os gestores de eventos anexados à página.
- Os eventos do conteúdo de slot pertencem à página. Eles não ativam as regras do componente.
- Para solicitar algo de uma montagem, o conteúdo de slot simples invoca uma ação pública com o `data-sf-action="<host ID>.<action>"`. As regras da montagem são internas.

## Slots que aceitam uma parte

> **Suporte de tempo de execução.** O padrão define estas fendas. O tempo de execução da montagem ainda não liga as peças em slots com `accepts` ou `each`, ou emite as recusas `needs-template` e `unknown-slot`.

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **Interface requerida.** Defina o `accepts` para o `<name>@<major version>`. Isto pode identificar um traço compartilhado ou uma pasta de interface com a mesma estrutura.
- **Conteúdo de correspondência.** O manifesto de conteúdo deve listar a interface e combinar a versão principal no `"implements"`. Também deve declarar cada campo de configuração, evento e evento de carga útil que a interface requer, com tipos de correspondência.
- **Nomes do evento.** A interface determina o nome, `sf-<interface>-<verb>`, independentemente da rótulo do elemento inserido.
- **Quando a validação é executada.** A montagem espera que o elemento personalizado inserido seja definido antes de verificar. O tempo de espera padrão é de 1,5 segundos.
- **Bindings.** Uma fenda com `accepts` usa o `bind` como um papel. A parte inserida assume o papel `<slot>`, e as regras ouvem para o `<slot>.<event>`.
- **Usando a interface em um papel.** Um papel de montagem pode declarar o mesmo requisito com o `"accepts": "<name>@<major version>"`. Um componente de pacote de parceiro pode juntar-se a uma montagem SIMAI através de um slot ou papel que aceita sua interface. Veja o [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/).

## Conteúdo recusado

O padrão define as seguintes razões de recusa para as fendas `accepts` e `each`. O tempo de execução não as emite atualmente.

Sob o padrão, o conteúdo que falha na verificação da interface ou alvo de uma fenda não declarada é recusado:

- A montagem pula a colocação e o encadeamento.
- O conteúdo permanece escondido no hospedeiro com o atributo `data-sf-refused="<reason>"`.
- O registro registra a fenda, a rótulo e a razão.

| Razão | Significado |
|:---|:---|
| `no-interface` | O manifesto não tem nenhuma declaração `implements`. |
| `other-interface` | A peça implementa uma interface diferente. |
| `major-mismatch` | A versão principal da interface difere. |
| `missing-setting` | Falta uma configuração de interface necessária. |
| `missing-event` | Falta um evento de interface necessário. |
| `carries-mismatch` | Um campo de carga útil do evento tem o tipo errado. |
| `not-defined` | O elemento não foi definido antes do tempo de espera. |
| `needs-template` | Uma fenda por registro recebeu algo além de um `<template>`. |
| `unknown-slot` | O componente não declara uma fenda com esse nome. |

## Slots por registro

> **Suporte de tempo de execução.** O padrão define as fendas por registro. O tempo de execução da montagem ainda não liga as peças em slots com `accepts` ou `each`, ou emite as recusas `needs-template` e `unknown-slot`.

Um nó DOM pode ocupar apenas uma linha de cada vez. Uma fenda por registro cria, portanto, uma instância de um modelo para cada registro.

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

O exemplo a seguir usa `sf-record-list` e `sf-row-tools` como rótulos ilustrativas. Nenhum deles está incluído na distribuição.

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- Uma fenda com `"each": "<list key>"` aceita um único `<template>`. O padrão especifica o `needs-template` para outros conteúdos.
- A montagem cria uma instância de modelo para cada registro e aplica o mapeamento `bind` de slots para cada instância, por exemplo `"settings.record-id": "entry.id"`.
- As instâncias são chaveadas pelo ID de registro e sobrevivem aos rerendes.
- Apenas a interface declarada está vinculada. As instâncias não herdam os gestores de eventos anexados à página.
- A parte em cada instância toma o papel `<slot>[<record ID>]`.
- Uma fenda com `each` e nenhum `accepts` simplesmente repete o conteúdo fornecido.

## Veja também

- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) descreve os papéis e as conexões que as conexões de slots seguem.
- [Studio](/pt-br/guide/smart-components/studio/) mostra slots na árvore de peças.
- O [Verificações](/pt-br/guide/smart-components/quality/) cobre a validação de fenda.
