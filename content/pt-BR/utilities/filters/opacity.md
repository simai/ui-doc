---
title: "Opacidade"
description: "Faça um elemento inteiro translúcido, incluindo o seu conteúdo."
---

# Opacidade

As classes `opacity-*` definem a opacidade para todo o elemento: fundo, texto, borda e descendentes. Use-as para silenciar um elemento ou revelá-lo no paira.

## Exemplo

### Escala

Cada passo numérico representa dez pontos percentuais de opacidade. O `opacity-3` dá 30% de opacidade e o `opacity-full` dá 100%.

:::example {id="utilities/filters/opacity" label="Níveis de opacidade"}
:::

### No pairamento

Passe sobre o botão para torná-lo opaco.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:opacity-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Como usar

### Escala

| Classe | Toque | Nível de opacidade |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### Opacidade do elemento ou opacidade da cor

O `opacity-*` torna todo o conteúdo translúcido, incluindo texto. Para um fundo translúcido com texto opaco e de alto contraste, use um papel de fundo translúcido (`bg-*-state-*` ou `bg-*-container`).

```html
<button class="opacity-6 hover:opacity-full transition" type="button">Saiba mais</button>
```

## Limitações

- Mesmo no `opacity-0`, o elemento ocupa espaço, responde aos cliques, pode receber foco e é acessível aos leitores de tela. Adicione o [`pointer-events-none`](/pt-br/utilities/forms/pointer-events/) para ignorar a entrada do ponteiro. Para esconder completamente o elemento, remova-o do layout e da árvore de acessibilidade.
- O texto perde contraste em um elemento translúcido. Verifique-o tanto nos temas claros como escuros.
- Um valor abaixo do `1` cria um contexto de empilhamento.

## Veja também

- [Opacidade do elemento](/pt-br/utilities/filters/filter-opacity/)
- [Opacidade](/pt-br/guide/colour/transparency/)
- [Modo de mesclagem](/pt-br/utilities/filters/mix-blend-mode/)
