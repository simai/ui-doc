---
title: "Comparaison avec le modèle de composant précédent"
description: "Retrouvez les équivalents des classes SfBaseElement et des fichiers smart.manifest.json écrits à la main dans la norme SIMAI Framework des composants Smart."
---

# Comparaison avec le modèle de composant précédent

Avant la norme, les composants Smart de SIMAI Framework héritaient de `SfBaseElement` et les auteurs rédigeaient `smart.manifest.json` à la main. Les tableaux ci-dessous indiquent les équivalents dans le modèle actuel. Les familles de composants ont migré une par une à chaque publication de la paire du framework, de `ui-8e0b5505db8f` à `ui-363de49bdfa8`. Depuis `ui-e84590925e63`, tous les composants Smart du framework utilisent le format de répertoire 1.4. Les anciens noms d’événements et de méthodes restent disponibles comme alias. Leurs échéances figurent dans [Noms et vocabulaire](/fr/guide/smart-components/names/#alias-pour-les-noms-précédents).

Les nouveaux composants suivent la norme dès leur première version. Un adaptateur fournit l'interface pendant la migration pour un composant qui manque toujours un manifeste. C'est le seul but de l'adaptateur.

## Structure et interface

| Concept précédent | Équivalent actuel | Référence |
|:---|:---|:---|
| Attributs et propriétés (`static props`, `inputs`) | **Paramètres** (`settings`) et **valeurs** (`values`). Déclarez une valeur éditable une fois dans `values`. | [Modèle de composant](/fr/guide/smart-components/model/) |
| État du composant | Exposer les valeurs à travers l'interface et les états visibles à travers les attributs hôtes dans `host-states`. | [État dans lequel le markup est effectué](/fr/guide/smart-components/markup/#l-état-est-visible-dans-le-balisage) |
| Méthodes publiques (`methods`) | **Actions** (`actions`) retournent `applied` ou `refused`. Les méthodes sont générées. Lisez directement les valeurs. | [Mesures et résultats](/fr/guide/smart-components/model/#mesures-et-résultats) |
| `SfBaseElement` classe, `index.js`, `rule.js`, `meta.mjs` | Un répertoire a cinq entrées entretenues par l'auteur: `component.json`, `examples.json`, `index.js` avec `js/`, `lang/<language>.json`, et `docs.md`. La construction génère la règle Loader , entrée de registre, et d'autres fichiers. | [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/) |
| Méthodes surridées (`onConnected`, `beforeRender`, etc.) | `behaviour.js` contient des valeurs calculées et des implémentations d'action. Utilisez les événements de rendu de base. | [Interface de base](/fr/guide/smart-components/model/#interface-de-base) |
| Modèle littéraire et `templateContext()` | Les objectifs standards pour **HTML gabarits** avec `{{…}}`, `:attr`, `@event`, `if`, et `each … key`, compilé pour Liter au moment de la construction. La plupart des composants actuellement rendre le markup en JavaScript (`js/templates/`). | [Balisage et modèles](/fr/guide/smart-components/markup/) |
| Modèle externe (`template="compact"`) | Stockez `template.<name>.html` dans le répertoire des composants. Nommez les modèles par mise en page. | [Présentation](/fr/guide/smart-components/look/) |
| Membres des éléments de base publique `refresh(reason)`, `set()` et `state` | Maintenant `rerender`, `assign`, et privé `#state`, avec des alias pour les anciens noms. Ceci libère `refresh` pour l'action du vocabulaire. | [Interface de base](/fr/guide/smart-components/model/#interface-de-base) |
| Emplacements peuplées des enfants tag . | Insérez le contenu original sans le copier. Les emplacements supportent `accepts` et `each`. | [Emplacements](/fr/guide/smart-components/slots/) |
| Placeurs et squelettes avant les charges de code | Chaque exemple fournit un balisage statique que le composant prend en charge dans un cadre. | [Marquage statique](/fr/guide/smart-components/markup/#marquage-statique) |
| Version des composants et compatibilité écran | Le registre et le fichier de verrouillage stockent une empreinte **contract**. Un rôle peut pincer `part@<major>`. Si un membre utilise des changements, le chargement rejette la pièce. | [empreinte du contrat](/fr/guide/smart-components/folder/#empreinte-du-contrat) |
| Manoeuvres et minuteries nettoyées par le composant | **Instance shope** relie le travail à un signal d'avortation, donc il se termine par l'instance. | [Champ d'application de l'instance](/fr/guide/smart-components/assemblies/#champ-d-application-de-l-instance) |
| Sauvegarder un manifeste dans un outil | Écrivez les nouveaux fichiers dans leur forme canonique et conservez les octets inchangés des fichiers existants. Les outils d’IA appliquent les modifications avec JSON Patch. | [Format du fichier manifeste](/fr/guide/smart-components/folder/#format-du-fichier-manifeste), [Partagez un manifeste](/fr/guide/smart-components/ai/#partagez-un-manifeste) |

## Événements

| Concept précédent | Équivalent actuel | Référence |
|:---|:---|:---|
| Événements séparés par des colons (`sf-menu:navigate`, `modal:after-close`) | `<tag>-<verb>` et `<tag>-<verb>ed`. Les anciens noms ont daté des alias. | [Noms des événements](/fr/guide/smart-components/names/#noms-des-événements) |
| Nom de l' événement DOM dans le manifeste (`events.sf-modal-closed`) | Déclarez le verbe (`closed`). La construction dérive le nom DOM. | [Evénements sur la page](/fr/guide/smart-components/page/#noms-des-événements) |
| Suffix `-intent` (`sf-table-query-intent`) | Utilisez les verbes de vocabulaire, comme dans `sf-view-table-query` et `sf-view-table-apply`. | [Verbes propres aux composants](/fr/guide/smart-components/names/#verbes-propres-aux-composants) |
| Convention `change` | `change` rapporte uniquement les modifications de l'utilisateur. Observer les mises à jour externes par le biais de `data.<key>`. | [L'événement de changement](/fr/guide/smart-components/page/#l-événement-de-changement) |
| `modal:before-close` et similaires avant les événements | Une demande annulable, `<tag>-close {reason, unsaved}`. | [Raisons étroites](/fr/guide/smart-components/layers/#raisons-étroites) |
| Étapes du cycle de vie `sf-connected`, `sf-before-render`, `sf-disconnected` | Utilisez les événements de base `sf-props-change`, `sf-updated`, `sf-after-render`, et `sf-component-error`. Les composants ne reproduisent pas les événements du cycle de vie. | [Interface de base](/fr/guide/smart-components/model/#interface-de-base) |
| `data-sf-modal-*`, `data-sf-drawer-*` | Un attribut de bouton unique, `data-sf-action="<id>.<action>"`. | [Boutons d'action](/fr/guide/smart-components/page/#boutons-avec-data-sf-action) |

## Composants composites et données

| Concept précédent | Équivalent actuel | Référence |
|:---|:---|:---|
| Composant composite (`kind: "composite"`) | Une **assemblage** (`kind: "assembly"`) a des parties assignées aux rôles, un propriétaire unique pour chaque morceau de données, et des règles. | [Assemblages](/fr/guide/smart-components/assemblies/) |
| Composants de connexion sans code projet, `composition` | Utilisez `roles` et `bind` pour les liaisons. Décrivez les réactions dans `rules` avec des règles « Quand → Seulement si → Faire ». | [Règles](/fr/guide/smart-components/rules/) |
| Évènements qui bouillonnent à partir d'éléments nichés | Les événements partiels s'arrêtent à la limite de l'assemblage. Seul `emit` envoie les événements. | [Périmètre de l’assemblage](/fr/guide/smart-components/assemblies/#périmètre-de-l-assemblage) |
| Paquets de composants de produit avec préfixes propres à leur responsable | SIMAI construit des composants dans le framework et ses ensembles (view, chat, mail, editor, effets, graphique, pro), tous sous `sf-`. Les écrans de produits sont des ensembles. Les partenaires et les projets publient sous leurs propres préfixes et s'intègrent par une interface. | [Où développer des composants](/fr/guide/smart-components/folder/#où-développer-des-composants), [Paquets partenaires et paquets de projet](/fr/guide/smart-components/packages/) |
| Computations et drapeaux dans le code du projet | **Les clés déviées** utilisent un ensemble fermé de lectures et de conditions. Les règles ont des étapes `append` et `remove`. D'autres logiques appartiennent à la partie. | [Clés dérivées](/fr/guide/smart-components/assemblies/#clés-dérivées), [Règles](/fr/guide/smart-components/rules/) |
| Cacher des champs avec des styles | `if` supprime la pièce du DOM, du formulaire et de la validation. `hidden` la maintient en place et désactive les champs à l'intérieur. | [Pièces de présentation et de cache](/fr/guide/smart-components/assemblies/#pièces-de-présentation-et-de-cache) |
| Traitement d'un refus d'hôte après un changement infructueux | La branche `otherwise` lit le résultat en utilisant `{"outcome": "answer"}`, `"reason"`, ou `"message"`. Utilisez `from` pour lire l'événement. | [Lisez le résultat](/fr/guide/smart-components/rules/#ce-qui-est-autrement-écrit) |
| Un gestionnaire pour plusieurs événements | Donnez à `on` une liste de déclencheurs. `from` ne peut lire que leurs champs partagés. | [Déclencheurs](/fr/guide/smart-components/rules/#déclencheurs) |
| Notification de bâtiment ou texte rapide en code | La règle passe un code et compte. Le fichier de langue stocke les chaînes et les formes plurielles dans `roles.<role>.words`. | [Messages sélectionnés par des codes de règles](/fr/guide/smart-components/language/#messages-sélectionnés-par-des-codes-de-règles) |
| Option, onglet et étiquettes de colonne dans les paramètres | Le manifeste contient uniquement `value` et `key`. Stockez les étiquettes dans `roles.<role>.items` et `roles.<role>.columns` dans le fichier linguistique. | [Étiquettes pour les listes fixes](/fr/guide/smart-components/language/#étiquettes-pour-les-listes-fixes) |
| Configuration des onglets basés sur les enregistrements avec une méthode | Un rôle par enregistrement à l'intérieur d'un panneau contenant répète le panneau. Le conteneur utilise la même liste. | [À l'intérieur d'un panneau de conteneur](/fr/guide/smart-components/assemblies/#à-l-intérieur-d-un-panneau-de-conteneur) |
| Représentation en attendant une réponse | Un réglage `concurrency` (`parallel`, `queue`, `drop`, ou `latest`) avec `timeout`, `retry`, et le résultat `cancelled`. | [Cours simultanés](/fr/guide/smart-components/rules/#cours-simultanés) |
| Transmission des réponses de chat et des téléchargements de fichiers (`upsert`, `file-complete`) | Les deux utilisent le même cycle de vie du flux: `begun`, `chunk`, `completed`, `failed`, `cancelled`. La clé d'entrée est `growing`. | [Cours](/fr/guide/smart-components/data/#cours) |
| Validation d'un formulaire entier uniquement par un `<form>` natif | Un assemblage peut agir comme un formulaire. `form.aggregates` fournit `valid`, `value`, `check-validity`, et `reset`. | [Assemblage utilisé comme formulaire](/fr/guide/smart-components/forms/#assemblage-utilisé-comme-formulaire) |
| Recette et document comme deuxième modèle de composition | L'assemblage est le modèle de composition unique. Recette et Document compilent pour les ensembles ou restent des formats de stockage. | [Un modèle de composition](/fr/guide/smart-components/assemblies/#un-modèle-de-composition) |
| Port et intentions de l'hôte | Déclarez `port` dans le manifeste et utilisez l'adaptateur généré. Le **source**, `sf-source`, fournit des données. L'hôte a **quatre types de réponses**. | [Données du serveur](/fr/guide/smart-components/data/) |
| Passation manuelle d'un port à chaque composant | Appelez `connect-port` une fois sur l'assemblage de haut niveau. Le temps d'exécution livre le port aux pièces à n'importe quelle profondeur. | [Ports à l'intérieur des assemblages](/fr/guide/smart-components/data/#ports-à-l-intérieur-des-assemblages) |
| Lister la requête avec vue, ordre et page | Utilisez `saved-view`, `sort` comme liste de `[{key, direction}]`, et numérique `page` et `page-size`. Les formulaires précédents restent des alias jusqu'en 2026-12-01. | [Écran des clés de données](/fr/guide/smart-components/names/#écran-des-clés-de-données) |
| Relecture des données derrière un onglet fermé | Une partie en cours d'exécution dans un conteneur fermé reporte la lecture et la lecture une fois lorsque le conteneur s'ouvre. | [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/) |
| États des données (`populated` et autres) | Le vocabulaire définit sept états. Utilisez `ready` pour `populated`. | [Sept États de données](/fr/guide/smart-components/data/#sept-états-de-données) |
| Vue personnelle (`persistence.view_preference`) | Le composant conserve `persistence.view_preference` dans son manifeste. Une clé d'assemblage utilise `"persist": "local"` ou `"host"`. | [Historique et persistance](/fr/guide/smart-components/assemblies/#historique-et-persistance) |
| Champs par type de propriété et par cellules de table | Afficher une valeur de cellule avec un balisage basé sur la classe. Utilisez un élément intelligent uniquement pour l'édition. Une écriture de cellule attend `settle`. | [Entrées, lignes et nœuds](/fr/guide/smart-components/entries/) |

## Migration manifeste de `smart.manifest.json` à `component.json`

| Domaine précédent | Équivalent actuel |
|:---|:---|
| `inputs` (Schéma JSON) | `settings` et `values` |
| `events` | `events` avec des noms du vocabulaire |
| `methods` | `actions`. Les méthodes de lecture sont supprimées. |
| `state.machines` | Les composants de données utilisent l'état des données `state`. Les champs exposent des états visibles tels que `at-min` et `inherited` comme attributs hôtes. |
| `persistence` | `persist` sur la clé |
| `composition` | `roles` et `bind`. La construction dérive `uses`. Déplacez `declarative.slots` vers `slots` et `declarative.host_port` vers `port`. |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | `catalogue.json` |
| `provenance`, `runtime_pair` | Construire le fichier de verrouillage |
| Données du studio | `examples.json` |
| `readiness` | Contrôles standard |
| `contracts.*` (texte libre) | `docs.md` ou un exemple |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` avec des actions et `accessibility.name.from` |
| `aria-label`, `role` comme paramètres d'entrée | Attributs de l'hôte |
| Paramètres de chaîne contenant des numéros (`min`, `max`, `step`, `heading-level`) | `number` avec `integer`, `min`, `max`, et `step` |
| `keys` pour le comportement clavier d’une partie | `keyboard`. Les montages réservent `keys` pour les données. |
| Effets de bord libres | `side-effects` |
| Haut niveau `announces` | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | Gardez les champs existants. |

Avec le format de répertoire 1.4, la construction génère `smart.manifest.json`, `rule.js`, `aliases.json`, `meta.mjs`, les fichiers Studio et `probe.json` de `component.json`, `examples.json` et `lang/`.

Un script migre des manifestes anciens. Il liste les éléments non mapés par composant pour examen lors de la validation des manifestes migrés. Voir [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/).

## Différences connues dans la distribution actuelle

Les écarts de la norme sont relevés dans les composants expédiés. Chacun est traité à mesure que sa famille migre.

Les éléments suivants ont été résolus et retirés du tableau :

- Core ne masque plus la page entière. L’hydratation par la base commune évite que l’élément s’affiche en double à côté de ses enfants statiques (simai/ui-source#39, #40, version `ui-133dc02b833d`).
- `sf-tree` rend une liste plane de lignes clavées et de classe. Au-dessus de 300 entrées visibles, il ne rend que les lignes dans la vue (simai/ui-source#43, `sf-tree` 2.0, relâchez `ui-363de49bdfa8`).
- `sf-view-properties` conserve une version par enregistrement et lit des sections par `group.load` (éléments de migration 25 et 35, port 1.15.0 dans la version `ui-dde3ef154c34`, ui-pro `c6f3cfc`).
- Pièces sous un faux `if`, à l'intérieur d'un conteneur fermé, ou avec `start` réglé à `opened` ou `visible` reporter le chargement de leur code. Les éditeurs de champs dans `sf-view-properties` chargent également parzily (simai/ui-source#47, relâchez `ui-6d7ee4232223`, ui-pro `41956dc`).
- Chaque élément intelligent a l'action de base `connect-port`, et `SF.Assembly` livre le port aux pièces (release `ui-8ae9162049f4`).
- Vérifiez 36 exécute une sonde de navigateur contre le candidat de release. Enlever un composant ne laisse aucun gestionnaire, minuteur, ou requêtes derrière (élément de migration 36, release `ui-5b5b8543358e`).
- Avant de charger son code, un élément n'occupe que l'espace que la page lui donne. Il se rend après la charge de ses styles. Loader tient le fil principal pour au plus 50 ms (environnement test 25, relâchez `ui-f528fb4a3c0a`).
- Tous les éléments intelligents sur une page partagent une durée d'exécution, éliminant la copie du calque d'éléments dans chaque paquet (release `ui-1fe369009512`).
- Lorsqu'un élément déclare un port, Core demande les premières lignes avant les charges de code de composant (`SF.EarlyPort`, relâchez `ui-9d72994c3163`).
- La compilation génère l'entrée de registre `smart.manifest.json` de `component.json`, les gardant en synchronisation (standard 1.4, tous les composants Smart de framework depuis `ui-e84590925e63`).

Postes en suspens :

| Thème | Élément de suivi |
|:---|:---|
| `sf-modal` copie le contenu de l’emplacement avec `outerHTML`, perte des gestionnaires d'événements de page. | Simai/ui-source#42 |
| Les ID générés par les compteurs se heurtent entre les champs de classe et les champs intelligents. | Simaï/ui-source#41 |
| Il y a trois listes de couches et deux bases d'index z. | simai/ui-source#36, #37 |
| `sf-view-table` rend plus d'une centaine de nœuds par rangée et manque de fenêtres. | Simaï/ui-pro#2 |
| La description `sf-switch` devient partie de son nom accessible. `sf-menu` déclare `Escape` pour toutes les mises en page. | Simaï/ui-source#44 |
| `SF.language.use` a priorité sur `[lang]`. Les formulaires pluriels manquent, et la paire de framework ne contient aucun fichier linguistique. | Simai/ui-source#45 |
| Déplacer `sf-modal` dans `body` perd la langue hôte, le thème et les variables. L'état de `sf-switch` utilise uniquement un token de rôle pour sa couleur. | Simaï/ui-source#46 |
| Un `sf-switch` vérifié sans `value` soumet une chaîne vide au lieu de `on`. | Simai/ui-source#38 |
| Le réglage d'une erreur de champ par une action ne change que sa couleur. Le formulaire soumet toujours. | Scénario standard A2 |
| Les paramètres utilisent les noms de prototype: `aria-label`, `title`, `role`, `blur`, `prefix`, et `spellcheck`. Supprimer `aria-label` et `role` des paramètres et renommer les autres avec des alias. | Poste 26 Migration |
| Le convertisseur de manifeste écrit les noms DOM comme clés d'événement. Il se déplace vers les verbes. | Poste 27 Migration |
| Le clavier `keys`, les effets secondaires et `announces` occupent toujours leurs anciens emplacements. Les anciens formulaires sont lus avec un avertissement jusqu'à 1.4.0. | Poste 28 Migration |
| Certains paramètres stockent les numéros comme chaînes. Migrez-les vers `number`. | Poste 29 Migration |
| Certains composants ont un second texte de documentation à côté de `docs.md`, et la référence est construite à partir de la version publiée au lieu du candidat. | Poste 30 Migration |
| `sf-message-log` remplace le nœud de message sur chaque bloc de réponse, laissant le focus tomber à `body`. Le flux ne peut être défini que par des méthodes. | Poste 31 Migration |
| `sf-chat-composer` a été construit dans le produit. Ses événements `sf-chat-send` et `sf-chat-stop` deviennent `sf-chat-composer-submit` et `sf-chat-composer-stop`. | Poste 32 Migration |
| Studio ne peut pas ouvrir un manifeste. Un seul enregistrement perd `id`, `version`, `family`, les noms de rôles, le drapeau automatique et le fichier de langue. | Point 33 sur les migrations |
| Toutes les balises utilisent un registre d'éléments partagés, donc deux versions principales d'une balise ne peuvent pas coexister sur une page. | Point 34 de l’ordre du jour relatif aux migrations |
| ui-admin passe le port manuellement à chaque composant (`setHostPort`) et répond à `sf-host-port-request` lui-même. Le temps d'exécution de l'assemblage livre le port, répète les panneaux, reporte la lecture et résout les chaînes par code. | Poste 37 Migration |
| Le port de visualisation des données 1.12 rejette `confirm` dans l'opération en vrac `bulk.apply_selected`, bien que les hôtes demandent confirmation. Le port 1.13.0 ajoute le champ. | simai/ui-source #48, rubrique 38 sur la migration |
| `sf-view-properties` n'émet pas de `saved` et n'a pas d'état fermé, donc la page crée et supprime le panneau lui-même. | simai/ui-pro#4, rubrique 39 sur la migration |
| L'aire de jeux ui-admin rafraîchit la liste deux fois au démarrage. L'hôte de référence utilise des traits de raison, tandis que Larena utilise des soulignements. L'hôte de référence ne répond pas à `record.delete`. | simai/ui-admin#1, rubrique 40 sur la migration |
| La clé `view` utilise un nom réservé et l'ordre de tri est écrit comme `{field, dir}`. | Point 41 de l’ordre du jour relatif aux migrations |
| `sf-tabs` prend des éléments par `setItems` et déclare `items` comme une chaîne. `sf-modal` et `sf-toast` n'acceptent pas `code` et `count`. | Poste 42 - Migrations |
| Dans le catalogue des pièces, certains événements utilisent des noms DOM, certains champs d'événements détiennent l'élément lui-même, certains paramètres sont des attributs hôtes, certains membres utilisent des noms prototypes et plusieurs paramètres de chaînes détiennent des listes. L'événement de flux `started` est renommé `begun`. | Poste 43 Migration |
| Certains paramètres de chaîne contiennent du texte orienté vers l'utilisateur. Déplacez leurs valeurs par défaut dans `runtime` dans le fichier de langue. Le stand-in `sf-source` a pris `page` comme objet. | Poste 44 Migration |

## Questions ouvertes dans la norme

La norme 1.3.12 laisse ouvertes les questions suivantes :

- Comment la version ui-pro major devrait-elle se rapporter aux paires SIMAI Framework?
- Comment les valeurs des documents de composition peuvent-elles être classées selon les types clés? L'approche générale est définie. Le tableau de cartographie accompagnera le premier document que compile Docara ou Larena.
- Quels composants de comportement suivent `sf-source` ? Les candidats incluent `sf-form-state` (une touche modifiée par un calque `unsaved`) et des raccourcis clavier.
- Comment la barre de validation de Studio gère-t-elle les changements optimistes des clés individuelles et de leur rollback ?
- Comment une page devrait-elle gérer le balisage statique pour deux versions majeures de la même étiquette?
- Quels opérateurs de reliure au-delà de `debounce`, ou lire au-delà de la liste fermée, sont nécessaires? Chacun nécessite un environnement de test démontrant le besoin.
- `do` devrait-il avoir un `answer` optionnel comme `ask` ? Actuellement `do` ne retourne rien à la règle. Le résumé de confirmation de l'hôte et l'empreinte atteignent la règle par des valeurs source. Un `answer` les supprimerait de l'interface source.
- Que doit prévoir l'hôte pour `persist: "host"` pour stocker un paramètre sur l'hôte au lieu de dans le navigateur?
- Si un assemblage est lui-même un calque, doit-il déclarer `layer` et joindre la pile de calque partagée ?
- Comment vérifier si des fichiers nommés par le manifeste, tels que `docs.md`, layouts et fichiers de langue, existent-ils?
- Une interface de trait devrait-elle lister ses propres chaînes ? Le trait `field-inherit@1` fournit les paramètres de texte `inherited-text` et `reset-label` à six champs.

## Voir aussi

- [Composants Smart](/fr/guide/smart-components/) introduit ce chapitre.
- [Alias pour les noms précédents](/fr/guide/smart-components/names/#alias-pour-les-noms-précédents) énumère les anciens noms et leurs dates d'expiration.
