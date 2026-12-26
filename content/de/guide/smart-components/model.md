---
title: "Komponentenmodell"
description: "Schnittstelle und Verhalten einer Smart-Komponente: Einstellungen, Aktionen, Werte, Ereignisse, Typen, Seiteneffekte und Versionierung."
---

# Komponentenmodell

Diese Seite erklärt die Begriffe des Standards und die Schnittstelle einer Komponente. Nur diese Schnittstelle ist für die einbettende Seite, die übergeordnete Komposition und das Studio sichtbar. Einzelne Bausteine und Kompositionen haben dieselbe Schnittstelle.

## Begriffe

| Begriff | Wort in der Studio | Was bedeutet das? |
| :--- | :--- | :--- |
| Komponente | Komponente | Ein Tag `sf-…` mit Interface, Markierung, Verhalten, Aussehen, Beispielen und Wörtern |
| Teilung | Teil | Bauteil ohne eigene Teile |
| Montage | Baugruppe | Bauteil aus Teilen; jeder Instanz dieses Bauteils hat eine eigene Busleitung |
| Teil | Teil | Bauteil, das in die Fertigung auf die Rolle gestellt wurde |
| Rolle | — | Name des Platzes in der Komposition: Was sollte der Teil an diesem Platz können |
| Interface | Interface | Einstellungen, Werte, Ereignisse und Aktionen des Komponenten |
| Konfiguration | Konfiguration | Der von außen zugewiesene Wert: Attribut oder Eigenschaft |
| Wert | Wert | Das, was der Komponente gehalten und extern angezeigt wird: `checked`, `selected` |
| Ereignis | Ereignis | Der Moment, der vom Komponenten gemeldet wird: `open`, `saved` |
| Aktion | Aktion | Das, was der Komponente nach Bitte von: `refresh`, `open {id}` |
| Leitung | Leitung | Eigene Daten und Instanzregeln der Komposition |
| Daten (Schlüssel) | Daten | Bezogenes Wert auf der Shutt: Typ und ein Eigentümer |
| Verbindung | Verbindung | Linie von der Einstellung oder dem Wert des Teils zum Schlüssel |
| Stift | Spitze | Die Verbindung, die der Teil selbst vorschlägt |
| Regel | Regel | „Wenn dieses Ereignis eintritt – führe Schritte aus, vorausgesetzt, dass…“ |
| Zug | Spielzug | Ein Ereignis und alle Regeln, die es ausgelöst hat |
| Vorlage | Vorlage | Datei der Annotation; der Template eines Komponenten kann mehrere sein |
| Layout | Layout | Bauplanvorlage: wo stehen ihre Teile? |
| Manifest | Beschreibung | Lesbarer Vertrag für eine Komponente, Datei `component.json` |
| Beispiel | Beispiel | Namenersterter Satz mit erwartetem Ergebnis |
| Abgeleiteter Schlüssel | — | Der Schlüssel, der aus anderen Schlüsseln berechnet wird und von niemandem geschrieben wird |
| Gebiet der Instanz | — | Alles, was ein einzelner Instanz gestartet hat; beendet sich gemeinsam mit ihr |
| Die Urkundenablage | — | Hash des Schnittstelle eines Komponenten; wird beim Laden verglichen |
| Paket | — | Bauteile, die gemeinsam unter einer Präfixbezeichnung veröffentlicht werden |

## Vier Teile der Schnittstelle

| Teil | Richtung | Bedeutung | Wie sieht es auf dem Element aus? |
| :--- | :--- | :--- | :--- |
| `settings` — Einstellungen | hinein | Werte, die außerhalb bereitgestellt werden | Attribute und Eigenschaften |
| `values` — Werte | hinaus | was der Komponente gehalten und angezeigt wird | Eigenschaften nur zum Lesen und das Ereignis `change` |
| `events` — Ereignisse | hinaus | die Momente, die er mitteilt | DOM-Events; im Manifest wird das Ereignis als Verb bezeichnet |
| `actions` — Aktionen | hinein | Was er tut, nach Bitte | Generierte Methoden; in der Komposition werden sie durch Regeln aufgerufen |

Beispiel für einen Schalter `sf-switch`:

| Teil | Was hat er? |
| :--- | :--- |
| Einstellungen | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| Werte | `checked`; `effective-checked` — das sieht ein Mensch mit Berücksichtigung des vererbten |
| Ereignisse | `change` |
| Aktionen | Eigene gibt es nicht; `checked` wird außen geschrieben als Einstellung |
| Familie, Name, Tastatur, Variable | `family: switch`; Name aus `label` oder `aria-label`; `Space` schaltet `checked`; `--sf-switch-checked-background-color` |

- Die Einstellungen für die Typen `list` und `object` werden ausschließlich über Eigenschaften übermittelt. Alle anderen Einstellungen sind Attribute, und jedes besitzt ein entsprechendes Eigenschafts-Attribut im camelCase-Stil.
- Der Wert, der vom Menschen (`checked`, `value`) verändert wird, kann außerhalb als Einstellung mit dem gleichen Namen gespeichert werden. Im Interface wird er ein einziges Mal angegeben – in `values`.
- **Das Ereignis wird im Verb formuliert**: `open`, `saved`, `change`. Das DOM-Name `<Tag>-<Verb>` zeigt die Struktur an – siehe [Seite](/de/guide/smart-components/page/#ereignisnamen).
- Die Assembly (`"kind": "assembly"`) fügt dem Interface `keys`, `roles`, `layouts` und `rules` hinzu – siehe [Assemblies](/de/guide/smart-components/assemblies/).

## Basisschnittstelle

Jeder Element hat einen allgemeinen Basisinterface. Es wird im Standard einmal deklariert und in den Manifesten nicht wiederholt:

| Teil | Namensbezeichnungen |
| :--- | :--- |
| Einstellungen | `template` — wie man zeichnet, `root-class`, `root-style` |
| Aktionen | `focus`, `blur`, `connect-port {port}` (Pseudonym `setHostPort`) |
| Werte | `shown` — Element ist im offenen Container sichtbar; `started` — die Komposition, die es gestartet hat |
| Ereignisse | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

Ereignisse der Zeichnungsstufen existieren nur bei der Basis. Der Komponenten-Instanz wird keine Kopien wie `modal:ready` oder `modal:update` erzeugt. Die Komponenten-Namen stimmen nicht mit den Basis-Namen überein, weshalb die generierte Aktion niemals mit der Basis konfrontiert wird.

## Typen

| Typ | Was speichert |
| :--- | :--- |
| `string` | die Zeile |
| `enum` | eines der `values` |
| `boolean` | Ja oder nein |
| `number` | Zahl; kann `"integer": true`, `min`, `max`, `step` deklarieren |
| `list` | Liste; kann die Felder der Einträge nennen: `"of": {"<Feld>": "<Typ>"}` |
| `object` | Gegenstand |
| `state` | Eines der sieben Datenzustände – siehe [Daten vom Server](/de/guide/smart-components/data/) |
| `id` | Zeile oder ganzzahlige Zahl; wird als Zeichenkette verglichen und im ursprünglichen Typ zurückgegeben |
| `icon` | Name des Symbols; wird nach dem Schriftart der Symbole überprüft |
| `date` | die ISO-8601-Datumzeile |

Zwei Flags passen auf jede Art:

- `"optional": true` — Fehlen des Werts — ein eigenes Zustandsverhalten **nicht festgelegt**. Es ist weder leerer String noch `false`. Der logische Attribut hat drei Formen: Attribut nicht vorhanden, Attribut vorhanden, Attribut `"false"`.
- `"nullable": true` — `null` erlaubt: „keine Zahl“, „keine Grenze“.

Das Ereignisfeld und der Aktionsparameter können ebenfalls `enum` mit der Liste `values` sein.

## Standardwert, aktueller Wert und angezeigter Wert

Dem Wert, der von dem Menschen verändert wird, sind zwei Zustände zugeordnet:

- **Standardmäßig** – Attribut; keines der Formularfelder wird zurückgesetzt;
- **aktuell** – Eigenschaft.

Der Manifest schreibt `"default-from": "<Attribut>"`. Der Attributwert wiederholt den aktuellen Wert nicht, bis `"reflect": true` angegeben ist.

Wenn ein optionales Wert nicht festgelegt ist, kann der Benutzer das nicht sehen, was gespeichert ist. Dann deklariert der Komponente ein zweites Wert `effective-<Name>` – das, was angezeigt wird. So zeigt `effective-checked` beim Schalter das ererbte Zustands, solange sein eigenes nicht festgelegt ist.

## Gesteuerte Werte

Der Wert kann `"controlled": true` sein. Dann ist die Änderung durch den Benutzer nur eine Bitte: Die Komponente wird `change` mit dem gewünschten Wert übermittelt und dieser wird angezeigt, sobald die Einstellung wieder gespeichert wurde. So funktioniert die Sortierung der Tabelle: Der Benutzer klickt auf den Tabellenkopf, während der Host die Reihenfolge ändert.

## Aktionen und ihre Ergebnisse

- Die Parameter `with` kommen **als ein Objekt** in der angegebenen Reihenfolge. Sie können auch an den Positionen übergeben werden.
- Die Aktion antwortet mit dem **Ergebnis**: `applied` oder `refused {reason}`. Die Aktion, die vom Host erwartet wird, antwortet als Host: `applied`, `conflict`, `refused` oder `unavailable`. Der generierte Methodenaufruf gibt das Ergebnis zurück; Aufrufketten im Interface werden nicht berücksichtigt.
- Die Aktion kann `"emits": "<Ereignis>"` sein. In diesem Fall handelt es sich um eine programmatische Form einer Personsbegleitung, wobei das Ereignis genau einmal versendet wird.
- Es gibt keine Reader-Methoden. Alles, was die Seite liest, ist ein Wert. Methoden wie `getModalRoot`, `getSlotHtml` und `getInputElement` sind im Interface nicht enthalten.
- Für den Wert, der als Einstellung geschrieben wird, führt die Aktion `set-<Name>` nicht zur Erstellung. Falls er dem Regelwerk zugeordnet ist, wird er beim Bauprozess (build) generiert.
- **Ausgang `cancelled`.** Die Aktion, die wartet, kann antworten und `cancelled`: ein Mensch hat sie gestoppt, eine neuerere Instanz wurde eingesetzt oder eine Instanz wurde aus der Liste entfernt. Dies ist ein Handlung eines Menschen oder der Seite, kein Fehler: der Zweig „sonst“ wird nicht ausgeführt.
- Eine Aktion kann angeben, wie ihre Aufrufe überschrieben werden: `concurrency`, `timeout` und `retry` – dieselben Felder wie die Regel, siehe [Regeln](/de/guide/smart-components/rules/#gleichzeitige-ausführungen).

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## Seiteneffekte

Die Komponente wird im Feld `side-effects` alles mitgeteilt, was sie außerhalb ihrer Grenzen gegenüber der Seite tut, beispielsweise `"side-effects": ["locks-page", "portal"]`:

| Effekt | Es bedeutet |
| :--- | :--- |
| `locks-page` | blockiert die Seitenscrollung |
| `portal` | verschiebt ihre Rendernach hinten `body` |
| `network` | Sich an das Netz wendet |

Ein unerklärter Effekt wird nicht überprüft. Ohne `network` kann der Komponente kein Netzwerkzugriff gewährt werden: der Inhalt kommt über den Detail-Quell oder über den Host-Port.

## Schnittstellenversion

Das Feld `version` ist erforderlich: es handelt sich um ein semver-Interface des Komponenten, nicht um die SIMAI Framework-Lieferung. Die Version ist nicht Bestandteil des Tags.

| Änderung der Schnittstelle | Version |
| :--- | :--- |
| Mitglied entfernt oder geändert: Einstellung, Wert, Ereignis, übertragbares Feld, Aktion, Parameter; Umbenennung ebenfalls | die höhere Ziffer |
| Mitglied hinzugefügt | durchschnittliche Zahl |
| Wörter, Beispiele, Standardwerte | Die Interface-Ausgabe enthält keine {1 |

Die Erstellung prüft selbst den Schnittstellenabdruck und vergleicht ihn mit der vorherigen Version – siehe [Komponentenmappe und Manifest](/de/guide/smart-components/folder/#prüfsumme-des-vertrags).

## Siehe auch

- [Seite](/de/guide/smart-components/page/) – wie der Interface in HTML und JavaScript aussieht.
- [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/) – wo der Interface festgelegt ist.
- [Vergleich mit dem alten Gerät](/de/guide/smart-components/comparison/) – wo sind die Eigenschaften und Methoden der alten Komponenten verschwunden.
