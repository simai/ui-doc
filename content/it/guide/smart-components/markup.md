---
title: "Markup e template"
description: "Definire il markup di un componente con il template predefinito, esprimere lo stato in HTML e idratare nel browser il markup generato dal server."
---

# Markup e template

Lo standard dei componenti smart prevede template HTML con le classi di SIMAI Framework, compilati in fase di build. I componenti della distribuzione attuale generano il markup in JavaScript (`js/templates/`) e includono un’istantanea dell’aspetto iniziale. Vedi [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/). Questa pagina descrive la sintassi dei template, la rappresentazione dello stato nel markup e la generazione dell’HTML iniziale sul server.

## Il template predefinito definisce il markup

Il template `default` definisce il markup del componente con le classi CSS di SIMAI Framework. Un nuovo componente smart può usare direttamente queste classi comuni, senza creare prima un proprio componente basato su classi.

## Sintassi dei template

| Sintassi | Comportamento |
|:---|:---|
| `{{name}}` | Inserisce testo o parte del valore di un attributo. |
| `:attr="name"` | Imposta l’attributo in base al valore. Con `false`, `null` o una stringa vuota lo rimuove. Per `checked`, `value` e `disabled` imposta anche la proprietà DOM. |
| `@event="action"` | Esegue un'azione da `behaviour.js`. |
| `if="name"` | Include l’elemento solo quando il valore è valutato come vero. |
| `each="item in name" key="item.id"` | Ripete un elemento per ogni record. La `key` è obbligatoria. |
| `<x-include name="…">` | Include un frammento di modello fornito da un tratto condiviso. |

- Un nome nel template indica un’impostazione, un valore o un valore calcolato da `behaviour.js`. Puoi usare `!name` e `a || b`. Sposta le espressioni più complesse in un valore calcolato.
- Un blocco `each` può contenere un altro `each` su una lista diversa, per esempio `each="column in columns"`.
- All’interno dell’elemento ripetuto accedi al record con `{{row.x}}`, `:attr="row.x"` o `@event="action(row)"`. Per leggere lo stato del singolo record usa `{{row.@current}}`.
- Un campo di testo riceve gli aggiornamenti di `:value` solo quando non ha il focus: il cursore resta così al suo posto mentre l’utente scrive.
- Durante la transizione i componenti esistenti possono usare i template Lit in JavaScript.

**Compilazione in Lit.** Lo standard definisce una sintassi indipendente dal motore di rendering. La build converte ogni template in un template Lit. Lit gestisce aggiornamenti, ripetizioni con chiave, eventi e scritture di attributi e proprietà. Una build futura potrebbe usare un motore diverso senza cambiare manifesti e template. Lo standard non include un proprio motore.

L’esempio illustra la sintassi. Più avanti, l’istantanea mostra il markup distribuito con `sf-switch`.

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## Stato visibile nel markup

Il markup determina l’aspetto di uno stato. Gli stili possono usare `:checked`, `[disabled]`, `[aria-*]`, oppure attributi e classi prodotti dal template. L’aspetto corretto deve essere disponibile prima dell’esecuzione degli script.

- Dichiara come attributi dell’host gli **stati visibili** che non fanno parte dei valori pubblici del componente, come il raggiungimento di un limite, un valore ereditato o un elemento trascinato sopra un altro elemento:

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  Questi stati non emettono `change`.
- Se l’aspetto dipende da uno di questi stati, esponilo sull’host e dichiaralo in `host-states`. La verifica rifiuta le classi di stato aggiunte da uno script.
- Per il contorno del focus usa `:focus-visible`.

## Markup statico

**Risultato della build.** Per ogni componente la build apre tutti gli esempi in un browser e salva l’HTML generato in un’istantanea. Registra l’istantanea in Git insieme ai sorgenti e distribuiscila con il componente. Vedi [Istantanee generate durante la build](/it/guide/smart-components/first-paint/#istantanee-generate-durante-la-build).

| File | Contenuto |
|:---|:---|
| `static/<template>/<example>.html` | Il markup per l'esempio |
| `static/<template>/<example>.skeleton.html` | Segnaposto per gli esempi in cui i dati arrivano in un secondo momento |
| `static/sheets.json` | Fogli di stile richiesti dal markup (Core, componente, icone, famiglie di utilità) e se `<html>` ha bisogno di una classe di tema |

Ad esempio, l'interruttore richiede dieci fogli di stile oltre a `core.css`, più `theme-light` o `theme-dark` su `<html>`.

**Origine dell’HTML.** Il markup statico serve da primo rendering. I server Larena e Bitrix, le pagine statiche di Docara e la documentazione dei componenti basati su classi possono emettere l’istantanea o generare il template usando le impostazioni dichiarate compatibili con il rendering sul server.

**Quali template supportano il rendering statico?** Ogni nome nel template deve indicare uno dei seguenti elementi:

- Un’impostazione.
- Un valore con un valore predefinito.
- Un valore calcolato dichiarato come funzione pura delle impostazioni, per esempio `"computed": {"state-classes": {"from": ["checked", "disabled"]}}`. Esprimi il calcolo una volta nella sintassi del template o implementalo sia in JavaScript sia nel codice del server.

Fornisci elenchi e oggetti in un blocco JSON sull’host tramite `<script type="application/json" data-sf-settings>`. L’elemento legge i dati prima del primo rendering. Per le informazioni disponibili solo nel browser, come dimensioni, focus o dati della porta, usa `skeleton.html` come alternativa statica. Le dimensioni esterne devono coincidere con quelle del componente caricato. Vedi [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/).

## Idratazione nel browser

Quando un elemento live prende il controllo del markup statico, esso:

1. **Adotta o sostituisce** i nodi figli statici contrassegnati con `data-sf-static` al primo rendering, in un solo fotogramma. Compare una sola copia.
2. **Produce lo stesso DOM** per le stesse impostazioni.
3. **Legge i valori iniziali dagli attributi dell’host.** Le differenze tra i nodi figli statici non possono invertire lo stato del componente.
4. **Invia lo stesso valore del modulo** come markup statico.

L’idratazione è implementata dalla base condivisa degli elementi smart. Una parte all’interno di un genitore reso dal server adotta il proprio markup senza creare duplicati. Il core mantiene visibile la pagina quando questa contiene markup statico o segnaposto. Può nascondere solo gli elementi ancora da definire che non dispongono di nessuno dei due.

Ecco l’istantanea distribuita con `sf-switch` (esempio `reference`, file `static/default/reference.html`). Il server emette direttamente questo file:

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

Il rendering statico si basa sul fatto che lo stato è visibile nel markup. Se lo stile dipendeva da uno script, un interruttore acceso potrebbe inizialmente apparire spento.

## Rendering per le email

I fogli di stile di SIMAI Framework usano `@layer`, `var()`, `:has()` e `light-dark()`. I client di posta eliminano queste funzionalità e i moduli. Per mostrare un componente di visualizzazione in un’email, una fase di build separata produce un template dedicato con stili inline.

## Vedi anche

- [Aspetto](/it/guide/smart-components/look/): scegliere tra un template e un’impostazione.
- [Voci, righe e nodi](/it/guide/smart-components/entries/): stato del singolo record, per esempio `row.@current`.
- [Verifiche](/it/guide/smart-components/quality/): controlli del markup statico e dell’idratazione.
