---
title: "Rientro del testo"
description: "Imposta il rientro della prima riga di un paragrafo secondo la scala delle spaziature."
---

# Rientro del testo

Le classi `indent-*` rientrano la prima riga di un paragrafo. Usale in testi continui, come articoli, contratti o libri, dove i paragrafi sono separati dal rientro anziché da spazio verticale.

## Esempio

L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2); a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d0)` |

## Utilizzo

I livelli seguono la scala delle spaziature `--sf-space-*`, la stessa di margini e spaziature interne. `indent-0` annulla il rientro, per esempio nel primo paragrafo dopo un titolo.

```html
<article>
  <p class="indent-0">Primo paragrafo senza rientro.</p>
  <p class="indent-3">Paragrafo successivo con rientro della prima riga.</p>
</article>
```

## Limitazioni

- `indent-2` e `indent-3` producono lo stesso rientro perché i token `--sf-space-2` e `--sf-space-3` hanno lo stesso valore.
- Il rientro parte dall’inizio logico della riga: a destra nei documenti con scrittura da destra a sinistra.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Margini](/it/utilities/indents/margin/)
