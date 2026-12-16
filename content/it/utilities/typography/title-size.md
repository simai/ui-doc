---
title: "Dimensione dei titoli"
description: "Applica a qualsiasi elemento la dimensione dei titoli con un’altezza di riga compatta."
---

# Dimensione dei titoli

Le classi da `title-1` a `title-12` impostano la dimensione del carattere dello stesso livello di `text-*`, ma con un’altezza di riga più stretta per i titoli grandi su più righe. I livelli da `title-7` a `title-12` sono più grandi di `h1` e sono destinati a banner e sezioni iniziali. Solo le classi da `sf-h-1` a `sf-h-6` applicano lo stile completo del titolo: dimensione, famiglia, peso e margini.

## Esempio

### Scala

L’etichetta a sinistra indica la classe dell’esempio.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### Confronto con le dimensioni del testo

Il carattere ha la stessa dimensione nei due esempi. Con `title-5` le righe sono più vicine.

:::example {id="utilities/typography/title-size-compare" label="text-5 e title-5"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4); a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-title--height-1` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-b8)` |
| `--sf-text--size-2` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-c0)` |
| `--sf-title--height-2` | `var(--sf-b8); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-text--size-3` | `var(--sf-b8); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); a partire dalla larghezza lg: var(--sf-c4)` |
| `--sf-text--size-4` | `var(--sf-c0); a partire dalla larghezza lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c6)` |
| `--sf-text--size-5` | `var(--sf-c1); a partire dalla larghezza lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); a partire dalla larghezza lg: var(--sf-c8)` |
| `--sf-text--size-6` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-text--size-7` | `var(--sf-c4); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-text--size-8` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); a partire dalla larghezza lg: var(--sf-d4)` |
| `--sf-text--size-9` | `var(--sf-c8); a partire dalla larghezza lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d6)` |
| `--sf-text--size-10` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-d9)` |
| `--sf-text--size-11` | `var(--sf-d1); a partire dalla larghezza lg: var(--sf-d8)` |
| `--sf-title--height-11` | `var(--sf-d3); a partire dalla larghezza lg: var(--sf-e0)` |
| `--sf-text--size-12` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); a partire dalla larghezza lg: var(--sf-e2)` |

## Utilizzo

Gli elementi da `h1` a `h6` hanno già una dimensione predefinita: `h1` corrisponde a `title-6`, `h2` a `title-5`, `h3` a `title-3`, `h4` a `title-2` e sia `h5` sia `h6` a `title-1` ([Scala dei titoli](/it/guide/size-and-type/typography/#scala-dei-titoli)). Scegli il livello del titolo in base alla struttura del documento. Per dare a un elemento lo stile completo di un titolo di un altro livello usa le classi da `sf-h-1` a `sf-h-6`. `title-*` modifica soltanto dimensione e altezza di riga, per esempio per un grande titolo in un banner:

```html
<h2 class="title-8 weight-bold">Titolo della sezione nella pagina di presentazione</h2>
<p class="sf-h-3">Didascalia con l’aspetto di un titolo di terzo livello</p>
```

Per i livelli da `h1` a `h6`, i token `--sf-heading-{N}--size` e `--sf-heading-{N}--height` controllano dimensione e altezza di riga. Ridefiniscili nel tema per modificare i titoli in tutto il progetto. Le classi di base da `sf-h-1` a `sf-h-6` applicano l’aspetto completo del rispettivo livello, inclusi dimensione, famiglia di caratteri, peso e margini.

## Limitazioni

- Le classi modificano solo l’aspetto. Gli screen reader identificano i titoli dai tag da `h1` a `h6`.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Dimensione del testo](/it/utilities/typography/text-size/)
- [Altezza di riga](/it/utilities/typography/line-height/)
- [Tipografia](/it/guide/size-and-type/typography/)
