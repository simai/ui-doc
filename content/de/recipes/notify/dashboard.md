---
title: "Übersicht mit Kacheln"
description: "Die Einstiegsseite im Adminbereich zeigt zunächst, was Aufmerksamkeit braucht, danach drei bis vier Kennzahlen mit Vergleichswerten und die letzten Ereignisse."
---

# Übersicht mit Kacheln

Die Startseite eines Bereichs oder des gesamten Adminbereichs beantwortet zwei Fragen: Ist etwas schiefgelaufen, und wie läuft der Betrieb? Oben steht die Liste der Aufgaben, die Aufmerksamkeit erfordern. Fehlen solche Aufgaben, bleibt der Bereich ausgeblendet. Darunter stehen drei bis vier Kennzahlen mit dem Vergleich zum vorherigen Zeitraum. Eine Kachel bekommt nur dann eine Warnfarbe, wenn ein Grenzwert überschritten wird. Es folgen die letzten Ereignisse.

## Beispiel

Klicken Sie auf „Verlängern“. Der Hinweis verschwindet aus der Liste. Die Kacheln und „Sicherungen öffnen“ führen zu ihren Berichten. Das Beispiel protokolliert die Navigation.

:::example {id="recipes/dashboard/overview" label="Shop-Übersicht" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## Wann einsetzen?

- Ein Bereich, den Nutzer täglich aufrufen, um den Zustand zu prüfen.
- Es lassen sich höchstens vier wichtige Kennzahlen in einer Reihe sinnvoll überblicken.

Wenn Nutzer auch eine erfolgreiche Prüfung sehen sollen, setzen Sie `empty="line"`. Gibt es keine Probleme, zeigt die Liste eine dezente Zeile „Alles in Ordnung“.

Für den Vergleich vieler Kennzahlen über einen Zeitraum eignen sich Tabellen oder Diagramme. Angaben zu einem einzelnen Datensatz gehören in die [Datensatzkarte](/de/recipes/edit/record-card/).

## Zustände

Beim Laden behalten die Kacheln ihren Platz. Zeigen Sie Null als Zahl an, damit die Kachel nicht wie ein Fehler aussieht. Ohne Probleme nimmt „Handlungsbedarf“ keinen Platz ein. Scheitert das Laden der Übersicht, genügt eine gemeinsame Meldung für die Seite.

:::example {id="recipes/dashboard/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone stehen zwei Kacheln pro Reihe. „Handlungsbedarf“ steht darüber, die Ereignisse darunter. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/dashboard/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Die Übersicht im Adminbereich verwendet kompakte Dichte. `data-sf-density="compact"` verkleinert Kacheln, Kennzahlen und Ereigniszeilen um eine Stufe.

:::example {id="recipes/dashboard/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Überschrift | [Seitenüberschrift](/de/smart/composite/page-header/) | `heading="Übersicht"` und Pfad zum angezeigten Bereich |
| Probleme | [Handlungsbedarf](/de/smart/feedback/list-attention/) | Direkt auf der Seite platzieren. Die leere Liste benötigt keinen Platz. Jedes Problem erhält `status`, `title` und genau eine `action`. |
| Kennzahlen | [Kennzahlenkachel](/de/smart/content/tile-metric/) | In `div.sf-tile-metric-grid`. `--sf-tile-metric-min-width` definiert die Spaltenbreite, hier `var(--sf-f6)`, damit vier Kacheln in zwei Reihen mit je zwei stehen. `previous` und `period-text` beschreiben den Vergleich, `max`, `warning-at` und `error-at` den Grenzwert, `href` verlinkt den Bericht. |
| Ereignisse | [Zeitachse](/de/smart/content/list-timeline/) in [Karte](/de/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## Barrierefreiheit

- Die Kachel verlinkt den Detailbereich. Ihr zugänglicher Name enthält die Bezeichnung, die Zahl und den Vergleich, etwa „Bestellungen, 214, 9 % weniger als letzte Woche“.
- Die Richtung der Veränderung steht in Worten zusätzlich zur Farbe und zum Pfeil.
- „Handlungsbedarf“ ist eine benannte Liste. Die Schaltfläche jeder Zeile benennt die Aktion.
- Die Tastaturreihenfolge führt von „Handlungsbedarf“ über die Kacheln zu den Ereignissen.

## Umsetzung

:::example {id="recipes/dashboard/do-dont" label="Umsetzung"}
:::

- **Farbe signalisiert eine Abweichung.** Die Kachel wechselt die Farbe automatisch, wenn eine Kennzahl den Grenzwert überschreitet (`warning-at`, `error-at`). Bleibt jede Kachel grün, geht dieses Signal unter.
- **Kennzahlen brauchen einen Vergleich.** „214 Bestellungen“ sagt wenig. „214, 9 % weniger als letzte Woche“ ordnet den Wert ein. Wenn Wachstum unerwünscht ist, etwa bei Last, Fehlern oder Warteschlangen, verwenden Sie `better="down"`.
- **Probleme gehören in eine Liste.** Zeigen Sie zwei oder drei Probleme unter „Handlungsbedarf“ und beginnen Sie mit dem wichtigsten. Mehrere farbige Leisten würden bei jeder neuen Meldung die ganze Seite verschieben.
- **Höchstens vier Kacheln pro Reihe.** Weitere Kennzahlen gehören in den Bericht.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Übersicht mit Kacheln“, Release ui-1ed6b6c9a040.
Regeln:
1. Reihenfolge: sf-header-page, sf-list-attention, Kachelreihe und letzte Ereignisse.
2. sf-list-attention — direkt auf die Seite. Ohne Probleme wird sie ausgeblendet. Für jedes Problem status (error, warning, info), title, genau eine action: {label, href} oder {label, event}.
3. Kacheln — sf-tile-metric in div.sf-tile-metric-grid, höchstens vier; --sf-tile-metric-min-width: var(--sf-f6), damit vier Kacheln gleichmäßig auf zwei Reihen verteilt werden. Jede Kachel hat previous und period-text; für Grenzwerte — max, warning-at, error-at. Unerwünschtes Wachstum — better="down". status manuell nur mit hint zum Problem. href — Bericht.
4. Ereignisse — sf-list-timeline size="1/2" density="compact" group="none" in section.sf-card mit h2 class="m-0 text-1 weight-medium".
5. Mehrere sf-alert oberhalb der Seite und einen grünen Status auf allen Kacheln vermeiden. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Übersicht"></sf-header-page>
    <sf-list-attention label="Handlungsbedarf">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "Sicherung nicht erstellt", "text": "Heute, 04:00 · Zu wenig Speicherplatz", "action": {"label": "Sicherungen öffnen", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="Besucher" value="12480" previous="11020" format="integer" period-text="gegenüber letzter Woche" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="Bestellungen" value="214" previous="236" format="integer" period-text="gegenüber letzter Woche" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="Umsatz" value="12840" previous="11900" format="currency-EUR" period-text="gegenüber letzter Woche" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="Speicher" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="Zu wenig Platz für Sicherungen" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">Letzte Ereignisse</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="Letzte Ereignisse">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "Neue Bestellung 1042", "text": "34,90 €"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## Siehe auch

- [Datensatzkarte](/de/recipes/edit/record-card/)
- [Benachrichtigungsliste](/de/recipes/notify/notifications/) für Ereignisse, die sich an den Nutzer richten
