---
title: "Spazio tra elementi fratelli"
description: "Queste classi di spaziatura deprecate restano disponibili fino al 1º gennaio 2027. Nel nuovo markup usa le utilità gap."
---

# Spazio tra elementi fratelli

SIMAI Framework sta ritirando `space-x-*` e `space-y-*` (C212 (4)). Mantengono il comportamento attuale fino al 1º gennaio 2027. Il loader registra il primo utilizzo di ciascuna classe sulla pagina in `SF.deprecations`. Evitale nel nuovo markup.

Imposta `gap-x-N` o `gap-y-N` sul contenitore padre flex o grid per distanziare i suoi figli. Anche le classi `space-x-reverse` e `space-y-reverse` saranno ritirate nello stesso momento. Vedi [Spaziatura tra gli elementi](/it/utilities/grid-and-flexbox-utilities/gap/).

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|

Vedi [Nomi di classe precedenti](/it/guide/connection/updating/#nomi-precedenti-delle-classi) per i nomi precedenti e le loro sostituzioni.

Le [condizioni](/it/guide/utilities/conditions/) supportate sono i prefissi del viewport `sm:`, `md:`, `lg:`, `xl:` e `xxl:`, come in `sm:space-x-0`. Questa famiglia non prevede varianti di stato.

Le classi e le variabili provengono dal CSS di rilascio e vengono aggiornate con esso.

## Variabili

Queste classi leggono i token del tema. Cambiare un token influisce su tutte le classi, i componenti e i temi che lo usano. Imposta le personalizzazioni nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; da lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; da lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; da lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); da lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); da lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); da lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); da lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); da lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); da lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); da lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); da lg: var(--sf-e0)` |

Nei nomi delle variabili CSS, anteponi una barra inversa alla barra, come in `var(--sf-space-1\/4)`.
