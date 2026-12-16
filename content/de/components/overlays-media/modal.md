---
title: "Modaler Dialog"
description: "Führen Sie eine Aufgabe in einem Dialog über der Seite aus und kehren Sie nach dem Abschluss zur Seite zurück."
profile: reference
---

# Modaler Dialog

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Ein modaler Dialog legt eine wichtige Aufgabe über die Seite, etwa eine Aktion bestätigen oder ein kurzes Formular ausfüllen. Solange er geöffnet ist, lässt sich die Seite im Hintergrund nicht bedienen. Verwenden Sie für längere eigenständige Abläufe eine eigene Seite und für Meldungen ohne erforderliche Auswahl eine [Toast-Meldung](/de/components/feedback/toast/).

## Beispiel

:::example {id="components/modal/overview" label="Veröffentlichung bestätigen"}
:::

## HTML-Struktur

Das Skript erzeugt das Fenster aus den übergebenen Parametern. Im HTML der Seite genügt die Schaltfläche zum Öffnen. Den Beispielcode finden Sie auf der Registerkarte JavaScript.

- Eine Schaltfläche mit dem Attribut `data-sf-modal-open="<id>"` öffnet das Fenster mit diesem `id`, eine Schaltfläche mit `data-sf-modal-close="<id>"` innerhalb des Fensters schließt es.
- Der Dialog besteht aus einem `sf-modal`-Block mit der `dialog`-Rolle, einer Kulisse, einem Panel und einer Oberfläche. Die Oberfläche enthält einen `sf-modal-header` mit einer `sf-modal-header-content`-Position und einem `sf-modal-close-button`, gefolgt von einem `sf-modal-body` mit einer scrollbaren Region.
- Übergeben Sie den Inhalt als `html`, `text` oder DOM Knoten in `contentNodes`. Um Aktionen zur Fußzeile hinzuzufügen, übergeben Sie diese als `footerNodes` und verwenden Sie `contentNodes` für den Körper. Legen Sie die primäre Aktion zuerst am Anfang der Reihe, mit einer Low-Emphase Cancel Aktion daneben. Lassen Sie eine Lücke von 8 zwischen ihnen, oder 4 im kompakten Modus.
- Der zentrierte Dialog verwendet die Oberfläche und den Schatten einer schwebenden Ebene. Die Überschrift steht über dem Inhalt, die [Schließen-Schaltfläche](/de/components/actions/close/) in der Ecke des Rahmens.

## Varianten

### Position

Setzen Sie `position` auf `center` (die Standardeinstellung) oder `top`. Für Panels, die von einer Bildschirmkante, einschließlich eines unteren Blattes, einrutschen, verwenden Sie den [Drawer](/de/smart/overlays/drawer/) (`<sf-drawer>`). Die Legacy-Positionen `left`, `right`, `inline-start`, `inline-end` und `bottom` bleiben bis 2027-01-01 verfügbar und werden einmal in `SF.deprecations` aufgezeichnet.

:::example {id="components/modal/positions" label="Zentriert und am oberen Rand"}
:::

### Hintergrund

Hinter dem Dialog liegt standardmäßig eine gemeinsame schwarze Fläche mit 64 % Deckkraft. Wird darüber ein zweiter Dialog geöffnet, kommt keine weitere Abdunklung hinzu. Mit `overlayPreset: 'focus'` wird der Seiteninhalt zusätzlich leicht weichgezeichnet. `blur: true` und die Stufen `'small'`, `'medium'`, `'large'` sind bis zum 1. Januar 2027 gültige frühere Bezeichnungen. Mit `overlay: false` bleibt die Seite ohne Abdunklung sichtbar, ist aber weiterhin nicht bedienbar.

:::example {id="components/modal/backdrop" label="Mit Abdunklung, mit Fokus und ohne Abdunklung"}
:::

### Größe

Wählen Sie eine Breite mit `size`. Verwenden Sie `question` (28rem) für eine Frage, `form` (36rem, Standard) für eine kurze Aufgabe mit bis zu fünf bis sieben Feldern, `wide` (48rem) für das Lesen, Tabellen oder Vergleiche und `full` für den gesamten Bildschirm. Auf Telefonen schmaler als 32rem, wird ein zentrierter Dialog zu einem vollbreiten unteren Blatt mit seinen Aktionen, die eine Reihe teilen. Ein `wide`- oder `full`-Dialog oder ein Formular mit mehr als drei Feldern füllt den Bildschirm. Verwenden Sie `width` und `height` mit jeder CSS-Länge für benutzerdefinierte Panel-Abmessungen.

:::example {id="components/modal/size" label="Fenstergrößen question, form, wide und full"}
:::

## Barrierefreiheit

- Das Fenster erhält `role="dialog"` und `aria-modal="true"`, der Name stammt aus dem Header `title` über `aria-labelledby`. Der Header nennt die Aufgabe.
- Das Öffnen des Dialogs bewegt den Fokus darin. Tab und Shift+Tab bleiben im Dialog, und `aria-modal="true"` sagt den Bildschirmlesern, dass die Seite dahinter nicht verfügbar ist. Das Schließen des Dialogs gibt den Fokus auf das Element zurück, das es geöffnet hat.
- Escape, ein Klick auf den Hintergrund oder die Schließen-Schaltfläche schließen den Dialog. Sind mehrere Dialoge geöffnet, schließt Escape nur den obersten.
- Der Schließen-Button erhält den zugänglichen Namen "Schließen" in der Seitensprache mit `lang` auf `<html>` oder dem nächsten Vorfahren. Er braucht keinen benutzerdefinierten Namen.
- Setzen Sie `unclose: true` nur, wenn der Benutzer eine Entscheidung treffen muss. Dies deaktiviert alle drei Entlassungsmethoden, so stellen Sie Schaltflächen innerhalb des Dialogs, um die Aufgabe abzuschließen.
- Die Seite kann nicht scrollen, während der Dialog geöffnet ist. Der Scrollbar-Bereich ist reserviert, um eine Layoutverschiebung zu verhindern.

## JavaScript

Die Komponente registriert die `Modal` Klasse. `SF.Loader` ist verfügbar, wenn `window` `sf-loader-init` erhält. Rufen Sie `SF.Loader.ready('Modal', callback)` an, um die Klasse zu empfangen, sobald sie sich registriert. Der Konstruktor fügt den Dialog sofort auf die Seite und registriert ihn durch `id`, wodurch seine `data-sf-modal-open` Trigger aktiviert werden.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Entfernen des Projekts?', text: 'Aktion kann nicht annulliert werden.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Parameter (`param`):

| Parameter | Bedeutung |
|:---|:---|
| `title`, `text`, `html` | Titel und Inhalt |
| `contentNodes`, `headerNodes`, `footerNodes` | DOM Knoten für Körper, Kopf und Fußzeile |
| `size`, `position`, `width`, `height`, `fullscreen` | Größe und Position |
| `overlay`, `overlayPreset` | Backdrop. `blur` ist der Legacy-Name für das `focus` Preset. |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | Möglichkeiten zum Schließen |
| `container` | Containern Sie die Dialogabdeckungen, die als Selektor (`'#stage'`) oder als Element geliefert werden. Siehe unten. |
| `open` | Öffnen Sie den Dialog, sobald er erstellt ist |
| `mode`, `src`, `preload` | `mode: 'ajax'` oder `'iframe'` belastet den Gehalt von `src` |
| `display: 'inline'` | Fenster im Seitenstrom mit der Rolle `region`, ohne Dunkelung, Fokusübernahme und Scrollverzögerung; einfügen in den Element `root` |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | Lifecycle callbacks. Die Rückgabe von `false` aus einem `before…` callback storniert den Übergang. |

**Dialog innerhalb eines Elements.** Normalerweise überdeckt der Dialog das gesamte Browserfenster und verhindert das Scrollen der Seite. Mit `param.container` wird er im angegebenen Element angezeigt und überdeckt nur dieses. Falls nötig, erhält das Element `data-sf-overlay-container` und damit `contain: layout`. Die Seite lässt sich weiter scrollen. Ohne `container` prüft der Dialog bei jedem `open()`, ob der Fokus in einem Element mit `data-sf-overlay-container` liegt. In diesem Fall überdeckt er diesen Bereich. Soll der Dialog unabhängig von der aktuellen Fokusposition immer in einem bestimmten Element erscheinen, geben Sie `container` ausdrücklich an. Außerhalb solcher Bereiche gilt das Standardverhalten. Dasselbe Verfahren unterstützt der [Smart-Dialog `<sf-modal>`](/de/smart/overlays/modal/#dialog-innerhalb-eines-containers).

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Vorüberblick', text: 'Das Fenster schließt nur den Editor.'},
});
```

Die Instanz bietet `open({animate})`, `close()`, `toggle()`, `setSrc(url)` und `reloadContent()` für nachgeladene Inhalte sowie `setOverlay(value)` und `destroy()`. Über `Modal.registry` finden Sie eine Instanz anhand ihrer `id`. Bis der Inhalt vorliegt, zeigt der Dialog einen [Ladeindikator](/de/components/feedback/spinner/) der Größe 3 und einen Hinweis in der Seitensprache, etwa „Wird geladen …“ auf Deutsch oder „Loading…“ auf Englisch. Der Ladebereich hat `role="status"` und denselben Hinweis als `aria-label`. Das gilt auch, wenn der Dialog während eines vorzeitigen Ladevorgangs (`preload`) geöffnet wird. Schlägt das Laden fehl, erscheint der Fehlertext oder ein Hinweis, dass der Inhalt nicht geladen werden konnte. Bei einem `iframe` bezieht sich der Hinweis auf die eingebettete Seite. Die Texte kommen aus dem Wörterbuch `sf-modal` (siehe [Sprache der Benutzeroberfläche](/de/guide/size-and-type/language/)). Eine Sprachregistrierung gilt sowohl für den klassenbasierten Dialog als auch für `<sf-modal>`.

Die Ereignisse werden am Dialogelement ausgelöst, steigen im DOM auf und werden zusätzlich auf `window` ausgelöst. `modal:before-open` und `modal:before-close` treten vor dem Öffnen bzw. Schließen auf. Mit `preventDefault()` am Dialogelement können Sie den Vorgang abbrechen. `modal:after-open` und `modal:after-close` folgen danach. Beim Laden von Inhalten treten `modal:before-content-upload` und `modal:after-content-upload` vor bzw. nach dem Ladevorgang auf. `detail` enthält `modal`, `id` und `isOpen`.

Das Profilfenster wird nicht mit dem Schließen-Icon, der Tastenkombination Escape oder einem Klick auf die dunkle Schicht geschlossen, solange der Name nicht geändert und gespeichert wurde: die Seite widerruft `modal:before-close`.

:::example {id="components/modal/before-close" label="Fenster mit ungespeicherten Änderungen" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-modal` |
| Bestandteile | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Modifikatoren | `sf-modal--inline` |
| Größen | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-modal-surface`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-modal-background-color` | Panel Füllung. Die Kulisse hat eine eigene Füllung. | `var(--sf-surface-popup)` (abhängig von Darstellung) |
| `--sf-modal-border-color` | Farbe des Rahmens der Leiste | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Plattenrandbreite auf allen Seiten. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Panel-Eckradius. Ein Vollbild-Panel hält quadratische Ecken. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Inline-Paddierung innerhalb des Panels. Das Attribut `surface-padding` hat Vorrang im Dialog. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Die obere und untere Polsterung innerhalb des Panels. Das Attribut `surface-padding` hat Vorrang. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Abstand zwischen Kopf, Körper und Fuß. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Gap zwischen endgebundenen Fußbewegungen. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-modal`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-modal--body-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## Siehe auch

- [Modal-Dialog intelligente Komponente](/de/smart/overlays/modal/)
- [Toasts](/de/components/feedback/toast/)
