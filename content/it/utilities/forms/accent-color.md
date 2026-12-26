---
title: "Colore di accento"
description: "Applica il colore di un ruolo del tema a caselle selezionate, pulsanti di opzione e parte piena di un cursore."
---

# Colore di accento

Le classi `accent-*` impostano `accent-color`, il colore con cui il browser disegna le caselle selezionate, i pulsanti di opzione attivi, la parte piena dei cursori e le barre di avanzamento. Usale per abbinare un controllo nativo ai colori dell’interfaccia.

## Esempio

### Ruoli

Sotto ogni coppia trovi la classe applicata alla casella e al pulsante di opzione. `accent-current` usa il colore del testo del controllo, perciò nell’esempio è abbinata a una classe di colore.

:::example {id="utilities/forms/accent-color" label="Colori di accento per ruolo"}
:::

### Passaggio del puntatore

Il prefisso `hover:` cambia il colore quando il puntatore si trova sull’elemento. Prova a passare il puntatore sulla casella e sul cursore.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — nessun prefisso; stati — `hover:`. Esempio: `hover:accent-transparent`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilizzo

La proprietà si eredita. Una classe sul controllo colora soltanto quel controllo. Su un contenitore colora tutte le caselle e tutti i pulsanti di opzione al suo interno. Il browser sceglie il colore del segno di spunta affinché risulti leggibile sul colore di accento.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  Ricevi notifiche
</label>
```

I ruoli di stato sono adatti all’accettazione delle condizioni (`accent-success`) o a un’azione rischiosa (`accent-error`). Per la selezione principale usa `accent-primary`. I ruoli cambiano con il tema, mantenendo leggibile lo stesso controllo nei temi chiaro e scuro.

## Limitazioni

- `accent-color` agisce solo sui controlli disegnati dal browser: `checkbox`, `radio`, `range` e `progress`. Per gli elementi con `appearance-none` e i componenti del framework con markup proprio, imposta il colore nello stile del componente.
- Forma dell’icona, spessore del bordo e dimensioni sono stabiliti dal browser.
- `accent-transparent` rende trasparente la spunta, nascondendo lo stato della casella. Usalo solo se un altro segnale indica la selezione.

## Vedi anche

- [Ripristino dell’aspetto](/it/utilities/forms/appearance/)
- [Colore del cursore di inserimento](/it/utilities/forms/caret-color/)
- [Colore del testo](/it/utilities/text-formatting/text-color/)
- [Casella di controllo](/it/components/forms/checkbox/)
