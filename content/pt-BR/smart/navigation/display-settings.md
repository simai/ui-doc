---
title: "Configurações de exibição"
description: "Ofereça um painel para ajustar tamanho do texto, esquema de cores, espaçamento, imagens e movimento em todo o site."
---

# Configurações de exibição

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

O visitante pode ampliar o texto, mudar o esquema de cores, aumentar o espaçamento, ocultar imagens ou exibi-las em tons de cinza e desativar o movimento. O painel salva as escolhas e o núcleo do SIMAI Framework as aplica em todo o site, inclusive nas páginas sem o painel. Use-o quando os ajustes do dispositivo não forem suficientes, como em sites de escolas, bibliotecas e órgãos públicos que oferecem um modo de exibição para pessoas com baixa visão. Consulte [Configurações de exibição](/pt-br/guide/accessibility/display-settings/) para entender o papel do painel na acessibilidade do site.

## Exemplo

A página de biblioteca do exemplo inclui cabeçalho, notícias, mensagens, cartões, tabela, formulário e código. Abra o painel para baixa visão acima do cabeçalho e experimente ampliar a fonte com A+, aumentar o espaçamento ou ocultar imagens. Os ajustes afetam toda a página. Pressione `Escape` para fechar o painel. Consulte o código na aba JavaScript.

:::example {id="smart-components/display-settings/overview" label="Página com painel acima do cabeçalho" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

O quadro de documentação passa as suas próprias cores para este exemplo e sobrepõe os seus esquemas de cores. Numa página do site, o esquema escolhido aplica-se ao texto, bordas, botões, indicadores e links.

## Marcação

```html
<sf-display-settings label="Modo de leitura para pessoas com baixa visão"></sf-display-settings>
```

- O `label` define o texto do botão e o nome do painel. O valor padrão é "Configurações de exibição". Se os visitantes conhecem o controle por outro nome, como "versão para baixa visão", use esse rótulo mais familiar.
- O painel salva a escolha no navegador visitante e o núcleo aplica-a a cada página automaticamente.

## Variantes

### Botão ou painel

`layout` • padrão `disclosure` • [referência do atributo](#atributos)

| Valor | Quando usar |
|:---|:---|
| `disclosure` | Coloque um botão no cabeçalho ou no pé de página. O painel expande-se abaixo dele. |
| `panel` | Mostrar o painel aberto sem um botão, por exemplo em uma página de configurações ou em um pé de rodapé. |

:::example {id="smart-components/display-settings/panel" label="Painel na página" preview=sandbox}
:::

### Fonte e links

`show-font`, `show-links` • desativado por padrão • [referência do atributo](#atributos)

O autor do site pode habilitar mais dois grupos. A fonte oferece a fonte do site, sem serif ou serif. As links oferecem sublinhamento. As links são sempre sublinhadas quando um esquema de cores está ativo.

:::example {id="smart-components/display-settings/extra" label="Opções de fonte e links" preview=sandbox}
:::

## Comportamento

### Conteúdo do painel

| Grupo | Opções |
|:---|:---|
| Texto | 100%, 125%, 150%, 175%, ou 200% do tamanho do texto do navegador. A configuração do navegador permanece a linha de base. |
| Cor | Cores do site, preto em branco, branco em preto, amarelo em preto, azul em azul claro ou marrom em creme. |
| Espaço | Linha normal ou mais ampla, parágrafo, letra e espaçamento de palavras, após WCAG 1.4.12. |
| Imagens | Cor, escala de cinzas ou oculta. Quando uma imagem está escondida, o seu texto `alt` toma o seu lugar. |
| Movimento | Siga o sistema ou pare animações e transições. |
| Visão padrão | Restaure a própria aparência do site e escolhas salvas claras. |

Quando o sistema operacional usa cores forçadas (`forced-colors`), o grupo de cores está desativado e explica que o sistema controla as cores. O grupo Motion indica quando o dispositivo já solicita movimento reduzido.

### Onde as preferências são armazenadas

As preferências permanecem no navegador visitante no `localStorage`. O painel não define cookies e não envia nada para o servidor. O núcleo escreve `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font` e `data-sf-links` no `<html>`. O site também pode definir estes atributos diretamente. Use o [`SF.displaySettings`](/pt-br/guide/functions/person/display-settings/) para ler e escrever as preferências do JavaScript.

### Evento de alteração e restauração dos padrões

Depois de um usuário mudar uma configuração e a página mostrar o resultado, o `sf-display-settings-change` dispara com o `{settings, previous, setting}`. O campo `setting` identifica o que mudou: `scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links`, ou `reset`. A propriedade `settings` só para leitura contém as opções atuais. Ligue para o `reset()` pelo mesmo resultado que escolher a vista padrão.

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### Aparência

As variáveis públicas incluem `--sf-display-settings-background` para a superfície do painel, `--sf-display-settings-border-color` para a sua borda, `--sf-display-settings-label-color` para as etiquetas de grupo, `--sf-display-settings-gap` para espaçamento entre grupos e `--sf-display-settings-group-gap` para espaçamento dentro de um grupo.

## Acessibilidade

- O botão nativo expõe o `aria-expanded`. A pressionar o `Escape` fecha o painel e retorna o foco ao botão.
- O painel é um grupo nomeado `label`. Cada configuração possui um grupo com rótulo e suas opções utilizam botões de alternância com `aria-pressed`. Os botões A− e A+ possuem nomes descritivos como “Diminuir o tamanho do texto” e “Aumentar o tamanho do texto”.
- O painel dá aos visitantes controles adicionais. A sua etiqueta e o texto próximo não devem prometer conformidade com um padrão de acessibilidade. O próprio site deve cumprir WCAG.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `label` | string | — | — | Texto do botão e nome do painel. Padrão: "Configurações de exibição". Use um rótulo local familiar se os usuários esperam um. |
| `layout` | string | `disclosure` | `disclosure`, `panel` | divulgação: um botão que abre o painel em seu lugar (aria-expandida), Escape fecha-o e o foco volta ao botão; painel: o painel fica aberto, sem botão (uma página própria, um pé de página) |
| `open` | booleano | não | — | Se o painel de divulgação do layout está aberto; o botão o gira, Escape o fecha |
| `show-font` | booleano | não | — | Mostra as opções de fonte do site, sem serifa e com serifa. As duas últimas usam `--sf-sans` e `--sf-serif`. A opção vem desativada e pode ser habilitada pelo autor do site. |
| `show-links` | booleano | não | — | Oferecer “Sublinhar links”. O autor deve ativar essa opção. Os links em um esquema de cores são sempre sublinhados. |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `reset()` | objeto | Restaure a aparência do site, clareie as opções salvas e emite uma alteração com o `setting` configurado para o `reset`. Devolve uma recusa com o `{reason: unchanged}` se nada mudar. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | Inicie após um visitante alterar uma configuração ou restaurar a visão padrão, uma vez que a raiz reflete a alteração e o navegador a salvou. A página pode ouvir localmente. Nenhum dado é transmitido. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-display-settings>`, contrato `smart.display-settings` versão `1.3.0` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como um grupo. Forneça uma etiqueta ou `aria-label`. A aba atinge o gatilho e cada botão do painel. Digite ou Espaço o ativa. No modo `disclosure`, Escape fecha o painel aberto e restaura o foco para o seu gatilho. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/display-settings` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-display-settings` |

## Veja também

- O [Configurações de exibição](/pt-br/guide/accessibility/display-settings/) explica o propósito e o escopo do painel.
- O [`SF.displaySettings`](/pt-br/guide/functions/person/display-settings/) lê e escreve preferências do JavaScript.
- O [Configurações](/pt-br/smart/navigation/settings/) fornece um menu de configurações de produtos para o tema, idioma e tamanho de texto.
- [Seletor de idioma](/pt-br/smart/navigation/language/)
