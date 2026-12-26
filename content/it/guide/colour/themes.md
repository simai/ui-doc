---
title: "Temi"
description: "Il tema determina i valori assegnati ai ruoli dei colori."
---

# Temi

Il tema cambia i valori dei ruoli dei colori mantenendo lo stesso markup. Questa pagina descrive i temi chiaro e scuro, la scelta del tema e la relativa API, la creazione di un tema di progetto e i controlli disponibili.

## Temi

Il tema determina i valori dei ruoli dei colori. Il framework fornisce un tema chiaro e uno scuro. Lo stesso markup funziona con entrambi e il nucleo seleziona automaticamente il tema da usare.

### Come funziona un tema

I temi si attivano con le classi `.theme-light` e `.theme-dark`. La classe del tema imposta solo `color-scheme`:

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

Tutti i ruoli sono dichiarati **una sola volta**. I valori per i due temi compaiono insieme nella funzione `light-dark()`:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

Il browser usa il primo valore con `color-scheme: light` e il secondo con `dark`. In questo modo ogni ruolo ha un valore per entrambi i temi.

Anche gli elementi di sistema, come le barre di scorrimento, i campi nativi e le caselle di controllo, seguono `color-scheme` e rimangono coerenti con il tema.

### Come viene scelto il tema della pagina

Il nucleo sceglie il tema prima della prima visualizzazione e aggiunge la classe a `<html>`:

1. Se esiste una preferenza esplicita salvata nel cookie `sf-theme` con valore `light` o `dark`, usa quel valore.
2. Altrimenti segue l’impostazione del dispositivo (`prefers-color-scheme`) e risponde in tempo reale alle sue variazioni.

Il Loader gestisce la preferenza. L’esempio mostra tre chiamate e l’ascolto dell’evento di cambio tema:

```js
SF.Loader.setTheme('dark');    // Salva una preferenza esplicita
SF.Loader.setTheme('system');  // Torna a seguire il sistema
SF.Loader.changeTheme();       // Alterna il tema chiaro e quello scuro

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

Contenuto di `detail` nell’evento `sf-theme-change`:

| Campo | Valori | Significato |
|:---|:---|:---|
| `theme` | `light`, `dark` | Tema attivo sulla pagina |
| `preference` | `system`, `light`, `dark` | Preferenza dell’utente. Con `system` non è stata salvata una scelta esplicita (il cookie `sf-theme` è assente) e il tema segue il sistema |

Il nucleo emette `sf-theme-change` all’avvio con i valori iniziali e successivamente a ogni variazione del tema o della preferenza. Dopo l’avvio puoi leggere i valori correnti dalle proprietà di sola lettura del Loader:

```js
SF.Loader.theme;            // 'light' o 'dark'
SF.Loader.themePreference;  // 'system', 'light' o 'dark'
```

Per aggiungere un selettore di tema, usa un pulsante con la classe `.sf-theme-button`. Con l’attributo `data-theme="system|light|dark"` il pulsante seleziona una preferenza precisa. Il framework aggiorna l’attributo `aria-pressed` e la classe `active`, che dà al pulsante l’aspetto premuto:

- Un pulsante con `data-theme` risulta premuto quando il suo valore coincide con la preferenza corrente (`preference`). Il pulsante `system` rimane premuto finché manca una preferenza esplicita.
- Un pulsante senza `data-theme` alterna i temi. Risulta premuto quando la pagina usa il tema scuro.

Ogni pulsante del gruppo è un selettore indipendente con `aria-pressed`. L’attributo si usa quindi anche nei gruppi con più pulsanti.

Se il progetto gestisce direttamente il tema, disattiva la scelta automatica con `window.SF_BOOT_CONFIG = { theme: false }`. In questo caso imposta la classe del tema su `<html>` nel markup: senza la classe i ruoli non vengono dichiarati ([Dove sono dichiarati i token](/it/guide/colour/design-tokens/#dove-sono-dichiarati-i-token)).

### Una sezione con un tema diverso

Il nucleo imposta i colori della pagina. Lo stile base di `body` in `core.css` applica lo sfondo `--sf-surface-page` e il colore del testo `--sf-on-surface` ([Contenuto dei livelli](/it/guide/colour/cascade-layers/#contenuto-dei-livelli)). Con il tema su `<html>` non occorre specificare un altro sfondo per la pagina.

Puoi assegnare la classe di un tema anche a una parte della pagina, per esempio per inserire una sezione scura in una pagina chiara. La classe aggiorna i ruoli e imposta il colore del testo del tema (`--sf-on-surface`), quindi all’interno non occorre aggiungere `color-on-surface`. La classe **non imposta lo sfondo**: assegna alla sezione uno sfondo del suo tema.

```html
<section class="theme-dark bg-surface-page">
  Sezione scura su una pagina chiara
</section>
```

Senza uno sfondo proprio, i ruoli semitrasparenti di campi riempiti, blocchi di codice e pulsanti tonali lasciano intravedere la pagina. Il testo chiaro del tema scuro finirebbe direttamente sullo sfondo chiaro.

Per un singolo elemento che deve apparire scuro con entrambi i temi, usa la coppia inversa `--sf-surface-inverse` / `--sf-on-surface-inverse` oppure i ruoli fissi `-fixed`.

### Tema personalizzato del progetto

Il [campo per il colore del marchio](/it/smart/forms/color/#colore-del-marchio) può creare un tema partendo da un solo colore. Restituisce le primitive della palette, cioè i toni e i rispettivi livelli semitrasparenti, come regola CSS da inserire nel livello del progetto. Il tema del progetto ridefinisce primitive o ruoli in un foglio CSS caricato dopo `core.css` ([Come sovrascrivere i valori](/it/guide/colour/cascade-layers/#come-sovrascrivere-i-valori)). Mantieni intatto il nucleo compilato. L’esempio mostra tre possibilità:

```css
@layer project {
/* Palette personalizzata: i ruoli fanno riferimento alle primitive e si aggiornano automaticamente. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

/* Ruolo personalizzato per entrambi i temi. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

/* Oppure per un solo tema. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

Regole:

- **Dichiara le primitive su `:root`.** La funzione `light-dark()` sceglie il valore dopo la risoluzione di `var()`, quindi il nuovo tono funziona subito in entrambi i temi.
- **Dichiara i ruoli sulle classi del tema.** Un ruolo appartiene all’elemento che porta la classe. Una sezione con un altro tema lo dichiara di nuovo: un valore su `:root` non arriverebbe fino a quella sezione.
- Per personalizzare superfici, ombre e bordi, modifica i ruoli corrispondenti (`--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay`, `--sf-outline`). I componenti ne erediteranno i valori.

### Temi aggiuntivi

Il framework fornisce i temi chiaro e scuro. Un progetto che richiede un tema aggiuntivo, per esempio attenuato, ad alto contrasto o colorato, può seguire lo stesso procedimento: crea una classe che imposti `color-scheme` e ridefinisci le primitive o i ruoli all’interno della classe.

### Vedi anche

- [Dove sono dichiarati i token](/it/guide/colour/design-tokens/#dove-sono-dichiarati-i-token) — dichiarazione dei ruoli.
- [Come sovrascrivere i valori](/it/guide/colour/cascade-layers/#come-sovrascrivere-i-valori) — perché il CSS del progetto prevale su quello del framework.
- [Sostituire una palette](/it/guide/colour/palettes/#sostituire-una-palette) — nuovi toni per il colore del marchio.
- [Verifiche](#verifiche) — contratto `theme-owner`.
- [Personalizzare il design](#personalizzare-il-design) — come cambiare l’aspetto dei componenti.
- [Selettore del tema](/it/components/tools/theme/) — pulsante `.sf-theme-button` nel catalogo.

## Relazione con componenti e utility

Token, colori e temi costituiscono il vocabolario comune dei livelli del framework. Questa sezione mostra come utility, componenti e componenti smart utilizzano i ruoli e perché adottano un nuovo tema senza modifiche al loro codice.

### Livelli del framework e ruoli

Le **utility** ([Colori](/it/guide/utilities/values/#colori)) applicano direttamente i ruoli. La classe `color-primary` imposta `color: var(--sf-primary)`, `bg-surface-container` lo sfondo di un contenitore, `border-outline` il bordo di un controllo e `hover:bg-primary` lo stato al passaggio del puntatore. Il colore proviene dal tema e cambia insieme a questo. Il riferimento delle utility elenca tutte le classi per il colore.

I **componenti** ([Anatomia di un componente](/it/guide/components/what-is/#struttura-interna-di-un-componente) e [Impostazioni comuni ai componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti)) applicano i ruoli tramite i propri token. L’impostazione `scheme` seleziona la famiglia di ruoli, `status` la famiglia di stato e `appearance` una variante nella famiglia (riempimento pieno, contenitore o contorno). Ogni aspetto è quindi disponibile in ogni schema. Il componente cambia colore seguendo il tema.

I **componenti smart** ([Componenti smart](/it/guide/smart-components/)) generano le stesse classi dei componenti e ne usano i token. Non introducono stili propri.

I **livelli della cascata** ([Livelli della cascata](/it/guide/colour/cascade-layers/)) determinano la precedenza: il componente prevale sull’utility, lo stato sulla personalizzazione e gli stili del progetto fuori da un livello su tutti gli altri.

### Schema generale

```text
palette (primitive, :root)
└─ ruoli (classi del tema, light-dark)
   ├─ token dei componenti → componenti e componenti smart
   └─ utility di colore, sfondo, bordo ed elevazione
```

Scegli cosa modificare in base all’obiettivo:

- Per i colori del marchio, cambia la palette.
- Per una regola comune, cambia il ruolo.
- Per cambiare la struttura visiva di un componente smart, modifica il suo template ([Markup e template](/it/guide/smart-components/markup/)).

In tutti e tre i casi puoi lasciare intatti il componente e le sue variabili interne ([Personalizzare il design](#personalizzare-il-design)).

### Vedi anche

- [Colori](/it/guide/utilities/values/#colori) — utility di colore.
- [Anatomia di un componente](/it/guide/components/what-is/#struttura-interna-di-un-componente) e [Impostazioni comuni ai componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti) — componenti e configurazione.
- [Componenti smart](/it/guide/smart-components/) — componenti smart e relativi template.

## Verifiche

Il framework verifica il sistema di colori mediante test di contratto sui sorgenti. Per i progetti, questi contratti elencano i requisiti da rispettare.

| Contratto | Verifica |
|:---|:---|
| `token-derivation` | Solo le primitive di colore e della scala dimensionale contengono valori numerici |
| `declared-tokens` | Ogni token letto dagli stili compilati ha una dichiarazione |
| `core-layer-order` | L’ordine dei livelli della cascata è dichiarato una volta sola e prima delle altre regole |
| `alpha-scale` | Le opacità appartengono alla scala, ogni primitiva viene usata e il nome corrisponde all’opacità effettiva |
| `control-boundary`, `border-roles` | Il bordo del controllo usa `--sf-outline` con contrasto 3 : 1; il bordo disabilitato è più tenue di quello attivo |
| `disable-role` | I ruoli dello stato disabilitato hanno i valori previsti |
| `muted-role` | I ruoli a basso contrasto non vengono applicati al contenuto da leggere |
| `icon-colour-roles` | L’icona usa uno dei tre ruoli e la regola del colore è nel livello previsto |
| `elevation-shadow`, `elevation-text` | Ogni elevazione abbina superficie e ombra; il testo secondario supera la soglia a ogni livello |
| `theme-owner` | Scelta del tema, persistenza ed evento `sf-theme-change` |

### Vedi anche

- [Principi di qualità del framework](/it/guide/standards/quality-principles/) e [Come viene verificato il framework](/it/guide/standards/framework-checks/) — controlli e standard.
- [Contrasto](/it/guide/colour/contrast/) — soglie di contrasto.
- [Una scala comune](/it/guide/colour/transparency/#una-scala-comune) — scala della trasparenza.

## Personalizzare il design

Un progetto può personalizzare l’aspetto del framework senza modificare i componenti. La scelta fra i tre livelli di intervento dipende dall’ambito della modifica.

### Tre livelli

| Livello | Effetto | Strumento | Riferimento |
|:---|:---|:---|:---|
| Token comuni | Aspetto di tutti i componenti | Un piccolo insieme di token per raggi, ruoli dei colori, primitive della palette, scala dimensionale e tipografia | [Primitive di colore e palette](/it/guide/colour/palettes/), [Ruoli dei colori](/it/guide/colour/colour-roles/), [Tema personalizzato del progetto](#tema-personalizzato-del-progetto), [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/), [Tipografia](/it/guide/size-and-type/typography/), [Arrotondamenti](/it/guide/size-and-type/borders-and-radii/#arrotondamenti) |
| Variabili pubbliche del componente | Colori, bordo, raggio e spaziature di un singolo componente | Le variabili con un trattino dopo il nome del blocco (`--sf-button-radius`) hanno nomi stabili | [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente) e sezione «Variabili → Configurazione» nella pagina del componente |
| Template del componente smart | Struttura visiva di un componente smart | Template esterno del progetto che conserva il comportamento del componente | [Markup e template](/it/guide/smart-components/markup/) |
| Variabili interne del componente | Il progetto le lascia invariate | Collegamenti interni (`--sf-button--…`) esclusi dall’interfaccia di configurazione | [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente) |

### Token comuni

I componenti leggono gli stessi token comuni. Modificare un valore aggiorna quindi l’intera interfaccia in modo coerente. L’esempio riduce l’arrotondamento degli angoli e cambia il carattere nell’intera interfaccia. Dichiara i valori nel livello del progetto ([Come sovrascrivere i valori](/it/guide/colour/cascade-layers/#come-sovrascrivere-i-valori)):

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

Il raggio fa riferimento a un livello della scala. Puoi cambiare anche il colore del marchio agendo sui toni della palette ([Sostituire una palette](/it/guide/colour/palettes/#sostituire-una-palette)) oppure sui ruoli delle classi del tema ([Tema personalizzato del progetto](#tema-personalizzato-del-progetto)).

### Template del componente smart

Se i token comuni non bastano e un componente smart deve cambiare struttura, il progetto può fornirgli un template esterno. Comportamento, eventi e stato rimangono quelli del componente. Cambiano il markup e i suoi stili:

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/assets/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

Il template si trova in `/assets/project/smart-templates/button/compact/index.js`, con gli stili nel file `index.css` accanto al modulo. Il contratto del modulo è descritto in [Markup e template](/it/guide/smart-components/markup/#il-template-predefinito-definisce-il-markup).

### Regole

- Personalizza il design attraverso i token comuni, scegliendo valori delle scale e della palette.
- Per modificare la struttura visiva di un componente smart, usa un template esterno ([Markup e template](/it/guide/smart-components/markup/)) e conserva il componente originale.
- Per cambiare l’aspetto di un singolo componente usa le sue variabili pubbliche, se disponibili, come `--sf-button-radius` e `--sf-badge-color`.
- Evita di assegnare valori alle variabili interne dei componenti, riconoscibili dai due trattini dopo il blocco (`--sf-button--…`, `--sf-input-field--…`). Nomi e struttura possono cambiare perché sono dettagli interni. I token del tema elencati in [Tutte le variabili](/it/guide/colour/all-tokens/), anche quelli con due trattini (`--sf-focus--width`, `--sf-radius--ui`), sono invece configurabili dal progetto.
- Conserva intatti i file compilati della distribuzione ed evita di forzare la precedenza aumentando la specificità delle regole.
- Se una variante manca e può servire anche ad altri progetti, proponila per il framework ([Componente di progetto o utility](/it/guide/components/examples-and-project/#componente-di-progetto-o-utility)).

### Vedi anche

- [Come sovrascrivere i valori](/it/guide/colour/cascade-layers/#come-sovrascrivere-i-valori) — livello del progetto.
- [Sostituire una palette](/it/guide/colour/palettes/#sostituire-una-palette) e [Tema personalizzato del progetto](#tema-personalizzato-del-progetto) — palette e tema del progetto.
- [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/), [Tipografia](/it/guide/size-and-type/typography/) e [Arrotondamenti](/it/guide/size-and-type/borders-and-radii/#arrotondamenti) — scala dimensionale, tipografia e raggi.
- [Markup e template](/it/guide/smart-components/markup/) — template dei componenti smart.
