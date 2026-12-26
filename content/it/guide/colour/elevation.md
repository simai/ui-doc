---
title: "Superfici e ombre"
description: "Quattro posizioni e quattro ombre per gli elementi sulla pagina, quelli rialzati, quelli sovrapposti e le finestre che bloccano la pagina sottostante."
---

# Superfici e ombre

L’ombra indica la posizione di un elemento rispetto alla pagina. Può poggiare direttamente sulla pagina, essere rialzato, apparire sopra altri elementi oppure bloccare l’interazione con la pagina fino alla chiusura. Il framework distingue quattro posizioni e associa a ciascuna un’ombra e una superficie. I componenti usano queste quattro ombre, così una posizione ha lo stesso aspetto in tutti i prodotti e in entrambi i temi. Per gli sfondi e i contenuti da collocarvi sopra, consulta [Sfondi](/it/guide/colour/surfaces/).

## Le quattro posizioni

| Posizione | Ombra | Superficie | Esempi |
|:---|:---|:---|:---|
| Sulla pagina | `--sf-shadow-flat`: nessuna ombra, il bordo è una linea `--sf-outline-variant` | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | Pagina, area, scheda a riposo |
| Rialzata | `--sf-shadow-raised` | `--sf-surface-raised` | Scheda con link al passaggio del puntatore, intestazione durante lo scorrimento della pagina, cursore di un selettore, sfondo del segmento selezionato |
| Sovrapposta | `--sf-shadow-overlay` | `--sf-surface-popup` | Elenco a discesa, menu, menu contestuale, popover, suggerimento, calendario, notifica |
| Finestra | `--sf-shadow-modal` | `--sf-surface-popup` | Finestra di dialogo, pannello a scomparsa, sempre sopra uno sfondo oscurato |

Gli scostamenti e i raggi di sfocatura delle ombre seguono la scala delle dimensioni:

| Ombra | Corta (principale) | Ampia (diffusa) |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

Più l’elemento è alto, più l’ombra è distante e sfumata. L’occhio distingue bene questi quattro livelli (pagina, rialzo, sovrapposizione e finestra). Suddivisioni più fini diventerebbero difficili da percepire.

## I due colori dell’ombra

Ogni ombra ha due strati. Ciascuno usa il nero con un’opacità della [scala di trasparenza](/it/guide/colour/transparency/):

| Colore | Tema chiaro | Tema scuro | Effetto |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | Nero 16 | Nero 28 | Bordo scuro e corto, subito sotto l’elemento |
| `--sf-shadow-ambient-color` | Nero 8 | Assente | Ombra ampia e morbida intorno all’elemento |

Nel tema scuro l’ombra diffusa scompare perché sarebbe impercettibile sulla pagina quasi nera. È la superficie a comunicare la posizione: la scheda, l’elemento rialzato e quello sovrapposto sono via via più chiari. Ogni elemento sopra la pagina usa quindi **sia l’ombra sia la superficie della sua posizione**.

Le ombre sono neutre. Un alone colorato suggerirebbe il focus o uno stato. Il focus è indicato da un [anello](/it/utilities/outline/ring/), lo stato dal colore dell’elemento stesso.

## Oscuramento

Finché una finestra modale o un pannello a scomparsa è aperto, la pagina sottostante non è interattiva. Lo indica `--sf-scrim-color`, il nero al livello 64 della scala di trasparenza in entrambi i temi. È questo velo a separare la finestra dalla pagina. Non serve un’ombra più scura: la finestra usa `--sf-shadow-modal`.

## Posizioni dei componenti

| Posizione | Componenti |
|:---|:---|
| Sulla pagina | Scheda a riposo, intestazione del sito all’inizio della pagina, barra inferiore del menu di amministrazione separata da una linea |
| Rialzata | Scheda con link o pulsante al passaggio del puntatore, intestazione durante lo scorrimento, sfondo del segmento selezionato, barra di paginazione, pulsante di inserimento in un elenco ordinabile, frecce e punti di un carosello, maniglie di un selettore di intervallo, badge in evidenza |
| Sovrapposta | Suggerimento, popover, elenco a discesa, sottomenu, menu contestuale, selettore del prefisso internazionale, calendario, notifica, sommario, icona di aiuto, selettore del profilo, ricerca, campo con ricerca, navigazione nel feed, editor sopra la pagina, valore di un selettore di intervallo |
| Finestra | Finestra di dialogo (`sf-modal`), pannello a scomparsa (`sf-drawer`), pannello dell’intestazione su telefono, pannello dell’editor di composizione |

## Applicazione

Una sola classe applica l’ombra della posizione: [`shadow-flat`, `shadow-raised`, `shadow-overlay` o `shadow-modal`](/it/utilities/shadows/element-shadow/). Gli stessi nomi di livello valgono per l’[ombra proiettata](/it/utilities/shadows/drop-shadow/). Una classe come [`bg-surface-card`, `bg-surface-popup` o `bg-surface-popup-nested`](/it/utilities/background/background-color/) imposta lo sfondo e il colore del testo secondario. Combinala con l’ombra, per esempio `bg-surface-popup shadow-overlay`. Le vecchie classi [`elevation-N`](/it/utilities/shadows/elevation/) funzionano fino al 1º gennaio 2027.

Negli stili personalizzati abbina superficie e ombra della stessa posizione:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

Regole:

- Ogni componente sceglie una delle quattro ombre. Evita `rgb()`, `color-mix` e scostamenti personalizzati.
- Una scheda nel flusso della pagina ha un bordo `--sf-outline-variant`. Solo una scheda con link riceve un’ombra al passaggio del puntatore.
- Le finestre modali e i pannelli a scomparsa si aprono sempre sopra un velo di oscuramento.

## Configurazione nel tema

Il tema modifica le ombre agendo sui due colori nelle classi del tema. I componenti adottano automaticamente i nuovi valori. Per rendere più morbide le ombre nel tema chiaro:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

Puoi anche ridefinire l’intera ombra di una posizione: cambierà per tutti i componenti che la usano.

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## Vedi anche

- [Sfondi](/it/guide/colour/surfaces/) — cinque superfici, strati sovrapposti, selezione e stati.
- [Superfici e contenuto](/it/guide/colour/colour-roles/#superfici-e-contenuti) — ruoli delle superfici.
- [Contrasto dei ruoli neutri](/it/guide/colour/contrast/#contrasto-dei-ruoli-neutri) — contrasto del testo secondario sulle superfici rialzate.
- [Elevazione rispetto alla pagina](/it/guide/size-and-type/borders-and-radii/#elevazione-sulla-pagina) — livello da scegliere per ciascun elemento.
- [Ombra di un elemento](/it/utilities/shadows/element-shadow/) e [Colore di sfondo](/it/utilities/background/background-color/) — utility del catalogo. Per le vecchie classi, vedi [Elevazione](/it/utilities/shadows/elevation/).
- [Tema personalizzato del progetto](/it/guide/colour/themes/#tema-personalizzato-del-progetto) — come cambiare le ombre nel tema del progetto.
