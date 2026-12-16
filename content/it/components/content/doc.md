---
title: "Documento"
description: "Organizza esempi, codice sorgente e paragrafi introduttivi nelle pagine di documentazione tecnica."
profile: reference
---

# Documento

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Il componente definisce le aree di una documentazione tecnica: anteprima di un esempio, codice sorgente sottostante, paragrafo introduttivo e sfondi che mostrano la trasparenza. Usalo nelle pagine di documentazione o nei cataloghi di componenti. Per rappresentare un documento nell’interfaccia di un’applicazione, usa le normali superfici e i componenti per le azioni.

## Esempio

:::example {id="components/doc/overview" label="Zona di esempio"}
:::

## Markup

L’esempio mostra il markup minimo, con il contenuto di esempio in `sf-doc-example`. Ogni elemento usa una classe indipendente.

- `sf-doc-example` definisce l’area di esempio con sfondo, bordo, angoli arrotondati e spaziatura interna. Se è preceduta da altri contenuti, riceve anche un margine superiore.
- `sf-doc-pair` raggruppa l’esempio e il codice sorgente e li mantiene entro la larghezza della colonna.
- `sf-doc-source` — blocco con codice sorgente sulla sua superficie con scorrimento.
- `sf-doc-lead` — paragrafo introduttivo.
- `sf-doc-checkerboard` e `sf-doc-stripes` — sfondi utili.
- `sf-doc-code` usa un carattere monospaziato per un frammento di codice in linea, senza il bordo, la spaziatura e la riduzione del corpo previsti per `code`.
- Il CSS distribuito include ancora i nomi precedenti `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue` e `.bg-checkered`. Per il nuovo markup usa le classi `sf-doc-*`.

Il componente usa [Highlight](/it/components/content/highlight/) per evidenziare il codice e [Clipboard](/it/components/actions/clipboard/) per copiarlo. Non richiede uno script proprio.

## Varianti

### Testo introduttivo

`sf-doc-lead` riempie il paragrafo con testo grande in un colore secondario: in questo modo si evidenzia l'obiettivo della sezione prima del contenuto dettagliato.

:::example {id="components/doc/lead" label="Paragrafo introduttivo"}
:::

### Risultato e codice sorgente

All’interno di `sf-doc-pair`, `<pre class="sf-doc-source">` segue `sf-doc-example`. Gli angoli inferiori dell’esempio e quelli superiori del blocco di codice diventano retti per unire visivamente le due parti.

:::example {id="components/doc/source-pair" label="Esempio e codice sorgente"}
:::

### Sfondo dell’area di esempio

`sf-doc-checkerboard` usa un motivo a scacchiera per rendere visibile la trasparenza di immagini e colori. `sf-doc-stripes` usa le righe per segnalare un’area funzionale o vuota. Entrambi i motivi sono gradienti sovrapposti alla superficie e restano leggibili nei due temi.

:::example {id="components/doc/patterns" label="Sfondi a scacchiera e a righe"}
:::

## Accessibilità

- Il componente controlla la presentazione. Il markup della pagina determina le intestazioni, le etichette e l’ordine di lettura.
- Il codice lungo scorre all’interno del blocco. Se la pagina presenta più esempi, identifica ciascuno con un titolo o un’etichetta visibile.
- Gli sfondi sono decorativi. Accompagna con testo ogni informazione che l’utente deve comprendere.
- In modalità a contrasto elevato, le aree e i fondi ricevono un bordo del colore del testo del sistema, mentre il motivo viene sostituito dal fondo del sistema.

## Classi

| Elemento | Classi |
| :--- | :--- |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-doc`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-doc-pattern-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-doc-stripes`: `var(--sf-surface-area)` | `background-image` |

## Vedi anche

- [Evidenziazione del codice](/it/components/content/highlight/)
- [Copia negli appunti ](/it/components/actions/clipboard/) 
