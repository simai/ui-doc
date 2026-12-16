---
title: "Focus"
description: "L’indicatore di focus mostra su quale elemento si trova chi naviga con la tastiera."
---

# Focus

L’anello di focus indica l’elemento su cui si trova chi usa la tastiera. Il Framework lo definisce una volta per l’intero sistema: ha lo stesso aspetto in tutti i componenti e si personalizza in un solo punto.

## Un solo anello per tutto il sistema

Per chi non usa il mouse, il focus da tastiera è l’unico segnale visivo della posizione corrente. Tutti i componenti ricavano l’anello dalle stesse quattro variabili:

| Variabile | Valore | Motivo |
|:---|:---|:---|
| `--sf-focus--width` | 2 px | Soglia di area dell’indicatore prevista dalle WCAG 2.2. Un anello di 1 px non raggiunge l’area minima |
| `--sf-focus--style` | `solid` | Un anello semitrasparente dà un contrasto di 1,4:1 invece dei 3:1 richiesti |
| `--sf-focus--offset` | 1 px | Lo spazio lascia intravedere la superficie dietro il controllo e rende distinguibile l’anello |
| `--sf-focus--color` | Ruolo `--sf-focus` ([Ruoli di colore di servizio](/it/guide/colour/colour-roles/#ruoli-di-colore-di-servizio)) | Una sola modifica del ruolo cambia il colore in tutto il progetto |

Spessore e distanza usano pixel tramite `--sf-px`. Qualunque sia la dimensione del carattere radice, l’anello resta una linea continua di 2 px con uno spazio di 1 px.

L’esempio mostra come si compone l’anello. La regola globale del core lo disegna già sugli elementi che ricevono il focus da tastiera ([Casi particolari](#casi-particolari)). Aggiungi una regola a un controllo personalizzato solo per modificarne l’indicatore:

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

I valori derivano da misurazioni. Ad esempio, un anello a contatto con la traccia blu di un interruttore ha un contrasto di 1,0:1. Lasciare un pixel di spazio risolve il problema.

## Solo da tastiera

L’anello usa `:focus-visible` per segnalare la navigazione da tastiera. Facendo clic con il mouse la destinazione è già visibile e il controllo non richiede l’anello.

- Mantieni `:focus-visible`. Con `:focus` l’anello apparirebbe a ogni clic.

## Disegnare il contorno con outline

La proprietà `outline` disegna l’anello. Un’ombra condivide la proprietà usata per l’elevazione, può sovrapporsi ai controlli adiacenti e scompare nella modalità a contrasto elevato.

Anche le utilità distinguono i due effetti: `focus-visible:outline-*` disegna un vero contorno, mentre `focus-visible:ring-*` applica un’ombra ([Anello](/it/utilities/outline/ring/)). Per il focus usa il contorno e il prefisso `focus-visible:`: il prefisso `focus:` si attiva anche dopo un clic. In modalità a contrasto elevato (`forced-colors`) il browser imposta il colore di sistema del contorno, scegliendo il colore del testo dell’elemento o il colore di evidenziazione `Highlight`. I controlli personalizzati ne beneficiano automaticamente.

## Casi particolari

- **Elementi adiacenti**, ad esempio segmenti di un gruppo di pulsanti, schede, celle di un calendario o righe di un elenco. Un anello esterno coprirebbe il vicino o verrebbe tagliato dal contenitore scorrevole. Portalo all’interno con `outline-offset: calc(var(--sf-focus--width) * -1)`.
- **Elementi con riempimento.** Il riempimento e l’anello possono trovarsi su due toni adiacenti della stessa palette. Nel tema scuro, per esempio, il contrasto rispetto al riempimento del pulsante primario è 1,31:1. Il pulsante disegna quindi una seconda linea interna nel colore dell’etichetta, già contrastante rispetto al riempimento. Questa linea si aggiunge all’ombra di elevazione del pulsante.
- **Controlli personalizzati.** La regola globale del core `:focus-visible { outline: … var(--sf-focus--*) }` nel livello `sf.base` disegna l’anello su qualsiasi elemento che riceva il focus da tastiera, compreso un elemento del progetto con `tabindex="0"` o `role="button"`. Una regola `:focus-visible` personalizzata serve solo per cambiare l’anello, ad esempio per disegnarlo all’interno. Anche la classe `.focus-visible` disegna lo stesso anello.
- **Elemento su cui disegnare l’anello.** La regola globale evidenzia l’elemento che ha il focus. Se il componente disegna l’anello su un involucro visibile, come il bordo di un campo, il quadrato di una casella di controllo o la traccia di un interruttore, rimuovilo dall’elemento nativo al suo interno. Altrimenti compariranno due anelli:

  ```css
  .project-field:has(input:focus-visible) .project-field-box {
      outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
      outline-offset: var(--sf-focus--offset);
  }

  .project-field input:focus-visible {
      outline: none;
  }
  ```

Regole da rispettare:

- Mantieni sempre un indicatore equivalente. Con il solo `outline: none` chi naviga da tastiera perde di vista la posizione corrente.
- Disegna l’anello con un contorno. Un’ombra coprirebbe il vicino e scomparirebbe in modalità a contrasto elevato.
- Per cambiare il colore dell’anello intervieni sul ruolo `--sf-focus` in un unico punto del progetto.

## Vedi anche

- [Ruoli di colore di servizio](/it/guide/colour/colour-roles/#ruoli-di-colore-di-servizio) — il ruolo cromatico `--sf-focus`.
- [Superficie e ombra](/it/guide/colour/elevation/) — ombre di elevazione.
- [Link](/it/guide/size-and-type/typography/#link) — focus sui collegamenti.
