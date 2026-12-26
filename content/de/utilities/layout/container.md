---
title: "Container"
description: "Begrenzt die Breite des Seiteninhalts abhängig vom Breakpoint und fügt seitlichen Innenabstand hinzu."
---

# Container

Mit `container` nutzt ein Element die verfügbare Breite bis zur Obergrenze des aktuellen Breakpoints. Seitlicher Innenabstand hält den Inhalt von den Rändern fern. Das eignet sich für die Hauptspalte sowie für Kopf- und Fußbereiche, die auf breiten Bildschirmen nicht zu weit auseinanderlaufen sollen.

## Beispiel

### Container zentrieren

Die gestrichelte Linie markiert die verfügbare Breite. Die helle Fläche zeigt den Container mit seinem Innenabstand, die dunkle den Inhalt. Ändern Sie die Breite des Vorschaufensters, um die Breitenbegrenzung und die Innenabstände an den einzelnen Breakpoints zu sehen. Ohne `m-inline-auto` liegt der Container am Zeilenanfang.

:::example {id="utilities/layout/container" label="container und m-inline-auto"}
:::

### Container ab einer bestimmten Bildschirmbreite

Ein Breakpoint-Präfix aktiviert die Klasse ab der angegebenen Breite. Ändern Sie die Breite des Vorschaufensters. Unterhalb von `md` hat das Element weder Innenabstand noch eine Breitenbegrenzung. Ab `md` verhält es sich wie ein Container.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); ab sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); ab md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); ab lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); ab xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); ab xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:container`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-container-gutter` | vom Theme festgelegt |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `ab sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `ab md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `ab lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `ab xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `ab xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | vom Theme festgelegt |

## Verwendung

### Breitenstufen des Containers

`container` nutzt stets `width: 100%` und wird höchstens so breit wie sein Elternelement. Die übrigen Maße hängen von der Breitenstufe ab:

| Bildschirmbreite | Maximale Breite | Innenabstand am Zeilenanfang und -ende |
| :--- | :--- | :--- |
| unter `sm` | keine | `--sf-space-1` |
| ab `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| ab `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| ab `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| ab `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| ab `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

Bei der Standardschriftgröße des Browsers ist die maximale Containerbreite mindestens so groß wie der Breakpoint, ab dem sie gilt. Direkt am Breakpoint füllt der Container daher die verfügbare Breite aus. Erst wenn der Bildschirm breiter wird als das Limit, wächst der Container nicht weiter.

### Zentrierung

Der Container setzt keine Außenabstände. Zentrieren Sie ihn mit `m-inline-auto`:

```html
<main class="container m-inline-auto">
  <!-- Seiteninhalt -->
</main>
```

### Container mit Breakpoint-Präfix

`sm:container` bis `xxl:container` aktivieren den Container ab dem angegebenen Breakpoint mit dessen maximaler Breite und Innenabstand. Diese Stufe bleibt auch auf breiteren Bildschirmen erhalten. So verwendet `md:container` bei `xl` weiterhin die Begrenzung von `--sf-breakpoint-md`. Das eignet sich etwa für eine Galerie, die auf schmalen Bildschirmen bis an beide Ränder reicht.

```html
<section class="md:container m-inline-auto">
  <!-- über die gesamte Breite unterhalb von md -->
</section>
```

### Eigener Innenabstand

Legen Sie `--sf-container-gutter` im Projekt-Theme oder an einem gemeinsamen Vorfahren fest, um den Innenabstand für die gesamte Website zu setzen. Alle Container, auch solche mit Breakpoint-Präfix, verwenden diesen Wert. Dadurch fluchten Kopfbereich, Seiteninhalt und Fußbereich. Ohne die Variable gelten die Abstände aus der Tabelle.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

Der Wert der Variablen gilt bei jeder Bildschirmbreite. Soll der Abstand mit der Breite wachsen, setzen Sie die Variable im Theme für jeden Breakpoint oder übernehmen Sie die Standardwerte.

### Verschachtelte Container

Der äußere Container hält bereits Abstand zum Rand. Mit `container-flush` unterbinden Sie am inneren Container, etwa in einem Inhaltsblock oder einem Streifen über die gesamte Breite, zusätzlichen Innenabstand. Tiefer verschachtelte Container behalten ihren eigenen Innenabstand.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- Der Blockinhalt fluchtet mit dem übrigen Seiteninhalt -->
    </div>
  </section>
</main>
```

### Andere Breitenbegrenzung

Um für breite Bildschirme einen anderen Höchstwert festzulegen, geben Sie einem Vorfahren die Klasse [`max-container-{1–8}`](/de/utilities/layout/max-container/).

## Einschränkungen

- Der seitliche Innenabstand richtet sich nach der Schreibrichtung. Auch bei einer Schreibrichtung von rechts nach links bleibt er am logischen Zeilenanfang und -ende.
- `container` setzt `max-width` und Innenabstände. Eine Breiten- oder Innenabstandsklasse auf demselben Element kann diese Werte überschreiben.
- Die Breitenstufen des Containers hängen vom Vorschaufenster ab. Soll sich ein Block an dem Platz orientieren, den sein Elternelement bietet, verwenden Sie [Containerabfragen](/de/utilities/layout/query-container/).

## Siehe auch

- [Maximale Containerbreite](/de/utilities/layout/max-container/)
- [Containerabfragen](/de/utilities/layout/query-container/)
- [Außenabstand](/de/utilities/indents/margin/)
