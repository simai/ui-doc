---
title: "Modèle de composant"
description: "Retrouvez la terminologie, l’interface en quatre parties, les verbes d’événements, les types, les valeurs initiales, courantes et contrôlées, les résultats et annulations d’actions, les effets de bord et le versionnement de l’interface."
---

# Modèle de composant

La page, l’assemblage parent et Studio accèdent au composant par son interface. Une partie et un assemblage exposent le même type d’interface.

## Termes

| Durée | Label studio | Signification |
|:---|:---|:---|
| Composant | Composant | Une balise `sf-…` avec une interface, un balisage, un comportement, une apparence, des exemples et des chaînes localisées |
| Partie | Partie | Composant sans parties propres |
| Assemblage | Assemblage | Composant construit à partir de pièces, avec un bus séparé pour chaque cas |
| Assemblage | Partie | Composant affecté à un rôle dans un assemblage |
| Rôle | — | Un poste nommé dans un assemblage qui définit ce que sa partie doit être capable de faire |
| Interface | Interface | Le composant Paramètres, valeurs, événements et actions |
| Configuration | Configuration | Une entrée fournie par l'intermédiaire d'un attribut ou d'une propriété |
| Valeur | Valeur | État que le composant détient et expose, comme `checked` ou `selected` |
| Événement | Événement | Quelque chose que le composant rapporte, comme `open` ou `saved` |
| Décision | Décision | Une opération effectuée sur demande par le composant, comme `refresh` ou `open {id}` |
| Autobus | Autobus | Les données et les règles appartenant à une seule instance de rassemblement |
| Clé de données | Données | Une valeur nommée sur le bus avec un type et un propriétaire |
| Relié | Relié | Une connexion entre une valeur ou un réglage de partie et une clé de données |
| Connecteur | Connecteur | Une obligation offerte par la partie elle-même |
| Règle | Règle | Étapes à exécuter lorsqu'un événement survient et qu'une condition se maintient |
| Tourne | Tourne | Un événement et toutes les règles qu'il déclenche |
| Modèle | Modèle | Un fichier de balisage. Un composant peut avoir plusieurs modèles. |
| Disposition | Disposition | Un modèle d'assemblage qui positionne ses pièces |
| Manifeste | Désignation des marchandises | Le contrat de composants lisibles par machine dans `component.json` |
| Exemple | Exemple | Un ensemble de paramètres nommé et un résultat attendu |
| Clé dérivée | — | Une clé calculée à partir d'autres clés, sans auteur |
| Champ d'application de l'instance | — | Tout a commencé par une instance, avec une vie limitée par cette instance |
| empreinte du contrat | — | Un hachage de l'interface du composant, comparé au temps de charge |
| Paquet | — | Composants libérés ensemble sous préfixe partagé |

## Les quatre parties de l'interface

| Partie | Direction | Objet | Sur l'élément |
|:---|:---|:---|:---|
| `settings` | Dans | Valeurs fournies de l'extérieur | Attributs et propriétés |
| `values` | Dehors | État où le composant détient et expose | Propriétés en lecture seule et l'événement `change` |
| `events` | Dehors | Réalisations des rapports des composants | Les événements DOM déclarés comme des verbes dans le manifeste |
| `actions` | Dans | Opérations effectuées sur demande | Méthodes générées que les règles d'assemblage peuvent appeler |

Par exemple, l'interface `sf-switch` comprend :

| Partie | Ce que l'interrupteur fournit |
|:---|:---|
| Paramètres | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| Valeurs | `checked` et `effective-checked`, l'état que l'utilisateur voit après la résolution de l'héritage |
| Événements | `change` |
| Actions | Pas d'action spécifique à un composant. Le code externe peut écrire `checked` comme un paramètre. |
| Famille, nom, clavier et variable CSS | `family: switch`. Le nom accessible vient de `label` ou `aria-label`. `Space` commuta `checked`. La variable CSS est `--sf-switch-checked-background-color`. |

- Les paramètres `list` et `object` sont uniquement des propriétés. D'autres paramètres ont un attribut et une propriété camelCase correspondante.
- Une valeur éditable par l'utilisateur comme `checked` ou `value` peut également être écrite de l'extérieur comme un paramètre du même nom. Déclarez-la une fois dans `values`.
- **Déclarer les événements comme des verbes**, tels que `open`, `saved`, ou `change`. La compilation dérive le nom DOM `<tag>-<verb>`. Voir [Noms des événements](/fr/guide/smart-components/page/#noms-des-événements).
- Un assemblage (`"kind": "assembly"`) ajoute `keys`, `roles`, `layouts` et `rules`. Voir [Assemblages](/fr/guide/smart-components/assemblies/).

## Interface de base

Chaque élément partage une interface de base. Le standard le déclare une fois, de sorte que les manifestes composants peuvent l'omettre:

| Partie | Noms |
|:---|:---|
| Paramètres | `template` sélectionne le modèle de rendu. D'autres paramètres sont `root-class` et `root-style`. |
| Actions | `focus`, `blur`, `connect-port {port}` (alias `setHostPort`) |
| Valeurs | `shown` indique que l'élément est visible dans un conteneur ouvert. `started` indique que l'assemblage l'a démarré. |
| Événements | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

L'interface de base possède des événements de rendu du cycle de vie. Un composant ne les reproduit pas avec des noms tels que `modal:ready` ou `modal:update`. Les noms de composants doivent être distincts des noms d'interface de base pour éviter les collisions avec des actions générées.

## Types

| Type | Ce qu'il stocke |
|:---|:---|
| `string` | Une chaîne |
| `enum` | L'un des `values` déclarés |
| `boolean` | Vrai ou faux |
| `number` | Un numéro. Peut déclarer `"integer": true`, `min`, `max`, et `step`. |
| `list` | Une liste. Peut décrire les champs d'enregistrement avec `"of": {"<field>": "<type>"}`. |
| `object` | Un objet |
| `state` | Un des [sept États de données](/fr/guide/smart-components/data/) |
| `id` | Une chaîne ou un entier. Comparé comme une chaîne et retourné dans son type original. |
| `icon` | Un nom d’icône vérifié dans la police d’icônes |
| `date` | Une chaîne de date ISO 8601 |

Deux drapeaux s'appliquent à tout type:

- `"optional": true` traite **unset** comme un état distinct, différent d'une chaîne vide ou `false`. Un attribut booléen a trois formes : absent, présent ou explicitement défini à `"false"`.
- `"nullable": true` accepte `null`, par exemple pour représenter un nombre absent ou une limite sans borne.

Un champ de charge utile d'un événement ou un paramètre d'action peut également utiliser `enum` avec une liste de `values`.

## Valeurs par défaut, courantes et effectives

Une valeur éditable par l'utilisateur a deux états :

- Le **default** vient d'un attribut. Le réinitialisation du formulaire le restaure.
- La **valeur actuelle** est une propriété.

Le manifeste déclare `"default-from": "<attribute>"`. L'attribut reflète la valeur actuelle uniquement lorsque `"reflect": true` est défini.

Lorsqu'une valeur optionnelle est désactive, l'état affiché peut différer de l'état stocké. Le composant déclare alors une valeur `effective-<name>` pour l'état affiché. Par exemple, `effective-checked` sur un commutateur expose la position héréditaire jusqu'à ce que sa propre valeur soit définie.

## Valeurs contrôlées

Une valeur peut déclarer `"controlled": true`. Lorsqu'un utilisateur essaie de la modifier, le composant envoie une requête `change` avec la valeur désirée. Elle affiche la nouvelle valeur seulement après que le paramètre est écrit. Le tri de table fonctionne de cette façon : l'utilisateur clique sur un en-tête de colonne, et l'hôte change l'ordre de tri.

## Mesures et résultats

- Passez les paramètres `with` dans **un objet**, dans leur ordre déclaré. Ils peuvent également être passés positionnellement.
- Une action retourne un **outcome**: `applied` ou `refused {reason}`. Une action qui attend l'hôte retourne la réponse de l'hôte : `applied`, `conflict`, `refused`, ou `unavailable`. La méthode générée retourne le résultat. L'interface ne supporte pas la chaîne de la méthode.
- Une action peut déclarer `"emits": "<event>"`. Il représente ensuite un équivalent programmatique d'une requête utilisateur et expédie l'événement exactement une fois.
- La page lit les valeurs par les propriétés. Les méthodes de lecture telles que `getModalRoot`, `getSlotHtml` et `getInputElement` ne font pas partie de l’interface.
- Pour une valeur scrivable comme un paramètre, omettre l'action `set-<name>`. Le composant build la génère si une règle en a besoin.
- **Le résultat `cancelled`.** Une action en attente peut retourner `cancelled` si l'utilisateur l'arrête, une nouvelle exécution la remplace, ou son instance est supprimée de la page. Annulation saute la branche de repli parce que l'utilisateur ou la page a terminé l'opération.
- Une action peut déclarer comment les appels se chevauchent avec `concurrency`, `timeout`, et `retry`. Les règles utilisent les mêmes champs. Voir [Cours simultanés](/fr/guide/smart-components/rules/#cours-simultanés).

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## Effets de bord

Dans `side-effects`, déclarer chaque effet que le composant a en dehors de son propre élément , par exemple `"side-effects": ["locks-page", "portal"]`.

| Effet | Signification |
|:---|:---|
| `locks-page` | Empêche la page de défiler |
| `portal` | Déplace le contenu rendu jusqu'à la fin de `body` |
| `network` | Effectue ses propres demandes réseau |

La validation rejette les effets non déclarés. Un composant sans `network` reçoit du contenu par une partie source ou le port hôte.

## Version de l'interface

Le champ `version` requis utilise la version sémantique pour l'interface des composants, indépendamment de la version SIMAI Framework. Le nom de tag reste le même dans toutes les versions.

| Changement d'interface | Impact sur la version |
|:---|:---|
| Supprimer, modifier ou renommer un paramètre, valeur, événement, champ de charge utile, action ou paramètre | Version principale |
| Ajouter un membre | Version mineure |
| Changer les chaînes localisées, les exemples ou les valeurs par défaut | Exclus de l'empreinte de l'interface |

La compilation calcule l'empreinte de l'interface et la compare à la version précédente. Voir [empreinte du contrat](/fr/guide/smart-components/folder/#empreinte-du-contrat).

## Voir aussi

- [Intégration dans une page](/fr/guide/smart-components/page/) affiche l'interface en HTML et JavaScript.
- [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/) montre où déclarer l'interface.
- [Comparaison avec le modèle précédent](/fr/guide/smart-components/comparison/) mape les propriétés et méthodes des composants précédents à l'interface actuelle.
