---
title: "Struttura del pannello di amministrazione"
description: "Posizionare una barra laterale di sezione sulla sinistra e breadcrumbs sopra la pagina in modo che gli utenti possano vedere dove sono e dove andare. Sui telefoni, un pulsante di menu apre la barra laterale."
---

# Struttura del pannello di amministrazione

In un’applicazione con più sezioni, il menu laterale indica dove si trova l’utente e l’intestazione identifica la pagina corrente. Allinea contenuto, percorso di navigazione e azioni di pagina. Sul telefono sposta la navigazione in un pannello apribile.

## Esempio

Provare l’amministratore del negozio Larena. Selezionare una sezione nella barra laterale per contrassegnarla come corrente e modificare l’intestazione della pagina. Espandere il catalogo per vedere le sue sottosezioni. Restringi l’esempio a una larghezza del telefono per sostituire la barra laterale con un pulsante di menu.

:::example {id="recipes/admin-frame/overview" label="Amministrazione del negozio" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## Quando usarla

| Contesto | Uso |
|:---|:---|
| Un’applicazione con sezioni, come l’amministrazione del sito, SIMAI Pro o un’area account | Usa questa ricetta |
| Sito web, negozio o sito di documentazione | Utilizzare la ricetta dell’intestazione del sito per organizzare i collegamenti di sezione attraverso l’intestazione. |
| Gruppi e elementi affiancati in due colonne | La shell attuale fornisce una singola barra laterale con due livelli. |

## Stati

La shell rimane in ogni stato. Il menu rimane utilizzabile e cambia solo il contenuto della pagina.

:::example {id="recipes/admin-frame/states" label="Stati shell applicazione" preview=sandbox}
:::

## Sul telefono

Aprire il primo esempio alla larghezza del telefono. Un pulsante di menu a sinistra sostituisce la barra laterale. Si apre un pannello laterale contenente lo stesso menu sullo stesso lato. Selezionando una sezione si chiude il pannello laterale. Pane-crumbs sopra il titolo crolla a... › «Madrid» su una sola linea.

## Densità

Le interfacce di amministrazione utilizzano densità compatta: le righe di menu e i pulsanti sono alti 32 px. La dimensione del carattere è 14 px.
Usa la densità regolare solo quando il prodotto lo richiede, ad esempio un’area account su un sito Web. La colonna di menu rimane larga 16 metri a entrambe le densità.

:::example {id="recipes/admin-frame/density" label="Densità standard e compatta" preview=sandbox}
:::

## Scrivere il messaggio

- Sezioni di nomi con sostantivi, come «Pagine», «Ordini» e «Backup».
- Raggruppa le voci di menu per scopo, come «Sito» e «Gestione».
- Includere solo le pagine degli antenati nelle briciole. L’intestazione già nomina la pagina corrente.
- Denomina l’azione principale nel pulsante pagina, ad esempio «Crea pagina».
- Spiegare cosa funziona ancora quando si verifica un errore, ad esempio «Il server non ha risposto. Altre sezioni sono disponibili».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Barra laterale della sezione | [Menu](/it/smart/navigation/menu/) | Utilizzare `appearance="navigation"` e gruppi di `{group: true, label, items}`. Usare le icone solo al primo livello, `current` per l'elemento attivo e `search` per il filtraggio. |
| Larghezza colonna | Regola dello stile della pagina | `16rem` ad entrambe le densità. Sotto 60rem, utilizzare un pulsante di menu e pannello laterale. |
| Percorso | [Pangrattato](/it/smart/navigation/breadcrumbs/) | Imposta `slot="path"` e `current="none"` per mostrare solo gli antenati. |
| Titolo, conteggio e azione | [Intestazione pagina](/it/smart/composite/page-header/) | Impostare `heading` e `count`. Mettere il pulsante primario nello slot `actions`. |
| Stato vuoto ed errore | [Stato vuoto](/it/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| Pulsante e pannello laterale del menu | [Pulsante icona](/it/smart/actions/icon-buttons/) e [Pannello laterale](/it/smart/overlays/drawer/) | Fare riferimento all'ID del pannello laterale con `aria-controls`. Set `placement="inline-start"` e `controlled`. |
| Densità | `data-sf-density="compact"` | Applicare durante tutta l’applicazione. |

## Accessibilità

Navigazione tastiera:

1. Tab prima visita le voci del menu. L’elemento attivo viene annunciato come pagina corrente.
2. Premere Invio o Spazio sul pulsante Catalogo per espanderlo, quindi Tab attraverso i suoi collegamenti.
3. Continuare con le briciole, l’intestazione della pagina, il pulsante Crea pagina e il contenuto.
4. Sui telefoni, il pulsante del menu indica se il pannello laterale è espanso. Il pannello laterale contiene la messa a fuoco. Escape lo chiude e restituisce la messa a fuoco al pulsante.

| Ruolo | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Menu | Area di navigazione denominata «sezioni Admin» | Menu `label` |
| Conta accanto agli ordini | «Ordini, 12» | Articolo `count` campo |
| Pulsante Menu | «Sezioni, crollate» | `aria-label`, `aria-controls` |
| Pannello | Dialogo denominato «negozio.example.it» | Pannello laterale `heading` |

## Indicazioni pratiche

:::example {id="recipes/admin-frame/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- ** Contrassegna la sezione corrente con un testo di riempimento e semibold. ** Gli utenti possono vedere la loro posizione a colpo d’occhio.
- **Mantenere stabile la shell.** Mostrare gli errori e gli stati di caricamento nell’area del contenuto mentre il menu e l’intestazione rimangono in posizione.
- **Apri il pannello laterale dallo stesso lato del suo pulsante. ** Gli utenti possono mantenere le mani e l’attenzione sullo stesso lato dello schermo.

## Blocco per l’IA

```html
<!-- Ricetta «Struttura del pannello di amministrazione» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Applica data-sf-density="compact" all’intera applicazione.
2. In una colonna sinistra larga 16rem inserisci sf-menu appearance="navigation". Costruisci i gruppi con {group: true, label, items}, limita la profondità a due livelli e usa le icone solo al primo. Segna la sezione attiva con current. Per un menu lungo attiva la ricerca.
3. In sf-header-page, sopra il titolo, usa sf-breadcrumbs slot="path" current="none" per mostrare solo gli antenati. Inserisci il totale dei record in count e il pulsante principale sf-button in slot="actions".
4. Sotto 60rem sostituisci la colonna con sf-button-icon icon="menu" aria-label="Sezioni" aria-controls="<ID del pannello>" e sf-drawer placement="inline-start" controlled. Inserisci lo stesso menu nel pannello e chiudilo alla selezione della sezione.
5. Mostra stati vuoti ed errori nell’area del contenuto con sf-empty-state. Lascia visibili menu e intestazione. Durante il caricamento usa sf-skeleton delle dimensioni delle righe. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="Sezioni di amministrazione">
    <sf-menu appearance="navigation" label="Sezioni di amministrazione" current="pages" items='[{"group":true,"label":"Il sito","items":[{"id":"pages","label":"Pagine","href":"/admin/pages","icon":"description"},{"id":"ordini","label":"Ordini","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="Pagine" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"Il sito","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="Crea pagina"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="negozio.example.it">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Interfaccia di amministrazione Larena | Tutte le sezioni del sito e del negozio |
| SIMAI Pro | Intera applicazione |
| simai.io portale | Area di conto (densità normale) |

## Considerazioni di layout

Sui telefoni, il pulsante di chiusura del pannello laterale si trova nel suo angolo lontano. Per un menu raggruppato che evidenzia la sezione corrente con un riempimento, impostare `appearance="navigation"` come nell'esempio.

## Vedi anche

- [Menu](/it/smart/navigation/menu/) per gruppi, livelli e ricerca
- [Intestazione pagina](/it/smart/composite/page-header/) per pangrattato, conta e azioni
- [Pannello laterale](/it/smart/overlays/drawer/) per il menu del telefono
