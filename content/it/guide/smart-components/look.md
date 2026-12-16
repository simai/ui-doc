---
title: "Aspetto"
description: "Come personalizzare l’aspetto di un componente smart con impostazioni, template, variabili CSS pubbliche e stati dell’host. La guida descrive anche come una composizione espone le variabili delle sue parti."
---

# Aspetto

Per cambiare l’aspetto di un componente, scegli lo strumento in base a ciò che vuoi modificare. Vediamo quali variabili CSS può impostare una pagina, come esporre lo stato sull’host e come trasmettere le variabili alle parti di una composizione.

## Impostazione, template o nuovo componente

| Che cosa cambia | Strumento |
|:---|:---|
| Colore, dimensione, densità, raggio degli angoli o icona | **Impostazione** sullo stesso template |
| Disposizione delle parti o componenti che le visualizzano, a parità di interfaccia | **Template** |
| Interfaccia o porta dell’host | **Nuovo componente**, con un nome che ne descriva la funzione |

Dai al template un nome che descriva la disposizione, per esempio `rows`, `cards` o `rail`. Evita i nomi dei prodotti. Nell’esempio, `sf-record-list` è un tag illustrativo, assente dalla distribuzione.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## Che cosa può personalizzare la pagina

Il componente dichiara quali aspetti del suo aspetto si possono personalizzare dall’esterno:

- `css-variables` è **obbligatorio**. Dichiara da 5 a 10 variabili pubbliche indicando, per ciascuna, il tipo e lo stato a cui si applica.
- `parts` è facoltativo. Elenca le classi CSS che la pagina può usare nei selettori. Poiché i componenti disegnano nel DOM ordinario, si usano selettori di classe, senza `::part`.

Ecco la dichiarazione dell’interruttore `sf-switch` incluso nella distribuzione:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

Le altre classi sono interne al componente. Se la pagina le usa nei suoi stili, una modifica al template può compromettere l’aspetto della pagina.

## Una variabile per ogni stato

- Per ogni stato visibile il cui colore è personalizzabile, dichiara una variabile pubblica dedicata, ad esempio `--sf-switch-checked-background-color`.
- Nella regola CSS dello stato leggi la variabile pubblica e usa il token di ruolo come valore di riserva:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- Se uno stato determina l’aspetto del componente, rendilo visibile sull’host e dichiaralo in `host-states`. Vedi [Markup e template](/it/guide/smart-components/markup/).
- Quando il codice legge una variabile della forma `--sf-<tag>-<nome>` con un valore di riserva, dichiarala in `css-variables`. La verifica segnala un errore se la dichiarazione manca.

## Ordine di precedenza

Puoi impostare una variabile a quattro livelli: tema → composizione esterna → composizione annidata → singola parte. Prevale il valore più vicino alla parte. Un valore impostato su una parte non si propaga a una parte sorella con lo stesso tag.

```css
/* intero tema */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* una composizione */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* una parte della composizione identificata dal ruolo */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## Esporre le variabili attraverso una composizione

La composizione dichiara quali variabili delle sue parti sono accessibili dall’esterno. La pagina può impostarle sull’host della composizione oppure su una parte identificata dal ruolo, per esempio `[data-sf-role=gift]`. Quando un livello viene visualizzato tramite un portale, porta con sé i valori calcolati delle variabili dichiarate dall’host.

## Vedi anche

- [Markup e template](/it/guide/smart-components/markup/): esporre lo stato nel markup.
- [Nomi e vocabolario comune](/it/guide/smart-components/names/): perché il nome del tag descrive la funzione.
- [Finestre e pannelli](/it/guide/smart-components/layers/): visualizzare un livello tramite un portale.
