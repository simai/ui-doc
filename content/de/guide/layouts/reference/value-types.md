---
title: "Werttypen für Datenrouten"
description: "Zulässige Werttypen für `layout.scope`, ihre Datenformate und Grenzen sowie die Bedingungen für eine Ablehnung."
---

# Werttypen für Datenrouten

Jeder Wert, der über die Route `layout.scope` vom Ausgang einer Komponente zum Eingang einer anderen gelangt, hat einen der festgelegten Typen. Jeder Typ besitzt ein Schema und eine Prüfung. Die Prüfung liefert entweder eine unveränderliche Kopie des Werts oder den Fehler `TypeError`. Eine automatische Typumwandlung findet nicht statt. Stimmen Ein- und Ausgangstyp nicht überein, wird die Route mit `route_type_mismatch` abgelehnt.

## Typname

Der Typname enthält keine Version: `record-ids`, `record-removed`, `collection-changed`. Die alte Markierung mit Version (`record-ids.v1`) bezieht sich auf denselbe Typ und ist bis zum 01.12.2026 überall dort gültig, wo ein Typ vorkommt – im Portmanifest, im Fragmentbeschreibung, im Routing, `static sfPorts` sowie in den Folgen im Portantwort. Der Ablauf der Markierung ist im Änderungsprotokoll ([Änderungsprotokoll](/de/guide/connection/change-lifecycle/#änderungsjournal), Eintrag `value-types-without-version`) dokumentiert. Das Routing vergleicht Typen nach Namen ohne Version, weshalb der Ausgang `record-ids` den Eingang `record-ids.v1` und umgekehrt versorgt. Die Regeln definieren das Kompositum Routing 1.1.0.

Der Manifest `sf-table` und die Ausgaben `<sf-page-host>`, die im Framework integriert sind, wurden zuvor als alte Markierungen deklariert; der Route zu oder von ihnen nimmt eine der beiden Formen an. Die Schlüssel `SF.Composition.VALUE_TYPES` sind ebenfalls alte Markierungen.

## Gemeinsame Regeln

- Liste für den Code, die Port-Manifest-Schema-Struktur (`distr/core/contracts/composition-port-manifest.v1.schema.json`) und das Fragmentbeschreibungsschema 1.2.0 (`distr/core/contracts/interface-fragment.v1.schema.json`); beide Schemata akzeptieren einen Typ in einer der beiden Formate. Im Browser liegt die Liste in `SF.Composition.VALUE_TYPES`: Jeder Typ verfügt über `summary`, `schema` und `check(value)`.
- Der Wert im JSON beträgt nicht mehr als 64 KiB; größere Werte werden vollständig ignoriert.
- Werte-Objekte sind abgeschlossen: Ein Schlüssel, dessen Typ nicht angegeben ist, wird abgelehnt und nicht weiterverarbeitet. Der Fehlen eines erforderlichen Schlüssels gilt ebenfalls als Ablehnung.
- Der Eintragidentifikator ist eine nicht leere Zeichenkette mit maximal 256 Zeichen ohne Steuerzeichen oder eine ganze Zahl im sicheren JavaScript-Bereich. Die Revision ist eine Zeichenkette mit maximal 128 Zeichen oder eine ganze Zahl.
- Der Name der Sammlung ist eine nicht leere Zeichenkette mit maximal 128 Zeichen ohne Steuerzeichen.
- Kurze Wortmarke (`reason`, `key` Zähler) – eine kleinbuchstabische lateinische Buchstabe, gefolgt von bis zu 127 Zeichen aus kleinschreibungsbuchstaben, Ziffern, Punkt, Unterstrich, Doppelpunkt und Bindestrich: `created`, `requests.new`.

## Werte innerhalb einer zusammengesetzten Komponente

Diese Typen verbinden Teile eines Scenariospieles, beispielsweise die Auswahl von Zeilen in einer Tabelle mit dem Kontext einer anderen.

| Typ | Wert | Abgelehnt |
| :--- | :--- | :--- |
| `record-ids` | geordnete Liste eindeutiger Identifikatoren von Einträgen, bis zu 1000; leerer Liste – „keine Auswahl“ | kein Array, mehr als 1000 Elemente, falscher Identifikator, Wiederholung |
| `record-id` | ein Identifikator der Aufzeichnung oder `null` – „nichts“ | Fehlerhafte Identifikator |
| `text` | Einfacher Text bis 2000 Zeichen; niemals Markierung und niemals Sprachabfrage | keine Zeile, länger als 2000 |
| `boolean` | streng `true` oder `false` | jedes andere Wert, einschließlich `0`, `1` und `"true"` |

## Werte der Seite

Diese Typen gehen zwischen [Interfaceteilen](/de/guide/layouts/building/interface-fragments/) einer Seite. Jeder gibt an, **was und wo sich geändert hat**, enthält jedoch keine Daten selbst: Der Fragment, das `record-changed` erhält, liest die Aufzeichnung erneut über seinen Hostport mit seinen eigenen Rechten.

| Typ | Form des Wertes | Was teilt es mit? |
| :--- | :--- | :--- |
| `record-changed` | `{collection, id, revision, fields?}` | Die Sammlungserfassung wurde geändert und erhielt die Revision `revision`; `fields` – optionaler Liste von Schlüsseln der geänderten Felder, bis zu 256, ohne Wiederholungen |
| `record-removed` | `{collection, id}` | Die Eintrag wurde aus der Sammlung gelöscht. |
| `collection-changed` | `{collection, reason}` | In der Sammlung ist etwas geändert worden, weshalb die Liste neu gelesen werden muss; `reason` – Kennwort: `created`, `imported`, `reordered`, `settings` |
| `files-moved` | `{ids, from, to}` | Die Dateien wurden verschoben: `ids` — von 1 bis 1000 eindeutige Identifikatoren, `from` und `to` — Ordner, `null` bezeichnet die Wurzel. |
| `counter` | `{key, value}` | Der benannte Zähler wurde geändert: `key` — Wortmarke (`notifications`, `requests.new`), `value` — ganzzahliger Wert ab null |
| `navigation` | `{url, region}` | Gehen Sie zum gleichen Website-Adresse in der benannten Bereich: `url` — Pfad, `region` — Name des Bereichs |
| `preference-changed` | `{key}` | Ein Benutzer hat die Ansichtseinstellung geändert; `key` — Schlüssel `SF.Preferences` (`sf-table/<Schlüssel>`, `sf-table/*`, `sf-admin-menu/main`); der Wert der Einstellung wird nicht übermittelt |

Ablehnungsregeln:

- `record-changed` wird ohne `revision`, mit überschüssigem Schlüssel (z. B. `values`), mit leerer Sammlung und mit Wiederholung in `fields` abgelehnt.
- `record-removed` wird ohne `id` und mit `id: null` abgelehnt.
- `collection-changed` wird ohne `reason` und mit `reason`, das keine Wort-Metake ist (`Created!`).
- `files-moved` wird mit leerem `ids`, Wiederholung in `ids` und mit einem Ordner abgelehnt, der kein Identifikator und nicht `null` ist.
- `counter` wird mit negativem oder bruchwertigen `value` und `key` in Großbuchstaben abgelehnt.
- `navigation` akzeptiert nur den Pfad, der mit einem Schrägstrich beginnt und eine Länge von bis zu 2048 Zeichen hat. Adressen anderer Websites (`https://…`), Adressen ohne Schema (`//…`) und `javascript:` werden abgelehnt. Der Bereichsname besteht aus einem kleineren lateinischen Buchstaben, gefolgt von bis zu 31 kleineren Buchstaben, Ziffern oder Bindestrichen.
- `preference-changed` wird mit leerem Schlüssel, Leerzeichen im Schlüssel und zu vielen Schlüsseln `value` abgelehnt. Der Schlüssel besteht aus bis zu 256 Zeichen.

## Feldwert prüfen

`SF.Composition.checkPortValue(type, value)` prüft den Wert genauso wie `sf-composition-scope` bei der Lieferung: es gibt eine gefrorene Kopie zurück oder wirft `TypeError` aus. Ein ähnlicher Aufruf besteht im Modul `distr/core/js/composition/index.mjs` für die Serverseite.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: Adresse einer anderen Website
}
```

Die Komponente sendet den Ereigniswert `sf-port-output` mit `detail: {port, value}` und empfängt über den Methode `sfPortInput(port, value, meta)`. Die Ports und deren Typen werden in `static sfPorts = {outputs, inputs}` deklariert. `sf-composition-scope` prüft den Wert anhand des Ausgabetyps; bei ungültigen Werten erfolgt keine Übermittlung und der Route wechselt in den Fehlerzustand.

## Siehe auch

- [Rollen und Zuordnungen](/de/guide/smart-components/assemblies/#rollen-und-verknüpfungen) – Routen `layout.scope`.
- [Interfaceteile](/de/guide/layouts/building/interface-fragments/) – Beschreibung des Teils, seiner Ausgänge und Eingänge.
- [Interfaceteil (`simai.interface-fragment`)](/de/guide/standards/map/#oberflächenfragment-simai-interface-fragment) — Anforderungen des Standards.
- [Diagnose](/de/guide/layouts/reference/diagnostics/) — Fehlercodes der Dokumentprüfung.
