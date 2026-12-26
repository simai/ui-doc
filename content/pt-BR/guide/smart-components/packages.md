---
title: "Pacotes de parceiros e projetos"
description: "Distribua componentes com o prefixo do pacote, declare o pacote em cada manifesto e conecte seus componentes às composições SIMAI por uma interface versionada."
---

# Pacotes de parceiros e projetos

A SIMAI desenvolve componentes no SIMAI Framework e em seus [conjuntos de componentes](/pt-br/sets/). Parceiros e projetos de clientes podem lançar pacotes próprios. Esta página descreve quem mantém cada pacote, as convenções de nomes, a integração com as composições SIMAI e a validação.

## Quem pode distribuir um pacote?

| Proprietário | Política de lançamento do componente |
|:---|:---|
| SIMAI Framework | Lança componentes compartilhados com o prefixo `sf-`. |
| Conjunto de componentes SIMAI (`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | Lança componentes das famílias que possui, usando o `sf-`. |
| Produto SIMAI, como a Larena ou uma solução de Bitrix | Os componentes necessários ao produto são desenvolvidos em um conjunto de componentes ou em SIMAI Framework. |
| Projeto de parceiro ou cliente | Lança um pacote sob o seu próprio prefixo. |

Um pacote agrupa componentes que compartilham um prefixo e são versãoados e liberados juntos. Depende do SIMAI Framework e seus conjuntos. Os componentes do SIMAI não têm dependências nos pacotes parceiros.

## Prefixos dos pacotes

- Use o prefixo do pacote em cada rótulo que ele define, como em `acme-map` e `acme-route-list`.
- Escolha um prefixo que não seja o `sf-`, `simai-`, ou qualquer palavra listada no `naming-words.json`.
- Siga as regras de nomeação usuais. Coloque a família em primeiro lugar e a variante após ela, use no máximo três palavras após o prefixo e declare a família em `family`. Veja [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/).
- Use a rótulo componente ao nomear eventos de pacotes, como em `acme-map-pick`.

## Campo `package` do manifesto

Cada manifesto de componentes identifica o pacote a que pertence:

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

Um componente SIMAI pode omitir o `package`.

## Integrar por meio de uma interface

Uma montagem SIMAI aceita um componente de pacote através de uma interface versão, `<name>@<major version>`. Existem duas maneiras de fornecer o componente:

- Com um **slot que declara `accepts`**, a página fornece-o.
- Com um **rol que declara `accepts`**, a montagem fornece-o. O papel também pode nomear uma parte específica e uma versão principal, por exemplo `"part": "acme-map@1"`.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

Uma interface definida por um pacote inclui o seu prefixo, como no `acme-map-view@1`. Uma interface publicada pelo SIMAI omite o prefixo, como no `record-view@1`. Uma parte que não tem a interface necessária ou implementa uma versão maior diferente é recusada. As razões vêm da mesma lista usada para as slots, incluindo `no-interface`, `other-interface` e `major-mismatch`.

:::diagram {engine=mermaid title="Uma montagem SIMAI aceita o componente do parceiro através da interface acme-map-view@1"}
flowchart LR
    subgraph pkg["pacote acme-widgets, prefixo acme"]
        map["acme-map implementa acme-map-view@1"]
    end
    subgraph asm["Composição SIMAI"]
        role["o papel map aceita acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "verifica implements" --> role
    points -- "settings.points" --> role
    role -- "evento map.pick" --> chosen
:::

## Um registro isolado para cada versão principal do pacote

- O tempo de execução define as rótulos de pacote em um registro de elementos personalizado **abrangido** para cada versão principal. Isto permite que duas versões principais de um pacote sejam executadas na mesma página.
- O navegador analisa a marcação estática usando o registro global, então cada rótulo tem uma versão principal na primeira moldura da página.
- Em navegadores sem registros com escopo, a página usa uma versão principal de cada tag. Os registros com escopo são um aprimoramento progressivo, seguindo a política do Framework para recursos com suporte limitado ao navegador. Veja o [Navegadores](/pt-br/guide/smart-components/runtime/#navegadores).

No ambiente de teste, `acme-widgets` 1.2.0 e 2.0.0 correu na mesma página em registros separados no Chromium 149. Numa página que forneceu apenas `@2`, uma montagem construída para `@1` foi rejeitada com o `major-mismatch` e ambos os números de versão.

## Pacotes usam o runtime compartilhado

Construa um pacote de produtos, como o `pro` do ui-pro ou um componente próprio do projeto, contra o ui-source do seu lançamento SIMAI Framework fixada. O pacote é executado no tempo de execução do lançamento. Seus builds solicitam a Lit, a base de elementos inteligentes e a camada de elementos da página até o `SF.runtimeModule(id, abi)`.

- o ui- builder mantém os módulos compartilhados de execução fora do pacote.
- O recibo do pacote registra o ABI, módulos e nomes necessários em `framework.runtime`. Um recibo só pode ser emitido se o lançamento do alvo tiver o ABI correspondente e todos os módulos e nomes necessários.
- Quando um elemento inteligente precisa de outro, solicite-o por tag para que o Loader possa defini-lo a partir da sua própria compilação. Importar o outro elemento `index.js` irá agrupar uma segunda cópia.

Veja o [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) para a estrutura de execução e o ABI.

## Verificações de pacotes

Os pacotes passam as mesmas verificações que os componentes SIMAI, com uma diferença na validação do nome. A verificação lê o prefixo do pacote e a sua própria lista de nomes no lugar do registro `sf-`, e o manifesto deve declarar `package`. Veja [Verificações](/pt-br/guide/smart-components/quality/).

## Veja também

- O [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) explica onde os componentes do SIMAI são desenvolvidos e como o manifesto é estruturado.
- [Slots](/pt-br/guide/smart-components/slots/) descreve os motivos do `accepts` e da recusa.
- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) cobre campos de funções, incluindo o `accepts` e uma versão principal no `part`.
- O [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) descreve a instância compartilhada de código de elemento inteligente em uma página e seu ABI.
