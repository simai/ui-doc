---
title: "Langer Vorgang"
description: "Fortschritt, Restzeit, Pause und Abbruch bei Import, Sicherung, Website-Erstellung oder Build anzeigen und das Ergebnis mit Fehlern und Bericht ausgeben."
---

# Langer Vorgang

Artikelimporte, Sicherungen, Website-Erstellung, Dokumentations-Builds und Mailings laufen auf dem Server und können Minuten oder Stunden dauern. Nutzer sehen, dass der Vorgang läuft, und erhalten eine Schätzung der Restzeit. Sie können die Seite verlassen und später zurückkehren oder den Vorgang pausieren, wenn der Server das erlaubt. Beim Abschluss zeigt die Oberfläche das tatsächliche Ergebnis und bei Problemen die ersten Fehler und den vollständigen Bericht.

## Beispiel

Wählen Sie einen Zustand. Die Schaltflächen simulieren die Antwort eines Servers. „Pausieren“ hält den Vorgang an. „Minimieren“ verschiebt die Anzeige in ein Panel am Bildschirmrand. „Abbrechen“ beendet den Vorgang.

:::example {id="recipes/long-job/overview" label="Artikelimport" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Servervorgang von Sekunden bis Stunden mit Schritten oder „N von M“ | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) auf der Seite des Vorgangs |
| Nutzer verlassen die Seite, der Vorgang läuft weiter | „Minimieren“ verlagert den Fortschritt in ein Panel am Bildschirmrand mit `look="notice"`. Beim Abschluss nennt eine Meldung den Vorgang |
| Mehrere Vorgänge in einer Tabelle, etwa Sicherungen oder Mailings | `look="row"` in der Zelle mit schmalem Balken und „62 % · 3 Min.“ |
| Wartung oder Aktualisierung betrifft das ganze Produkt | Zusätzlich eine [Hinweisleiste über der Kopfzeile](/de/smart/feedback/alert-bar/) mit „Details“ |
| Arbeitsumfang noch unbekannt | Derselbe Balken ohne `total`. Sobald der Umfang bekannt ist, füllt sich der Balken entsprechend |

In diesen Fällen eignen sich andere Darstellungen:

- [Dateiupload mit Fortschrittsanzeige](/de/recipes/progress/file-upload-progress/), wenn der Fortschritt je Datei bekannt ist.
- [Schritte](/de/smart/navigation/steps/), wenn Nutzer eine feste Reihenfolge durchlaufen.
- [Erste Schritte](/de/recipes/progress/onboarding-checklist/), wenn Aufgaben in beliebiger Reihenfolge möglich sind.
- „In Vorbereitung“ als [Leerzustand](/de/recipes/progress/empty-state/), wenn das Ergebnis in wenigen Minuten vorliegt und keine Zwischenschritte sichtbar sind.
- `loading` an einer Schaltfläche für Aktionen von einer bis drei Sekunden.

Halten Sie die Seite bedienbar und zeigen Sie „N von M“ zusammen mit dem Prozentwert. Die Karte enthält bereits den Status.

## Zustände

Der Server rendert die Karte sofort mit Schritten und Schaltflächen. Dieselbe Komponente zeigt jeden Zustand und behält ihre Höhe. Ein zusätzlicher Platzhalter ist entbehrlich.

:::example {id="recipes/long-job/states" label="Zustände" preview=sandbox}
:::

Bei fehlender Verbindung erreichen „Pausieren“ und „Abbrechen“ den Server nicht. Der letzte bekannte Fortschritt bleibt sichtbar. Ein Hinweis darüber erklärt, was zu prüfen ist.

## Auf dem Smartphone

Die Karte füllt ihre Spalte. Schaltflächen stehen bei wenig Platz in einer Zeile unter dem Fortschritt. Das Eckpanel erscheint am unteren Rand und nimmt fast die gesamte Breite ein. Dateinamen bleiben als Einheiten erkennbar und umbrechen zwischen Namen. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/long-job/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich reduziert `data-sf-density="compact"` am Wurzelelement Schrift, Zeilenhöhe und Abstände um eine Stufe. Links steht die Standarddichte, rechts die kompakte Dichte derselben Komponente.

:::example {id="recipes/long-job/density" label="Dichte" preview=sandbox}
:::

## Texte

| Stelle | Geeignet | Ungeeignet |
|:---|:---|:---|
| Überschrift | Vorgang und Gegenstand, etwa „Artikelimport aus ‚Preisliste_November.xlsx‘“ oder „Sicherung von shop.test“ | „Vorgang“, „Aufgabe Nr. 4812“, „Bitte warten“ |
| Fortschritt | „4.812 von 12.000 Artikeln · 40 %“, „noch ca. 6 Min.“ | Nur „40 %“ oder „noch 5 Min. 47 Sek.“ |
| Ergebnis mit Fehlern | „18 Zeilen konnten nicht importiert werden. Korrigieren Sie die Zeilen und wiederholen Sie den Import dafür.“ | „Erfolgreich abgeschlossen“ trotz Fehlern |
| Fehlgeschlagen | Begründung und Folgeschritt, etwa „Nicht genug Speicherplatz. Geben Sie 2 GB frei und versuchen Sie es erneut.“ | „Fehler 500“ oder „Etwas ist schiefgelaufen“ |
| Abschlussmeldung | „Artikelimport mit Fehlern abgeschlossen“ | „Fertig“ |

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Überschrift und Zusatz | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) | `label` benennt den Vorgang, `caption` nennt Ort und Zeit, `heading-level` steuert die Überschriftenebene |
| Balken, „N von M · %“ und Restzeit | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) | `value`, `total`, `unit` mit Formen getrennt durch `\|`, `remaining` in Millisekunden oder Berechnung aus der Geschwindigkeit |
| Zähler in einer Zeile | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) | `counters` mit `{id, label, value, status, zero}` |
| Schritte und Schrittprotokoll | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) | `steps`, Methode `step({id, state, value})`, Protokoll über `chunk({text, step})` |
| Pausieren, abbrechen, minimieren | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) | `pausable` bei serverseitig unterstützter Pause, dazu `cancelable` und `minimizable` |
| Ergebnis, erste Fehler und Bericht | [Vorgangsfortschritt](/de/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable` und `hideable`. Ereignis `sf-progress-run-report` |
| Panel am Bildschirmrand | Seitenlayout | `look="notice"` in einem Container am Bildschirmrand. „Minimieren“ und „Erweitern“ wechseln die Darstellung |
| Abschlussmeldung | [`SF.notify`](/de/guide/functions/actions/notify/) | `status` je Ergebnis. Eine Erfolgsmeldung blendet sich automatisch aus. Warnungen und Fehler bleiben bis zum Schließen sichtbar |

Die Seite legt Position und Schatten des Panels fest und ordnet mehrere laufende Vorgänge an.

## Barrierefreiheit

- Die Karte ist ein Bereich mit Namen aus `label`. `heading-level` bestimmt die semantische Überschrift.
- Der Fortschrittsbalken trägt den Namen des Vorgangs. Bei einer Pause hört der Screenreader „Pausiert“. Wenn der Umfang unbekannt ist, gibt es keinen numerischen Wert.
- Die Seite meldet Änderungen wie Pause, Erfolg, Abschluss mit Fehlern oder Fehlschlag über einen Bereich mit `role="status"`. Einzelne Prozentänderungen brauchen keine Ansage.
- Das Schrittprotokoll wird bei Bedarf gelesen und löst keine automatische Ansage aus.
- Die Tastaturreihenfolge führt von der Überschrift über „Pausieren“, „Abbrechen“ und „Minimieren“ zur Ausgabe. Nach dem Minimieren setzt die Seite den Fokus auf „Erweitern“ im Panel.
- Der Zustand ist als Text lesbar. Ein Ergebnis mit Fehlern ist eine Warnung. Grün zeigt einen fehlerfreien Abschluss.

## Umsetzung

:::example {id="recipes/long-job/do-dont" label="Umsetzung"}
:::

- **Fehler im Ergebnis nennen.** Ein Abschluss mit Fehlern zeigt Anzahl, erste Fehler und „Fehlgeschlagene wiederholen“.
- **Pause nur bei serverseitiger Unterstützung anbieten.** Eine sichtbare Schaltfläche „Pausieren“ muss den laufenden Vorgang tatsächlich anhalten.
- **Weiterarbeit ermöglichen.** Nutzer können den Vorgang minimieren, die Seite verlassen und zurückkehren.

## Vorlage für KI-Agenten

Kopieren Sie den gesamten Block mit Markup und Regeln für die Fortschrittsanzeige.

```html
<!-- Rezept „Langer Vorgang“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Einen Servervorgang mit sf-progress-run auf der zugehörigen Seite anzeigen. label benennt den Vorgang und caption nennt Ort und Zeit.
2. value und total in Arbeitseinheiten, unit mit Formen getrennt durch „|“, remaining in Millisekunden oder aus der Geschwindigkeit berechnen. Bis der Umfang feststeht, total weglassen. Danach denselben Balken füllen.
3. steps mit {id, title, state waiting|running|done|failed|skipped} setzen. Einen Schritt mit step({id, state, value}) aktualisieren.
4. pausable nur bei tatsächlicher Server-Pause. cancelable und minimizable je nach Funktion. Die Ereignisse sf-progress-run-pause/-resume/-cancel fordern Aktionen an, die Seite setzt run-state nach der Serverantwort.
5. run-state done|partial|failed|cancelled. Bei Abschluss mit Fehlern partial mit errors (erste 5), errors-total und retryable verwenden.
6. „Minimieren“ (sf-progress-run-minimize) wechselt zu look="notice" im eigenen Eckpanel, „Erweitern“ (sf-progress-run-expand) zurück. Das Panel gehört zum Seitenlayout.
7. Wenn Nutzer die Seite verlassen haben, SF.notify zum Abschluss mit dem Namen des Vorgangs anzeigen. Erfolg blendet sich automatisch aus, Warnungen und Fehler bleiben bis zum Schließen sichtbar.
8. Zustandsänderungen über role="status" melden. Im Adminbereich data-sf-density="compact" setzen. -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="Artikelimport aus „Preisliste_November.xlsx“" caption="Katalog „Elektronik“ · gestartet um 14:02 Uhr"
    value="4812" total="12000" unit="Artikel" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "Einlesen der Datei", "state": "done", "duration": 8200},
        {"id": "write", "title": "Speichern der Artikel", "state": "running"},
        {"id": "images", "title": "Bilder", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "Hinzugefügt", "value": 3610},
        {"id": "updated", "label": "Aktualisiert", "value": 1202},
        {"id": "errors", "label": "{n} Fehler", "value": 0, "status": "error", "zero": "Keine Fehler"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = 'Import pausiert'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // Die Seite verschiebt die Komponente in ihr Eckpanel.
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Artikelimport, Sicherungen und Aktualisierungen |
| Docara | Dokumentations-Build |
| SIMAI Pro Mail | Mailing |
| Server-Verwaltung | Website erstellen |

## Hinweise

Das Eckpanel gehört zum Seitenlayout und wird im jeweiligen Produkt positioniert.

## Siehe auch

- [Vorgangsfortschritt](/de/smart/feedback/progress-run/) zu Komponentenoptionen
- [Dateiupload mit Fortschrittsanzeige](/de/recipes/progress/file-upload-progress/) für Uploads
- [Erste Schritte](/de/recipes/progress/onboarding-checklist/) für Aufgaben in beliebiger Reihenfolge
- [Hinweisleiste über der Kopfzeile](/de/smart/feedback/alert-bar/) für produktweite Arbeiten
