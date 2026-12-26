---
title: "Anzeigedichte"
description: "In einem kompakten Bereich sinken alle Komponenten um eine Größenstufe. Höhe, Innenabstände, Symbole und Text werden gemeinsam kleiner."
---

# Anzeigedichte

Die Dichte bestimmt, wie viele Elemente auf dem Bildschirm angezeigt werden. In der Admin-Interface und den Arbeitswerkzeugen sieht der Benutzer lange auf Tabellen, Listen und Formulare, wobei ihm ein schnelleres Lesen von mehreren Zeilen gleichzeitig wichtig ist. Auf der Website und in der Dokumentation ist es entscheidend, dass der Text leicht lesbar ist. Eine einzige Einstellung bringt einen gesamten Bereich in eine kompakte Darstellung, wobei alle Komponenten innerhalb dieses Bereichs um eine Stufe der Größenstufen [der Größenleiter](/de/guide/size-and-type/size-ladder/) verkleinert werden.

| Wo | Dichte | Haupttext, aktuell |
| :--- | :--- | ---: |
| Verwaltungsbereiche und Arbeitswerkzeuge (Larena, Pro) | `compact` | 14 px |
| Dokumentation und Websites | normal | 16 px |

Die Dichte wählt das Produkt, nicht den Autor der einzelnen Seite. Ein Dichteschalter für den Benutzer existiert derzeit noch nicht.

## Kompakter Bereich

`data-sf-density` • Werte `compact` und `normal` • standardmäßig nicht festgelegt (normal)

Setzen Sie das Attribut auf `<html>`, damit die gesamte Anwendung kompakt erscheint, oder auf einen Container für einen einzelnen Bereich. Jede enthaltene Komponente wird eine Stufe kleiner: Eine Schaltfläche der Größe `1` erscheint wie eine der Größe `1/2`, ein Eingabefeld wie eines der Größe `1/2`. Symbole, Beschriftungen und Fließtext werden ebenfalls kleiner. Für die ganze Anwendung lautet das Markup `<html lang="de" data-sf-density="compact">`.

:::example {id="guide/density/compact" label="Kompakter Bereich" preview=inline}
:::

Eine Komponente muss die Anzeigedichte nicht selbst auswerten. In einem kompakten Bereich erhält jede Stufe den Wert der nächstkleineren Stufe. Die Komponente liest weiterhin dieselben Stufen. Diese Regel gilt sowohl für Framework-Komponenten als auch für eigene Komponenten, deren Maße aus der Skala stammen.

Werte auf dem Computer in Pixeln:

| Was | Stufe | Normal | `compact` |
| :--- | :--- | ---: | ---: |
| Höhe des Bedienelements | `3` / `2` / `1` / `1/2` / `1/3` | 56 / 48 / 40 / 32 / 28 | 48 / 40 / 32 / 28 / 24 |
| Text: Schriftgröße / Zeilenhöhe | `1` | 16 / 24 | 14 / 20 |
| Text: Schriftgröße / Zeilenhöhe | `1/2` | 14 / 20 | 12 / 16 |
| Schaltfläche | `--sf-icon-size-3` | 24 | 20 |
| Abstand links im Kontrollbereich | `--sf-ui-1--space-x` | 16 | 14 |
| Abstand | `--sf-space-1/2` / `--sf-space-1` / `--sf-space-2` | 12 / 16 / 20 | 8 / 12 / 16 |

In einem kompakten Bereich sinkt die Stufe `1/3` von 28 auf 24 px, die geringste Höhe der Skala. Alle Werte finden Sie in der Referenz [Vertikale Größenwerte](/de/guide/size-and-type/vertical-sizing/).

Die Anzeigedichte passt alle Maße zusammen an. Verkleinern Sie für die kompakte Ansicht weder die Schrift noch `rem` einzeln. Vermeiden Sie auch `size="1/2"` an jeder Komponente sowie nach Augenmaß gewählte Schriftgrößen. Sonst passen ihre Bestandteile nicht mehr zur selben Größenstufe.

## Nur auf dem Desktop

Die kompakte Dichte wirkt auf dem Screen ab 60rem (960 px). Auf einem Smartphone ist die Dichte bereits hoch: Die Kontrolldimension `1` beträgt 36 px, der Haupttext 14 px. Es ist nicht möglich, noch weiter zu reduzieren, da sonst der Finger Schwierigkeiten haben würde, auf eine Taste zu klicken. Daher ändert sich auf engen Screens `compact` nichts. Schränken Sie das Browserfenster mit dem obigen Beispiel auf die Breite eines Smartphones ein: beide Spalten werden identisch.

## Explizite Größen haben Vorrang

`size` • bei der Komponente • stärkerer Dichtegebiet

Soll eine Komponente ihre Größe auch in einem kompakten Bereich behalten, setzen Sie `size`. Die normale Skala gilt dann für die Komponente und ihren gesamten Inhalt. Eine Schaltfläche mit `size="1"` ist auch im kompakten Bereich 40 px hoch.

Die Größen, die der Komponente ihre Teile (z. B. das Löschen-Symbol im Feld, die Seitenleiste, das Untermenü) zuweist, sind nicht explizit: Sie gehen zusammen mit der Dichte und der Komponente.

Mit `data-sf-density="normal"` erhält ein ganzer Unterbereich in einer kompakten Oberfläche die normale Größenskala zurück, etwa die Artikelvorschau in einer Verwaltungsoberfläche.

:::example {id="guide/density/explicit-size" label="Explizite Größen haben Vorrang" preview=inline}
:::

## Breite und Größenstufe

Bei einigen Komponenten steht `size` für die Breite. Beim seitlichen Bedienfeld (`sf-drawer`) gibt `size` die Breite des Panels an. Ein solches `size` setzt die Anzeigedichte nicht zurück: Ein Bedienfeld mit `size` bleibt innerhalb eines kompakten Bereichs kompakt. Ein explizites `size` an einem darin enthaltenen Bedienelement hat weiterhin Vorrang. Das Fenster (`sf-modal`) bietet keine Größenoption, daher beeinflusst das Attribut `size` dort auch die Anzeigedichte nicht.

## Eingeblendete Bedienelemente

Menüs, Dropdown-Listen, Fenster und Schirme von Komponenten werden häufig am Ende der Seite platziert, außerhalb der Bereiche, in denen sie angezeigt werden. Sie beanspruchen jedoch den Raum des Ortes, von dem sie ausgeöffnet wurden: ein Menü einer kompakten Schaltfläche – kompakt, ein Schirm, der aus einer kompakten Zone geöffnet wurde – bleibt kompakt.

:::example {id="guide/density/popups" label="Eingeblendete Bedienelemente"}
:::

## Siehe auch

- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/): Größenstufen und die zugehörigen Komponentenbestandteile.
- [Vertikale Größenwerte](/de/guide/size-and-type/vertical-sizing/): Höhe der Bedienelemente und Zeilenhöhe je Stufe.
- [Adaptive Größen](/de/guide/size-and-type/adaptive-sizing/) – wie Größen sich zwischen Telefon und Computer ändern.
