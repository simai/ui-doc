---
title: "Configurações de exibição"
description: "Use o painel sf-display-settings para ampliar o texto até 200%, escolher entre cinco esquemas de cores e ajustar espaçamento, imagens e movimento."
---

# Configurações de exibição

O painel de configurações de exibição dá acesso a preferências que podem estar ausentes ou ser difíceis de encontrar no dispositivo. A pessoa pode ampliar o texto, mudar o esquema de cores, aumentar o espaçamento, exibir as imagens em tons de cinza ou ocultá-las e interromper o movimento. As preferências valem para todo o site e ficam no navegador. O painel não envia dados ao servidor nem grava cookies.

## Exemplo

Use os botões do painel para alterar o tamanho do texto, as cores e o espaçamento em todo o exemplo. Consulte o código na aba JavaScript.

:::example {id="guide/accessibility/display-settings" label="Configurações de exibição" preview=sandbox log="sf-display-settings-change" log_open=false}
:::

## Configuração

Adicione o painel com `sf-display-settings`. O padrão, `layout="disclosure"`, oferece um botão para o cabeçalho ou rodapé que abre o painel logo abaixo. Use `layout="panel"` para mantê-lo aberto em uma página de configurações.

```html
<sf-display-settings></sf-display-settings>
<sf-display-settings label="Modo para baixa visão"></sf-display-settings>
<sf-display-settings layout="panel" show-font show-links></sf-display-settings>
```

O rótulo padrão do botão é “Configurações de exibição”. Se o seu público conhece o controle por outro nome, informe esse nome em `label`, como no exemplo. Ative `show-font` e `show-links` para oferecer opções de fonte e de sublinhado dos links. Ambas ficam ocultas por padrão.

## Controles do painel

| Grupo | Opções | Efeito |
|:---|:---|:---|
| Texto | 100%, 125%, 150%, 175%, 200% | Amplia o texto a partir do tamanho definido no navegador. Com 200%, é possível ampliar sem rolagem horizontal da página (WCAG 1.4.4 e Portaria russa nº 953). |
| Cor | Como no site, Preto no branco, Branco no preto, Amarelo no preto, Azul no azul-claro, Marrom no creme | Os cinco esquemas do framework oferecem contraste de pelo menos 13:1 para texto e 7:1 para links. Todos sublinham os links. |
| Espaçamento | Normal, Mais amplo | O espaçamento amplo usa os valores das WCAG 1.4.12 em relação ao tamanho da fonte: 1,5 para a altura de linha, 2 entre parágrafos, 0,12 entre letras e 0,16 entre palavras. |
| Imagens | Coloridas, Tons de cinza, Ocultar | Ao ocultar uma imagem, o painel mostra o texto de `alt` em seu lugar. |
| Animação | Como no dispositivo, Parar | Interrompe animações, rolagem automática e efeitos, mesmo sem alterar as preferências do sistema. |
| Visualização padrão | — | Restaura a aparência habitual do site e apaga a escolha salva. |

## Preferências do dispositivo têm prioridade

O painel respeita as preferências já definidas no dispositivo:

- Cada nível de ampliação multiplica o tamanho do texto definido no navegador.
- Com um tema de contraste do Windows (`forced-colors`), o grupo Cor fica desativado e informa que o sistema controla as cores.
- A opção de movimento que segue o sistema indica quando o dispositivo já está configurado para reduzir o movimento.

## Aplicar preferências sem o painel

O Core aplica as preferências em todas as páginas, inclusive nas que não contêm o painel. O site também pode definir um esquema com um atributo em `<html>` ou por meio de [`SF.displaySettings`](/pt-br/guide/functions/person/display-settings/).

## Alcance do painel

A leitura em voz alta fica a cargo das tecnologias assistivas. O painel não inclui fonte específica para dislexia, régua de leitura ou perfis por condição de saúde. A eficácia desses recursos não foi comprovada ou o sistema operacional os oferece de forma mais eficaz. A conformidade do site exige uma avaliação própria. Consulte [Normas e declarações de conformidade](/pt-br/guide/accessibility/standards/).

## Acessibilidade

- O controle que abre o painel é um botão nativo com `aria-expanded`. Escape fecha o painel e devolve o foco ao botão.
- O painel forma um grupo com o nome definido em `label`. Cada configuração é um grupo de botões com `aria-pressed`, dos quais um está pressionado.
- Ao reduzir ou aumentar o tamanho do texto, o novo valor é anunciado sem interromper a fala do leitor de tela.
