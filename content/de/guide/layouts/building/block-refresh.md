---
title: "Einen Block aktualisieren"
description: "SF.FragmentRefresh aktualisiert einen einzelnen Block, etwa ein Diagramm, eine Tabelle oder einen Zähler, über seine eigenen Links und Formulare. Der übrige Teil der Seite bleibt geöffnet."
---

# Einen Block aktualisieren

Oft hat ein einzelner Block einer Arbeitsansicht eigene Bedienelemente, etwa ein Diagramm mit Wochen- und Monatsansicht, eine filterbare Tabelle oder ein Zähler. Bei einem Klick genügt es, diesen Block neu zu laden. Dafür stellt der Framework-Kern `SF.FragmentRefresh` bereit. Die Funktion folgt dem [Standard für Oberflächenfragmente](/de/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1, Vertrag 1).

Der Block wird durch Markierung deklariert; der Produkt-Code für den Block wird nicht geschrieben. Die Verweise und Formulare des Blocks bleiben üblich `<a href>` und `<form method="get">`: Ohne JavaScript laden sie jeweils die Seite mit den erforderlichen Parametern im URL-Adressformat.

## Aktivierung

Die Seitenumhüllung wird einmal aktualisiert.

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| Konfiguration | Was bestimmt | Standardmäßig |
| :--- | :--- | :--- |
| `scope` | Anfang der Reise, bei der das Update läuft | `/` |
| `onFullLoad` | Funktion `(url, reason)` anstelle einer vollständigen Seitenladung | — |
| `timeoutMs` | Wie lange muss man auf eine Antwort warten, in ms? | `10000` |

| Mitglied | Was tut? |
| :--- | :--- |
| `enable(options)` | Aktiviert das Update der Blöcke auf der Seite; der erneute Aufruf ersetzt die Einstellungen. |
| `disable()` | Deaktiviert es und unterbricht die noch laufenden Anfragen. |
| `refresh(element, url, {history})` | Aktualisiert den Block an der Adresse aus dem Skript; `history` — `push` (Standardweise), `replace` oder `none`. |
| `contract` | `1` — die Version des Vertrags, die das Kernsystem versteht. |
| `enabled` | `true`, solange das Update aktiv ist. |

Das Objekt ist sofort nach der Ausführung `core.js`, ab Version `core.runtime` 1.69.0, verfügbar und führt bis `enable()` keine Aktion aus.

## Block-Markup

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="Periode">
    <a href="?period=7d">Wochen</a>
    <a href="?period=30d">Monat</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="Skala">
    <a href="?scale=linear">Normal</a>
    <a href="?scale=log">Logarithmische</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| Attribut | Was bestimmt |
| :--- | :--- |
| `data-sf-fragment` | Name des Blocks, eindeutig auf der Seite mit Punkt: `env.load-history`. |
| `data-sf-fragment-keys` | Die Parameter des Adresses, die dem Block gehören, getrennt durch Leerzeichen, bis zu 16. |
| `data-sf-fragment-mode` | `data` — der Server liefert Daten für die Teile des Blocks; `html` — der Block wird vollständig markiert. |
| `data-sf-fragment-contract` | `1` — Vertragsversion. |
| `data-sf-fragment-reads` | Parameter eines anderen Blocks, von denen dieser Block abhängt; optional. |
| `data-sf-fragment-port` | Datenport des Block- `<Standard>@<die ältere Version>`; optional. |
| `data-sf-fragment-part` | Teil des Blocks im Modus `data`, in dem der Server Felder übermittelt. |
| `<script type="application/json" data-sf-fragment-data>` | Erste Daten des Blocks im Modus `data`, in demselben Format wie die Antwort des Servers. |
| `data-sf-fragment-history="replace"` | Die Gruppenlinks ersetzen die Historie und fügen keine neue hinzu. |
| `data-sf-fragment-sets` | Welche Parameter legt die Link- oder Gruppenkonfiguration fest, wenn dies über die Gruppenlinks nicht sichtbar ist? |
| `data-full-load` | Ein Link oder eine Form innerhalb eines Blocks lädt die Seite vollständig. |

Jedem Parameter einer Adresse gehört ein Eigentümer. Wenn zwei Blöcke einen Parameter oder ein einheitliches Namen festlegen, werden beide zu normalen Einträgen: ihre Verweise laden die ganze Seite, in der Konsole tritt ein Fehler auf, auf dem Dokument wird ein Ereignis `sf-fragment-conflict` ausgelöst.

## Welche Links den Block aktualisieren

Der Kern übernimmt einen Link oder ein `GET`-Formular eines Blocks nur bei gleichem Ursprung und gleichem Seitenpfad. Abweichen dürfen ausschließlich Parameter, die dieser oder ein anderer Block deklariert. Ein Fragmentbezeichner zählt nicht. Andere Parameter gehören zur Seite. Ändert sich ein solcher Parameter oder der Pfad, übernehmen Browser oder [Bereichsnavigation](/de/guide/layouts/building/region-navigation/). Gleiches gilt für `POST`, die Zusatztasten `Ctrl`, `Cmd`, `Shift`, `Alt` sowie die Attribute `target`, `download` und `data-full-load`.

## Serveranfrage und Antwort

Der Kernel sendet `GET` an die Adresse des Links (Parameter anderer Module – wie auf der Seite) mit den Headers `X-SIMAI-Fragment: <Name des Blocks>`, `X-SIMAI-Fragment-Mode: data` oder `html` und `X-SIMAI-Fragment-Contract: 1`. Der Server antwortet mit Status 200 ohne Umleitung, gibt die gleichen `X-SIMAI-Fragment` und `X-SIMAI-Fragment-Contract` zurück, setzt `Vary` auf beide Anforderungsheader und `Cache-Control: private, no-store`.

Antwort im Modus `data` – JSON bis 256 KB:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` — `populated`, `empty` oder `no-access`; der Block erhält `data-sf-fragment-state`, Teile ohne sein eigenes Zustandsinformation — `data-state`.
- `url` und `keys` — die Adresse, die der Server verwendet; das Kernel schreibt sie in die Adresszeile.
- `parts` — nur Teile dieses Blocks und nur deren Felder: Eigenschaften des Elements oder Attribute `data-*`.

Antwort im Modus `html` – externer Baustein des Blocks, ein einziger Knoten mit dem gleichen Namen des Blocks.

Die Antwort wird zunächst vollständig überprüft und erst danach in einem Schritt gezeichnet. Anschließend wird die Adresse gespeichert: eine neue Eintrag in der Historie, für Gruppen mit `data-sf-fragment-history="replace"` – die aktuelle Eintrag ersetzt. Die Scrolle wird nicht verschoben, der Fokus bleibt auf der geklickten Link, `aria-current` wechselt auf die Links mit den angewendeten Werten.

## Wartezeit und Fehlerbehandlung

- Ein Block – ein Anfrage: Ein neuer unterbricht den bestehenden, der verspätete Antwort wird verworfen.
- Nach 150 ms entsteht innerhalb des Blocks ein Skelett; die Höhe des Blocks ändert sich nicht.
- Netzstörung, Wartezeit länger als 10 Sekunden oder Antwort 5xx – innerhalb des Blocks Fehlerzustand mit Taste zum Wiederholen (`sf-fragment-error`).
- Antwort 4xx, Umleitung, fehlender oder anderer bestätigender Header, anderes Name, Root, Teil, Port oder Vertrag, anderer Typ oder falscher JSON – die Seite wird vollständig an dieser Adresse (`sf-fragment-fallback` mit Grund) geladen. Der Server zeigt selbst den Eintritt, „Zugriff verweigert“ oder „nicht gefunden“. Ein halb gezeichnetes Blockelement existiert nicht.
- Aktualisierungen im Timer im Vertrag 1 bestehen nicht.

## Verknüpfte Blöcke und Browserverlauf

Der Block, dessen Parameter geändert wurden, meldet dieses Ereignis mit `sf-fragment-parameters`; jeder Block, der diese Parameter liest (`data-sf-fragment-reads`), wird durch einen eigenen Anfrageprozess aktualisiert. Die Adresse speichert den Besitzer der Parameter ein einziges Mal.

«Zurück» und «Weiter» zwischen Einträgen, die sich nur in den Blockparametern unterscheiden, aktualisieren diese Blöcke ohne Seitenneuaufladung. Einträge der Geschichte werden durch das Kernsystem mit einer Markierung gekennzeichnet; Einträge, die der Produkt selbst schreibt, werden vom Kernsystem nicht verändert.

## Ereignisse

| Ereignis | Wenn | `detail` |
| :--- | :--- | :--- |
| `sf-fragment-refresh` | Vor dem Antrag; kann abgebrochen werden | `{fragment, url, mode}` |
| `sf-fragment-load` | Block gezeichnet | `{fragment, url, mode, state}` |
| `sf-fragment-error` | Status des Fehlers mit Wiederholung | `{fragment, url, reason}` |
| `sf-fragment-fallback` | anstelle eines Seitenupdates wird die Seite vollständig neu geladen | `{fragment, url, reason}` |
| `sf-fragment-parameters` | Block hat seine Parameter geändert. | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | auf der Seite Parameter oder Name mit zwei Eigentümern | `{kind, name, ids}` |

## Siehe auch

- [Navigation innerhalb der Seitenbereiche](/de/guide/layouts/building/region-navigation/) – Ersetzt das gesamte Inhaltselement.
- [Interfaceteile](/de/guide/layouts/building/interface-fragments/) – Standard, zu dem der Block gehört.
