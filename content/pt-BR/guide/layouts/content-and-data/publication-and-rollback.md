---
title: "Publicação e reversão"
description: "Como o produto publica uma página completa e volta a um resultado anterior."
---

# Publicação e reversão

O produto é responsável pela publicação. O Framework define regras para que o visitante receba sempre um resultado completo.

**Snapshot do resultado.** O produto monta toda a página e salva o Document final, o HTML e a lista de dependências juntos. Esse conjunto imutável é o **snapshot do resultado**. Um registro separado indica qual snapshot está ativo.

| Item | Conteúdo |
|:---|:---|
| Snapshot das entradas | Configurações e conteúdo usados no início da montagem |
| Snapshot do resultado | Document, HTML e dependências finais |
| Registro ativo | Referência a um resultado completo pronto para exibição |

Regras de publicação:

- **Ativação.** Antes de trocar o snapshot ativo, o produto verifica se o registro ainda tem o valor que tinha no início da montagem. Se outro processo já publicou uma versão mais recente, a troca é interrompida sem sobrescrevê-la. Uma tarefa antiga que termine depois não substitui a versão nova.
- **A reversão é uma nova ativação.** O produto ativa um snapshot completo anterior com um **novo** número de versão. Uma requisição desatualizada não consegue devolver a página a um estado ainda mais antigo.
- **Uma falha na montagem não cria um snapshot ativo.** O visitante continua vendo a página anterior enquanto tiver permissão. Se o acesso for revogado, o produto deixa de exibir o snapshot anterior.
- **A unidade de integridade é a página.** A fila pode atualizar as páginas aos poucos. O padrão não exige uma troca atômica do site inteiro.

## Exemplo de ativação e reversão

Um artigo com cabeçalho compacto já está publicado. O registro ativo tem revisão `7` e aponta para o snapshot com esse cabeçalho:

```json
{
  "schema": "product.composition_recipe_activation.v1",
  "activation_revision": 7,
  "snapshot_digest": "sha256:compact…"
}
```

Esse é um registro do produto. O valor de `schema` é escolhido pelo produto, que define seu próprio formato.

1. O produto monta a variante com cabeçalho expandido em um novo snapshot.
2. Antes de ativá-lo, verifica se a revisão ativa ainda é `7`. Se outro processo já publicou a revisão `8`, interrompe a troca sem sobrescrever nada.
3. Depois de uma troca bem-sucedida, a revisão ativa passa a `8`.
4. A reversão seleciona o snapshot anterior já validado e atribui a revisão `9`. Uma requisição antiga com revisão `7` ou `8` não poderá restaurar um estado obsoleto.

O cache é lido pelo hash do snapshot ativo. Alterar uma dependência exige uma nova montagem, sem modificar o resultado salvo.

## Implementações comuns

Duas formas comuns de implementar essas regras:

- Uma aplicação com banco de dados salva vários snapshots completos e um registro separado para o ativo. Ela verifica novamente as permissões antes de ler, ativar ou reverter.
- Em um site estático, a montagem inteira faz o papel de snapshot ativo. O site é gerado em um diretório temporário e só substitui o anterior após a verificação completa.
