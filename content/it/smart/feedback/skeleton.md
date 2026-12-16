---
title: "Scheletro di caricamento"
description: "Riserva lo spazio del contenuto con forme delle stesse dimensioni durante il caricamento dei dati."
---

# Scheletro di caricamento

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Lo scheletro riserva lo spazio di testo, avatar, immagini e schede con sagome grigie. Il lettore vede subito la disposizione della pagina e il contenuto non si sposta quando arrivano i dati. Se non conosci ancora la disposizione, usa un [indicatore di attesa](/it/smart/feedback/spinner/). Se conosci la percentuale completata, usa una [barra di avanzamento](/it/smart/feedback/progress-bar/).

Il componente genera le classi di [Scheletro di caricamento](/it/components/feedback/skeleton/). Puoi usare le stesse classi per il markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/skeleton/overview" label="Caricamento della scheda autore"}
:::

## Markup

Per riservare una sola riga di testo basta il tag senza attributi:

```html
<sf-skeleton></sf-skeleton>
```

Inserisci lo scheletro al posto del contenuto nell’area che attende i dati e assegna a quest’area `aria-busy="true"` (vedi «Accessibilità»).

## Varianti

### Forma

`kind` • predefinito: `text` • [attributi](#attributi)

Con `kind` scegli la forma: `text` per una riga di testo (predefinito), `circle` per un cerchio, `square` per il posto di un pulsante o di una miniatura e `rounded` per una scheda o un’immagine. Le righe e i quadrati hanno gli angoli arrotondati di pulsanti e campi (`--sf-radius--ui`); i blocchi usano il raggio delle schede (`--sf-radius--surface`). Senza `width` e `height`, cerchi, quadrati e blocchi occupano un quadrato della dimensione selezionata: al livello `1` hanno la stessa altezza di un pulsante o di un avatar. Per riservare lo spazio di un avatar usa un cerchio senza `type`, come nell’esempio iniziale. Con `type="icon"` la forma assume la dimensione di un’icona dello stesso livello.

:::example {id="smart-components/skeleton/kind" label="Forme disponibili"}
:::

### Dimensione

`size` • predefinito: `1` • [attributi](#attributi)

`size` determina l’altezza della forma sulla scala tipografica da `1/7` a `7`. Il valore predefinito è `1`. Scegli il livello del testo che occuperà quello spazio.

:::example {id="smart-components/skeleton/sizes" label="Altezza sulla scala tipografica"}
:::

### Righe

`count`, `width`, `height` • [attributi](#attributi)

`count` imposta il numero di forme, da 1 a 20 per elemento. `width` e `height` accettano elenchi separati da virgole: i valori si applicano alle forme in ordine e poi si ripetono. Per tre righe di lunghezze diverse basta un elemento con `width="100%,80%,60%"`. Usa percentuali, token di dimensione (come `a8` o `b4`) o `var(--sf-…)`. Gli altri valori vengono ignorati.

:::example {id="smart-components/skeleton/lines" label="Righe"}
:::

### Animazione

`animation` • predefinito: `pulse` • [attributi](#attributi)

Con `animation` scegli tra una lieve variazione di opacità (`pulse`, predefinita), un riflesso che attraversa la forma (`wave`) o una forma statica (`none`). Se il sistema richiede la riduzione del movimento, tutte le forme restano ferme.

:::example {id="smart-components/skeleton/animation" label="Animazione delle forme"}
:::

## Comportamento

### Sostituzione con il contenuto

L’applicazione mantiene visibile lo scheletro finché non riceve i dati e poi lo sostituisce con il contenuto.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

Nell’esempio la risposta arriva dopo un secondo e mezzo. Il pulsante ripristina lo scheletro e carica di nuovo la scheda.

:::example {id="smart-components/skeleton/replace" label="Scheda dopo la risposta" preview=sandbox}
:::

## Accessibilità

- Le forme non comunicano informazioni: sono nascoste ai lettori di schermo e non ricevono il focus.
- Assegna `aria-busy="true"` all’area che contiene lo scheletro e rimuovi l’attributo quando il contenuto è pronto.
- Per attese prolungate, annuncia il caricamento una sola volta con un testo che abbia `role="status"`.
- Se si verifica un errore o mancano i dati, sostituisci lo scheletro con un messaggio che spieghi il risultato.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | stringa | `100%` | — | Larghezza delle forme. Le percentuali, i token da `a0` ad `a9` e da `b0` a `b9` e le espressioni `var(--sf-...)` possono essere elencati separandoli con virgole. I valori si ripetono in ordine; gli altri vengono ignorati. Valore predefinito: 100%. |
| `height` | stringa | vuoto | — | Altezza delle forme. Accetta gli stessi valori e lo stesso elenco ciclico di `width`; gli altri valori vengono ignorati. Se vuota, si applica l’altezza del livello. Con `type="icon"` le impostazioni di larghezza e altezza sono ignorate. |
| `count` | intero | `1` | da 1 a 20 | — |
| `animation` | stringa | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | stringa | `text` | `text`, `circle`, `square`, `rounded` | Forma del segnaposto: riga, cerchio, quadrato o blocco arrotondato. |
| `type` | stringa | vuoto | vuoto, `icon` | `type="icon"` riserva lo spazio per un’icona; funziona con qualsiasi `kind`. |
| `items` | stringa | vuoto | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `setState(nextState: object)` | oggetto | Scrive ogni chiave come attributo in kebab-case. Con false, null, undefined o una stringa vuota lo rimuove; con true imposta un attributo vuoto. Gli altri valori vengono convertiti in stringhe. |

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-skeleton>`, contratto `smart.skeleton`, versione `1.3.3` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Non espone un ruolo specifico ai lettori di schermo. È consigliata un’etichetta o un nome tramite `aria-label`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/skeleton` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-skeleton` |

## Vedi anche

- [Scheletro di caricamento](/it/components/feedback/skeleton/) — forme di caricamento con le classi CSS.
- [Indicatore di attesa](/it/smart/feedback/spinner/) — per contenuti di cui non conosci ancora la disposizione.
- Ricette: [Selezione tramite schede](/it/recipes/find/choice-cards/), [Primo rendering della pagina](/it/recipes/progress/first-paint/).
