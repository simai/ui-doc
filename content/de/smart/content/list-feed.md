---
title: "Feed"
description: "Zeigt Nachrichten, Kommentare, Aktivitäten und Protokolle in einer scrollbaren Spalte mit dem neuesten Eintrag unten."
---

# Feed

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

Der Feed zeigt Nachrichten, Aufgabenkommentare, Aktivitäten, Protokolle oder den Fortschritt einer Aufgabe in einer scrollbaren Spalte mit dem neuesten Eintrag unten. Die Leseposition bleibt erhalten, wenn ältere Einträge oben hinzukommen. Ein neuer Eintrag scrollt nur dann nach unten, wenn die Person bereits am Ende liest oder wenn sie ihn selbst geschrieben hat.

Für eine interaktive [Liste](/de/smart/content/list/) mit Öffnen, Umbenennen oder Zeilenaktionen gibt es eine eigene Komponente. Der Feed lädt keine Daten. Er meldet Anfragen als Ereignisse, und die Hostanwendung bestimmt Inhalt und Darstellung eines Eintrags.

## Beispiel

:::example {id="smart-components/list-feed/overview" label="Kommentare" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## Markup

Das Tag benötigt einen zugänglichen Namen. Die Höhe gibt der Container vor. Der Feed füllt ihn in der Höhe aus und scrollt darin:

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="Kommentare">
    <div slot="empty">Noch keine Kommentare</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

Ein Eintrag besteht aus gewöhnlichen Daten. Der Feed liest `id` als erforderlichen stabilen Schlüssel, außerdem `author`, `own`, `growing`, `revision`, `wait` (`delayed`, `stopped`, `network`, `none)) und `error` (`{reason, message}`). Für Standarddarstellung und Ansage verwendet er `author-name` und `text`. Weitere Felder stehen der Renderfunktion der Hostanwendung zur Verfügung.

Solange es keine Einträge gibt, erscheint der Slot `empty` anstelle der Spalte.

## Zustände

### Leer

Ohne Einträge erscheint der Slot `empty` anstelle der Spalte.

:::example {id="smart-components/list-feed/state-empty" label="Keine Einträge"}
:::

### Eintrag wird geschrieben

Eine stückweise eintreffende Antwort ist ein Strom. Der Eintrag trägt `growing: true`, solange die andere Seite ihn schreibt. Mit jedem Teil ruft der Host `upsert()` mit dem erweiterten Text auf. Solange der Eintrag wächst, trägt er `aria-busy` und wird nicht angekündigt.

:::example {id="smart-components/list-feed/state-growing" label="Eintrag wird geschrieben"}
:::

## Verhalten

### Daten aus einer Quelle

`data-sf-source` • `data-sf-fields`

Mit dem Attribut `data-sf-source` liest der Feed selbst eine Quelle auf dem Server. Solange die erste Seite unterwegs ist, erscheint statt des Leerzustands eine Zeile mit Spinner „Einträge werden geladen“. Schlägt das Lesen fehl, erscheint „Einträge konnten nicht geladen werden“ mit „Wiederholen“ (Ereignis `sf-list-feed-retry`), „Kein Zugriff“ oder der Satz des Servers; eine Antwort ohne Einträge ist ein normaler Leerzustand. Ohne Quelle schalten die Einstellung `loading` und die Methode `loadFailed()` dasselbe ein. Mehr dazu unter [Seitendaten](/de/guide/smart-components/data/#seitendaten-data-sf-source).

```html
<sf-list-feed label="Bestellhistorie" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### Ältere Einträge

Bei `has-more` erscheint oben „Ältere Einträge anzeigen“. Auch das Erreichen des oberen Rands fordert die vorherigen Einträge einmalig an. `sf-list-feed-load-more` liefert `{direction: 'before', before}`, wobei `before` die `id` des ersten angezeigten Eintrags ist. Übergeben Sie die Antwort mit `prependItems({items, options: {hasMore}})`. Die Einträge erscheinen oben, ohne die Leseposition zu verschieben. Schlägt die Anfrage fehl, aktiviert `earlierFailed()` die Schaltfläche wieder.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### Neue und geänderte Einträge

`upsert({item})` hängt einen Eintrag an oder aktualisiert ihn an Ort und Stelle. Das DOM-Element bleibt erhalten. Auch der Fokus auf einer Schaltfläche innerhalb eines wachsenden Eintrags bleibt bestehen. `upsert({item: saved, options: {replaces: localKey}})` ersetzt einen lokalen Eintrag durch die Serverantwort, ohne seine Position zu ändern. `changes` bestimmt, wie Einträge mit derselben `id` verglichen werden: `content` (Standard) vergleicht Felder und `view`, `revision` verwendet die bei jeder Änderung von der Hostanwendung erhöhte Revision.

Die Schaltfläche „Zum neuesten Eintrag“ scrollt nach unten und setzt den Fokus auf den neuesten Eintrag. Dasselbe erreichen Sie mit `scrollToLatest({options: {instant, focus}})`. `isAtLatest()` meldet, ob das Ende des Feeds sichtbar ist.

### Eigene Darstellung eines Eintrags

Die Eigenschaft `renderItem(entry, context)` liefert einen Knoten, eine als Text ausgegebene Zeichenfolge oder `null`. `context` enthält `view`, `previous`, `next`, `first` und `last` für Anfang und Ende einer Folge desselben Autors sowie `own`, `growing`, `index`, `document` und `feed`. Ohne eigene Funktion zeigt der Feed über dem ersten Eintrag einer Folge den Namen des Autors und darunter reinen Text. Verwendet die Hostanwendung HTML, muss sie es selbst rendern und bereinigen.

:::example {id="smart-components/list-feed/custom-render" label="Eigene Darstellung von Einträgen"}
:::

Die Renderfunktion kann `.sf-list-feed__item` mit den Modifikatoren `--own`, `--first`, `--last` für die Folge und `--end` für den letzten Eintrag verwenden.

### Stromereignisse

Ein wachsender Eintrag meldet sein Eintreffen mit `sf-list-feed-begun` und jede neu gerenderte Änderung mit `sf-list-feed-chunk`. Am Ende folgt genau eines der Ereignisse `sf-list-feed-completed`, `sf-list-feed-failed` (`{id, reason, message}`) oder `sf-list-feed-cancelled`. `cancel(id)` stoppt die sichtbaren Aktualisierungen sofort. Die Hostanwendung muss der Gegenseite selbst mitteilen, dass sie aufhören soll.

### Methoden

Alle Methoden außer `isAtLatest()` liefern `{outcome: 'applied'}` oder `{outcome: 'refused', reason}`.

| Methode | Wirkung |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Ersetzt den Feed und zeigt sein Ende. Keiner der Einträge wird angekündigt. |
| `prependItems({items, options: {hasMore}})` | Fügt frühere Einträge oben ein, ohne die Leseposition zu verschieben, und schließt die Anfrage ab. |
| `upsert({item, view?, options: {replaces?}})` | Hängt einen Eintrag an oder aktualisiert ihn an Ort und Stelle. |
| `setView({id, view})` | Ergänzt `view` eines bereits angezeigten Eintrags. |
| `detach(id)` | Entfernt den Eintrag und beendet dessen Strom mit `cancelled`. |
| `cancel(id)` | Stoppt die Darstellung des wachsenden Eintrags. |
| `redraw(id?)` | Rendert einen oder alle Einträge neu. |
| `requestEarlier()` | Fordert wie die Schaltfläche ältere Einträge an. Ablehnungsgründe: `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | Die Hostanwendung konnte die Einträge nicht laden. Die Schaltfläche wird wieder aktiv. |
| `scrollToLatest({options: {instant, focus}})` | Scrollt zum jüngsten Eintrag und fokussiert ihn mit `focus`. |
| `announce(text)` | Kündigt den Text einmal höflich über eine Live-Region an, bis zu 240 Zeichen. |

## Barrierefreiheit

- Die scrollbare Region hat einen `Tab`-Stopp und erhält den Namen aus `label`. Standardmäßig heißt sie „Feed“, sofern keine andere Übersetzung registriert ist.
- Innen steht ein Protokoll (`role="log"`) mit deaktiviertem `aria-live`. Neue Einträge kündigt eine einzige höfliche Live-Region an. Bei `live="polite"` (Standard) wird ein fertiggestellter fremder Eintrag einmal angekündigt. Bei `live="off"` übernimmt die Hostanwendung Ansagen über `announce()`. Die Eigenschaft `announceItem(entry, context)` legt deren Inhalt fest.
- In einem fokussierten Eintrag wechseln Auf- und Abwärtspfeil zu den benachbarten Einträgen. Pos1 und Ende springen zum ersten und letzten geladenen Eintrag. Aufwärtspfeil am ersten Eintrag fordert ältere Einträge an. Schaltflächen innerhalb eines Eintrags behalten ihre eigene Tastenbelegung.
- Das Scrollverhalten beachtet `prefers-reduced-motion`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `changes` | Zeichenfolge | `content` | `content`, `revision` | Bestimmt, wie zwei Einträge mit derselben `id` verglichen werden. |
| `has-more` | Ja/Nein | nein | — | Es gibt ältere Einträge. Die Schaltfläche ist sichtbar, und das Erreichen des oberen Rands fordert sie an. |
| `loading` | boolesch | nein | — | Erste Seite unterwegs: statt des Leerzustands sf-empty-state processing inline, Spinner und „Einträge werden geladen“ (`loading-text`), nie „Noch keine Einträge“. Beendet wird es durch `set-items` und `load-failed`. |
| `label` | Zeichenfolge | — | — | Zugänglicher Name der Region, standardmäßig „Feed“ in der Seitensprache. |
| `live` | Zeichenfolge | `polite` | `polite`, `off` | Mit `polite` wird ein abgeschlossener fremder Eintrag einmal angekündigt. Bei `off` kann die Anwendung über `announce()` selbst eine Ansage auslösen. |
| `items` | Liste von Objekten | `[]` | — | Einträge in Anzeigereihenfolge, älteste zuerst. Jedes Objekt enthält eine `id`. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | `default` | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `setItems(args: object)` | Objekt | Ersetzt den gesamten Feed und zeigt sein Ende. Die Einträge werden nicht angekündigt. |
| `prependItems(args: object)` | Objekt | Fügt ältere Einträge oben ein, ohne die Leseposition zu verschieben. Schließt die Anfrage ab. |
| `upsert(args: object)` | Objekt | Hängt einen Eintrag an oder aktualisiert ihn an Ort und Stelle. Er wird nur bei einer Änderung der Darstellung neu gerendert. |
| `setView(args: object)` | Objekt | Ergänzt `view` eines angezeigten Eintrags. |
| `detach(args: object\|string)` | Objekt | Entfernt einen Eintrag und beendet dessen Strom als abgebrochen. `remove()` bleibt die native Browsermethode. |
| `cancel(args: object\|string)` | Objekt | Stoppt die Darstellung eines wachsenden Eintrags sofort und bricht den Strom ab. |
| `redraw(args?: object\|string)` | Objekt | Rendert einen oder alle Einträge erneut, wenn sich Daten der Renderfunktion geändert haben. |
| `requestEarlier()` | Objekt | Fordert wie die Schaltfläche oder das Scrollen an den oberen Rand ältere Einträge an. Während einer laufenden Anfrage geschieht nichts. |
| `earlierFailed()` | Objekt | Aktiviert nach einer fehlgeschlagenen Anfrage die Schaltfläche erneut. |
| `loadFailed(args: object)` | Objekt | Das erste Lesen ist fehlgeschlagen, und es gibt nichts anzuzeigen: statt des Leerzustands ein Fehler wie bei sf-search (sf-empty-state). `error`: Quelle nicht verfügbar, „Wiederholen“ sendet `retry`; `no-access`: kein Zugriff; `refused`: Satz des Hosts (`text`), nichts zu klicken. Das nächste `set-items` entfernt den Fehler. Die sf.data-Quelle (`data-sf-source`) ruft die Methode selbst auf. |
| `scrollToLatest(args?: object)` | Objekt | Scrollt zum letzten Eintrag und setzt mit `focus` den Fokus darauf. |
| `announce(args: object\|string)` | Objekt | Liest Text einmal höflich über die Live-Region des Feeds vor, gekürzt auf 240 Zeichen. |
| `isAtLatest()` | Ja/Nein | Gibt an, ob das Ende des Feeds sichtbar ist. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | Ältere Einträge werden mit `{direction: 'before', before}` angefordert. Das Abbrechen des Ereignisses wirkt wie `earlierFailed()`. |
| `sf-list-feed-retry` | leeres Objekt | „Wiederholen“ im Fehler (`load-failed error`; Wörterbuch §5, `retry`): Die Komponente zeigt die Ladeanzeige, und der Host wiederholt dieselbe Anfrage (die sf.data-Quelle tut das selbst). Ein Abbrechen des Ereignisses lässt den Fehler stehen. |
| `sf-list-feed-begun` | `{ id: any }` | Ein wachsender Eintrag ist eingetroffen. |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | Ein wachsender Eintrag wurde an Ort und Stelle aktualisiert und neu gerendert. |
| `sf-list-feed-completed` | `{ id: any }` | Der Eintrag ist vollständig und wächst nicht weiter. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | Die Aktualisierung endete mit einem Fehler (`{id, reason, message}`). |
| `sf-list-feed-cancelled` | `{ id: any }` | Der Strom wurde gestoppt, etwa durch `cancel`, abgebrochenes Warten, das Entfernen des Eintrags oder einen ersetzten Feed. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-list-feed>`, Vertrag `smart.list-feed`, Version `1.6.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert nur mit einer über einen Port verbundenen Anwendung und kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Seitenregion gelesen. Die Komponente vergibt den Namen. Tastatur: `Tab`, Eingabe, Leertaste, Aufwärts- und Abwärtspfeil, Pos1 und Ende. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## Siehe auch

- [Liste](/de/smart/content/list/) – Interaktive Liste mit Zeilenaktionen.
- [Leseposition](/de/guide/functions/screen/reading-position/) – `SF.readingPosition` ist die Grundlage der Feed-Navigation.
- Rezept: [„Liste der E-Mails und Unterhaltungen“](/de/recipes/find/mail-chat-list/).
