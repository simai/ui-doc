---
title: "Die Komponente und ihr Smart-Pendant"
description: "So unterscheiden sich eine Komponente und das gleichnamige Smart-Element, und so wählen Sie die passende Variante."
---

# Die Komponente und ihr Smart-Pendant

Viele Komponenten haben ein gleichnamiges Smart-Element, etwa `.sf-button` und `<sf-button>` oder `.sf-input` und `<sf-input>`. Hier erfahren Sie, wie die beiden Varianten zusammenhängen und wann Sie welche verwenden.

Dies sind **keine zwei Implementierungen eines gleichen Typs**. Der Smart-Component zeichnet **die gleichen Klassen**: `<sf-button appearance="outline" scheme="primary" size="1">` erstellt innerhalb selbst `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">`. Die Regel des Loader für die Smart-Button erfordert explizit einen normalen Button-Component: die Stile kommen von dort.

Was aus diesem folgt:

- Die Smart-Button und der Button aus der Markierung sehen gleich aus, und die Änderung der Thema betrifft beide.
- Die Einstellungen heißen gleich: der Modifikator `sf-button--outline` und der Attribut `appearance="outline"` – es handelt sich um dieselbe Einstellung.
- Die Formatierung der Dokumente erfolgt einmal – im Standardkomponente.

Wie auszuwählen:

| Es ist erforderlich | Wählen Sie |
| :--- | :--- |
| Nur die Sicht; die Zonierung wird vom Server oder vom Projektvorlage gezeichnet. | Normaler Komponente |
| Status, Ereignisse, Daten, Tastaturlogik sind komplexer als die native Logik | Smart-Component |
| Die Form, die der Browser sendet | Normale Felder; Smart – falls die Logik erforderlich ist |

Gerät für Smart-Componente – im Abschnitt [Smart-Componente](/de/guide/smart-components/).

**Siehe auch:** [Einstellungen: allgemeine Sprache der Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten) – Einstellungen; [Smart-Componenten](/de/guide/smart-components/) – Geräte von Smart-Componenten.
