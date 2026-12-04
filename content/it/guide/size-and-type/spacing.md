---
title: "Spaziatura"
description: "Come regolare le distanze tra elementi vicini e la spaziatura interna di contenitori e controlli."
---

# Spaziatura

La spaziatura risponde a due esigenze. La **distanza tra elementi** comunica quanto sono legati fra loro. La **spaziatura interna** separa il contenuto dal bordo del contenitore. Per entrambe si sceglie un valore dalla stessa scala.

## Scala delle spaziature

Tutte le distanze usano la scala adattiva `--sf-space-*`. I livelli `0`, `1/4`, `1/3`, `1/2` e da `1` a `8` seguono la stessa notazione dei [valori proporzionali](/it/guide/size-and-type/scales/#livelli-proporzionali). Il livello `1` offre una distanza standard vicina al corpo del testo.

| Livello | Mobile | Desktop |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

Per la tabella completa vedi [Valori della spaziatura](/it/guide/size-and-type/spacing-scale/). Le classi di utilità per padding, margini e distanza tra elementi (`p-*`, `m-*`, `gap-*`, `space-y-*`) usano questa scala. Per esempio, `gap-2` imposta `gap: var(--sf-space-2)`. Per la sintassi, vedi [Nomi delle classi di utilità](/it/guide/utilities/naming/) e [Valori](/it/guide/utilities/values/).

- Usa la scala condivisa `--sf-space-*`. Aggiungerne un’altra vorrebbe dire mantenere due serie di distanze.

## La distanza dipende dal contenitore

Di norma un componente **non imposta un proprio margine esterno**. La distanza esprime una relazione tra elementi vicini: una scheda nella barra laterale può stare più vicina alle altre rispetto alla stessa scheda in un flusso di notizie. È il contenitore a stabilire questa distanza.

Scegli il ruolo della spaziatura in base alla relazione tra gli elementi:

| Token | Ruolo | Relazione | Sotto `lg` | Da `lg` in su |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | Flusso ordinario del testo | 12px | 16px |
| `--sf-content--space-related` | `related` | Elementi strettamente correlati nello stesso blocco | 16px | 20px |
| `--sf-content--space-block` | `block` | Blocchi indipendenti della stessa sezione | 16px | 24px |
| `--sf-content--space-section` | `section` | Inizio di una nuova sezione | 24px | 32px |

Per scegliere la spaziatura:

- Tra passaggi di testo consecutivi, usa `--sf-content--space-text`.
- Tra etichetta, controllo e nota all’interno di un blocco, usa `--sf-content--space-related`.
- Tra blocchi indipendenti, per esempio tabelle, avvisi, esempi o schede, usa `--sf-content--space-block`.
- Prima di una nuova sezione, usa `--sf-content--space-section`.

Ogni ruolo prende il valore da un livello della scala `--sf-space-*`. Con le impostazioni predefinite, la classe di utilità corrispondente produce la stessa distanza:

| Ruolo | Livello della scala | Classe di utilità |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

Per esempio, `flex flex-col gap-3` dispone in colonna i blocchi indipendenti di una sezione. Se il progetto personalizza il ruolo, la classe di utilità continua a leggere il valore della scala originale. In questo caso usa direttamente il ruolo nel CSS, come nell’esempio seguente.

Imposta la distanza **una sola volta tra due elementi adiacenti**. Evita di sommare il margine inferiore del primo al margine superiore del secondo.

In questo layout per un articolo la distanza è determinata soltanto dal margine superiore dell’elemento successivo:

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

I selettori appartengono al progetto di esempio. Il framework non richiede una classe particolare sul contenitore.

## Flusso del testo

Il framework applica le spaziature anche al normale markup HTML:

- Paragrafi, elenchi, tabelle e citazioni hanno un margine inferiore pari a `--sf-text--space-bottom`, la distanza tra testi.
- I titoli da `h2` a `h6` hanno un margine superiore pari a `--sf-heading--space-top`, la distanza tra sezioni, e uno inferiore pari a `--sf-heading--space-bottom`, la distanza tra testi.
- Un titolo `h1` non ha margine superiore perché di norma apre la pagina.

La distanza maggiore prima del titolo segnala l’inizio di una sezione. Quella minore dopo il titolo lo mantiene visivamente unito al testo che introduce.

Le variabili fanno riferimento ai [ruoli di spaziatura del contenitore](#la-distanza-dipende-dal-contenitore). Modificando un ruolo si modifica quindi anche il flusso del testo:

- `--sf-text--space-bottom` usa `--sf-content--space-text`.
- `--sf-heading--space-top` usa `--sf-content--space-section`.
- `--sf-heading--space-bottom` usa `--sf-content--space-text`.
- `--sf-heading--margin` è un alias di compatibilità per `--sf-heading--space-top`.

Per separare blocchi indipendenti usa i ruoli `--sf-content--space-*`. Per gli stili applicati da Core al testo senza classi vedi [Stili predefiniti del testo](/it/guide/size-and-type/default-text/).

## Errori da evitare

- Assegnare lo stesso `margin-bottom` a tutti i componenti.
- Usare la spaziatura dei titoli tra ogni coppia di elementi a blocco.
- Cambiare la spaziatura interna di un componente figlio per regolare la distanza dal componente vicino.

## Spaziatura interna dei blocchi

Per una scheda o un pannello scegli la spaziatura interna e il raggio degli angoli dallo stesso livello. Scendi di un livello a ogni annidamento. Vedi [Annidamento di spaziature e raggi](/it/guide/size-and-type/borders-and-radii/#blocchi-annidati-spaziatura-e-raggio-dello-stesso-livello).

## Spaziatura interna e assi comuni dei controlli

La [scala dimensionale](/it/guide/size-and-type/size-ladder/#dimensioni-delle-parti-del-componente) stabilisce la spaziatura interna dei controlli. Usa `--sf-ui-S--space-x` per la spaziatura orizzontale e `--sf-ui-S--text-space-x` per la distanza fra un’immagine e la sua etichetta. La spaziatura verticale dipende dalla densità.

La spaziatura interna verticale **tiene conto del bordo**. Sottrai lo spessore del bordo dalla metà della differenza tra l’altezza del controllo (H) e l’altezza di riga (L):

```text
spaziatura interna verticale = (H − L) / 2 − spessore del bordo
```

Un controllo alto 40 px si scompone così: `1 + 7 + 24 + 7 + 1` pixel, ossia bordo, spazio interno, riga, spazio interno e bordo. Se invece si riducesse il contenuto a `L − 2`, ogni immagine risulterebbe più piccola di 2 px rispetto alla stessa immagine in altri punti.

**Allinea le parti correlate su assi comuni.** Allinea un campo al suo elenco aperto, l’etichetta al controllo e la riga alla sua intestazione. Se il pannello esterno aggiunge spaziatura o un bordo, compensa all’interno dell’elenco: somma alla spaziatura interna dell’elemento vicino il suo bordo, poi sottrai la spaziatura del contenitore.

```text
spaziatura interna = spaziatura dell’elemento vicino + bordo dell’elemento vicino − spaziatura del contenitore
```

In un elenco a discesa, l’immagine di ogni opzione deve iniziare sullo stesso asse dell’immagine del campo. Il testo deve allinearsi al valore del campo e il segno di spunta alla freccia. Misura il glifo, escludendo il pulsante che lo contiene.

## Vedi anche

- [Le parti di un componente usano lo stesso livello](/it/guide/size-and-type/size-ladder/#dimensioni-delle-parti-del-componente): dimensioni interne dei controlli.
- [Annidamento di spaziature e raggi](/it/guide/size-and-type/borders-and-radii/#blocchi-annidati-spaziatura-e-raggio-dello-stesso-livello): spaziatura e angoli dei contenitori annidati.
- [Nomi delle classi di utilità](/it/guide/utilities/naming/) e [Valori](/it/guide/utilities/values/): classi per padding, margini e distanze.
- [Valori della spaziatura](/it/guide/size-and-type/spacing-scale/): tutti i livelli `--sf-space-*` su schermi stretti e larghi.
- [Distanza tra elementi](/it/utilities/grid-and-flexbox-utilities/gap/): riferimento delle utilità `gap-*`.
