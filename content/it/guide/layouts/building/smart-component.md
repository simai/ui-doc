---
title: "Componenti smart in un layout"
description: "Un componente smart può esporre un tipo di nodo per i layout tramite un contratto dichiarativo."
---

# Componenti smart in un layout

Un componente smart può diventare un nodo in un layout. Il suo contratto determina quali impostazioni accetta il nodo e cosa emana il render.

## Componenti smart e componenti compositi in un layout

I componenti smart espongono i tipi di nodi di layout attraverso un contratto dichiarativo. Per il loro comportamento, eventi, stati e porte host, vedere [Composizioni](/it/guide/smart-components/assemblies/) e [Dati del server](/it/guide/smart-components/data/).

Prima di utilizzare un componente del catalogo in un layout slot, controlla che abbia un contratto dichiarativo pubblicato e verificato.

## Contratto dichiarativo

Prima di poter inserire un componente smart in un layout, il componente deve **pubblicare un contratto dichiarativo**. Nel manifest, la sezione `composition.declarative` dichiara il nome del tipo, le impostazioni ammesse, gli slot, il renderer e le risorse. Il framework ricava da questa sezione il manifest del tipo di composizione tramite `compositionTypeFromSmartManifest`.

I campi obbligatori sono `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer` e `assets`. Quelli facoltativi sono `presentation`, `data`, `events`, `persistence` e `host_port`. La porta host collega il componente all’applicazione. Vedi [Porti e suite di prova](/it/guide/standards/ports/).

Si applicano le seguenti norme:

- Il campo `props` di un nodo può contenere solo impostazioni elencate in `composition.declarative.props`. Ciascuna impostazione deve essere presente anche nella sezione `inputs` del manifest del componente. Qualsiasi altra impostazione produce `schema_additional_property`, anche se il componente la accetta in HTML.
- Utilizzare il tipo dichiarato per l'attributo nel manifesto. Per un'impostazione stringa, scrivere `"size": "1"`. Il numero `1` produce `schema_enum`. Per i boolean, utilizzare `true` o `false`.
- I contratti di dati del componente descrivono dati forniti da applicazioni come righe di tabella e colonne. Passa questi come dati, al di fuori dell'elenco degli attributi.
- Dichiara gli eventi esplicitamente usando i nomi della sezione `events` del manifest.

Nella distribuzione del framework il pulsante pubblica un contratto dichiarativo per `smart.button`. I componenti dei pacchetti di prodotto pubblicano i contratti nei rispettivi manifest. Per esempio, la tabella `pro` espone `smart.data-view` con i dati `columns` e `rows`. Per l’elenco aggiornato, consulta `composition.declarative` nei manifest in `distr/smart/<folder>/smart.manifest.json` della distribuzione `ui` oppure in `src/smart/<folder>/smart.manifest.json` del pacchetto.

Un nodo `smart.button` accetta `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle` e `aria-label`. I valori corrispondono a quelli di [attributi pulsante](/it/smart/actions/buttons/). Usa `appearance` per lo stile del pulsante. Il vecchio nome `type` non è valido in un Document di layout.

## Come si genera l’HTML di un nodo smart

L'esempio seguente definisce un nodo pulsante:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "Contattaci", "native-type": "button"}
}
```

Il renderer `custom-element` genera un tag `<sf-button>` con `native-type="button"` e le impostazioni `text` specificate. Esegue l’escape dei valori prima di scriverli come attributi. Il risultato di `render()` elenca la risorsa `smart/button` dichiarata e aggiunge a `hydration` una voce che identifica il nodo da rendere interattivo nel browser. Loader lo inizializza come qualsiasi altro componente smart della pagina.

Per utilizzare `smart.button`, estendere il registro incorporato con il suo tipo. La distribuzione include il manifest pulsante accanto al codice componente. Utilizzare `extendRegistry` per combinarlo con i tipi incorporati:

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

Qui, il Document chiamato `doc` contiene una sezione con un titolo e due colonne. La prima colonna contiene un paragrafo. La seconda contiene il nodo pulsante mostrato sopra.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "Chi siamo"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Progettiamo interfacce."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "Contattaci", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

Per questo Document, `result.html` contiene:

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">Chi siamo</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">Progettiamo interfacce.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="Contattaci"></sf-button></div></div></div></div></section></main>
```

Il renderer genera gli attributi dei nodi smart in ordine alfabetico perché la normalizzazione ordina le chiavi delle proprietà. Per esempio, `native-type` precede sempre `text`, indipendentemente dal loro ordine nell’input. Una proprietà specificata esplicitamente rimane un attributo anche se ha il valore predefinito.

`result.assets` è `["composition/layout", "smart/button"]`. Il valore di `result.hydration` è `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

Dopo l’inserimento di `result.html` nella pagina, Loader trova `<sf-button>` e carica il pulsante. I tipi integrati non includono un renderer per pulsanti basati su classi, quindi una pagina con questo nodo smart richiede Loader. Per generare un pulsante basato su classi come `<button class="sf-button …">`, fornisci un renderer [tipo personalizzato](/it/guide/layouts/reference/custom-type/). Il codice che richiede la definizione dell’elemento può attendere `SF.whenDefined('sf-button')` o `customElements.whenDefined('sf-button')`. Vedi [Eventi di caricamento](/it/guide/connection/loader/#eventi-del-loader). Il pulsante usa l’evento standard `click` per l’attivazione sia con il mouse sia con la tastiera. Puoi delegare la gestione a un elemento padre comune.

`createRegistry(list)` usa l’elenco fornito come intero registro. Un registro che contiene solo il tipo del pulsante rifiuta un Document con `layout.page` segnalando `type_unknown`. Per aggiungere un tipo personalizzato mantenendo quelli integrati, usa `extendRegistry`.

Il Document non contiene gestori JavaScript. Il componente segnala azioni attraverso eventi, e il progetto decide come rispondere. Vedi [Componenti smart](/it/guide/smart-components/).

## Vedi anche

- [Composizioni](/it/guide/smart-components/assemblies/) e [Dati del server](/it/guide/smart-components/data/) coprono componenti compositi, rotte e porte host.
- [Tipi integrati](/it/guide/layouts/introduction/levels/#tipi-integrati) descrive `layout.scope`.
- [Dove trovare la specifica](/it/guide/layouts/reference/specification/) descrive il pacchetto di routing Composition.
