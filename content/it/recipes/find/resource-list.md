---
title: "Elenco dei record"
description: "Crea una pagina di amministrazione per siti, ordini o utenti con un conteggio dei record, un’azione primaria, una ricerca, un filtro di stato e righe che aprono i record."
---

# Elenco dei record

Usa un elenco per consultare i record dello stesso tipo, ad esempio siti, ordini o utenti. Metti in evidenza il titolo, la creazione del record e la ricerca. Distingui l’elenco ancora vuoto da una ricerca senza risultati e conserva i controlli necessari per proseguire.

## Esempio

Cerca «blog» o seleziona «Con problemi». Una ricerca senza corrispondenze mostra uno stato vuoto e un pulsante Mostra tutto. Fai clic su una riga per aprirlo o usa la sua «⋯«Menu.

:::example {id="recipes/resource-list/overview" label="Siti" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## Quando usarla

- Ci sono più record di un tipo che sullo schermo, e gli utenti devono trovare e aprire uno particolare.
- Ogni record ha un nome e una seconda riga breve, come dominio e tipo, autore e data, o importo e cliente.

Utilizzare uno [Tabella di visualizzazione dei dati](/it/sets/view/table/) per confrontare i record tra le colonne, ad esempio quantità, date e assegnatari. Per tre o cinque record senza ricerca, utilizzare uno [elenco](/it/smart/content/list/) all'interno di una scheda senza un'intestazione di pagina.

## Stati

Gestire quattro stati. Se non esistono record, mostrare uno stato vuoto con una sola azione Crea. Se una ricerca non ha corrispondenze, identificare la query e offrire di mostrare tutti i record. Durante il caricamento, riservare lo spazio di riga con scheletri. Se il caricamento non riesce, mostrare un errore con un pulsante Riprova.

:::example {id="recipes/resource-list/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, l’intestazione mantiene il conteggio e un pulsante Crea icona. La ricerca riempie la riga e il selettore prende l’intera larghezza sotto di essa. Le righe di elenco mantengono il loro layout. Apri l’esempio a schermo intero e seleziona una larghezza del telefono.

:::example {id="recipes/resource-list/phone" label="Telefono" preview=sandbox}
:::

## Densità

Le schermate di amministrazione utilizzano una densità compatta. Metti `data-sf-density="compact"` sulla radice dello schermo per ridurre campi, selettori, pulsanti e righe di una dimensione.

:::example {id="recipes/resource-list/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Titolo, percorso e conteggio | [Intestazione della pagina](/it/smart/composite/page-header/) | `heading`, `count`; percorso con le [briciole di pane](/it/smart/navigation/breadcrumbs/) nello slot `path` |
| Azione primaria | [Pulsante](/it/smart/actions/buttons/) | Nello slot `actions`, utilizzare una volta sullo schermo la variante di default riempita di primari. |
| Azione secondaria | [Pulsante](/it/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| Cerca | [Campo testo](/it/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filtra | [Controllo segmentato](/it/smart/actions/segmented/) | Usa la traccia con una selezione evidenziata e due o tre opzioni brevi con `count`. Tienile su una riga sui telefoni. |
| Righe | [Elenco](/it/smart/content/list/) | Fornisci `text`, `supporting` e `icon` da script, con `badge` solo per i record con problemi. Utilizza `actions` per il menu di riga. |
| Nessun risultato | [Stato vuoto](/it/smart/feedback/empty-state/) | Usa lo slot `empty` dell'elenco con `kind="nothing-found"` e uno Mostra tutta l'azione. |

Impostare `data-sf-density="compact"` sulla radice dello schermo dell'amministratore per ridurre tutte le parti insieme di una dimensione (vedere [Densità](/it/guide/size-and-type/density/) ).

## Accessibilità

- Nomina il campo «Siti di ricerca» e annuncia i risultati, ad esempio «3 siti trovati».
- Il selettore di tutti / con problemi è un gruppo di commutatori navigabili con ← e →.
- Una riga ha una `Tab` Fermati. `Enter` apre il record. Il suo «⋯Il menu è un pulsante separato denominato «Azioni del sito».
- Indica il problema nel testo del badge, ad esempio «Certificato» o «Nessun backup», quindi il colore è solo un segnale di supporto.
- Ordine della tastiera: breadcrumbs → Esportazione → Crea sito → ricerca → selettore → righe.

## Indicazioni pratiche

:::example {id="recipes/resource-list/do-dont" label="Indicazioni pratiche"}
:::

- **Usa un’azione riempita.** Dare Crea il riempimento primario. Outline Esporta e Importa in modo che gli utenti possano distinguere l’azione principale.
- ** Riserva badge per i problemi.** Lasciare record sani non contrassegnati. Contrassegna siti bloccati, certificati in scadenza o backup mancanti in modo da evidenziare i problemi.
- **Apri il record dalla sua riga. ** Tieni la riga stessa cliccabile e posiziona azioni secondarie e distruttive in «⋯».

## Blocco per l’IA

Copiare il blocco completo per le regole di markup e assemblaggio dello schermo.

```html
<!-- Ricetta «Elenco dei record» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Imposta data-sf-density="compact" sulla radice della schermata amministrativa.
2. Usa sf-header-page con heading per il tipo di record e count per il totale. Inserisci sf-breadcrumbs in slot="path".
3. In slot="actions" usa il pulsante pieno predefinito per il comando principale. Per gli altri comandi usa appearance="outline" scheme="on-surface".
4. Usa sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" con un aria-label. Per il filtro usa sf-segmented con due o tre opzioni brevi con count che entrino in una sola riga sul telefono.
5. Nelle righe di sf-list usa text per il nome e supporting per un dettaglio in una sola riga, ad esempio «dominio · tipo». Riserva badge {text, tone} ai record con problemi e usa una o due parole.
6. Su sf-list-open apri il record. Ometti il pulsante separato «Apri» e raccogli le altre azioni in list.actions.
7. Senza corrispondenze usa sf-empty-state slot="empty" kind="nothing-found" con un’unica azione che mostri tutti i record.
8. Prima dell’eliminazione chiedi conferma. Vedi la ricetta Eliminazione. -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="Siti" count="9">
    <sf-breadcrumbs slot="path" aria-label="Percorso pagina" items='[{"label":"Hosting","href":"/hosting/"},{"label":"Siti"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="Esportazione"></sf-button>
    <sf-button slot="actions" icon-start="add" text="Crea sito"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Nome o dominio" aria-label="Siti di ricerca"></sf-input>
    <sf-segmented aria-label="Siti da visualizzare" value="all" items='[{"value":"all","label":"Tutti","count":9},{"value":"problems","label":"Con i problemi","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="Siti">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Cambia la tua ricerca o mostra tutti i siti."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'Apri il sito', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'Vento del Nord store', supporting: 'vento-del-nord.example.it · Negozio', icon: 'storefront'},
    {id: 's3', text: 'Blog di viaggi', supporting: 'appunti-di-viaggio.example.it · Blog', icon: 'article', badge: {text: 'Certificato', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## Vedi anche

- [Scheda di registrazione](/it/recipes/edit/record-card/) — la destinazione aperta da una riga
- [Lista vuota](/it/recipes/progress/empty-state/) — la prima schermata prima che esistano i record
- [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/) — Combinare più criteri
- [Cancellazione](/it/recipes/remove/delete/)
