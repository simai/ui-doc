---
title: "Primeira renderização da página"
description: "Mostre o layout da página imediatamente com um menu renderizado pelo servidor, esqueletos para listas e azulejos e carregue o feedback no botão que iniciou o trabalho."
---

# Primeira renderização da página

Uma página do painel, do e-mail ou do chat pode abrir em uma fração de segundo ou em vários segundos, conforme a rede e o volume de dados. Mostre desde o início onde o conteúdo aparecerá e preserve sua posição quando os dados chegarem. Renderize o menu no servidor e use esqueletos para reservar o espaço exato de listas e cartões. Quando a pessoa solicitar uma atualização, indique o progresso no próprio botão.

## Exemplo

Escolha uma velocidade de rede para recarregar a seção Notícias. Seu menu aparece imediatamente. Os dados substituem a lista e os esqueletos de azulejos sem mover o layout. A atualização mostra o progresso no próprio botão.

:::example {id="recipes/first-paint/overview" label="Notícias" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## Quando usar

| Cenário | Use |
|:---|:---|
| A forma dos dados recebidos é conhecida, como linhas, azulejos ou cartões | Coloque um esqueleto no espaço que os dados ocuparão. |
| Às vezes, o carregamento leva mais de 0,3 segundo | Inclua um esqueleto na primeira pintura. |
| Dados chegam em partes | Substitua o esqueleto de cada parte quando essa parte estiver pronta. |
| O servidor renderiza o menu e o cabeçalho | Mostre-os na primeira pintura sem esqueletos. |
| Um botão iniciou a ação | Mostrar `loading` no botão. |
| Uma pequena área não tem forma de conteúdo previsível, como um ícone de arquivo ou linha “Preparando arquivo...” | Use um spinner rotulado. |

Evite um spinner que preencha a página ou seção. Esconde o layout, deixa os usuários inseguros quanto tempo esperar e permite que toda a tela mude quando os dados chegarem.

## Estados

:::example {id="recipes/first-paint/states" label="Estados" preview=sandbox}
:::

Se o carregamento demorar mais de 10 segundos, adicione uma linha abaixo do esqueleto explicando o trabalho, como “Carregando 12.400 registros. Isso levará cerca de um minuto”.

## No celular

Coloque o menu em um botão e dê à lista toda a largura. Mantenha o mesmo esqueleto. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/first-paint/phone" label="Celular" preview=sandbox}
:::

## Densidade

Em uma lista de administração compacta, dê às linhas de esqueleto a mesma altura que as linhas de dados e reduza ambas juntas.

:::example {id="recipes/first-paint/density" label="Densidade" preview=sandbox}
:::

## Mensagens

- Um esqueleto transmite o carregamento através de sua forma. Omitir o texto “Loading...”
- Para um spinner autônomo, adicione uma pequena etiqueta na cor do texto de suporte, como “Preparar arquivo ...”.
- Após 10 segundos, forneça uma linha de status abaixo do esqueleto, como “Carregando 12.400 registros. Isso levará cerca de um minuto”.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Menu | [Menu](/pt-br/smart/navigation/menu/) | Servidor-rendered na primeira pintura. Nenhum esqueleto necessário. |
| Esqueleto da lista usando o próprio estado de carregamento da lista | [Lista](/pt-br/smart/content/list/) | Defina `loading`, fornecer os dados em `items`, então claro `loading`. |
| esqueleto de telha com as mesmas dimensões que o azulejo | [Esqueleto](/pt-br/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"`, e `height` correspondente ao azulejo (`var(--sf-e1)`) |
| Pulso | [Esqueleto](/pt-br/smart/feedback/skeleton/) | `animation="pulse"` (padrão) |
| botão ocupado | [Botão](/pt-br/smart/actions/buttons/) | `loading` |
| Spinner em uma pequena área | [Spinner](/pt-br/smart/feedback/spinner/) | `size="1/2"`, `label` e texto adjacente |
| Estado vazio e erro | [Estado vazio](/pt-br/smart/feedback/empty-state/) | `kind="first-use"`, `kind="error"` |

## Acessibilidade

- Marque a região de carregamento como ocupada e esconda o esqueleto dos leitores de tela.
- Quando os dados chegarem, mantenha o foco no lugar sem fazer um anúncio.
- Um botão ocupado anuncia que o trabalho está em andamento. Um spinner é uma região de status rotulada.
- Pare o pulso quando o sistema solicitar movimento reduzido.

## Boas práticas

:::example {id="recipes/first-paint/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Associe o esqueleto aos dados.** Reserve o número esperado de linhas em suas alturas finais.
- **Render o menu no servidor.** Use um esqueleto de linha apenas para um menu buscado em um pedido separado.
- **Aceite o botão de atividade no botão.** Evite um brinde separado “Refrescante...” ou um spinner adjacente.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Primeira renderização da página, versão ui-1ed6b6c9a040.
Regras:
1. Renderize o menu e o cabeçalho no servidor para a primeira renderização. Um menu entregue pelo servidor dispensa esqueleto.
2. Comece com sf-list loading. Quando os dados chegarem, atribua items e remova loading.
3. No lugar de cada cartão, coloque sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)". Use aria-busy="true" na região e aria-hidden no esqueleto.
4. Para uma ação iniciada por botão, use sf-button loading. Reserve sf-spinner com rótulo para áreas pequenas de formato imprevisível. Evite indicadores giratórios que cubram a página ou seção inteira.
5. Após dez segundos, indique abaixo do esqueleto o que está em andamento e a previsão de espera. -->
<sf-menu label="Seções do painel administrativo" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="Notícias"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## Onde se aplica

- Seções, listas e visão geral do administrador da Larena.
- Listas de mensagens e conversas no SIMAI Pro mail e chat.

## Observações de implementação

O esqueleto da lista atual omite o espaço do ícone e a segunda linha, portanto, uma linha de carregamento é ligeiramente mais curta do que uma linha povoada.

## Veja também

- [Esqueleto](/pt-br/smart/feedback/skeleton/) e [Spinner](/pt-br/smart/feedback/spinner/)
- [Estado vazio](/pt-br/recipes/progress/empty-state/)
- [Uploads de arquivos com progresso](/pt-br/recipes/progress/file-upload-progress/)
