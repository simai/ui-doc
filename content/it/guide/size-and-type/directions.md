---
title: "Direzione del testo"
description: "Usa proprietà logiche e controlli sensibili alla direzione nei layout da sinistra a destra e da destra a sinistra."
---

# Direzione del testo

SIMAI Framework supporta sia la scrittura da sinistra a destra (LTR) sia quella da destra a sinistra (RTL). Posiziona gli elementi tenendo conto della direzione e lo stesso layout funzionerà in entrambi i casi.

## Inizio e fine della riga

In RTL spaziature, icone, menu e navigazione possono cambiare direzione insieme al testo. Per i lati che seguono la scrittura, il framework usa **inizio della riga (`start`)** e **fine della riga (`end`)**. In RTL la riga inizia a destra.

Imposta l’attributo `dir` sul documento o su un contenitore. I componenti leggono la direzione dal CSS e dal DOM. I dati restano nell’ordine originale.

```html
<div dir="rtl" class="p-inline-start-4">La riga inizia a destra</div>
```

### Esempio

Entrambi i riquadri hanno la stessa spaziatura interna all’inizio della riga. Confronta la posizione dell’etichetta nelle due direzioni di scrittura.

:::example {id="guide/directions" label="La stessa spaziatura interna a inizio riga"}
:::

Tieni presenti questi comportamenti:

- **Imposta `dir` separatamente da `lang`.** Per una pagina in arabo o in ebraico occorrono entrambi gli attributi, ad esempio `<html lang="ar" dir="rtl">`. Core imposta `dir` su `<html>` solo se manca, usando la direzione calcolata dal CSS. La pagina fornisce `lang`.
- **I componenti invertono le proprie frecce**, comprese quelle di paginazione, menu e percorsi di navigazione. **Le icone fornite dal progetto** vengono visualizzate così come sono, incluse `icon-start` e `icon-end` di un pulsante e le icone nel markup. Per RTL scegli un’icona adatta o ribaltala nel CSS del progetto, ad esempio con `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`. Il font delle icone non specchia i glifi, inclusi `arrow_*`, `chevron_*` e `keyboard_arrow_*`.
- **Modifica di `dir` durante l’esecuzione.** Le regole con `[dir="rtl"]` e `:dir()` si applicano immediatamente. I componenti che calcolano la posizione in JavaScript, come calendari e popover, leggono la direzione alla successiva apertura.
- **Pannelli visualizzati altrove nel DOM.** L’elenco di `sf-dropdown`, il calendario di `sf-input-date`, i pannelli laterali e i suggerimenti ricavano la direzione dal componente o dall’elemento che li apre. Usano l’antenato più vicino con `dir`, altrimenti `html`. Basta impostare `dir` sul contenitore anche se il pannello viene inserito sotto `body`.

## Regole

- Usa **proprietà logiche** per la spaziatura e il posizionamento lungo la riga: `padding-inline-start`, `margin-inline-end` e `inset-inline-start`. Le utilità di spaziatura orizzontale usano i lati logici `p-inline-start-N`, `p-inline-end-N`, `p-x-N` e `m-inline-start-N`. Non hanno varianti fisiche `left` e `right`.
- I lati verticali (`top` e `bottom`) rimangono inalterati in LTR e RTL.
- Le coordinate del viewport, le posizioni di trascinamento, la geometria dei cursori e i calcoli delle librerie di terze parti usano coordinate fisiche perché descrivono misure nello spazio.
- Un `translateX` che dipende dalla direzione richiede un valore RTL esplicito. Non basta cambiare la proprietà di posizionamento.
- Per i browser meno recenti la build aggiunge una proprietà fisica di riserva prima di ogni proprietà logica. Nei browser che la supportano, prevale la dichiarazione logica.

## Nomi delle impostazioni dei componenti

Le impostazioni dei componenti smart usano gli stessi termini. Pulsanti e badge usano `icon-start` e `icon-end`, i campi `icon-start` e `text-end` e i pannelli laterali `inline-start` e `inline-end`. I dettagli sono nelle pagine di riferimento dei singoli componenti.

- Prova anche in RTL una pagina normalmente LTR per individuare posizionamenti fisici involontari.

## Vedi anche

- [Tipi di valore](/it/guide/size-and-type/scales/#tipi-di-valori) per direzione e allineamento.
- [Nomi delle utilità](/it/guide/utilities/naming/) e [Valori](/it/guide/utilities/values/) per la sintassi delle utilità logiche.
- [Componenti](/it/components/) e [Componenti smart](/it/smart/) per le impostazioni dei lati nei singoli componenti.
- [Lingua dell’interfaccia](/it/guide/size-and-type/language/) per impostare la lingua indipendentemente dalla direzione.
