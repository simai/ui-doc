---
title: "Versões e hashes"
description: "Um documento normalizado produz o mesmo JSON e o mesmo hash no Node.js, no navegador e no PHP."
---

# Versões e hashes

- O **formato** é identificado pelo nome em `schema` (`simai.composition.document`, `simai.composition.recipe` e outros) e pela versão principal. Uma adição compatível mantém esses valores. A versão principal só muda quando as regras passam a ser incompatíveis (consulte [Nomes e versões](/pt-br/guide/standards/map/#nomes-e-versões)).
- O **conteúdo específico** é identificado pelo hash SHA-256 (digest). Qualquer alteração no conteúdo muda o hash.
- A **reprodutibilidade** é verificada pelos hashes de execução da lista de dependências: contrato, registro de tipos e renderizador. O número da versão do pacote, sozinho, não comprova esse resultado.

Um documento normalizado produz o mesmo JSON e o mesmo hash no Node.js, no navegador e no PHP. O pacote normativo define as regras da forma canônica, como a ordem das chaves, os números e o escape.

Na lista de dependências, os hashes de execução acompanham o hash do documento:

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:resultado-normalizado",
  "executionContract": {
    "contractDigest": "sha256:contrato",
    "registryDigest": "sha256:registro-de-tipos",
    "rendererDigest": "sha256:renderizador"
  }
}
```

Salve a etiqueta de formato (`schema`) e a lista de dependências junto com o resultado. A versão principal só muda com regras incompatíveis, enquanto qualquer alteração no conteúdo muda o hash. Os contratos legíveis por máquina definem a verificação exata.

Regras para alterações no contrato:

- Adicionar uma capacidade opcional pode ser uma mudança compatível.
- Remover um tipo, um slot ou um valor permitido exige nova versão do contrato e um plano de conversão dos dados.
- O projeto fixa uma versão específica do Framework (consulte [Como fixar uma versão](/pt-br/guide/connection/versions/)). Antes de ativar o novo resultado de uma atualização, execute os casos de referência.
