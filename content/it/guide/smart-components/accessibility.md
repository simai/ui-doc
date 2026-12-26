---
title: "Accessibilità"
description: "Come dichiarare ruolo, nome accessibile e comandi da tastiera di un componente, definire gli annunci per i lettori di schermo e verificare gli esempi nel browser."
---

# Accessibilità

Il manifesto descrive le caratteristiche di accessibilità del componente in modo verificabile: ruolo, origine del nome accessibile, effetto di ciascun tasto e annunci del lettore di schermo. Questa pagina descrive la sezione `accessibility` di parti e composizioni e i controlli eseguiti nel browser.

## La sezione `accessibility`

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## Il nome deve coincidere con la sua fonte

- `name.from` elenca le fonti del nome in ordine di priorità, per esempio un’impostazione, uno slot e `aria-label`. Ogni esempio deve fornire una fonte.
- **Il nome deve corrispondere esattamente alla fonte.** Il nome accessibile calcolato coincide con la prima fonte non vuota di `from`, senza parole aggiuntive.
- Collega suggerimenti, descrizioni e testo di aiuto tramite `aria-describedby`. Se, per esempio, metti la descrizione di un interruttore nel suo `<label>`, il lettore di schermo la annuncia come parte del nome.

## Tasti ed effetti

`accessibility.keys` associa ciascun tasto a uno degli effetti ammessi:

| Effetto | Azione del tasto |
|:---|:---|
| `reach` | Porta il focus sull’elemento, rendendolo raggiungibile da tastiera. |
| `toggle:<state>` | Inverte uno stato, per esempio `toggle:checked`. |
| `step:<±n o ±page>` | Modifica il valore di un incremento o di una pagina. |
| `to:<min, max, first o last>` | Si sposta all’estremo indicato. |
| `focus:<next, prev, first o last>` | Sposta il focus sull’elemento indicato. |
| `open`, `close` | Apre o chiude il componente. |
| `commit`, `revert` | Conferma o annulla l’immissione. |
| `select` | Seleziona un elemento. |
| `activate` | Attiva una parte che funziona come pulsante, per esempio una riga, una scheda, un riquadro o un passaggio. |
| `remove` | Rimuove l’ultimo valore selezionato in un campo multivalore, per esempio quando si preme Backspace nel campo di ricerca vuoto. |

Se un tasto è attivo solo con determinate impostazioni, dichiara la condizione con `when`:

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

Il campo di primo livello `keyboard` consente inoltre di dichiarare le scorciatoie per un elemento specifico, come l’host, `row`, `cell`, `header` o `panel`:

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

Il nome `keyboard` consente alle due dichiarazioni di coesistere nel manifesto di una composizione, dove `keys` indica già i dati della composizione.

Almeno un esempio deve provare ogni tasto dichiarato. Se il tasto compare nella documentazione ma il componente non lo supporta, la verifica segnala un errore.

## Annunci della composizione

- Una composizione dichiara il proprio ruolo e il nome accessibile come qualsiasi altro componente.
- `accessibility.announces` elenca i valori da annunciare, per esempio `{"total": "polite"}`. La composizione crea un’unica regione live e ne aggiorna il testo quando cambia uno dei valori elencati.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```
- Per gli stati dei dati, quali `loading` e `ready`, usa i messaggi del file di lingua. Il lettore di schermo annuncerà, per esempio, «Caricamento dell’elenco» o «Trovati 25 record».
- Se la composizione mostra un’intestazione, ne ricava il livello da `heading-level`. In assenza dell’impostazione, mostra un’etichetta di gruppo. Il tag illustrativo `sf-record-list` dell’esempio non fa parte della distribuzione.

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## Controlli nel browser

Per ciascun esempio si verifica che:

- l’albero di accessibilità esponga il ruolo e il nome previsti e che il nome coincida esattamente con la fonte;
- la pressione di ogni tasto dichiarato in `accessibility.keys` produca l’effetto previsto;
- il contorno del focus sia visibile sull’elemento attivo o su una sua parte;
- ogni cambiamento di valore sia visibile nell’albero di accessibilità (`checked`, `expanded`, `valuenow`, `selected`) oppure nella regione live;
- axe-core non riporti violazioni di livello `serious` o superiore. Le regole di pagina come `heading-order`, `region` e `landmark-*` si applicano all’intera pagina dell’esempio.

Le verifiche accertano inoltre che il manifesto dichiari gli effetti collaterali e specifichi una versione.

## Vedi anche

- [Lingua](/it/guide/smart-components/language/): origine dei messaggi per i lettori di schermo.
- [Finestre e pannelli](/it/guide/smart-components/layers/): gestione del focus nei livelli.
- [Verifiche](/it/guide/smart-components/quality/): tutti i controlli sul componente.
