---
title: "Smart-Komponente im Layout"
description: "Eine Smart-Komponente ins Layout einsetzen und die im Manifest deklarierten Eigenschaften und Schnittstellen verwenden."
---

# Smart-Komponente im Layout

Hier erfahren Sie, wie eine Smart-Komponente als Layoutknoten eingebunden wird und wie der Renderer diesen Knoten darstellt.

## Smart- und Zusammensetzungs-Komponenten im Layout

Smart-Komponentee werden über einen deklarativen Vertrag als Knotentypen in die Vorlage eingefügt. Diese Kapitel beschreibt die Funktionsweise; das Verhalten von Smart-Komponenteen, ihre Ereignisse, ihre Zustände sowie die Host-Ports werden in der Abschnitt über Smart-Komponenteen beschrieben (vgl. [Bauvorgänge](/de/guide/smart-components/assemblies/) und [Daten vom Server](/de/guide/smart-components/data/)).

Das Vorhandensein eines Bausteins in der Referenzdatenbank bedeutet allein nicht, dass er in einen Slot des Bauplans eingesetzt werden kann: Ein veröffentlichter und überprüfter deklarativer Vertrag ist erforderlich.

## Deklarativer Vertrag

Ein Smart-Komponente kann in einen Layout eingefügt werden, **sofern er einen deklarativen Vertrag publiziert**: In seinem Manifest existiert ein Abschnitt mit dem Namen `composition.declarative`, der den Typ, die erlaubten Einstellungen, Slots, Renderer und Ressourcen enthält. Das Framework erstellt aus diesem Abschnitt ein Manifest für einen Kompositions-Typ (`compositionTypeFromSmartManifest`).

Der Abschnitt enthält unbedingt `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer` und `assets`; optional – `presentation`, `data`, `events`, `persistence` und `host_port` (Anbindung an die Anwendung, siehe [Ports und Testmengen](/de/guide/standards/ports/)).

Vertragsregeln:

- In `props` werden nur die Konfigurationseinstellungen aufgenommen, die in `composition.declarative.props` aufgeführt sind; jede davon ist im Abschnitt `inputs` des Komponentenmanifests deklariert. Jede andere Einstellung, selbst wenn sie im XML-Schema der Komponente vorhanden ist, wird mit dem Code `schema_additional_property` abgelehnt;
- Wert der Einstellung entspricht dem Typ des Attributs im Manifest: String wird als String eingegeben (`"size": "1"`); Zahl `1` wird mit dem Code `schema_enum` abgelehnt, logisch — `true` oder `false`;
- Die Daten, die vom Anwendungskomponente (z. B. Zeilen und Spalten einer Tabelle) kommen, werden durch eigene Datenkontrakte der Komponente beschrieben, nicht durch Attribute.
- Die Ereignisse werden explizit aufgeführt und werden aus dem Abschnitt `events` des Manifests abgerufen.

Im Framework veröffentlicht der deklarative Vertrag eine Schaltfläche (`smart.button`). Die Produktkomponenten veröffentlichen ihre Verträge in ihren Manifesten: beispielsweise die Tabelle des Pakets `pro` – Typ `smart.data-view` mit Daten `columns` und `rows`. Der aktuelle Überblick befindet sich im Abschnitt `composition.declarative` der Manifeste (`distr/smart/<Ordner>/smart.manifest.json` in der Lieferung `ui`, `src/smart/<Ordner>/smart.manifest.json` im Paket).

Die Einstellungen, die der Knoten `smart.button` im Dokument annimmt: `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle`, `aria-label`. Die Werte stimmen mit den Attributen der Schaltfläche überein ([Schaltflächen](/de/smart/actions/buttons/)). Die Art der Schaltfläche wird durch `appearance` bestimmt; der alten Bezeichnung `type` ist in dieser Liste nicht mehr enthalten, und im Dokument des Layouts wird sie nicht geschrieben.

## Vom Smart-Knoten zum HTML

Der folgende Beispiel zeigt einen Knoten einer Schaltfläche:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "Kontakt aufnehmen", "native-type": "button"}
}
```

Ein Renderer dieser Art ist ein benutzerdefinierter Element (`custom-element`): der Knoten wird zum Tag `<sf-button native-type="button" text="Kontakt aufnehmen">`, und die Einstellungen werden zu seinen Attributen mit escaped Werten. `render()` fügt den deklarierten Ressource (`smart/button`) der Ressourcenliste hinzu und die Eintrag in die Liste `hydration` – welche Knoten im Browser aktiviert werden müssen. Der Loader aktiviert sie, wie jeder smarte Komponente auf der Seite.

Der Typ `smart.button` gehört nicht zu den integrierten Typen; er wird in die Registrierung aufgenommen. Die Registrierung, die integrierte Typen sowie den Typ der Schaltfläche enthält, sammelt `extendRegistry`. Der Manifest der Schaltfläche befindet sich in der Lieferung neben dem Quellcode:

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

Dokument `doc` in diesem Beispiel ist eine Abschnittsseite mit Überschrift und zwei Spalten: in der ersten Spalte ein Absatz, in der zweiten ein Knoten mit der Taste aus dem vorherigen Beispiel.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "Über das Unternehmen"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Wir erstellen Interfaces."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "Kontakt aufnehmen", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

Für diesen Dokument `result.html` ist das folgende:

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">Über das Unternehmen</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">Wir erstellen Interfaces.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="Kontakt aufnehmen"></sf-button></div></div></div></div></section></main>
```

Die Attribute des Smart-Node werden alphabetisch angeordnet: Die Eigenschaften des Knotens werden in die kanonische Form überführt mit geordneten Schlüsseln, weshalb `native-type` vor `text` steht, unabhängig davon, in welcher Reihenfolge sie aufgeführt werden. explizit definierte Eigenschaften bleiben als Attribute bestehen, selbst wenn sie dem Standardwert entsprechen.

`result.assets` — `["composition/layout", "smart/button"]`, `result.hydration` — `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

Nach der Einbindung `result.html` auf der Loader-Seite wird `<sf-button>` gefunden und die Schaltfläche geladen. Die Schaltfläche im Dokument der Komposition ist stets ein Smart-Node: unter den eingebauten Typen gibt es keine Schaltfläche auf den Klassen, daher benötigt die Seite mit diesem Dokument einen Loader. Die Schaltfläche auf den Klassen (`<button class="sf-button …">`) wird ausschließlich vom Renderer des eigenen Typs angezeigt (vgl. [eigenen Typ](/de/guide/layouts/reference/custom-type/)). Der Code, der ein fertiges Element benötigt, wartet darauf über `SF.whenDefined('sf-button')` oder `customElements.whenDefined('sf-button')` (vgl. [Loader-Events](/de/guide/connection/loader/#ereignisse-des-loaders)). Die Schaltfläche besitzt keine eigenen Ereignisse: Mausklick und Tastaturereignisse kommen als normale `click` und können üblich über Delegation an den allgemeinen Elternknoten angehängt werden.

Was zu beachten ist: `createRegistry(Liste)` nimmt die Liste als vollständigen Register. Ein Register eines einzigen Typs der Taste kennt `layout.page` nicht, und der Dokument wird mit `type_unknown` abgelehnt. Um einen eigenen Typ an die integrierten hinzuzufügen, verwenden Sie `extendRegistry`.

Der Dokument enthält keine JavaScript-Handler. Die Komponente wird die Aktion über ein Ereignis mitgeteilt, das Projekt entscheidet, was zu tun ist (siehe [Smart-Komponenten](/de/guide/smart-components/)).

## Siehe auch

- [Builds](/de/guide/smart-components/assemblies/) und [Daten vom Server](/de/guide/smart-components/data/) – zusammengesetzte Komponenten, Routen und Host-Ports.
- [Eingebaute Typen](/de/guide/layouts/introduction/levels/#integrierte-typen) — `layout.scope` unter den eingebauten Typen.
- [Wo man die Spezifikation](/de/guide/layouts/reference/specification/) erhält – Komplexes Composition Routing.
