---
title: "Badge"
description: "Affianca a un oggetto una breve etichetta non interattiva per stato, categoria, versione o numero."
---

# Badge

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Un badge mostra lo stato di un record, una categoria, una versione o il numero di nuovi eventi. Per un’etichetta selezionabile o rimovibile usa i [tag](/it/smart/content/tags/).

Il componente usa le [classi CSS dei badge](/it/components/feedback/badges/), disponibili anche per il markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/badges/overview" label="Stati e contatore"}
:::

## Markup

Indica il testo da visualizzare:

```html
<sf-badge text="Bozza"></sf-badge>
```

Imposta il testo con l’attributo `text`. Per inserire markup personalizzato usa gli slot `text`, `icon-start` e `icon-end`.

## Varianti

Puoi impostare separatamente il rilievo visivo (`appearance`), il ruolo del colore (`scheme`), lo stato semantico (`status`), le dimensioni, l’allineamento al testo, le icone e lo stato di esecuzione.

### Aspetto

`appearance` • predefinito: `tonal` • [attributi](#attributi)

Con `appearance="tonal"` il badge ha uno sfondo tenue (predefinito). Con `outline` ha un contorno; con `main`, uno sfondo pieno. Riserva quest’ultimo ai contatori che richiedono attenzione e imposta `status="error"`.

:::example {id="smart-components/badges/appearance" label="Aspetto del badge"}
:::

Scegli l’aspetto in base alla funzione.

| Funzione | Aspetto |
|:---|:---|
| Stato o valore, per esempio sezione, tag o selezione in una cella | `tonal` con `status` o con il colore del ruolo |
| Versione o tipo accanto al titolo | `outline` |
| Quantità | `tonal` grigio |
| Contatore che richiede attenzione | `main` con `status="error"` |
| Stato di esecuzione | `activity` |

Scegli le dimensioni in base alla posizione del badge, seguendo le convenzioni del Framework.

| Posizione | Dimensione | Impostazione |
|:---|:---|:---|
| Riga di elenco, cella di tabella o riga di campi di dimensione `1/2` o `1` | `1/3` | `line` della stessa dimensione dei campi; aggiungi `tight` negli elenchi e nelle tabelle |
| Riga di dimensione `2` | `1/2` | `line="2"` |
| Titolo di sezione di dimensione `3` | `1` | `line="text"` |
| Accanto al titolo della pagina | `1/2` | `outline` per un’etichetta, `tonal` grigio per un numero |
| Voce del sommario o scheda | — | `line="text"`: il badge segue l’altezza della riga e con una sola cifra è circolare |
| Variazione in un riquadro con un indicatore | Un livello in meno del riquadro | `tonal` con `status` |

### Colore

`scheme`, `status` • [attributi](#attributi)

Con `scheme` scegli il ruolo del colore: `neutral`, `primary`, `secondary`, `tertiary` o `on-surface`. Con `status` indichi lo stato dell’oggetto: `info`, `success`, `warning` o `error`. Lo stato prevale sul ruolo del colore. Usa i ruoli per le categorie ed esprimi lo stato anche nel testo.

:::example {id="smart-components/badges/color" label="Ruoli del colore e stati"}
:::

### Dimensioni

`size` • predefinito: `1/3` • [attributi](#attributi)

Puoi impostare `size` su `1/3` (predefinito), `1/2` o `1`.

:::example {id="smart-components/badges/sizes" label="Dimensioni del badge"}
:::

Lo spazio tra testo e bordo segue `--sf-space-1/2`: 12 px su computer e 8 px su telefono, come nella scala di spaziatura del Framework. La variante compatta `sf-badge--tight` usa la spaziatura prevista per la propria dimensione.

:::example {id="smart-components/badges/tight" label="Spaziatura compatta"}
:::

### Allineamento al testo

`line` • [attributi](#attributi)

Nella cella di una tabella o in una riga di campi imposta `line` su `1/2`, `1` o `2`. Il badge occupa l’altezza di una riga di testo di quella dimensione e la riga mantiene la sua altezza.

:::example {id="smart-components/badges/line" label="Allineamento al testo"}
:::

### Icone

`icon`, `icon-position`, `icon-start` • [attributi](#attributi)

Usa `icon` per inserire un’icona prima del testo e `icon-position="end"` per spostarla dopo il testo. Per mostrare due icone usa `icon-start` e `icon-end`.

:::example {id="smart-components/badges/icons" label="Icone nel badge"}
:::

### Stato di esecuzione

`activity`, `status`, `text` • [attributi](#attributi)

Con `activity` puoi indicare, per esempio, che l’attività è in corso (`running`), in attesa (`waiting`), completata (`done`), interrotta (`stopped`) o fallita (`failed`). Ogni stato ha un’icona e una dicitura nella lingua della pagina. Durante l’esecuzione viene mostrato un indicatore di attesa. Se imposti sia `activity` sia `status` (esito), `activity` determina icona, testo e colore. Puoi sostituire la dicitura e l’icona con `text` e `icon`.

Con `icon-only` rimane visibile solo l’icona e la dicitura diventa il nome accessibile. Questa variante è adatta alle righe di elenco. La riga non è una regione live, quindi gli aggiornamenti non vengono annunciati automaticamente. Quando è attiva la riduzione del movimento l’indicatore rimane fermo.

:::example {id="smart-components/badges/activity" label="Stato di esecuzione"}
:::

## Accessibilità

- Il badge è testo: non riceve il focus e non risponde alla tastiera.
- Il lettore di schermo legge il testo visibile. Se un numero («3») o un’abbreviazione («β») richiede una spiegazione, indica il significato completo in `aria-label`, per esempio «3 errori». Il lettore annuncerà questo nome.
- Un badge senza testo e senza `aria-label`, per esempio un punto o un’icona isolata, è nascosto al lettore di schermo. Fornisci la stessa informazione nel testo adiacente.
- Le icone sono decorative.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | stringa | vuoto | vuoto, `1/2`, `1`, `2`, `text` | Usa l’altezza della riga di testo dei campi della dimensione indicata. Con `text` eredita dimensione e interlinea del testo vicino, senza spaziatura verticale. In una voce del sommario, una scheda o una riga di elenco il contatore resta alto quanto la riga; con una sola cifra è circolare. |
| `appearance` | stringa | `tonal` | `main`, `tonal`, `outline` | Sfondo tenue con `tonal` (predefinito), contorno con `outline` per versione o tipo accanto al titolo, sfondo pieno con `main` per un contatore che richiede attenzione e ha stato `error`. Con un altro colore `main` viene reso come `tonal`; fino al 2027-01-01 l’uso viene registrato in `SF.deprecations`. |
| `scheme` | stringa | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | Ruolo del colore, per esempio `primary`. Accetta anche uno stato come `error`. |
| `status` | stringa | vuoto | vuoto, `info`, `success`, `warning`, `error` | Colore semantico, per esempio `success` o `error`. Accetta anche `danger` come alias di `error`. |
| `hue` | stringa | vuoto | vuoto, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Colore della tavolozza statica per categorie, tag o valori scelti in una cella. La classe `sf-badge--<hue>` usa il tono 50 di una delle sedici tinte, con livello di riempimento 24 e testo `--sf-on-surface` sia nel tema chiaro sia in quello scuro. Se il valore è vuoto, il colore dipende dal ruolo o dallo stato. Lo stato prevale sulla tinta e la variante `outline` conserva i propri colori. Le proprietà `--sf-badge-background-color` e `--sf-badge-color` hanno la precedenza. |
| `activity` | stringa | vuoto | vuoto, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | Indica la fase di esecuzione. Con `running` mostra un indicatore di attesa. Per `waiting` (serve un intervento), `done`, `stopped`, `failed`, `paused` (l’attività può riprendere) e `queued` usa un’icona, un testo e un colore specifici. Prevale su `status` e `scheme`. Gli attributi `text` e `icon` consentono di personalizzare testo e icona. |
| `icon-only` | booleano | falso | — | Per le righe strette mostra solo l’icona in una cornice quadrata. Il testo resta il nome accessibile; in assenza di un’icona resta anche visibile. Mantiene l’aspetto impostato. Fino al 2027-01-01 il precedente attributo `compact` ha lo stesso effetto e ciascun utilizzo viene registrato in `SF.deprecations`. |
| `tight` | booleano | falso | — | Riduce la spaziatura laterale a `--sf-space-1/3` per tabelle, contatori e badge in linea: un livello in meno del predefinito `--sf-space-1/2` (8 px, 4 px in modalità compatta e 8 px su telefono). |
| `text` | stringa | vuoto | — | — |
| `value` | stringa | vuoto | — | Secondo testo dopo il nome, separato da un filetto nello stesso badge, per esempio «sf-wizard \| 1.5.3». La coppia rimane unita: se manca spazio viene troncato il nome, mentre il valore resta intero. Senza l’attributo compare solo il nome. Lo slot `value` accetta markup. La proprietà `value` del componente restituisce l’oggetto di stato; il secondo testo corrisponde alla chiave `value` dell’oggetto. |
| `value-label` | stringa | — | — | Parola letta prima del valore, invisibile sullo schermo. Per esempio il lettore annuncia «sf-wizard, versione 1.5.3». Se vuota viene usata la parola per «valore» nella lingua della pagina. |
| `icon` | stringa | vuoto | — | — |
| `icon-start` | stringa | vuoto | — | — |
| `icon-end` | stringa | vuoto | — | — |
| `icon-position` | stringa | `start` | `start`, `end` | — |
| `aria-label` | stringa | vuoto | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-badge>`, contratto `smart.badge`, versione `1.9.0` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Senza ruolo dedicato per i lettori di schermo. È consigliato un testo o un nome accessibile con `aria-label`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/badge` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-badge` |

## Vedi anche

- [Badge](/it/components/feedback/badges/) — etichette con classi CSS.
- [Tag](/it/smart/content/tags/) — etichette selezionabili o rimovibili.
