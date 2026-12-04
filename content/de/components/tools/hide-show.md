---
title: "Ein- und Ausblenden"
description: "Die Komponente wird zum 1. Januar 2027 eingestellt. Verwenden Sie für aufklappbare Abschnitte ein Akkordeon und für einfache Blöcke details und summary."
profile: reference
---

# Ein- und Ausblenden

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

`sf-hide-show` wird aus SIMAI Framework entfernt. Bis zum 1. Januar 2027 bleiben Darstellung und Verhalten erhalten. Die erste Verwendung auf einer Seite wird in `SF.deprecations` vermerkt. Verwenden Sie für neues HTML die folgenden Alternativen.

| Bisher | Neu |
|:---|:---|
| Zusammenfassbarer Abschnitt oder Gruppe von Abschnitten mit `sf-hide-show` | [Zustimmung](/de/components/content/accordion/) |
| Einfacher Ein-/Ausblenden-Block | Native `details` und `summary` Elemente |

Die folgende Referenz beschreibt das bisherige HTML für Seiten, auf denen die Komponente bereits verwendet wird.

## Beispiel

:::example {id="components/hide-show/overview" label="Schaltflächen „Einblenden“ und „Ausblenden“"}
:::

## HTML-Struktur

Der Wurzelknoten `sf-hide-show` enthält die Schaltflächen mit dem Attribut `data-action` und den Inhalt mit dem Attribut `data-content`.

- `data-action` akzeptiert `show`, `hide` oder `toggle`. Behalten Sie die Tasten und den Inhalt innerhalb derselben Wurzel. Ein verschachtelter `sf-hide-show` steuert nur seine eigenen Teile.
- Das Inhalt kann mehrere sein – alle werden zusammen angezeigt und versteckt. Ohne `data-content` gelten alle Kinder des Wurzelelements als Inhalt, außer Buttons.
- Das Skript schreibt den aktuellen Zustand als `shown` oder `hidden` in `data-state` am Wurzelelement.
- Die Komponente hat keine CSS für sich. Das native `hidden` Attribut versteckt Inhalte und Utilities handhaben Layout.

## Varianten

### Schaltflächen

Verwenden Sie separate `show` und `hide` Schaltflächen, wenn die Aktionen unterschiedliche Etiketten haben. Das Skript versteckt die Schaltfläche für die abgeschlossene Aktion und bewegt Fokus auf die andere Taste. Eine einzelne `toggle` Schaltfläche bleibt an ihrem Platz, wenn sie den Zustand ändert.

:::example {id="components/hide-show/toggle" label="Einzelne Umschaltfläche"}
:::

## Zustände

### Ausgeblendet

Soll der Inhalt schon beim Laden ausgeblendet sein, setzen Sie am Wurzelelement `data-state="hidden"` oder am Inhalt das Attribut `hidden`. So blitzt er vor dem Start des Skripts nicht auf.

:::example {id="components/hide-show/initial-hidden" label="Ausgeblendet"}
:::

## Barrierefreiheit

- Jede Schaltfläche erhält `aria-controls` mit den `id`-Werten der zugehörigen Inhalte sowie `aria-expanded` für den aktuellen Zustand. Fehlt einem Inhalt eine `id`, vergibt das Skript sie selbst.
- Versteckte Inhalte erhalten das `hidden` Attribut, das es visuell und vor Bildschirmlesern versteckt.
- Wenn einer von zwei Tasten nach der Aktivierung verschwindet, bewegt sich der Fokus auf den anderen Knopf.
- Nennen Sie die Aktion oder den Inhalt in der Schaltfläche Beschriftung. Zum Beispiel verwenden Sie die Begriffe anzeigen anstatt mehr.

## JavaScript

Das Skript erkennt `.sf-hide-show` beim Laden der Seite und in später eingefügtem HTML. Vor jeder Änderung löst das Wurzelelement das aufsteigende Ereignis `sf-hide-show:change` aus. `detail` enthält die Aktion in `action` (`show`, `hide` oder `toggle`) sowie den neuen Zustand in `hidden` und `shown`. Mit `preventDefault()` können Sie die Änderung verhindern.

:::example {id="components/hide-show/cancel" label="Ausblenden rückgängig machen"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

Die Komponente registriert die `HideShow` Klasse. Rufen Sie `new HideShow(root).init()` auf, um eine Wurzel manuell zu initialisieren. Ihre Methoden `show()`, `hide()` und `toggle()` ändern den Zustand und senden das gleiche Ereignis. `SF.Loader.ready('HideShow', callback)` gibt die Klasse nach `sf-loader-init` an den Callback weiter. Die Klassen `sf-show`, `sf-hide` und `sf-hide-show-content` sind Aliase für `data-action="show"`, `data-action="hide"`, bzw. `data-content`.

## Siehe auch

- [Zustimmung](/de/components/content/accordion/)
