---
title: "Règles d’interaction des composants"
description: "La norme simai.interaction-rules définit le chargement, les échanges et le rendu des composants Smart. Un nouveau composant peut ainsi respecter les mêmes conventions."
---

# Règles d’interaction des composants

Les **règles d’interaction des composants** (`simai.interaction-rules`) définissent comment les composants Smart simples et composites se chargent, communiquent et produisent leur rendu. Elles régissent les interactions verticales entre un composant composite et ses parties, et les interactions horizontales entre les composants présents sur la même page. Un nouveau composant qui les respecte s’intègre aux autres : une action déclenche un seul rendu, les états de chargement restent cohérents et une défaillance reste limitée au composant.

Cette norme est valable pour les composants et les composants composites de SIMAI Framework et de ses paquets. Les pages produit, comme les écrans d'administration, s'en inspirent et suivent la norme du produit.

## Actions et rendu

| Exigence | Niveau | Comportement |
|:---|:---|:---|
| `one-action-one-render` | Obligatoire | Une action de l’utilisateur transmet au plus une intention à l’hôte et déclenche un rendu des éléments modifiés. Les rendus suivants correspondent aux transitions d’état de la requête, comme le début du chargement ou la réception de la réponse. Une mesure effectuée après le rendu écrit directement les styles sans demander de nouveau rendu. |
| `updates-coalesce` | Obligatoire | Les lots de composants se mettent à jour en un seul cadre. La propriété change dans une seule tâche déclencher un rendu. |
| `stale-answers-dropped` | Obligatoire | La dernière requête gagne. Utilisez un numéro de séquence ou une époque pour identifier et rejeter les réponses aux requêtes remplacées avant le rendu. |

Voir [Modèle de composants](/fr/guide/smart-components/model/) pour la programmation des rendus et [Squelette](/fr/guide/smart-components/first-paint/#squelette) pour la règle de la dernière réponse.

## États

| Exigence | Niveau | Comportement |
|:---|:---|:---|
| `five-states` | Obligatoire | Chaque requête de composant comporte cinq états : chargement, données disponibles, vide, accès refusé et erreur. Utilisez les mêmes termes entre les composants et les ports. |
| `loading-is-a-skeleton` | Obligatoire | Pendant le chargement, montrez un squelette en forme de composant final. Le composant commence dans l'état de chargement, de sorte que le squelette apparaît dans le premier cadre. Ni le texte ni une réponse vide ne représentent le chargement. |
| `empty-states-by-one-component` | Obligatoire | Utilisez `sf-empty-state` pour des résultats vides, le refus d'accès et les erreurs. Rendez-le en ligne dans les listes et menus et comme bloc sur une page. Offrez une action de re-essai pour les erreurs. |
| `pending-not-unavailable` | Obligatoire | Un hôte qui démarre toujours garde la requête en suspens. Le retour de `unavailable` indique une défaillance et affiche une erreur à l'utilisateur. |
| `no-flash-of-wrong-state` | Obligatoire | Afficher uniquement l'état réel. Évitez de clignoter un résultat vide avant la première réponse, un état non disponible avant qu'un enregistrement soit identifié, ou un contenu sans styles avant que les styles ne se chargent. |

Voir [Données du serveur](/fr/guide/smart-components/data/) pour les états de données, les attributs de position avant les charges de code et les états vides. La même page explique comment les composants [attendez l'hôte](/fr/guide/smart-components/data/).

## Communication entre composants

| Exigence | Niveau | Comportement |
|:---|:---|:---|
| `vertical-props-events-port` | Obligatoire | Un composant composite transmet les données à ses parties à travers des propriétés et attributs et écoute leurs événements. Une partie ne s'étend pas au parent ou à un frère. Seul le composant composite externe communique avec l'hôte, par son port déclaré. |
| `horizontal-through-routes` | Obligatoire | Les composants voisins communiquent par des ports et des routes de composition déclarés (`simai.interface-fragment`). Ils ne font pas de recherches les uns sur les autres. |
| `page-state-through-preferences` | Obligatoire | Utilisez `SF.Preferences` pour les paramètres de vue appartenant à l'utilisateur partagés par plusieurs composants. Les composants ne partagent aucun autre état par l'intermédiaire d'objets globaux. |

Pour la communication parent-enfant, voir [Assemblées](/fr/guide/smart-components/assemblies/) et [Données du serveur](/fr/guide/smart-components/data/). Pour la communication entre pairs, voir [Rôles et liens](/fr/guide/smart-components/assemblies/#rôles-et-liens) et [Fragments d'interface](/fr/guide/layouts/building/interface-fragments/). Pour les paramètres d'utilisateur partagé, voir [Voir les préférences](/fr/guide/smart-components/view-preferences/).

## Marquement, actifs et géométrie

| Exigence | Niveau | Comportement |
|:---|:---|:---|
| `repeats-are-light-markup` | Obligatoire | Rendre le contenu répété comme les cellules, les lignes de liste et les étiquettes à l'intérieur des cellules avec des classes de composants de cadre. Réserver des éléments intelligents pour le contenu interactif et les éléments avec leur propre état. |
| `assets-asked-together` | Obligatoire | Demandez les styles et scripts qu'une page nécessite, une fois. Un composant ne doit pas découvrir ses parties une à la fois pendant le rendu ou demander un actif déjà sur la page. |
| `stable-geometry` | Obligatoire | Maintenir les cibles stables sous le pointeur. Un panneau conserve sa largeur à mesure que le contenu change, une liste conserve la hauteur de rangée pendant le chargement, et la boîte de délimitation squelettes correspond au composant chargé à une étape de taille. |
| `motion-respects-the-person` | Obligatoire | Avec `prefers-reduced-motion`, arrêtez les animations et pulsations. Gardez les squelettes immobiles et sautez les transitions. |

Voir [Les composants et leurs homologues intelligents](/fr/guide/components/smart-twin/) pour les composants Smart et de classe, [Comment fonctionne Loader](/fr/guide/connection/loader/) pour le chargement d'actifs, [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/) pour les mesures et [Motion](/fr/guide/size-and-type/motion/) pour les préférences de mouvement.

## Défauts et contrôles

| Exigence | Niveau | Comportement |
|:---|:---|:---|
| `failure-is-contained` | Obligatoire | Lorsque le rendu échoue, le composant émet `sf-component-error`. Sa limite montre une erreur avec une action de re-essai. Le reste de la page reste utilisable. |
| `work-runs-without-a-frame` | Obligatoire | Les travaux programmés par un composant ou Loader doivent également être exécutés lorsque les images d'animation ne sont pas disponibles, comme dans un cadre hors écran ou un onglet caché. Utilisez un minuteur de repli court. |
| `enforced-by-checks` | Obligatoire | Les contrôles de construction couvrent chaque règle, notamment le nombre de rendus par action, les cinq états, les recherches DOM entre composants, la géométrie des squelettes, le nombre d’éléments par cellule et la réduction des animations. Un composant qui échoue à un contrôle est refusé. |

Voir [Erreur de gestion](/fr/guide/smart-components/quality/#erreur-de-gestion) et [Limites des fragments](/fr/guide/layouts/building/interface-fragments/#limites-des-fragments) pour le comportement d'échec. [Sondes de navigation](/fr/guide/standards/framework-checks/#sondes-de-navigation) décrit comment le framework mesure ces règles.

La vérification est manuelle : l'auteur du composant identifie comment chaque exigence est satisfaite. Les sondes du navigateur de cadre fournissent des mesures lorsque possible, y compris des rendus par action, des cadres non dessinés au démarrage, la taille d'une ligne de table et si la largeur du panneau reste constante.

## Voir aussi

- [Carte des normes](/fr/guide/standards/map/) place ces règles dans la hiérarchie des normes.
- [Données du serveur](/fr/guide/smart-components/data/) couvre les états de données, les squelettes et les états vides.
- [Assemblées](/fr/guide/smart-components/assemblies/) explique les connexions verticales et horizontales.
- [Contrôles](/fr/guide/smart-components/quality/) couvre la gestion des erreurs et les contrôles de composants Smart.
