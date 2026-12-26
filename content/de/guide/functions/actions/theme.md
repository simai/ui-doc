---
title: "Farbschema"
description: "Mit SF.Loader.setTheme und changeTheme wählen Sie ein helles oder dunkles Farbschema oder übernehmen die Systemeinstellung. theme und themePreference liefern die aktuellen Werte."
---

# Farbschema

Der Loader wendet das gewählte Farbschema an und merkt sich die Einstellung: hell, dunkel oder Systemeinstellung. Ein Seitenskript nutzt dieselben Funktionen wie die eingebauten Umschalter. Es kann eine Einstellung setzen, zwischen hell und dunkel wechseln, das aktive Farbschema abfragen und auf Änderungen reagieren.

## Aufruf

```js
SF.Loader.setTheme('dark');     // klare Wahl, wird gespeichert
SF.Loader.setTheme('system');   // Wieder so, wie im System
SF.Loader.changeTheme();        // helle ↔ dunkel

SF.Loader.theme;                // 'light' oder 'dark' — Thema der Seite
SF.Loader.themePreference;      // 'system', 'light' oder 'dark' — Wahl des Menschen

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| API-Element | Wirkung |
| :--- | :--- |
| `setTheme(preference)` | `'light'` und `'dark'` werden in dem Cookie `sf-theme` gespeichert, `'system'` löscht es, und das Thema folgt wieder den Einstellungen des Geräts. Gibt `true` zurück; `false` – falls ein anderes Wert oder der Loader das Thema nicht steuert. |
| `changeTheme()` | Stellt das Thema direkt gegenüber dem sichtbaren ein; gibt das gleiche zurück, was `setTheme` ist. |
| `theme` | Thema, das derzeit auf der Seite angezeigt wird. |
| `themePreference` | Wahl des Menschen; `system` — explizite Wahl nicht vorhanden. |

Das Ereignis `sf-theme-change` tritt bei `window` ein einziges Mal beim Start auf und danach bei jeder Änderung der Theme oder beim Wechsel.

## Verfügbarkeit

Loader: Themenfunktionen erscheinen gemeinsam mit `SF.Loader`, nach dem Ereignis `sf-loader-init`; die Werte `theme` und `themePreference` gelten dann, wenn der Loader das Thema beim Start auswählt. Warten Sie den Loader ab, bis [`await SF.ready`](/de/guide/functions/loading/ready/).

## Beispiel

Die Dokumentation behandelt das Thema selbst der Webseite, während im folgenden Beispiel der Loader das Farbschema seiner Rahmenkontrolle verantwortet: Die Schaltflächen lösen `setTheme` und `changeTheme` aus, die darunterliegende Zeile zeigt `theme` und `themePreference`, der Protokoll zeigt `sf-theme-change`. Der Rahmen verfügt über keine Cookies, weshalb die Auswahl bis zur Neuladung gehalten wird.

:::example {id="guide/functions/theme" label="Thema aus dem Skript" theme_switch=true log_console=true}
:::

Schalter für Klassen, der auf jeder Seite mit Loader funktioniert:

```html
<button type="button" class="sf-theme-button" data-theme="system">Wie in dem System</button>
<button type="button" class="sf-theme-button" data-theme="light">Helle</button>
<button type="button" class="sf-theme-button" data-theme="dark">Dunkel</button>
```

Einen funktionierenden Umschalter finden Sie auf der Seite [Farbschemata](/de/guide/colour/themes/) und oben in dieser Dokumentation.

## Sonderfälle

- `window.SF_BOOT_CONFIG = {theme: false}` deaktiviert das Thema-Management: Funktionen liefern `false`, und die Theme-Klasse auf `<html>` legt das Projekt selbst fest.
- Ohne Cookies (Dokument in einem isolierten Frame) bleibt die Auswahl bis zum Ende der Seiten-Sitzung gespeichert.
- Bei der Auswahl `system` ändert sich das Thema zusammen mit der dynamischen Gerätekonfiguration.

## Siehe auch

- [Themen](/de/guide/colour/themes/) – wie das Thema und der Bereich eines anderen Themas ausgewählt werden.
- [Segment-Schalter](/de/smart/actions/segmented/) – fertige Themenwahl.
