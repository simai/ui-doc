---
title: "Aufgabenfortschritt"
description: "Zeigt Schritte, Laufzeiten, Protokoll und Ergebnis einer länger laufenden Aufgabe."
---

# Aufgabenfortschritt

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Verwenden Sie die Komponente für längere Aufgaben wie das Anlegen einer Website, Updates, Sicherungen und Wiederherstellungen, Importe, Veröffentlichungen oder Paketinstallationen. Sie zeigt die Schritte mit Status und Dauer, die ein- und ausklappbare Ausgabe, das Ergebnis und passende Aktionen zum Abbrechen, Wiederholen oder Ausblenden.

Für einen einzelnen Balken ohne Schritte eignet sich die [Fortschrittsanzeige](/de/smart/feedback/progress-bar/). Für Schritte, die eine Person selbst durchläuft, verwenden Sie die [Schrittanzeige](/de/smart/navigation/steps/).

## Beispiel

Die Beispielaufgabe läuft automatisch. Wählen Sie „Abbrechen“, anschließend „Erneut versuchen“ und nach Abschluss „Ausblenden“. Im Protokoll unter dem Beispiel sehen Sie die zugehörigen Ereignisse.

:::example {id="smart-components/progress-run/overview" label="Website erstellen" preview=sandbox log_console=true log_open=false}
:::

## Markup

Übergeben Sie die Schritte als serverseitig ausgegebenen JSON-Block oder über die Eigenschaft `steps`.

```html
<sf-progress-run label="Website „Geschirr für Zuhause“ erstellen" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "Adresse", "state": "done", "duration": 1200},
      {"id": "files", "title": "Website-Dateien", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "Zertifikat", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

Felder eines Schritts:

| Feld | | Bedeutung |
|:---|:---|:---|
| `id` | erforderlich | Kennung, mit der die Anwendung den Schritt aktualisiert. |
| `title` | erforderlich | Name des Schritts. |
| `state` | | `waiting`, `running`, `done`, `failed` oder `skipped`. Andere Werte gelten als `waiting`. |
| `text` | | Text unter dem Titel. |
| `started`, `finished` | | Beginn und Ende im Format ISO 8601. |
| `duration` | | Dauer in Millisekunden. Ohne Angabe gilt `finished` minus `started`. |

Die Dauer erscheint als Minuten:Sekunden, ab einer Stunde als Stunden:Minuten:Sekunden. Bei einem laufenden Schritt mit `started` wird sie jede Sekunde aktualisiert.

`label` setzt den Aufgabennamen als Überschrift und Namen der Region. Ohne Angabe gilt der Titel aus dem Sprachpaket („Progress“ im englischen Paket).

Die Anwendung steuert die Aufgabe. Sie liefert die Schritte, ergänzt die Ausgabe und reagiert auf Abbrechen, Wiederholen und Ausblenden. Die Komponente fragt keinen Server ab. Ein Seitenpanel oder eine Bestätigung stellt die Seite bereit.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## Varianten

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Verwenden Sie `1` auf der Seite und `1/2` für ein schmales Seitenpanel. Schritttitel, Text, Zeit, Ausgabe und Schaltflächen skalieren gemeinsam.

:::example {id="smart-components/progress-run/sizes" label="Größen" preview=sandbox}
:::

## Zustände

### Abgeschlossen, fehlgeschlagen oder abgebrochen

`run-state`, `result-text` • Standardwert `auto` • [Attributreferenz](#attribute)

Bei `run-state="auto"` bestimmt die Komponente den Zustand aus den Schritten. Ein fehlgeschlagener Schritt führt zum Fehlerstatus. Ein aktiver Schritt kennzeichnet die laufende Aufgabe. Sind alle Schritte abgeschlossen oder übersprungen, ist die Aufgabe fertig. Sonst wartet sie. Nur die Anwendung setzt nach einem Abbruch `cancelled`. Der angezeigte Zustand steht in `data-state`.

`result-text` beschreibt das Ergebnis, etwa „Website erstellt“ oder die Ursache eines Fehlers. Ohne Angabe bezeichnet der Standardtext den Abschluss, Fehler oder Abbruch.

:::example {id="smart-components/progress-run/states" label="Abgeschlossen, fehlgeschlagen und abgebrochen" preview=sandbox}
:::

### Schaltflächen

`cancelable`, `retryable`, `hideable` • [Attributreferenz](#attribute)

`cancelable` zeigt „Abbrechen“ während der Ausführung. `retryable` erlaubt nach Fehler oder Abbruch einen neuen Versuch. `hideable` zeigt nach Abschluss „Ausblenden“. Alle drei Aktionen lassen sich im ersten Beispiel ausprobieren.

:::example {id="smart-components/progress-run/buttons" label="Abbrechen, erneut versuchen und ausblenden" preview=sandbox}
:::

## Verhalten

### Ausgabe

`output`, `output-open`, `output-label`, `file-name` • [Attributreferenz](#attribute)

`output` enthält die Ausgabe als reinen Text. `chunk({text})` hängt Text an, `clear()` leert die Ausgabe. Die Schaltfläche „Ausgabe“ öffnet oder schließt den Bereich. Bei einem Fehler kann die Seite ihn mit `output-open` öffnen. Solange der Leser am Ende ist, folgt der Bereich neuen Zeilen. Beim Zurückscrollen bleibt die Position erhalten. Gespeichert werden bis zu 500.000 Zeichen. Ältere vollständige Zeilen entfallen zuerst.

Die Ausgabe lässt sich kopieren und herunterladen. Herunterladen löst `sf-progress-run-download` mit `{fileName}` aus. Standardmäßig speichert der Browser den Text unter `file-name`. Eine Seite mit vollständigem Protokoll kann das Ereignis abbrechen und die eigene Datei ausliefern. Beim Öffnen und Schließen meldet `sf-progress-run-toggle` den Zustand in `{open}`.

:::example {id="smart-components/progress-run/output" label="Ausgabe" preview=sandbox log_console=true log_open=false}
:::

### Schritt per JavaScript aktualisieren

`step({id, state, text, started, finished, duration})` ersetzt die übergebenen Felder eines einzelnen Schritts, bis die Anwendung die gesamte Liste erneut setzt. Bei unbekannter Kennung liefert die Methode `{reason: 'missing'}`. Das erste Beispiel aktualisiert die Schritte auf diese Weise.

### Ereignisse

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-progress-run-cancel` | `{}` | „Abbrechen“ wurde aktiviert. Die Anwendung hält die Aufgabe an und setzt `run-state="cancelled"`. |
| `sf-progress-run-retry` | `{}` | „Erneut versuchen“ wurde aktiviert. Die Anwendung startet neu und übergibt die Schritte. |
| `sf-progress-run-close` | `{reason: 'close'}` | „Ausblenden“ wurde aktiviert. Ohne Abbruch des Ereignisses entfernt die Anwendung die Aufgabe oder schließt deren Panel. |
| `sf-progress-run-download` | `{fileName}` | Die Ausgabe wurde zum Herunterladen angefordert. |
| `sf-progress-run-toggle` | `{open}` | Der Ausgabebereich wurde geöffnet oder geschlossen. |

## Barrierefreiheit

- Die Aufgabe ist eine Region mit dem Namen aus `label`.
- Die Schritte bilden eine geordnete Liste. Nach dem Titel wird der jeweilige Zustand vorgelesen. Der laufende Schritt ist als aktuell markiert.
- Das Endergebnis wird angekündigt. Einzelne Schrittwechsel lösen keine Ansage aus.
- Die Ausgabeschaltfläche meldet ihren aufgeklappten Zustand. Das Protokoll lässt sich per Tastatur scrollen.
- Tab durchläuft Ausgabeschalter, Ausgabe, Kopieren, Herunterladen und Aktionen. Eingabe oder Leertaste aktiviert eine Schaltfläche. Die Komponente übernimmt den Fokus nicht.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `look` | Zeichenfolge | `full` | `full`, `row`, `notice` | Darstellung der Aufgabe. `full` zeigt die Karte mit Titel, Status, Gesamtfortschritt, Restzeit, Zählern, ersten Fehlern, Schritten samt Protokollen, Aktionen und Ergebnis. `row` zeigt für eine Tabellenzeile während der Ausführung einen schmalen Balken mit Prozentwert und Restzeit, danach ein Statusabzeichen. Aktionen erscheinen als Symbole, der Name steht in einer anderen Zelle. Außerhalb einer Tabelle zeigt `notice` eine Zeile mit Ring, Name, Zahlen und einer Aktion zum Ausklappen. Alle Ansichten verwenden dieselben Daten. Die Anwendung schaltet sie um. `view` ist im Basiselement reserviert. Der veraltete Wert `compact` ergibt bis 2027-01-01 die Darstellung `row` und wird in `SF.deprecations` vermerkt. |
| `label` | Zeichenfolge | leer | — | Aufgabenname in Alltagssprache, etwa „Produkte aus Novemberpreise.xlsx importieren“. Er benennt die Region und die Überschrift. Ohne Angabe trägt die Region den lokalen Standardnamen und in der Vollansicht entfällt die Titelzeile. |
| `heading-level` | Zeichenfolge | `3` | `1`, `2`, `3`, `4`, `5`, `6` | Semantische Überschriftenebene (h1–h6). Die halbfette Titelzeile richtet ihre Größe nach Dichte und Mobilansicht. |
| `caption` | Zeichenfolge | leer | — | Kontext und Uhrzeit als Text unter dem Titel, etwa „Elektronikkatalog · gestartet um 14:02 Uhr“. |
| `value` | Zahl | — | ab 0 | Anzahl erledigter Einheiten. Mit `total` erscheinen Bruchteil und Prozentsatz, etwa „4.812 von 12.000 Produkten · 40 %“. Ohne Gesamtzahl zeigt der Balken einen unbestimmten Fortschritt und der Zähler die bisher erledigte Menge. |
| `total` | Zahl | — | ab 0 | Gesamtmenge. Ohne positiven Wert bleibt der Balken während der Ausführung oder Pause unbestimmt, mit und ohne Schritte. Sobald die Gesamtzahl feststeht, zeigt derselbe Balken den gemessenen Fortschritt. |
| `unit` | Zeichenfolge | leer | — | Maßeinheit. Trennen Sie Pluralformen mit `\|` in der Reihenfolge der Pluralkategorien der Seitensprache. Eine einzige Form gilt für alle Zahlen. |
| `remaining` | Zahl | — | ab 0 | Bekannte Restzeit in Millisekunden. Andernfalls schätzt die Komponente die Restzeit aus der Änderung von `value` über mindestens fünf Sekunden und rundet sie auf. |
| `started-at` | Zeichenfolge | leer | — | Beginn der Aufgabe als ISO-8601-Zeitpunkt, für die bisherige Dauer bei unbekannter Gesamtmenge und die abschließende Laufzeit. Ohne Angabe gilt der Zeitpunkt, an dem die Komponente die laufende Aufgabe erstmals beobachtet hat. |
| `finished-at` | Zeichenfolge | leer | — | Ende der Aufgabe als ISO-8601-Zeitpunkt bei serverseitig ausgegebenem Ergebnis. Die Laufzeit ist die Differenz zu `started-at`. |
| `run-state` | Zeichenfolge | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | Aufgabenstatus. `state` ist im Basiselement reserviert. `auto` setzt bei einem fehlgeschlagenen Schritt den Fehlerstatus, bei laufendem Schritt den Ausführungsstatus, bei ausschließlich abgeschlossenen oder übersprungenen Schritten den Abschlussstatus, sonst den Wartestatus. Ohne Schritte, aber mit Gesamtmenge bestimmt `value` im Verhältnis zu `total` den Abschluss. Fehler beim Abschluss ergeben `partial`. `paused` kann fortgesetzt werden. Sowohl Pause als auch Teilerfolg haben Warnfarben. `cancelled` bezeichnet einen endgültigen Abbruch und erscheint neutral. |
| `result-text` | Zeichenfolge | leer | — | Ergebnis nach Abschluss, etwa „Website erstellt“, eine Fehlerursache oder der nächste Schritt nach einem Teilerfolg. Standardtexte unterscheiden Erfolg, Teilerfolg, Fehlschlag und Abbruch. |
| `errors-total` | Zahl | — | ab 0 | Gesamtzahl der Fehler. Der Verweis auf weitere Fehler löst `report` aus. Ein positiver Wert setzt einen automatisch abgeschlossenen Lauf auf `partial`. |
| `output` | Zeichenfolge | leer | — | Bisherige Serverausgabe als reiner Text in Festbreitenschrift. `chunk` hängt Text an. Mit dem ersten Text erscheint die Schaltfläche für die Ausgabe. |
| `output-label` | Zeichenfolge | — | — | Beschriftung der Schaltfläche für die Ausgabe. Standardmäßig lokalisiert. |
| `file-name` | Zeichenfolge | `output.txt` | — | Dateiname für die heruntergeladene Ausgabe. |
| `cancelable` | boolesch | nein | — | Zeigt während der Ausführung die Abbrechen-Schaltfläche für `sf-progress-run-cancel`. |
| `pausable` | boolesch | nein | — | Zeigt während der Ausführung eine Pause- und während einer Pause eine Fortsetzen-Schaltfläche. Sie lösen `pause` und `resume` aus. Nur aktivieren, wenn die Anwendung Pausen unterstützt. |
| `retryable` | boolesch | nein | — | Erlaubt erneutes Ausführen nach Fehler, Abbruch oder Teilerfolg. Bei Teilerfolg betrifft `retry {scope: failed}` nur die fehlgeschlagenen Teile. Bei Fehlschlag oder Abbruch betrifft `scope: all` den gesamten Lauf, ggf. ab dem Schritt `from`. |
| `hideable` | boolesch | nein | — | Zeigt nach Abschluss die Schaltfläche zum Ausblenden für `sf-progress-run-close`. |
| `minimizable` | boolesch | nein | — | Zeigt in der Vollansicht die Schaltfläche zum Minimieren. Bei `minimize` zeigt die Anwendung die Ansicht `notice` in einem Eckpanel ihrer Seite. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Skaliert Schritttitel, Text, Zeit, Ausgabe und Zeilenhöhe. Für ein schmales Seitenpanel eignet sich `1/2`. |
| `output-open` | boolesch | nein | — | Öffnet den Ausgabebereich. Er lässt sich über seine Schaltfläche umschalten, bei einem Fehler auch programmatisch öffnen. Er folgt neuen Zeilen nur, solange das Ende sichtbar ist. |
| `steps` | Liste | `[]` | — | Geordnete Schritte mit `id`, `title`, `state` und optional `text`, `value`, `total`, `unit`, `log`, `started`, `finished`, `duration`. Setzen Sie die Liste per Eigenschaft oder serverseitigem JSON-Block neu, einen einzelnen Schritt über `step`. Die Dauer in Millisekunden hat Vorrang vor der Differenz aus den ISO-Zeitpunkten. Bei gesetztem Startzeitpunkt wächst die Zeit eines laufenden Schritts sekündlich. Sie wird auf Sekunden gerundet und beträgt bei positiver Dauer mindestens 0:01. Unbekannte Zustände entsprechen `waiting`. Bei `value` und `total` stehen die Zahlen vor dem Text. `log` setzt das Schrittprotokoll als Klartext, `chunk({text, step})` ergänzt es. |
| `counters` | Liste | `[]` | — | Zusammenfassung in einer Zeile mit Tabellenziffern. Jeder Zähler hat `{id, label, value, status?, zero?}`. Der Wert folgt der Beschriftung oder ersetzt `{n}`. Pluralformen werden mit `\|` getrennt. Nullwerte entfallen. Ein Fehlerzähler darf bei Abschluss seinen dezenten Nulltext (z. B. „keine Fehler“) zeigen. Nur ein positiver Fehlerzähler ist hervorgehoben und mit der Anfrage `report` verknüpft. |
| `errors` | Liste | `[]` | — | Erste Fehler als `{where?, key?, text}` mit Ort (etwa Zeilennummer), betroffenem Objekt und Ursache. Die Ergebnisansicht zeigt die ersten fünf. Die Gesamtzahl steht in `errors-total`. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `chunk(args: object\|string)` | Objekt | Hängt Text an die Ausgabe an. `chunk(text)` ist die Kurzform von `chunk({text})`. Bei `chunk({text, step})` landet der Text im Protokoll des angegebenen Schritts. Die Schrittzeile öffnet das Protokoll, bei einem Fehler öffnet es sich automatisch. Ein Zeilenumbruch beendet eine Zeile. Automatisches Scrollen erfolgt nur am Ende der Ausgabe. Ohne Text meldet die Methode `invalid`, bei unbekanntem Schritt `missing`. |
| `clear()` | Objekt | Leert die Ausgabe, etwa vor einem erneuten Start. |
| `step(args: object)` | Objekt | Aktualisiert die übergebenen Felder eines Schritts: `state`, `text`, `value`, `total`, `started`, `finished`, `duration`. Bei unbekannter Kennung meldet die Methode `missing`. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-progress-run-cancel` | leeres Objekt | Anfrage zum Abbrechen. Die Anwendung stoppt die Aufgabe und setzt `cancelled` oder markiert einen Schritt als fehlgeschlagen. Die Komponente ändert den Zustand nicht selbst. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | Nach Teilerfolg betrifft `scope: failed` nur die fehlgeschlagenen Teile. Nach Fehler oder Abbruch startet `scope: all` neu. `from` benennt ggf. den fehlgeschlagenen Schritt. Die Anwendung startet neu und übergibt die Schritte. |
| `sf-progress-run-close` | `{ reason: any }` | Anfrage zum Ausblenden nach Abschluss. Ohne Abbruch entfernt die Anwendung die Aufgabe oder schließt deren Panel. Die Komponente bleibt sichtbar, bis die Anwendung reagiert. |
| `sf-progress-run-download` | `{ fileName: string }` | Anfrage zum Herunterladen. Standardmäßig speichert der Browser die Ausgabe unter `file-name`. Die Anwendung kann abbrechen und das vollständige Protokoll liefern. |
| `sf-progress-run-toggle` | `{ open: boolean }` | Die Ausgabeschaltfläche hat den Bereich geöffnet oder geschlossen. `open` nennt den neuen Zustand. |
| `sf-progress-run-pause` | leeres Objekt | Anfrage zum Pausieren einer laufenden Aufgabe mit `pausable`. Die Anwendung pausiert und setzt `run-state="paused"`. |
| `sf-progress-run-resume` | leeres Objekt | Anfrage zum Fortsetzen einer pausierten Aufgabe mit `pausable`. Die Anwendung setzt die Arbeit fort und setzt `run-state="running"`. |
| `sf-progress-run-minimize` | leeres Objekt | Anfrage zum Minimieren aus der Vollansicht mit `minimizable`. Die Anwendung zeigt `notice` im Eckpanel. |
| `sf-progress-run-expand` | leeres Objekt | Anfrage zum Ausklappen aus `notice`. Die Anwendung öffnet die Vollansicht in einem Seitenpanel oder an Ort und Stelle. |
| `sf-progress-run-report` | leeres Objekt | Der Fehlerzähler oder der Link zu weiteren Fehlern wurde aktiviert. Standardmäßig führt der Link zur Fehlerliste im Ergebnis. Die Anwendung kann stattdessen eine vollständige Berichtsdatei oder Berichtsseite bereitstellen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-progress-run>`, Vertrag `smart.progress-run` in Version `1.6.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Benannte Region. Tab durchläuft Fehlerlink, Schrittprotokolle, Ausgabeschalter, Ausgabe, Kopieren, Herunterladen und Aktionen. Eingabe oder Leertaste aktiviert Schaltflächen. Eingabe folgt dem Fehlerlink. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-run` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-run` |

## Siehe auch

- [Fortschrittsanzeige](/de/smart/feedback/progress-bar/) für einen einzelnen Balken.
- [Schrittanzeige](/de/smart/navigation/steps/) für Schritte, die eine Person durchläuft.
- [Kopierschaltfläche](/de/smart/actions/copy-button/) für die eigenständige Kopieraktion.
- Rezepte: [Lang laufende Aufgabe](/de/recipes/progress/long-job/), [Dateiupload mit Fortschritt](/de/recipes/progress/file-upload-progress/).
