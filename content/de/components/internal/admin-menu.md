---
title: "Grundlage des Administrationsmenüs"
description: "Aufbau und Klassen der seitlichen Navigation einer Verwaltungsanwendung mit verschachtelten Panels, Menüeinträgen und kompakter Ansicht."
profile: reference
---

# Grundlage des Administrationsmenüs

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Über die seitliche Navigation einer Verwaltungsanwendung können Benutzer Bereiche anhand ihrer Symbole erkennen, Untermenüs öffnen und Einträge nach Namen suchen. Das Menü lässt sich auf einen schmalen Streifen reduzieren. Bei begrenzter Höhe bleiben weitere Einträge über eine Schaltfläche erreichbar. Das vollständige [Administrationsmenü](/de/sets/admin/admin-menu/) bietet auch Suche und Einstellungen. Für die gewöhnliche Navigation auf einer Website verwenden Sie das [Menü](/de/components/navigation/menu/).

## Beispiel

:::example {id="components/admin-menu/overview" label="Administrationsmenü"}
:::

## Markup

Das Beispiel zeigt den Grundaufbau. Innerhalb von `<aside class="sf-admin-menu">` liegt das Panel `sf-admin-menu-panel`. Es enthält den Kopfbereich `sf-admin-menu-head`, die Suche `sf-admin-menu-search`, den Navigationsbereich `sf-admin-menu-section sf-admin-menu-main` und den Fußbereich `sf-admin-menu-bottom`.

- Das Wurzelelement `sf-admin-menu` erhält die Hilfsklasse `flex` und ein `aria-label`. Das Panel verwendet `flex flex-col`. Seine Breite bestimmt die Komponente.
- Im Kopfbereich `sf-admin-menu-head` fasst `sf-admin-menu-head-container` das Symbol und den Titel zusammen.
- Jeder Navigationsbereich ist ein `<nav>` mit `aria-label`. Darin steht eine Liste `<ul class="p-0 m-0">` mit Einträgen der Form `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- Ein Eintrag ist ein Link oder eine Schaltfläche mit `sf-admin-menu-item flex items-cross-center`. Der innere `sf-admin-menu-item-container` enthält das Symbol `sf-icon` und die Beschriftung in einem `<span>`. Hinter dem Container kann ein [Badge](/de/components/feedback/badges/) eine Anzahl anzeigen.
- Im Fußbereich `sf-admin-menu-bottom` stehen Einträge, die am unteren Rand des Panels bleiben sollen, etwa die Einstellungen.

## Varianten

### Untergeordnetes Panel

Ein Untermenü ist ein zweites `sf-admin-menu-panel` mit der Klasse `sf-admin-menu-panel-sub`, dem Bereich `sf-admin-menu-main-sub` und einer Zurück-Schaltfläche `sf-admin-menu-back-button` im Kopfbereich. Im geschlossenen Zustand liegt das Panel außerhalb des Menüs. Die Anwendung setzt oder entfernt die Klasse `open`, um es anzuzeigen oder auszublenden. Der Wert in `button[data-menu="name"]` verweist auf das zugehörige `section[data-panel="name"]`. Beim Betätigen wechselt das Skript am Panel zwischen `inline-end-full` und `inline-end-0`.

:::example {id="components/admin-menu/submenu" label="Untergeordnetes Navigationspanel"}
:::

### Kompakte Ansicht

Mit der Klasse `small` wird das Panel zu einer schmalen Symbolleiste. Die Beschriftungen werden ausgeblendet und der Kopfbereich zentriert. Eine Schaltfläche mit `data-admin-menu-toggle` wechselt die Ansicht. Geben Sie jedem Eintrag mit `aria-label` einen Namen, der auch ohne sichtbare Beschriftung verfügbar ist.

:::example {id="components/admin-menu/compact" label="Normale und kompakte Ansicht"}
:::

### Begrenzte Höhe

Begrenzt das umgebende Element die Menü­höhe, geben Sie dem Wurzelelement und dem Panel die Hilfsklasse `h-full`. Das Skript zeigt so viele Einträge an, wie Platz haben. Über „Ausklappen“ erscheinen die übrigen in einem scrollbaren Bereich, und die Beschriftung wechselt zu „Einklappen“. Bei natürlicher Containerhöhe sind alle Einträge sichtbar.

:::example {id="components/admin-menu/overflow" label="Menü mit begrenzter Höhe"}
:::

## Zustände

Die Komponente hebt Einträge beim Überfahren und Drücken hervor. Das Attribut oder die Klasse `disabled` unterdrückt die Hervorhebung beim Überfahren, lässt den Eintrag aber optisch unverändert. Blenden Sie nicht verfügbare Einträge deshalb möglichst aus.

### Aktueller Bereich

Die Klasse `active` hebt den aktuellen Bereich mit einer Hintergrundfarbe hervor. Geben Sie dem zugehörigen Link außerdem `aria-current="page"`.

:::example {id="components/admin-menu/state-current" label="Aktueller Bereich"}
:::

## Barrierefreiheit

- Verwenden Sie ein `<aside>` mit `aria-label` als Wurzelelement und ein benanntes `<nav>` für jeden Navigationsbereich.
- Kennzeichnen Sie den aktuellen Eintrag mit `aria-current="page"` und der Klasse `active`.
- Blenden Sie die Symbole mit `aria-hidden="true"` für assistive Technologien aus. In der kompakten Ansicht liefert `aria-label` den Namen des Eintrags.
- Die Schaltfläche zum Öffnen nennt den Bereich, die Zurück-Schaltfläche nennt das Rücksprungziel.
- Verwenden Sie native Links und Schaltflächen. Mit der Tabulatortaste wechseln Benutzer zwischen ihnen, mit der Eingabetaste lösen sie die Aktion aus.

## JavaScript

Das Skript wird automatisch geladen und initialisiert jedes `.sf-admin-menu`, auch wenn es später eingefügt wird. Wurzelelemente innerhalb der Smart-Komponente `<sf-admin-menu>` überspringt es. Es verbindet Menüeinträge mit ihren Panels, schaltet die kompakte Ansicht um und berechnet bei Höhenänderungen neu, welche Einträge sichtbar sind. Das Skript löst keine eigenen Ereignisse aus.

`SF.AdminMenu.init(scope)` initialisiert die Menüs innerhalb von `scope`. Die Komponente registriert die Klasse `AdminMenu`. Sobald `window` das Ereignis `sf-loader-init` erhält, steht `SF.Loader` bereit. Mit `SF.Loader.ready('AdminMenu', callback)` führen Sie den Callback aus, sobald das Skript geladen ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## Klassen

| Element | Klassen |
|:---|:---|
| Block | `sf-admin-menu` |
| Bestandteile | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## Variablen

Die Bestandteile lesen interne Variablen, deren Werte die Modifikatoren festlegen. Die Tabelle zeigt, wie sich die Darstellung zusammensetzt. Namen und Aufbau dieser Variablen können sich ändern. Passen Sie das Erscheinungsbild eines Projekts mit gemeinsamen Tokens an. Für Änderungen am inneren Aufbau einer Smart-Komponente verwenden Sie ihre Vorlage. Siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen).

| Variable | Standardwert | CSS-Eigenschaft oder Variable |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## Siehe auch

- [Menü](/de/components/navigation/menu/)
- [Smart-Komponente für das Administrationsmenü](/de/sets/admin/admin-menu/)
