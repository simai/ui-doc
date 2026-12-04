---
title: "Comportamento da rolagem"
description: "Ative ou desative a rolagem suave para links com âncoras e rolagens acionadas por código."
---

# Comportamento da rolagem

`scroll-smooth` e `scroll-auto` definem o `scroll-behavior`, que controla se um salto de âncora ou script rola uma área suavemente ou a move imediatamente. Os estilos base do Framework permitem um rolagem suave em cada elemento, por isso o `scroll-auto` é útil quando você precisa desligá-lo.

## Exemplo

Clique no botão . Baixe 75% em ambas as áreas. O script rola cada área pela mesma quantidade e o contador mostra quanto tempo leva.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="Deslocamento instantâneo e suave"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Quando desligar o rolagem suave

O desloque suave ajuda os leitores a seguir uma tabela de conteúdos para o seu destino. O desloque instantâneo funciona bem quando os scripts frequentemente reposicionam uma área, como um chat após sua última mensagem, um registro ou uma tabela longa com links para linhas específicas.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- lista que o script mantém rolada até o final -->
</div>
```

### Página inteira

Para os links de ancoragem dentro de uma página, aplique a classe ao elemento raiz:

```html
<html class="scroll-auto">
```

O `scroll-smooth` restaura o rolagem suave onde uma regra anterior a desativa.

## Limitações

- A classe não afeta o rolagem com uma roda, teclado ou gesto. O navegador e o sistema operacional controlam a suavidade com que se sentem essas interações.
- Se um script especificar `behavior` em `scrollTo` ou `scrollIntoView`, essa configuração tem prioridade sobre a classe.
- O Framework não desativa automaticamente o desenrolar suave para a preferência reduzida de movimento do sistema (`prefers-reduced-motion`). Defina o `scroll-behavior: auto` na consulta de mídia do projeto `prefers-reduced-motion: reduce` para esses usuários.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Comportamento no limite da rolagem](/pt-br/utilities/overscroll/overscroll-behavior/)
- [Margem de rolagem](/pt-br/utilities/overscroll/scroll-margin/)
