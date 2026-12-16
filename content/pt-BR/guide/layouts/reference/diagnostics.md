---
title: "Diagnósticos"
description: "Cada erro informa o código, o caminho até o valor afetado e uma mensagem. Os erros de montagem do Recipe também incluem a cadeia de referências a modelos."
---

# Diagnósticos

Cada erro contém um **código**, o **caminho** até o valor afetado e uma mensagem explicativa. Erros de montagem de Recipe também incluem a **cadeia de referências** aos modelos.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Um erro de validação de Document tem a forma `{code, path, message}`. O caminho começa na raiz do documento:

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

O código é estável para processamento automático. O editor usa o caminho para destacar o campo com problema.

Como apresentar os diagnósticos:

- Mostre o diagnóstico junto ao JSON de origem.
- Bloqueie a publicação se houver qualquer erro.
- Preserve os detalhes. Tanto o desenvolvedor quanto a IA precisam do caminho exato para corrigir o problema.

Grupos de erros:

- **Montagem de Recipe:** JSON inválido, campo ou parâmetro desconhecido, entrada ou fonte ausente, ciclo de referências, divergência na revisão, origem ou hash, acesso negado, falha na fonte ou limite excedido.
- **Validação de Document:** tipo, slot ou variante desconhecida, identificador repetido, link inseguro, campo proibido ou limite excedido.
- **Renderização:** falta um renderizador para o tipo (`renderer_unavailable`).

Nenhum desses erros produz um Document parcial. Quando o modelo do artigo aponta para si mesmo, a montagem retorna `reference_cycle` com o caminho da referência e a cadeia de chamadas. Se o produto negar acesso ao texto, o erro será `access_denied`.

A lista completa de códigos está no [pacote normativo](/pt-br/guide/layouts/reference/specification/).
