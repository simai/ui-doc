---
title: "Markup und Vorlagen"
description: "Markup und Lit-Vorlagen für Smart-Komponenten, sichtbare Zustände, statische Anfangsansicht und Übernahme durch den Browser."
---

# Markup und Vorlagen

Der Standard sieht HTML-Vorlagen mit den CSS-Klassen des SIMAI Framework vor. Die Vorlagen werden beim Build kompiliert. Die ausgelieferten Smart-Komponenten erzeugen ihr Markup derzeit noch in JavaScript (`js/templates/`). Ihr anfängliches Erscheinungsbild ist als Snapshot hinterlegt (siehe [Erste Darstellung und verzögertes Laden](/de/guide/smart-components/first-paint/)). Hier erfahren Sie, wie Vorlagen aufgebaut sind, wie sich der Zustand im Markup ablesen lässt und welches statische HTML der Server ausgibt.

## Die Standardvorlage liefert das Markup

Vorlage `default` ist eine Markierung eines Komponenten, geschrieben in CSS-Klassen des SIMAI Framework. Die Klassen bleiben ein gemeinsamer visueller Sprach, weshalb einem neuen Smart-Komponente zunächst kein klassifizierter Komponente benötigt wird.

## Vorlagensyntax

| Eintrag | Was tut? |
| :--- | :--- |
| `{{name}}` | Text oder ein Teil des Attributwerts |
| `:attr="name"` | Attribut aus dem Wert; `false`, `null` und leere Zeichenkette entfernen das Attribut; bei `checked`, `value` und `disabled` wird das Eigentum gesetzt |
| `@event="action"` | startet die Aktion aus `behaviour.js` |
| `if="name"` | Element existiert, nur solange der Wert wahr ist |
| `each="item in name" key="item.id"` | Element wird für jede Aufnahme wiederholt; `key` ist erforderlich |
| `<x-include name="…">` | fügt einen Teil des Templates ein, der durch die allgemeine Eigenschaft mitgebracht wird |

- Der Name im Template ist eine Einstellung, ein Wert oder ein berechneter Wert aus `behaviour.js`. Erlaubt sind `!name` und `a || b`; komplexer ist ein berechneter Wert.
- Ein eingebetteter `each` aus einer anderen Liste ist erlaubt: `each="column in columns"`.
- Innerhalb des Schleifenkorpus `{{row.x}}`, `:attr="row.x"` und `@event="action(row)"` sehen den Datensatz, während der Zustand des Datensatzes gelesen wird als `{{row.@current}}`.
- Das Textfeld, in dem der Benutzer eingeht, erhält `:value`, solange es keinen Fokus hat – der Cursor springt nicht.
- Lit-Template innerhalb von JavaScript – eine Übergangsform für bestehende Komponenten.

**Muster werden in Lit kompiliert.** Der Standard definiert den Syntax der Muster, nicht den Render-Driver. Die Erstellung wandelt jedes Muster in ein Lit-Muster um, und Aktualisierungen, Wiederholungen nach Schlüsseln, Ereignisse sowie die Aufzeichnung von Attributen und Eigenschaften werden durch Lit ausgeführt. Die nächste Erstellung kann in einen anderen Renderer kompiliert werden, wobei dabei kein Manifest oder Muster geändert wird. Der Standard verfügt über keinen eigenen Render-Driver.

Der folgende Beispiel zeigt den Syntax eines Templates, nicht die Markierung des bereitgestellten `sf-switch`:

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## Zustand am Markup erkennen

Der Zustandsansicht ergibt sich aus der selbst definierten Struktur: `:checked`, `[disabled]`, `[aria-*]`, Attribute oder Klassen, die der Vorlage geschrieben werden. Der Zustand hängt nicht von der Klasse ab, die später durch einen Skript hinzugefügt wird.

- **Sichtbare Zustände**, die keine Werte sind – an der Grenze des Bereichs, erbt, wird etwas über ein Element gezogen – werden als Hostattribute deklariert:

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  Sie haben keinen Wert und senden `change`.
- Komponente, deren Art sich in einem bestimmten Zustand ändert, muss diesen auf dem Host widerspiegeln und in `host-states` melden. Die Prüfung lehnt eine Zustandsklasse ab, die einen Skript ausgibt.
- Das Focus-Ring zeichnet `:focus-visible`, nicht eine Klasse aus dem Skript.

## Statisches Markup

**Was macht das Builden?** Jeder Beispiel jedes Bauelements öffnet im Browser und speichert das gezeichnete als statischen HTML-Code – als Screenshot, der mit den Quellen committet und mit dem Bauelement bereitgestellt wird (detailliert in [Screenshot beim Builden](/de/guide/smart-components/first-paint/#momentaufnahme-beim-build)).

| Datei | Was ist darin enthalten? |
| :--- | :--- |
| `static/<Vorlage>/<Beispiel>.html` | Vorlage der Beispielformatierung |
| `static/<Vorlage>/<Beispiel>.skeleton.html` | Skelett eines Beispiels – dem Komponenten, dessen Daten später eintritt |
| `static/sheets.json` | Welche Stil-Tabellen sind für die Markierung erforderlich (Kernel, Komponente, Symbole, Familien von Hilfsfunktionen) und ist eine Thema-Klasse für `<html>` erforderlich? |

Ein `core.css` reicht nicht aus: dem Schalter bedürfen noch zehn Tabellen und die Klasse `theme-light` oder `theme-dark` auf `<html>`.

**Wer druckt.** Statische Markierung – die erste Darstellung der Komponente. Diese wird von Servern (Larena, Bitrix) generiert, von statischen Seiten Docara und von Dokumentationen der Klassenkomponenten – oder von Templates, die direkt aus den Einstellungen generiert werden, die als für den Server sicher markiert sind.

**Was statisch dargestellt werden kann.** Vorlage, in der jedes Name eines der folgenden ist:

- Konfiguration;
- Wert mit dem Standardwert;
- Berechnetes Wert, das klar von Einstellungen (`"computed": {"state-classes": {"from": ["checked", "disabled"]}}`) abhängig ist, einmal im Template-Syntaks oder zweimal – im JavaScript und auf dem Server – gespeichert.

Listen und Objekte kommen als JSON-Insel `<script type="application/json" data-sf-settings>` auf dem Host an; der Element liest sie bis zur ersten Rendernachbildung. Für Daten, die der Browser allein kennt (Größen, Fokus, Portdaten), gibt es eine statische Ersatzlösung – ein Vorlage `skeleton.html`, deren Rahmen dem Rahmen des geladenen Komponenten entspricht; siehe [Erster Frame und lazy Loading](/de/guide/smart-components/first-paint/).

## Markup im Browser übernehmen

Aktiver Element über einer statischen Markierung:

1. nimmt oder ersetzt in der ersten Darstellung die statischen Kinder mit dem Hinweis `data-sf-static`, in einem einzigen Frame, und wird niemals neben ihnen dargestellt;
2. gibt den gleichen DOM bei den gleichen Einstellungen;
3. **nimmt die ersten Werte aus den Hostattributen**, und nicht aus den statischen Kindern, weshalb eine Unstimmigkeit das Zustandsverhalten nicht umkehren kann;
4. **sendet in das Formular den gleichen Wert**, wie die statische Markierung.

Die Capture-Instanz wird einmal generiert und bildet die Grundlage aller Smart-Elemente: eine im ausgegebenen Eltern enthaltene Teilung nimmt ihre eigene Layout-Teilung auf und wird nicht erneut gezeichnet. Das Kernsystem verbirgt keine Seite, auf der statische Layout-Informationen oder Skelette vorhanden sind. Nur unbestimmte Elemente ohne Layout- oder Skelettinformation können versteckt werden.

So sieht der angebotene `sf-switch` (Beispiel `reference`, Datei `static/default/reference.html`) aus; der Server druckt diese Datei, nicht die Annotation, die nach dem obigen Muster erstellt wurde:

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

Zunächst die Regel „Zustand ist aus der Markierung sichtbar“, dann die Statische Analyse: ein Template, das dem Skript den Zustand überlässt, kann statisch nicht gezeichnet werden – ein eingeschaltetes Schalter würde statisch als ausgeschaltet dargestellt werden.

## Geltungsbereich bei E-Mails

Die Stil-Tabellen des SIMAI Frameworks verwenden `@layer`, `var()`, `:has()` und `light-dark()`, wobei E-Mail-Clienten diese zusammen mit den Formularen entfernen. Der E-Mail-Ansichts-Element-Design ist ein separater Vorlage mit integrierten Stilen, der einen separaten Schritt im Aufbau darstellt.

## Siehe auch

- [Aussehen](/de/guide/smart-components/look/) – bei welchem Template eine Änderung erforderlich ist und bei welchem die Konfiguration.
- [Einträge: Zeilen und Knoten](/de/guide/smart-components/entries/) – Status des Eintrags `row.@current`.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfungen der statischen Markierung und des Greifens.
