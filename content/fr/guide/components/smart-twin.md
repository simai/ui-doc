---
title: "Un composant et son équivalent intelligent"
description: "Découvrez les styles communs à un composant standard et à son équivalent intelligent, et choisissez celui qui convient à votre projet."
---

# Un composant et son équivalent intelligent

De nombreux composants ont un équivalent intelligent du même nom, par exemple `.sf-button` et `<sf-button>`, ou `.sf-input` et `<sf-input>`. Le choix dépend de la manière dont votre projet génère le balisage et des interactions nécessaires.

Le composant intelligent produit **les mêmes classes CSS** que son équivalent standard. Par exemple, `<sf-button appearance="outline" scheme="primary" size="1">` crée un `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">` à l’intérieur de la balise personnalisée. Dans Loader, la règle du bouton intelligent déclare le bouton standard comme dépendance : ils utilisent donc les mêmes styles.

En pratique :

- Un bouton intelligent et un bouton écrit directement en HTML présentent le même aspect et réagissent de la même manière aux changements de thème.
- Les paramètres sont partagés. Le modificateur `sf-button--outline` et l'attribut `appearance="outline"` sélectionnent la même apparence.
- Une correction de style dans le composant standard s'applique aux deux.

| Besoin | Composant à utiliser |
|:---|:---|
| Mettre en forme le HTML généré par le serveur ou un modèle du projet | Composant standard |
| Gérer l’état, les événements, les données ou des interactions clavier au-delà du comportement natif | Un composant intelligent |
| Un formulaire soumis par le navigateur | Champs standards, ou champs intelligents lorsque vous avez besoin de leur comportement supplémentaire |

Pour les détails de mise en œuvre, voir [Composants intelligents](/fr/guide/smart-components/).

**Voir aussi :** [Réglages communs aux composants](/fr/guide/components/settings/#réglages-communs-aux-composants) et [Composants intelligents](/fr/guide/smart-components/).
