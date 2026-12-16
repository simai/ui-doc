---
title: "Versões"
description: "Registre o ID da versão do framework, os comprovantes de compilação dos pacotes de produto e os endereços usados para carregá-los junto às dependências do projeto."
---

# Versões

Guarde o ID da versão do framework, o comprovante de compilação de cada pacote de produto e as URLs usadas para carregá-los junto às demais dependências. Um local conveniente é um arquivo de lock, como `simai-framework.lock.json` na raiz do repositório. O projeto escolhe o formato e mantém esse arquivo. Se ainda não houver um, identifique a versão pela origem de `distr/`. Para uma URL de CDN, consulte a versão do pacote npm: o campo `simai` indica a versão do framework e o commit (veja [Pacote npm](/pt-br/guide/connection/delivery/#pacote-npm)). Para uma cópia local, use o hash completo do commit de origem. Registre o resultado no arquivo de lock. O número em `VERSION` não é suficiente para identificar a versão. Este exemplo contém os dados mínimos para a versão `ui-87018fb0417e` e um pacote `pro` compilado para ela:

```json
{
  "framework": {
    "release": "ui-87018fb0417e",
    "commit": "87018fb0417e44798c45131c1a679827e6b441eb",
    "npm": "@simai-studio/ui@5.20261213.2224",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 do registro de versão>",
    "distr_tree": "<runtime_sources.core.runtime_tree do registro de versão>"
  },
  "packages": {
    "pro": {
      "receipt": "<caminho do comprovante do pacote>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-87018fb0417e",
      "manifest_sha256": "<output.manifest_sha256 do comprovante>"
    }
  }
}
```

Em `commit`, use o commit completo da versão, disponível em `runtime_sources.core.commit` no [registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão). Use esse commit para obter uma cópia local. O ID da versão é diferente de uma tag do Git. O campo `npm` identifica o pacote e a versão nas URLs da CDN. A [versão npm](/pt-br/guide/connection/delivery/#pacote-npm) deriva do commit da distribuição. Projetos com cópia local podem omitir esse campo.

Substitua os campos entre sinais de menor e maior pelos valores reais. Copie `distr_archive_sha256` e `distr_tree` do registro de versão e obtenha `manifest_sha256` do campo `output.manifest_sha256` do comprovante do pacote.

Ao consultar o arquivo de lock, observe os seguintes pontos:

- O ID da versão e o nome do pacote identificam as dependências para quem lê. As ferramentas usam revisões e hashes exatos.
- O campo `framework` do pacote deve coincidir com a versão fixada do framework. O valor de `source_revision` vem de `package_source.revision` no comprovante e identifica o commit de `simai/ui-pro` usado para compilar o pacote.
- O arquivo `/ai/framework-lock.json` do site de documentação indica a versão descrita aqui. O arquivo de lock do seu projeto indica a versão em execução. Veja [Fontes legíveis por máquina](/pt-br/guide/standards/ai/#fontes-legíveis-por-máquina).

O [registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão) fornece as somas de verificação dos arquivos compactados e os IDs das árvores Git da distribuição. O [comprovante do pacote de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos) fornece as somas de verificação dos arquivos individuais do pacote.

Ao fixar uma versão:

1. Substitua a distribuição inteira como uma unidade. Não há suporte para misturar arquivos de duas versões.
2. Fixe em conjunto o framework e o pacote de produto. Cada comprovante de pacote indica uma única versão do framework. Carregue essa versão.
3. Ao atualizar o framework, use uma compilação do pacote cujo comprovante indique a nova versão. Mantenha a versão anterior até haver uma compilação compatível.
4. Fixe a versão exata mesmo que o projeto use apenas o Core e os utilitários.

O arquivo `CHANGELOG.md` do repositório `ui` lista as alterações na distribuição. O [registro de alterações](/pt-br/guide/connection/change-lifecycle/#registro-de-alterações) identifica as que exigem ajustes no projeto.
