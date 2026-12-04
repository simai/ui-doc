---
title: "Schrittassistent"
description: "Einmalige Abläufe mit Fortschrittsanzeige, Formular oder Aktion je Schritt und einer gemeinsamen Schaltflächenzeile gestalten."
---

# Schrittassistent

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

Ein Schrittassistent eignet sich für einen einmaligen Vorgang, bei dem die Anwendung zwischen den Schritten Arbeit übernimmt, etwa Servereinrichtung, Installation, CSV-Import, das Hinzufügen eines Pakets oder das Anlegen einer Website. `sf-wizard` zeigt Fortschritt, Überschrift und Beschreibung des aktuellen Schritts, dessen Inhalt und eine Schaltflächenzeile. Jedes Kindelement `sf-wizard-step` enthält den Inhalt genau eines Schritts, etwa Formularfelder des Frameworks, ein Bild, einen Status oder eine Liste geplanter Änderungen.

Die Anwendung steuert den Ablauf. Attribute der Schritte halten ihren Zustand, `value` enthält die Antworten. Der Assistent meldet Navigation und Schaltflächenaktionen über Ereignisse. Verwenden Sie den [Aufgabenfortschritt](/de/smart/feedback/progress-run/) für Vorgänge ohne Benutzereingabe und die [Schrittanzeige](/de/smart/navigation/steps/) für Phasen ohne eigenen Inhalt.

## Beispiel

:::example {id="smart-components/wizard/overview" label="Website anlegen: Formular, Vorlage, Prüfung und Ergebnis" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## Markup

```html
<sf-wizard heading="Neue Website">
  <sf-wizard-step name="name" label="Name" type="form"
    description="Dieser Name erscheint im Verwaltungsbereich und in den Seitentiteln.">
    <form>
      <sf-input name="title" label="Name der Website" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="Vorlage" type="info">
    <p>Die Shop-Vorlage enthält Katalog, Warenkorb und Kasse.</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="Fertig" type="result">
    <p>Website erstellt.</p>
  </sf-wizard-step>
</sf-wizard>
```

Attribute eines Schritts:

| Attribut von `sf-wizard-step` | Aufgabe |
|:---|:---|
| `name` | Schlüssel für `current`, Ereignisse und `value`. Ohne Angabe werden `step-1`, `step-2` usw. verwendet. |
| `label` | Kurzname in der Fortschrittsanzeige. |
| `heading` | Überschrift über dem Inhalt. Standard ist `label`. |
| `description` | Ein bis zwei Sätze unter der Überschrift zum Zweck des Schritts. |
| `type` | `info`, `form`, `action`, `review` oder `result` (siehe unten). |
| `optional` | Zeigt die Schaltfläche „Überspringen“. |
| `href` | URL des Schritts im Modus `pages`. |
| `action-text` | Eigene Beschriftung der Primäraktion dieses Schritts. |
| `message` | Ergebnis der Aktion in einem Satz. |
| `state` | `done`, `skipped`, `running` oder `error`. Leer bedeutet, dass der Schritt noch nicht begonnen wurde. |

Überschrift, Beschreibung, Fortschrittsanzeige, Ergebnis und Schaltflächen erzeugt der Assistent aus Attributen. Setzen Sie nur den schrittspezifischen Inhalt in den Schritt. Eingaben und Aktionen erfolgen im Assistenten. Braucht die Person einen weiteren Bereich, öffnen Sie darüber einen Dialog oder bieten Sie einen Link mit Rückkehrmöglichkeit an.

Schritttypen und Primäraktionen:

| `type` | Verhalten | Primäraktion |
|:---|:---|:---|
| `info` | Zeigt Text oder ein Bild. | Weiter |
| `form` | Prüft Framework-Felder und zeigt Fehler am Feld. „Weiter“ speichert den Schritt. | Weiter |
| `action` | Startet einen längeren Vorgang. | Ausführen, währenddessen Ladezustand, bei Erfolg „Weiter“, bei Fehler „Erneut versuchen“ |
| `review` | Fasst Antworten mit einer Bearbeitungsaktion je Eintrag zusammen. | Übernehmen |
| `result` | Zeigt Ergebnis und nächste Möglichkeiten. Es gibt keine Zurück-Schaltfläche. | Fertig |

Im letzten Schritt lautet die Primäraktion bei jedem Typ „Fertig“. Mit `action-text` vergeben Sie eine konkrete Bezeichnung wie „Zertifikat ausstellen“ oder „Importieren“. Nach einer Aktion behalten „Erneut versuchen“ und „Weiter“ ihre Beschriftung.

Bauen Sie die Zusammenfassung als Liste `ul.sf-wizard-plan` mit einer Zeile pro Änderung. Links stehen vorhandener und vorgeschlagener Wert, rechts eine Bearbeiten-Schaltfläche (`sf-button` mit `data-wizard-step`). Trennen Sie die Zeilen wie im Beispiel mit einer dünnen Linie.

## Varianten

### Fortschrittsanzeige

Mit `progress="auto"` (Standard) stehen bis zu sieben Schritte in einer Reihe über dem Inhalt, sofern genügend Platz vorhanden ist. Andernfalls erscheinen ein Zähler wie „Schritt 4 von 12“, ein Fortschrittsbalken und die Schaltfläche „Alle Schritte“ für die vollständige Liste. Der Assistent misst die Zeile bei Änderungen der eigenen Breite und stellt sie wieder her, sobald sie hineinpasst. `progress="row"` oder `progress="count"` wählt eine feste Darstellung. Eine ausdrücklich gewählte Zeile lässt sich bei Bedarf horizontal scrollen. Bei `progress="column"` und mindestens 40 rem Breite stehen die Schritte links in einer Spalte. Darunter erscheint ein kompakter Kopf mit aktuellem Schritt und Fortschrittsbalken.

:::example {id="smart-components/wizard/count" label="Zwölf Schritte mit Zähler, Fortschrittsbalken und Liste" preview=sandbox}
:::

`navigation` bestimmt, welche Schritte in der Fortschrittsanzeige anwählbar sind. `linear` (Standard) reicht bis zum ersten weder abgeschlossenen noch übersprungenen Schritt. Mit `free` sind alle Schritte erreichbar, mit `visited` bereits besuchte Schritte und der aktuelle. „Weiter“ und „Zurück“ folgen immer der Reihenfolge. Ein Element mit `data-wizard-step="<name>"` öffnet den bezeichneten Schritt nach denselben Regeln.

### Platzierung

`place` • Standard: `inline` • [Attributreferenz](#attribute)

- `inline` bettet den Assistenten in die Seite ein. „Weiter“ prüft die Felder und sendet `sf-wizard-submit`. Wird das Ereignis nicht abgebrochen, schließt der Assistent den Schritt ab und zeigt den nächsten.
- `modal` öffnet einen Dialog in Formularbreite (36 rem, mit Schrittspalte 48 rem, auf Smartphones bildschirmfüllend). Auslöser ist ein mit `for` bezeichnetes Seitenelement oder die Methode `open()`. Das eignet sich für die meisten Assistenten. Nach dem letzten Schritt schließt der Dialog und sendet `sf-wizard-completed`.
- `drawer` öffnet auf dieselbe Weise eine 30 rem breite Seitenleiste am Zeilenende. Dies eignet sich für kurze Vorgänge mit zwei bis vier Schritten innerhalb eines Datensatzes.
- `pages` verwendet für jeden Schritt eine serverseitig gerenderte Seite. Der Browser speichert keinen Fortschritt. Siehe [Eine Seite je Schritt](#eine-seite-je-schritt).

:::example {id="smart-components/wizard/modal" label="CSV-Import im Dialog" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## Zustände

### Aktion eines Schritts

Ein Schritt kann unbegonnen, aktuell, abgeschlossen (`done`), übersprungen (`skipped`), in Bearbeitung (`running`) oder fehlgeschlagen (`error`) sein. `current` benennt unabhängig vom Zustand den aktuellen Schritt. In `inline` und `modal` markiert der Assistent einen Schritt beim Weitergehen als `done` oder `skipped`. Bei Aktionsschritten setzt die Anwendung `state` und `message`.

Während einer Aktion erscheinen ein Indikator und die Meldung aus `message` oder `running-text`. Der Inhalt erhält `aria-busy`. Auch die Primärschaltfläche zeigt einen Indikator und verhindert doppelte Anfragen. Nach Abschluss meldet ein Hinweis Erfolg oder Fehler. Im Beispiel schlägt der erste Versuch fehl, der zweite gelingt.

:::example {id="smart-components/wizard/action" label="Importfehler, Wiederholung und Ergebnis" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // die Anwendung führt die Aktion aus
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', '124 Kontakte hinzugefügt.');
    step.setAttribute('state', 'done');  // Ergebnis und „Weiter“
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // Ergebnis und „Erneut versuchen“
  }
});
```

## Verhalten

### Felder prüfen

„Weiter“ nutzt die Browserprüfung für `required`, `type`, `pattern`, `min`, `max` und eigene Einschränkungen des Formularfelds. Ein ungültiges Framework-Feld erhält `invalid` und eine lokalisierte Meldung, etwa „Füllen Sie dieses Feld aus“ für ein leeres Pflichtfeld oder „Prüfen Sie den Wert“ bei anderen Fehlern. Der Assistent fokussiert das erste ungültige Feld, sendet `sf-wizard-invalid` und bleibt im Schritt. Beim Bearbeiten entfernt er selbst gesetzte Fehlermeldungen und lässt Serverfehler bestehen. Eingabe in einem Feld sendet den Schritt wie die Primärschaltfläche ab.

### Schaltflächen

Die Fußzeile enthält eine feste Reihe: „Zurück“ am Anfang (außer beim ersten Schritt und beim Ergebnis), bei optionalen Schritten „Überspringen“ und am Ende eine Primärschaltfläche. Alle verwenden `sf-button`. Bei groben Zeigern wie Touch sind Kopf- und Fußschaltflächen sowie Schritte in Reihe und Liste mindestens 44 px hoch.

In einem Dialog oder einer Seitenleiste unter 30 rem Breite bleibt die Fußzeile unten sichtbar, während der Schritt scrollt. „Zurück“ und Primäraktion stehen an den beiden Enden derselben Zeile. Das gilt auch für schmale Dialoge in breiten Fenstern. Ab 30 rem behält der Assistent seine normale Gestaltung, auch auf einem schmalen Bildschirm.

### Später fortsetzen und schließen

Mit `later` oder `later-href` erscheint „Später fortsetzen“. Beim Betätigen sendet der Assistent `sf-wizard-close` mit `reason: later`, aktuellem Schritt, Zustand jedes Schritts und allen Antworten. Dann schließt der Dialog oder der Browser folgt `later-href`. Auch Schließen-Schaltfläche, Escape und Klick auf den Hintergrund speichern den Entwurf und schließen ohne Rückfrage.

In `inline`, `modal` und `drawer` speichert der Assistent nach jedem Wechsel und kurz nach jeder Bearbeitung einen Entwurf mit aktuellem Schritt, Zuständen und Antworten. Er verwendet die [persönlichen Einstellungen](/de/guide/smart-components/view-preferences/) unter `sf-wizard/<key>`. Setzen Sie den Schlüssel mit `remember`, andernfalls gilt die Element-ID. Ohne Schlüssel und ID bleibt der Entwurf auf die geöffnete Seite beschränkt. Beim erneuten Öffnen setzt der Assistent am selben Schritt fort. Unter den Schaltflächen steht die Speicherzeit. Nach Abschluss wird der Entwurf gelöscht.

### Alle Antworten in einem Wert

`value` enthält alle Antworten, geordnet nach Schritt- und Feldnamen:

```json
{"address": {"host": "panel.example.org"}, "backups": {"keep": "7", "daily": "1"}}
```

Der Assistent sammelt Antworten aus benannten Feldern. Wiederholte Feldnamen ergeben eine Liste. Die schreibgeschützte Eigenschaft `value` wird mit `change`, `submit`, `close` und `completed` übermittelt. Bei `modal` wechseln die Schritte in den geöffneten Dialog. Suchen Sie einen Schritt über seine ID anstelle von `wizard.querySelector`.

## Anwendung

### Eine Seite je Schritt

Mit `place="pages"` rendert der Server für jeden Schritt eine Seite. Geben Sie für alle Schritte `name`, `label`, `href` und `state` aus, aber nur für den durch `current` bezeichneten Schritt dessen Inhalt:

```html
<sf-wizard place="pages" heading="Servereinrichtung" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="Adresse des Verwaltungsbereichs" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="Benachrichtigungen" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="Sicherheit" type="action" href="/setup/protection"
    action-text="Zertifikat ausstellen" state="error"
    message="Let’s Encrypt antwortet nicht. Die Domain verweist noch nicht auf diesen Server.">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="Sicherungen" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- Die Primärschaltfläche sendet das Formular des Schritts. Sie ist eine `sf-button` mit `native-type="submit"`, `form` mit Verweis auf das Formular, `name="wizard-action"` und `value` gleich `next`, `run`, `retry`, `apply` oder `done`. Der Browser übermittelt den Wert der betätigten Schaltfläche. Der Assistent ergänzt keine versteckten Felder. `action-name` ändert den Parameternamen. Bei Bedarf weist der Assistent dem Formular eine ID zu.
- „Überspringen“ sendet `skip` ohne Feldprüfung.
- „Zurück“ und die Fortschrittsanzeige verlinken auf `href` der Schritte.
- Ein Schritt ohne Formular folgt `href` des nächsten Schritts oder beim letzten Schritt `done-href`.
- Der Server liefert denselben Assistenten mit Feldfehlern (`invalid`, `error-message`), einem Aktionsergebnis (`state`, `message`) oder dem nächsten Schritt. `focus-title` fokussiert die Schrittüberschrift.

Für eine flackerfreie Anzeige rendert der Server Rahmen, Fortschrittsanzeige und Schaltflächen als statisches Markup (`data-sf-static`). Rendern Sie jeden Schritt einmal in einem Container mit `data-sf-live` im Rahmen. Der Assistent übernimmt diese Elemente in dem Frame, in dem er rendert. Es bleibt ein einziges Formular mit Feldwerten und Serverfehlern. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes).

## Barrierefreiheit

- Der Assistent ist ein Bereich mit `role="region"`. Sein zugänglicher Name stammt aus `heading`, ersatzweise `label` oder „Schrittweise Einrichtung“.
- In Reihe und Liste hat der aktuelle Schritt `aria-current="step"`. Der zugängliche Name jedes Schritts enthält seinen Zustand.
- Nach einem Wechsel erhält die Schrittüberschrift den Fokus. Eine visuell ausgeblendete Statuszeile kündigt beispielsweise „Schritt 3 von 6: Benachrichtigungen“ an.
- Während eines Vorgangs erhält der Schrittinhalt `aria-busy`.
- Alle Bedienelemente verwenden `sf-button` mit nativen Schaltflächen und Links.

## Referenz

### `<sf-wizard>`

#### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `place` | Zeichenfolge | `inline` | `inline`, `modal`, `drawer`, `pages` | Platzierung: `inline` direkt auf der Seite, `modal` als Dialog mit 36 rem Breite, mit Schrittspalte 48 rem und auf Smartphones im Vollbild. Öffnen per Auslöser oder `open()`. `drawer` öffnet entsprechend eine 30 rem breite Seitenleiste am Zeilenende (sf-drawer Größe 2), für zwei bis vier Schritte in einem Datensatz. In `pages` rendert der Server das Formular und liefert Fehler oder den nächsten Schritt. Der Browser speichert keinen Fortschritt. |
| `navigation` | Zeichenfolge | `linear` | `linear`, `free`, `visited` | `linear` erlaubt die Auswahl bis zum ersten noch offenen Schritt, `free` jeden, `visited` abgeschlossene, übersprungene, fehlgeschlagene und den aktuellen. „Weiter“ folgt der Reihenfolge. |
| `progress` | Zeichenfolge | `auto` | `auto`, `row`, `count`, `column` | `row` zeigt sf-steps oben in einer Reihe. `count` zeigt Zähler, Balken und eine bei Bedarf geöffnete Liste. `column` zeigt die Schritte ab 40 rem links. `auto` misst bei Größenänderungen und zeigt bis zu sieben passende Schritte in der Reihe, andernfalls den Zähler. Unter 40 rem erscheint der kompakte Kopf mit aktuellem Schritt und Balken. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Größenstufe von Fortschrittsanzeige, Schaltflächen, Text und Abständen. |
| `heading` | Zeichenfolge | leer | — | Titel über dem Fortschritt, etwa „Servereinrichtung“. Leer entfällt die Titelzeile. |
| `label` | Zeichenfolge | — | — | Zugänglicher Bereichsname. Die Überschrift hat Vorrang. Ohne beides gilt „Schrittweise Einrichtung“. |
| `level` | Ganzzahl | `2` | 1–6 | Semantische Ebene der Schrittüberschrift über die Überschriftenrolle und aria-level. |
| `for` | Zeichenfolge | leer | — | Durch Leerzeichen getrennte IDs der Auslöser für Dialog und Seitenleiste. |
| `later` | boolesch | nein | — | Zeigt „Später fortsetzen“. Speichert den Entwurf, sendet close mit Grund later, aktueller Position und Antworten, schließt oder folgt later-href. Auch die Schließen-Schaltfläche speichert. |
| `later-href` | Zeichenfolge | leer | — | Ziel von „Später fortsetzen“. Setzen des Attributs blendet die Schaltfläche ein. |
| `remember` | Zeichenfolge | leer | — | Entwurfsschlüssel für inline, modal und drawer. SF.Preferences speichert aktuellen Schritt, Zustände und Antworten nach Navigation und kurz nach Änderungen (localStorage-Schlüssel sf-pref:sf-wizard/&lt;key&gt;). Produkte mit zentralen persönlichen Einstellungen erhalten den Entwurf ebenfalls. Beim erneuten Öffnen werden Fortschritt und Speicherzeit angezeigt. Abschluss löscht den Entwurf. Standard ist die Element-ID. Ohne ID und Schlüssel gilt der Entwurf nur für die aktuelle Seite. In pages verwaltet ihn der Server. |
| `done-href` | Zeichenfolge | leer | — | Ziel von „Fertig“ im letzten Schritt ohne Formular. |
| `action-name` | Zeichenfolge | `wizard-action` | — | Name des Formularparameters der Fußschaltfläche im Modus pages. Sein Wert ist next, run, retry, apply, done oder skip. |
| `running-text` | Zeichenfolge | — | — | Text neben dem Ladeindikator, wenn der Schritt keine Meldung hat. Standard ist „Wird ausgeführt …“ in der Seitensprache. |
| `focus-title` | boolesch | nein | — | Fokussiert im Modus pages nach dem Rendern die Schrittüberschrift. Geben Sie das Attribut in der Serverantwort auf das Formular aus. |
| `current` | Zeichenfolge | leer | — | Name des angezeigten Schritts. Standard ist der erste noch offene Schritt, ersatzweise der erste Schritt. Navigation aktualisiert current und sendet change. |
| `open` | boolesch | nein | — | Gibt an, ob der modale Dialog geöffnet ist. |
| `value` | Objekt | `{}` | — | Schreibgeschützte Antworten nach Schritt und Feld, z. B. {address: {host: "panel.example.org"}, notify: {email: "…"}}. Der Assistent aktualisiert den Wert bei Änderungen und sendet ihn mit change, submit, close und completed. |

##### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

#### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `open()` | Objekt | Öffnet im modalen Modus den aktuellen Schritt. Abgelehnt bei anderer Platzierung oder abgebrochenem Öffnungsereignis. |
| `close()` | Objekt | Schließt im modalen Modus mit Grund api. Abgelehnt, falls bereits geschlossen oder sf-wizard-close abgebrochen wurde. |
| `goToStep(args: object\|string)` | Objekt | Öffnet den benannten Schritt unabhängig von den Navigationsregeln. Ein unbekannter Name ergibt refused mit Grund missing, der schon angezeigte Schritt den Grund current. Der programmatische Wechsel sendet kein change-Ereignis. |
| `next()` | Objekt | Aktiviert die Primärschaltfläche: prüfen, übermitteln und weitergehen. Liefert bei laufendem Schritt refused mit Grund busy, bei ungültigen Feldern invalid und bei abgebrochener Übermittlung prevented. |

#### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | Navigation mit Weiter, Zurück, Überspringen, Anzeige oder Bearbeiten in der Zusammenfassung. current bezeichnet den neuen Schritt. goToStep und direktes Setzen von current lösen dieses Ereignis nicht aus. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | Primäraktion oder Überspringen. values enthält die Antworten dieses Schritts, value alle Antworten. Die Anwendung kann abbrechen und selbst handeln. Bei Aktionsschritten setzt sie running und anschließend done oder error mit Meldung. Standardmäßig sendet pages das Formular. Inline und modal schließen den Schritt ab oder überspringen ihn und wechseln weiter. Der letzte Schritt sendet completed. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | Feldprüfung fehlgeschlagen. Jedes ungültige Feld zeigt seine Meldung. Das erste erhält den Fokus, fields enthält die Feldnamen. Es wird nichts abgesendet. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | Der Benutzer folgt im Modus pages über Zurück, die Anzeige oder Weiter bzw. Fertig ohne Formular einer Schritt-URL. id bezeichnet den Schritt. Bei Abbruch übernimmt die Anwendung die Navigation, sonst folgt der Browser der URL. |
| `sf-wizard-open` | Leeres Objekt | Ein Auslöser oder open() fordert den modalen Dialog an. Abbruch hält ihn geschlossen. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | Später fortsetzen, Schließen, Escape, Hintergrund oder close() beendet den Assistenten. Der Entwurf wird ohne Rückfrage gespeichert. steps enthält Namen und Zustand jedes Schritts, value alle Antworten für die Speicherung durch die Anwendung. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | Der letzte Schritt wurde im Modus inline oder modal übermittelt. Ein modaler Dialog schließt anschließend. |

#### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-wizard>`, Vertrag `smart.wizard`, Version `1.5.5` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Wird als benannter Seitenbereich angekündigt. Tab führt durch Später fortsetzen, Schritte, Felder und Aktionen. Eingabe im Feld sendet den Schritt ab. Escape speichert den Entwurf in Dialog und Seitenleiste und schließt ohne Rückfrage (close mit Grund escape). |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `name` | Zeichenfolge | leer | — | Schlüssel für current, Ereignisse und value. Standard ist eine positionsabhängige Bezeichnung wie step-1 oder step-2. |
| `label` | Zeichenfolge | leer | — | Kurzname in der Fortschrittsanzeige, etwa „Adresse des Verwaltungsbereichs“. |
| `heading` | Zeichenfolge | leer | — | Überschrift über dem Schrittinhalt. Standard ist label. |
| `description` | Zeichenfolge | leer | — | Ein bis zwei Sätze unter der Überschrift zum Zweck des Schritts. |
| `type` | Zeichenfolge | `info` | `info`, `form`, `action`, `review`, `result` | info zeigt Inhalte (Weiter), form prüft Felder und speichert den Schritt (Weiter), action startet die Arbeit (Ausführen, dann Weiter bei Erfolg oder Erneut versuchen bei Fehler), review fasst Änderungen mit Bearbeitungslinks zusammen (Übernehmen), result zeigt das Ergebnis (Fertig). |
| `optional` | boolesch | nein | — | Zeigt Überspringen an und kündigt übersprungene Schritte als solche an. |
| `href` | Zeichenfolge | leer | — | Schritt-URL im Modus pages für Zurück und die Fortschrittsanzeige. |
| `action-text` | Zeichenfolge | leer | — | Eigene Bezeichnung der Primäraktion, etwa „Zertifikat ausstellen“ oder „Importieren“. Standard folgt dem Typ. Erneut versuchen und spätere Navigation behalten ihre Bezeichnungen. |
| `message` | Zeichenfolge | leer | — | Ergebnis in einem Satz. sf-alert zeigt Erfolg bei done, Fehler bei error. Bei running erscheint der Text neben dem Indikator. |
| `state` | Zeichenfolge | leer | Leer, `done`, `skipped`, `running`, `error` | Leer bedeutet unbegonnen. Die Anwendung setzt done, skipped, running oder error. Im Modus inline oder modal setzt der Assistent beim Weitergehen done und skipped. |

##### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

#### Methoden

Der Schritt hat keine öffentlichen Methoden.

#### Ereignisse

Der Schritt sendet keine eigenen Ereignisse. Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

#### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-wizard-step>`, Vertrag `smart.wizard-step`, Version `1.0.8` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Die Komponente setzt ihren Namen selbst und hat keine eigene Screenreader-Rolle. Tastatur: Tab. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard-step` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard-step` |

## Siehe auch

- [Schrittanzeige](/de/smart/navigation/steps/)
- [Aufgabenfortschritt](/de/smart/feedback/progress-run/)
- [Modaler Dialog](/de/smart/overlays/modal/)
