---
title: "Contraste"
description: "Use as relações de contraste medidas para garantir a legibilidade do texto e a visibilidade das bordas dos controles e dos indicadores de foco."
---

# Contraste

O contraste facilita a leitura do texto e a identificação dos controles. Os testes de contrato do framework verificam se os pares de cores atingem os limites mensuráveis das WCAG.

## Limites de contraste

| Elemento | Limite | Critério |
|:---|:---|:---|
| Texto para leitura | 4.5:1 | WCAG 1.4.3 |
| Controle limites, ícone significativo ou indicador de foco | 3:1 | WCAG 1.4.11 |
| Borda de região ou divisória | Sem limite definido | Separação decorativa |
| Elemento desabilitado | Sem limite definido | Ainda deve ser notável. Veja [Estado desabilitado](/pt-br/guide/colour/colour-roles/#estado-desabilitado). |

## Contraste dos papéis neutros

Estas razões são calculadas a partir das cores primitivas no fundo do `--sf-surface-page`:

| Papel | Claro | Escuro | Finalidade |
|:---|---:|---:|:---|
| `--sf-on-surface` | 17.2:1 | 14.7:1 | Texto principal |
| `--sf-on-surface-variant` | 6.5:1 | 5.9:1 | Texto secundário |
| `--sf-on-surface-muted` | 3.2:1 | 2.9:1 | Apenas para conteúdo decorativo ou desabilitado |
| `--sf-outline` | 3.1:1 | 4.1:1 | Contorno do controle |
| `--sf-outline-variant` | 1.3:1 | 1.9:1 | Borda da região |
| `--sf-outline-disabled` | 1.9:1 | 2.3:1 | Contorno do controle desabilitado |

**As bordas dos controles ficam próximas do limite mínimo.** Uma borda sólida com contraste de 4,5:1 ou 6:1 fica muito marcada. Uma divisória de região com 1,3:1 dificulta encontrar um campo, sobretudo em telas sensíveis ao toque. Por isso, a borda dos controles usa 3,1:1 no tema claro e 4,1:1 no escuro.

**O texto secundário de um painel elevado acompanha a elevação.** No tema escuro, as superfícies mais altas são mais claras. Uma cor única para texto secundário pode ficar abaixo de 4,5:1. Cada elevação acima da página tem um papel próprio: `--sf-on-surface-card-variant`, `--sf-on-surface-raised-variant`, `--sf-on-surface-popup-variant` ou `--sf-on-surface-popup-nested-variant`. Classes de fundo como `bg-surface-popup` aplicam automaticamente o papel correspondente. Veja [Superfícies e sombras](/pt-br/guide/colour/elevation/).

**O texto secundário sobre um contêiner também tem papel próprio.** A camada translúcida `--sf-surface-container` escurece o fundo no tema claro e o clareia no tema escuro. Com `--sf-on-surface-variant` nesse contêiner, o contraste no tema escuro chega a apenas 4:1 sobre a página e 3,5:1 sobre uma região. No tema claro, chega a 4,3:1 sobre `--sf-surface-3`. Use `--sf-on-surface-container-variant` (`neutral-35` no tema claro e `neutral-85` no escuro). Essa combinação mantém pelo menos 4,5:1 em contêineres sobre fundos que vão da página até `--sf-surface-3`:

| Superfície sob o contêiner | Claro | Escuro |
|:---|---:|---:|
| Página (`--sf-surface-page`) | 6.4:1 | 8.6:1 |
| Região (`--sf-surface-area`) | 6.2:1 | 7.6:1 |
| `--sf-surface-2` (cartão no tema escuro) | 5.7:1 | 6.6:1 |
| `--sf-surface-3` (superfície elevada no tema escuro) | 5.1:1 | 5.7:1 |

Os componentes cujo conteúdo tem um contêiner como fundo, bem como o utilitário `bg-surface-container`, substituem automaticamente `--sf-on-surface-variant` pelo papel do contêiner. As trilhas de progresso e dos controles deslizantes não contêm texto e preservam o papel existente. Veja [Superfícies e seu conteúdo](/pt-br/guide/colour/colour-roles/#superfícies-e-seu-conteúdo).

## Como verificar o contraste

Os seguintes testes de contrato cobrem estes limiares:

- `control-boundary` calcula o contraste da borda do controle a partir das cores primitivas.
- `elevation-text` verifica contraste de texto em cada elevação e em `--sf-surface-container`.
- `muted-role` e `icon-colour-roles` mantêm papéis de baixo contraste longe do conteúdo que as pessoas precisam ler.

Esses testes fazem parte do código-fonte do framework. Ao personalizar a paleta do projeto, verifique os mesmos pares de cores de primeiro plano e fundo com uma ferramenta de contraste WCAG. Os pares e limites estão em [Contraste em uma paleta personalizada](/pt-br/guide/colour/palettes/#contraste-em-uma-paleta-personalizada).

## Veja também

- [Bordas](/pt-br/guide/colour/colour-roles/#bordas) — papéis das bordas.
- [Três famílias](/pt-br/guide/colour/transparency/#três-famílias) — passos de opacidade do traço.
- [Superfícies e sombras](/pt-br/guide/colour/elevation/) — elevação e texto secundário.
- [Princípios de qualidade do framework](/pt-br/guide/standards/quality-principles/) e [Verificações do framework](/pt-br/guide/standards/framework-checks/) — padrões e testes.
