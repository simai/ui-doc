---
title: "Barra di scorrimento"
description: "Tutte le aree usano la stessa barra di scorrimento. Lo spazio rimane riservato anche quando la barra scompare al termine dello scorrimento."
profile: reference
---

# Barra di scorrimento

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Ogni area scorrevole di SIMAI Framework riceve automaticamente la stessa barra. La larghezza complessiva è di 14 px: 4 px tra il contenuto e il cursore, 6 px per il cursore e 4 px fino al bordo. La pista è trasparente e le estremità del cursore sono arrotondate. Il cursore usa il colore del bordo della superficie (`--sf-outline`) e, mentre viene trascinato, il colore del testo secondario. Il layout riserva lo spazio della barra, così il testo resta fermo quando questa compare o scompare.

Per impostazione predefinita la barra compare quando si scorre, quando il puntatore si avvicina al bordo, quando il focus è nell’area e una volta alla comparsa dell’area. Scompare dopo un secondo di inattività. Sui dispositivi con schermo tattile e in modalità colori forzati viene usata la barra di sistema. Firefox applica lo stesso colore e lo stesso comportamento, ma determina lo spessore della barra.

`sf-scrollbar` racchiude una sola area `sf-scrollbar__viewport`, la rende raggiungibile da tastiera e le assegna un nome. Sfuma il bordo oltre il quale prosegue il contenuto e converte le parole di `data-mode` nelle classi della barra.

## Esempio

:::example {id="components/scrollbar/overview" label="Elenco con barra di scorrimento"}
:::

## Markup

L’esempio mostra la struttura minima. La radice `sf-scrollbar` ha un figlio diretto `sf-scrollbar__viewport` che contiene gli elementi da scorrere.

- L’altezza disponibile, o la larghezza per lo scorrimento orizzontale, dipende dal layout esterno. Il contenuto scorre entro questi limiti.
- Scorre soltanto il figlio diretto `sf-scrollbar__viewport`.
- Assegna all’area un nome accessibile con `aria-label` o `aria-labelledby`.

## Varianti

### Aspetto della barra

Applica le classi all’area scorrevole. Puoi combinarle. Con `sf-scrollbar`, specifica le stesse parole in `data-mode` separandole con uno spazio, ad esempio `data-mode="thin flush"`.

| Classe | Valore di `data-mode` | Effetto | Dove usarla |
| :--- | :--- | :--- | :--- |
| `scrollbar-always` | `always` | Sempre visibile | Tabelle, registri, codice e flussi di contenuti lunghi |
| `scrollbar-thin` | `thin` | Sottile, da 2 a 6 quando il puntatore si avvicina al bordo | Navigazione laterale e sommari |
| `scrollbar-flush` | `flush` | A filo del bordo | Aree senza cornice sul bordo di una finestra o di un pannello |
| `scrollbar-square` | `square` | Senza angoli arrotondati | Aree rettangolari e contenuti multimediali |
| `scrollbar-hidden` | `hidden` | Sempre nascosta | File di chip o schede con sfumature o frecce |

Per menu, elenchi di selezione, pannelli laterali, finestre, elenchi con cornice, campi di testo e pagine intere usa la barra predefinita.

:::example {id="components/scrollbar/modes" label="Barra predefinita e varianti always, thin e hidden"}
:::

### Asse di scorrimento

Con `data-axis="horizontal"`, il contenuto scorre orizzontalmente. Anche la sfumatura è orizzontale e segue la direzione di scrittura.

:::example {id="components/scrollbar/horizontal" label="Scorrimento orizzontale"}
:::

## Utilizzo

### Sfumatura ai bordi

Una sfumatura indica che il contenuto prosegue oltre il bordo. Lo script segnala i bordi interessati con `data-sf-scrollbar-more` (`start`, `end` o `both`). L’estensione della sfumatura dipende da `--sf-scrollbar-fade-size` (valore predefinito `--sf-space-2`). La sfumatura scompare quando tutto il contenuto è visibile o quando si raggiunge il bordo. Per disattivarla, usa `0px`. La barra rimane visibile accanto all’area e non viene sfumata.

### Valori precedenti

Questi valori funzionano fino al 1º gennaio 2027. Il componente li registra in `SF.deprecations` indicando come sostituirli.

| Prima | Sostituzione |
| :--- | :--- |
| `data-mode="overlay"`, `data-mode="standard"` | Ometti il valore per usare il comportamento predefinito |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | Ometti il valore per nascondere la barra automaticamente |
| `scroll-subtle`, `scroll-bg-*`, `scroll-*` con un colore | Ometti il valore per ereditare il colore dal contesto |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | Ometti il valore per le estremità arrotondate oppure usa `scrollbar-square` |
| `scroll-1…4`, `scroll-bg-1…4` | Ometti il valore per lo spessore standard oppure usa `scrollbar-thin` per la barra sottile |
| Classe `scrollbar` | Ometti il valore perché ogni area ha già una barra |

## Accessibilità

- L’area `sf-scrollbar__viewport` riceve il ruolo `region` e l’attributo `tabindex="0"` se manca. Il nome proviene da `aria-label` o `aria-labelledby` sull’area, quindi da `aria-label` sul contenitore. In assenza di questi valori viene usato «Scorrimento» nella lingua della pagina. Da tastiera puoi scorrere con le frecce, Pagina su e Pagina giù, Home e Fine.
- Usa `scrollbar-hidden` soltanto se un altro indizio mostra che il contenuto continua, ad esempio il bordo di un elemento parzialmente visibile.
- Se l’utente preferisce ridurre il movimento, la barra compare e scompare senza animazione.

## JavaScript

Lo script individua le radici `.sf-scrollbar` al caricamento della pagina e nel markup aggiunto in seguito. `SF.Scrollbar.init(target)` inizializza le radici all’interno di `target`, mentre `SF.Scrollbar.destroy(root)` rimuove i gestori. Lo script aggiorna gli attributi `data-sf-scrollbar-overflow` (`true` quando il contenuto può scorrere) e `data-sf-scrollbar-more` sulla radice. Il componente non emette eventi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-scrollbar` |
| Parti | `sf-scrollbar__viewport` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-scrollbar`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-scrollbar--fade-direction` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-scrollbar__viewport`: `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-scrollbar__viewport`: `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-scrollbar__viewport`: `0px` | `mask-image` |

## Vedi anche

- [Sommario](/it/smart/navigation/contents/)
