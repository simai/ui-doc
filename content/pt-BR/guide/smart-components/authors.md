---
title: "Regras para autores"
description: "Gere novamente os arquivos após mudanças no contrato, atualize o instantâneo inicial depois de alterações visuais e incremente a versão sempre que os arquivos do componente mudarem."
---

# Regras para autores

As verificações de versão impõem três requisitos a quem desenvolve componentes inteligentes. Cada par de distribuições do SIMAI Framework precisa passar pelos três.

| O que mudou | O que fazer | O que a verificação captura |
|:---|:---|:---|
| `component.json`, `examples.json` ou `lang/` | Regenerar os arquivos de componentes. | A compilação rejeita o diretório do componente se um arquivo gerado difere do que suas fontes produzem. |
| A aparência do componente, incluindo modelos, estilos, strings ou ícones | Capture uma nova imagem inicial da vista. | Um instantâneo estável faz com que o candidato à liberação falhe a verificação do instantâneo. |
| Qualquer arquivo de componente | Bata a versão em `component.json`. | A verificação de lançamento rejeita um hash de conteúdo alterado com uma versão inalterada. |

## Gerar novamente os arquivos após uma mudança no contrato

Sob o padrão 1.4, o autor escreve cinco arquivos de componentes. A compilação gera `rule.js`, `aliases.json`, `smart.manifest.json`, `meta.mjs`, os arquivos Studio e `probe.json`. Veja [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/#diretório-do-componente). Após editar as fontes, regenerar os arquivos no `simai/ui-source`:

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- Use o `--check` para comparar sem escrever. Falha em um erro de correspondência. O teste do contrato usa esta opção.
- Use o `--package <package directory>` para executar a mesma operação em componentes de um pacote.
- Faça edições nos arquivos fonte. As alterações manual para os arquivos gerados falham na verificação da pasta e são substituídas na próxima vez que os arquivos são gerados.

## Capturar um novo instantâneo após uma alteração visual

A compilação captura a visualização inicial do componente num navegador. Comete o instantâneo junto aos arquivos fonte. Veja o [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/#instantâneos-gerados-na-compilação). Depois de qualquer alteração no que o componente renderiza, execute o seguinte comando em `simai/ui-source` contra a saída construída:

```sh
node scripts/snapshot-first-paint.mjs <build directory> tree
```

- O nome do diretório de componentes no final (`tree` para `sf-tree`) limita a captura desse componente. Omite-o para capturar todos os componentes.
- O candidato à liberação usa o `--check`, que verifica sem escrever e falha em um instantâneo inesperado ou faltando.
- Commit novos e modificados arquivos `static/` com a mudança.
- Se o esqueleto gerado estiver incorreto, por exemplo porque uma configuração determina quantas linhas se repetem, escreva `skeleton.html` e declare-o em `presentation.skeleton.file`. Esta é a maneira suportada para corrigir o instantâneo.

## Incrementar a versão após alterar arquivos

Cada unidade SIMAI Framework tem um registro `simai.linkage` 1.0.0 contendo seu ID, versão, um hash de conteúdo que cobre todos os seus arquivos e suas dependências. Para um componente inteligente, o registro é derivado do `component.json`.

- **Versão de cada mudança de arquivo.** Para uma correção que preserva a interface, bloqueie a versão do patch. Para uma adição compatível com o retrocesso, bloqueie a versão menor. Para uma alteração que requer ação de um consumidor, bloqueie a versão principal.
- **Defina a versão você mesmo.** O comando recalcula hashes e dependências. Após editar os arquivos e bloquear a versão, execute este comando no `simai/ui-source`:

  ```sh
  npm run linkage:write
  ```

  Para verificar os registros sem modificá-los, execute o `npm run linkage:check`.
- As versões nunca devem diminuir. Uma unidade mantém o seu ID e os IDs não podem ser reutilizados. Um renome requer um novo ID e uma entrada datada para o nome antigo no registro de mudanças.
- A verificação de lançamento falha se um hash da unidade .s mudou e sua versão permaneceu a mesma.

## Por que isso importa

Cada par de lançamento inclui um inventário de IDs de unidades, versões e hashes. O site de documentação, a biblioteca do Figma e os projetos a jusante registram a versão e o hash de cada unidade que usaram. O comando de comparação no ui- builder verifica estes registros em relação ao novo inventário de lançamento. Para cada uso, ele informa se a unidade está atualizada, está disponível uma atualização, é necessária uma ação, um nome anterior funciona até uma data especificada, ou a unidade foi removida. Esta comparação depende das alterações de arquivos de rastreamento de versões e instantâneos correspondentes à aparência renderizada.

## Veja também

- [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/) cobre instantâneos, esqueletos e verifica 24.
- O [Verificações](/pt-br/guide/smart-components/quality/) descreve a verificação 27a para as alterações de arquivos de versão.
- O [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) descreve o `component.json` e sua versão.
