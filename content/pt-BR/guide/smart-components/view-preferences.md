---
title: "Preferências de visualização"
description: "Salve ordem e largura das colunas, classificação, tamanho da página e outras preferências no navegador ou na conta da pessoa no servidor."
---

# Preferências de visualização

O SIMAI Framework usa `SF.Preferences` como repositório das mudanças que a pessoa faz em uma **visualização**: reordenar, redimensionar, ocultar ou fixar colunas, alterar a classificação e o tamanho da página ou redimensionar um painel. Sem servidor, as preferências ficam no navegador. Sites com configurações por conta, como os da Larena, também podem salvá-las no servidor e aplicá-las antes da primeira renderização. Assim, as colunas já aparecem no layout escolhido no primeiro quadro com dados.

## O que é uma preferência de visualização?

- **Preferências de visualização** incluem disposição, ordem, tamanho, visibilidade, classificação, densidade e estado de colapso. Armazene-as no `SF.Preferences`.
- **Os valores dos dados e filtros** são armazenados separadamente. Um conjunto de filtros salvos é uma visão nomeada que os usuários podem compartilhar.

## Chave e valor

Use uma tecla do formulário `<component>/<instance>`, como `sf-table/cms.solutions` ou `sf-resizer/menu`. A instância é um nome estável para a coleção, menu ou outro item que está sendo exibido. Passe-o por um atributo de componente, como `preferences-key` em uma tabela ou `storage-key` em um [redimensionador](/pt-br/smart/overlays/resizer/). Sem uma tecla, o componente não guarda preferência. Isto mantém tabelas de exemplo na documentação no seu estado inicial.

O componente possui o valor, um objeto simples JSON. Ele lê apenas os campos que reconhece e deixa valores das versões de formatos mais recentes não suportadas intactas. O componente declara a sua chave, versão de formato e campos no `persistence.view_preference` no [manifesto](/pt-br/guide/smart-components/folder/). Veja a lista [Campos de valores](#campos-de-valores). A tabela e os seus dados envolventes visualizam ambos os campos de gravação em `sf-table/<instance>`. Numa montagem, uma chave com `"persist": "local"` armazena a vista do usuário (ver [Histórico e persistência](/pt-br/guide/smart-components/assemblies/#histórico-e-persistência)).

## Campos de valores

Estes campos vêm do `persistence.view_preference` nos manifestos para a liberação do `ui-87018fb0417e` e seus pacotes. Esta referência é atualizada com os manifestos.

### `<sf-resizer>`

A tecla é `sf-resizer/<storage-key>` e a versão de formato é `v: 1`. Um. Sim na coluna de primeira rendição significa que o servidor pode incluir o campo no bloco `data-sf-preferences` da página.

| Campo | Tipo | Escritor | Primeira renderização | Significado |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | Sim | Largura do painel em CSS pixels após o usuário arrastar a manivela. Apertado para `min` e `max` quando aplicado. |
| `folded` | `boolean` | `sf-resizer` | Não | Se um painel `collapsible` está desfalecido. O painel retorna ao `width` quando expandido. |

### `<sf-view-table>`

A tecla de instância é `sf-table/<preferences-key>`. A tecla compartilhada é `sf-table/*`. A versão de formato é `v: 1`. Um. Sim na coluna de primeira rendição significa que o servidor pode incluir o campo no bloco `data-sf-preferences`.

| Campo | Tipo | Escritor | Primeira renderização | Significado |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Sim | A disposição da coluna indexada pela tecla da coluna: `visible` (Boolean), `width` (comprimento CSS), `order` (número) e `pinned` (`start` ou `end`). Estes valores anulam as configurações da coluna do aplicativo. As colunas não listadas mantêm as configurações do aplicativo. |
| `widths` | `object` | `sf-view-table` | Sim | Larguras definidas por arrastar, indexadas pela tecla coluna e armazenadas como `"<N>px"`. Com o `remember-widths`, uma tabela pode salvar larguras sob a sua própria tecla mesmo sem o `preferences-key`. |
| `view` | `object` | `sf-view-table` | Sim | Aparecimento da tabela: densidade (`normal` ou `compact` para toda a lista), listras, linhas, `singleLine` e `stickyHead`. Um valor `spacious` salvo antes de 1.30.0 é lido como `normal`. Os valores em `sf-table/*` aplicam-se a todas as tabelas do usuário, com valores específicos de instância que têm prioridade. |
| `sort` | `array` | `sf-view` | Sim | O usuário ordena como `[{key, direction}]`. A visão de dados que encerra escreve e lê este campo, para que o primeiro pedido use a ordem salva. |
| `pageSize` | `integer` | `sf-view` | Sim | O tamanho da página selecionada pelo usuário. A visão de dados escreve e lê-a, de modo que o primeiro pedido pede que muitos registros. |

## Locais de armazenamento

| Localização | Quando usado | Como funciona |
|:---|:---|:---|
| Navegador | Sempre | Armazenado em `localStorage` em `sf-pref:<key>`. Também serve como um cache de primeira entrega. |
| Conta de usuário no servidor | Quando a página conecta uma loja hospedeira | Conecte-se com o `SF.Preferences.useHost(adapter)`. Os valores fornecidos pelo hospedeiro têm prioridade sobre os valores do navegador. |

A cópia do navegador é compartilhada por todos os que se inscrevem no site a partir desse navegador. Nos sites com preferências por usuário, inclua todas as teclas que a página lê na página rendida pelo servidor. Use o `null` quando o usuário não tiver valor salvo (ver [Conectar o repositório de estado do aplicativo](#conectar-o-repositório-de-estado-do-aplicativo)). Caso contrário, a página pode exibir um layout anterior do usuário ou restaurar uma cópia antiga do navegador após o usuário reiniciar a visão em outro dispositivo.

Os escrevos do navegador são imediatos. Os escrevos do servidor têm um atraso de 400 ms por tecla. Quando o usuário deixar a página, os escrevos pendentes são enviados imediatamente. Os componentes também recebem valores atualizados quando uma preferência muda em outra aba.

O contrato SIMAI Framework verifica que os componentes acessam o armazenamento através da preferência API em vez de usar `localStorage` diretamente.

## Conectar o repositório de estado do aplicativo

O `SF.Preferences` está disponível assim que o `core.js` terminar de executar. Conecte a loja host num script inline imediatamente depois, antes do Loader carregar elementos inteligentes:

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

O adaptador requer `save`. Os métodos `remove` e `load` são opcionais. O `load(keys)` recebe uma série de chaves e retorna uma promessa para um objeto `{key: value}`. O exemplo codifica cada chave com o `encodeURIComponent` e junta as chaves com vírgulas no URL. Retorna o `null` para uma chave sem valor salvo para o usuário atual. Omitir uma chave da resposta preserva a cópia do navegador. Use o `keepalive: true` porque as escritas pendentes são enviadas do manipulador do `pagehide`. Caso contrário, o navegador pode cancelá-las à medida que a página se fecha.

O `save` recebe apenas uma chave e um valor. A última gravação ganha. Se a promessa devolvida pelo `save` ou `remove` rejeitar, o `SF.Preferences` registra um aviso sem tentar novamente. Se os usuários editarem suas preferências em vários dispositivos e perderem uma matéria de escrita, implemente o manejo de conflitos no adaptador. Mantenha a revisão devolvida pelo servidor e envie-a com a próxima gravação, por exemplo num cabeçalho do `If-Match`. Se o servidor rejeitar a gravação, leia o valor atual, funda as alterações e escreva novamente.

Para aplicar um layout do usuário mesmo na primeira visita de um novo dispositivo, incorpore suas preferências na página. O componente as lê antes do seu primeiro render:

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

Inclua todas as chaves que a página lê. Se o usuário não tiver valor para uma chave, inclua-a com o `null`, como com o `sf-tabs/vm-record` acima. Isto limpa a cópia do navegador, incluindo os layouts guardados por um usuário anterior ou reinicie em outro dispositivo.

Coloque o bloco em qualquer lugar da página antes de os componentes estarem conectados. Ele é lido uma vez, na primeira consulta de preferências.

No JavaScript, o `SF.Preferences.preload(values)` faz a mesma coisa. Valores que diferem da cópia do navegador substituí-la e os assinantes receberão a atualização. A tabela aplica o novo layout sobre as colunas fornecidas pelo host. Qualquer coluna faltando da preferência retorna às suas configurações do host.

## Ler e gravar preferências

| Método | Comportamento |
|:---|:---|
| `read(key)` | Devolve imediatamente o valor do hospedeiro se for fornecido, caso contrário o valor do navegador. |
| `readMerged(...keys)` | Mescla os valores campo por campo, de geral para específico. Por exemplo, o `sf-table/*` fornece preferências compartilhadas abaixo do `sf-table/<instance>`. |
| `write(key, value)` | Salva a vista. Se o valor já corresponde ao valor armazenado, pula tanto a gravação como o pedido do hospedeiro. |
| `remove(key)` | Restaura a visão removendo-a do navegador e do servidor. |
| `subscribe(key, fn)` | Recebe atualizações de outra aba ou do hospedeiro, e recebe `null` após `remove(key)` na mesma página. Devolve uma função de cancelamento da assinatura. |
| `load(keys)` | Solicita chaves que o hospedeiro ainda não fornecia, por exemplo quando um componente aparece mais tarde. |
| `flush()` | Envia escreve imediatamente e não retorna nada. |

## Preferências de layout da tabela e camada de portas

Para o `<sf-view>`, dois lugares armazenam a disposição da coluna:

- **A preferência** no `sf-table/<preferences-key>` contém os campos listados acima. A visão lê-lo antes do seu primeiro pedido, por isso o pedido inclui a ordem de ordenação do usuário e o tamanho da página, e o primeiro quadro com colunas de dados usa o layout salvo. Ordenar ordem e tamanho da página são armazenados apenas aqui.
- **A camada pessoal da porta** é `data.column_settings.layers.personal` na resposta do aplicativo. Quando as colunas mudam, a vista envia ao aplicativo uma intenção `settings.save_personal` com a revisão da camada. O aplicativo verifica a revisão ao salvar o layout.

Uma alteração de coluna escreve para ambos os lugares. Na tela, a tabela começa com o `data.columns` da resposta do aplicativo, incluindo ordem, larguras e visibilidade. Em seguida, aplica a preferência. A visualização usa a revisão da camada de porta para escrevê-la e não aplica as camadas de porta à tabela em si.

Para restaurar um layout em todos os dispositivos, conecte uma loja de máquinas e inclua os valores no `data-sf-preferences`, ou use a camada pessoal ao construir o `data.columns`. A resposta deve incluir a camada pessoal e sua revisão, ou pelo menos um `target` com a revisão. Sem ela, a vista não envia escreve colunas. Veja o [Modelos e configurações da coluna](/pt-br/sets/view/table/#configurações-de-presets-e-colunas).

## Ordem de prioridade

Para cada campo, os valores posteriores sobrepõem-se aos anteriores:

1. O componente padrão.
2. O padrão do host para a instância, fornecido nos dados do aplicativo. Para uma visão de dados, este é o `data.columns` com sua ordem, larguras e visibilidade.
3. As preferências de tabela compartilhadas pelo usuário (`sf-table/*`), incluindo densidade, listras e quebra de linha.
4. As preferências do usuário para esta instância (`sf-table/<instance>`).

## Redefinir a visualização

Os componentes que salvam preferências de visualização oferecem uma opção de redefinição ao lado das suas configurações. Nas configurações da tabela, **Redefinir** remove `columnSettings` e `widths` enquanto mantém a ordem de ordenação, o tamanho da página e `view`. Em `<sf-view>`, também escreve um layout vazio `{}` para a camada pessoal da porta usando essa revisão da camada. Para restaurar a largura de um painel, clique duas vezes na alça de redimensionamento.

Chamar o `SF.Preferences.remove(key)` da página remove o valor inteiro tanto do navegador como do host. Uma tabela aberta restaura imediatamente as colunas do aplicativo. A vista de dados aberta mantém a sua ordem de ordenação ativa e o tamanho da página até recarregar. Para reiniciar também as mesmas, um botão de nível de página **Redefinir a vista da tabela** realiza os três passos:

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## Componentes que armazenam preferências de visualização

- O [redimensionador](/pt-br/smart/overlays/resizer/) armazena a largura do painel em `sf-resizer/<storage-key>`.
- O [visualização de dados](/pt-br/sets/view/table/) armazena a disposição da tabela, ordenar e tamanho da página em `sf-table/<preferences-key>`.
- O Larena [menu de administração](/pt-br/sets/admin/admin-menu/) armazena o seu estado colapsado e a seção aberta embaixo `sf-admin-menu/main`. Os redimensionadores de coluna de navegação do port Ìs armazenam suas larguras embaixo `sf-resizer/admin-nav-first` e `sf-resizer/admin-nav-second`.

[Abaixo](/pt-br/smart/navigation/tabs/) com `configurable` relata a ordem das abas e as abas ocultas através do `sf-tabs-settings-change`. O aplicativo salva-as em sua própria loja ou chama o `SF.Preferences.write('sf-tabs/<key>', {v: 1, order, hidden})`, em seguida, restaura-as com o `setSettings()`. Como para tabelas e painéis, o `v` é a versão de formato valor.

## Veja também

- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/#histórico-e-persistência) descreve a bandeira `persist` nas chaves de montagem.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) descreve os dados fornecidos pelo aplicativo.
- O [Regras de interação entre componentes](/pt-br/guide/standards/interaction-rules/) explica como os componentes compartilham as preferências do usuário através do `SF.Preferences`.
