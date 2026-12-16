---
title: "Vérifications"
description: "Découvrez les contrôles obligatoires, les tests des versions candidates en intégration continue, les mesures de l’environnement de démonstration d’administration, les niveaux de maturité et les journaux de débogage des assemblages."
---

# Vérifications

La construction SIMAI Framework refuse tout composant qui échoue à un contrôle de la norme, y compris au contrôle de version 27a. Les sections suivantes regroupent les contrôles par objectif. Les numéros entre parenthèses renvoient à la norme. Le profil qualité fixe les seuils numériques. Le référentiel des composants indique séparément la maturité et le cycle de vie.

## Contrat et code

- Le manifeste passe validation du schéma. Les noms utilisent le cas de kebab et évitent les mots réservés. Les champs de niveau supérieur proviennent d'une liste fermée. Le validateur vérifie le texte source pour les clés d'objet dupliqué (1).
- La compilation génère le code d'élément, les méthodes, la règle Loader, et l'entrée du registre du manifeste (2). Avec le format de répertoire 1.4, cinq entrées maintenues par l'auteur produisent sept fichiers: `rule.js`, `aliases.json`, `meta.mjs`, `studio.fixture.json`, `studio.scenario.json`, `probe.json`, et `smart.manifest.json`. Toute différence entre un fichier généré et la sortie de construction attendue échoue la vérification.
- Chaque modèle de paires et chaque nom qu'il renvoie existe (3).
- Chaque icône existe dans la police d'icônes (9).
- Chaque port de l’hôte livré respecte son schéma (10).
- Les noms des événements et les charges utiles suivent le vocabulaire (11).
- Les noms de membres du caractère ne se heurtent pas aux noms de membres du composant (18).
- Le composant déclare tous les effets secondaires et précise sa version (19). Cette vérification couvre également l'accessibilité dans le navigateur, comme décrit ci-dessous.

## Assemblages, obligations et règles

- Chaque point de liaison et de connexion correspond à l'interface et au type de la partie. Chaque clé a un propriétaire. Les liaisons entre les niveaux ne forment aucun cycle. Les clés dérivées utilisent uniquement les opérations autorisées et ne forment aucun cycle. Les paramètres constants d'un rôle sont valides pour sa partie. `each` nomme une clé liste, et `if` et `hidden` nom des clés booléennes. Une disposition contient un `<x-role>` pour un rôle avec `each`. Si le marqueur de place est à l'intérieur d'un panneau conteneur, le conteneur utilise la liste des rôles comme ses éléments (4).
- Chaque règle a un `id` unique et renvoie aux événements, actions, clés et champs de charge utile existants. Les étapes, lectures et conditions proviennent de listes fermées. Les mutations ne peuvent pas utiliser `latest`. Chaque déclencheur apparaît une seule fois dans une liste de déclenchement, et `from` ne lit que les champs partagés par tous les déclencheurs. Une lecture `{"outcome": …}` se produit uniquement à l'intérieur de `otherwise`. Le temps d'exécution vérifie les déclencheurs et les champs de charge utile à nouveau au moment de la charge (5).
- L'interface d'assemblage est complète. Chaque valeur nomme une clé et au moins une règle émet chaque événement déclaré (6).
- Chaque interface d'une liste `accepts` s'évacue. Aucun exemple n'a un emplacement rejetée. Lorsqu'un emplacement répétée reçoit une nouvelle liste, elle conserve les instances existantes (31).
- Deux exemples de chaque montage sont exécutés sur la même page, gardent leurs clés séparées et produisent des ID uniques. Aucun modèle ne génère des ID à partir d'un compteur (32).
- La compilation enregistre l'empreinte du contrat. Le retrait ou la modification d'un membre depuis la version précédente nécessite une nouvelle version majeure. L'ajout d'un membre nécessite une nouvelle version mineure. Chaque rôle attaché à `@<major>` se résout à cette version majeure. Un exemple d'assemblage rejette une partie avec un membre d'interface modifié qu'il utilise et en signale la raison (35).
- Le candidat de la paire de framework exécute la sonde de portée d'instance et de concurrence (`tests/browser/instance-scope.browser.mjs`) dans un navigateur pour chaque exemple. Montage et retrait d'une instance 100 fois ne laisse aucun gestionnaire, minuteur, requête, flux ou observateurs. Une règle `drop` refuse une seconde déclencheur annulable avec `busy`. Une règle `latest` avorte la requête précédente. Une étape qui dépasse `timeout` retourne `unavailable` (36).

## Exemples et sonde de conformité

- Chaque exemple rend et satisfait ses affirmations `expect`. Un exemple d'assemblage scripté produit le journal attendu (7).
- Au moins un exemple d'exercices chacun déclaré clé sur le clavier (16).
- La sonde de conformité `probe.json` passe contre l'élément construit (20).
- La documentation relative aux composants suit la version 2 de la norme de la page de composants Smart (13).

## Premier affichage

- Chaque composant a une vue initiale. La compilation capture un instantané du navigateur pour chaque exemple, les instantanés sont envoyés, et le mode de vérification des instantanés ne trouve aucun désuet (8).
- Un instantané est identique sur les exécutions et reste dans 8 KB sauf si l'exemple déclare un surchargement avec `"first-paint": {"max-bytes", "why"}` (24).
- Chaque exemple se rend statiquement sans navigateur ou sans nom (21).
- Les rectangles englobants des vues statique et active coïncident à ±0,5 px près. Les couleurs, les propriétés d’accessibilité (rôle, nom et état) et les valeurs de formulaire sont identiques. L’absence de balisage statique fait échouer le contrôle 21. La comparaison est tout de même effectuée (22).
- Le balisage statique hydratant produit une instance, avec 0 px de décalage de mise en page et aucun cadre dans lequel le composant disparaît (23).
- Dans tous les cas, le squelette déclaré correspond à la zone de délimitation finale. Aux largeurs de 1280 et 390 px, une premier affichage d'assemblage donne à chaque partie ses limites finales à ±0,5 px, y compris les parties mesurées avec leur conteneur fermé ainsi qu'ouvert. La mesure commence une fois que les feuilles de style de premier affichage arrivent et couvre trois phases: HTML et feuilles de style, hydratation et arrivée de données. Chaque exception connue enregistre sa raison et le déplacement mesuré (24).
- Une partie qui n’a pas démarré ne charge aucun code et ne demande aucune donnée. Son ouverture ou son apparition lors du défilement déclenche un seul chargement du code et des données. Le squelette reste visible jusqu’à l’arrivée des données. Une réouverture ne recharge rien (33).

## Données

- Un composant avec un port passe la suite de test de port et rejoue les réponses enregistrées par l'adaptateur généré (25).
- Chaque réponse de l'hôte prend un composant de données à un état dans le vocabulaire. Il accepte `populated` uniquement comme un alias (26).
- Tant que `total-exact` vaut `false`, le nombre affiché est précédé d’un tilde (`~N`, point 29).

## Champs, couches et enregistrements

- Les vérifications de champ de formulaire couvrent la valeur soumise, réinitialisation, comportement désactivé et lecture seule, et validation qui bloque la soumission. Une partie exclue par `if` ne contribue ni à une valeur ni à une erreur de validation. Les champs dans un conteneur caché ne soumettent ni valeurs ni bloc de soumission. Les champs internes d'un composant restent hors du formulaire de page. Un assemblage de formulaires `valid` et `value` correspond à ceux d'un formulaire natif enveloppé autour de lui (14).
- Une couche se met au centre, la piége et la restaure avec une cible de repli. Seul le calque supérieur manipule Escape et les clics extérieurs (15).
- Pour un grand jeu d’enregistrements, une nouvelle liste `items` conserve la sélection et l’état de chaque enregistrement. Le nouveau rendu d’un enregistrement conserve le focus et la sélection internes. Le composant respecte les limites du profil qualité même lorsque le processeur est bridé (17). Voir [Entrées, lignes et nœuds](/fr/guide/smart-components/entries/).

## Accessibilité et langue

- Chaque exemple fonctionne dans un navigateur. Vérifie le rôle, le nom exact accessible, le comportement du clavier, l'anneau de mise à l'honneur, les changements de valeur et les résultats de la hache-core (deuxième partie de la vérification 19). Voir [Accessibilité](/fr/guide/smart-components/accessibility/).
- Chaque fichier de langue expédiée étiquete l'interface complète et les clés de règle et inclut chaque chaîne `runtime` de la langue source. Messages sélectionnés par des rôles d'assemblage de référence de code et utiliser des codes de cas de kebab. Les formulaires pluriels suivent les règles de langue et incluent `other` et `{n}`. Chaque code de message littérale d'une règle a une chaîne correspondante. Les entrées de liste fixe ne contiennent aucun texte d'affichage. Chacune a une étiquette dans `roles.<role>.items` ou `roles.<role>.columns` (12).

## Précision manifeste

- Toutes les variables CSS à l'aspect public lus par le code (`--sf-<tag>-<name>` avec un repli) apparaissent dans `css-variables`. Le manifeste déclare les effets secondaires présents dans le code. Aucune section manifeste n'est copiée par octet d'un autre composant (28).
- Un manifeste converti à partir du format précédent ne contient aucun élément `unmapped`. Le journal de changement documente chaque élément `partial` (27).
- Les versions suivent les modifications des fichiers selon `simai.linkage` 1.0.0. Chaque unité possède un descripteur contenant son identifiant, sa version, l’empreinte de l’ensemble de ses fichiers et ses dépendances. La publication échoue si l’empreinte change sans changement de version. Une commande recalcule les empreintes et les dépendances. Les changements de version sont explicites. Le contrôle s’applique à partir de la première paire du framework livrant l’inventaire des unités (27a). Voir [Lignes directrices pour l'élaboration](/fr/guide/smart-components/authors/).
- Les noms de cadre utilisent `sf-`. Les paquets partenaires utilisent leur propre préfixe et ne peuvent pas utiliser `sf-`. Un nom contient au plus trois mots après le préfixe et exclut `--`, `__`, `.`, et des mots dans `naming-words.json`. Il doit être unique et enregistré dans le registre ou la liste du paquetage propre. Le nom du répertoire correspond à la balise. Le manifeste déclare `family`, et un composant du paquet déclare également `package` (30).

## Sauvegarder les manifestes et générer le résumé de l'IA

- L'ouverture et l'enregistrement d'un manifeste sans modification conserve ses octets. Après une édition scriptée, l'ouverture et l'enregistrement de nouveau conserve également ses octets. L'éditeur conserve les champs `x-`, `$comment`, et l'ordre de règle, et rejette les clés dupliquées (34).
- Le résumé de l'IA de la version est construit à partir du standard, du vocabulaire, du catalogue de pièces et des manifestes d'échantillons valides. Chacune des pièces incluses, ainsi que son format et son fichier de langue, passe les vérifications 1, 4–6 et 12. Le catalogue intégré correspond au `parts-catalogue.json` que le validateur utilise pour résoudre les pièces (37).

## Aire de jeux administrative

Avant publication, la paire du framework est testée dans l’**environnement de démonstration d’administration** (38), une application fonctionnelle construite avec les composants distribués, des données préparées et un hôte simulant la latence. Les scénarios couvrent l’ouverture d’une liste et d’une fiche, le changement d’onglet, la recherche, le filtrage, la pagination et sa taille, une action groupée avec décompte approximatif (« ~N »), l’ouverture d’une fenêtre et d’un menu, et le passage de l’ordinateur au téléphone. Les tests combinent réseau rapide, 4G rapide et 3G lente, processeur sans limitation ou ralenti 4 et 6 fois, caches froid et chaud, et largeurs de fenêtre de 1 440, 1 024 et 390 px.

| Mesure | Limitée |
|:---|:---|
| Décalage de la mise en page | Au maximum 0,02 pour la page et 0 pour les composants propres boîtes |
| Images initiales | Pas de cadre vide ou non, pas de nom d'icône visible à la place de son icône, et un état de menu cohérent depuis le premier cadre |
| Demande de données | Dans les 100 ms du code de liste étant prêt. Un port déclaré demande des données plus tôt. |
| Loader après chargement | Pas de tâche supérieure à 50 ms |
| Temps jusqu'à ce que la liste soit interactive | Dans les 2,5 s sur fast-4G avec ralentissement 4× du processeur et une cache froide |

La liste est **interactive** à la fin de ces deux points:

- **Les lignes sont visibles.** Le composant a rendu des lignes depuis la réponse du port, a supprimé `data-sf-awaiting` et a affiché sa première ligne de données à l'écran. Les lignes de la page rendue plus tôt, telles que des lignes statiques ou une table rendu par le serveur, sont visibles avant que le composant soit interactif.
- **La première entrée reçoit une réponse.** À partir de ce point, le thread principal va 500 ms sans un cadre d'animation long (plus de 50 ms), permettant à la liste de gérer le premier clic ou frappe de touche dans un cadre.

Sur le réglage d'essai, des lignes statiques apparaissent après 0,7 s. Une mesure basée uniquement sur la première ligne visible aurait passé même si les lignes propres du composant ont pris 5.3 s pour apparaître.

## Profil qualité

Le profil ** de qualité** pour une version standard est utilisé dans `quality.json`. Il fixe les limites numériques pour la vérification 17, le seuil de fenêtre pour les grandes listes (300 enregistrements), et les limites de temps CI. Les vérifications lisent leurs limites à partir de ce fichier.

- Les chiffres de ce guide reflètent le profil actuel.
- Le profil enregistre la version standard, la mise en oeuvre de référence utilisée pour les mesures et la date de mesure.
- Les mesures sur les composants de référence peuvent justifier une nouvelle limite de profil sans modifier la version standard. Le registre des changements enregistre le réglage.

## Maturité des composants

Une page de référence de composant signale deux champs de la version `smart.manifest.json` générée . Les auteurs ne les entrent pas dans le répertoire des composants. Le catalogue lit le cycle de vie de `catalogue.json`. Les vérifications sur cette page établissent la disponibilité.

** La préparation** indique comment le composant a été testé.

| Affiche l'étiquette | Niveau | Signification |
|:---|:---|:---|
| Décrit | `described` | Le composant peut être chargé, fonctionne selon son manifeste, et a un scénario de test. L'acceptation du produit est en cours. Un projet peut l'utiliser, y compris en production, après avoir testé son propre scénario dans un navigateur. |
| Exécute dans un scénario Studio | `runnable` | Répond au niveau décrit et a passé un scénario Studio. L'acceptation du produit est en attente. |
| Vérifié par des essais d'acceptation | `verified` | Le scénario principal a passé les tests d'acceptation. |
| Accepté dans un produit | `accepted` | Un produit a accepté le composant et l'utilise avec succès. |
| `host-required` | `host-required` | Il nécessite une application connectée par un port. Voir [Données du serveur](/fr/guide/smart-components/data/#port). |

**Lifecycle** indique si l'interface peut changer. Une interface *expérimentale* peut changer entre les versions, alors pinez la version de framework dans votre projet. Remplacez un composant *déprécié* avant la suppression. Un composant *interne* est à utiliser uniquement pour framework. Voir [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet).

## Contrôles de l'IC

| Thème | Comportement |
|:---|:---|
| Environnement | Les contrôles 7, 20–25, 33 et 36 sont exécutés dans un navigateur sans tête dans SIMAI Framework et ui-pro CI contre le candidat **release**. Le terrain de jeu (38) est exécuté avant que la paire soit coupée pour être libérée. |
| Demande de retrait | Les tests ont changé les composants. Les changements à Core , un helper, ou un trait trigger vérifie pour chaque composant. |
| Version publiée | Chaque composant doit passer avant que la paire puisse s'envoler. |
| Échec connu | Une entrée `baseline.json` apparaît comme sautée avec une référence. Si une défaillance connue passe inattenduement, la course échoue de sorte que l'entrée peut être supprimée. |
| En attente | Les vérifications attendent qu'une condition devienne vraie. |
| Délais | Vérifier 20 permet 15 s par composant, vérifier 22 permet 10 s par exemple et vérifier 23 permet 20 s par composant. Excéder une limite échoue le contrôle. |
| Rapport | JUNIT XML avec une cas d'essai par vérification |
| Budget-temps | Environ 15 minutes pour tous les composants et jusqu'à 3 minutes par demande de tirage |

Sur le plan du test, deux séries consécutives ont été terminées dans le budget sans résultats intermittents.

## Erreur de gestion

Une erreur de composant laisse la page utilisable. Le composant signale des opérations incomplètes avec précision.

| Situation | Comportement des composants |
|:---|:---|
| Valeur de réglage non valide | Utilise la valeur par défaut. |
| Les styles ne se chargent pas | Continue le rendu sans bloquer la page. |
| Port manquant | Rapporte la capacité non disponible par l'état des données `unavailable`. Voir [Sept États de données](/fr/guide/smart-components/data/#sept-états-de-données). |
| Erreur de rendu | Enregistre l'erreur sur la console, définit `data-sf-error` à la phase (`render`) et expédie l'événement de base bouillonnant `sf-component-error` avec `detail: {phase, message, element}`. Le [limite du fragment](/fr/guide/layouts/building/interface-fragments/#limites-des-fragments) affiche un état d'erreur dans le lieu du composant. |

Le composant enregistre l'utilisation des noms d'héritage pris en charge dans `SF.deprecations`. Appelez `SF.deprecations.list()` pour voir ce qui les utilise encore sur cette page et `SF.deprecations.clear()` pour réinitialiser la liste. Voir [Alias pour les noms précédents](/fr/guide/smart-components/names/#alias-pour-les-noms-précédents) et [Changement du cycle de vie](/fr/guide/connection/change-lifecycle/).

## Registre de débogage

En mode de développement (habilitant `?sf-debug` dans l'URL ou `SF_BOOT_CONFIG.debug.scope`), chaque bus conserve un journal de :

- Chaque chaîne de causes de tours, les règles qui couraient, ont été sautées, ou ont été interrompues, chaque étape et ses lectures, chaque réponse de l'hôte, et les écrits appliqués.
- Les tours ont commencé pendant qu'un autre attendait et comment `concurrency` les traitait, les réponses `cancelled` résultant des actions de l'utilisateur, les données de port non sollicitées et l'intention de port correspondante, et les différences d'empreintes détectées au temps de chargement.
- Tout ce qui traversait la bordure de l'assemblage dans les deux sens.
- Une carte des clés avec leurs propriétaires et leurs lecteurs, et l'histoire du voyage dans le temps.

Le journal affiche les phrases tirées des fichiers de langue et supporte l'exportation de JSON. Le mode de production n'enregistre rien. Un virage ressemble à ceci :

```text
Run 14 · reason: list.open {id: "42"}
  rule r-open completed
    set chosen ← id = "42"
    emit open {id: "42"}
  applied: chosen = "42"; outbound: selected = "42"
```

## Voir aussi

- [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/) décrit `examples.json`, `probe.json`, et `baseline.json`.
- [Règles](/fr/guide/smart-components/rules/) explique les tours enregistrés dans le journal.
- [Résumé d'IA](/fr/guide/smart-components/ai/) décrit les contraintes fournies aux outils AI.
