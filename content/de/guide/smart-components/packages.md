---
title: "Partner- und Projektpakete"
description: "Ein eigenes Komponentenpaket für Partner oder Projekte bereitstellen und über die gemeinsamen Framework-Schnittstellen verwenden."
---

# Partner- und Projektpakete

SIMAI entwickelt Komponenten im SIMAI Framework und in seinen [Komponentenpaketen](/de/sets/). Auch Partner und Kundenprojekte können **eigene Komponentenpakete** veröffentlichen. Hier erfahren Sie, wer ein Paket herausgeben kann, wie seine Komponenten benannt werden, wie sie in SIMAI-Kompositionen gelangen und was dabei geprüft wird.

## Zuständigkeit für das Paket

| Wer | Kann es seine Komponenten veröffentlichen? |
| :--- | :--- |
| SIMAI Framework | ja: allgemeine Komponenten, Anschlusskarte `sf-` |
| Satz an SIMAI-Komponenten (`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | ja: Komponenten ihrer Familien, Präfix `sf-` |
| Produkt SIMAI: Larena, Bitrix-Lösungen | Kein: der benötigte Komponente wird im Set oder im SIMAI Framework hergestellt |
| Partner, Projekt des Auftraggebers | Ja: Paket mit eigener Steuerung |

Der Paket hängt vom SIMAI Framework und von den Sets ab, nicht umgekehrt: Die SIMAI-Komponenten kennen nichts über die Pakete der Partner. Ein Paket besteht aus Komponenten, die gemeinsam unter einer Präfixversion veröffentlicht und versioniert werden.

## Eigenes Präfix

- Jeder Paket-Tag hat eine eigene Präfix, das von dem Paket genommen wird: `acme-map`, `acme-route-list`.
- Die Vorlage wird niemals `sf-` und nicht `simai-` und kein Wort aus der Liste `naming-words.json`.
- Die anderen Regeln für Namen sind identisch: Familie am Anfang, Variante danach, nicht mehr drei Wörter nach der Präfix, Familie im Feld `family` – siehe [Namen und allgemeine Wörter](/de/guide/smart-components/names/).
- Die Ereignisse des Komponentenpaketes werden nach seinem Tag benannt: `acme-map-pick`.

## Das Feld `package` im Manifest

Der Manifest des Komponentenpaketes nennt seinen Paket:

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

Der SIMAI-Komponenten-Bereich `package` kann nicht schreiben.

## Zugriff über die öffentliche Schnittstelle

Die Komponente des Pakets wird nur in die SIMAI-Assembly über den Schnittstelle `<Name>@<die ältere Version>` eingebunden:

- durch den **Slot mit `accepts`** – er wird von der Seite platziert;
- durch die **Rolle mit `accepts`** – diese wird von der Build selbst eingestellt. Die Rolle kann zudem eine Komponente mit einer höheren Version nennen: `"part": "acme-map@1"`.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

Der Schnittstelle, die den Pakettyp bestimmt, wird die Paketpräfix zugeordnet: `acme-map-view@1`. Der Schnittstelle, der SIMAI publiziert, wird kein Präfix zugeordnet: `record-view@1`. Ein Detail, das einen Schnittstellen nicht implementiert oder eine andere, höhere Version derselben implementiert, wird abgelehnt mit dem gleichen Grund, wie die Slot-Gründe: `no-interface`, `other-interface`, `major-mismatch` und andere.

:::diagram {engine=mermaid title="Eine SIMAI-Komposition verwendet die Komponente eines Partnerpakets ausschließlich über die Schnittstelle acme-map-view@1."}
flowchart LR
    subgraph pkg["Paket acme-widgets mit Präfix acme"]
        map["acme-map — implements acme-map-view@1"]
    end
    subgraph asm["SIMAI-Komposition"]
        role["Rolle map akzeptiert acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "Prüfung anhand von implements" --> role
    points -- "settings.points" --> role
    role -- "Ereignis map.pick" --> chosen
:::

## Elementregister pro Hauptversion eines Pakets

- Der Laufzeit-Modus bestimmt die Tags des Pakets in einem **abgeschlossenen Registrierungs-System für benutzerdefinierte Elemente** (scoped custom element registry) für jede höhere Version des Pakets. Daher funktionieren zwei höhere Versionen desselben Pakets auf derselben Seite.
- Die statische Markierung wird vom Browser in einen allgemeinen Register eingetragen, weshalb in dem ersten Frame der Seite jedem Tag eine höchste Version zugeordnet ist.
- Wo der Browser einzelne Registrierungen nicht unterstützt, existiert auf der Seite eine einzige, höhere Version des Tags. Einzelne Registrierungen sind eine Verbesserung, keine Voraussetzung: So verfährt das SIMAI Framework mit jeder Möglichkeit, die nicht in allen beliebten Frameworks vorhanden ist (vgl. [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/#browser)).

Auf dem Stand arbeiteten die Pakete `acme-widgets` 1.2.0 und 2.0.0 auf einer Seite über separate Registrierungen (Chromium 149), während die Buildversion unter `@1` auf der Seite mit nur `@2` abgelehnt wurde mit der Ursache `major-mismatch` und bei beiden Versionen.

## Gemeinsame Laufzeit für das Paket

**Der Paket enthält keine eigenen Schichten.** Ein Produkt-Paket – ein Paket `pro` aus ui-pro oder eigene Komponenten des Projekts – wird über ui-source des jeweiligen SIMAI Framework-Ausgabes erstellt, die es angesetzt hat, und arbeitet in der Umgebung dieser Ausgabe. Die Paket-Kompilierungen fordern von der Seite lit die Basis von Smart-Elementen und die Schicht-Elemente (`SF.runtimeModule(id, abi)`) und legen niemals eine Kopie dieser dar.

- Dies gewährleistet ui-builder: Umgebungsmodul sind beim Paketbau nicht im Code enthalten.
- Die Paketbestätigung enthält die Angabe, dass es folgende Anforderungen stellt: `framework.runtime` – ABI-Nummer, Module und Namen. Eine Bestätigung wird nicht ausgestellt, wenn das Release, in dem das Paket arbeiten wird, einen anderen ABI besitzt oder falls ein benötigtes Modul oder Name fehlt.
- Der Smart-Element des Pakets, das ein anderes Smart-Element benötigt, fordert es über einen Tag an – der Loader identifiziert es aus seiner Assembly – und importiert kein fremdes `index.js`: Andernfalls wäre eine zweite Kopie desselben Elements in seine Komposition aufgenommen.

Wie ist die allgemeine Umgebung aufgebaut und was bedeutet ihr ABI – auf der Seite [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/).

## Prüfungen für Pakete

Der Paket untergoert die gleichen Prüfungen wie der SIMAI-Komponente. Es gibt einen Unterschied: Die Prüfung der Name liest die Präfix des Pakets und seine eigene Liste mit Namen anstelle des Registrierungs- `sf-`, während der Manifest den Namen `package` angeben muss. Weitere Details finden Sie auf der Seite [Prüfungen](/de/guide/smart-components/quality/).

## Siehe auch

- [Komponenten-Ordner und Manifest](/de/guide/smart-components/folder/) – wo Komponenten erstellt werden und wie das Manifest aufgebaut ist.
- [Slots](/de/guide/smart-components/slots/) — Slot mit `accepts` und Fehlern.
- [Builds](/de/guide/smart-components/assemblies/) – Rollfelder, darunter `accepts` und `part` mit höherer Version.
- [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/) – ein Einzelinstanz von Smart-Element-Code auf einer Seite und dessen ABI.
