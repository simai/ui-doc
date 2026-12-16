---
title: "Foliensteuerung"
description: "Blättern Sie per Schaltfläche, Tastatur oder Wischgeste durch Folien. Swiper bildet die Grundlage für Slider und Galerien."
profile: reference
---

# Foliensteuerung

Swiper ist die im Framework integrierte Blätterfunktion für Slider und Galerien. Schaltflächen, Tastatur, Wischgesten oder Skriptaufrufe verschieben die Folienreihe. Die Gestaltung und das gewünschte Verhalten legt das Projekt fest. Für einen fertigen Satz aus Pfeiltasten, Navigationspunkten und automatischem Wechsel verwenden Sie den [Inhalts-Slider](/de/components/overlays-media/slider/).

## Beispiel

:::example {id="components/swiper/overview" label="Folien"}
:::

## HTML-Struktur

Der Wurzelknoten `swiper` enthält die Folienleiste `swiper-wrapper` mit einzelnen Folien `swiper-slide`.

- `swiper` schneidet die Folienleiste an seinen seitlichen Rändern ab. `swiper-wrapper` ordnet die Folien in einer Zeile an und verschiebt sich beim Blättern. Jeder `swiper-slide` nimmt standardmäßig die gesamte Breite des Wurzelelements ein.
- Verwenden Sie die Standard-Knopftasten Framework überall auf der Seite und geben Sie sie durch seine Optionen an den Motor weiter. Wenn ein Knopf keinen Schieberegler zum Navigieren hat, erhält er `disabled` und `swiper-button-disabled`, verlässt die Tab-Ordnung und nimmt sein deaktiviertes Aussehen an.
- Legen Sie die Lücke zwischen den Dias in Pixeln mit `spaceBetween`. Padding in einem Dia setzt diese Lücke nicht.
- Initialisieren Sie jede Wurzel explizit mit `new Swiper(root, options)`, um die Navigation zu ermöglichen.

## Varianten

### Anzahl sichtbarer Folien

`slidesPerView` bestimmt die Anzahl gleichzeitig sichtbarer Folien. Bei einem Wert wie 2.2 bleibt ein Teil der nächsten Folie sichtbar. Mit `breakpoints` ändern Sie Einstellungen abhängig von der Breite. Die Schlüssel geben jeweils die Mindestbreite in Pixeln an. Standardmäßig zählt die Breite der Leiste (`breakpointsBase: 'container'`), mit `breakpointsBase: 'window'` die Fensterbreite. Bei einer Größenänderung wertet die Engine `breakpoints` erneut aus und löst `breakpoint` und `resize` aus.

:::example {id="components/swiper/responsive" label="Über die gesamte Breite"}
:::

## Barrierefreiheit

- Geben Sie den root `role="region"` und einen zugänglichen Namen mit `aria-label`. Fügen Sie `tabindex="0"` hinzu, wenn Tastatursteuerungen aktiviert sind.
- Der Motor gibt jedem Schieber `role="group"` und einem Namen wie - 1 / 3. . . Konfigurieren Sie die Etiketten und Rolle mit `a11y.slideLabelMessage` (`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage` und `a11y.slideRole`. `update()` berechnet die Namen neu, so dass ein hinzugefügtes drittes Schieber wird - 3 / 3. . .
- Slide außer der sichtbaren Zone macht `inert`: Links und Buttons darin verlieren den Fokus. `a11y: false` überlässt alles dem aufrufenden Code.
- Geben Sie Navigationstasten zugänglich Namen, wie z.B.       . Vorherige Folie und . .
- Mit `keyboard: true` navigieren die Pfeiltasten links und rechts in die Schreibrichtung, wenn sie innerhalb von `keyboard.el` gedrückt werden. Felder behalten ihr natives Tastaturverhalten.
- Mit einer Maus, einem Finger oder einem Stift kann der Benutzer ziehen. Ziehen Sie 15 % einer Folie oder wischen Sie schnell, um zum angrenzenden Dia zu bewegen. Andernfalls schnappt die Spur zurück. Vertikale Bewegung scrollt die Seite. Der Motor unterdrückt Klicks sofort nach einem Ziehen. Felder und `.swiper-no-swiping` Elemente starten keinen Ziehen.
- Mit aktivierter Einstellung der reduzierten Bewegung ändern sich die Dias ohne einen Schiebeübergang und das Autoplay startet nicht.

## JavaScript

`window.Swiper` ist der Motor-Konstruktor. Er wird nach dem Script verfügbar. Das Framework Karussell wartet automatisch darauf.

Parameter:

| Parameter | Bedeutung |
|:---|:---|
| `slidesPerView` | Anzahl der sichtbaren Dias (Standard 1). Ein Bruchteilswert zeigt einen Teil des nächsten Dias an. |
| `spaceBetween` | Gap zwischen den Dias in Pixel. |
| `breakpoints` | Optionen nach minimaler Gleisbreite oder Fensterbreite mit `breakpointsBase: 'window'`. |
| `breakpointsBase` | `container` (Standard) oder `window`. |
| `allowTouchMove` | `false` deaktiviert das Ziehen. |
| `simulateTouch` | `false` deaktiviert das Ziehen der Maus, während die Berührung und das Ziehen des Stifts erhalten bleibt. |
| `initialSlide` | Nullbasierter Index des ersten zu zeigenden Dias. |
| `speed` | Übergangsdauer in Millisekunden (Standard 300). |
| `loop` | Zurück zur ersten Folie nach der letzten. |
| `keyboard` | `true` ermöglicht die Pfeiltastennavigation. Verwenden Sie `{el}`, um anzugeben, wo für Tasten zu hören. |
| `a11y` | Konfiguriert Dia-Etiketten. Set auf `false`, um die Zugänglichkeit selbst zu handhaben. |
| `navigation` | `prevEl` und `nextEl` (Elemente oder Selektoren) und `disabledClass`. |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass` und `bulletActiveClass` erzeugen einen Punkt je Folie. Die Gestaltung bestimmen die Klassen. `type: 'fraction'` zeigt einen Zähler wie „2 / 12“ an, `keyboard: true` macht die Punkte mit einem Tab-Stopp und den Pfeiltasten bedienbar. `Home` und `End` |
| `autoplay` | `{delay}` bringt die Dias alle `delay` Millisekunden voran. |

Instance-Methoden umfassen `slideNext()`, `slidePrev()`, `slideTo(index)`, `update()` nach Hinzufügen oder Entfernen von Dias, `enable()`, `disable()`, `autoplay.start()` und `autoplay.stop()`. Rufen Sie `destroy()` auf, um Event-Handler und -Stile zu entfernen. `activeIndex` identifiziert die aktuelle Folie, `slides` listet alle Dias auf und `previousIndex` identifiziert die Folie vor der letzten Änderung. Verwenden Sie `on(name, listener)`, um `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update` und `destroy`. Jeder Zuhörer erhält die Instanz.

Nach Änderung der Slid-Collection rufen Sie `update()` an dem bereits erstellten Exemplar auf — erzeugen Sie keinen zweiten Instanz über dem ersten.

:::example {id="components/swiper/lifecycle" label="Element hinzufügen"}
:::

Initialisieren Sie den Motor mit Navigationstasten, einer Lücke und einer Diazahl, die sich an die Spurweite anpasst:

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `swiper` |
| Bestandteile | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## Siehe auch

- [Karussell](/de/components/overlays-media/carousel/)
- [Content Slider](/de/components/overlays-media/slider/)
