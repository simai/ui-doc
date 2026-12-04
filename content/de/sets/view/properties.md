---
title: "Datensatzkarte"
description: "Zeigt die Felder eines Datensatzes in Abschnitten und Gruppen. Änderungen einer Gruppe speichert die Anwendung in einer Revision."
---

# Datensatzkarte

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

Die Datensatzkarte zeigt ein einzelnes Objekt, etwa eine Bestellung, ein Produkt,
ein Profil oder die Einstellungen einer Website. Sie gliedert die Felder in
Gruppen und die Gruppen in Abschnitte. Benutzende lesen die Karte und bearbeiten
jeweils eine ganze Gruppe. Die Anwendung speichert deren Änderungen zusammen.
Für mehrere Datensätze ist die [Datenansicht](/de/sets/view/table/) vorgesehen.

**Komponente des Pakets `view`.** Sie gehört zu [SIMAI View](/de/sets/view/)
(`simai/ui-view`, npm: `@simai-studio/view`) und wird separat von SIMAI Framework
veröffentlicht. Es gilt die [Pro-Lizenz](/de/sets/licence/). Die Versionen der
Komponenten des Pakets stehen unter [Datenansichten](/de/sets/view/#paketausgabe).

## Beispiel

:::example {id="smart-components/property-view/overview" label="Lösungskarte"}
:::

## Verwendung

### Paket einbinden

Das Attribut `data-sf-sets="view"` am Kernskript stellt das Element aus dem Paket
`view` bereit. Siehe [Paket einbinden](/de/sets/connect/). Projekte, die eine
Version des früheren Pakets `pro` festgeschrieben haben, binden ihre Kopie wie
unter [Pro](/de/pro/) beschrieben ein.

### Datensatz und Eigenschaftsschnittstelle

Die Daten bleiben bei der Anwendung. Das Markup gibt nur an, welches Objekt die
Komponente lädt (`record-id`) und zu welcher Sammlung der Anwendung es gehört
(`collection`). Werte, Revision, Berechtigungen und Adressen liefert die
Anwendung über `simai.property-view-port`. Bei einer Änderung von `record-id`
lädt die Komponente das neue Objekt und verwirft den Zustand des bisherigen.

Die Schnittstelle ist ein Objekt mit `version`, `capabilities` und der Methode
`raise(intent, payload, {signal})`, die die Antwort der Anwendung zurückgibt.
Die Komponente unterstützt Schnittstellenversionen von `1.0.0` bis `1.22.1`.
Übergeben Sie die Schnittstelle mit `setHostPort` oder als Antwort auf
`sf-host-port-request`. Die Komponente sendet dieses Ereignis beim Einbinden,
wenn sie noch keine Schnittstelle hat.

Oben übernimmt das Beispiel selbst die Rolle der Anwendung. `record.load`
liefert den Datensatz. `group.save` übernimmt die geänderten Felder und gibt
die nächste Revision zurück. Wählen Sie den Stift neben einer Gruppe, ändern
Sie einen Wert und speichern Sie. Die Karte beendet die Bearbeitung nach der
Antwort.

### Fähigkeiten und Anforderungen

`capabilities` gibt an, welche Funktionen die Anwendung unterstützt. Für eine
fehlende Fähigkeit zeigt die Komponente das entsprechende Bedienelement nicht
an. Das Feld zeigt dann den Wert schreibgeschützt an.

| Anforderung | Fähigkeit | Auslöser | Antwort `applied` |
|:---|:---|:---|:---|
| `record.load` | — | Einbinden und Ändern von `record-id` | `{answer, record}` |
| `group.save` | — | Schaltfläche zum Speichern der Gruppe | Datensatz der nächsten Revision |
| `record.save` | — | Gesamtes Objekt im Modus `edit` speichern | Datensatz der nächsten Revision |
| `record.create` | — | Objekt im Modus `create` anlegen | Angelegter Datensatz |
| `record.delete` | — | Löschen, wenn `record.actions` den Eintrag `record.delete` enthält | Löschbestätigung |
| `field.options` | `field-options` | Ein Referenzfeld öffnet die Liste möglicher Werte | Seite mit Auswahlwerten |
| `field.upload` | `field-upload` | Dateiauswahl, eine Anforderung pro Datei | Gespeicherte Datei |
| `record.open` | `record-open` | Eine Referenz wird aktiviert | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | Anordnung ändern oder Ebene zurücksetzen | Anordnung der neuen Revision |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | Benannte Ansichten verwalten | Datensatz in der gewählten Ansicht |

Die Antwort enthält das Feld `answer` mit `applied`, `conflict`, `refused`
oder `unavailable`. Beim Speichern behält `conflict` die Eingaben bei und
zeigt die Meldung der Anwendung oder `conflict-text`. Liefert `refused` eine
Zuordnung `errors`, zeigt die Karte die Fehler an den betroffenen Feldern.
Bei `unavailable` wechselt die Karte in den Fehlerzustand.
Wenn sich die Revision des Datensatzes seit dem Laden geändert hat, kann die
Anwendung mit `refused` oder `conflict` antworten. Beide Antworten enthalten
den Grund `revision_moved` und die aktuelle Revision. Die Karte verarbeitet
beide Varianten.

### Modi: Anzeigen, Bearbeiten, Anlegen

Welche Aktionen die Karte für ein Objekt anbietet, hängt vom Modus `mode` und
den Berechtigungen im Datensatz ab:

- `view` — zeigt nur das Objekt an. Bearbeitung, Fußbereich, Löschen und
  Anordnen stehen unabhängig von den Berechtigungen nicht zur Verfügung.
- `auto` (Standard) — zeigt das Objekt und die erlaubten Aktionen an:
  Bearbeitung, wenn `record.actions` den Eintrag `record.edit` enthält,
  Aktionen zum Lebenszyklus und die beschreibbaren Ansichtsebenen.
- `edit` — öffnet alle Gruppen gleichzeitig und speichert das ganze Objekt mit
  einer Anforderung `record.save` in einer Revision.
- `create` — `record.load` im Modus `create` liefert ein leeres Objekt in der
  Anordnung der Sammlung. Alle Felder sind offen. Eine Anforderung
  `record.create` legt das Objekt an. Danach zeigt die Komponente das neue
  Objekt im Modus `auto` an und die Anwendung kann dessen eigene Seite öffnen.

»Abbrechen« sendet in den Modi `edit` und `create` das Ereignis
`sf-property-view-cancel`. Eine auf der Seite eingebettete Karte verwirft die
Eingaben. Ein Panel (`panel`) bleibt offen und fordert das Schließen wie über
die Schaltfläche in der Kopfzeile oder über `Escape` an. Das Ereignis
`sf-property-view-close` meldet den Grund `cancelled` und die Zahl der
ungespeicherten Felder. Die Eingaben bleiben erhalten, bis die Anwendung das
Panel entfernt. Lehnt jemand die Bestätigung der Anwendung ab, gehen keine
Eingaben verloren. Ab Schnittstellenversion `1.12.0` stehen beide Modi bereit.

Das Beispiel nutzt `edit`: Alle Gruppen sind offen. »Speichern« sendet die
gesamte Bestellung mit einem einzigen `record.save`.

:::example {id="smart-components/property-view/edit" label="Bestellung im Bearbeitungsmodus" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### Gruppe speichern

Die Komponente bearbeitet und speichert eine ganze Gruppe. Ein Klick auf
»Speichern« löst ein `group.save` mit einer Revision aus. Beim Fokuswechsel
sendet die Komponente keine Daten. Die Anforderung enthält nur die geänderten
Felder und die beim Laden gelesene Revision. Die Anwendung vergleicht die
Revisionen.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: 'Neuer Name' },
  revision: 4
}
```

#### Speichern mit Bestätigung

Bestimmte Änderungen speichert die Anwendung erst nach einer Bestätigung, etwa
wenn weitere Objekte betroffen sind. Auf `group.save` oder `save` antwortet
sie mit einer Ablehnung, dem Grund `confirm_required` und dem Objekt `confirm`.
`summary` beschreibt die Folgen in verständlicher Sprache. `digest`
identifiziert genau diesen Speichervorgang. Bis dahin speichert die Anwendung
keine Änderung. Die Komponente zeigt `summary` an und behält alle Eingaben.
Nach der Bestätigung wiederholt sie die Anforderung mit dem Wert von `digest`
in `confirm`. Die Anwendung prüft, ob der Wert zum angekündigten Vorgang passt.
Ist er veraltet, fordert sie erneut eine Bestätigung an.

```js
// Antwort der Anwendung auf den ersten Speicherversuch
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: 'Der Vertragstyp ändert sich für 12 Datensätze', digest: 'c41f…' } }
```

Ändern Sie den Produkttyp und speichern Sie. Die Anwendung fragt zuerst nach
einer Bestätigung und speichert die Änderung danach.

:::example {id="smart-components/property-view/confirm" label="Speichern mit Bestätigung" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Aufbau des Datensatzes

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: 'Allgemein', groups: [
      { key: 'main', label: 'Stammdaten', columns: 2, fields: [
        { key: 'title', label: 'Name', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections` ist auch bei nur einem Abschnitt erforderlich. Besteht die Karte aus
einem einzigen Abschnitt, blendet sie die Abschnittsliste aus. Ein Feld nimmt
die halbe oder die ganze Gruppenbreite ein (`width`). Die Gruppe hat eine oder
zwei Spalten (`columns`). Die Komponente wählt den Renderer anhand von
`propertyType`. Die Eigenschaftstypen, ihre Werte und die Eingabeelemente stehen
unter [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/).
Bei Feldern mit mehreren Werten (`choices`) bringt die Anzeige die einzelnen
Beschriftungen bei Bedarf in die nächste Zeile. Jede Beschriftung bleibt so
breit wie ihr Text. Beim Bearbeiten von mindestens 13 Optionen erscheint eine
Liste mit Kontrollkästchen.

Abschnitte, Gruppen und Felder mit `rare: true` bleiben verborgen, solange
`show-rare` fehlt. Die Anwendung liefert sie immer mit. Das Anzeigen dieser
Felder lädt daher keine Daten nach und ändert keine Werte. Felder mit
`hidden: true` erscheinen nicht.

### Abschnitte und Anordnung

Mit `sections-as="list"` erscheint die Abschnittsliste in einer Spalte neben
den Feldern, etwa bei einer Einstellungsseite mit vielen Abschnitten.
`sections-as="tabs"` ordnet die Abschnitte als Tabs über den Feldern an, etwa
bei einem Datensatz mit mehreren Abschnitten. Auf einem schmalen Bildschirm
öffnet sich ein Abschnitt als eigene Ansicht mit einer Schaltfläche zurück zur
Liste (`back-label`).

Kopf- und Fußbereich bleiben stehen. Nur die Spalten mit den Abschnitten und
Feldern lassen sich scrollen.

Das Beispiel zeigt die Abschnitte als Tabs. »Wohnung« unter »Zustellung« und
»Interne Angaben« unter »Verlauf« sind selten verwendete Bereiche. Wählen Sie
»Selten verwendete Felder anzeigen«, um sie einzublenden.

:::example {id="smart-components/property-view/sections" label="Abschnitte als Tabs und selten verwendete Felder" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Panel neben der Liste

`panel` zeigt die Datensatzkarte neben der Liste an, aus der das Objekt
geöffnet wurde. Die Liste bleibt sichtbar und bedienbar. `panel-label` ist der
Titel des Datensatzes in der Panel-Kopfzeile und zugleich sein zugänglicher
Name. `panel-size` wählt die Breite (`1/2`, `1`, `2`, `full`), alternativ
gibt `panel-width` eine genaue Länge vor.

Die Panelbreite folgt einer Abstufung von 44, 52 und 64 Zeichen für `1/2`,
`1` und `2`. Diese Breite steht vollständig den Feldern zur Verfügung. Ist
Platz für eine Abschnittsspalte vorhanden, kommt sie seitlich dazu. Bei
Größe `1` beansprucht das Panel auf einem breiten Bildschirm 416 + 240 px,
wobei die Felder weiterhin 416 px erhalten. Würden Panel und Spalte mehr als
60 % der Fensterbreite einnehmen, erscheinen die Abschnitte als Tabs oberhalb
der Felder. Das Panel behält dann seine Breitenstufe. Beim Ändern der
Fensterbreite berechnet die Komponente die Anordnung neu. Auf einem Telefon
füllt das Panel den ganzen Bildschirm. In der Abschnittsspalte stehen keine
horizontalen Tabs.

:::example {id="smart-components/property-view/record-panel" label="Datensatzpanel mit Abschnitten" preview=sandbox log_console=true log_open=false}
:::

Die Kopfzeile bietet die von der Anwendung erlaubten Aktionen:

- Schließen — `sf-property-view-close` mit
  `{reason, record_id, unsaved_fields}`. Die Anwendung schließt das Panel
  (siehe »Panel schließen«).
- Favorit — `sf-property-view-favourite` mit
  `{record_id, collection, favourite}`. Die Anwendung setzt `favourite`, damit
  sich der Schaltzustand des Sterns ändert. Im aktiven Zustand erhält die
  Umschaltfläche einen dezenten Hintergrund in der Primärfarbe und einen
  dünnen Rahmen. Das Symbol bleibt konturiert. Der Titel steht einzeilig vor
  dem Stern.
- Link kopieren — bei vorhandenem `address` sendet die Komponente
  `sf-property-view-address-copy` mit `{address, url, copied, record_id}`.
- Auf eigener Seite öffnen — bei vorhandenem `address` und der Fähigkeit
  `record-open` sendet die Komponente `sf-property-view-open-full` mit
  `{address, record_id}`.
- Löschen — wenn `record.actions` den Eintrag `record.delete` enthält, folgt
  nach der Antwort `sf-property-view-delete` mit
  `{record_id, collection, revision, answer}`. Die Anwendung entscheidet, ob
  eine Bestätigung nötig ist. Der frühere Name `sf-property-view-delete-record`
  wird bis zum 01.12.2026 anschließend zusätzlich gesendet.

#### Panel schließen

Die Anwendung schließt das Panel. Jede Schließaktion sendet
`sf-property-view-close`. Das Feld `reason` bezeichnet den Auslöser:

| `reason` | Auslöser |
|:---|:---|
| `close` | Schließen-Schaltfläche in der Panel-Kopfzeile |
| `escape` | `Escape`, wenn im Panel kein Kalender und keine Auswahlliste geöffnet ist |
| `cancelled` | »Abbrechen« im Modus `edit` oder `create` |
| `deleted` | Löschen des Datensatzes über das Panelmenü |

`unsaved_fields` wird für jeden Auslöser gleich berechnet. Dazu zählen
geänderte Felder und angefangene Eingaben, die noch keinen vollständigen Wert
ergeben. Ein Beispiel ist ein gewähltes Datum, zu dem noch keine Uhrzeit
eingetragen wurde. Das fokussierte Feld übergibt zuerst seinen Wert, sodass
auch eine eben eingegebene Uhrzeit erfasst wird. Die Anwendung entscheidet,
ob sie fragt: »Schließen? Die Eingaben werden nicht gespeichert.«

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

Beim Aktivieren einer Referenz sendet die Komponente zuerst `record.open` und
danach `sf-property-view-open` mit `{field, value, answer}`. Bei einem
Zustandswechsel (Laden, bereit, Bearbeiten, Fehler) sendet sie
`sf-property-view-state` mit `{state, message}`.

Schließen Sie das Panel über die Schaltfläche oder mit `Escape`. Das Protokoll
zeigt den Grund und die Zahl der ungespeicherten Felder. Die Seite blendet das
Panel aus.

:::example {id="smart-components/property-view/panel" label="Bestellpanel öffnen und schließen" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### Benannte Ansichten

Eine Ansicht speichert eine vollständige Anordnung unter einem Namen. Die
Auswahl steht in einer flachen Liste, etwa »Standard«, »Erweitert«,
»Vertrieb« und »Persönlich«. Gemeinsame und persönliche Ebenen werden
innerhalb der gewählten Ansicht ausgewertet. Die Liste der Ansichten kommt
mit dem Datensatz:

```js
view: {
  profiles: [
    {id: 'default', label: 'Standard', shared: true},
    {id: 'expert', label: 'Erweitert', shared: true},
    {id: 'mine', label: 'Persönlich', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- Die Ansichts-ID bleibt gleich. Wer eine Ansicht umbenennt, ändert nur den
  sichtbaren Namen. Bestehende Verweise bleiben gültig.
- `shared` legt fest, wer die Ansicht sieht. Gemeinsame Ansichten sehen alle,
  persönliche nur die Person, der sie gehören. `editable` gibt an, wer die
  gemeinsame Ebene ändern darf.
- Die Benutzenden wählen ihre Ansicht selbst (ab Schnittstellenversion
  `1.13.0`). Die Anwendung speichert die Auswahl pro Person und Sammlung.
  Sie beantwortet `record.load` und `record.open` in der gewählten Ansicht,
  bis eine andere gewählt oder die bisherige gelöscht wird. Nach dem erneuten
  Laden bleibt die Auswahl erhalten.
- Gibt es nur eine Ansicht, zeigt die Komponente keine Auswahl an.
- Die letzte gemeinsame Ansicht bleibt erhalten. Die Komponente bietet das
  Löschen dafür nicht an. Erhält die Anwendung trotzdem eine entsprechende
  Anforderung, lehnt sie diese ab.

Die Anwendung ist außerdem für folgende Entscheidungen zuständig:

- Die erste Ansicht und die Ersatzansicht nach dem Löschen der gewählten
  Ansicht bestimmt die Anwendung, zum Beispiel nach Benutzergruppe.
- Die Anwendung speichert die Auswahl. So steht sie auch in einem anderen
  Browser zur Verfügung.
- Ansichten werden nicht voneinander abgeleitet. Jede enthält eine
  vollständige Anordnung.

| Anforderung | Auslöser | Antwort der Anwendung |
|:---|:---|:---|
| `view.profile` | Andere Ansicht gewählt | Datensatz in dieser Ansicht. Die Anwendung merkt sich die Auswahl pro Person und Sammlung. |
| `view.create` | Neue Ansicht angelegt | Datensatz in der neuen Ansicht. Die Anwendung vergibt die ID. |
| `view.rename` | Name geändert | Datensatz. Die ID bleibt gleich. |
| `view.delete` | Ansicht gelöscht | Datensatz in der nun aktiven Ansicht. |

Das Beispiel zeigt drei gemeinsame Ansichten einer Produktkarte. »Standard«
blendet Einstandspreis und Lieferant aus. »Vertrieb« stellt Preis und Bestand
voran. »Erweitert« zeigt alle Felder. Unter »Ansicht anordnen« lassen sich
Ansichten hinzufügen, umbenennen und löschen. Das Protokoll zeigt die
Anforderungen.

:::example {id="smart-components/property-view/views" label="Ansichten einer Produktkarte" preview=sandbox log_console=true log_open=false}
:::

### Ansicht anordnen

Wenn die Anwendung `view-settings` meldet und die Person mindestens eine
Ebene bearbeiten darf, erscheint in der Kopfzeile »Ansicht anordnen«
(`configure-text`). Im Anordnungsmodus:

- Lassen sich Felder zwischen Gruppen und auf einen Abschnitt in der linken
  Liste ziehen. Auf einem schmalen Panel steht die Abschnittsliste auf einem
  eigenen Bildschirm. Dort lassen sich Felder nur zwischen Gruppen ziehen.
- Lassen sich Gruppen per Ziehen oder über die Schaltflächen »Nach oben« und
  »Nach unten« verschieben.
- Fügen die Schaltflächen neben Gruppen und Feldern Gruppen hinzu, benennen
  diese um, entfernen sie oder nehmen Felder aus einer Gruppe. Auch Name und
  Symbol eines Abschnitts lassen sich ändern. Beim Löschen eines Abschnitts
  wandern seine Gruppen in den verbleibenden Abschnitt.
- Stehen Felder, die die Ansicht nicht zeigt, unter »Ausgeblendete Felder«.
  Aus einer Gruppe entfernte Felder landen dort und behalten ihre Werte.
- Legen die »Feldeinstellungen« die volle oder halbe Zeilenbreite, den
  Feldnamen in dieser Ansicht, die Vorlage und den Hinweis fest.

Jede Änderung geht sofort als `view.save` mit Zielebene (gemeinsam oder
persönlich) und ihrer Revision an die Anwendung. Die Schaltfläche zum
Abschließen beendet lediglich den Modus. »Abbrechen« stellt die Anordnung
wieder her, die beim Öffnen aktiv war. »Zurücksetzen« fragt nach einer
Bestätigung und entfernt mit `view.reset` die gesamte Ebene, sodass die
darunterliegende Ebene sichtbar wird. Hat jemand die Ebene inzwischen
geändert, lädt die Komponente die Anordnung erneut und meldet den Konflikt
(`view-conflict-text`). Eine schreibgeschützte Ebene wird deaktiviert
angezeigt, zusammen mit der Begründung der Anwendung.

Im Beispiel blendet die gemeinsame Ansicht der Abteilung das Feld
»Rechtsberatung« aus. Diese Ebene ist schreibgeschützt. Wählen Sie »Ansicht
anordnen«, verschieben Sie ein Feld, benennen Sie eine Gruppe um oder
verschieben Sie ein Feld in »Ausgeblendete Felder«. Jede Änderung betrifft
die persönliche Ebene und wird als `view.save` gesendet. Das Zurücksetzen
entfernt die persönliche Ebene.

:::example {id="smart-components/property-view/layout" label="Anordnung eines Liefervertrags" preview=sandbox log_console=true log_open=false}
:::

### Felder mit Nachschlagewerten

Der Typ `lookup` liest Werte aus einem Verzeichnis der Anwendung. Ein Wert
hat die Form `{value, label}`. Mit `multiple` erhält das Feld eine Liste
solcher Werte. Bei einem kurzen Verzeichnis kommen die Optionen direkt im
Feld unter `options` mit und stehen sofort zur Auswahl. Ein langes Verzeichnis
steht als `source` im Feld. Die Komponente fordert die Optionen mit
`field.options`, `source` und `limit` an. Die Anwendung blättert und sucht
im vollständigen Verzeichnis. Im Anzeigemodus zeigt das Feld die Namen der
Werte, ohne eine Auswahl zu öffnen.

```js
{ key: 'region', label: 'Region', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'Tatarstan' } }
```

Wählen Sie den Lagertyp im Beispiel aus der kurzen lokalen Liste. Für die
Region liefert die Anwendung jeweils fünf Einträge aus dem längeren
Verzeichnis.

:::example {id="smart-components/property-view/lookup" label="Lokale und von der Anwendung gelieferte Nachschlagewerte" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Bedingte Felder

`when` legt die Sichtbarkeit, Pflicht und Bedienbarkeit eines Felds fest.
Die Schlüssel `visible`, `required` und `enabled` beziehen ihre Bedingungen
aus den Werten anderer Felder der Ansicht. Eine Bedingung lautet
`{field, op, value}`. Mögliche Operatoren sind `eq`, `ne`, `in`, `not_in`,
`empty` und `not_empty`. `all`, `any` und `not` verknüpfen Bedingungen.
Die Komponente wertet sie während der Eingabe erneut aus. Ein bedingt
ausgeblendetes Feld behält seinen Wert und wird beim Speichern nicht
mitgesendet. `required` kennzeichnet ein Pflichtfeld. Die Anwendung prüft den
Wert. `enabled: false` deaktiviert das Feld wie `readonly`.

```js
{ key: 'valid_until', label: 'Gültig bis', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

Öffnen Sie die Bearbeitung und stellen Sie »Kaufart« auf »Einzelhandel«.
Vertragsnummer und Gültigkeit werden ausgeblendet. Das Rabattfeld wird
deaktiviert.

:::example {id="smart-components/property-view/when" label="Bedingte Vertragsfelder" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Hinweise an Feldern

Das Feld zeigt `hint` neben seiner Beschriftung als Fragezeichen
([sf-help-mark](/de/smart/feedback/help-mark/)). Ein Klick, eine Berührung,
`Enter` oder die Leertaste öffnet den Hinweistext und kündigt ihn an einer
passenden Stelle an. Der Hinweistext ist der zugängliche Name des Symbols.
Screenreader lesen beim Fokus denselben Text vor, der sich beim Aktivieren
öffnet. Das Paket lädt `sf-help-mark` selbst.

Wählen Sie das Fragezeichen neben einer Feldbeschriftung, um den Hinweis zu
lesen.

:::example {id="smart-components/property-view/hints" label="Hinweise an Einstellungsfeldern" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Datum und Uhrzeit

Die Felder `date`, `datetime` und `time` verwenden jeweils ein einziges `sf-input-date` im passenden Modus. Bei `datetime` geben Sie Datum und Uhrzeit gemeinsam ein, etwa „15.11.2026 10:30“. Im Kalender steht die Zeiteingabe unter der Tagesauswahl. Bei `time` erscheint nur die Zeiteingabe. Der zugängliche Name stammt aus der Feldbeschriftung.

Die Anwendung liefert den Wert im Format ISO 8601. Wenn sich nur das Datum ändert, bleiben Uhrzeit und Zeitzone des Datensatzes erhalten. Wenn sich die Uhrzeit ändert, bleibt die Zeitzone erhalten. Ein neuer Wert ohne Zeitzone wird ohne Zeitzone gespeichert. Unveränderte oder auf den ursprünglichen Wert zurückgesetzte Felder werden beim Speichern ausgelassen. Das Eingabefeld gibt nur vollständige Werte weiter. Ein `readonly`-Feld für Datum und Uhrzeit wird zur Ansicht dargestellt.

In der Ansicht zeigt SIMAI Framework mit `format-date` den Wert in der Seitensprache an, sofern die Anwendung ihn nicht mit `formatFieldValue` formatiert. Bearbeiten Sie den Aktionszeitraum, um das gemeinsame Feld für Datum und Uhrzeit zu sehen.

:::example {id="smart-components/property-view/datetime" label="Beginn und Ende der Aktion" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Beschriftungen

Die Komponente übernimmt Schaltflächen-, Hinweis- und Zustandstexte in der
Sprache der Seite. Das Paket bringt Russisch und Englisch mit. Über
`*-text` und `*-label`, etwa `edit-text`, `save-text`, `empty-text` und
`close-label`, lassen sich die Texte durch Begriffe der Anwendung ersetzen.
Weitere Attribute stehen in der API-Referenz.

## Barrierefreiheit

- Die Datensatzkarte hat die Rolle `region`. Setzen Sie den zugänglichen
  Namen mit `aria-label` oder, beim Panel, mit `panel-label`. Letzterer
  erscheint auch in der Kopfzeile, damit in gestapelten Panels der geöffnete
  Datensatz erkennbar bleibt.
- Felder und Schaltflächen verwenden native Bedienelemente und untergeordnete
  Smart-Komponenten in der üblichen `Tab`-Reihenfolge. Jedes Feld erhält eine
  sichtbare Beschriftung aus `label`. Das Panel rendert die Beschriftung.
  Datum, Telefon und Ja/Nein-Schalter erhalten sie als `aria-label`, damit
  sie nicht doppelt erscheint.
- Das erneute Laden des Datensatzes verschiebt den Fokus nicht.
- Fehler, wegen derer die Anwendung das Speichern ablehnt, erscheinen an den
  betroffenen Feldern. Die Aktionsleiste zeigt ihre Anzahl (`errors-text`).
- Symbolschaltflächen zum Schließen, Kopieren, Markieren und Öffnen des
  Menüs »…« erhalten zugängliche Namen in der Seitensprache. Mit
  `close-label`, `copy-link-label`, `favourite-label` und `menu-label`
  können Sie sie überschreiben.

## API-Referenz

Die Referenz stammt aus dem Komponentenmanifest des Pakets `view`, Ausgabe
`view-576ff3348e33`, für die Framework-Ausgabe `ui-da57c86bfa12`. Sie wird mit
der Paketausgabe aktualisiert. Korrigieren Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, beispielsweise
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-properties>` |
| Zweck | Zeigt die Felder eines Objekts in Abschnitten und Gruppen. Jeder Eigenschaftstyp hat eigene Renderer. Die Anwendung liefert die Daten über eine eigene Schnittstelle. Die Karte speichert die Änderungen einer Gruppe per Schaltfläche in einer Revision. Werte für Referenzfelder lädt sie seitenweise. Die Datensatzkarte ergänzt die Datenansicht für mehrere Datensätze. |
| Vertrag | `smart.view-properties`, Version `1.33.1` |
| Bereitstellung | Paket `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#qualitätsprofil) | Experimentell. Die API kann sich zwischen Ausgaben ändern. |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#qualitätsprofil) | `host-required` |
| Platzhalter vor dem Laden des Codes | Der Server gibt `data-sf-skeleton="record"` aus und zeigt einen eigenen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter), solange er auf Daten wartet. |

### Attribute

- `template` — `string`, Standard `default`. Vorlage für die Darstellung.
- `root-class` — `string`, standardmäßig leer. Eigene CSS-Klassen für das gerenderte Element.
- `root-style` — `string`, standardmäßig leer. Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`.
- `add-field-text` — `string`. Beschriftung zum Öffnen der Liste mit Feldern, die sich dieser Gruppe zuordnen lassen. Dazu zählen Felder ohne Gruppe und Felder aus anderen Gruppen.
- `add-group-text` — `string`. Beschriftung für die Schaltfläche, die am Ende der Anordnung eine Gruppe anlegt.
- `add-section-text` — `string`. Beschriftung für die Schaltfläche, die einen Abschnitt anlegt.
- `back-label` — `string`. Beschriftung der Schaltfläche zurück zur Abschnittsliste. Sie erscheint nur auf schmalen Bildschirmen. Auf breiten stehen die Abschnitte neben den Gruppen.
- `cancel-configuring-text` — `string`. Beschriftung zum Beenden des Anordnungsmodus und Wiederherstellen der Anordnung vom Beginn der Bearbeitung. Beim Zurücksetzen wird dagegen die ganze Ebene entfernt.
- `cancel-name-text` — `string`. Zugänglicher Name der Schaltfläche, die den bisherigen Namen beibehält.
- `cancel-text` — `string`. Beschriftung zum Verwerfen der Eingaben. Bereits gespeicherte Daten bleiben unverändert.
- `changed-text` — `string`. Beschriftung vor der Zahl der geänderten Felder in der Aktionsleiste.
- `close-label` — `string`. Zugänglicher Name zum Schließen des Panels. Ohne Angabe gilt der Text der Seitensprache.
- `collection` — `string`, standardmäßig leer. Objekttyp in der Anwendung. Die Komponente gibt den Schlüssel unverändert weiter.
- `collection-icon` — `string`, standardmäßig leer. Symbol aus der Framework-Symbolschrift neben dem Sammlungsnamen.
- `collection-label` — `string`, standardmäßig leer. Sichtbarer Name der Sammlung in einer eigenen Zeile über dem Datensatznamen. Die Schnittstelle liefert den Sammlungsschlüssel. Den Anzeigenamen stellt die Anwendung bereit.
- `configure-hint-narrow-text` — `string`. Hinweisleiste beim Anordnen in einem schmalen Panel. Dort erscheint die Abschnittsliste auf eigener Seite. Felder lassen sich nicht dorthin ziehen.
- `configure-hint-text` — `string`. Hinweisleiste beim Anordnen. Sie erläutert das Ziehen und weist darauf hin, dass Änderungen sofort wirksam werden.
- `configure-text` — `string`. Beschriftung zum Aktivieren des Anordnungsmodus. Die Schaltfläche erscheint, wenn die Anwendung Ansichtseinstellungen unterstützt und die Person mindestens eine Ebene bearbeiten darf.
- `conflict-text` — `string`. Konflikthinweis, falls die Anwendung keine eigene Meldung liefert.
- `copy-link-label` — `string`. Zugänglicher Name der Kopierschaltfläche. Sie erscheint, wenn die Anwendung eine Adresse liefert.
- `delete-text` — `string`. Beschriftung der Aktion, die das Löschen des Datensatzes anfordert. Sie erscheint, wenn `record.delete` zu den Datensatzaktionen gehört.
- `done-configuring-text` — `string`. Beschriftung zum Beenden des Anordnungsmodus. Zu diesem Zeitpunkt sind die Änderungen bereits gespeichert.
- `edit-text` — `string`. Beschriftung zum Öffnen einer Gruppe zur Bearbeitung. Ohne Angabe gilt der Text der Seitensprache.
- `empty-record-text` — `string`. Hinweis anstelle der Felder, wenn die Anwendung einen Datensatz ohne sichtbaren Inhalt zurückgibt. Er macht den leeren Zustand von einem laufenden Ladevorgang unterscheidbar.
- `empty-text` — `string`. Beschriftung für einen leeren Wert. Ohne Angabe gilt der Text der Seitensprache.
- `errors-text` — `string`. Beschriftung vor der Zahl der Feldfehler, wegen derer die Anwendung das Speichern abgelehnt hat.
- `favourite` — `boolean`, Standard `false`. Gibt an, ob der Datensatz zu den Favoriten gehört. Der Stern meldet den Klick und aktualisiert sich, wenn die Anwendung den Wert zurücksetzt. Die Anwendung speichert den Favoritenstatus.
- `favourite-label` — `string`. Zugänglicher Name des Sterns neben dem Datensatznamen.
- `field-label-text` — `string`. Beschriftung des Eingabefelds für den in dieser Ansicht angezeigten Feldnamen. Die Sammlung behält ihren eigenen Namen. Beim Zurücksetzen der Ebene erscheint dieser wieder.
- `field-settings-text` — `string`. Titel der Einstellungen für Breite, Vorlage und Hinweis beim Anordnen der Ansicht.
- `hidden-text` — `string`. Beschriftung zum Ausblenden eines Eintrags in dieser Ebene. Die Aktion ist deaktiviert, wenn eine darüberliegende Ebene ihn bereits ausblendet. Die Anwendung gibt das für jeden Eintrag an.
- `hide-rare-text` — `string`. Beschriftung zum erneuten Ausblenden selten verwendeter Einträge.
- `hint-text` — `string`. Beschriftung für den Hinweis, den die Ebene für ein Feld speichert.
- `in-this-group-text` — `string`. Überschrift für die Felder, die in der Auswahlliste bereits in der aktuellen Gruppe stehen. Die Liste nennt den aktuellen Ort einmal über den dazugehörigen Feldern.
- `inherited-text` — `string`. Kennzeichnung eines Werts, der vom Paket oder vom Theme übernommen wird. Ändert sich die Quelle, ändert sich auch dieser Wert.
- `link-copied-label` — `string`. Vorübergehender Name der Kopierschaltfläche, solange sie das Häkchen zeigt, etwa »Kopiert«. Danach erhält sie wieder den normalen Namen.
- `menu-label` — `string`. Zugänglicher Name des Menüs »…« in der Kopfzeile.
- `move-down-text` — `string`. Beschriftung zum Verschieben einer Gruppe um eine Position nach unten.
- `move-up-text` — `string`. Beschriftung zum Verschieben einer Gruppe um eine Position nach oben innerhalb ihres Abschnitts. Die Schaltfläche ist eine Alternative zum Ziehen.
- `new-group-title` — `string`. Vorläufiger Name einer neuen Gruppe, bis die Person einen eigenen eingibt.
- `new-section-title` — `string`. Vorläufiger Name eines neuen Abschnitts, bis die Person einen eigenen eingibt.
- `no-match-text` — `string`. Hinweis anstelle der Feldliste, wenn die Suche keine Treffer liefert.
- `open-full-label` — `string`. Zugänglicher Name für »Auf eigener Seite öffnen«. Die Schaltfläche erscheint, wenn die Anwendung eine Adresse liefert.
- `panel` — `boolean`, Standard `false`. Zeigt den Datensatz in einem nichtmodalen Panel neben der Ursprungsliste an. Die Liste bleibt sichtbar und bedienbar.
- `panel-label` — `string`, standardmäßig leer. Sichtbarer Titel des Datensatzes in der Kopfzeile und zugleich zugänglicher Name des Panels. Der sichtbare Titel kennzeichnet den geöffneten Datensatz auch in gestapelten Panels. Eine vollständige Kopfzeile mit Sammlung und Stern wird separat eingerichtet.
- `panel-size` — `string`, Standard `2`, Werte: `1/2`, `1`, `2`, `full`. Stufen für 44, 52 und 64 Zeichen. Bei normaler Dichte entsprechen sie 352, 416 und 512 px Panelbreite und 320, 384 und 480 px innerhalb der Innenabstände. Stehen die Abschnitte links, kommt ihre Spalte dazu. `full` füllt den ganzen Bildschirm. Für die Datensatzkarte beträgt der Standard 64 Zeichen.
- `size` — `string`, Standard `1`, Werte: `1`, `1/2`. Größe von Text, Feldbeschriftungen, Überschriften und Schaltflächen. `1/2` entspricht der Tabellengröße `1/2`.
- `mode` — `string`, Standard `auto`, Werte: `view`, `auto`, `edit`, `create`. `view` zeigt das Objekt unabhängig von den Berechtigungen ohne Bearbeitung, Fußbereich, Löschen oder Anordnen. `auto` bietet die erlaubten Aktionen an (`record.edit`, Aktionen zum Lebenszyklus und beschreibbare Ebenen). `edit` öffnet alle Gruppen und speichert mit einem `record.save`. `create` lädt über `record.load` im Modus `create` ein leeres Objekt der Sammlung, öffnet alle Felder und legt es mit einem `record.create` an.
- `personal-layer-text` — `string`. Beschriftung der Ebene, die nur die jeweilige Person sieht. Sie steht neben Ansichten wie »Standard« und »Erweitert« in der Liste der benannten Ansichten.
- `rare-text` — `string`. Kennzeichnet neben dem Namen einen Eintrag, den die Sammlung als selten verwendet einstuft.
- `record-id` — `string`, standardmäßig leer. ID des zu ladenden Objekts. Ändert sie sich, lädt die Komponente das neue Objekt über die Schnittstelle und verwirft den Zustand des bisherigen.
- `remove-field-text` — `string`. Beschriftung zum Entfernen eines Felds aus der Gruppe. Das Feld landet bei den nicht zugeordneten Feldern und kann zurückgeholt werden.
- `remove-group-text` — `string`. Beschriftung zum Entfernen einer Gruppe. Ihre Felder bleiben bei den nicht zugeordneten Feldern erhalten.
- `remove-section-text` — `string`. Beschriftung zum Entfernen eines Abschnitts. Seine Gruppen wechseln in den verbleibenden Abschnitt.
- `rename-text` — `string`. Zugänglicher Name für den Stift neben dem Namen einer Gruppe oder eines Abschnitts sowie für das Eingabefeld, das er öffnet.
- `reset-view-ask-text` — `string`. Bestätigung vor dem Entfernen einer Ebene. Das Zurücksetzen verwirft alle Einstellungen der Person in dieser Ebene.
- `reset-view-text` — `string`. Beschriftung zum Wiederherstellen der unter der gewählten Ebene liegenden Anordnung.
- `save-name-text` — `string`. Zugänglicher Name der Häkchen-Schaltfläche, die den eingegebenen Namen in der Ebene speichert.
- `save-text` — `string`. Beschriftung zum Speichern der geöffneten Gruppe in einer Revision.
- `section-icon-text` — `string`. Zugänglicher Name der Symbolauswahl für einen Abschnitt im Anordnungsmodus.
- `section-icons` — `string`, standardmäßig leer. Für Abschnitte verfügbare Symbolnamen, getrennt durch Leerzeichen oder Kommas, zum Beispiel `star flag`. Ist das Attribut leer, stehen 120 häufig verwendete Symbole zur Verfügung. Eine eigene Liste ersetzt diese Auswahl.
- `sections-as` — `string`, Standard `list`, Werte: `list`, `tabs`. `list` zeigt viele Abschnitte als Liste links neben den Gruppen. `tabs` zeigt wenige Abschnitte als Tabzeile über den Gruppen. Seit 1.22.0 hängt die Darstellung bei fehlender Angabe vom Einbauort ab: In einem seitlichen Panel (`panel`) erscheint eine Liste, auf der Seite erscheinen Tabs. Ein ausdrücklich gesetzter Wert hat Vorrang. Das seitliche Panel wird bei einer Liste um deren Spalte breiter, damit die Felder `panel-size` behalten. Die Abschnitte stehen untereinander. Auch `full` behält die Spalte, auf einem Telefon erscheinen die Einträge als Liste von Zeilen.
- `sections-label` — `string`. Zugänglicher Name der Abschnittsliste. Ohne Angabe gilt der Text der Seitensprache.
- `shared-layer-text` — `string`. Beschriftung der allen sichtbaren Ebene. Fehlt die Berechtigung zum Bearbeiten, bleibt sie deaktiviert mit der Begründung der Anwendung sichtbar.
- `show-rare` — `boolean`, Standard `false`. Zeigt Abschnitte, Gruppen und Felder, die die Anwendung als selten verwendet kennzeichnet. Das ändert nur die Darstellung und speichert keine Werte.
- `show-rare-text` — `string`. Beschriftung zum Anzeigen von Einträgen, die die Sammlung als selten verwendet kennzeichnet. Erscheint nur, wenn der Datensatz solche Einträge enthält.
- `shown-text` — `string`. Beschriftung der Schaltfläche zum Ein- oder Ausblenden eines Eintrags in dieser Ebene.
- `unplaced-title` — `string`. Titel des Bereichs für Felder, die die Ansicht keiner Gruppe zuordnet. Erscheint nur beim Anordnen der Ansicht.
- `variant-text` — `string`. Beschriftung der Auswahl der Vorlagenvarianten, die die Anwendung für das Feld anbietet.
- `view-conflict-text` — `string`. Meldung, wenn eine andere Person die Ebene geändert hat und die Anordnung neu geladen wurde.
- `view-denied-text` — `string`. Begründung für eine schreibgeschützte Ebene, falls die Anwendung keine eigene liefert.
- `width-text` — `string`. Beschriftung des Schalters, der ein Feld auf die volle statt auf die halbe Zeilenbreite setzt.
- `view-profile-label` — `string`. Zugänglicher Name der Auswahl benannter Ansichten. Ohne Angabe gilt der Text der Seitensprache.
- `add-view-text` — `string`. Beschriftung zum Speichern der aktuellen Anordnung als neue Ansicht. Ohne Angabe gilt der Text der Seitensprache.
- `new-view-text` — `string`. Vorläufiger Name beim Anlegen einer Ansicht. Zur Unterscheidung von vorhandenen Ansichten öffnet die Komponente die Namenseingabe sofort.
- `delete-view-text` — `string`. Zugänglicher Name der Schaltfläche zum Löschen der Ansicht.
- `last-shared-view-text` — `string`. Begründung auf der deaktivierten Löschschaltfläche. Die letzte gemeinsame Ansicht bleibt als Vorgabe für Personen ohne persönliche Ansicht erhalten.
- `full` — `boolean`, Standard `false`. Zeigt den Datensatz als Seite an. Das Panel erscheint an seiner Position statt als Überlagerung (`component.json`, `settings.full`).
- `open` — `boolean`, Standard `true`. Das Panel ist sichtbar, solange es geöffnet und nicht ausgeblendet ist. `open=false` oder `hidden` schließt das ausfahrende Panel und entfernt es aus dem Stapel. Wird der Zustand rückgängig gemacht, kommt es in den Stapel zurück (`component.json`, `settings.open`, simai/ui-pro#4).
- `edit` — `string`, Standard `group+quick`, Werte: `group`, `group+quick`, `none`. `group` bearbeitet eine Gruppe mit eigener Schaltfläche »Speichern«. `group+quick` ist bei bearbeitbaren Datensätzen der Standard und ergänzt die Schnellbearbeitung an einzelnen Feldern: Einfachauswahl, Datum, Uhrzeit, Ja/Nein, Person oder Zahl. Ein Feld kann sich mit `quick` selbst dafür kennzeichnen. Wie bei einer Tabellenzelle öffnet sich die Eingabe am Wert. `group.save` enthält nur diesen Wert, dieselbe Revision und die Bestätigung. `none` zeigt die Karte schreibgeschützt an. »Alles bearbeiten« im Menü »⋯« öffnet alle Gruppen gleichzeitig.
- `history` — `string`, Standard `auto`, Werte: `auto`, `off`. Bei `auto` ist der Änderungsverlauf verfügbar, wenn der Host `record.history` über `record-history` unterstützt. »⋯ → Änderungsverlauf« öffnet eine Ebene im selben Panel. In der Vollbildansicht ab 80rem steht der Verlauf in einer eigenen Spalte. Bei `off` erscheint er nie.
- `modal` — `string`, Standard `auto`, Werte: `auto`, `true`. `auto` dockt das Panel ab 64rem neben der Liste an. Dazu nutzt es `sf-drawer`; die Seite kennzeichnet die Liste mit `data-sf-drawer-dock-host`. Die Liste bleibt bedienbar und andere Datensätze öffnen sich im selben Panel. Auf schmaleren Ansichten und Telefonen erscheint das Panel über einem abgedunkelten Hintergrund. Bei `true` gilt das immer. Das Vollbildpanel liegt immer über der Seite.
- `aria-label` — `string`, standardmäßig leer.

### Eigenschaften im Layoutdokument

Ein Knoten vom Typ `smart.view-properties` in einem
[Layoutdokument](/de/guide/layouts/building/smart-component/)
(`simai.composition.document.v1`) akzeptiert:

- Eigenschaften: `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

Eigenschaften haben dieselben Werte und Typen wie die gleichnamigen Attribute.
Schreiben Sie Zeichenfolgen als Zeichenfolgen, zum Beispiel `"size": "1"`.
Die Zahl `1` lehnt das Schema mit `schema_enum` oder `schema_type` ab. Für
boolesche Werte verwenden Sie `true` oder `false`.

### Methoden

- `refresh()` — gibt `object` zurück. Führt die Aktion refresh aus.
- `load(args?: object|string)` — gibt `object` zurück. Lädt das Objekt erneut über die Schnittstelle.
- `editGroup(args: object)` — gibt `object` zurück. Öffnet eine Gruppe zur Bearbeitung.
- `cancelEdit()` — gibt `object` zurück. Schließt die geöffnete Gruppe und verwirft die Eingaben, ohne Daten zu speichern.
- `saveGroup(args?: object)` — gibt `object` zurück. Speichert die geänderten Felder der geöffneten Gruppe in einer Revision.
- `selectSection(args: object|string)` — gibt `object` zurück. Öffnet einen Abschnitt.
- `closePanel(args?: object|string)` — gibt `object` zurück. Fordert das Schließen des Panels an. Die Anwendung entscheidet über das Schließen.
- `copyAddress()` — gibt `object` zurück. Kopiert die Adresse der Anwendung und meldet, ob der Browser das Kopieren erlaubt hat.
- `openFullPage()` — gibt `object` zurück. Fordert an, das Objekt auf einer eigenen Seite zu öffnen.
- `confirmSave()` — gibt `object` zurück. Wiederholt den zu bestätigenden Speichervorgang mit dem von der Anwendung gelieferten Prüfwert (ab Schnittstellenversion 1.14.0).
- `cancelConfirmation()` — gibt `object` zurück. Kehrt nach einer Bestätigungsanforderung zur Bearbeitung zurück. Sendet nichts an die Anwendung und behält die Eingaben bei.
- `openHistory()` — gibt `object` zurück. Öffnet den Änderungsverlauf in einer Ebene des Panels. Antwortet der Host nicht auf `record.history`, lautet die Antwort `unavailable`.
- `editField(args: object)` — gibt `object` zurück. Öffnet ein Feld zur Bearbeitung. Bei einem Schnellbearbeitungsfeld erscheint das Eingabefenster am Wert. Bei anderen Feldern öffnet sich die Gruppe und das Feld erhält den Fokus.
- `step(args: object)` — gibt `object` zurück. Fordert den nächsten oder vorherigen Datensatz der Ansicht an (`sf-view-properties-step`). Bei ungespeicherten Eingaben fragt die Karte zuerst nach einer Bestätigung.
- `setHostPort(host: object)` — gibt `object` zurück. Verbindet den Adapter der Anwendung, der `raise(intent, payload, {signal})`, `version` und `capabilities` bereitstellt.
- `changeField(field: object, value: any)` — gibt `object` zurück. Merkt eine Feldänderung vor. `undefined` verwirft die Änderung. Beim Speichern wird für dieses Feld nichts übertragen. Die Bearbeitungsvorlage ruft die Methode auf.
- `getFieldOptionsPage(field: object)` — gibt `object` oder `null` zurück. Liefert die zuletzt von der Anwendung geladene Seite der Auswahlwerte eines Felds.
- `getFieldOptionSearch(field: object)` — gibt `string` zurück. Liefert den Text, den die Person in die Auswahl eines Felds eingegeben hat.
- `setFieldOptionSearch(field: object, text: string)` — gibt `object` zurück. Speichert die Eingabe, ohne die Anwendung anzufragen.
- `loadFieldOptions(field: object, options?: object)` — gibt `object` zurück. Fordert von der Anwendung eine Seite mit Auswahlwerten eines Felds an.
- `getFieldUploads(field: object)` — gibt `array` zurück. Liefert die aktuell hochgeladenen Dateien eines Felds in der von sf-file-upload erwarteten Form.
- `startFieldUpload(field: object, items: array)` — gibt `object` zurück. Übergibt der Anwendung die gewählten Dateien, mit einer Anforderung pro Datei.
- `retryFieldUpload(field: object, index: number)` — gibt `object` zurück. Sendet eine Datei erneut, deren Upload fehlgeschlagen ist.
- `openReference(field: object, value: any)` — gibt `object` zurück. Fordert die Anwendung auf, die aktivierte Referenz zu öffnen.

### Ereignisse

Alle Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die
Bedeutung der Verben in Ereignisnamen steht unter
[Namen und gemeinsame Begriffe](/de/guide/smart-components/names/).
Die allgemeinen Ereignisse des Basiselements stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-view-properties-close` — `detail`: `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. Fordert das Schließen des Panels an, etwa über seine Schließen-Schaltfläche, Esc, einen Klick auf den abgedunkelten Bereich oder »Abbrechen«. Enthält die Anzahl der Felder, deren Werte verloren gingen: geänderte, noch nicht gespeicherte Felder und angefangene Eingaben ohne vollständigen Wert. Ab 1.18.0 fragt die Karte bei ungespeicherten Eingaben vorher nach. `asked` ist `true`, wenn »Ohne Speichern schließen« bereits gewählt wurde und die Anwendung nicht erneut fragen muss.
- `sf-view-properties-open-full` — `detail`: `{ id: any, address: string, record_id: any }`. Fordert an, das Objekt auf der eigenen Seite unter der von der Anwendung gelieferten Adresse zu öffnen.
- `sf-view-properties-saved` — `detail`: `{ id: any, revision?: string }`. Meldet nach erfolgreichem Speichern (`group.save` oder `record.save`) `{id, revision}`.
- `sf-view-properties-failed` — `detail`: `{ reason: string, message?: string }`. Meldet nach einem fehlgeschlagenen Ladevorgang `{reason, message}` mit dem Fehlercode der Anwendung (record-unknown bei einer veralteten Referenz) und ihrer Meldung.
- `sf-view-properties-open` — `detail`: `{ field: string, value: object, answer: string }`. Das Öffnen eines verknüpften Datensatzes wurde angefordert. Die Bedeutung von `open` steht in §5 des gemeinsamen Wörterbuchs. Die Daten sind `{field, value, answer}`. Der frühere Name `sf-property-view-open-record` wird bis zum 01.01.2027 einmal zusätzlich gesendet (aliases.json).
- `sf-view-properties-delete` — `detail`: `{ collection: string, revision: string, answer: string, record_id: any }`. Das Löschen wurde angefordert und beantwortet. Die Bedeutung von `delete` steht in §5 des gemeinsamen Wörterbuchs. Die Daten sind `{record_id, collection, revision, answer}`. Der frühere Name `sf-property-view-delete-record` wird bis zum 01.01.2027 einmal zusätzlich gesendet (aliases.json).
- `sf-view-properties-created` — `detail`: `{ collection: string|null, record_id: any }`. Das Formular hat das Objekt angelegt. Die Anwendung kann die eigene Seite des Objekts öffnen. Die Komponente zeigt das neue Objekt im Modus auto an.
- `sf-view-properties-cancel` — `detail`: `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. Die Bearbeitung wurde abgebrochen und die Eingaben wurden verworfen. Ein vollständig geöffnetes Formular (`edit`, `create`) übergibt kein `scope`. Dann entscheidet die Anwendung über die Folgereaktion, etwa das Schließen des Panels. Beim Abbrechen einer einzelnen Gruppe ist `scope` gleich `group`. Das Ereignis enthält ihren Abschnitt und die Gruppe. So erkennt eine Anwendung, welche ungespeicherten Eingaben verworfen wurden.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` — Keine Daten. Die Adresse wurde kopiert oder der Browser hat den Zugriff auf die Zwischenablage verweigert.
- `sf-view-properties-favourite` — `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`. Der Stern wurde gewählt. Das Ereignis nennt Datensatz, Sammlung und gewünschten Zustand. Die Komponente wartet, bis die Anwendung favourite setzt, bevor sie die Anzeige ändert.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+↓ / Alt+↑ oder `step()` fordert den nächsten oder vorherigen Datensatz der Ansicht an, aus der das Panel geöffnet wurde. Ein Host mit `record-neighbours` liefert den Nachbarn in seiner aktuellen Ansicht. Auf `record.neighbours {record_id, collection}` antwortet er mit `{listed, previous: {record_id}, next: {record_id}}`. Das Ereignis übergibt die ID als `next_record_id`. Die Karte öffnet den Datensatz, sofern die Seite das Ereignis nicht abbricht. Andernfalls öffnet die Seite den Nachbarn über dessen `record-id` im selben Panel (`recordBeside` von `sf-view`). Bei ungespeicherten Eingaben fragt die Karte zuerst nach.
- `sf-view-properties-history` — `detail`: `{ record_id: any }`. Die Verlaufsebene wurde geöffnet. Die Karte lädt den Verlauf über `record.history`. Das Ereignis informiert nur die Seite.
- `sf-view-properties-structure` — `detail`: `{ collection: string|null, section: string|null, group: string|null }`. »Neues Feld …« im Anordnungsmodus ändert die Datenstruktur. Die Karte benennt Sammlung und Position. Die Anwendung öffnet den Feldeditor des Datenverantwortlichen.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Fordert von der Seite die Anwendungsschnittstelle an, einmal pro Einbindung und nur, solange das Element keine hat. Dies ist die gemeinsame Konvention für alle Komponenten mit `setHostPort`. Die Seite ruft `setHostPort` am Ereignisziel sofort oder später auf.

### Barrierefreiheit

- Rolle: Bereich (`region`).
- Zugänglicher Name: erforderlich.
- Tastatur: Übliche Formularelemente und eingebettete Komponenten.
- Fokus: Bleibt beim erneuten Laden erhalten.

### Minimales Markup

```html
<sf-view-properties collection="storage" record-id="42" aria-label="Datensatz"></sf-view-properties>
```

### Quelle

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## Siehe auch

- [Datenansicht](/de/sets/view/table/) — zeigt die Datensätze, aus denen sich eine Karte öffnen lässt.
- [Administrationsmenü](/de/sets/admin/admin-menu/) — Navigation der Administrationsoberfläche aus dem Paket `admin`.
