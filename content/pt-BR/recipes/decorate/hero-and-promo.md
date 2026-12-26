---
title: "Destaque inicial e faixa promocional"
description: "Apresente o site e a ação principal na primeira dobra, inclua uma faixa de oferta na página e mantenha o texto sobre fotos legível."
---

# Destaque inicial e faixa promocional

Na primeira dobra, mostre o que o site oferece e como começar. Use um título grande, uma ideia, dois botões e um padrão de fundo discreto. Mais abaixo, uma única faixa pode destacar uma oferta. Reserve esse tratamento visual para o site. Em formulários e painéis administrativos, prefira os componentes sóbrios da interface.

## Exemplo

Experimente a abertura da página inicial de simai.io e a faixa logo abaixo. Ative “Estilo sóbrio”: o padrão de fundo e o gradiente no texto desaparecem, mas o título e os botões continuam visíveis. Feche a faixa pelo botão em forma de X.

:::example {id="recipes/hero-and-promo/overview" label="Página inicial de simai.io" preview=sandbox log_console=true log_open=false}
:::

## Quando usar

| Situação | Solução |
|:---|:---|
| Página inicial ou página de apresentação de um produto | Destaque inicial com título `.title-9` |
| Login, cadastro ou página interna | Destaque mais baixo, com título `.title-7` |
| Uma oferta na página ou no painel administrativo | Faixa com fundo tonal, ícone, texto, botão de ação e botão de fechar |
| Texto que acompanha uma foto | Legenda abaixo da imagem. Sobre a foto, use um degradê discreto na parte inferior ou uma placa de fundo |
| Painéis administrativos, tabelas e formulários | Em vez do destaque promocional, use um [alerta](/pt-br/smart/feedback/alert/) com `status="info"` |

## Variações

### Login e páginas internas

Reduza a altura do destaque e use um título dois níveis menor, `.title-7`.

:::example {id="recipes/hero-and-promo/variants" label="Login no Larena" preview=sandbox}
:::

### Texto sobre a imagem

Por padrão, coloque a legenda abaixo da imagem. Caso o texto precise ficar sobre a foto, escureça suavemente a parte inferior. Em uma foto com muitos detalhes e uma legenda longa, use uma placa de fundo.

:::example {id="recipes/hero-and-promo/variants-2" label="Legenda e texto sobre a foto" preview=sandbox}
:::

## Estados

:::example {id="recipes/hero-and-promo/states" label="Estados" preview=sandbox}
:::

## No celular

Abra o primeiro exemplo na largura de um celular. O título `.title-9` assume o tamanho previsto para a tela estreita, e os botões ficam empilhados e ocupam toda a largura. Na faixa, o botão de ação passa para baixo do texto e o de fechar permanece no canto.

## Densidade

Em sites, o destaque inicial usa a densidade padrão. A faixa também pode aparecer no painel compacto do Larena; nesse caso, use texto menor e reduza em um nível os botões de ação e de fechar.

:::example {id="recipes/hero-and-promo/density" label="Densidades padrão e compacta" preview=sandbox}
:::

## Redação

- Acima do título, indique o produto ou a seção, por exemplo, “SIMAI Framework 5” ou “Larena”.
- Expresse um benefício no título, como “Sites e painéis administrativos com a mesma base”. Aplique o gradiente a apenas uma a três palavras.
- Abaixo do título, use uma frase para explicar o benefício com mais detalhes.
- Nomeie os botões pela ação ou pelo destino: “Começar”, “Documentação”.
- Na faixa, apresente uma oferta e uma ação: “Conecte seu domínio”, “Conectar”. Dê ao botão de fechar o nome acessível “Ocultar oferta”.

## Componentes

| Parte | Recurso | Configuração |
|:---|:---|:---|
| Padrão de pontos | Estilo da página | Espaçamento `--sf-space-1`; cor primária no nível de opacidade 24 (32 no tema escuro). Os pontos desaparecem gradualmente no centro e sob o texto |
| Texto acima do título | Texto | Corpo pequeno, cor primária, peso médio |
| Título | `h1` com [utilitário de tamanho de texto](/pt-br/utilities/) | `.title-9` na página inicial e na página do produto; `.title-7` no login e nas páginas internas. O tamanho diminui no celular. Use `text-wrap: balance` |
| Gradiente nas palavras | Estilo da página | Da cor primária ao violeta, no tom 50 (80 no tema escuro). Ative apenas com `data-sf-style="expressive"` |
| Estilo do destaque | `data-sf-style` na seção | `expressive` inclui o padrão e o gradiente; `strict` os remove, como no painel administrativo |
| Botões | [Botão](/pt-br/smart/actions/buttons/) | Principal preenchido, secundário com `appearance="outline"`, espaçamento de 8 |
| Faixa de oferta | Superfície `primary-container`, [botão](/pt-br/smart/actions/buttons/) e [botão de fechar](/pt-br/smart/actions/close/) | Uma oferta e uma ação; o botão de fechar oculta a faixa |
| Texto sobre a foto | [Utilitário de gradiente](/pt-br/utilities/background/gradient/) | `gradient-scrim` para o degradê inferior ou `gradient-scrim gradient-scrim-plate` para a placa. O texto fica branco automaticamente |

## Acessibilidade

Percurso pelo teclado:

1. O título do destaque é o `h1` da página, acessível pelo atalho de títulos do leitor de tela. Marque o padrão de fundo com `aria-hidden`.
2. A tecla Tab percorre “Começar”, “Documentação”, “Conectar” e o botão de fechar.
3. Ao fechar a faixa, transfira o foco para o título.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Título | “Sites e painéis administrativos com a mesma base, título de nível 1” | `h1`; o gradiente não altera o texto |
| Faixa | Região “Oferta” | `aria-label` no `aside` |
| Botão de fechar | “Ocultar oferta” | `aria-label` |
| Foto | “Floresta de pinheiros junto às colinas” | `role="img"` e `aria-label` |

## Boas práticas

:::example {id="recipes/hero-and-promo/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Use uma faixa por página.** Três faixas seguidas parecem anúncios e podem passar despercebidas.
- **Prefira a legenda abaixo da imagem.** Se precisar sobrepor texto à foto, escureça a área atrás dele.
- **Mantenha o painel administrativo sóbrio.** Reserve padrões e gradientes para o site.

## Bloco para IA

```html
<!-- Receita SIMAI Framework “Destaque inicial e faixa promocional”, versão ui-1ed6b6c9a040.
1. Use h1 com class="title-9" na página inicial e nas páginas de apresentação ou class="title-7" no login, no cadastro e nas páginas internas. Aplique text-wrap: balance.
2. Acima do título, identifique o produto. Abaixo, acrescente uma frase e dois botões sf-button: um preenchido e outro com appearance="outline", separados por gap-1/3. No celular, empilhe-os e use toda a largura.
3. Defina data-sf-style="expressive" ou "strict" na seção. Somente no modo expressive, use o padrão de pontos e um gradiente em uma a três palavras, com --sf-space-1, a escala de opacidade e os tons da paleta. Oculte o padrão dos leitores de tela com aria-hidden. Evite esse tratamento no painel administrativo.
4. Use apenas uma faixa por página: aside com aria-label="Oferta", fundo primary-container e texto on-primary-container, ícone, texto, sf-button size="1/2" e sf-button-close aria-label="Ocultar oferta". Ao fechar, leve o foco ao título.
5. Coloque a legenda abaixo da foto. Para sobrepor texto branco, use class="gradient-scrim" (degradê inferior) ou "gradient-scrim gradient-scrim-plate" (placa de fundo).
6. Nos exemplos, use ilustrações planas e reserve a proporção 16:9 sobre surface-container durante o carregamento. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">Sites e painéis administrativos <span class="hero-accent">com a mesma base</span></h1>
    <p class="hero-lead">Componentes, temas e receitas para sites Larena, portais e documentação.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="Começar" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="Documentação" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="Oferta">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">Conecte seu domínio</p><p class="m-0 text-1/2">Grátis no plano Empresarial.</p></div>
  <sf-button size="1/2" text="Conectar" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="Ocultar oferta"></sf-button-close>
</aside>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| simai.io | Página inicial e páginas de produtos |
| Sites em Larena | Página inicial, páginas de apresentação e login |
| Painel administrativo do Larena | Faixa “Conecte seu domínio” |

## Observações

O padrão de pontos discretos usa valores do sistema de design e é aplicado pelo estilo da página, como no exemplo.

## Veja também

- [Botão](/pt-br/smart/actions/buttons/) — ações principal e secundária
- [Alerta](/pt-br/smart/feedback/alert/) — alternativa à promoção no painel administrativo
- [Cartão](/pt-br/components/content/card/) — outras ofertas da seção
