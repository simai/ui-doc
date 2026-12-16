---
title: "Was ist eine Komponente?"
description: "Eine Komponente ist ein wiederverwendbares Oberflächenelement, dessen Gestaltung sich in das Farbschema einfügt."
---

# Was ist eine Komponente?

Hier erfahren Sie, wie eine Komponente auf die Seite gelangt, welche Teile sie umfasst und wie sie intern aufgebaut ist.

## Was ist eine Komponente?

Eine Komponente stellt ein fertig gestaltetes Oberflächenelement bereit, das sich an das Farbschema anpasst. Sie müssen es daher nicht für jede Seite neu aufbauen. Dieses Kapitel ordnet Komponenten in die Ebenen des Frameworks ein.

Eine **Komponente** ist ein wiederverwendbares Oberflächenelement mit festem HTML-Aufbau und definierter Gestaltung. Beispiele sind Schaltflächen, Eingabefelder, Kontrollkästchen, Benachrichtigungen und Registerkarten. Die Komponente legt Aussehen und Bestandteile des Elements fest.

Die Werte einer Komponente stammen aus den zuvor beschriebenen Ebenen:

- **Tokens** liefern Farben, Größen, Radien, Schatten und Zeitwerte. Siehe [Tokens, Farben und Farbschemata](/de/guide/colour/) und [Größen, Abstände, Typografie und Form](/de/guide/size-and-type/).
- **Hilfsklassen** ordnen die Teile innerhalb der Komponente an. Siehe [Wer legt das Layout einer Komponente fest?](/de/guide/utilities/layout/#wer-legt-das-layout-einer-komponente-fest).
- **Komponenten-CSS** ordnet die Tokens den einzelnen Teilen zu und gestaltet Varianten und Zustände.
- **JavaScript** ergänzt gezielt das benötigte Verhalten. Es kann etwa ein Feld mit seiner Beschriftung verknüpfen, eine Eingabemaske aktivieren oder nach dem Zurücksetzen eines Formulars die Darstellung aktualisieren.

Komponenten greifen auf dieselben Tokens wie der Rest der Seite zu und übernehmen Änderungen am Farbschema und an der Sprache.

So ordnet sich die Komponente in die Ebenen des Frameworks ein:

| Stufe | Funktion | Beispiel |
| :--- | :--- | :--- |
| Nutzprogramm | Eines Eigenschafts | `gap-2`, `flex`, `shadow-raised` |
| Komponente | Struktur und Formatierung eines ganzen Elements | `.sf-button`, `.sf-input` |
| Smart-Component | Verhalten, Zustand und Ereignisse auf der gleichen Ebene der Klassen | `<sf-button>` |

Die Komponente speichert keine Anwendungsdaten und trifft keine fachlichen Entscheidungen. Den Feldwert verwaltet das native `<input>`, das Formular sendet der Browser ab, und Anfragen an den Server steuert das Projekt.

**Siehe auch:** [Anordnung der Komponententeile](/de/guide/utilities/layout/#wer-legt-das-layout-einer-komponente-fest) und [Smart-Komponenten](/de/guide/smart-components/) für Verhalten auf Basis derselben Klassen.

## Wie die Komponente auf die Seite gelangt

Der Komponenten-Element wird **im Markup über eine Klasse** hinzugefügt: Man muss die Dateien nicht manuell einbinden. Der Loader (siehe [Wie funktioniert der Loader](/de/guide/connection/loader/)) analysiert die Seite und erkennt, sobald der Root-Klasse der Komponente begegnet, die zugehörigen CSS- und JavaScript-Dateien. Jeder Komponente ist eine Regel zugeordnet: beispielsweise wird eine Schaltfläche geladen, wenn im Attribut `class` der Wert `sf-button` vorkommt, ein Feld, wenn der Wert `sf-input` vorkommt.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Änderungen speichern</span>
</button>
```

Wenn die Markierung später eintritt (z. B. beim Server), verarbeitet der Loader sie.

Ein JavaScript-Element eines gewöhnlichen Komponenten findet seine Elemente selbst – sowohl bestehende als auch später hinzugefügte – und bindet sich an sie einmal. Zum Beispiel liefert das Feld beim Binden dem Kontrolle einen Identifikator und verknüpft ihn mit einer Unterschrift und einem Hinweis (siehe [Formularfelder](/de/guide/components/form-fields/)).

**Siehe auch:** [Wie funktioniert Loader](/de/guide/connection/loader/) – Loader; [Wie Tools auf die Seite gelangen](/de/guide/utilities/loading/) – wie Loader Tools integriert.

## Aufbau aus Wurzelelement, Teilen, Modifikatoren und Zuständen

Jeder Komponente wird eine Grammatik der Namen zugeordnet. Mit ihr können Sie aus der Klasse erkennen, ob es sich um eine Wurzel, einen Teil, eine Variante oder ein Zustand handelt.

| Was | Wie schreibt man es | Beispiel |
| :--- | :--- | :--- |
| Wurzel | `sf-<Komponente>` | `sf-button`, `sf-input`, `sf-checkbox` |
| Teil | `sf-<Komponente>-<Teil>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| Modifikator | `sf-<Komponente>--<Wert>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| Größenmodifikator | `sf-<Komponente>--size-<Stufe>` | `sf-button--size-1`, `sf-input--size-1/2` |
| Status | kurzer Klasse ohne Präfix oder natives Merkmal | `error`, `active`, `loading`, `disabled`, `:disabled` |
| Allgemeine Klassen | ohne Komponentenpräfix | `sf-icon`, `radius-rounded` |

Die Wurzel ist das, was der Loader sieht und an das sich alles sonst anschließt. Teile werden durch einen Bindestrich vom Namen der Wurzel abgeleitet: `sf-input-label`, `sf-input-text`, `sf-input-field`, `sf-input-hint-text-wrap`. Modifikatoren werden durch zwei Bindestriche geschrieben und wählen eine Variante aus. Zustand ist ein eigenes kurzes Wort: Es ist nicht mit einem Komponentenverweis verbunden, da „Fehler“ oder „geklickt“ überall dasselbe bedeuten.

Beispiel für das Feld ganz:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Arbeitsplatz-E-Mail</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="name@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">Nur für Benachrichtigungen verwenden</span>
</label>
```

Hier sieht man alles sofort: der Root `sf-input` mit zwei Modifikatoren (Größe und Art), Teile `sf-input-label`, `sf-input-text`, `sf-input-field`, `sf-input-hint-text-wrap`, die Gesamt-Icon `sf-icon` und die Layout-Tools (`flex`, `flex-col`, `items-cross-center`, `transition`).

**Nutztools in der Komponentenstruktur – Teil der Struktur der Komponente.** Die Ausrichtung von Teilen (Zeile oder Spalte, Ausrichtung) einer Komponente wird aus den Nutztools abgeleitet und nicht im eigenen CSS wiederholt. Deshalb stehen in den Beispielen aus dem Handbuch die Nutztools direkt an den Teilen der Komponente, und bei der Übertragung müssen sie erhalten bleiben.

Die vollständige Liste an Teilen und Modifikatoren jedes Komponenten befindet sich im Abschnitt „Öffentliche Klassen“ der Seite im Komponentenhandbuch (`/ru/components/…`).

**Siehe auch:** [Definition](/de/guide/utilities/what-is/#definition) – Unterschied zwischen Utility und Modifikator; [Einstellungen: allgemeine Sprache der Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten) – Einstellungen; [Zustände](/de/guide/components/states/) – Zustände.

## Bestandteile einer Komponente

Dieses Kapitel zeigt die interne Struktur des Komponenten: die Variablen, über die Varianten und Zustände den Erscheinungsbild ändern, Kaskaden-Schichten und den Komponenten-Quellcode-Ordner.

### Komponentenvariablen

Der Komponente schreibt den Farbwert oder den Abstand nicht direkt in der Regel. Jeder Teil liest **seine eigene Variable** und die Optionen sowie die Zustände ändern lediglich ihren Wert:

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

Der Variablenname wird aus den Teilen `--sf-button--background-color`, `--sf-input-field--border-color`, `--sf-checkbox-box--border-color` gebildet. Der Wert wird aus dem Token abgerufen: Rolle der Farbe (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), Stufe der Transparenzskala oder der Größenskala. So ändern Variante, Zustand und Thema eine Variable und streiten nicht miteinander um die Eigenschaft.

Variablen gibt es in zwei Arten.

- **Öffentliche** – mehrere Variablen, die ein Komponenten für die Konfiguration anbietet: Farben, Rahmen, Rundung, Abstände. Nach dem Block folgt ein Bindestrich: `--sf-badge-color`, `--sf-button-radius`. Die Namen sind stabil: eine Variable kann nur über die Änderungsprotokolle und mit einer Warnung umbenannt oder entfernt werden. Der Framework legt diese Variablen nicht fest, daher werden die Werte entweder direkt an die Komponente oder an einen übergeordneten Vater gesetzt. Öffentliche Variablen verändern das übliche Erscheinungsbild, während Mausaufhoben, Fokus, Unzugänglichkeit und Fehler überlagert werden, sodass die Zustände weiterhin sichtbar bleiben.
- **Interne** – alle anderen, mit zwei Bindestrichen nach dem Block (`--sf-button--background-color`). Dies ist die Leitung des Komponenten: Modifikatoren weisen ihnen Werte zu, während Teile diese lesen. Ihre Namen und Struktur können in jeder Ausgabe verändert werden, weshalb ein Projekt sie nicht festlegt.

```css
/* Knöpfe in den Tarifkarten – mit größerem Rundungseffekt */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

Auf der Seite des Komponenten werden die öffentlichen Variablen im Abschnitt „Variablen → Einstellungen“ und die internen im „Gerät“ zusammengefasst. Nicht alle Komponenten verfügen über öffentliche Variablen. Der allgemeine Ansicht des Projekts wird durch allgemeine Tokens beeinflusst, während der tiefere Ansicht des Smart-Components durch seinen Vorlage (siehe [Wie das Design ändern](/de/guide/colour/themes/#das-design-ändern)) bestimmt wird.

### Kaskadenebenen

Die Stile der Komponenten liegen in den kaskadierten Schichten des Frameworks (Reihenfolge der Schichten siehe [Kaskadierte Schichten](/de/guide/colour/cascade-layers/)): `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states`. Füllung, Rand und Farbe – in `sf.paint`, bis zu den Hilfsfunktionen, weshalb die Hilfsfunktion Farbe die Komponente überschreibt; Geometrie – in `sf.components`, nach den Hilfsfunktionen. Reaktionen auf Maus-Position, Fokus, Klick und Unzugänglichkeit – in `sf.states`. Der Schicht Zustände steht an letzter Stelle, weshalb der Zustand immer sichtbar ist, selbst wenn ein längerer Selektor für den Zustand angegeben ist.

### Komponentenordner im Quellcode

Dies gilt für die, die die Quellcode des Frameworks lesen oder einen Komponente dafür schreiben. Die Komponente befindet sich in `src/component/<Name>/`:

| Datei oder Ordner | Zweck |
| :--- | :--- |
| `index.js` | Eingangs-Punkt: bindet Styles und Skript ein |
| `rule.js` | Regel Loader: Zu welchem Klassentyp soll sich der Loader verbinden? |
| `scss/` | Stile; `index.scss` verbindet die Dateien `_css__…` und gegebenenfalls `_var__…` |
| `js/` | Skript des Komponenten, falls erforderlich |
| `json/<Wurzel>.utility.json` | Welche Komponentenlayout-Tools legen ihre Teile (z. B. `buttons/json/button.utility.json`) an, wenn es gibt? |
| `docs/docs.md` | Hinweise für Entwickler: Annotation, öffentliche Achsen, Zustände, falls vorhanden |

Die veröffentlichte Version `ui` wird aus diesen Quellen zusammengesetzt und wird nicht manuell bearbeitet (vgl. [Quelle und fertige Dateien](/de/guide/connection/delivery/#quellcode-und-fertige-dateien)).

**Siehe auch:** [Kaskadenebenen](/de/guide/colour/cascade-layers/) und [Quelldateien und ausgelieferte Dateien](/de/guide/connection/delivery/#quellcode-und-fertige-dateien).
