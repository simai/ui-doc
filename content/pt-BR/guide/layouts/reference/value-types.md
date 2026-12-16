---
title: "Tipos de valor das rotas"
description: "Tipos de valor aceitos nas rotas de `layout.scope`, com o formato, os limites e as regras de rejeição de cada um."
---

# Tipos de valor das rotas

O valor que percorre uma rota de `layout.scope`, da saída de um componente à entrada de outro, deve pertencer a uma lista fechada de tipos. Cada tipo tem um esquema e uma função de validação. Ela devolve uma cópia imutável ou lança `TypeError`. Não há conversão entre tipos. Os tipos de entrada e saída devem coincidir, caso contrário a rota gera `route_type_mismatch`.

## Nome do tipo

O nome do tipo não inclui a versão: `record-ids`, `record-removed`, `collection-changed`. A etiqueta anterior com versão (`record-ids.v1`) identifica o mesmo tipo e é aceita até 2026-12-01 em manifestos de portas, descritores de fragmentos, rotas, `static sfPorts` e efeitos das respostas de porta. A data de remoção está na entrada `value-types-without-version` do [histórico de alterações](/pt-br/guide/connection/change-lifecycle/#registro-de-alterações). As rotas comparam o nome sem versão. Uma saída `record-ids` pode alimentar uma entrada `record-ids.v1` e vice-versa. As regras estão no pacote Composition Routing 1.1.0.

O manifesto de `sf-table` e as saídas de `<sf-page-host>` integrados ao Framework ainda usam as etiquetas anteriores. As rotas de entrada e saída aceitam as duas formas. As chaves de `SF.Composition.VALUE_TYPES` também usam as etiquetas anteriores.

## Regras gerais

- O código, o esquema do manifesto de portas (`distr/core/contracts/composition-port-manifest.v1.schema.json`) e a versão 1.2.0 do esquema de descritor de fragmento (`distr/core/contracts/interface-fragment.v1.schema.json`) compartilham a lista. Os dois esquemas aceitam as duas formas do nome. No navegador, `SF.Composition.VALUE_TYPES` contém `summary`, `schema` e `check(value)` para cada tipo.
- O valor em JSON pode ocupar até 64 KiB. Acima desse limite, é rejeitado por inteiro.
- Objetos aceitam somente as chaves definidas pelo tipo. Uma chave adicional ou a ausência de uma chave obrigatória faz a validação falhar.
- Um identificador de registro é uma string não vazia de até 256 caracteres, sem caracteres de controle, ou um inteiro no intervalo seguro do JavaScript. A revisão segue a mesma regra, com limite de 128 caracteres para strings.
- O nome da coleção é uma string não vazia de até 128 caracteres, sem caracteres de controle.
- Uma etiqueta curta (`reason` ou a `key` de um contador) começa com uma letra latina minúscula seguida de até 127 letras minúsculas, dígitos, pontos, sublinhados, dois-pontos ou hífens. Exemplos: `created` e `requests.new`.

## Valores dentro de um componente composto

Esses tipos conectam as partes de um mesmo fluxo, por exemplo para usar as linhas selecionadas em uma tabela como contexto de outra.

| Tipo | Valor | Motivos de rejeição |
|:---|:---|:---|
| `record-ids` | Lista ordenada de até 1.000 identificadores únicos. Uma lista vazia indica “nenhum selecionado” | Não é um array, contém mais de 1.000 itens ou há identificadores inválidos ou repetidos |
| `record-id` | Um identificador de registro ou `null` para “nenhum” | Identificador inválido |
| `text` | Texto simples de até 2.000 caracteres. Não aceita marcação nem linguagem de consulta | Não é uma string ou ultrapassa 2.000 caracteres |
| `boolean` | Exatamente `true` ou `false` | Qualquer outro valor, inclusive `0`, `1` e `"true"` |

## Valores da página

Esses tipos circulam entre os [fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/) da mesma página. Cada um informa **o que mudou e onde**, sem transportar os dados em si. Ao receber `record-changed`, o fragmento relê o registro por sua porta do host, com suas próprias permissões.

| Tipo | Formato do valor | O que informa |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | O registro da coleção mudou para a revisão `revision`. `fields` é uma lista opcional das chaves dos campos alterados, até 256, sem repetição |
| `record-removed` | `{collection, id}` | Um registro foi removido da coleção |
| `collection-changed` | `{collection, reason}` | Ocorreu uma mudança que exige reler a lista. `reason` é uma etiqueta como `created`, `imported`, `reordered` ou `settings` |
| `files-moved` | `{ids, from, to}` | Arquivos foram movidos. `ids` contém de 1 a 1.000 identificadores únicos; `from` e `to` identificam pastas, e `null` indica a raiz |
| `counter` | `{key, value}` | Um contador mudou. `key` é uma etiqueta como `notifications` ou `requests.new`, e `value` é um inteiro não negativo |
| `navigation` | `{url, region}` | Navegar para uma região nomeada no mesmo site. `url` é o caminho e `region` o nome da região |
| `preference-changed` | `{key}` | O usuário alterou uma preferência de exibição. `key` é a chave de `SF.Preferences` (`sf-table/<chave>`, `sf-table/*`, `sf-admin-menu/main`). O valor da preferência não é transmitido |

Regras de rejeição:

- `record-changed` é rejeitado se faltar `revision`, houver uma chave extra como `values`, a coleção estiver vazia ou `fields` contiver chaves repetidas.
- `record-removed` é rejeitado se faltar `id` ou se `id: null`.
- `collection-changed` é rejeitado se faltar `reason` ou se seu valor não for uma etiqueta válida, como em `Created!`.
- `files-moved` é rejeitado quando `ids` está vazio ou contém duplicatas, ou uma pasta não é um identificador nem `null`.
- `counter` é rejeitado se `value` for negativo ou fracionário, ou se `key` contiver maiúsculas.
- `navigation` só aceita um caminho iniciado por uma única barra, com até 2.048 caracteres. Endereços de outro site (`https://…`), referências sem esquema (`//…`) e `javascript:` são rejeitados. O nome da região começa com uma letra latina minúscula seguida de até 31 letras minúsculas, dígitos ou hífens.
- `preference-changed` é rejeitado se a chave estiver vazia, contiver espaço ou houver uma chave extra `value`. A chave admite até 256 caracteres.

## Validar um valor

`SF.Composition.checkPortValue(type, value)` faz a mesma verificação que `sf-composition-scope` antes da entrega. Ela devolve uma cópia imutável ou lança `TypeError`. A mesma função está no módulo `distr/core/js/composition/index.mjs` para uso no servidor.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: endereço de outro site
}
```

Um componente envia o valor pelo evento `sf-port-output` com `detail: {port, value}` e o recebe pelo método `sfPortInput(port, value, meta)`. O elemento declara as portas e seus tipos em `static sfPorts = {outputs, inputs}`. `sf-composition-scope` valida o valor pelo tipo da saída. Se for inválido, a entrega é interrompida e a rota entra em estado de erro.

## Veja também

- [Papéis e conexões](/pt-br/guide/smart-components/assemblies/#papéis-e-conexões): rotas de `layout.scope`.
- [Fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/): descritor, saídas e entradas.
- [Fragmentos de interface (`simai.interface-fragment`)](/pt-br/guide/standards/map/#fragmento-de-interface-simai-interface-fragment): requisitos do padrão.
- [Diagnósticos](/pt-br/guide/layouts/reference/diagnostics/): códigos de erro da validação de documentos.
