---
title: "Farbschema"
description: "Wechseln Sie zwischen hellem und dunklem Farbschema oder übernehmen Sie wieder die Systemeinstellung."
profile: reference
---

# Farbschema

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

Das Farbschema bestimmt die helle oder dunkle Gestaltung der gesamten Oberfläche. Ohne gespeicherte Auswahl folgt das Framework der Systemeinstellung. Über die Schaltfläche für das Farbschema kann der Benutzer eine eigene Auswahl treffen.

## Beispiel

:::example {id="components/theme/overview" label="Schaltfläche für das dunkle Farbschema" preview=sandbox}
:::

Die Dokumentationsseite steuert ihr Thema über das Einstellungsfeld, so dass die Vorschau die Schaltfläche Markup zeigt, ohne das Seitenthema zu ändern. Auf einer regulären Seite funktionieren die Schaltflächen, sobald Core geladen wird.

## HTML-Struktur

Verwenden Sie eine Symbolschaltfläche ohne Hintergrund mit der Klasse `sf-theme-button` und einem zunächst leeren Symbol. Das Framework setzt Namen, Symbol und Tooltip automatisch.

- Die Klasse `sf-theme-button` kann an jede Schaltfläche des Frameworks – ob standardmäßige oder ikonene Schaltfläche – angehängt werden; sie verfügt über kein eigenes Design.
- Ein Knopf ohne `data-theme` wechselt zwischen hell und dunkel, wie `<sf-button-icon theme-cycle>`. Sein Symbol spiegelt das aktuelle Thema wider: ein Mond für dunkel oder eine Sonne für Licht. Sein Name identifiziert dieses Thema (-Thema: dunkel) und seine Tooltip erklärt die Aktion (-Thema: dunkel. Klicken Sie auf Licht zu wechseln.-). Der Knopf hat keinen gedrückten Zustand. Der Framework aktualisiert das Symbol, Namen und Tooltip beim Start und nach jeder Themenänderung. Er ersetzt nur ein leeres Icon oder eines der beiden Themensymbole, wobei benutzerdefinierte Symbole erhalten bleiben.
- Ein Knopf mit `data-theme="system"`, `"light"` oder `"dark"` wählt diesen Modus aus.
- Das Theme des Frameworks wird durch die Klasse `theme-light` oder `theme-dark` auf dem Element `html` festgelegt; die Farben der Komponenten und der Hilfsklassen folgen danach.

## Varianten

### Modusauswahl

Verwenden Sie die [segmentierte Steuerung](/de/smart/actions/segmented/) `<sf-segmented theme-switch>` für eine explizite Wahl von System, Licht oder Dunkel. Die Spur ist die Höhe eines Buttons und hebt den ausgewählten Modus. Für klassenbasiertes Markup platzieren Sie `sf-theme-button` Tasten mit `data-theme` 8 px auseinander (`gap-1/3`). Die gewählte Schaltfläche entspricht dem aktuellen Modus, der bis zum Benutzer die Wahl auf `system` voreingestellt ist. Eine einzelne Taste ohne `data-theme` funktioniert gut in einem Site Header. Verwenden Sie einen Modus-Selektor in einem Header, der eine Systemoption oder auf einer Einstellungsseite benötigt.

:::example {id="components/theme/preferences" label="Modusauswahl" preview=sandbox}
:::

## Verwendung

### Farbschema in den Profileinstellungen auswählen

Wenn Platz erlaubt, machen drei `sf-theme-button` Schaltflächen mit Icons und Etiketten die Auswahl klarer als ein einzelner Toggle. Ein expliziter Modus-Selektor erlaubt dem Benutzer auch die Wiederherstellung der Systempräferenz. Die Beispielkarte zeigt das ausgewählte Thema. Da diese Seite ihr eigenes Thema verwaltet (`SF_BOOT_CONFIG.theme = false`), wendet das Beispiel die Auswahl auf die Karte an. Auf Ihrer Seite ändert SIMAI Framework das Thema für die ganze Seite ohne den example-Extracode.

:::example {id="components/theme/settings-card" label="Farbschema in den Einstellungen"}
:::

Verwenden Sie einen einzigen Button in einem Header, wenn die Themenauswahl eine sekundäre Aktion ist. Verwenden Sie einen [segmentierten Steuerelement](/de/smart/actions/segmented/) mit `theme-switch` in einem Header, der auch eine Systemoption benötigt. Verwenden Sie eine beschriftete Knopfgruppe auf einer Einstellungsseite.

## Barrierefreiheit

- Beim Start und nach jedem Thema ändern, setzt der Framework `role="radio"` und `aria-checked` auf Tasten mit `data-theme`, einschließlich Tasten später hinzugefügt. Sie stellen eine einzige Wahl unter mehreren Modi dar. Wickeln Sie sie in einem Element mit `role="radiogroup"` und einem `aria-label` wie z.B.    .Wählen Sie ein Thema. .
- Zusammen mit `aria-checked` setzt das Framework der ausgewählten Schaltfläche die Klasse `active` (bei Smart-Buttons – der inneren Schaltfläche), sodass der ausgewählte Modus auch mit dem Auge sichtbar ist.
- Eine Knopfleiste ohne `data-theme` erhält den Namen „Thema: dunkel“ oder „Thema: hell“ in der Sprache der Seite sowie eine Hinweistexte `title`, der erklärt, was beim Klicken passiert; `aria-pressed` ist bei ihr nicht vorhanden.
- Die Änderung des Themas bewahrt Fokus.

## JavaScript

`SF.Loader.setTheme(preference)` akzeptiert `system`, `light` und `dark`. Für andere Werte gibt die Methode `false` zurück. Eine ausdrückliche Auswahl bleibt 30 Tage im Cookie `sf-theme` mit Pfad `/` und ohne Domainangabe gespeichert. Sie gilt für alle Seiten dieses Hosts, jedoch nicht für Subdomains. `setTheme('system')` löscht das Cookie. Änderungen am Farbschema des Systems werden danach wieder übernommen. `SF.Loader.changeTheme()` wechselt wie die Schaltfläche ohne `data-theme` zwischen Hell und Dunkel.

Nach einem Wechsel des Farbschemas wird an `window` das Ereignis `sf-theme-change` ausgelöst. In `detail` enthält es `theme` (`light` oder `dark` für das wirksame Farbschema) und `preference` (`system`, `light` oder `dark` für den ausgewählten Modus).

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

Verwaltet die Seite ihr Farbschema selbst, setzen Sie `SF_BOOT_CONFIG.theme = false` vor dem Start von Core. Das Framework ändert die Farbklassen dann nicht und liest die gespeicherte Auswahl nicht aus.

## Siehe auch

- [Licht und dunkle Themen](/de/guide/colour/themes/#farbschemata)
- [Alle Variablen](/de/guide/colour/all-tokens/)
