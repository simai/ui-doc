---
title: "Eine eigene Smart-Komponente"
description: "Mit SF.smart, SF.SfBaseElement, SF.html, SF.render und SF.nothing entwickeln Sie eigene Smart-Komponenten auf Basis der gemeinsamen Laufzeit."
---

# Eine eigene Smart-Komponente

Sie können eine eigene Smart-Komponente auf derselben Basis wie die Framework-Komponenten entwickeln. Sie übernimmt Einstellungen aus Attributen, folgt der Seitensprache und rendert eine Vorlage. `SF.smart` stellt die Basisklasse und Hilfsfunktionen bereit. Die Klasse und die Vorlagenfunktionen sind auch direkt unter `SF` verfügbar.

## Aufruf

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'Gast'}}; }
  template() { return html`<p>Guten Tag, ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| Name | Bedeutung |
| :--- | :--- |
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Basisklasse für Smart-Elemente. Eine abgeleitete Klasse deklariert Einstellungen in `static get props()`, erzeugt ihre Darstellung mit `template()` und registriert ihren Tag über `define(tag)`. |
| `SF.smart.html`, `SF.html` | Der Template-Tag, mit dem Smart-Elemente gezeichnet werden (Lit). |
| `SF.smart.render`, `SF.render` | Zeichnet die Vorlage in den Knoten: `render(Vorlage, Knoten)`. |
| `SF.smart.nothing`, `SF.nothing` | Leeres Feld im Template: nichts wird gezeichnet. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | Lesen von Attributwerten: Ja oder Nein, Zahl, ein ausgewähltes erlaubtes Wert, JSON, Name des Attributs aus dem Namen des Eigentums. |

## Verfügbarkeit

Grundlage von Smart-Komponenteen: nach dem ersten Smart-Element auf der Seite oder nach [`await SF.loadSmartBase()`](/de/guide/functions/loading/smart-base/). Auf einer Seite ohne Smart-Elemente und ohne diesen Aufruf `SF.smart` gibt es keine.

## Beispiel

Die Komponente des Projekts `project-greeting` wird der Name aus dem Attribut entnommen und ein Hallo wird dargestellt. Die Schaltfläche ändert das Attribut – die Komponente wird neu gezeichnet, der Protokoll zeigt den neuen Namen an.

:::example {id="guide/functions/smart" label="Eine eigene Smart-Komponente" preview=sandbox log_console=true}
:::

## Sonderfälle

- Verwenden Sie für Tags Ihres Projekts ein eigenes Präfix. `sf-` ist für Komponenten des Frameworks reserviert.
- Der Loader lädt die Projektdateien nicht: Der Projekt-Component-Skript verbindet sich selbst. Um dass der Loader den Component über den Tag lädt, muss das Projekt den Component als Paket formatieren (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)).

## Siehe auch

- [Komponentenmodell](/de/guide/smart-components/model/) – aus welchen Teilen ein smartes Komponente besteht.
- [Verbindung mit dem Projekt](/de/guide/connection/project-setup/) – wo die Grenze zwischen Framework und Projektkomponenten liegt.
