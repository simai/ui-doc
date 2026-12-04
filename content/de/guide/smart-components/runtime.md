---
title: "Laden und gemeinsame Laufzeit"
description: "Gemeinsame Laufzeit und ABI, Komponentenbundles und Ladereihenfolge im Browser. Wie das Framework das Markup nach dem Laden der Styles übernimmt."
---

# Laden und gemeinsame Laufzeit

Hier erfahren Sie, welchen Code die Smart-Komponenten gemeinsam nutzen, in welcher Reihenfolge der Loader sie definiert und welche Browser das SIMAI Framework unterstützt. Wie eine Komponente vor dem Laden ihres Codes aussieht, beschreibt [Erste Darstellung und verzögertes Laden](/de/guide/smart-components/first-paint/).

## Eine gemeinsame Laufzeit pro Seite

Die Seite, auf der Smart-Elemente vorhanden sind, führt **eine Kopie** des Codes aus, auf dem sie basieren. Die Assembly jedes Smart-Komponenten (`distr/smart/<Ordner>/js/<Ordner>.min.js`) sowie jedes Produktpakets enthält nur seinen eigenen Elementteil. Lit, die Grundlage der Smart-Elemente und der Elementschicht, stammt aus der **gemeinsamen Umgebung** der Seite – dem Skript `distr/core/js/smart-base.min.js` neben `core.min.js`.

:::diagram {engine=mermaid title="Gemeinsame Laufzeit: Komponenten und Pakete beziehen die gemeinsamen Module von der Seite, ohne eigene Kopien einzubinden."}
flowchart TB
    core["core.min.js – Kern und Loader"]
    runtime["smart-base.min.js – gemeinsame Laufzeit mit Lit, Basisklasse und Elementschicht"]
    button["Bundle sf-button – nur das eigene Element"]
    tree["Bundle sf-tree – nur das eigene Element"]
    pro["Paket pro aus ui-pro – nur die eigenen Elemente"]
    core -->|lädt| runtime
    button -->|fordert Module an| runtime
    tree -->|fordert Module an| runtime
    pro -->|fordert Module an| runtime
:::

Die Seite lädt die gemeinsame Elementschicht einmal für alle Komponenten. Ohne sie enthielte jedes Komponentenpaket rund 26 KB zusätzlichen minimierten Code, mehr als die Hälfte der Größe eines durchschnittlichen Pakets.

**Was die Laufzeit bereitstellt.** Der Vertrag `core/contracts/shared-runtime.v1.json` des jeweiligen Releases führt die Module auf:

| Module | Bedeutung |
| :--- | :--- |
| `lit` und seine Richtlinien (`ref`, `keyed`, `repeat`, `unsafe-html` und andere) | Muster |
| `smart-base` | Basisklasse für Smart-Elemente |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | Element aus dem Manifest, Aliasse für frühere Namen und Pfad der Instanz |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | Host-Port, Tasten `data-sf-action`, allgemeiner Stack von Schichten |
| `page-language`, `position`, `control-spacing` | Sprach der Seite, Positionierung, Abstände der Steuerelemente |

Die Assembly legt diese Module nicht selbst hinzu; sie fordert sie von der Seite – `SF.runtimeModule(id, abi)` – und wartet. Ein Teil der Module wird vom Kernel selbst ausgeführt (Pseudonyme, veraltete Namen, Sprache der Seite, Stack-Schichten, Positionierung) und wird den Assemblys **eigenen Instanzen** übergeben, weshalb Kernel und alle Smart-Elemente ein gemeinsames Zustandsmodell teilen. Eine Seite ohne Kernel – Test, Probe – funktioniert ebenfalls; eine Seite mit einer `smart-base.js` funktioniert ebenfalls: die Umgebung besitzt eigene Kopien dieser Module, und deren Zustand liegt in beiden Fällen auf `SF`.

**Was vom Manifest `component.json` in das Paket gelangt.** Das Element importiert sein `component.json` und baut sich daraus auf. Das Dateiformat 1.4 enthält auch Angaben, die nur Build, Registrierung und Dokumentation verwenden. Das Paket enthält ausschließlich die von der Laufzeit verwendeten Schlüssel auf oberster Ebene (`id`, `tag`, `version`, `kind`, `settings`, `values`, `events`, `actions`, `form`, `presentation`, `host-states`, `port`, `layer`, `implements`, `traits`, `words`, `css-variables`). Ab zwei Ebenen Tiefe werden Anzeigetexte wie `description`, `summary` und `examples` entfernt. Benötigt der Code einen weiteren Manifestschlüssel, muss er in diese Liste aufgenommen werden. Die Vertragsprüfung erkennt Lesezugriffe auf nicht aufgeführte Schlüssel und weist sie zurück.

## ABI der Laufzeit

Die ABI-Version bezeichnet den Vertrag für die Module der Laufzeit. Derzeit gilt Version 1. Ein Paket fordert die Module mit der ABI-Version an, für die sein Quellcode gebaut wurde. Bei einer anderen Version lehnt die Laufzeit die Definition des Elements ab und meldet den Fehler in der Konsole. So erhält ein inkompatibles Paket kein `undefined`.

| Änderung | ABI |
| :--- | :--- |
| hinzugefügt Modul oder Export | änderung nicht vorhanden |
| Der Modul oder der Export wurde entfernt oder umbenannt, der Sinn des Exportes wurde verändert. | Es wird hervorgehoben; der Vertrag wird neu verfasst, jeder Paket wird unter dem neuen Ausgabe neu zusammengesetzt. |

Der Umgebungsmodul exportiert nur `const`, `function` und `class`: die Komposition erhält eine gefrorene Kopie ihres Namensraums, und `export let`, der später neu zugewiesen wurde, bliebe ihr zunächst mit dem ursprünglichen Wert. Die Vertragsprüfung lässt `export let`, `export var` und `export *` in diesen Modulen nicht zu.

Die Produkt-Pakete arbeiten in der gleichen Umgebung und enthalten keine Kopie – siehe [Partnert- und Projektpakete](/de/guide/smart-components/packages/#gemeinsame-laufzeit-für-das-paket).

## Ladereihenfolge

- **Die Umgebung kommt vorher.** Der Kernel beginnt, `smart-base.min.js` zu laden, sobald er auf der Seite ein undefiniertes Element `sf-` sieht, und führt es aus, sobald der Loader das erste smart-Element in die Warteschlange einträgt. Die Seite, die `<link rel="modulepreload">` für die Umgebung selbst schreibt, erhält sie noch früher. Ein manuell angelegter Umgebungs-Script wartet darauf, und wird daher zum zweiten Mal nicht geladen.
- **Element mit deklarierter Schnittstelle – erster.** Der Loader fordert zuerst Teile des Elements an, in dem eine Schnittstelle deklariert ist (ihre Regeln, Details innerhalb und deren Verbindungen), bevor die anderen. Die Basis bestimmt diese Teile in einem separaten Paket, bevor andere Definitionen dieses Frames. Das erste Anfragen an die Schnittstelle sendet das Kernel bereits früher, noch vor dem Code jeder Komponente – siehe [Schnittstelle, deklariert im Element](/de/guide/smart-components/data/#port-im-element-deklarieren).
- **Die Komponente wird nach seinen Stilen gerendert.** Er wird gerendert, sobald seine Stil-Tabelle, die Tabelle der verknüpften Komponenten und die Tabelle der Hilfsfunktionen angewendet wurden, die seine Vorlagen verwenden (es handelt sich um eine interne Prüfung des Lademechanismus, die im offenen Schnittstelle nicht enthalten ist). Eine bereits in `<head>` angebundene Tabelle wird sofort berücksichtigt; die lazy-Verbindung wird nicht gewartet. Bis dahin bleibt der initial angezeigte Zustand, weshalb ein Frame ohne Stile keinen Text enthält. Die Arbeit nach der Rendern erfolgt, sobald die Stile vorhanden sind (`data-sf-style-ready`).
- **Nach der Seitenladung – keine langen Aufgaben.** Der Loader hält den Hauptfluss nicht länger als 50 ms: Die Regeln der Hilfsfunktionen suchen nach der Klasse, die Seitenabschnitte werden in Portionen verarbeitet, wobei jede Portion maximal 16 ms dauert (`scheduler.yield`), und fertige Komponenten werden pro Frame in einem Satz erkannt und in die Stylesheets eingefügt.

## Browser

Das SIMAI Framework ist für **moderne Browser** ausgelegt. Eine Liste garantierter Mindestversionen gibt es nicht.

- Es nutzt Funktionen der Webplattform, die in Chromium, Gecko und WebKit verfügbar sind.
- Die Möglichkeit nur eines Engines wird ausschließlich als Verbesserung verwendet: Die Komponenten funktionieren auch ohne sie. Beispiel: getrennte Registrierungen der Elemente für zwei höhere Versionen eines Pakets.

## Siehe auch

- [Erster Frame und lazy Loading](/de/guide/smart-components/first-paint/) – Box bis zum Code, Bilder und Skelette.
- [Daten vom Server](/de/guide/smart-components/data/) — Port, wie im Element angegeben, und leise Neukontrolle.
- [Partner- und Projekt-Pakete](/de/guide/smart-components/packages/) – Paket auf gemeinsamer Umgebung.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfung 38 auf der Admin-Plattform.
