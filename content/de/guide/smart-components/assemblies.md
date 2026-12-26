---
title: "Kompositionen"
description: "Wie mehrere Smart-Komponenten eine Komposition bilden: Daten, Schlüssel, Rollen, bedingte Bausteine, Layout, Schnittstelle und Geltungsbereich sowie Verlauf und vordefinierte Datenbindungen."
---

# Kompositionen

Eine Komposition ist eine Komponente aus anderen Komponenten, etwa eine Ansicht, eine Karte oder ein Bedienfeld. Ihr innerer Aufbau umfasst **Bausteine**, **Daten** und **Regeln**. Nach außen bietet sie dieselben vier Schnittstellenteile wie ein einzelner Baustein. Dieses Kapitel behandelt Daten, Rollen, Verknüpfungen, Layouts, die öffentliche Schnittstelle und den Geltungsbereich einer Instanz. Regeln sind in einem eigenen Kapitel beschrieben.

Das Projekt beschreibt die Erstellung eines Manifests und registriert diese durch Aufruf von `SF.Assembly.define(manifest, {layouts, lang})`; danach funktioniert der Build-Tag auf der Seite wie jeder andere Komponente. Derzeit sind keine der bereitgestellten Komponenten enthalten, daher sind Beispiele für Seiten nur Vorlagen: die Tags `sf-record-list`, `sf-source`, `sf-search-field`, `sf-field-group` und `sf-contact-row` sind in der Bereitstellung nicht enthalten.

## Beispiel: durchsuchbare Liste von Datensätzen

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="Komposition „Datensatzliste“: Die Bausteine schreiben und lesen die Daten. Eine Regel reagiert auf das Ereignis."}
flowchart TB
    subgraph links["Verknüpfung: Ein Baustein schreibt einen Schlüssel, ein anderer liest ihn"]
        direction LR
        search["Suche"] --> query(["query"]) --> source["Datenquelle"] --> items(["items"]) --> list["Liste"]
    end
    subgraph moment["Regel r-open beim Öffnen eines Eintrags"]
        direction LR
        rule{{"set chosen — emit open"}} --> chosen(["chosen"])
        rule --> out["Nach außen: Ereignis open"]
    end
    list -- "Ereignis open" --> rule
:::

Der Benutzer gibt Text ein, um nachzufahren → der Suchalgorithmus schreibt `query` → die Quelle erhält einen neuen Anfrage und schreibt `items` → die Liste wird neu gezeichnet. Dies geschieht durch Verbindungen, ohne ein einheitliches Regelwerk. Regeln werden nur für **Momente** benötigt: „Wenn eine Eintragung geöffnet wurde – sie speichern und außerhalb melden“, „wenn von außen eine Aktualisierung angefordert wurde – die Quelle auffordern“.

Auf dem Stand ist der gesamte Bildschirm des Polygon-UI-Admin zusammengefasst – Menü, Seitenkopf, Liste mit Suchfunktion, Filtern, Sortierung, Seitensteuerung und gespeicherten Ansichten sowie eine Datensatzansicht mit lazy-Sections: drei Builds werden ohne Fehler überprüft und alle 35 Szenarien im Browser ohne eine einzige JavaScript-Zeile für diesen Bildschirm ausgeführt.

## Eindeutige Zuständigkeit für jeden Datenschlüssel

Die Assembly deklariert Schlüssel. Jeder besitzt eine Art und genau **einen Eigentümer** – den, der den Schlüssel geschrieben hat.

| Der Eigentümer | Wer erstellt den Schlüssel? |
| :--- | :--- |
| Name der Rolle | diese Teile über seinen Wert hinweg |
| `parent` | Elter: Schlüssel — eine der Einstellungen der selbst erstellten Konfiguration |
| `logic` | Regeln zur Zusammenstellung; in der Studio handelt es sich um eine „Variable“ |
| `derived` | keiner: Der Schlüssel wird aus anderen Schlüsseln berechnet |

- Der Schlüssel mit dem Besitzer `logic` muss einen `initial` seines Typs haben; seine Signatur wird aus der Datei der Wörter (`keys.<Schlüssel>`) entnommen und nicht aus dem Manifest.
- Der Typ `state` speichert ein der sieben Datenzustände: `idle`, `loading`, `ready`, `empty`, `error`, `refused`, `unavailable`.
- Die Aufnahme eines nicht deklarierten Schlüssels, die Aufnahme durch kein Eigentümer sowie die Aufnahme des falschen Typs wird abgelehnt und wird in den Protokoll eingetragen.
- Jeder Instanz einer Assembly hat eigene Schlüssel, weshalb identische Namen in zwei Assemblys einander nicht stören.

## Abgeleitete Schlüssel

Ein Schlüssel kann aus anderen Schlüsseln berechnet werden:

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from` — Lesen oder Bedingung, die ausschließlich aus geschlossenen Regellisten besteht: `sum`, `object`, `choose`, `eq`, `all` und andere, siehe [Regeln](/de/guide/smart-components/rules/#woher-ein-gelesener-wert-stammt). Ausdrücke, Funktionen und Schleifen sind nicht vorhanden. Das, was sie nicht ausdrücken können, ist ein berechenbares Wert in der `behaviour.js` Detail oder die Host-Arbeit.
- Die abgeleitete Schlüssel wird niemand schreiben: weder Detail, noch Regel, noch Elter.
- Er wird berechnet, nachdem die Spielzüge angewendet wurden und vor dem Versenden der Verbindungen, weshalb alle Details ein einheitiges, konsistentes Zustandsbild erhalten. Ein gleichbleibender Ergebnis wird nicht erneut übermittelt.
- Er hat keine Nebenwirkungen. Der Zyklus zwischen den abgeleiteten Schlüsseln lässt die Prüfung aus.
- Zwei Regeln, die auf ein Ereignis jeweils einen Flag in `true` und in `false` setzen, bilden einen abgeleiteten Schlüssel.

:::diagram {engine=mermaid title="Abhängiges Formular: Die Auswahl setzt kind. Der abgeleitete Schlüssel is-company aktiviert das Feld für die Steuernummer (INN)."}
flowchart LR
    choice["Auswahl zwischen Person und Unternehmen"] --> kind(["kind"])
    kind --> derived{{"is-company gilt, wenn kind den Wert company hat"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["Feld für die Steuernummer"]
:::

## Rollen und Verknüpfungen

**Verbindung** ist ein Zustand, kein Moment. Sie verbindet die Konfiguration eines Teils mit einem Schlüssel (Teil liest) oder den Wert eines Teils mit einem Schlüssel (Teil schreibt). Ein später eingefügter Teil erhält sofort den aktuellen Wert; ein identisches Werteverteilung wird nicht erneut übermittelt.

| Eintrag in `bind` | Richtung |
| :--- | :--- |
| `"settings.<Konfiguration>": "<Schlüssel>"` | Schlüssel → Konfiguration des Teils |
| `"values.<Wert>": "<Schlüssel>"` | Wert der Teil → Schlüssel; der Teil wird zum Besitzer des Schlüssels |

- Jede Verbindung wird mit dem Interface des Teils verglichen.
- Der Teil, der keine Verbindungen seiner Rolle herstellen kann, tritt der Rolle nicht bei.
- Teile lesen und schreiben Schlüssel und führen Anweisungen von Regeln aus. Sie rufen sich gegenseitig nicht und hören keine Ereignisse von einander.

Die Rolle verfügt über Felder:

| Feld | Was bestimmt |
| :--- | :--- |
| `part` | Tag der Detail, kann mit der höheren Version: `"sf-view-table@2"` |
| `accepts` | der Schnittstelle, die die Komponente umsetzen muss: `"map-view@1"` |
| `bind` | Verbindungen mit Schlüsseln |
| `settings` | Konstante Einstellungen der Bauteil-Definition |
| `start` | beim Start der Teile – siehe [Erster Frame und lazy Loading](/de/guide/smart-components/first-paint/) |
| `if`, `hidden` | bei Entfernen oder Verstecken der Bauteil — siehe unten |
| `each` | Die Rolle wird für jede Eintragung der Liste wiederholt — siehe unten |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **Konstante Einstellungen.** Eine Rolle kann detaillierte konstante Werte bereitstellen: `"settings": {"name": "inn", "required": true}`. Jeder wird mit dem Schnittstelle der Detaildefinition verglichen, wie eine Beziehung. Das Wort für die Benutzer für eine konstante Einstellung im Manifest existiert nicht: Es befindet sich in der Bauplan-Datei unter `roles.<Rolle>.settings.<Konfiguration>` und wird vom Detail auf seiner Sprache erhalten. Eine Einstellung mit einem Wort wird wie jede andere mit einem Schlüssel verknüpft, der die Daten hält: der Name der Eintrag, die Host-Phrase.
- **Feste Auswahllisten.** Bei Auswahloptionen, festen Registerkarten und Tabellenspalten gibt die Rolle nur Werte und Schlüssel an, etwa `"options": [{"value": "open"}, {"value": "won"}]` und `"columns": [{"key": "title"}]`. Die zugehörigen Texte stammen aus der Sprachdatei. Siehe [Texte für feste Auswahllisten](/de/guide/smart-components/language/#texte-für-feste-auswahllisten).
- **Verbindungsaufbau.** Die Verbindung kann warten: `{"key": "query", "debounce": 250}`. Der Schlüssel wird sofort gewechselt, während der Detailwert nach 250 ms ohne neue Änderungen übernommen wird. `debounce` ist der einzige Verbindungsbetreiber.
- **Ältere Version der Bauteil.** `"part": "sf-view-table@2"` festigt die ältere Version. Ein Bauteil mit einer anderen älteren Version wird beim Laden mit dem Grund `major-mismatch` abgelehnt und beide Versionen werden berücksichtigt; weitere Details siehe im Abschnitt [Vertragsschlussabdruck](/de/guide/smart-components/folder/#prüfsumme-des-vertrags).
- **Mehrere Werte zusammen.** Details, die mehrere Werte gleichzeitig benötigen, sind lesbarer als mehrere Schlüssel mit unterschiedlichen Eigentümern und werden daher besser als ein Schlüssel-Objekt mit einem einzigen Eigentümer dargestellt.
- **Rolle am Schnittstelle.** `"accepts": "<Interface>@<die ältere Version>"` prüft die Details nach `implements`, wie das Inhalt des Slots. Ein Detail aus dem Partnerpaket wird nur in die Zusammenstellung aufgenommen, entweder so oder über den Slot – siehe [Partnerpakete und Projekte](/de/guide/smart-components/packages/).

## Bausteine ein- und ausblenden

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| Feld | Solange die Bedingung besteht | Wann verwenden? |
| :--- | :--- | :--- |
| `if` | `false`: Komponente entfernt sich aus dem DOM, aus dem Formularwert und aus der Formularerkennung; der Instanz wird mit ihrem Zustand gespeichert und zurückgegeben, die Regeln ihrer Rolle werden nicht ausgeführt | Teil gehört nicht zum Verfahren: USt-Identifikationsnummer der Gesellschaft für ein Privatpersonen |
| `hidden` | `true`: die Komponente bleibt im DOM mit dem Attribut `hidden`, alle Felder der Form sind deaktiviert – nichts wird gesendet und es behindert die Übermittlung nicht | die Teile, die ein Mensch sofort zurückgeben kann |

- `if` und `hidden` werden als logischer Schlüssel oder sein Negation `!<Schlüssel>` bezeichnet.
- `if="<Schlüssel>"` auf dem Auslegungs-Element beträgt `if` pro Rolle innerhalb desselben.
- Das Feld, das nur durch Stile verborgen ist, würde die Absendung stören, da der Benutzer es nicht sieht, und würde ein leeres Wert senden. Deshalb wird es über `if` oder `hidden` versteckt, nicht über eine Klasse.

## Eine Rolle pro Datensatz

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each` nennt die Schlüssel-Liste, bei der die Einträge `id` haben. Die Ausrichtung wird `<x-role name="contact">` einmal geschrieben, während die Rolle für jede Eintrag in ihrer Reihenfolge wiederholt wird.
- Jeder Artikel steht auf der Rolle `contact[<Code zur Aufzeichnung>]`; ihr `bind` kann `entry.<Feld>` lesen.
- Die Details werden beim Erstellen einer neuen Liste nach dem Code gespeichert: Die Eintrag, der bleibt, speichert den Element, die eingegebenen Werte und die Identifikatoren. Der Eintrag, der verschwindet, wird entfernt, und sein Bereich endet.
- Regeln hören `contact.<Ereignis>` von jeder Aufzeichnung, während das Lesen `{"entry": "<Feld>"}` die Aufzeichnung der entsprechenden Detailinformation liest, die das Ereignis ausgelöst hat.
- Die Liste wird durch die Schritte `append` und `remove` oder die Details, die ihn verfassen, geändert.
- Jeder Slot pro Eintrag wiederholt den Inhalt, der von der Seite bereitgestellt wird; die Rolle pro Eintrag wiederholt die Details, die die Komposition besitzt.

### Im Bedienfeld eines Containers

Wenn `<x-role>` der Rolle mit `each` innerhalb der Detailpanel-Containerkomponente – des Elements mit `role="tabpanel"`, `<details>`, Abschnitt `sf-accordion` – ist, wird das gesamte Panel in der Reihenfolge der Einträge und mit `data-entry="<Code zur Aufzeichnung>"` wiederholt. Der Container verwendet die gleiche Liste an Einträgen und zeigt das Panel der ausgewählten Einträge an.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- Die Leiste wird einmal in der Layout-Ansicht erstellt; die Prüfung 4 überprüft, dass ihr Container die Liste der Rollen (`"settings.items": "<Schlüssel aus each>"`) übernimmt.
- Die von dem Container geschlossene Leiste erhält `hidden`, weshalb der Eintrag `opened` innerhalb davon beim Öffnen der Registerkarte aktiviert wird.
- Die Aufzeichnungsleiste auf dem Stand nimmt von dem Host eine Registerkarte und eine Detailangabe pro Registerkarte.

## Layouts

Layout – HTML-Template für die Zusammenstellung, das Rollen mit dem Tag `<x-role>` positioniert und Schlüssel anzeigen kann. Bei Änderung des Layouts werden die Details mit ihrem Zustand übernommen. `<x-role>` Rollen mit `each` Wiederholungen wird für jede Eintragung ausgegeben.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## Öffentliche Schnittstelle einer Komposition

Jeder Teil der Schnittstelle erhält die Komposition so:

| Teil | Wie man sie herstellt | Was ist in der Komposition enthalten? |
| :--- | :--- | :--- |
| `settings` | deklarieren den Schlüssel mit Herrscher `parent` | dieser Schlüssel; Regeln können auf `outside.<Konfiguration>` reagieren |
| `values` | Sie geben dem Wert `"value": "<Schlüssel>"` ein. | dieser Schlüssel; der Besitzer bleibt allein |
| `events` | Schritt `emit` in der Regel | — |
| `actions` | erklären die Wirksamkeit | Regeln reagieren auf `outside.<Aktion>` |

Der Elternteil nutzt die Zusammenstellung wie eine normale Komponente: Er verknüpft ihre Einstellungen und Werte, reagiert auf ihre Ereignisse und fordert von ihr Aktionen. Was darin ist, sieht er nicht.

Der Host-Port der Seitenübersicht wird einmal an die Oberbau-Instanz übermittelt, während der Runtime die Details innerhalb der Instanz weiterleitet, siehe [Port innerhalb der Bauweise](/de/guide/smart-components/data/#port-innerhalb-einer-komposition).

## Grenzen der Komposition und explizite Ausgaben

- Die Ereignisse des Schnittstellenabschnitts werden bei der Baugruppe angehalten. Nur das, was vom Schritt `emit` gesendet wurde, verlässt das System.
- Normale Seitenereignisse überschreiten die Grenze: `change`, `input`, `click` und andere Feldereignisse innerhalb der Komposition – dies sind DOM-Ereignisse und keine Schnittstelleneigenschaften. Das Ereignis der Schnittstelle, das `"carries": "native"` deklariert ist, wird ebenfalls verarbeitet.
- Die Aktion, die kein Regel erfasst, wird in den Log geführt und wird nicht weitergeleitet.
- Die Seite zeigt nur die eigenen Ereignisse der Zusammenstellung an.

## Instanzkennungen

Instanzcode — sein **Pfad nach Rollen**:

| Wo ist es denn? | Code |
| :--- | :--- |
| Auf der Seite | `page/<id des Hosts oder data-sf-role>` |
| Innerhalb der Komposition | `<Elterncode>/<Rolle>` |
| Detaillierung pro Eintrag | `<Elterncode>/<Rolle>[<Code zur Aufzeichnung>]` |

- Die Identifikatoren, die die Vorlagen (für `for`, `aria-controls`, `aria-labelledby`) bilden, werden aus dem Pfad erzeugt: Jede Folge nicht-buchstabierter Zeichen wird durch `-` ersetzt, danach folgt `--<ortsbezogenes Name>`. Der Zähler ist niemals ein Identifikator: Bei der Vertauschung zweier Instanzen werden die Nummern vertauscht, der Server-Label kann sie jedoch nicht wiederholen.
- Ein Instanz der obersten Ebene ohne `id` und ohne `data-sf-role` – Warnung; er erhält die Nummer `<Tag>[<n>]` in der Dokumentation.
- Zwei identische Pfade – Fehler im Protokoll; der zweite Instanz wird nicht gestartet.
- Die Instanz sucht den Eltern über den nächstgelegenen Host der Komposition im DOM, selbst wenn dieser noch nicht definiert ist, und wartet auf die Startaktion des Elterns.

## Ansagen für Screenreader

Bei der Sammlung, wie bei jedem anderen Komponenten, werden Rolle und Name in `accessibility` deklariert. Die Werte, die sie mitteilt, werden in `accessibility.announces` aufgelistet, und der Header-Level wird aus der Einstellung `heading-level` abgerufen. Weitere Details finden Sie auf der Seite [Barrierefreiheit](/de/guide/smart-components/accessibility/).

## Geltungsbereich einer Instanz

Jeder Instanz hat Details, Baugruppen, Teile pro Eintrag eine **Region**: ein Abbruchsignal, das der Laufzeit das Verhalten und die Zusammenstellung übermittelt.

- Alles, was ein Instanz startet, ist mit dem Bereich verknüpft: Seiten- und anderen Knoten-Handler, Timer, Anfragen, Threads, Observatoren, registrierter Layer.
- Der Bereich endet, wenn die Instanz entfernt wird: sie wird aus der Seite genommen und nicht erneut in demselben Frame platziert, ihre Einträge werden aus der Rolle entfernt, oder ihre Assembly wird entfernt. Alle angeschlossenen Verbindungen werden sofort aufgehoben.
- Der Schritt, der wartete, bis die Region beendet war, ist `cancelled`. Eine Änderung, die bereits an den Host gesendet wurde, wird nicht rückgängig gemacht: Sein später Antwort wird in den Protokoll eingetragen und verworfen.
- Die Detail ist außerhalb des DOM aufgrund `if` und das Detail, das durch die Tastaturumstellung verschoben wurde, behält seinen Bereich.
- `behaviour.js` erhält eine Region und übermittelt sie an alles, was gestartet wird:

```js
// scope — Stoppsignal, das der Runtime das Instanzverhalten übergeben hat
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

Prüfung 36 setzt und entfernt eine Instanz hundertmal und behauptet, dass sie übrig geblieben ist.

## Ein gemeinsames Kompositionsmodell

Während der Ausführung besteht die Komposition aus einer – Assembly. Recipe und Dokument, Dokumente der Komposition Docara und Larena, werden entweder in Assemblys – Rollen, Schlüssel standardmäßiger Typen, Verbindungen und Regeln – kompiliert, oder bleiben als Speicher- und Publikationsformate bestehen. Sie besitzen während der Ausführung keine eigenen Bereiche, Verbindungen, Ereignisse oder Regeln.

## Verlauf und Speicherung

Im Arbeitsmodus speichert die Bus nur das aktuelle Zustands; ihre Geschichte ist der Entwicklungstagesprotokoll. Der Schlüssel kann folgende Funktionen aktivieren:

| Flag | Funktion |
| :--- | :--- |
| `"undoable": true` | die Geschichte der Storno- und Wiederherstellung |
| `"persist": "url"` | tiefere Links und die Schaltfläche „Zurück“ |
| `"persist": "local"` | der von dem Menschen erinnerte Ansicht |
| `"persist": "host"` | die Konfiguration, die die Anwendung speichert |

- **Speichert nur die obere Baugruppe.** Die Schlüssel der eingebetteten Baugruppe leben in der Speicherung und werden im Protokoll dokumentiert.
- **`undoable` in dieser Ausführungsumgebung ist ausgelagert:** Der Schlüssel kann ihn deklarieren, er funktioniert sowieso auch ohne ihn, und die Definition notiert dies als Hinweis.
- **Bei `persist: "host"` Kabel gibt es derzeit kein:** Ort, der weder `url` noch `local` ist, und wird in der Speicherung mit einer Warnmeldung im Protokoll gespeichert.

## Vordefinierte Datenbindungen

Ein Teil kann Schrauben deklarieren – Standardverbindungen mit Schlüsseln eines Wörterbuchs in der gleichen Form wie `bind`:

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- Die Bauteil wird beim Einbau selbst verbunden.
- Eine Rolle kann eine Schnittstelle neu definieren.
- Die Schraube bezeichnet den festen Schlüssel. Ein während der Betriebszeit ausgewählter Schlüssel kann keine Schraube sein – nur so kann die Konstruktion die Verbindung überprüfen.
- Die Studio zeigt, was durch den Schippe mit einer grauen Verbindung mit der Markierung „selbst“ verbunden ist; der Mensch kann es öffnen und ändern.

## Siehe auch

- [Regeln](/de/guide/smart-components/rules/) — Momente, Schritte und Ablauf.
- [Daten vom Server](/de/guide/smart-components/data/) – Rolle `source` und Datenstatus.
- [Slots](/de/guide/smart-components/slots/) — Detail, das die Seite einfügt.
