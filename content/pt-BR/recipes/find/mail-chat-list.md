---
title: "Lista de mensagens e conversas"
description: "Mensagens de caixa de entrada de grupo e conversas por dia, mostrando remetentes, assuntos, contagens não lidas e respostas pendentes, com Mostrar mais e espaços reservados para carregamento do tamanho da linha."
---

# Lista de mensagens e conversas

Agrupe mensagens e conversas por dia e indique o remetente, o assunto, o que ainda não foi lido e o que aguarda resposta. Coloque “Mostrar mais” no fim da lista. Durante o carregamento, reserve o espaço de cada linha com um esqueleto.

## Exemplo

No SIMAI Mail, clique em uma linha para abrir a mensagem à direita e limpar a contagem não lida. Mostrar mais cargas na semana anterior. O “⋯O menu de linha oferece Mark como lido, arquivar e excluir.

:::example {id="recipes/mail-chat-list/overview" label="Caixa de entrada" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## Quando usar

| Se | Use |
|:---|:---|
| Mensagens, conversas ou notificações com remetentes em ordem cronológica | Esta receita: a [lista](/pt-br/smart/content/list/) agrupados por dia |
| Mensagens dentro de uma conversa | E [ração para animais](/pt-br/smart/content/list-feed/) com entradas mais antigas no topo e as mensagens do usuário à direita |
| Arquivos e versões sem remetentes | E [lista](/pt-br/smart/content/list/) com ícones e grupos por chave |
| Correio com colunas para campanhas ou relatórios | Uma mesa com a receita do rodapé da lista |

## Estados

:::example {id="recipes/mail-chat-list/states" label="Lista de estados" preview=sandbox}
:::

## No celular

Abra o primeiro exemplo na largura do telefone. Apenas a lista permanece visível e a abertura de uma mensagem navega para sua própria página. As linhas permanecem em uma linha por campo de texto. Os assuntos longos truncam e a contagem não lida permanece na borda.

## Densidade

O correio e o chat profissionais usam densidade compacta no desktop: linhas mais curtas, avatares menores e texto menor. Use densidade regular nos telefones.

:::example {id="recipes/mail-chat-list/density" label="Densidade regular e compacta" preview=sandbox}
:::

## Textos da interface

- Primeira linha: nome do remetente ou empresa.
- Segunda linha: preview de assunto e mensagem, como “Acordo de fornecimento de dezembro — Vou mandar esta tarde”.
- Os dias recentes, “Hoje” e “Ontem”, mostram a data.
- Use um pequeno distintivo “Esperando” para uma resposta pendente.
- Vazio: “Sua caixa de entrada está vazia.” Erro: “Não foi possível carregar mensagens. O servidor de correio não respondeu. Suas mensagens ainda estão lá.”

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Lista | [Lista](/pt-br/smart/content/list/) | `group-by="day"`, `sticky-headings`, e `no-wrap`. Defina `selected` para a mensagem aberta. |
| Avatar | [Avatar](/pt-br/smart/content/avatar/) | Linha `avatar`: `{text: "AB"}` para iniciais matizados, `{icon: "smart_toy"}` Para um bot, ou `shape: "square"` para uma empresa ou lista de discussão |
| Remender e assunto | [Lista](/pt-br/smart/content/list/) | `text` para o remetente e `supporting` para o assunto e visualização |
| Mensagens não lidas | [Lista](/pt-br/smart/content/list/) | `count` para uma contagem de fuga, um “Esperando” `badge` para uma resposta pendente, e `pinned` para um item fixo |
| Ações de linha | [Lista](/pt-br/smart/content/list/) | `actions` Marcar como lido, arquivar e excluir (`destructive`) |
| Mostrar mais | [Lista](/pt-br/smart/content/list/) | `has-more` e a `sf-list-load-more` evento |
| Primeira pintura | [Lista](/pt-br/smart/content/list/) | `loading` exibe esqueletos de linha. |
| Conversa | [Alimentação](/pt-br/smart/content/list-feed/) | Mensagens na conversa aberta |

## Acessibilidade

Navegação pelo teclado:

1. A lista tem uma parada de tabulação. Para cima e para baixo, mova-se entre linhas. Enter abre uma mensagem.
2. Shift+F10 ou a tecla de menu de contexto abre as ações da linha. O “⋯“” botão serve mouse e tocar usuários.
3. Use a navegação do cabeçalho do leitor de tela para pular para títulos do dia, como Hoje ou Ontem.
4. Depois de Mostrar mais, mantenha o foco no lugar e anuncie as novas linhas.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Linha | Ana Bell, acordo de fornecimento de dezembro — Vou enviar esta tarde, 3 não lidas” | `text`, `supporting`, `count` |
| Abrir mensagem | “Atual” | `selected` |
| Carregando mais | Mais 4 mensagens carregadas | lista |

## Boas práticas

:::example {id="recipes/mail-chat-list/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Mostrar estado não lido com um nome de remetente semibold.** Adicionar um número de trailing apenas para conversas com várias mensagens não lidas. Mantenha a sugestão independente da cor.
- **Grupo por dia. **Os títulos de hoje e ontem substituem datas repetidas em cada fileira.
- **Reserve o espaço na primeira pintura.** Esqueletos do tamanho da linha mantêm a lista estável quando as mensagens chegam.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Lista de mensagens e conversas, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-list group-by="day" sticky-headings no-wrap para listas de mensagens e conversas. Para o conteúdo de uma única conversa, use sf-list-feed.
2. Em text, informe o remetente; em supporting, o assunto e a prévia; em date, o horário usado para agrupar por dia. Para avatar, use {text: iniciais} ou {icon, shape: "square"} em empresas e bots.
3. Use seminegrito no remetente das não lidas. Defina count apenas para conversas com mais de uma mensagem não lida. Use badge {text: "Aguardando", tone: "warning"} para respostas pendentes e pinned para conversas fixadas.
4. Ofereça ações por linha: marcar como lida, arquivar e excluir (destructive: true).
5. Para carregar mais, use has-more e sf-list-load-more. Na primeira renderização, use loading; sem resultados, empty-text; em uma falha, sf-empty-state kind="error".
6. No computador, use data-sf-density="compact". No celular, mostre a lista sozinha e abra a mensagem em uma página própria. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="Caixa de entrada" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: 'Ana Barros', supporting: 'Contrato de fornecimento de dezembro — envio após o almoço', avatar: {text: 'AB'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Assistente Pro', supporting: 'A solicitação nº 4417 aguarda resposta', avatar: {icon: 'smart_toy'}, badge: {text: 'Pendente', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: 'Marcar como lida', icon: 'drafts'}, {id: 'archive', text: 'Arquivar', icon: 'archive'}, {id: 'delete', text: 'Excluir', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* load earlier messages */ });
</script>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| SIMAI Mail | Caixa de entrada e pastas |
| chat SIMAI Pro | Lista de conversação |
| simai.io portal | Notificações |

## Veja também

- [Lista](/pt-br/smart/content/list/) — todas as configurações da lista
- [Alimentação](/pt-br/smart/content/list-feed/) — Mensagens dentro de uma conversa
- [Avatar](/pt-br/smart/content/avatar/) — iniciais e matizes
