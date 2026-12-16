---
title: "Composants Smart"
description: "Parcourez la norme SIMAI Framework des composants Smart : interface en quatre parties, cinq fichiers sources, premier affichage, ports déclarés par l’élément, environnement partagé, assemblages, données du serveur, paquets partenaires, localisation, accessibilité et vérifications."
---

# Composants Smart

La norme SIMAI Framework des composants Smart couvre aussi bien un simple interrupteur qu’un écran d’administration complet. Utilisez ce guide pour intégrer des composants dans une page, assembler des écrans, connecter des données et créer des composants.

> **Statut.** Ce guide couvre `simai.smart-component` 1.3.15, le vocabulaire `simai.smart-vocabulary` 1.1.5, et le répertoire des composants de la version 1.4 avec cinq fichiers écrits par l'auteur. Chaque composant Smart SIMAI Framework a un manifeste standard, une vue initiale et un répertoire de la version 1.4. Voir [Comparaison avec le modèle précédent](/fr/guide/smart-components/comparison/) pour savoir comment les concepts précédents mapent le standard actuel.

## Le modèle en un coup d'oeil

Chaque composant Smart expose la même interface en quatre parties :

:::diagram {engine=mermaid title="Interface de composants Smart : les paramètres et les actions entrent, les valeurs et les événements apparaissent"}
flowchart LR
    settings["Réglages"] --> box["Composant Smart : partie ou assemblage"]
    actions["Actions"] --> box
    box --> values["Valeurs"]
    box --> events["Événements"]
:::

- **Paramètres** et **actions** sont des entrées. L'assemblage de la page ou du parent fournit les paramètres et demande les actions.
- **Les valeurs** et **événements** sont des extrants. Ils décrivent ce que détient le composant et ce qui s'est passé.
- Ces quatre listes constituent l'interface entière visible à la page, Studio et les outils d'IA.

Les composants ciblent les navigateurs modernes. Ils comptent sur les fonctionnalités disponibles dans tous les moteurs principaux du navigateur et utilisent des capacités propres au moteur uniquement comme améliorations. Pour la politique du navigateur, voir [Navigateurs](/fr/guide/smart-components/runtime/#navigateurs). La norme ne précise pas les versions minimales du navigateur.

À l'interne, un composant peut être une **partie**, mise en œuvre directement en code, ou une **ensemble**, composée de parties et décrite par trois concepts :

| Concept | Signification |
|:---|:---|
| **Parties** | Composants affectés à des rôles tels que la recherche, la liste ou la source |
| **Données** | Valeurs d’assemblage nommées, chacune avec un propriétaire |
| **Règles** | Quand → Seulement si → Faire |

Les parties lisent et écrivent des données. Les règles gèrent les événements, de sorte que les parties peuvent travailler ensemble sans s'appeler directement. Un ensemble expose la même interface qu'une partie et peut être lui-même niché dans un ensemble plus grand.

## Par où commencer

| Tâche | Pages |
|:---|:---|
| Ajouter un composant à une page | [Modèle de composant](/fr/guide/smart-components/model/), [Intégration dans une page](/fr/guide/smart-components/page/), [Emplacements](/fr/guide/smart-components/slots/) |
| Construire un écran à partir de composants | [Assemblages](/fr/guide/smart-components/assemblies/), [Règles](/fr/guide/smart-components/rules/), [Données du serveur](/fr/guide/smart-components/data/), [Préférences d’affichage](/fr/guide/smart-components/view-preferences/) |
| Afficher et modifier les propriétés des enregistrements | [Champs par type de propriété](/fr/guide/smart-components/field-renderers/), [Galerie des types de propriétés](/fr/guide/smart-components/property-types/) |
| Écrire un composant | [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/), [Chargement et environnement d’exécution commun](/fr/guide/smart-components/runtime/), [Balisage et modèles](/fr/guide/smart-components/markup/), [Vérifications](/fr/guide/smart-components/quality/), [Règles de création](/fr/guide/smart-components/authors/) |
| Travailler en studio ou avec IA | [Studio](/fr/guide/smart-components/studio/), [Outils d’IA](/fr/guide/smart-components/ai/) |
| Publier les composants d’un partenaire ou d’un projet | [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/), [Vérifications](/fr/guide/smart-components/quality/) |

## Pages dans cette section

- [Modèle de composant](/fr/guide/smart-components/model/) couvre les quatre membres de l'interface, les types, les valeurs, les actions et les résultats, les effets secondaires et la version d'interface.
- [Intégration dans une page](/fr/guide/smart-components/page/) couvre les événements et actions des éléments, les boutons `data-sf-action` et les demandes qui peuvent être refusées.
- [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/) montre où développer un composant, que cinq fichiers à écrire, et quels fichiers la compilation génère. Il couvre également les noms réservés, le manifeste complet, les vues sauvegardées, les empreintes contractuelles et des exemples.
- [Balisage et modèles](/fr/guide/smart-components/markup/) couvre les modèles HTML, l'état de balisage, balisage statique et hydratation.
- [Assemblages](/fr/guide/smart-components/assemblies/) couvre les données à propriétaire unique, les clés dérivées, les rôles et les liaisons, les pièces montrant et cachant, les rôles par enregistrement, les mises en page, l'interface, le framework et l'étendue d'instance.
- [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/) couvre les instantanés de construction de temps de vues initiales, squelettes à partir de instantanés ou de lignes réelles, et réserver l'espace avant que le code ne fonctionne. Il explique l'hydratation, les trois phases d'un assemblage de premier affichage sans changement de layout, et comment démarrer les pièces immédiatement, quand affiché, ou quand ouvert.
- [Chargement et environnement d’exécution commun](/fr/guide/smart-components/runtime/) couvre la page des smart element partagé runtime, son ABI, l'ordre de chargement et le support du navigateur.
- [Règles](/fr/guide/smart-components/rules/) couvre les déclencheurs, les étapes supportées, les lectures et les conditions, en attendant l'hôte, les branches de repli, les sorties simultanées et la prévention de la boucle.
- [Données du serveur](/fr/guide/smart-components/data/) couvre les ports, déclarant un port sur un élément, la première réponse et la revalidation de fond, les sources, les réponses hôtes, les sept états de données, les changements et les flux.
- [Préférences d’affichage](/fr/guide/smart-components/view-preferences/) couvre la façon de stocker un utilisateur des changements visuels, y compris la clé de préférence, les champs de valeur, `SF.Preferences`, le stockage de l'hôte et la réinitialisation.
- [Emplacements](/fr/guide/smart-components/slots/) couvre le contenu de la page à l'intérieur d'un composant, les emplacements avec une interface et les emplacements par enregistrement.
- [Champs de formulaire](/fr/guide/smart-components/forms/) couvre les valeurs de forme, réinitialisation, validation, en utilisant un ensemble comme forme, et les valeurs héritées.
- [Champs par type de propriété](/fr/guide/smart-components/field-renderers/) décrit `SF.fieldRenderers`, qui affiche une propriété d'enregistrement dans une vue, un éditeur ou une cellule selon son type.
- [Galerie des types de propriétés](/fr/guide/smart-components/property-types/) montre chaque type de propriété en vue et mode d'édition.
- [Entrées: Lignes et nœuds](/fr/guide/smart-components/entries/) couvre l'état des enregistrements, la sélection, les enregistrements dans les cellules et la fenêtre pour les grandes listes.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) couvre la pile de calque partagée, la focus, les raisons de la fermeture et de la demande de l'utilisateur.
- [Présentation](/fr/guide/smart-components/look/) explique quand utiliser un paramètre, un modèle ou un nouveau composant et quelles variables CSS sont publiques à chaque niveau.
- [Langue](/fr/guide/smart-components/language/) couvre les fichiers linguistiques, recherche de chaînes par clé dans une règle, les étiquettes pour les listes fixes, la langue de préséance et les plurales.
- [Accessibilité](/fr/guide/smart-components/accessibility/) couvre les noms accessibles, les clés et leurs actions, et les annonces d'assemblage.
- [Noms et vocabulaire commun](/fr/guide/smart-components/names/) couvre les noms de balises, les verbes, les termes des données et les alias des noms anciens.
- [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/) couvre les préfixes de paquets, l'accès par l'interface publique et un registre d'éléments pour chaque version de paquets majeurs.
- [Vérifications](/fr/guide/smart-components/quality/) couvre les vérifications de construction, l'environnement de test d'administration utilisé avant publication, les profils de qualité, les vérifications de CI et le journal de débogage.
- [Règles de création](/fr/guide/smart-components/authors/) explique quand régénérer les fichiers après un changement de contrat, reprend un instantané après un changement visuel, et bosser la version après avoir changé de fichiers.
- [Studio](/fr/guide/smart-components/studio/) montre comment l'éditeur d'assemblage présente le modèle et le conserve lors de l'ouverture et de l'enregistrement.
- [Outils d’IA](/fr/guide/smart-components/ai/) décrit le résumé lisible par machine, les manifestes d'échantillons, le catalogue de pièces et la patching d'un manifeste.
- [Comparaison avec le modèle précédent](/fr/guide/smart-components/comparison/) cartographie les concepts antérieurs à leurs équivalents actuels.

## Sources

- Norme d'auteur: `simai.smart-component` 1.3.15. Pour le standard de répertoire à cinq fichiers (1.4), voir `docs/developer/component-files-1.4-report.md` dans `simai/ui-source`.
- Ports déclarés en temps d'exécution et en éléments partagés: voir `docs/developer/shared-runtime.md` et `docs/developer/early-port.md` dans `simai/ui-source`.
- Enregistrements de liaison, inventaires et vérifications de version: `simai.linkage` 1.0.0.
- Vocabulaire partagé: `simai.smart-vocabulary` 1.1.5.
- Résumé AI : `build-ai-summary.mjs` génère `simai.smart-component.ai.json` à partir du standard, du vocabulaire, des exemples de manifestes et `parts-catalogue.json`, le catalogue d'interface pour les composants de la distribution.

Le texte anglais de la norme fait autorité si les descriptions diffèrent.
