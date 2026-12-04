---
title: "Pulsante di aiuto «?»"
description: "Un pulsante accanto all’etichetta apre una breve spiegazione, anche sugli schermi tattili. Il testo può contenere link."
---

# Pulsante di aiuto «?»

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Il pulsante «?» si trova accanto a un’etichetta. Premendolo si apre una breve spiegazione del campo o dell’impostazione. Per mostrare invece il nome di un pulsante con icona al passaggio del puntatore, usa le classi del [suggerimento](/it/components/overlays-media/tooltip/).

## Esempio

:::example {id="smart-components/help-mark/overview" label="Spiegazioni dei campi"}
:::

## Markup

Imposta una spiegazione e un nome accessibile per il pulsante:

```html
<sf-help-mark label="Dettagli sul codice della soluzione"
  text="Nome univoco del modulo in caratteri latini, per esempio simai.billing."></sf-help-mark>
```

- `text` contiene la spiegazione. Per inserire link o elenchi usa lo slot `content`.
- `heading` aggiunge un breve titolo sopra la spiegazione.
- `label` assegna il nome accessibile del pulsante. Il valore predefinito in italiano è «Maggiori informazioni».

```html
<sf-help-mark label="Dettagli sui livelli di accesso">
  <div slot="content">I permessi dipendono dai ruoli. Consulta la <a class="sf-link" href="/help/access">guida agli accessi</a>.</div>
</sf-help-mark>
```

La larghezza massima della spiegazione è di 20rem.

## Varianti

### Aspetto

Il simbolo «?» è privo di sfondo e bordo. Il colore dell’icona è più tenue rispetto al testo dell’etichetta. Al passaggio del puntatore assume il colore del testo; quando riceve il focus da tastiera compare un contorno. Il pulsante rimane così riconoscibile accanto al nome del campo.

:::example {id="smart-components/help-mark/look" label="Simbolo accanto a un’etichetta o a una riga"}
:::

### Dimensione

`size` • predefinito: `1/2` • [attributi](#attributi)

`size` accetta `1/3`, `1/2` (predefinito) o `1`. Il pulsante è centrato nella riga di testo o dell’etichetta e può sporgere senza aumentarne l’altezza. Usa `1/3` accanto all’etichetta di un campo.

:::example {id="smart-components/help-mark/sizes" label="Dimensioni del simbolo"}
:::

### Posizione

`placement` • predefinito: `auto` • [attributi](#attributi)

Con `auto` (predefinito), la spiegazione si apre sotto il pulsante o sul lato opposto se manca spazio. Le altre posizioni sono `top`, `bottom`, `start` ed `end`.

:::example {id="smart-components/help-mark/placement" label="Posizione della spiegazione"}
:::

## Comportamento

### Pulsante di aiuto o suggerimento

| | [Suggerimento](/it/smart/feedback/tooltip/) | Pulsante di aiuto «?» |
|:---|:---|:---|
| Uso | Nome breve di un pulsante con icona, come «Elimina» o «Copia» | Spiegazione di un campo o di un’impostazione |
| Apertura | Al passaggio del puntatore o al focus; scompare automaticamente | Alla pressione; rimane aperto fino alla chiusura |
| Schermo tattile | No | Sì |
| Link nel contenuto | No | Sì |

### Apertura e chiusura

Per aprire la spiegazione, fai clic, tocca il pulsante oppure premi `Invio` o la barra spaziatrice. Il passaggio del puntatore lascia la spiegazione chiusa. Premi di nuovo il pulsante o `Esc`, oppure fai clic all’esterno, per chiuderla. Da JavaScript usa `open()` e `close()`. Il componente emette rispettivamente `sf-help-mark-opened` e `sf-help-mark-closed`.

### Accanto all’etichetta di un campo

```html
<label for="solution-code">Codice della soluzione</label>
<sf-help-mark label="Dettagli sul codice della soluzione" heading="Codice della soluzione" size="1/3"
              text="Nome univoco del modulo in caratteri latini, per esempio simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

Posiziona il pulsante accanto a `<label>`. Se lo inserisci al suo interno, diventa il controllo associato all’etichetta: facendo clic sul testo si apre la spiegazione e il campo non riceve il focus. Per il markup completo vedi [Campi di testo → Suggerimento accanto all’etichetta](/it/components/forms/inputs/#suggerimento-accanto-all-etichetta).

## Accessibilità

- Imposta `label` con un nome che identifichi la spiegazione, per esempio «Dettagli sul codice della soluzione». Il valore predefinito in italiano è «Maggiori informazioni». Il nome compare solo in `aria-label`: il pulsante è privo di `title`, così il lettore di schermo non ripete lo stesso testo come descrizione.
- Il pulsante espone `aria-expanded`. All’apertura la spiegazione viene annunciata senza interrompere la lettura in corso e il focus rimane sul pulsante.
- Se la spiegazione contiene un link o un altro controllo, `Tab` vi sposta il focus. Quando il focus esce sia dal pulsante sia dalla spiegazione, questa si chiude. In assenza di controlli, `Tab` passa all’elemento successivo e la spiegazione rimane aperta fino a `Esc`, a una nuova pressione del pulsante o a un clic all’esterno.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `text` | stringa | vuoto | — | Testo della spiegazione. Per link ed elenchi usa lo slot `content`. |
| `heading` | stringa | vuoto | — | Titolo facoltativo sopra la spiegazione. Viene letto per primo all’apertura. Il nome precedente `title` era previsto fino al 2026-12-01. |
| `label` | stringa | — | — | Nome accessibile del pulsante. Personalizza il valore predefinito «Maggiori informazioni» con il tema dell’aiuto, per esempio «Dettagli sul codice della soluzione». |
| `size` | stringa | `1/2` | `1/3`, `1/2`, `1` | Livello della scala delle icone. Il simbolo si allinea all’etichetta; l’area attivabile misura almeno 24 px (28 px sul desktop al livello `1/3`). |
| `placement` | stringa | `auto` | `auto`, `top`, `bottom`, `start`, `end` | Posizione della spiegazione rispetto al pulsante. Con `auto` si apre in basso e cambia lato se lo spazio è insufficiente. |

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
| `open()` | oggetto | Apre la spiegazione. |
| `close()` | oggetto | Chiude la spiegazione. |

### Eventi

Gli eventi vengono emessi dall’elemento e risalgono il DOM. I verbi dei nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi dell’elemento base vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-help-mark-opened` | oggetto vuoto | All’apertura della spiegazione. |
| `sf-help-mark-closed` | oggetto vuoto | Alla chiusura della spiegazione. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-help-mark>`, contratto `smart.help-mark`, versione `1.7.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Funziona in Studio. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciato come pulsante. È consigliata un’etichetta o un nome tramite `aria-label`. Tasti supportati: `Invio`, barra spaziatrice, `Esc`, `Tab`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## Vedi anche

- [Suggerimento](/it/smart/feedback/tooltip/)
- [Pannello a comparsa](/it/smart/overlays/popover/)
