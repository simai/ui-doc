---
title: "Status einer Bestellung oder eines Antrags"
description: "Etappen mit Terminen untereinander darstellen, Verzögerungen und Stornierungen oben erklären und den Änderungsverlauf darunter anzeigen."
---

# Status einer Bestellung oder eines Antrags

Kunden und Mitarbeiter sollen auf einen Blick sehen, in welcher Etappe ihre Bestellung oder ihr Antrag steht, wann vergangene Etappen abgeschlossen wurden und wann die nächste zu erwarten ist. Ein Hinweis erklärt Verzögerungen und Stornierungen. Der Änderungsverlauf zeigt darunter, wer was geändert hat. Die Etappen informieren über den Ablauf und sind nicht anklickbar.

## Beispiel

Wählen Sie einen Status, den der Server für die Bestellung meldet. Bei einer Verzögerung oder Stornierung erscheint oben ein Hinweis mit dem Grund. Bei einer Stornierung ist die betroffene Etappe als Fehler markiert, spätere Etappen sind gestrichelt.

:::example {id="recipes/order-status/overview" label="Bestellung Nr. 48.215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Drei bis sechs Etappen in fester Reihenfolge, deren Abschluss Nutzer abwarten | Dieses Rezept |
| Vergangene und erwartete Termine sind wichtig | Dieses Rezept mit Datum unter jeder Etappe |
| Nutzer gehen die Schritte selbst durch | [Bestellung aufgeben](/de/recipes/edit/checkout/) oder Assistent mit mehreren Schritten |
| Servervorgang mit messbarem Fortschritt | [Langer Vorgang](/de/smart/feedback/progress-run/) |
| Nur Ereignisse, keine festen Etappen | [Ereignisverlauf](/de/smart/content/list-timeline/) |

## Varianten

### Stornierte Bestellung

Abgeschlossene Etappen bleiben abgeschlossen. Die Etappe, in der die Bestellung storniert wurde, erhält einen Fehlerzustand und nennt den Grund in der Beschreibung. Spätere Etappen sind gestrichelt. Ein Hinweis darüber nennt den Stornierungsgrund und den weiteren Ablauf.

:::example {id="recipes/order-status/variants" label="Stornierte Bestellung" preview=sandbox}
:::

### Antrag in einer kompakten Karte

Wenn der Status nur ein Teil einer dichten Antragskarte ist, verwenden Sie kleinere Etappen mit Punkten als Markierungen.

:::example {id="recipes/order-status/variants-2" label="Urlaubsantrag" preview=sandbox}
:::

### Status in der Bestellliste

Die Bestellliste zeigt den Status als [Badge in dezenten Farben](/de/components/feedback/badges/). Acht Etappen nutzen vier Farben nach Bedeutung. Eine ausstehende Aktion erhält eine Warnfarbe, ein laufender Vorgang die Informationsfarbe, eine Zustellung die Erfolgsfarbe und eine Stornierung die Fehlerfarbe. Der Statustext vermittelt die Bedeutung auch ohne Farbe. Eine Produktkategorie erhält über `--sf-badge-background-color` eine eigene statische Palettenfarbe wie in [Badges in Palettenfarben](/de/components/feedback/badges/#farbe-aus-der-palette), getrennt von den Statusfarben.

| Etappe | Farbe |
|:---|:---|
| Zahlung ausstehend, Rücksendung | `warning` |
| Bezahlt, Wird zusammengestellt, An Versand übergeben, Unterwegs | `info` |
| Zugestellt | `success` |
| Storniert | `error` |

:::example {id="recipes/order-status/list-badges" label="Bestellliste"}
:::

## Zustände

:::example {id="recipes/order-status/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Etappen und Historie stehen untereinander. Die Etappen bleiben wie am Desktop in einer Spalte. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/order-status/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Bestellkarten im Adminbereich verwenden die kompakte Dichte. Setzen Sie `data-sf-density="compact"` am Wurzelelement, um Etappen und andere Teile gemeinsam zu verkleinern.

:::example {id="recipes/order-status/density" label="Dichte" preview=sandbox}
:::

## Texte

| Stelle | Geeignet | Ungeeignet |
|:---|:---|:---|
| Etappe | „An den Versanddienstleister übergeben“ | „SHIPPED“, „Status 3“ |
| Abschlussdatum | „12. November, 15:40“ | „12.11.2026 15:40:07“ |
| Voraussichtlicher Termin | „voraussichtlich am 15. November“ | „ETA 15.11“ |
| Verzögerung | „Lieferung verzögert sich bis zum 17. November. Das Lager des Versanddienstleisters ist ausgelastet.“ | „Verzögerungen möglich“ |
| Stornierung | „Bestellung am 12. November storniert“ mit „Die Erstattung erfolgt innerhalb von 3 Tagen auf die verwendete Karte.“ | „Bestellung annulliert“ |

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Etappen untereinander mit Datum | [Schritte](/de/smart/navigation/steps/) | `layout="column"`, `items[].text`, beim erwarteten Datum „voraussichtlich am …“ |
| Abgeschlossen, aktuell, ausstehend, Fehler und übersprungen | [Schritte](/de/smart/navigation/steps/) | `current`, `items[].state` mit `error` und `skipped` |
| Rein informative Etappen | [Schritte](/de/smart/navigation/steps/) | Ohne `navigation` |
| Etappen in kompakter Karte | [Schritte](/de/smart/navigation/steps/) | `marker="dot"` und `size="1/2"` |
| Änderungsverlauf mit Person, Änderung, Zeit, Vorher und Nachher | [Ereignisverlauf](/de/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` für lange Serien |
| Verzögerung oder Stornierung über den Etappen | [Hinweis](/de/smart/feedback/alert/) | `status="warning"` oder `"error"` mit Begründung in `supporting-text` |
| Status in Bestellliste und eigene Kategoriefarbe | [Badges](/de/components/feedback/badges/) | `sf-badge--tonal` und Statusklasse. Für Kategorien `--sf-badge-background-color: var(--sf-<farbton>-50--alfa-24)` |

## Barrierefreiheit

- Die Etappen bilden eine nummerierte Liste mit dem Namen „Bestellstatus“. Der aktuelle Schritt ist entsprechend markiert. Jede Etappe erhält einen Zustandstext wie „Abgeschlossen“, „Aktuell“, „Ausstehend“, „Fehler“ oder „Übersprungen“.
- Die informativen Etappen liegen außerhalb der Tab-Reihenfolge.
- Die Historie hat einen Listennamen. Der Screenreader liest Datumsangaben vollständig.
- Der Hinweis über den Etappen steht zuerst in der Lesereihenfolge und übernimmt den Fokus nicht.

## Umsetzung

- **Stornierungen oberhalb der Etappen erklären.** Der Hinweis nennt den Grund und beschreibt die Erstattung. Markieren Sie die Stornierungsetappe als Fehler.
- **Ausfallende Folgeetappen gestrichelt darstellen.** So unterscheiden sie sich von weiterhin erwarteten Etappen.
- **Aktionen zu einer Bestellung separat anbieten.** Die Etappen zeigen ihren Verlauf.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Status einer Bestellung oder eines Antrags“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Etappen mit sf-steps layout="column" ohne navigation anzeigen. items[].text enthält Abschlussdatum oder „voraussichtlich am <Datum>“.
2. current ist der Index der aktuellen Etappe. Wenn alle Etappen abgeschlossen sind, entspricht current der Anzahl der Etappen.
3. Bei Verzögerung items[current].state = 'error' setzen und darüber sf-alert status="warning" mit neuem Datum und Grund anzeigen.
4. Bei Stornierung die betroffene Etappe als state: 'error' markieren und den Grund in text angeben. Folgeetappen erhalten state: 'skipped'. Darüber sf-alert status="error" mit „Bestellung am <Datum> storniert“, Grund und Hinweis zur Erstattung anzeigen. Die vorhandenen Zustände verwenden.
5. In kompakten Karten marker="dot" und size="1/2" verwenden.
6. Historie mit sf-list-timeline und actor, time, title, text oder change {label, before, after} darstellen. Serien mit collapse einklappen.
7. In Bestelllisten sf-badge sf-badge--tonal mit passender Statusklasse nutzen: warning für ausstehende Aktionen, info für laufende Vorgänge, success für zugestellte und error für stornierte Bestellungen. Kategoriefarbe über --sf-badge-background-color: var(--sf-<farbton>-50--alfa-24) und --sf-badge-color: var(--sf-on-surface) setzen. Die Palette als Farbquelle verwenden. -->
<sf-alert status="error" heading="Bestellung am 12. November storniert"
  supporting-text="Die Ton-Teekanne war nicht auf Lager. Die Erstattung erfolgt innerhalb von 3 Tagen auf die verwendete Karte."></sf-alert>
<sf-steps layout="column" aria-label="Bestellstatus" current="1" items='[
  {"label":"Bestellung angenommen","text":"12. November, 10:14"},
  {"label":"Im Lager zusammengestellt","text":"Storniert: Artikel nicht vorrätig","state":"error"},
  {"label":"An den Versanddienstleister übergeben","state":"skipped"},
  {"label":"Zugestellt","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="Bestellhistorie" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## Einsatzorte

- Bestellkarte in einem Larena-Shop für Kunden und Verkaufsmitarbeiter.
- Anträge für Urlaub, Zutritt oder Beschaffung im Portal.

## Siehe auch

- [Bestellung aufgeben](/de/recipes/edit/checkout/)
- [Schritte](/de/smart/navigation/steps/) und [Ereignisverlauf](/de/smart/content/list-timeline/)
- [Die passende Meldung wählen](/de/recipes/notify/which-message/)
