---
title: "Ferramentas de IA"
description: "Use o resumo legível por máquina, as regras, os manifestos de exemplo e o catálogo de partes para construir composições e atualizar manifestos com JSON Patch."
---

# Ferramentas de IA

Ferramentas de IA podem consultar `simai.smart-component.ai.json` (esquema `simai.smart-component.ai.v2`) para colocar componentes na página, construir composições e escrever regras. O resumo deve estar de acordo com o padrão completo, que é a referência em caso de divergência.

## Como o resumo é gerado

Cada versão executa o `build-ai-summary.mjs` para gerar o resumo a partir de quatro fontes:

- O padrão versãoado e seu modelo de regra.
- O vocabulário. Verbos, mutações e eventos de transmissão.
- A amostra é válida para uma parte, uma visão de registro, exclusão com confirmação, seções preguiçosas, uma montagem ninhada, um formulário dependente e uma lista cujo ramo de retalho lê o resultado. As amostras incluem um layout com abas acima do `<x-role>` e dois arquivos de idioma que cobrem rótulos de roles, mensagens por código com formulários plurales e rótulos para opções e colunas fixas.
- O catálogo de peças, `parts-catalogue.json`, gerado pelo `build-parts-catalogue.mjs`. Esta é a única fonte para interfaces de peças no resumo.

O catálogo **partes** lista as interfaces dos componentes enviados em SIMAI Framework e seus conjuntos, usando os nomes padrão. Cada peça enviada tem `real: true` e uma referência de origem. Os dispositivos de teste preenchem lacunas onde nenhum componente enviado serve um propósito particular e carregam o `real: false`. O catálogo lista as configurações de string orientadas para o usuário sob o `words`, separadamente da interface. Estes incluem `label`, `text`, `title`, `placeholder`, `hint`, e nomes que terminam nesses termos. O texto corrigido para estas configurações pertence a um arquivo de idioma. O validador resolve as partes contra este mesmo catálogo.

Verificar 37 verifica que cada amostra incorporada, juntamente com o seu layout e arquivo de idioma, passam as verificações de manifesto, montagem e idioma. Também verifica que o catálogo incorporado corresponde ao `parts-catalogue.json`.

## Conteúdo do resumo

| Seção | Conteúdo |
|:---|:---|
| `model` | Quatro grupos de membros da interface, o `leaf` e `assembly` tipos, tipos e a lista de campos de nível superior permitidos |
| `assembly` | Chaves e seus proprietários, chaves derivadas, estrutura de funções, gatilhos de regras, passos, leituras, condições, concorrença, ordem de execução, o quadro de montagem, IDs de instância e escopo |
| `host_answers`, `data_states` | Respostas da máquina, incluindo o resultado do `cancelled`, e os sete estados de dados |
| `events`, `verbs` | Verbos de eventos, padrões de nomeação DOM, eventos de transmissão, formulários proibidos e cada verbo de vocabulário com sua carga útil e rótulo russa |
| `page` | O botão `data-sf-action` e três tipos de ranhura |
| `look`, `language`, `naming` | Aparência, precedência de linguagem, regras de nomeação, prefixos de pacotes e nomes reservados |
| `first_paint`, `saving` | Esqueletos e um primeiro quadro de montagem, o formato de manifesto salvo, a correção e a versão |
| `quality_profile` | Limites para janelas (300 registros), nós DOM por registro (30), tempo de renderização e profundidade da cadeia (32) |
| `recipes` | Padrões para tarefas comuns |
| `do_not` | Práticas proibidas |
| `manifest_examples` | Complete os manifestos válidos com um layout e arquivos de idioma. Reutilize a estrutura e forneça nomes para sua montagem. |
| `parts_catalogue` | Peças disponíveis, suas interfaces, a bandeira `real` e configurações de string listadas em `words` |
| `source_files` | Localização do padrão, vocabulário, exemplos, registro e script de compilação |

## Trecho

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "o verbo (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["dois-pontos", "sufixo -intent", "nomes de papéis em eventos do DOM", "sf- no nome do evento do manifesto"]
  },
  "recipes": [
    {"task": "abrir uma janela modal a partir de um botão da página",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## Como usar o resumo

1. **Leia o modelo.** A interface pública consiste em quatro listas: configurações, valores, eventos e ações. Use essas listas para determinar o que o componente expõe.
2. **Escolha partes do catálogo.** Obrigar configurações e valores declarados, ouvir eventos declarados por verbo e invocar ações declaradas. Uma parte do parceiro entra numa montagem através de uma interface `accepts`.
3. **Comece com uma amostra.** Escolha a montagem mais próxima do `manifest_examples`, conserve sua estrutura e adapte seus nomes.
4. **Segue as receitas.** A seção `recipes` cobre a exibição de registros do servidor, mostrando ou escondendo uma parte, derivando um total de teclas, adicionando ou removendo linhas, evitando submissões duplicadas, exibindo e parando uma resposta streamed, adicionando um componente parceiro, procurando através de registros, rotulando colunas da tabela, exibindo uma mensagem de erro do hospedeiro, e passando uma porta para uma parte dentro de uma montagem.
5. **Verifique o resultado contra `do_not`.** Mantenha as expressões, os loops e a concatenaçâo de string fora dos manifestos. Evite o `latest` para mutações. Declare eventos por verbo. Coloque o texto orientado para o usuário para configurações, opções fixas e rótulos de colunas em arquivos de idioma. Conecte as peças através de dados e regras de montagem. Desenvolva componentes compartilhados em seu próprio repositório Framework ou configurado.
6. **Verifique o vocabulário.** Escolha um verbo evento no `verbs`. Introduza um verbo específico de componentes apenas quando o vocabulário não tiver correspondência adequada.

## Aplicar uma alteração ao manifesto

Atualize um manifesto com o JSON Patch (RFC 6902). A ferramenta preserva os bytes do conteúdo intacto, de modo que o diff resultante mostra apenas as edições. Antes de alterar uma regra, teste o ID da regra no caminho de destino:

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

Se uma regra diferente agora ocupa essa posição, o patch falha. Execute as verificações de manifesto usuais após aplicar um patch.

## Localização do resumo

O resumo, o padrão completo, o vocabulário e a edição em russo abreviado estão se movendo para `src/core/contracts/standards/simai.smart-component/<version>/` no `simai/ui-source`.

## Regras de trabalho

O [Trabalho com IA](/pt-br/guide/standards/ai/) cobre a precedência da fonte, práticas proibidas e relatórios para o SIMAI Framework. O [mapa de padrões](/pt-br/guide/standards/map/) descreve os requisitos do `simai.ai-development`. Para componentes inteligentes, siga também estas regras:

- **Comece com o contrato.** Leia o `component.json` e o resumo lírico pela máquina antes de tirar conclusões do código de implementação ou de uma captura de tela.
- **Use a interface declarada.** O código de página e projeto pode usar configurações manifestas, valores, eventos e ações, variáveis públicas CSS e nomes públicos `window.SF` do [JavaScript API](/pt-br/guide/connection/js-api/). Use atributos documentados e nomes atuais em novos marcadores.
- **Editar os arquivos fonte.** Alterar os cinco arquivos escritos pelo autor no diretório do componente e regenerar os outros. Veja o [Regras para autores](/pt-br/guide/smart-components/authors/).
- **Declare as teclas de porta que o componente ler.** Inclua todas as teclas em uso e deixe fora as teclas especulativas.
- **Preserve os tipos de carga útil do evento.** Evite copiar o `detail` até o JSON quando a carga útil pode conter arquivos ou datas.
- **Verifique no navegador.** Teste o resultado com a versão Framework preenchida pelo projeto. Informe o que você testou e o que permanece não verificado.

## Veja também

- O [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/) explica os verbos e termos dos dados.
- O [Regras](/pt-br/guide/smart-components/rules/) explica a estrutura das regras descrita no `assembly`.
- O [Studio](/pt-br/guide/smart-components/studio/) descreve como os manifestos são salvos e como os renomes se propagam.
- O [Trabalho com IA](/pt-br/guide/standards/ai/) cobre regras gerais de desenvolvimento de IA para o SIMAI Framework.
