---
title: "Selettore di profili"
description: "Permette di scegliere, creare, rinominare, eliminare e ripristinare un profilo nello stesso pannello. Il sito conserva i profili e i relativi permessi."
---

# Selettore di profili

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.3]{variant=outline scheme=on-surface size=1/2}

Il selettore riunisce in un unico pannello i profili del menu, le viste dei record e altri elementi configurabili tramite profili. Quando è chiuso mostra un pulsante simile a un campo, ad esempio «Profilo: Standard». Aprendolo si gestiscono i profili sul posto. Lo usano il menu di amministrazione e la vista delle proprietà di Larena.

## Esempio

:::example {id="smart-components/profile-picker/overview" label="Profili"}
:::

## Markup

Nel markup si impostano l’etichetta e il profilo corrente. Il codice del sito fornisce l’elenco dei profili e i permessi:

```html
<sf-profile-picker label="Profilo" current="regular" resettable></sf-profile-picker>
```

`label` indica il nome usato nel contesto («Profilo», «Vista»). Se manca, compare «Profilo» nella lingua della pagina. `current` identifica il profilo corrente. `resettable` mostra «Ripristina il profilo predefinito» in fondo al pannello. `message` mostra nel pannello il motivo per cui il sito ha rifiutato l’ultima azione.

Proprietà da impostare nel codice:

- `profiles` contiene l’elenco `{id, label, shared, builtin, editable}`. `editable: false` consente di selezionare il profilo ma impedisce di modificarlo. `builtin` indica il profilo predefinito, protetto da rinomina ed eliminazione.
- `rights.create` contiene `{personal, shared}` e indica quali profili può creare l’utente. Ogni utente può avere un solo profilo personale. Se esiste già, il sito passa `personal: false`.

## Varianti

### Dimensione

`size` accetta `1/2` (valore predefinito) o `1`.

:::example {id="smart-components/profile-picker/sizes" label="Dimensione"}
:::

## Stati

### Stato disabilitato

`disabled` disabilita il selettore di profili.

:::example {id="smart-components/profile-picker/state-disabled" label="Stato disabilitato"}
:::

## Comportamento

### Contenuto del pannello

- Ogni riga mostra l’icona del profilo (persona per quello personale, gruppo per quello condiviso), il nome e l’etichetta «Personale» o «Per tutti». Un segno di spunta identifica il profilo corrente.
- «Rinomina» ed «Elimina» sono disponibili direttamente sulla riga, che chiede conferma prima dell’eliminazione. Un lucchetto indica i profili per cui mancano i permessi. Il profilo predefinito non offre queste azioni.
- «Nuovo profilo…» apre un modulo nell’elenco con un campo per il nome e la scelta «Personale / Per tutti». Il nuovo profilo è una copia di quello corrente.
- «Ripristina il profilo predefinito» appare in fondo al pannello se è impostato `resettable`.

I metodi `open()`, `close()` e `toggle()` consentono di aprire e chiudere il pannello dal codice.

### Il sito gestisce profili e permessi

Il componente segnala l’azione richiesta dall’utente. Il sito risponde fornendo il nuovo elenco `profiles` e l’attributo `current`, oppure il motivo del rifiuto in `message`.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: 'Normale', shared: true, builtin: true},
  {id: 'editors', label: 'Redattori', shared: true},
  {id: 'mine', label: 'Personale', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| Evento | `detail` | Azione richiesta |
| :--- | :--- | :--- |
| `sf-profile-picker-select` | `{id}` | Selezionare un profilo |
| `sf-profile-picker-create` | `{label, shared, from}` | Creare un profilo come copia di `from` |
| `sf-profile-picker-rename` | `{id, label}` | Rinominare il profilo |
| `sf-profile-picker-delete` | `{id}` | Eliminare il profilo |
| `sf-profile-picker-reset` | `{id}` | Ripristinare il profilo predefinito |

Per i nomi precedenti degli eventi consulta [Nomi precedenti](/it/guide/smart-components/names/).

## Accessibilità

- I tasti freccia, `Home` e `End` spostano il focus tra le righe. `Enter` seleziona, `F2` rinomina e `Delete` elimina il profilo.
- `Escape` chiude prima il modulo, poi il pannello.
- Le etichette predefinite seguono la lingua della pagina.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `label` | stringa | — | — | Nome del profilo in questo contesto («Profilo», «Vista»). Se manca, compare «Profilo» nella lingua della pagina. |
| `size` | stringa | `1` | `1/2`, `1` | Livello dimensionale del pulsante di apertura, delle righe e del pannello. Il valore predefinito è `1`: nell’interfaccia di amministrazione compatta il livello più piccolo proviene da `data-sf-density`, mentre sul telefono segue la scala dimensionale (C22: la compattezza non richiede un `1/2` manuale). Il valore esplicito `1/2` continua a essere applicato. |
| `resettable` | sì/no | no | — | Mostra «Ripristina le impostazioni comuni» in fondo al pannello. |
| `message` | stringa | vuoto | — | Motivo per cui l’applicazione ha rifiutato l’ultima azione. Compare nel pannello. |
| `disabled` | sì/no | no | — | — |
| `current` | stringa | vuoto | — | Identificatore del profilo corrente. |
| `profiles` | elenco | — | — | Profili proposti dall’applicazione, `[{id, label, shared, builtin, editable}]`. `builtin` indica il profilo predefinito, protetto da rinomina ed eliminazione. Con `editable: false` il profilo si può selezionare ma non modificare. È l’applicazione ad aggiornare l’elenco. |
| `rights` | oggetto | — | — | Tipi di profilo che l’utente può creare, `{create: {personal, shared}}`. Se entrambi sono disabilitati, il selettore non propone un nuovo profilo. L’opzione `resettable` controlla il ripristino. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `open()` | oggetto | Apre il pannello. |
| `close()` | oggetto | Chiude il pannello. |
| `toggle()` | oggetto | Alterna apertura e chiusura del pannello. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-profile-picker>`, contratto `smart.profile-picker` versione `1.9.3` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo lo annuncia come menu. È consigliata un’etichetta o `aria-label`. Tasti supportati: `↑`, `↓`, `Home`, `End`, `Enter`, `Spazio`, `F2`, `Delete`, `Esc`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/profile-picker` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-profile-picker` |

## Vedi anche

- [Vista delle proprietà](/it/sets/view/properties/)
- [Menu di amministrazione](/it/sets/admin/admin-menu/)
