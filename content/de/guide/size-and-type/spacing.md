---
title: "Abstände"
description: "Abstände haben zwei Aufgaben: Sie gliedern benachbarte Inhalte und schaffen Platz innerhalb eines Elements."
---

# Abstände

Der Raum im Interface erfüllt zwei unterschiedliche Funktionen. **Der Abstand** zeigt, wie stark zwei benachbarte Elemente miteinander verbunden sind. **Der innerer Abstand** trennt das Inhalt vom Rand seines Containers. Dieser Abschnitt bietet eine Skala und Regeln für beide Funktionen.

## Abstandsskala

Alle Abstände verwenden die adaptive Skala `--sf-space-*`. Die Stufen `0`, `1/4`, `1/3`, `1/2`, `1` bis `8` folgen derselben Schreibweise wie in [Aufeinander abgestimmte Stufen](/de/guide/size-and-type/scales/#aufeinander-abgestimmte-stufen). Die Stufe `1` ist der übliche Abstand und liegt nahe an der Schriftgröße des Fließtexts.

| Stufe | Mobiler | Desktop |
| :--- | ---: | ---: |
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

Vollständige Tabelle – im Handbuch [„Werte der Intervalle“](/de/guide/size-and-type/spacing-scale/). Die Einheiten für Abstand und Lücke (`p-*`, `m-*`, `gap-*`, `space-y-*`) ziehen ihre Werte aus dieser Skala: `gap-2` ist `gap: var(--sf-space-2)`. Syntax – in [Aufbau des Namens der Einheit](/de/guide/utilities/naming/) und [Werte](/de/guide/utilities/values/).

- Es ist nicht erlaubt, Ihre numerische Skala über `--sf-space-*` zu legen: im Projekt würden zwei Reihen von Intervallen entstehen, die manuell abgestimmt werden müssten.

## Das übergeordnete Element bestimmt den Abstand

Der Komponente wird standardmäßig kein externer Abstand zugewiesen. Der Abstand beschreibt das Verhältnis zwischen zwei Nachbarn und nicht eine Eigenschaft eines einzelnen Nachbarn. Die gleiche Karte in der Leiste und in der Seitenleiste liegt im Abstand zu ihren Nachbarn unterschiedlich, und das wird vom jeweiligen Datenstrom bestimmt, in dem sie enthalten ist.

Im Inhaltsfluss richtet sich der Abstand danach, wie eng benachbarte Elemente inhaltlich zusammengehören:

| Token | Rolle | Verhältnis | Bis `lg` | Ab `lg` |
| :--- | :--- | :--- | ---: | ---: |
| `--sf-content--space-text` | `text` | Normaler Textrhythmus | 12px | 16px |
| `--sf-content--space-related` | `related` | Enge miteinander verbundene Elemente eines Blocks | 16px | 20px |
| `--sf-content--space-block` | `block` | Autonome Module innerhalb eines Abschnitts | 16px | 24px |
| `--sf-content--space-section` | `section` | Beginn eines neuen Abschnitts | 24px | 32px |

So wählen Sie den Abstand:

- Text nach Text — `--sf-content--space-text`;
- Unterschrift, Steuerungselement oder Erläuterung innerhalb eines Blocks — `--sf-content--space-related`;
- Tabelle, Benachrichtigung, Beispiel, Karte oder anderer selbstständiger Block neben einem ähnlichen Block — `--sf-content--space-block`;
- neuer semantischer Abschnitt – `--sf-content--space-section`.

Jede Rolle liegt auf der Stufe der Skala `--sf-space-*`, weshalb die gleiche Intervall in der Zuordnung die Hilfsfunktion dieser Stufe liefert:

| Rolle | Stufe der Skala | Hilfsklasse für den Abstand |
| :--- | :--- | :--- |
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

Zum Beispiel ein Flow aus unabhängigen Blöcken eines Abschnitts – `flex flex-col gap-3`. Wenn ein Projekt die Rolle neu konfiguriert, folgt die Utility nicht: Sie liest die Stufe, nicht die Rolle. In einem solchen Projekt wird der Intervall des Flows über die Rolle im CSS definiert, wie im folgenden Beispiel gezeigt.

Der Intervall wird **einmal an der Grenze** zwischen den Nachbarn festgelegt. Die Abstände der unteren Kante des ersten Blocks und der oberen Kante des zweiten Blocks werden nicht addiert.

Beispiel zeigt einen Artikelfluss, bei dem der Intervall nur durch den oberen Abstand des nächsten Nachbarn festgelegt wird:

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

Selektoren gehören dem Projekt an und werden als Beispiel dargestellt. Der Framework erfordert keine spezielle Klasse zur Umhüllung.

## Textfluss

Für die normale Markierung legt das Framework bereits den Textrhythmus fest:

- Absätze, Listen, Tabellen und Zitate erhalten den unteren Außenabstand `--sf-text--space-bottom` für den Textfluss;
- Überschriften `h2`–`h6` erhalten einen oberen Abstand `--sf-heading--space-top` (Absatzabstand) und einen unteren Abstand `--sf-heading--space-bottom` (Textabstand);
- `h1` hat keinen oberen Außenabstand, da diese Überschrift meist am Seitenanfang steht.

Der Titel und sein Text bilden eine einzige Gruppe: nach dem Titel folgt ein textlicher Abstand, vor dem Titel ein Abstand zum Trennen.

Diese Variablen verweisen auf Rollen aus [Intervall wählt Eltern](#das-übergeordnete-element-bestimmt-den-abstand), weshalb der Projekt, der die Rolle ändert, auch den Textfluss ändert:

- `--sf-text--space-bottom` verweist auf `--sf-content--space-text`;
- `--sf-heading--space-top` verweist auf `--sf-content--space-section`;
- `--sf-heading--space-bottom` verweist auf `--sf-content--space-text`;
- `--sf-heading--margin` — kompatibles Name für `--sf-heading--space-top`.

Für den Abstand zwischen autonomen Blöcken nehmen Sie `--sf-content--space-*`, nicht die Headervariablen. Wie das Kernformatierungstext ohne Klassen beschrieben ist, siehe [„Standardtext“](/de/guide/size-and-type/default-text/).

## Was Sie vermeiden sollten

- Legen Sie nicht allen Komponenten denselben `margin-bottom` zu.
- Nehmen Sie keinen Abstand zwischen den Überschriften für jede Paar von Blockelementen.
- Ändern Sie die Intervalle innerhalb des untergeordneten Komponenten nicht, wenn der Abstand das Verhältnis dieses Komponenten zu dem benachbarten Element beschreibt.

## Innenabstand eines Blocks

Der innerer Abstand des Blocks (Karte, Panel) wird von der gleichen Stufe wie sein Winkel genommen, und jeder eingebettete Level wird auf die nächste Stufe unten verschoben. Diese Regel der Hierarchie wird gemeinsam mit den Radien in [Hierarchie: Abstand und Winkel einer Stufe](/de/guide/size-and-type/borders-and-radii/#verschachtelung-innenabstand-und-eckenradius-aus-derselben-stufe): Abstand und Winkel – eine Lösung.

## Innenabstand von Bedienelementen und gemeinsame Ausrichtung

Die Abstände innerhalb eines Bedienelements richten sich nach seiner [Größenstufe](/de/guide/size-and-type/size-ladder/#größenstufen-für-die-bestandteile-einer-komponente). Für den horizontalen Innenabstand gilt `--sf-ui-S--space-x`, für den Abstand zwischen Symbol und Beschriftung `--sf-ui-S--text-space-x`. Der vertikale Innenabstand hängt von der Anzeigedichte ab.

Der vertikale Abstand **gibt dem Rahmen Platz**:

```text
vertikaler Abstand = (H − L) / 2 − Rahmen
```

Daher ergibt sich die Höhe von 40 px des Kontrols wie `1 + 7 + 24 + 7 + 1`: Rahmen, Abstand, Zeile, Abstand, Rahmen. Wenn das Inhalt jedoch auf `L − 2` reduziert wird, ist jedes Bild im Kontrol um 2 px kleiner als ein anderes Bild irgendwo sonst.

**Zusammengehörende Elemente haben gemeinsame Ausrichtungslinien.** Das gilt für ein Feld und seine geöffnete Liste ebenso wie für Beschriftung und Bedienelement oder eine Zeile und ihre Überschrift. Fügt der umgebende Container einen Innenabstand oder Rahmen hinzu, etwa bei einer Liste innerhalb eines Bedienfelds, gleicht der Inhalt diesen aus:

```text
innerer Abstand = Abstand des Nachbarn + Rahmen des Nachbarn − Abstand des Containers
```

Daher beginnt das Element des Dropdown-Felds die Grafik dort, wo das Feld selbst beginnt, der Hinweis – dort, wo der Wert im Feld beginnt, und die Kontrollkästchen befindet sich an der Achse der Pfeilspitze des Feldes. Die Position wird anhand des Grafikzeichens gemessen, nicht an der Schaltfläche um das Feld herum.

## Siehe auch

- [Größenstufen für Komponentenbestandteile](/de/guide/size-and-type/size-ladder/#größenstufen-für-die-bestandteile-einer-komponente): Maße der einzelnen Teile eines Bedienelements.
- [Verschachtelung: Innenabstand und Eckenradius aus derselben Stufe](/de/guide/size-and-type/borders-and-radii/#verschachtelung-innenabstand-und-eckenradius-aus-derselben-stufe) erläutert, wie die beiden Maße zusammenpassen.
- [Wie ist der Name der nützlichen Anwendung ](/de/guide/utilities/naming/) strukturiert und [Werte ](/de/guide/utilities/values/) – Anwendungseinstellungen für Abstände und Spaziergänge.
- [Abstandswerte](/de/guide/size-and-type/spacing-scale/): alle Stufen von `--sf-space-*` für schmale und breite Ansichten.
- [Zwischenräume](/de/utilities/grid-and-flexbox-utilities/gap/): die Hilfsklassen `gap-*` im Katalog.
