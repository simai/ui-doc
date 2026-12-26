---
title: "Barra degli strumenti dell’elenco"
description: "Combina ricerca, filtri, colonne, visualizzazioni salvate, layout di tabella e elenco e un pulsante Aggiungi con un menu in una barra degli strumenti sopra un lungo elenco."
---

# Barra degli strumenti dell’elenco

Una barra sopra l’elenco permette di cercare un record per nome, filtrare, scegliere le colonne, riaprire una vista salvata e passare dalla tabella all’elenco. Il pulsante principale esegue in un solo gesto l’azione frequente «Aggiungi prodotto». Nel suo menu colloca azioni meno comuni come «Aggiungi sezione» e «Carica da file».

## Esempio

Cerca «pu-erh», apri filtri o colonne, oppure seleziona una vista salvata dal pulsante «Tutti i prodotti». Usa l’interruttore sopra l’esempio per vedere altri stati della barra degli strumenti e della tabella.

:::example {id="recipes/list-toolbar/overview" label="Prodotti" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

L'esempio utilizza la tabella Pro [visualizzazione dati](/it/sets/view/table/) con la barra degli strumenti integrata disattivata (`toolbar="false"`). La pagina fornisce la barra degli strumenti sopra di essa.

## Quando usarla

| Se | Uso |
|:---|:---|
| Gli utenti cercano più record che adattarsi sullo schermo | Ricerca e filtri |
| Gli utenti tornano alle selezioni salvate | Visualizzazioni salvate in un pulsante di menu dopo i controlli filtro e colonna |
| Gli utenti creano due o tre tipi di record, con una scelta frequente | Un pulsante «Aggiungi ..». con un menu |
| Fino a venti record | Cerca da solo. Ometti filtri e controlli colonna. |
| Ricerca a livello di prodotto | Cerca nell’intestazione |
| Righe selezionate | Sostituire la barra degli strumenti con una barra di selezione (vedere [Selezione di righe e azioni di massa](/it/recipes/remove/bulk-actions/) ). |

## Stati

:::example {id="recipes/list-toolbar/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, mostra solo il layout dell’elenco. La ricerca prende una riga completa. Filtro, Colonne e Aggiungi diventano pulsanti icona e i loro pannelli si aprono nei cassetti inferiori. Apri l’esempio a schermo intero e seleziona una larghezza del telefono.

:::example {id="recipes/list-toolbar/phone" label="Telefono" preview=sandbox}
:::

## Densità

Imposta `data-sf-density="compact"` sulla radice dello schermo per ridurre il campo di ricerca, i pulsanti e le lacune della barra degli strumenti di un passaggio.

:::example {id="recipes/list-toolbar/density" label="Densità" preview=sandbox}
:::

## Testi dell’interfaccia

- ** Suggerimento per la ricerca: ** i campi cercati sono denominati, ad esempio «Cerca per nome o SKU».
- ** Pulsante primario: ** nome che cosa crea, come «Aggiungi prodotto.» Utilizzare «Aggiungi sezione» e «Importa dal file» nel menu.
- **Visualizzazione salvata: ** utilizzare un nome scelto dall’utente, ad esempio «Le mie bozze» o «Fuori stock».
- **Risultati svuoti: **descrivi il risultato e l’azione successiva: «Nessuna corrispondenza. Rimuovi una condizione del filtro».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Cerca con un campo compilato | [Campo testo](/it/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| Filtro con «Applica (N)» e «Ripristina» | [Impostazioni](/it/smart/navigation/settings/) | `look="panel"` e `apply="button"`. Il suo pulsante apre il pannello. |
| Colonne: selezionare, riordinare, pin e cercare. Le modifiche si applicano immediatamente. | [Impostazioni](/it/smart/navigation/settings/) | `look="panel"`, `search` e un elemento con `type: 'fields'` |
| Visualizzazioni salvate dopo filtri e colonne | [Pulsante](/it/smart/actions/buttons/) | Utilizzare `menu`, con la visualizzazione selezionata in `text` e "Salva come vista..." ultimo. |
| Tabella o elenco | [Controllo segmentato](/it/smart/actions/segmented/) | Cambia la tabella `layout`. Salvare la scelta nella visualizzazione. |
| Aggiungi prodotto con un menu | [Pulsante](/it/smart/actions/buttons/) | Utilizzare `split` con `menu` per azioni meno frequenti. |
| Tabella | [Visualizzazione dati](/it/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| Spaziatura | Pagina | 8 px tra i pulsanti (`gap-1/3`) e 16 px tra i gruppi (`gap-1`) |

## Accessibilità

- Denomina il campo «Ricerca prodotti» e annuncia il risultato, ad esempio «12 prodotti trovati».
- Il pulsante Aggiungi prodotto ha due stop Tab: l’azione e la freccia del menu. La freccia annuncia che apre un menu.
- Il selettore di layout è un gruppo di commutatori navigabili con ← e →.
- I pulsanti aprono i pannelli. Esc chiude un pannello e ripristina la messa a fuoco del suo pulsante.
- Ordine tastiera: ricerca → filtro → colonne → viste salvate → layout elenco → Aggiungi → freccia del menu → tavolo.

## Indicazioni pratiche

- **Usa un pulsante della barra degli strumenti principale.** Delinea gli altri. Metti azioni di creazione meno frequenti nel menu del pulsante primario.
- **Nome visualizzato.** Mostra il nome della vista corrente sul pulsante.
- **Controlli di gruppo con spaziatura.** Usa 8 px tra i pulsanti e 16 px tra i gruppi di ricerca, impostazioni e creazione.

## Blocco per l’IA

```html
<!-- Ricetta «Barra degli strumenti dell’elenco» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Disponi in ordine ricerca (sf-input appearance="filled" icon-start="search"), filtri (sf-settings look="panel" apply="button"), colonne (sf-settings look="panel" search con voce di tipo fields), viste salvate (sf-button con menu e nome della vista), disposizione (sf-segmented) e «Aggiungi…» (sf-button split con menu).
2. Usa gap-1/3 (8 px) all’interno dei gruppi di pulsanti e gap-1 (16 px) tra i gruppi. Allinea l’azione di creazione alla fine della barra.
3. Se un filtro è attivo mostra «Filtro · N» e «Ripristina».
4. Nella tabella Pro imposta sf-view-table toolbar="false": la barra è fornita dalla pagina.
5. Sul telefono usa soltanto l’elenco. Filtri, colonne e aggiunta diventano pulsanti con icona e aprono pannelli dal basso. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="Cerca per nome o SKU" aria-label="Cerca prodotti"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="Filtra"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtra"></sf-button></sf-settings>
    <sf-settings look="panel" search label="Colonne e visualizzazione elenco"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="Colonne e visualizzazione elenco"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="Tutti i prodotti"
      menu='[{"id":"all","text":"Tutti i prodotti"},{"id":"drafts","text":"Le mie bozze"},{"kind":"separator"},{"id":"save","text":"Salva come vista..."}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="Vista elenco" value="table" items='[{"value":"table","label":"Tabella"},{"value":"list","label":"Elenco"}]'></sf-segmented>
    <sf-button text="Aggiungi prodotto" icon-start="add" split
      menu='[{"id":"section","text":"Aggiungi sezione"},{"id":"import","text":"Carica dal file"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## Dove si usa

- Larena admin registra elenchi di prodotti, notizie e pagine.
- Tavoli SIMAI Pro.

## Note di implementazione

Il menu delle azioni di riga utilizza densità compatta anche in una tabella a densità regolare. La ricetta disabilita la barra degli strumenti integrata per la visualizzazione dei dati, che fornisce le proprie ricerche e impostazioni.

## Vedi anche

- [Selezione di righe e azioni di massa](/it/recipes/remove/bulk-actions/)
- [Lista di registrazione](/it/recipes/find/resource-list/) e [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/)
- [Impostazioni](/it/smart/navigation/settings/) e [Visualizzazione dati](/it/sets/view/table/)
