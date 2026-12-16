---
title: "Transparência"
description: "Escolha os níveis de opacidade de estados de interação, fundos de contêineres e traços para superfícies claras e escuras."
---

# Transparência

A transparência permite que a cor de uma sobreposição se adapte à superfície por baixo dela. O framework usa uma única escala de opacidade para estados de interação, preenchimentos de contêineres e bordas sobre fundos diferentes.

## Por que usar cores translúcidas?

Um fundo de status, uma linha sob o ponteiro, a borda de um campo e um rótulo desabilitado deixam transparecer a superfície em graus diferentes.

**Um papel translúcido se adapta ao fundo.** Um campo preenchido continua distinguível sobre uma página branca, uma região cinza ou um painel elevado. Um cinza opaco escolhido para um desses fundos pode desaparecer ou se destacar demais sobre outro.

Por isso, o framework usa cores translúcidas em estados, contêineres e bordas. O texto principal é opaco.

## Uma escala única

O número no token de transparência indica a porcentagem de **opacidade**. Por exemplo, `--sf-primary-50--alfa-12` representa o tom primário 50 com 12% de opacidade.

A escala tem **onze níveis: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64 e 80**. O contrato `alpha-scale` rejeita níveis fora desse conjunto e primitivas cuja opacidade difere da indicada no nome.

Até 32, os níveis avançam de quatro em quatro pontos percentuais. Nessa faixa, uma pequena mudança já altera perceptivelmente a intensidade da cor. Os três níveis maiores diferenciam o destaque do traço.

## Três famílias

Escolha uma família de acordo com o que a cor precisa comunicar.

**Camadas de estado: 4, 8 e 12.** Estas mostram como uma superfície responde à interação.

| Estado | Nível | Papel |
|:---|:---|:---|
| Sob o ponteiro | 4 | `--sf-{role}-state-hover` |
| Selecionado | 8 | `--sf-{role}-state-select` |
| Pressionado | 12 | `--sf-{role}-state-active` |

A opacidade é a mesma nos dois temas. O tom passa de 50 no tema claro para 90 no escuro.

**Preenchimentos de 12 a 32.** Colorem o contêiner com a cor do seu papel e distinguem os estados.

| Estado | Claro | Escuro | Papel |
|:---|:---|:---|:---|
| Contêiner | 12 | 24 | `--sf-{role}-container` |
| Contêiner sob o ponteiro | 16 | 28 | `--sf-{role}-container-hover` |
| Contêiner pressionado | 20 | 32 | `--sf-{role}-container-active` |

Duas regras determinam estas etapas:

- **Adicione quatro pontos percentuais** em cada estado sucessivo.
- **No tema escuro, acrescente doze pontos percentuais** ao valor do mesmo estado no tema claro. A cor translúcida aparece menos sobre uma superfície escura. O aumento compensa essa diferença.

Use estas regras para obter os passos de preenchimento para um novo papel.

**Ataques: 48, 64 e 80.** Estes são para marcas que as pessoas precisam ler ou localizar.

| Finalidade | Claro | Escuro | Papel |
|:---|:---|:---|:---|
| Contorno do controle | 80 | 48 | `--sf-outline` |
| Texto e ícones desativados | 80 | 48 | `--sf-on-surface-disabled` |
| Contorno do controle desabilitado | 48 | 48 | `--sf-outline-disabled` |

Escolha a opacidade do traço **medindo o contraste** em relação à superfície. Veja [Contraste](/pt-br/guide/colour/contrast/). Por exemplo, `--sf-neutral-50` opaco sobre branco oferece 4,47:1. Com 80% de opacidade, a linha fica mais discreta e ainda atinge 3,1:1. No tema escuro, o tom 90 com 48% de opacidade gera uma borda com contraste de 4,1:1 sobre a página.

## Superfícies neutras

Superfícies neutras translúcidas usam `neutral-50` no tema claro e `neutral-90` no escuro. A primeira cor acrescenta cinza à superfície, e a segunda, um tom quase branco. Ambas colorem o fundo discretamente, por isso os níveis de opacidade podem permanecer iguais nos dois temas:

| Finalidade | Nível | Papel |
|:---|:---|:---|
| Sob o ponteiro | 4 | `--sf-surface-state-hover` |
| Selecionado | 8 | `--sf-surface-state-select` |
| Pressionado | 12 | `--sf-surface-state-active` |
| Contêiner | 16 | `--sf-surface-container` |
| Contêiner sob o ponteiro | 20 | `--sf-surface-container-hover` |
| Contêiner pressionado | 24 | `--sf-surface-container-active` |
| Sobreposição mais intensa sobre a superfície | 32 | `--sf-surface-container-strong` |

Cada papel tem seu nível. Os contêineres começam em 16 para se distinguirem das superfícies pressionadas, que usam 12. A sobreposição forte cobre a página inteira e por isso fica acima do maior nível de preenchimento de um contêiner, que ocupa apenas parte da página.

O **véu**, `--sf-surface-veil`, é um caso à parte. Usa preto puro no tema claro e branco no escuro, ambos com 8% de opacidade, para atenuar o conteúdo por baixo. Diálogos e gavetas usam um **fundo de proteção**, `--sf-scrim-color`, preto com 64% de opacidade nos dois temas. Veja [Fundos escurecidos e efeito de vidro](/pt-br/guide/colour/surfaces/#fundos-escurecidos-e-efeito-de-vidro).

A borda de região, `--sf-outline-variant`, tem 24% de opacidade nos dois temas.

## Valores alfa neutros

Para aplicar uma sobreposição neutra sem papel semântico, use `--sf-alpha-*`. Cada nível usa `--sf-alpha-base`, que passa de preto no tema claro para branco no escuro. O exemplo aplica uma cor discreta a um painel:

```css
.project-panel {
  background-color: var(--sf-alpha-4);
}
```

O nível controla o contraste entre o painel e o fundo, permitindo usar a mesma declaração nos dois temas. Somente os níveis usados são declarados: **4, 8, 12 e 16**. Para um estado, contêiner ou limite com finalidade específica, use o papel correspondente.

## Escolher um nível para um novo papel

1. Identifique a finalidade: indicar interação, preencher o contêiner ou desenhar um traço legível.
2. Escolha o nível dessa família. Nas camadas de estado, use a mesma opacidade nos dois temas. Em um contêiner colorido, acrescente doze pontos percentuais ao valor do tema claro ao passar para o escuro.
3. Para um traço, meça o contraste com a superfície e verifique o limiar.
4. Se faltar a combinação de tom e opacidade necessária, adicione uma primitiva com um nível da escala.

## Erros comuns

- **Reduzir a opacidade de texto secundário comum ou ícones.** A marca translúcida deixa o fundo transparecer e pode parecer desabilitada. Use o papel opaco `--sf-on-surface-variant` no conteúdo secundário. Reserve `--sf-on-surface-disabled` translúcido para conteúdo desabilitado.
- **Sobrepor dois papéis translúcidos para produzir um terceiro tom.** O resultado não tem papel nomeado nem verificação de contraste definida.
- **Compartilhar um papel entre bordas e texto.** O tema precisa poder alterar a cor das bordas sem comprometer a leitura do conteúdo.

## Veja também

- [Regra de nomenclatura das primitivas](/pt-br/guide/colour/palettes/#regra-de-nomenclatura-das-primitivas) — nomes de primitivos translúcidos.
- [Papéis de cor](/pt-br/guide/colour/colour-roles/) — papéis construídos nos passos de opacidade.
- [Contraste](/pt-br/guide/colour/contrast/) — limiares de contraste para traços.
- [Verificações](/pt-br/guide/colour/themes/#verificações) — o contrato `alpha-scale`.
