---
title: "Galeria de tipos de propriedade"
description: "Compare, lado a lado, todos os tipos de propriedade e variantes de SF.fieldRenderers nos modos de visualização e edição."
---

# Galeria de tipos de propriedade

Cartões de registros, tabelas, configurações de sites da Larena e formulários de outros produtos usam os mesmos [renderizadores de campos](/pt-br/guide/smart-components/field-renderers/). A galeria mostra cada tipo e variante na leitura e na edição. Como a lista é construída a partir de `SF.fieldRenderers.registry`, tipos novos aparecem assim que entram em uma distribuição.

## Todos os tipos

Ligue **Somente leitura** para ver como um campo fica quando a edição está desativada. As edições atingem a página do host através do `setFieldValue`. A linha abaixo da tabela mostra o que o host recebeu.

:::example {id="guide/property-types/gallery" label="Todos os tipos"}
:::

## Como consultar a galeria

- **Tipo** mostra o nome e o código `propertyType`, seguido de um período e o `variant` quando presente.
- **View** usa o `renderViewField` para exibir o valor como aparece em um cartão de registro. Um travessão marca um valor vazio.
- **Edit** usa o `renderEditField` no tamanho `1/2` para exibir o controle do campo. Os seletores de registros (`user`, `record` e `relation`) recebem uma lista curta do hospedeiro. O tipo `lookup` recebe suas escolhas do `options`.
- A galeria mostra arquivos existentes. Para habilitar uploads, o hospedeiro fornece `startFieldUpload` e `getFieldUploads`.

Para os valores que cada tipo aceita e retorna, consulte [Valores por tipo](/pt-br/guide/smart-components/field-renderers/#valores-por-tipo) e [Aplicativo e alterações](/pt-br/guide/smart-components/field-renderers/#aplicativo-e-alterações).
