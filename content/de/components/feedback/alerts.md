---
title: "Hinweise"
description: "Heben Sie Hinweise, Warnungen, Fehler oder Bestätigungen direkt auf der Seite hervor."
profile: reference
---

# Hinweise

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

Eine Benachrichtigung steht im Seitenfluss und beschreibt den Zustand der Seite oder eines Abschnitts: Hinweis, Warnung, Fehler oder Bestätigung. Für den Zustand des gesamten Produkts eignet sich die [Benachrichtigungsleiste](/de/smart/feedback/alert-bar/), für eine kurze Rückmeldung nach einer Aktion eine [Toast-Meldung](/de/components/feedback/toast/) und für eine Frage mit Auswahl ein [Bestätigungsdialog](/de/smart/actions/confirm/).

## Beispiel

:::example {id="components/alerts/basic" label="Informationsmeldung"}
:::

## HTML-Struktur

`sf-alert` enthält das Symbol `sf-icon` und `sf-alert-wrap`. Darin befindet sich `sf-alert-content` mit `sf-alert-text` und `sf-alert-supporting-text`.

- Wenden Sie eine Statusklasse und eine Erscheinungsklasse auf den `sf-alert`-Block an.
- Verwenden Sie `sf-alert-text` für die Überschrift und `sf-alert-supporting-text` für die Erklärung. Beide verwenden die gleiche Schriftgröße. Die Überschrift verwendet ein mittleres Gewicht.
- Das optionale Symbol ist dekorativ. Geben Sie es `aria-hidden="true"`.
- Legen Sie die Aktionstasten in `sf-alert-buttons` innerhalb `sf-alert-wrap`. Machen Sie die Schließen-Taste das letzte Kind des Blocks.

## Varianten

### Status

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [Klassenreferenz](#css-klassen)

Status setzt die Farben Füllung, Rand, Text und Symbol. Der Framework teilt fünf Statusstufen: `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning` und `sf-alert--error`. Verwenden Sie `neutral` für einen gewöhnlichen Tipp. Wählen Sie die anderen Statusstufen entsprechend dem, was die Nachricht bedeutet.

:::example {id="components/alerts/overview" label="Benachrichtigungszustände"}
:::

### Darstellung

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [Klassenreferenz](#css-klassen)

Verwenden Sie `sf-alert--default` für eine prominente eigenständige Nachricht mit Füllung und Rand. Verwenden Sie `sf-alert--outlined` für eine ruhigere, nur Rand-Nachricht auf der Seite. Verwenden Sie `sf-alert--flat` für eine gefüllte Nachricht innerhalb einer Oberfläche, deren Container die Grenze liefert. Halten Sie das Aussehen konsistent innerhalb eines bestimmten Workflows.

:::example {id="components/alerts/appearance" label="Benachrichtigungsvarianten"}
:::

### Aktionen

Die erste Aktionsschaltfläche verwendet die graue, getönte Variante `sf-button--tonal sf-button--on-surface` in Größe `1` mit `sf-button--height-low`. Die zweite verwendet `sf-button--ghost sf-button--on-surface` in derselben Höhe. Die Farbe der Schaltflächen bleibt für alle Meldungsstatus gleich. Die Schließschaltfläche `sf-icon-button--close` erhält ebenfalls die niedrige Höhe und `sf-close--size-1`. Das Kreuz misst 16 px (mobil 14 px) und hat die Textfarbe des Farbschemas mit 64 % Deckkraft, also Schwarz im hellen und Weiß im dunklen Modus. Beim Überfahren übernimmt es die Textfarbe der Meldung.

Wenn die Warnung groß genug ist, sitzen die Tasten neben dem Text: eine Taste bei 36rem (576 px) oder breiter, zwei bei 48rem (768 px) oder breiter. Bei schmaleren Warnungen bewegen sie sich unter dem Text. Verwenden Sie `sf-alert--actions-under`, um sie unten an jeder Breite zu halten, besonders für lange Nachrichten. In diesem Layout, der Platz unter der letzten Taste entspricht dem Raum über dem Status-Symbol.

:::example {id="components/alerts/actions-layout" label="Anordnung der Schaltflächen"}
:::

### Erläuterung vor der Aktion

Um eine bevorstehende Aktion zu erklären, verwenden Sie `sf-alert--info sf-alert--outlined` nur mit einer Grenze, keine Schließen-Schaltfläche und keine Aktionen. Ein Inline-Link ist für Hilfe reserviert ( .Erfahren Sie mehr) und nimmt die Alarmfarbe des Textes. Setzen Sie andere Aktionen in `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="Erläuterung vor der Aktion"}
:::

### Bestandteile

Nur die Überschrift ist erforderlich. Fügen Sie unterstützenden Text, ein Symbol, Aktionstasten und eine Schaltfläche schließen, wie erforderlich. Das Symbol nimmt die Statusfarbe automatisch, oder die sekundäre Textfarbe für `neutral`. Alerts verwenden die Basistextgröße und haben keine Größenvarianten.

:::example {id="components/alerts/composition" label="Bestandteile der Benachrichtigung"}
:::

## Barrierefreiheit

- Verwenden Sie `role="status"` für Routinenachrichten und `role="alert"` für dringende Fehler. Eine Nachricht, die bei der Erstladung vorhanden ist, braucht keine Live-Region-Rolle.
- Übertragen Sie die Bedeutung im Text. Farbe und das Symbol verstärken es.
- Die Schließen-Schaltfläche benötigt einen zugänglichen Namen: `aria-label="Benachrichtigung schließen"`.
- Wenn der Fokus beim Schließen innerhalb eines Benachrichtigungselements war, wird der Fokus auf den nächsten sinnvollen Element übertragen: der Komponente wird der Block zusammen mit dem Fokus entfernt.

## JavaScript

Das Komponenten-Skript verarbeitet Klicks in `.sf-alert`:

| Attribut der Schaltfläche | Was passiert? |
|:---|:---|
| `data-action="Wert"` | Der Block sendet `sf-alert-action` und der Alarm bleibt am Ort. |
| `data-close` | Der Block versendet `sf-alert-close` und wird dann entfernt. |

Die Schaltfläche „Herunterladen“ im Beispiel gibt den Auswahlstatus an und lässt die Benachrichtigung bestehen; die Schaltfläche mit dem Kreuz entfernt sie; nach Schließen des Beispiels kann die Benachrichtigung wiederhergestellt werden.

Beide Ereignisse blasen. Das `detail` Objekt für `sf-alert-action` enthält `action` (der Attributwert), `alert` und `trigger`. Für `sf-alert-close` enthält es `alert` und `trigger`. Disabled Buttons (`disabled` oder `aria-disabled="true"`) Versand weder Ereignis. Während des Entfernens erhält der Block die Klasse `closing` und blendet mit Bewegungstoken aus. Mit aktiviertem System reduzierter Bewegungspräferenz verschwindet er sofort.

:::example {id="components/alerts/actions" label="Benachrichtigung mit der Schaltfläche „Herunterladen“" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

Abonnement auf Aktion:

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-alert` |
| Bestandteile | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| Modifikatoren | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-alert`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-alert-background-color` | Alarm-Füllfarbe. | `var(--sf-surface-container)` (abhängig von Darstellung und Status) |
| `--sf-alert-border-color` | Farbe des Rahmens | `var(--sf-outline)` (abhängig von Darstellung und Status) |
| `--sf-alert-color` | Farbe des Textes | `var(--sf-on-surface)` (abhängig von Darstellung und Status) |
| `--sf-alert-border-width` | Rahmenbreite an allen Seiten. | `var(--sf-px)` |
| `--sf-alert-radius` | Eckenradius. | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | Innenabstand vor und nach dem Inhalt entlang der Inline-Achse. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | Padding über und unter dem Inhalt. Die erste Linie passt in die Höhe einer Low-Height-Regelung. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | Gap zwischen Symbol, Text und Schaltflächen. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-alert`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-alert--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## Siehe auch

- [Toasts](/de/components/feedback/toast/)
- [Smarte Komponente aktivieren](/de/smart/feedback/alert/)
