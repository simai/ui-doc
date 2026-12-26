---
title: "Valori della spaziatura"
description: "I valori mobili e desktop di ogni livello --sf-space-*, espressi in primitive della scala e in pixel."
---

# Valori della spaziatura

La scala delle spaziature è adattiva. Uno stesso livello può avere un valore inferiore su uno schermo stretto rispetto a uno largo. Tutti i valori provengono dalla [scala delle primitive dimensionali](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive).

Su desktop il livello `1` coincide con il corpo del testo principale: entrambi misurano 16 px. Su mobile la spaziatura è di 12 px e il corpo del testo è di 14 px. I livelli inferiori sono indicati con frazioni, quelli superiori con numeri interi.

## Quando consultare la tabella

Usa la tabella per conoscere la distanza prodotta da un livello o per trovare il livello corrispondente a una misura del progetto grafico.

## Esempio

`--sf-space-1` vale 12 pixel su uno schermo stretto e 16 su uno largo. I due valori corrispondono rispettivamente alle primitive `b2` e `b6` della stessa scala.

```css
.card {
    padding: var(--sf-space-1);
}
```

## Tabella dei valori

I valori in pixel presuppongono `1rem = 16px`. Il passaggio tra le due coppie di colonne avviene al breakpoint `lg` (60rem).

| Livello | Sotto `lg` | | Da `lg` in su | |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## Errori da evitare

Nei fogli di stile usa il token del livello. I valori fissi in pixel non si adattano al variare della larghezza dello schermo. Una scala numerica aggiuntiva richiederebbe di mantenere sincronizzate due scale di spaziatura.
