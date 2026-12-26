---
title: "Studio"
description: "Conheça o editor visual de composições, suas partes, dados e regras. Veja como o Studio preserva os arquivos do manifesto ao editar ou renomear membros."
---

# Studio

O Studio é um editor visual de composições. Seus controles representam os conceitos armazenados no manifesto e permitem editar o modelo sem manipular o JSON diretamente. Esta referência relaciona os conceitos do padrão à interface do Studio.

## Três conceitos

Estúdio apresenta o modelo em três partes:

| Conceito | O que representa |
|:---|:---|
| **Partes** | Os papéis preenchidos pelos componentes e a interface própria do conjunto |
| **Datos** | Chamas de assessoria. O estúdio chama as chaves usadas pelas variáveis de regras. |
| **Regras** | Quando / somente se / Fazer |

## Telas e editor

- **Screens.** Abra uma montagem a partir de **Meus conjuntos** para trabalhar no editor de montagem.
- **Layout do editor:**
  - À esquerda, a árvore de peças mostra a estrutura do conjunto.
  - No centro, mude entre as abas **View**, **Diagram** e **Regras**.
  - À direita, o inspetor mostra as configurações, valores, eventos e ações da parte selecionada.
  - Na parte inferior, o painel de testes inclui um log e um botão **Redefinir**. Os testes são executados contra uma cópia dos dados da demonstração.

## Diálogos

- **Diálogo de regra.** Em **Quando / Apenas se / Faz**, escolha o gatilho, condição e passos das listas que o Studio constrói a partir das interfaces das partes.
- **Diálogo de interface de montagem.** Editar as configurações, valores, eventos e ações que a montagem expõe.

## Interface da composição

- Para criar um evento de montagem, adicione um passo **Emit event** ou use o atalho **Emit event...** em um evento parte.
- Uma ação de montagem aparece dentro da montagem como um gatilho **External Request: ...**.
- O diagrama mostra a montagem como um quadro, com ações e configurações na sua borda esquerda e valores e eventos na sua direita. De fora, o quadro colapsa em uma única parte.
- Uma regra aparece como dois pontos de conexão unidos por uma linha. A saída está na parte que emite o evento de desencadeamento. A entrada está na parte que recebe o pedido do primeiro passo.

## Slots na árvore de partes

| Item | Como ele aparece |
|:---|:---|
| Slot simples | Um nó com contorno tracejado e o rótulo “Espaço para o conteúdo da página”, sem pontos de conexão |
| Fenda com `accepts` | Um contêiner marcado com o nome da interface. As partes dentro dele têm os pontos de conexão habituais. |
| Conteúdo recusado | Mostrado em vermelho com o motivo |
| Fenda com `accepts` no diagrama | Um único ponto de entrada na borda do quadro |

## Rótulos e correspondência

- Studio lê as rótulos para peças, configurações, eventos e chaves de arquivos de idioma.
- O Studio preenche um parâmetro de passo a partir de um campo de carga útil do evento com o mesmo termo do glossário e marca-o como **Matched**.
- Os nomes introduzidos no Estúdio são salvos no arquivo de idioma do conjunto.
- As ligaduras estabelecidas pelos conectores aparecem em cinza e estão marcadas **Auto**.

## Abrir, editar e salvar

O Studio abre o manifesto, o arquivo de idioma e os layouts, e os salva no formato definido pelo padrão. Veja [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/#formato-do-arquivo-de-manifesto). O conteúdo não tocado permanece idêntico byte- for-byte. Isto inclui os campos `x-` (as posições dos canvas estão em `x-studio`), `$comment`, ordem de regra, `id`, `version`, `family`, nomes de funções e a marcação **Auto** nos conectores. O Studio escreve strings de montagem para o arquivo de linguagem do conjunto.

## Renomeação

- Renamar um membro da interface altera a interface. Isto inclui uma configuração (a chave de propriedade do `parent`), um valor, um evento, uma ação ou um parâmetro. O estúdio bloqueia o componente principal `version`.
- Outros renomes preservam a interface.
- O Studio atualiza cada conexão afetada, passo, leitura, acionamento `data.<key>`, arquivo de linguagem e layout. A regra mantém o seu `id`.

As ferramentas de IA também preservam conteúdo intacto aplicando um patch ao manifesto. Veja o [Ferramentas de IA](/pt-br/guide/smart-components/ai/#aplicar-uma-alteração-ao-manifesto).

## Opções avançadas

Use **Avançado** para acessar estas características menos comuns:

- Adicionar pontos de conexão manualmente
- Conectores
- Teclas otimistas

## Veja também

- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) descreve partes, dados e conexões.
- O [Regras](/pt-br/guide/smart-components/rules/) explica o modelo por trás da janela de regra.
- O [Idioma](/pt-br/guide/smart-components/language/) descreve os arquivos que fornecem as rótulos do Studio.
