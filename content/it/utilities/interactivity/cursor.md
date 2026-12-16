---
title: "Aspetto del cursore"
description: "Sceglie l’aspetto del puntatore su un elemento, per esempio una mano, un divieto, un indicatore di attesa, trascinamento o ridimensionamento."
---

# Aspetto del cursore

Le classi `cursor-*` impostano la proprietà `cursor`, che definisce l’aspetto del puntatore sopra l’elemento. Usale quando il tag da solo non ne suggerisce il comportamento: un elemento può essere attivabile, trascinabile, ridimensionabile o temporaneamente indisponibile.

## Esempio

### Azioni e stati

Passa il puntatore su un riquadro per vedere il cursore impostato dalla sua classe.

:::example {id="utilities/interactivity/cursor" label="Cursori per azioni e stati"}
:::

### Ridimensionamento

Questi cursori indicano i bordi e gli angoli da trascinare oppure i separatori tra righe e colonne.

:::example {id="utilities/interactivity/cursor-resize" label="Cursori di ridimensionamento"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `cursor-{valore}` | `cursor: {valore}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{valore}-resize` | `cursor: {valore}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Quando usarla |
| :--- | :--- |
| `cursor-pointer` | Un elemento diverso da un pulsante o collegamento risponde ai clic |
| `cursor-not-allowed` | L’azione al momento non è disponibile |
| `cursor-wait`, `cursor-progress` | Caricamento in corso. Con `progress` l’interfaccia rimane utilizzabile |
| `cursor-grab`, `cursor-grabbing` | L’elemento può essere trascinato. La seconda classe indica un trascinamento in corso |
| `cursor-move` | L’elemento può essere spostato in qualsiasi direzione |
| `cursor-text` | Il testo può essere selezionato o modificato |
| `cursor-help` | L’elemento offre una spiegazione |
| `cursor-zoom-in`, `cursor-zoom-out` | Un clic ingrandisce o riduce l’immagine |
| `cursor-col-resize`, `cursor-row-resize` | Separatore tra colonne o righe |
| `cursor-{lato}-resize` | Bordo o angolo da trascinare: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw`, `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">Apri scheda</div>
<img src="photo.jpg" alt="Foto del prodotto" class="cursor-zoom-in">
```

Il livello di base del framework mostra già il cursore a mano sui collegamenti con `href` e sui pulsanti abilitati. Non occorre una classe aggiuntiva. Un pulsante con una classe `cursor-*` usa il cursore specificato dalla classe.

## Limitazioni

- Il cursore è disponibile solo con mouse o penna. Su un touchscreen la classe non fornisce alcuna indicazione. Evita di affidargli informazioni necessarie a tutti gli utenti.
- `cursor-not-allowed` non blocca i clic: servono l’attributo `disabled` o un gestore che non esegua l’azione.
- Un elemento con [`pointer-event-none`](/it/utilities/forms/pointer-events/) non mostra il proprio cursore.
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Eventi del puntatore](/it/utilities/forms/pointer-events/)
- [Selezione del testo](/it/utilities/interactivity/user-select/)
- [Ridimensionamento](/it/utilities/forms/resize/)
