---
title: "Famiglia di caratteri"
description: "Sceglie una famiglia di caratteri senza grazie, con grazie o a larghezza fissa."
---

# Famiglia di caratteri

Le classi `sans`, `serif` e `mono` impostano la famiglia di caratteri tramite i token del tema. Usa `mono` per codice, identificatori e numeri da confrontare cifra per cifra. Usa `serif` per dare al testo un aspetto editoriale.

## Esempio

L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace` |

## Utilizzo

Ogni classe legge un token: `--sf-sans`, `--sf-serif` o `--sf-mono`. Il token contiene un elenco di caratteri. Il browser usa il primo disponibile.

```html
<p>Comando di build: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">Una citazione in caratteri con grazie.</blockquote>
```

Per usare il carattere del marchio in tutti questi contesti, ridefinisci il token nel tema del progetto:

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## Limitazioni

- Il carattere principale della pagina dipende dal tema (`--sf-text--family`). La classe `sans` usa una famiglia di sistema: `sans` può quindi apparire diverso dal resto del testo.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Tipografia](/it/guide/size-and-type/typography/)
- [Tutti i token](/it/guide/colour/all-tokens/)
