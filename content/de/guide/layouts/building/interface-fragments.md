---
title: "Oberflächenfragmente"
description: "Ein Oberflächenfragment ist eine zusammengesetzte Smart-Komponente in einem benannten Seitenbereich. Seine Beschreibung legt Bereiche, Port, Ein- und Ausgänge, Zugriff, URL-Schlüssel und Budget fest."
---

# Oberflächenfragmente

Eine Arbeitsoberfläche lässt sich aus **Fragmenten** zusammensetzen, etwa einer Dateiliste, einem Ordnerbaum, einem Benachrichtigungszähler und einer Datensatzkarte. Ein Fragment ist eine zusammengesetzte Smart-Komponente in einem benannten Seitenbereich wie `content`. Es besitzt genau einen Host-Port für die Kommunikation mit der Anwendung und veröffentlichte Kompositionsports für den Austausch mit benachbarten Fragmenten. Oberflächenfragmente sind weder eigenständige Seiten noch Vorlagen oder serverseitige Einfügungen mit eigenem Verhalten. Ein Recipe-Fragment wiederum ist ein wiederverwendbarer Teil des Bauplans (siehe [Recipe-Begriffe](/de/guide/layouts/building/recipe-templates-and-variants/#recipe-glossar)). Für Oberflächenfragmente gilt [`simai.interface-fragment`](/de/guide/standards/map/#oberflächenfragment-simai-interface-fragment) 1.0.2.

## Verknüpfungen zwischen Fragmenten

Die Fragmente kennen sich nicht:

- Der Fragment ruft keine Methoden eines anderen Fragments auf, wendet sich nicht an seinen Host-Port und sucht ihn nicht im DOM.
- Das, was der Fragment an seine Nachbarn sendet, fließt über seinen veröffentlichten Ausgang, während das, was er empfängt, über den angegebenen Eingang eintritt;
- Seite – ein `layout.scope`: Fragmente – ihre endgültigen Endpunkte; die Routen zwischen ihren Anschlüssen wird von der Seite, nicht von den Fragmenten, deklariert;
- Der Route werden zwei bestehende Endpunkte zugeordnet, und die Typen der Werte an ihren Enden stimmen überein ([Typen der Werte der Route](/de/guide/layouts/reference/value-types/)).

Der Wert zwischen den Fragmente gibt an, wo und was geändert wurde, enthält jedoch keine Daten. Die Liste der Dateien sendet `files-moved` mit Identifikatoren und Ordnern; das Verzeichnisbaum empfängt diese und liest die benötigten Ordnern über seinen Host-Port mit den entsprechenden Rechten. Die Auswirkungen der Anwendungsausgabe kommen an die Fragmente über dieselbe Route – über [Host der Seite](#host-der-seite).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## Host der Seite

Die Anwendung am Port kann die **Auswirkungen** (`effects`) melden: welche weiteren Änderungen auf der Seite entstanden sind, als Folge der ausgeführten Absicht. Zum Beispiel verändert das Verschieben von Dateien die Liste, das Verzeichnisbaum und den Zähler. Die Auswirkungen werden vom Element `<sf-page-host>` veröffentlicht – dem Endpunkt `layout.scope`, der ausschließlich Ausgänge besitzt, jeweils einen pro Typ der Seite. Der Ausgang wird mit dem Typ ohne Version benannt: `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation`, `preference-changed`. Der Host ruft keinerlei Fragment direkt auf: die Auswirkungen liefern die Routen, die die Seite angekündigt hat.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

Die Bereitstellungsbereich wird normalerweise vom Server aus dem Kompositionsdokument ausgegeben; hier ist er bereits vorbereitet. `<sf-page-host>` ist verborgen und besitzt keine Eingänge. Jede Seite des Routing-Verlaufs trägt den Typ in der Form, in der der Port ihn deklariert hat: die Ausgänge des Hosts sind mit den ursprünglichen Markierungen (`collection-changed.v1`) deklariert, während die Datei-Liste mit dem Namen ohne Version angegeben ist. Es handelt sich um einen einzigen Typ, und der Routing-Verlauf ist erlaubt ([Name des Typs](/de/guide/layouts/reference/value-types/#typname)).

Auswirkungen – Liste `{type, value}`, wobei `type` der Name des Typs ohne Version (`record-changed`) ist; die alte Markierung (`record-changed.v1`) wird bis zum 01.12.2026 gelesen und wird an den gleichen Ausgang weitergeleitet. Diese wird veröffentlicht von `SF.Composition.publishEffects(effects, {origin})`: die Funktion sucht den Host in dem Bereich `sf-composition-scope`, wo der Element `origin` (normalerweise ein Fragment, das eine Antwort erhalten hat) steht; wenn `origin` nicht angegeben ist oder außerhalb des Bereichs liegt, ist der einzige Host der Seite.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

Jedes Folgeereignis wird nach seinem Typ überprüft. Ungültige Werte oder Typen, die der Host nicht publiziert, werden abgelehnt, die übrigen gehen dennoch verloren. Der Rückgabewert der Funktion ist `{published, refused}`: `published` – publizierter Typen, `refused` – Liste `{type, reason}`, wobei `reason` – `type_not_published`, `value_invalid` (mit `message`) oder `no_page_host`, falls der Host nicht gefunden wurde oder mehrere vorhanden sind. Über abgelehnte Hosts wird ein Ereignis `sf-page-host-refused` mit `detail: {refused}` ausgegeben. Ebenso existiert der gleiche `publish(effects)` im eigenen Element `<sf-page-host>`.

## Beschreibung eines Fragments

Jeder Fragment veröffentlicht eine **Beschreibung** – ein JSON mit der Markierung `"schema": "simai.interface-fragment.v1"`. In der Beschreibung wird alles angegeben, was das Fragment austauscht und was es benötigt; ansonsten existiert nichts.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "Die Bestellung wurde in der Liste geändert.."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "Bestellung aus der Liste entfernen."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| Feld | Was bedeutet | Regel |
| :--- | :--- | :--- |
| `schema` | Markierung des Formats | `simai.interface-fragment.v1` oder `simai.interface-fragment` mit `"schema_version": 1` |
| `id` | Name des Fragments | keine weniger als zwei Teile durch einen Punkt aus kleinschreibunglichen lateinischen Buchstaben, Ziffern und Bindestrichen: `shop.order-list` |
| `element` | Tag des Elements | Name des benutzerdefinierten Elements mit Bindestrich: `shop-order-list` |
| `regions` | Bereichen der Seite, wo ein Fragment platziert werden kann | von einem bis acht eindeutigen Namen: ein kleines Buchstabe, dann bis zu 31 kleiner Buchstaben, Ziffern oder Bindestrichen |
| `port` | Standard und Version des Host-Port-Ports | `{standard, version}`, vollständige Version: `1.0.4` |
| `outputs` | Ausgänge | bis zu 16 Ports; zu jedem `value` gehört ein Werttyp aus der Liste, der Name ohne Version (`record-changed`) oder alte Kennung (`record-changed.v1`) bis zum 01. Dezember 2026, und `summary` – eine Beschreibung bis zu 1000 Zeichen |
| `inputs` | Eingänge | genau wie `outputs` |
| `operation` | Operation des Zugriffs, ohne die der Fragment nicht angezeigt wird | Wortmarke: Kleinbuchstabe, dann bis zu 127 Zeichen aus Kleinbuchstaben, Ziffern, Punkt, Unterstrich, Doppelpunkt und Bindestrich |
| `url_state` | Schlüssel des Adressbereichs, den der Fragment besitzt | bis zu 16 eindeutige Schlüssel: Kleinbuchstabe, gefolgt von bis zu 63 Kleinbuchstaben, Ziffern, Unterstrichen oder Bindestrichen |
| `budget` | Budget | `kb` — Kilobyte über der allgemeinen Grundlage, von 0 bis 2048; `first_answer_ms` — Millisekunden bis zum ersten Antwort, von 0 bis 10000 |

Alle Felder sind erforderlich. Ein Feld, das in der Tabelle nicht enthalten ist, stellt einen Fehler dar; Ports haben keine anderen Schlüssel als `value` und `summary`.

## Beschreibung prüfen

`SF.Composition.checkFragmentDescriptor(descriptor)` gibt eine Liste von Problemen zurück; ein leerer Liste bedeutet, dass die Beschreibung korrekt ist. Die Funktion korrigiert nichts und führt keine Änderungen durch. Der gleiche Aufruf existiert im Modul `distr/core/js/composition/index.mjs`, weshalb der Paketgateway, die Seite und der Test die gleiche Regel verwenden. Die Formatmarke befindet sich in `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`, die Schema 1.2.0 ist im Release `ui` (`distr/core/contracts/interface-fragment.v1.schema.json`).

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'Bestellung entfernen.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

Der Gate-Paket überprüft jedes Beschreibungsdokument vor der Freigabe. Ein Fragment mit falscher Beschreibung wird der Seite nicht zugewiesen.

## Abgrenzung eines Fragments

Die Seite wird in `<sf-fragment>` eingeschlossen – **eine Grenze**, die verhindert, dass ein Fehler in einem Fragment die anderen zerstört:

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

Grenze ersetzt den Fragment durch den Fehlerzustand (`<sf-empty-state kind="error">` mit der Schaltfläche „Wiederholen“), wenn:

- Die Smart-Komponente innerhalb davon ist beim Zeichnen abgestürzt. Der Komponent meldet dies über das Ereignis `sf-component-error` mit `detail: {phase, message, element}` und dem Attribut `data-sf-error`; der Fehler wird weiterhin in die Konsole geschrieben;
- Element des Fragments – der erste benutzerdefinierte Element innerhalb der Grenzen – ist nach `load-timeout` Millisekunden (Standardwert 10000) nicht definiert worden.

Der abgebrochene Fragment wird gemeinsam mit seinen Routen und den Zuhörern abgebrochen, während die übrigen Fragmente und ihre Routen weiterhin funktionieren. Die Grenze erhält `data-sf-fragment-state="error"` und sendet `sf-fragment-error` mit `detail: {fragment, phase, message}`, wobei `fragment` der Wert von `data-sf-fragment` ist und `phase` entweder `render` oder `load` ist. „Wiederholen“ bringt die ursprüngliche Markierung des Fragments zurück, das wird neu gestartet, und kommt `sf-fragment-retry` mit `detail: {fragment}`. Der Fehlerheader wird aus der Sprache der Seite entnommen.

## Zustände, Zugriff und URL

- **Fünf Zustände.** Der Abschnitt zeigt die gleichen Zustände wie jeder Smart-Komponente: Laden, Daten vorhanden, leer, Zugriff verweigert, Fehler. „Laden“ wird als Skeletton in seinem Bereich dargestellt, nicht als leerer Antwort ([Skeletton](/de/guide/smart-components/first-paint/#ladeplatzhalter)).
- **Fehler bleibt innerhalb des Fragments.** Ein beim Laden oder bei der Darstellung abgefangener Fragment wird an seiner Stelle durch den Fehlerzustand ersetzt mit Wiederholung ([Fragmentgrenze](#abgrenzung-eines-fragments)).
- **Zugriff zum Einbringen.** Wenn einer Person die Operation `operation` nicht zugänglich ist, wird der Fragment nicht auf die Seite gestellt oder wird im Zustand „kein Zugriff“ platziert. Elemente, die der Host ablehnt, werden nicht angezeigt.
- **Status im Adressbereich.** Ordner, Filter, ausgewählte Eintrag – alles, was geteilt oder an das zurückgegeben wird, existiert im Adressbereich unter Schlüsseln aus `url_state`. Zwei Teile derselben Seite besitzen keinen gemeinsamen Schlüssel.
- **Abbruch der Seite.** Der abgebrochene Fragment ([Navigation innerhalb der Seitenbereiche](/de/guide/layouts/building/region-navigation/)) wird deaktiviert: Seine Routen, Listener und Timer werden freigegeben.

## Budget und Versionen

Der Budget wird aus der Beschreibung der Prüfungen des Pakets berechnet; ein Fragment über dem Budget wird nicht durch den Gate. Der Bereich liefert die Ressourcen seiner Teile, wobei eine Ressource, die bereits auf der Seite vorhanden ist, erneut nicht angefordert wird.

Die Beschreibung gilt den Versionen des Ports. Die ältere Version fügt nur optionale Ausgänge, Eingänge oder Adressschlüssel hinzu. Entfernung, Umbenennung oder Änderung des Werttyps erfolgt in einer höheren, neuen Version.

## Siehe auch

- [Zusammengesetzter Komponente im Mockup](/de/guide/layouts/building/composite-smart-component/) – zusammengesetzte Komponente als Typ von Mockup.
- [Typen von Routenwerten](/de/guide/layouts/reference/value-types/) — Liste der Typen und Ablehnungsregeln.
- [Seitenbereichs-Navigation](/de/guide/layouts/building/region-navigation/) – Ersetzt den Inhaltbereich ohne volle Laden.
- [Daten vom Server](/de/guide/smart-components/data/) — Host-Port des Fragment-Hosts.
- [Interfaceteil (`simai.interface-fragment`)](/de/guide/standards/map/#oberflächenfragment-simai-interface-fragment) — Anforderungen des Standards.
