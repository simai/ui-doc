---
title: "Struttura di base di Admin Menu"
description: "Navigazione laterale di un’applicazione amministrativa con pannelli annidati, voci e modalità compatta."
profile: reference
---

# Struttura di base di Admin Menu

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Il menu laterale di amministrazione mostra le sezioni con le rispettive icone. Permette di aprire pannelli secondari, cercare una voce per nome, ridurre il menu a una striscia di icone e raggiungere le voci che non entrano nello schermo. Per il flusso completo con ricerca e impostazioni, usa il componente smart [Menu di amministrazione](/it/sets/admin/admin-menu/). Per la normale navigazione di un sito usa il [menu](/it/components/navigation/menu/).

## Esempio

:::example {id="components/admin-menu/overview" label="Menu di amministrazione"}
:::

## Markup

Il primo esempio mostra il markup minimo. All’interno di `<aside class="sf-admin-menu">` si trova il pannello `sf-admin-menu-panel`, che contiene l’intestazione `sf-admin-menu-head`, la ricerca `sf-admin-menu-search`, la sezione `sf-admin-menu-section sf-admin-menu-main` e il piè di pagina `sf-admin-menu-bottom`.

- Assegna alla radice `sf-admin-menu` l’utilità `flex` e un nome tramite `aria-label`. Per il pannello usa `flex flex-col`. Il componente imposta la larghezza del pannello.
- L’intestazione `sf-admin-menu-head` contiene `sf-admin-menu-head-container` con l’icona e il nome.
- Ogni sezione è un `<nav>` con `aria-label` e contiene un elenco `<ul class="p-0 m-0">`. Le voci sono elementi `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- La voce è un link o un pulsante con `sf-admin-menu-item flex items-cross-center`. Il contenitore `sf-admin-menu-item-container` racchiude l’icona `sf-icon` e l’etichetta in uno `<span>`. Dopo il contenitore puoi aggiungere un [badge](/it/components/feedback/badges/) con un contatore.
- Il piè di pagina `sf-admin-menu-bottom` mantiene in fondo al pannello voci come le impostazioni.

## Varianti

### Pannello secondario

Il pannello secondario è un altro `sf-admin-menu-panel` con la classe `sf-admin-menu-panel-sub`, la sezione `sf-admin-menu-main-sub` e un pulsante `sf-admin-menu-back-button` nell’intestazione per tornare indietro. Quando è chiuso, il pannello si trova oltre il bordo del menu. L’applicazione aggiunge o rimuove la classe `open` per mostrarlo o nasconderlo. Il pulsante `button[data-menu="nome"]` associa una voce a `section[data-panel="nome"]`. Al clic lo script alterna le utilità `inline-end-full` e `inline-end-0` sul pannello.

:::example {id="components/admin-menu/submenu" label="Pannello secondario di una sezione"}
:::

### Modalità compatta

La classe `small` riduce il pannello a una colonna di icone, nasconde le etichette e centra l’intestazione. Il pulsante con l’attributo `data-admin-menu-toggle` cambia modalità. Assegna un nome accessibile con `aria-label` alle voci senza etichetta visibile.

:::example {id="components/admin-menu/compact" label="Pannello standard e compatto"}
:::

### Altezza limitata

Se il contenitore limita l’altezza del menu, estendi la radice e il pannello con `h-full`. Lo script mostra le voci per cui c’è spazio e raccoglie le altre sotto «Espandi». Al clic tutte le voci diventano accessibili tramite scorrimento e l’etichetta cambia in «Comprimi». In un contenitore ad altezza naturale tutte le voci sono già visibili.

:::example {id="components/admin-menu/overflow" label="Altezza limitata"}
:::

## Stati

Il componente evidenzia automaticamente la voce al passaggio del puntatore e alla pressione. La classe o l’attributo `disabled` rimuove l’evidenziazione al passaggio del puntatore. La voce mantiene però il suo normale aspetto. Se una voce non è disponibile, è preferibile rimuoverla.

### Sezione corrente

La classe `active` evidenzia la voce della sezione corrente con un colore di sfondo. Aggiungi anche `aria-current="page"` al link.

:::example {id="components/admin-menu/state-current" label="Sezione corrente"}
:::

## Accessibilità

- Usa un `<aside>` con `aria-label` per la radice e un `<nav>` con `aria-label` per ogni sezione.
- Assegna alla voce corrente sia `aria-current="page"` sia la classe `active`.
- Nascondi le icone alle tecnologie assistive con `aria-hidden="true"`. In modalità compatta il nome della voce proviene da `aria-label`.
- Il nome del pulsante che apre un pannello secondario deve identificare la sezione. Quello del pulsante per tornare indietro deve indicare la destinazione.
- Le voci sono link e pulsanti nativi. Usa Tab per passare da una voce all’altra e Invio per attivarla.

## JavaScript

Lo script si attiva automaticamente per ogni `.sf-admin-menu`, anche quando viene aggiunto in seguito. Ignora le radici interne al componente smart `<sf-admin-menu>`. Associa le voci ai pannelli secondari, cambia la modalità compatta e ricalcola le voci visibili quando cambia l’altezza. Lo script non emette eventi.

`SF.AdminMenu.init(scope)` inizializza i menu all’interno di `scope`. Il componente registra la classe `AdminMenu`. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`. La chiamata `SF.Loader.ready('AdminMenu', callback)` esegue `callback` quando lo script è stato caricato.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## Classi

| Elemento | Classi |
|:---|:---|
| Blocco | `sf-admin-menu` |
| Parti | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

Il componente legge le proprie variabili e i modificatori ne assegnano i valori. La tabella mostra come viene definito l’aspetto. Le variabili sono interne e possono cambiare nome o struttura. Per personalizzare un progetto, usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-admin-menu`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## Vedi anche

- [Menu](/it/components/navigation/menu/)
- [Menu di amministrazione, componente smart](/it/sets/admin/admin-menu/)
