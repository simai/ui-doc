---
title: "Intestazione del sito"
description: "Tenere il logo, le sezioni, la ricerca, la lingua, il tema e il carrello in una riga. Sui telefoni, sposta i collegamenti di sezione in un menu."
---

# Intestazione del sito

L’intestazione riunisce logo, sezioni, ricerca, selezione della lingua e del tema. Organizza i controlli in base allo spazio disponibile e mantieni raggiungibili le stesse funzioni quando sul telefono il menu si comprime.

## Esempio

Prova l’intestazione del negozio di pompe. La freccia accanto al catalogo apre le sue sottosezioni. Usa il pulsante di ricerca o ⌘K / Ctrl+K per cercare una pompa. Attiva Ricerca non disponibile e apri la ricerca per vedere l’errore all’interno della finestra di dialogo. Il resto dell’intestazione rimane utilizzabile.

:::example {id="recipes/site-header/overview" label="Negozio Aquabur" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## Quando usarla

| Contesto | Uso |
|:---|:---|
| Sito web, negozio, sito di documentazione o portale | Usa questa ricetta |
| Un’applicazione divisa in sezioni, ad esempio un’interfaccia di amministrazione o un’area account | Utilizzare la ricetta della shell dell’applicazione Admin per una barra laterale a sinistra. |
| Più di sette sezioni di primo livello | Impostare `overflow="more"` sul menu. Gli elementi che non si adattano si spostano in Altro, ma la sezione contenente la pagina corrente rimane nella riga. |
| Sito in lingua unica | Omettete il selettore della lingua. |
| Sito senza negozio | Ometti il carrello. Mantieni la ricerca, la lingua e il tema. |

## Stati

:::example {id="recipes/site-header/states" label="Stati intestazione" preview=sandbox}
:::

Gestire un errore di ricerca all’interno della finestra di dialogo di ricerca. Attivare la ricerca non disponibile nel primo esempio, quindi aprire la ricerca.

## Sul telefono

Aprire l’esempio alla larghezza del telefono. Sezioni e il selettore della lingua si muovono dietro il pulsante del menu. La riga mantiene ricerca, tema, carrello e ☰, in questo ordine. Su tablet e desktop, la lingua si trova tra ricerca e tema. Utilizzare un pulsante di menu per la lingua (`mode="menu"`). Posizionarlo nell’intestazione `tools` slot con `hidden sm:inline-flex` e aggiungere un selettore di seconda lingua nel menu `actions` slot con `sm:hidden`. Il sito sceglie il lato per il pulsante del menu. Per impostazione predefinita si trova a sinistra. In questo negozio va ultimo a destra, dopo il carrello. Il pannello laterale si apre dal lato del pulsante, con il suo pulsante di chiusura nella stessa posizione.

:::example {id="recipes/site-header/phone" label="Pulsante Menu a sinistra o destra" preview=sandbox}
:::

## Densità

Per un catalogo ristretto o un’intestazione di documentazione, applicare la densità compatta al contenitore dell’intestazione.

:::example {id="recipes/site-header/density" label="Densità standard e compatta" preview=sandbox}
:::

## Scrivere il messaggio

- Usa i nomi di sezione che corrispondono ai nomi di pagina, ad esempio «Catalogo», «Consegna» e «Contatti».
- Dite cosa i visitatori possono cercare, ad esempio «Trova una pompa, un filtro o un articolo».
- Nomina i pulsanti di sola icona per i lettori di schermo, come «Cerca» o «Carrello». Spiega il conteggio del carrello con un’etichetta come «Articoli nel carrello».
- Fai chiarezza sul fatto che un errore è limitato alla ricerca, ad esempio «La ricerca non è disponibile. Riprova più tardi».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Intestazione | [Intestazione del sito](/it/smart/composite/site-header/) | Utilizzare gli slot `brand`, `nav` e `tools`. Per un negozio, impostare `menu-placement="inline-end"`. |
| Logo | Link | Posizionare in `slot="brand"` e link alla home page. |
| Sezioni | [Menu](/it/smart/navigation/menu/) | Impostare `orientation="horizontal"` e `appearance="navigation"`. Utilizzare un pannello aperto da una freccia per le sottosezioni e `current` per l'elemento attivo. |
| Strumenti | [Pulsante icona](/it/smart/actions/icon-buttons/) e [Lingua](/it/smart/navigation/language/) | Nello slot `tools`, posiziona ricerca, lingua, tema e carrello in questo ordine. Metti il pulsante del menu per ultimo, con `gap-1/3` tra i controlli. |
| Lingua sui telefoni | [Lingua](/it/smart/navigation/language/) | Uso `sm:hidden` nel `actions` slot per inserire la lingua nel menu ☰ con sezioni. Il selettore della lingua dell’intestazione utilizza `hidden sm:inline-flex`. |
| Tema | [Pulsante icona](/it/smart/actions/icon-buttons/) | `theme-cycle` utilizza un pulsante per passare attraverso l'opposto del tema visibile, l'altro tema e la preferenza di sistema. |
| Cerca | [Cerca](/it/smart/composite/search/) | Utilizzare la finestra di dialogo `sf-search` con i dati forniti tramite `provider`. |

## Accessibilità

Navigazione tastiera:

1. Tab passa al logo, le sezioni, la ricerca, la lingua, il tema e il carrello. Sui telefoni, la lingua appare nel menu ☰. Una sezione con sottosezioni ha un collegamento e un pulsante freccia separato.
2. Premere Invio o Spazio sulla freccia per aprire il pannello. Escape chiude il pannello e restituisce lo stato attivo alla freccia.
3. ⌘K / Ctrl+K apre la ricerca da qualsiasi luogo. Escape cancella la query e una seconda Escape chiude la finestra di dialogo.
4. Sui telefoni il pulsante del menu indica se il pannello laterale è espanso. Il pannello laterale contiene la messa a fuoco. Il suo pulsante di chiusura lo respinge e restituisce la messa a fuoco all’apertura.

| Ruolo | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Sezione corrente | «Catalogo, pagina corrente» | Menu `current` Stato |
| Carrello | «Carrello, 2 articoli nel carrello» | `aria-label` e `badge-label` |
| Tema | «Tema: luce. Attiva per buio». | `theme-cycle` |
| Lingua | Lingua del sito: inglese | Selettore lingua `label` |
| Finestra di dialogo di ricerca | Dialog denominato «negozio di ricerca» | Cerca `label` |

## Indicazioni pratiche

:::example {id="recipes/site-header/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Usa un pulsante tema.** Un pulsante ciclismo prende uno slot e nomina il tema che l’attivazione selezionerà.
- **Tenere il carrello sul bordo. ** Posizionare prima la ricerca, quindi le impostazioni della pagina, quindi il carrello come azione principale del negozio. Il pulsante del menu segue il carrello sui telefoni.
- **Collega il logo alla home page.** Questo rimuove la necessità di una voce Home separata nel menu della sezione.

## Blocco per l’IA

```html
<!-- Ricetta «Intestazione del sito» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-header-site. Inserisci il logo in slot="brand" e collegalo alla pagina iniziale.
2. Usa sf-menu orientation="horizontal" appearance="navigation". Imposta current sulla sezione attiva e overflow="more" se le sezioni sono più di sette.
3. In slot="tools" disponi nell’ordine ricerca, lingua, tema e carrello, con gap-1/3. Ometti il carrello sui siti senza negozio.
4. Per il tema usa un solo sf-button-icon theme-cycle. Per la lingua, sui siti multilingue usa sf-language mode="menu".
5. Sul telefono sposta la scelta della lingua nel menu ☰. In slot="tools" avvolgila in un elemento con class="hidden sm:inline-flex". In slot="actions" aggiungi un secondo sf-language con class="sm:hidden". Su tablet e computer resta visibile il controllo nella riga dell’intestazione.
6. Sul telefono il pulsante del menu appare a sinistra per impostazione predefinita. In un negozio imposta menu-placement="inline-end" per posizionarlo per ultimo a destra, dopo il carrello.
7. Assegna un aria-label a ciascun pulsante con sola icona e un badge-label al contatore del carrello.
8. Usa sf-search con un provider. Mostra eventuali errori della ricerca all’interno della finestra di ricerca per lasciare utilizzabile il resto dell’intestazione. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">Aquabur</a>
  <sf-menu label="Sezioni negozio" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"Catalogo","href":"/catalog/"},{"id":"delivery","label":"Spedizione","href":"/delivery/"},{"id":"contacts","label":"Contatto","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="Cerca"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="ru en" mode="menu" label="Lingua del sito"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="Carrello" badge-count="2" badge-label="articoli nel carrello"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="ru en" mode="menu" label="Lingua del sito"></sf-language></div>
</sf-header-site>
<sf-search label="Cerca nel negozio" placeholder="Trova una pompa, un filtro o un articolo"></sf-search>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| simai.io e siti SIMAI | Intestazione su ogni pagina |
| Siti e negozi Larena | Intestazione del tema del sito |
| Docara | Intestazione documentazione con il pulsante del menu a sinistra |
| effetti ui | Effetti catalogo header |

## Pulsante Lingua

Il pulsante lingua combina un’icona e un codice lingua, come «IT ▾». Sui telefoni si sposta nel menu ☰, lasciando ricerca, tema e carrello nell’intestazione stretta.

## Vedi anche

- [Intestazione del sito](/it/smart/composite/site-header/) per tutte le impostazioni di intestazione
- [Menu](/it/smart/navigation/menu/) per la riga di sezione e le sottosezioni
- [Cerca](/it/smart/composite/search/) per la finestra di ricerca e i suoi dati
