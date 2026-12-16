---
title: "Ripristino dell’aspetto"
description: "Rimuove l’aspetto nativo dei controlli per personalizzarli con le proprie classi."
---

# Ripristino dell’aspetto

La classe `appearance-none` applica `appearance: none`: il browser elimina l’aspetto nativo del controllo, come la freccia dei menu a discesa, il bordo del campo di ricerca o la spunta delle caselle. Usala quando definisci l’intero aspetto del controllo con le classi del framework.

## Esempio

A sinistra trovi i controlli nativi. A destra gli stessi controlli usano `appearance-none` e un bordo personalizzato. La casella perde anche la spunta: devi ridisegnarla negli stili del progetto.

:::example {id="utilities/forms/appearance" label="Controlli con appearance-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Dopo il ripristino il controllo ha l’aspetto di un normale blocco. Le classi ne definiscono bordo, spaziatura interna, sfondo e colore del testo.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>Roma</option>
  <option>Milano</option>
</select>
```

Per un elenco privo di freccia, aggiungi un segnale di apertura, per esempio un’icona a destra. Per caselle e pulsanti di opzione definisci gli stili degli stati selezionato, con focus e disabilitato.

## Limitazioni

- Questa classe non ha una classe complementare che ripristini l’aspetto nativo, né prefissi per larghezza o stato.
- Vengono rimossi anche gli indicatori di stato, come spunta, punto e freccia. Occorre sostituirli perché l’utente possa riconoscere l’opzione selezionata.
- Il colore della spunta impostato con [`accent-*`](/it/utilities/forms/accent-color/) non ha effetto su un elemento con `appearance-none`.

## Vedi anche

- [Colore di accento](/it/utilities/forms/accent-color/)
- [Campi di input](/it/components/forms/inputs/)
