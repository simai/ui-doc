---
title: "Indice della pagina"
description: "Classe in dismissione, supportata fino al 1º gennaio 2027. Per l’indice della pagina usa sf-contents."
profile: reference
---

# Indice della pagina

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

`sf-outline` è in dismissione in SIMAI Framework perché il nome coincide con quello del ruolo cromatico `--sf-outline`. Le classi mantengono l’aspetto attuale fino al 1º gennaio 2027 e il primo utilizzo su ogni pagina viene registrato in `SF.deprecations`. Per l’indice usa il componente [Indice della pagina](/it/smart/navigation/contents/) `<sf-contents>`, che evidenzia automaticamente la sezione corrente durante lo scorrimento.

| Prima | Ora |
| :--- | :--- |
| `nav.sf-outline` con gli elenchi `sf-outline__list` | `<sf-contents>` |

Il markup seguente descrive le pagine che usano ancora il componente precedente.

## Esempio

:::example {id="components/outline/overview" label="Indice della pagina"}
:::

## Markup

L’esempio usa `nav.sf-outline`, che contiene un elenco `ul.sf-outline__list` con elementi `li` e link `sf-outline__link`. Per aggiungere un livello rientrato, inserisci un altro `ul.sf-outline__list` all’interno di `li`.

- Usa un `<nav>` con un nome accessibile per distinguere l’indice dalla navigazione principale del sito.
- Fai coincidere il livello dell’elenco con quello del titolo: `h2` è il primo livello, `h3` quello annidato. Mantieni tutti i livelli intermedi anche quando vuoi aumentare il rientro.
- Il link punta all’`id` del titolo, ad esempio `href="#install"`.
- Il componente funziona senza JavaScript. L’applicazione contrassegna la sezione corrente.

## Stati

### Sezione corrente

Il link con `aria-current="location"` riceve il riempimento `--sf-primary-container-active` e il colore del testo `--sf-on-primary-container`, senza barra all’inizio della riga. Assegna l’attributo solo al link della sezione visibile. `data-sf-outline-active` produce lo stesso aspetto, ma il lettore di schermo non lo annuncia.

:::example {id="components/outline/state-current" label="Link standard e link alla sezione corrente"}
:::

### Focus

Con Tab il link mostra l’anello di focus tramite `:focus-visible`. La classe `focus-visible` dell’esempio applica lo stesso stile di `:focus-visible`.

:::example {id="components/outline/state-focus" label="Link con focus"}
:::

## Accessibilità

- `nav` con `aria-label` («Indice della pagina») distingue l’indice dalle altre aree di navigazione.
- Usa `aria-current="location"` per la sezione corrente, così anche il lettore di schermo la identifica.
- Mantieni i link nello stesso ordine dei titoli della pagina.
- Il livello annidato ha un rientro all’inizio logico della riga. Nelle scritture da destra a sinistra il rientro cambia lato.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Parti | `sf-outline__link`, `sf-outline__list` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-outline`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## Vedi anche

- [Barra di scorrimento](/it/components/tools/scrollbar/)
- [Indice della pagina `<sf-contents>`](/it/smart/navigation/contents/)
