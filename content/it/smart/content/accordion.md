---
title: "Fisarmonica"
description: "Organizza campi, impostazioni o domande frequenti in sezioni espandibili definite nei dati o nel markup."
---

# Fisarmonica

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

La fisarmonica organizza il contenuto in sezioni che si aprono o si chiudono premendo l’intestazione. Puoi usarla per raggruppare i campi di una scheda, le impostazioni o le domande frequenti. Fornisci i dati o inserisci elementi `<details>` nel markup. Dimensioni, aspetto, indicatori e modalità a sezione singola seguono le stesse convenzioni della variante CSS. Per alternare viste dello stesso oggetto usa le [schede](/it/smart/navigation/tabs/).

Per markup statico senza JavaScript usa la [fisarmonica con classi CSS](/it/components/content/accordion/).

## Esempio

:::example {id="smart-components/accordion/overview" label="Tre sezioni, una aperta" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## Markup

Passa le sezioni in `items`: ogni elemento ha la forma `{id, title, content, open, disabled, icon, badge}`. Usa un array nella proprietà o lo stesso array serializzato in JSON nell’attributo.

```html
<sf-accordion items='[{"id":"main","title":"Generale","content":"Nome e descrizione."}]'></sf-accordion>
```

Usa `id` per identificare una sezione nei metodi e nell’evento. Senza un identificatore esplicito il componente ne genera uno in base alla posizione: `section-1`, `section-2` e così via.

- Il campo `content` accetta solo testo. Per inserire markup usa uno slot: passa `{"id": "help", "title": "Guida", "slot": "help"}` e aggiungi un elemento figlio con `slot="help"`.
- Senza `items` il componente usa gli elementi `<details>` con `<summary>` al proprio interno, applicando lo stesso stile delle sezioni fornite come dati. In questo modo puoi inserire link, elenchi o campi:

```html
<sf-accordion>
  <details open>
    <summary>Sezione nel markup</summary>
    <p>Contenuto con un <a href="#">link</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="Sezioni con elementi details"}
:::

## Varianti

### Superficie

`appearance` • predefinito: `flush` • [attributi](#attributi)

Con `flush` (predefinito) le sezioni sono separate da linee, senza sfondo né angoli arrotondati: la fisarmonica si integra nella pagina, in una scheda o in un pannello. Con `default` le sezioni hanno uno sfondo; con `outline` hanno un bordo sottile e nessun riempimento. Una fisarmonica annidata in una sezione usa sempre i divisori.

:::example {id="smart-components/accordion/appearance" label="Aspetti flush, default e outline"}
:::

### Dimensioni

`size` • [attributi](#attributi)

Senza `size` l’intestazione ha una spaziatura ampia adatta a una pagina di testo. Imposta `size` per allinearla all’altezza di `sf-input` e `sf-button` dello stesso livello, per esempio in un pannello con dei campi.

:::example {id="smart-components/accordion/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Indicatore

`marker` • predefinito: `chevron` • [attributi](#attributi)

Con `marker` scegli l’indicatore dello stato: una freccia angolare (`chevron`, predefinito) o i segni più e meno (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="Freccia o segni più e meno"}
:::

### Una sola sezione aperta alla volta

`single` • [attributi](#attributi)

Con `single` l’apertura di una sezione chiude quella aperta in precedenza. È utile, per esempio, per consultare le domande frequenti.

:::example {id="smart-components/accordion/single" label="Domande frequenti con single"}
:::

### Una sola sezione presente

`single-section` • predefinito: `static` • [attributi](#attributi)

Quando è presente una sola sezione, questa rimane visibile e l’intestazione non ne cambia lo stato. Con `single-section="toggle"` rimane espandibile anche se è l’unica, per esempio quando prevedi di aggiungere altre sezioni.

:::example {id="smart-components/accordion/single-section" label="Una sola sezione"}
:::

## Stati

### Sezione aperta

Con `open: true` la sezione è aperta fin dall’inizio. Le altre rimangono chiuse fino alla prima apertura.

:::example {id="smart-components/accordion/state-open" label="Sezioni aperte e chiuse"}
:::

### Sezione disabilitata

Imposta `disabled: true` per impedire l’apertura della sezione. L’intestazione viene esclusa dalla navigazione da tastiera.

:::example {id="smart-components/accordion/state-disabled" label="Sezione normale e disabilitata"}
:::

## Comportamento

### Controllo da codice ed evento

I metodi `open(id)`, `close(id)` e `toggle(id)` modificano lo stato della sezione e indicano se qualcosa è cambiato. Con `isOpen(id)` puoi leggere lo stato. Ogni modifica emette `sf-accordion-toggle` con `id`, `open` e `source`: `user` per un’azione dell’utente, `method` per una chiamata da codice. In modalità `single` anche la sezione chiusa di conseguenza emette il proprio evento.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

Nell’esempio i pulsanti chiamano `open()` e `toggle()`. La riga sotto le sezioni mostra l’indirizzo della sezione aperta: il frame dell’esempio non ha un proprio indirizzo e il browser impedisce la chiamata a `replaceState`. Il registro indica se l’apertura proviene da `user` o `method`.

:::example {id="smart-components/accordion/from-code" label="Controllo delle sezioni da codice" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## Accessibilità

- Ogni intestazione contiene un pulsante con `aria-expanded` e `aria-controls`, dentro un titolo di livello `heading-level` (predefinito 3).
- `Invio` e la barra spaziatrice aprono o chiudono la sezione. `↓` e `↑` percorrono ciclicamente le intestazioni abilitate, `Home` ed `End` raggiungono la prima e l’ultima.
- Con sei sezioni o meno, il contenuto di ciascuna forma una regione identificata dalla sua intestazione.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `single` | booleano | falso | — | Mantiene al massimo una sezione aperta. Aprendo la successiva si chiude la precedente. |
| `size` | stringa | vuoto | vuoto, `1/3`, `1/2`, `1`, `2`, `3` | L’intestazione ha la stessa altezza di un campo o pulsante del livello scelto, per esempio `1`. Senza valore usa la spaziatura delle pagine di testo. |
| `appearance` | stringa | `flush` | `default`, `outline`, `flush` | Con `flush` (predefinito, C154 (2)) i divisori separano le sezioni senza sfondo o angoli arrotondati. Con `default` ogni sezione ha uno sfondo e una spaziatura. Con `outline` compare un bordo sottile senza sfondo. Una fisarmonica annidata usa sempre i divisori (C154 (8)). |
| `marker` | stringa | `chevron` | `chevron`, `plus-minus` | Indicatore di sezione aperta o chiusa: freccia oppure più e meno. |
| `single-section` | stringa | `static` | `static`, `toggle` | Con una sola sezione, `static` la mantiene visibile. Usa `toggle` per conservarne la possibilità di apertura e chiusura. |
| `heading-level` | intero | `3` | da 2 a 6 | Livello dei titoli di sezione con ruolo heading e `aria-level`. |
| `link` | booleano | falso | — | Usa l’identificatore di sezione come frammento dell’indirizzo (C154 (5)). All’apertura della pagina e a ogni `hashchange`, `#id` apre la sezione e la porta nell’area visibile. Un clic sull’intestazione aggiorna il frammento con `history.replaceState`, senza aggiungere una voce alla cronologia. |
| `expand-all` | booleano | falso | — | Mostra il pulsante ghost «Espandi tutto» / «Comprimi tutto» sopra le sezioni, alla fine della riga, a partire da cinque sezioni e solo se `single` è disattivato (C154 (7)). Il comando apre tutte le sezioni disponibili o le chiude se sono già tutte aperte. Ogni sezione modificata emette `sf-accordion-toggle` con `source: "user"`. |
| `items` | elenco: oggetto | `[]` | per esempio `[{"id":"main","title":"Generale","content":"Nome e descrizione","open":true},{"id":"seo","title":"SEO","content":"Titolo della pagina","badge":"3"}]` | Array di sezioni con `id`, `title`, testo in `content` o markup in `slot` e i campi facoltativi `open`, `disabled`, `icon`, `badge`, `summary`. Usa la proprietà o JSON nell’attributo. Se assente, usa gli elementi `<details>` interni con `data-id`, `data-icon`, `data-badge`, `data-summary` e `data-disabled`. |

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
| `open(args: object\|string)` | booleano | Apre la sezione indicata. Con `single` chiude quella aperta. Ogni sezione che cambia emette `sf-accordion-toggle` con `source: "method"`. Restituisce se lo stato è cambiato. |
| `close(args: object\|string)` | booleano | Chiude la sezione e indica se lo stato è cambiato. |
| `toggle(args: object\|string)` | booleano | Inverte lo stato e indica se è cambiato. |
| `isOpen(id: string)` | booleano | Indica se la sezione è aperta. Una sezione unica in modalità statica rimane aperta. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | Quando una sezione viene aperta o chiusa. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-accordion>`, contratto `smart.accordion`, versione `1.2.6` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente assegna i nomi alle sezioni. Si usa con Tab, Invio, barra spaziatrice, ↓, ↑, Home ed End. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/accordion` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-accordion` |

## Vedi anche

- [Fisarmonica con classi CSS](/it/components/content/accordion/) — la stessa struttura in markup statico.
- [Schede](/it/smart/navigation/tabs/) — per alternare le viste di un oggetto.
