---
title: "Impostazioni di visualizzazione"
description: "Regola le dimensioni del testo, i colori, la spaziatura, le immagini e il movimento in tutto il sito."
---

# Impostazioni di visualizzazione

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Le impostazioni di visualizzazione consentono di ingrandire il testo, cambiare schema di colori, aumentare la spaziatura, mostrare le immagini in scala di grigi, nasconderle o ridurre il movimento. Sono utili quando le preferenze del dispositivo non bastano. Il pannello salva la scelta e il nucleo di SIMAI Framework la applica su tutte le pagine, anche dove il pannello è assente. Il componente è adatto, per esempio, ai siti di scuole, biblioteche e altri servizi frequentati da un pubblico eterogeneo. Per distinguere queste preferenze dai requisiti di accessibilità del sito, vedi [Impostazioni di visualizzazione](/it/guide/accessibility/display-settings/).

## Esempio

L’esempio riproduce una pagina di biblioteca con intestazione, notizie, avvisi, schede, tabella, modulo e codice. Apri le impostazioni di visualizzazione sopra l’intestazione e prova a ingrandire il testo, aumentare la spaziatura o nascondere le immagini. La scelta interessa l’intera pagina. `Escape` chiude il pannello. Il codice si trova nella scheda JavaScript.

:::example {id="smart-components/display-settings/overview" label="Pagina del sito con il pannello sopra l'intestazione" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

Nel riquadro di questo esempio gli stili della documentazione prevalgono sullo schema cromatico scelto. In una pagina autonoma del sito, lo schema cambia i colori di testo, bordi, pulsanti, indicatori e link.

## Markup

```html
<sf-display-settings label="Versione per i disabili visivi"></sf-display-settings>
```

- `label` imposta l’etichetta del pulsante e il nome del pannello. Il nome predefinito indica le impostazioni di visualizzazione. Alcuni siti russi conservano la dicitura tradizionale «Versione per ipovedenti» per chi è abituato a cercarla.
- Il pannello conserva la scelta nel browser e il nucleo del Framework la applica su tutte le pagine senza altra configurazione.

## Varianti

### Pulsante o pannello

`layout` • valore predefinito `disclosure` • [riferimento](#attributi)

| Valore | Quando usarlo |
| :--- | :--- |
| `disclosure` | Un pulsante nell’intestazione o nel piè di pagina apre il pannello subito sotto. |
| `panel` | Il pannello resta aperto senza un pulsante di attivazione. Usa questa variante per una pagina di impostazioni o per il piè di pagina. |

:::example {id="smart-components/display-settings/panel" label="Pannello sulla pagina" preview=sandbox}
:::

### Carattere e link

`show-font`, `show-links` • disattivati per impostazione predefinita • [riferimento](#attributi)

L’autore del sito può abilitare altri due gruppi. «Carattere» offre il carattere del sito, un carattere con grazie o uno senza grazie. «Link» permette di sottolineare i collegamenti. Negli schemi cromatici dedicati, i link sono sempre sottolineati.

:::example {id="smart-components/display-settings/extra" label="Opzioni di carattere e collegamento" preview=sandbox}
:::

## Comportamento

### Contenuto del pannello

| Gruppo | Varianti |
| :--- | :--- |
| Testo | 100, 125, 150, 175 e 200%. Sono percentuali della dimensione del testo impostata nel browser, che rimane il riferimento. |
| Colore | Colori del sito, nero su bianco, bianco su nero, giallo su nero, blu su azzurro oppure marrone su crema. |
| Spaziatura | Normale o più ampia linea, paragrafo, lettera e spaziatura delle parole, secondo WCAG 1.4.12. |
| Immagini | A colori, in scala di grigi o nascoste. Quando un’immagine è nascosta, viene mostrato il suo testo `alt`. |
| Mozione | Seguire il sistema o interrompere animazioni e transizioni. |
| Aspetto predefinito | Ripristinare l'aspetto del sito e le scelte salvate chiare. |

Quando il sistema usa i colori forzati (`forced-colors`), il gruppo «Colore» viene disabilitato e spiega che i colori sono gestiti dal sistema. Se il dispositivo riduce già il movimento, il gruppo «Movimento» lo segnala.

### Memorizzazione delle preferenze

La scelta rimane in `localStorage` nel browser, senza cookie o invio al server. Il nucleo la applica a `<html>` tramite gli attributi `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font` e `data-sf-links`. Anche il sito può impostarli direttamente. Per leggere o scrivere le preferenze da JavaScript usa [`SF.displaySettings`](/it/guide/functions/person/display-settings/).

### Evento di modifica e ripristino

Dopo una modifica viene emesso `sf-display-settings-change` con `{settings, previous, setting}`. Il campo `setting` identifica la preferenza modificata (`scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links`) oppure `reset`. Quando arriva l’evento, la pagina riflette già la scelta. La proprietà di sola lettura `settings` espone i valori correnti. Il metodo `reset()` equivale al comando di ripristino della visualizzazione standard.

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### Aspetto

Variabili pubbliche: `--sf-display-settings-background` per lo sfondo del pannello, `--sf-display-settings-border-color` per il bordo, `--sf-display-settings-label-color` per le etichette dei gruppi, `--sf-display-settings-gap` per la distanza tra gruppi e `--sf-display-settings-group-gap` per lo spazio all’interno di ciascun gruppo.

## Accessibilità

- Il comando di apertura è un pulsante nativo con `aria-expanded`. `Escape` chiude il pannello e riporta il focus sul pulsante.
- Il pannello è un gruppo che ricava il nome da `label`. Ogni impostazione forma un gruppo con un’etichetta. I pulsanti di scelta usano `aria-pressed`. I comandi «A−» e «A+» hanno nomi accessibili espliciti: «Riduci il testo» e «Ingrandisci il testo».
- Il pannello offre un modo aggiuntivo di personalizzare la lettura. L’etichetta e il testo vicino non devono promettere la conformità del sito a uno standard. La conformità alle WCAG riguarda l’intero sito.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `label` | stringa | — | — | Etichetta del pulsante e nome del pannello. Il valore predefinito indica le impostazioni di visualizzazione. I siti russi possono mantenere la dicitura tradizionale «Versione per ipovedenti». |
| `layout` | stringa | `disclosure` | `disclosure`, `panel` | `disclosure` mostra un pulsante che apre il pannello sottostante (`aria-expanded`). Esc chiude il pannello e riporta il focus sul pulsante. Con `panel` il pannello resta aperto senza pulsante, ad esempio in una pagina dedicata o nel piè di pagina. |
| `open` | sì/no | no | — | Indica se il pannello nella variante `disclosure` è aperto. Il pulsante alterna i due stati ed Esc lo chiude. |
| `show-font` | sì/no | no | — | Mostra il gruppo «Carattere», che offre il carattere del sito o un carattere di sistema senza grazie (`--sf-sans`) o con grazie (`--sf-serif`). Il gruppo è facoltativo e disattivato per impostazione predefinita. |
| `show-links` | sì/no | no | — | Mostra la scelta «Sottolinea i link». L’autore del sito può abilitarla. Negli schemi cromatici dedicati, i link restano sempre sottolineati. |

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
| `reset()` | oggetto | Ripristina la visualizzazione standard del sito ed elimina le preferenze memorizzate. Viene emesso `change` con `setting` `reset`. Se le impostazioni sono già quelle iniziali, restituisce `{reason: unchanged}`. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | Viene emesso dopo una modifica o il ripristino dei valori standard, quando la pagina mostra già il risultato e il browser ha memorizzato la scelta. Non invia dati al server. La pagina può ascoltarlo per reagire alla modifica. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-display-settings>`, contratto `smart.display-settings` versione `1.3.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente espone un gruppo, che richiede un’etichetta o `aria-label`. Tab raggiunge il pulsante di apertura e ogni pulsante del pannello. Invio o Spazio attivano il controllo. Nella variante `disclosure`, Esc chiude il pannello aperto e riporta il focus sul pulsante di apertura. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## Vedi anche

- [Visualizza impostazioni ](/it/guide/accessibility/display-settings/)  spiega lo scopo e l'ambito del pannello.
- [`SF.displaySettings`](/it/guide/functions/person/display-settings/) per modificare le preferenze da JavaScript.
- [Impostazioni ](/it/smart/navigation/settings/)  fornisce un menu di impostazioni del prodotto per tema, lingua e dimensione del testo.
- [Selettore lingua ](/it/smart/navigation/language/) 
