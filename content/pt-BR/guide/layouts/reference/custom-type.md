---
title: "Tipos personalizados"
description: "Como descrever, registrar e validar um tipo de nó personalizado para uma estrutura reutilizável que os tipos integrados não atendem."
---

# Tipos personalizados

Use um tipo personalizado para uma estrutura reutilizável que os tipos integrados não atendem. Siga estas etapas:

1. Defina a função do elemento na página e por que os tipos integrados não bastam.
2. Descreva dados, configurações, slots, variantes de apresentação, renderizador e recursos no manifesto.
3. Registre o renderizador com o mesmo nome usado no manifesto.
4. Adicione um exemplo válido e outro inválido, por exemplo com um slot desconhecido e um link inseguro. Verifique se o segundo é rejeitado.
5. Inclua o exemplo na documentação a partir do mesmo arquivo validado.

Regras:

- Crie tipos de uso geral no repositório do Framework e tipos específicos do domínio em uma extensão controlada pelo projeto.
- Mantenha o renderizador e o código executável fora do documento.

O kit para autores de blocos reúne o modelo, o gerador e os testes desse tipo (consulte [Criar um bloco personalizado](/pt-br/sets/editor/blocks/)).

## Exemplo de grade de produtos

O tipo `project.product-grid` admite o slot `items`, a predefinição `cards` e o recurso `project/product-grid`. Seu [manifesto de tipo](/pt-br/guide/layouts/reference/type-manifest/) usa `simai.composition.type-manifest`. Um caso válido verifica a ordem dos cartões, e um caso inválido confirma que slots desconhecidos e links inseguros são rejeitados.

1. Descreva `project.product-grid` no manifesto.
2. Registre o renderizador com o mesmo nome.
3. Adicione um caso válido com dois cartões.
4. Adicione um caso com um slot desconhecido e verifique a rejeição.
5. Inclua na documentação o arquivo que passou na verificação.

## Registrar o tipo

Registre o tipo junto com seu renderizador. `SF.Composition.extendRegistry(manifests, renderers)` cria um registro com os tipos integrados (`layout.page`, `layout.columns`, `content.paragraph` e outros) e os tipos fornecidos. A chave em `renderers` deve corresponder a `renderer.name` do manifesto.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

O renderizador recebe um objeto com estes campos:

- `node`: nó validado.
- `slots`: HTML pronto para uso, como string na chave com o nome do slot e como array em `slots.<nome>List`.
- `manifest`: manifesto de tipo.
- `context`: contexto de `render()`.
- `resolvedBindings`: resultados de `resolveBinding` organizados pelo campo `target` do vínculo.

O renderizador devolve uma string HTML. O HTML dos slots já é seguro. O próprio renderizador deve escapar os dados e configurações do nó, pois o Framework insere a saída como a recebe. Para permitir a seleção no editor, acrescente `data-sf-composition-id`. No exemplo, `id` é inserido diretamente porque seu esquema só aceita letras latinas, dígitos, `.`, `_`, `:` e `-`. Não faça isso com dados de texto. Os erros do documento são retornados em `diagnostics`, sem lançar exceção.

`SF.Composition.createRegistry(manifests, renderers)` usa a lista fornecida como registro completo, sem incluir os tipos integrados. Ele é adequado para testar um único tipo. A lista de tipos integrados está em `SF.Composition.BUILTIN_TYPE_MANIFESTS`.
