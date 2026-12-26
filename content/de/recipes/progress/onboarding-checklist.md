---
title: "Erste Schritte"
description: "Eine Aufgabenliste für den Einstieg zeigt den Fortschritt als „3 von 5“. Aufgaben lassen sich in beliebiger Reihenfolge erledigen. Nach Abschluss zeigt die Liste eine Bestätigung und verschwindet."
---

# Erste Schritte

Nach einer Website-Installation, dem Einrichten von SIMAI Pro oder der Registrierung im Portal stehen mehrere Aufgaben an: Design wählen, Logo hinzufügen, Seite erstellen, Domain verbinden und Kollegen einladen. Nutzer bestimmen die Reihenfolge und können Aufgaben verschieben. Die Liste zeigt bereits erledigte Aufgaben und den Gesamtfortschritt. Jede Zeile öffnet die zugehörige Aufgabe. Nach der letzten erscheint „Alles erledigt“. Beim nächsten Aufruf bleibt die Liste ausgeblendet.

## Beispiel

Wählen Sie eine offene Aufgabe, um sie im Beispiel sofort als erledigt zu markieren. Im Produkt öffnet die Zeile die Aufgabe und der Server setzt die Markierung erst nach Abschluss. Der Balken und „N von M“ werden aktualisiert. Nach der letzten Aufgabe erscheint „Alles erledigt“.

:::example {id="recipes/onboarding-checklist/overview" label="Erste Schritte" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Mehrere Einstiegsaufgaben in freier Reihenfolge | Karte mit [Liste](/de/smart/content/list/), „N von M“ und [Fortschrittsbalken](/de/smart/feedback/progress-bar/) |
| Eine Aufgabe führt in einen leeren Bereich | Ein Leerzustand für den ersten Aufruf mit einer Hauptaktion, siehe [Leerzustand](/de/recipes/progress/empty-state/) |
| Alle Aufgaben abgeschlossen | „Alles erledigt“ und „Liste ausblenden“ nach Abschluss anzeigen. Beim nächsten Aufruf entfällt die Liste |

In diesen Fällen eignen sich andere Komponenten:

- [Schritte](/de/smart/navigation/steps/) für eine feste Reihenfolge, etwa Installation oder Checkout.
- [Langer Vorgang](/de/recipes/progress/long-job/) für eine Tätigkeit auf dem Server.
- Ein [Hinweis](/de/smart/feedback/alert/) für eine einzelne Stelle auf der Seite.

## Zustände

:::example {id="recipes/onboarding-checklist/states" label="Zustände" preview=sandbox}
:::

Die Aufgabenliste richtet sich an Administratoren der Website. Für Redakteure und Gäste entfällt die Karte. Wenn eine Aufgabe in einen gesperrten Bereich führt, erklärt der Zielbereich die fehlende Berechtigung.

## Auf dem Smartphone

Die Karte füllt die Breite aus. „3 von 5“ bleibt rechts neben der Überschrift und der Balken steht unter der Erklärung. Lange Aufgabennamen brechen vollständig um. „Liste ausblenden“ steht rechts unter der Liste. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/onboarding-checklist/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich und in SIMAI Pro verwendet die Liste kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Zeilen, Text und Balken um eine Stufe. Links sehen Sie die Standarddichte, rechts die kompakte Dichte.

:::example {id="recipes/onboarding-checklist/density" label="Dichte" preview=sandbox}
:::

## Texte

| Stelle | Geeignet | Ungeeignet |
|:---|:---|:---|
| Überschrift | „Erste Schritte“, „Wo fange ich an?“ | „Onboarding“, „Einrichtungsassistent“ |
| Aufgabe | Verb und Gegenstand, etwa „Logo hinzufügen“ oder „Domain verbinden“ | „Logo“ oder „Domain“, ohne Beschreibung der Aktion |
| Zweite Zeile | Dauer wie „2 Minuten“ oder „Erledigt“ | „Nicht erledigt“, „Pflicht!“ |
| Fortschritt | „3 von 5“ | „60 %“ |
| Abschluss | „Alles erledigt. Ihre Website ist einsatzbereit“ | „Glückwunsch! Sie haben 100 % des Onboardings abgeschlossen“ |
| Ausblenden | „Liste ausblenden“ und „Hilfe → Erste Schritte“ zum erneuten Einblenden | „Nicht mehr anzeigen“ ohne Möglichkeit zum Einblenden |

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Überschrift und „3 von 5“ | Seiten-Markup | Überschrift auf Kartenebene. Die Zahl ist dezent und vor dem Screenreader verborgen. Der Balken gibt sie aus |
| Kurze Erklärung | Text | „Ihre Website ist nach diesen fünf Aufgaben einsatzbereit. Die Reihenfolge ist frei.“ |
| Gesamtfortschritt | [Fortschrittsbalken](/de/smart/feedback/progress-bar/) | `value` ist erledigt ÷ gesamt × 100. Außerdem `value-text="3 von 5 Aufgaben"`, `label` und bei Abschluss `status="success"` |
| Aufgaben | [Liste](/de/smart/content/list/) | Zeilen aus `text`, `supporting` und `icon`. Erledigt mit `check_circle` und „Erledigt“, offen mit `radio_button_unchecked` und Dauer. `sf-list-open` öffnet die Aufgabe |
| Ausblenden | [Schaltfläche](/de/smart/actions/buttons/) | „Liste ausblenden“ mit `appearance="ghost"` und `scheme="on-surface"` jederzeit anbieten |
| Leerer Zielbereich | [Leerzustand](/de/smart/feedback/empty-state/) | `kind="first-use"`, Bereichssymbol in `icon` und eine Aktion wie „Domain verbinden“ |

Ein Symbol und ein Text kennzeichnen erledigte Aufgaben. Beide sind auch ohne Statusfarbe verständlich.

## Barrierefreiheit

- Verwenden Sie für die Karte eine echte Überschrift „Erste Schritte“. `aria-labelledby` benennt den Bereich damit.
- Der Fortschrittsbalken trägt den Namen „Erste Schritte“ und bietet Werte wie „3 von 5 Aufgaben“. Die sichtbare Zahl neben der Überschrift ist für den Screenreader verborgen, damit er sie nur einmal vorliest.
- Der Screenreader liest Aufgabennamen und zweite Zeile, etwa „Erledigt“ oder „2 Minuten“.
- `role="status"` meldet Markierungen und Abschluss, etwa „Erledigt: Logo hinzufügen. 4 von 5“ und „Alles erledigt“.
- Tab führt zur Liste. Pfeiltasten wechseln die Zeilen, Enter öffnet eine Aufgabe. Danach folgt „Liste ausblenden“. Nach dem Ausblenden wechselt der Fokus zum Hinweis, wie die Liste wieder angezeigt wird.
- Der Balken wird erst bei „Alles erledigt“ grün.

## Umsetzung

:::example {id="recipes/onboarding-checklist/do-dont" label="Umsetzung"}
:::

- **Freie Reihenfolge als Aufgabenliste darstellen.** Markierungen zeigen, was erledigt ist. Eine Schrittfolge würde vorgeben, dass die Domain erst nach dem Logo verbunden werden darf.
- **Aufgaben zählen.** „3 von 5“ macht die Anzahl der offenen Aufgaben unmittelbar sichtbar.
- **Abschluss einmal zeigen.** „Alles erledigt“ erscheint nach der letzten Aufgabe. Beim nächsten Aufruf entfällt die Karte.
- **Ausblenden und Einblenden ermöglichen.** „Liste ausblenden“ bleibt verfügbar. Die Hilfe bietet Zugang zur Liste.

## Vorlage für KI-Agenten

Kopieren Sie den gesamten Block mit Karten-Markup und Umsetzungsregeln.

```html
<!-- Rezept „Erste Schritte“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Aufgaben in beliebiger Reihenfolge in einer Karte mit sf-list und sf-progress-bar darstellen. sf-steps bleibt für feste Schrittfolgen.
2. Neben der Kartenüberschrift „N von M“ in dezenter Farbe mit aria-hidden="true" anzeigen. Der Balken liefert den zugänglichen Wert.
3. sf-progress-bar: value = erledigt ÷ gesamt × 100, value-text „N von M Aufgaben“, label ist der Kartenname. Bei Abschluss status="success" setzen.
4. sf-list: text mit Verb und Gegenstand, bei erledigten Aufgaben icon check_circle und supporting „Erledigt“, bei offenen icon radio_button_unchecked und supporting mit der Dauer. Die vorhandenen Zeilenzustände reichen aus.
5. sf-list-open öffnet die Aufgabe. Nach ihrer Erledigung setzt der Server die Markierung.
6. Ergebnis über role="status" melden, etwa „Erledigt: Logo hinzufügen. 4 von 5“.
7. Nach der letzten Aufgabe „Alles erledigt“ anzeigen und beim nächsten Aufruf die Karte weglassen. „Liste ausblenden“ als sf-button appearance="ghost" scheme="on-surface" anbieten. In der Hilfe kann die Liste wieder eingeblendet werden.
8. Ein leerer Zielbereich zeigt sf-empty-state kind="first-use" mit einer Aktion. Im Adminbereich data-sf-density="compact" setzen. -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">Erste Schritte</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 von 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">Ihre Website ist nach diesen fünf Aufgaben einsatzbereit. Die Reihenfolge ist frei.</p>
  <sf-progress-bar value="60" label="Erste Schritte" value-text="3 von 5 Aufgaben"></sf-progress-bar>
  <sf-list id="start-list" label="Aufgaben für den Einstieg"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="Liste ausblenden"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: 'Design auswählen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'logo', text: 'Logo hinzufügen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'page', text: 'Erste Seite erstellen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'domain', text: 'Domain verbinden', supporting: '5 Minuten', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Kollegen einladen', supporting: '1 Minute', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Erster Start einer Website |
| SIMAI Pro | Einstieg |
| Portal simai.io | „Wo fange ich an?“ |

## Siehe auch

- [Liste](/de/smart/content/list/) zu Zeilen, Symbolen und zweiter Textzeile
- [Fortschrittsbalken](/de/smart/feedback/progress-bar/) zu Wert und Textwert
- [Leerzustand und erste Aktion](/de/recipes/progress/empty-state/) zum leeren Zielbereich
- [Langer Vorgang](/de/recipes/progress/long-job/) für serverseitige Aufgaben
