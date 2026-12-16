---
title: "Premier affichage et chargement différé"
description: "Découvrez comment les instantanés de construction, les squelettes et l’hydratation stabilisent la mise en page, puis comment un assemblage charge le code et les données d’une partie à son ouverture ou lorsqu’elle devient visible."
---

# Premier affichage et chargement différé

L’utilisateur doit reconnaître la structure de l’écran dès la première image. La page charge ensuite uniquement les éléments nécessaires. Chaque composant fournit une vue initiale. Pour son premier affichage, un assemblage combine les vues initiales de ses parties et détermine quand activer chacune. Le chargement du code et celui des données suivent la même règle de démarrage.

## Chaque composant a une vue initiale

La vue initiale est ce que l'utilisateur voit avant l'arrivée du code. **Chaque composant Smart** en a besoin, d'un bouton à une table. Sinon, l'assemblage aurait un vide dans son premier cadre. Les données disponibles déterminent ce qu'il faut afficher.

| Composant | Vue initiale |
|:---|:---|
| Apparence connue des paramètres, tels qu'un bouton, un champ, un onglet ou un commutateur | Marquage statique montrant l'aspect final avant l'interaction disponible. |
| Les données arrivent plus tard, comme avec un arbre, menu ou sélectionneur de profil | Un squelette avec des barres à la place du texte, occupant le même espace que la vue chargée. |
| Calque fermé, comme une boîte de dialogue, un tiroir, un popover ou un menu | La couche démarre fermée. Seule la déclencheuse apparaît, s'il en a une. |

Tous les composants Smart SIMAI Framework expédient une vue initiale, y compris les composants nouvellement ajoutés.

## Snapshots de la durée de construction

Le build capture la vue initiale. Il ouvre chaque exemple de composant dans un navigateur en utilisant le build de version et le vrai Loader , puis enregistre ce que le composant rendu.

| Fichier | Sommaire |
|:---|:---|
| `static/<template>/<example>.html` | L'hôte avec ses attributs, une île JSON pour les listes et les objets, et le rendu marqué `data-sf-static`. |
| `static/<template>/<example>.skeleton.html` | Le squelette pour le même exemple, pour les composants dont les données arrivent plus tard. |
| `static/sheets.json` | Feuilles de style nécessaires au balisage : Core, styles des composants, icônes, familles d’utilitaires et feuille d’utilitaires demandée par Loader pendant un temps d’inactivité. La liste précise aussi si `<html>` nécessite une classe de thème. |

- La compilation lit des exemples de `examples.json`. Pour un composant sans exemples, elle capture la vue par défaut.
- Un instantané est stable une fois que trois lectures consécutives correspondent.
- **Les couches fermées restent fermées.** Les snapshots des boîtes de dialogue, tiroirs, popovers, menus et déroulants ne comprennent que leur déclencheur, si présent. Ils omettent le contenu des couches fermées.
- **La limite est de 8 KB par instantané.** Pour un instantané plus grand, l'exemple doit déclarer `"first-paint": {"max-bytes": N, "why": "…"}`. Sinon, la vérification de l'instantané échoue. L'application de cette limite a réduit l'instantané `sf-input-country` de 107 KB à 1.7 KB.
- ** Deux séries de capture doivent produire des octets identiques**. La construction fait respecter cette exigence de plusieurs manières :
  - L’outil capture la page avec sa police de texte, Inter, après chargement de celle-ci. Les pages en ligne conservent `font-display: optional`.
  - Il corrige l'horloge à `2026-10-27T12:00:00+03:00` à moins que l'exemple ne précise `"first-paint": {"now": "…"}`.
  - Il exclut les valeurs mesurées par code, y compris les dimensions et décalages pixel, le clipage, les traductions et les variables CSS à valeur pixel définies par le composant.
  - Il omet les marqueurs de chargement tels que `loaded` et `sf-icon-loaded` sur `sf-icon`.
  - Il série une liste ou un objet pour une seule fois, dans une seule île JSON.
- Les snapshots sont engagés avec les sources afin que les builds de paquets et la documentation CI peuvent les utiliser sans un navigateur.
- Le mode de vérification snapshot Ìs échoue lorsqu'un snapshot est manquant ou diffère du rendu courant. Le candidat de la paire de frameworks exécute cette vérification, donc **un snapshot stale bloque la version**.

```sh
# update all snapshots from the build output
node scripts/snapshot-first-paint.mjs <build directory>
# check without writing any files
node scripts/snapshot-first-paint.mjs <build directory> --check
```

Un commutateur, par exemple, nécessite dix feuilles de style en plus de `core.css` et soit `theme-light` ou `theme-dark` sur `<html>`. Une page qui intègre un instantané doit charger les feuilles de style listées dans `sheets.json`.

## Squelette

Un composant déclare les données à l'arrivée tardive dans son manifeste et maintient son squelette visible jusqu'à ce que ces données arrivent :

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **La compilation dérive le squelette de l'instantané.** Il remplace chaque texte exécuté par une barre de la même taille de police, respectant l'ellipsie à une seule ligne ou le clipage. Il efface les valeurs et remplace les images par des remplissages solides. L'hôte squelette porte `data-sf-first-paint="skeleton"` et `aria-busy="true"`.
- **Écrire `skeleton.html` uniquement lorsque le squelette généré est incorrect.** Ceci se produit habituellement lorsqu'un paramètre détermine le nombre de lignes répétées. Un modèle personnalisé remplace le paramètre généré et lit son compte de lignes à partir du paramètre :

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- Un squelette lit uniquement les paramètres. Il ne nécessite aucune donnée.
- Le squelette et la vue finale doivent avoir les mêmes limites, indépendamment des données. Réserver un nombre fixe de lignes pour le texte à longueur variable : une avec une ellipse, ou plusieurs avec un clipping et une hauteur minimale correspondante.
- Les squelettes fonctionnent avant tout script.
- Pour un composant sans port ou avec des données d'arrivée tardive, le balisage statique fournit la vue initiale.
- **Utilisez une impulsion par groupe.** Appliquez `.sf-skeleton--animation-pulse` sur le conteneur de sorte que l'ensemble du squelette s'impulse ensemble. Il reste immobile avec `prefers-reduced-motion`. Le regroupement de l'animation accélère sensiblement le rendu des rangs sur un CPU lent.

**Un composant avec un port** utilise son balisage réel de ligne ou de carte pour le squelette, avec des barres à l'intérieur. Le nombre de répétitions vient d'un paramètre qui limite les données, comme la taille de la page, une limite de ligne, ou un compte prévu. Par exemple, `sf-view` et `sf-admin-menu` utilisent `expected-columns`. Le squelette et les données chargées partagent ensuite les mêmes styles, y compris les requêtes de support et de conteneur, et occupent les mêmes limites à chaque largeur.

- Si aucun paramètre ne prédit la taille, comme avec une mise en page d'enregistrement ou le nombre d'éléments de menu, le composant maintient ses limites **extérieures**. Il remplit sa zone attribuée ou la `min-block-size` déclarée et permet au contenu de croître à l'intérieur de sa propre zone de défilement.
- **Les pages de liste sont une exception.** Une page de liste a une zone de défilement, et la liste ne devient jamais une autre (décision du propriétaire, 15 octobre 2026). Son squelette tire la forme des données des paramètres.

**Les composants publient leurs dimensions.** Pour laisser une page réserver l'espace à l'avance, un composant expose les variables CSS dérivées des jetons de taille et documente la formule. Par exemple, `sf-view-table` expose `--sf-table-row-block-size-<size>`, `--sf-table-head-block-size-<size>`, et `--sf-table-toolbar-block-size-<size>`.

Composants avec des squelettes à snapshot tard à l'arrivée des données: `sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed` et `sf-profile-picker`. Seul `sf-profile-picker` utilise un squelette manuscrit: un bouton effondré avec une barre à la place du nom de profil (`{"file": "skeleton.html", "late": ["profiles"]}`).

## Hydratation dans le navigateur

Lorsque l'élément vivant prend le contrôle du markup rendu, il:

1. **Adopte ou remplace** les enfants marqués `data-sf-static` sur leur premier rendu, dans un seul cadre, sans rendre à leurs côtés.
2. **Produit le même DOM** pour les mêmes paramètres.
3. **Lit les valeurs initiales des attributs hôtes** et de l'île `<script type="application/json" data-sf-settings>`. Un écart dans les enfants prérendus ne peut pas inverser l'état du composant.
4. **Soumet la même valeur de forme** que le balisage prérendu.

La base d'éléments intelligents partagés implémente une fois l'hydratation pour tous les composants. Une partie à l'intérieur d'un parent prérendu adopte son propre balisage avant sa première rendu, évitant une instance en double. Un composant avec des données à l'arrivée tardive garde son squelette prérendu jusqu'à l'arrivée des données, puis le remplace par du contenu dans un cadre.

Core maintient la page visible. Avant qu'une balise soit définie, elle ne cache que des éléments qui n'ont ni balisage ni squelette prérendus.

## Espace réservé avant les charges de code

Jusqu'à l'arrivée de son code, un élément intelligent occupe l'espace attribué à la page :

- **Avec une vue initiale prérendue** (`data-sf-static`), l'élément montre ce markup et utilise ses limites.
- **Sans vue initiale**, l'élément ne réserve que la hauteur déclarée par la page par `block-size`, `min-block-size`, ou `--sf-skeleton-block-size`.
- ** Core ne déduit pas de forme.** Un compte de rangs (`--sf-skeleton-rows`) seul ne réserve pas d'espace. Core ne dessine pas de barres à l'intérieur de `rows`, `record`, ou `menu` placeholders. Les placeholders `block` et `line` remplissent l'espace déclaré d'une seule barre.

La page ou la vue prérendue détermine les limites. Si la page ne fournit ni balisage ni taille, l'élément grandit lorsqu'il est rendu.

Le composant se rend après l'arrivée de ses styles, évitant un cadre de texte non styleté. Voir [Ordre de chargement](/fr/guide/smart-components/runtime/#ordre-de-chargement).

Le balisage du serveur sélectionne un élément de remplacement au moyen de `data-sf-skeleton`. Le manifeste de version généré pour chaque composant (`smart.manifest.json`) en déclare la forme dans `presentation.skeleton.shape`.

| Valeur | Comportement avant les charges de code |
|:---|:---|
| `rows`, `record`, `menu` | Réserver la hauteur déclarée et rester vide jusqu'à ce que le composant tire son propre squelette. |
| `block` | Remplir les limites déclarées d'une seule barre. Sans hauteur, utiliser la hauteur d’un contrôle de taille 1. |
| `line` | Afficher une barre dans une ligne de texte. |
| `none` | N’affiche aucun élément de remplacement. Ce choix convient aux éléments en ligne et aux calques superposés à la page, car un élément de remplacement décalerait la ligne qui les contient. |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

Un marqueur de place apparaît seulement alors que l'élément n'est pas défini (`:not(:defined)`) et n'a pas de vue initiale prérendue. Il s'impulse à moins que l'utilisateur ne préfère un mouvement réduit. Loader montre son préchargeur (`SF_BOOT_CONFIG.preloader`) uniquement sur des pages sans vues initiales prérendues ou des marqueurs de place. Le tableau suivant liste chaque composant. La référence du composant le liste également sous le marqueur de place montré avant les charges de code.

### Formes des composants

Cette liste vient de la version `ui-22467e65a6a9` et le paquet manifeste et est mis à jour avec eux. Le champ `presentation.skeleton.shape` déclare la forme. Un composant avec son propre squelette pour le chargement des données déclare `while_loading: template`.

| Forme | Composants |
|:---|:---|
| `rows` | `<sf-chat-threads>` (squelette personnalisée), `<sf-view>` (squelette personnalisée), `<sf-view-table>` (squelette personnalisée) |
| `record` | `<sf-view-properties>` (squelette personnalisée) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (squelette personnalisé), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (squelette personnalisé), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (squelette personnalisé), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

Ces composants ne déclarent pas de forme: `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## Une premier affichage d'assemblage

La construction du framework génère la premier affichage de l'assemblage pour chaque mise en page et l'exemple:

- Chaque rôle reçoit l'hôte de la partie avec un balisage statique si ses données sont connues au moment de la construction. Sinon, il reçoit le squelette, avec son compte de rangs pris des paramètres de rôle.
- La sortie est `static/<layout>/<example>.html`. Le fichier `static/sheets.json` liste les styles pour **chaque partie**, y compris les pièces qui n'ont pas commencé. Rendre leurs squelettes nécessite leurs styles mais pas de code de composant.
- La tête de page comprend `<link rel="modulepreload">` pour Core et pour les pièces qui démarrent immédiatement. Sur un réseau lent, cela raccourcit le temps à un écran utilisable de 2,5 à 1,5 secondes.

`SF.Assembly` déplace les hôtes de pièces prérendues dans la mise en page en direct dans la même étape qui insère les pièces. Chaque partie hydrate ensuite son propre balisage.

## Trois phases sans changement de configuration

| Phase | Ce que l'utilisateur voit |
|:---|:---|
| HTML et styles arrivent | Le premier cadre montre toute la vue initiale de l'assemblage. La demande vers un port déclaré a déjà commencé. |
| Le code arrive | Chaque partie hydrate son affichage dans les mêmes limites. |
| Les données arrivent | Le contenu remplace le squelette dans un cadre. |

:::diagram {engine=mermaid title="Trois phases de chargement : vue initiale, hydratation et données"}
flowchart LR
    html["HTML et styles : affichage initial de l’assemblage"] --> code["Réception du code : les parties activent leur balisage"]
    code --> data["Réception des données : le contenu remplace le squelette"]
:::

Vérifier 24 que rien ne change d'une phase à l'autre :

- Rendre chaque instantané avec ses feuilles de style, placer Core dans `<head>`, et retarder le code de composant.
- Aux largeurs de 1280 et 390 px, mesurer les limites du composant, ou chaque partie des limites pour un assemblage, à trois points : lorsque les feuilles de style arrivent, lorsque le code hydrate le balisage et lorsque les données arrivent tardivement. Mesurer un conteneur fermé comme s'il était ouvert.
- Commencez à mesurer seulement après l'arrivée des feuilles de styles de la premier affichage. Utilisez le dernier cadre avant le lancement du code, avec toutes les polices de page chargées, pour la première phase.
- Permettre ±0,5 px. Enregistrer la raison et le déplacement mesuré pour chaque exception connue.

Les exceptions connues comprennent un sous-ensemble de police d'icônes qui ajoute 1 px à une ligne et un label fourni par la page comme texte aux côtés du balisage prérendu.

## Quand une partie commence

Un rôle d'assemblage peut préciser quand commencer sa partie:

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | Quand la partie commence |
|:---|:---|
| `now` (par défaut) | Quand l’assemblage commencera. |
| `visible` | Lorsque la partie est encadrée, la boîte entre dans le viseur. |
| `opened` | Lorsque l'utilisateur ouvre son onglet, section, accordion, boîte de dialogue ou panneau. |

## Politique de démarrage unique pour les codes et les données

:::diagram {engine=mermaid title="Une partie différée montre son squelette avant de commencer, puis charge le code et les données une fois"}
stateDiagram-v2
    state "En attente : squelette seul, sans code ni données" as waiting
    state "Démarrage : chargement du code et des données" as starting
    state "Démarré" as started
    [*] --> waiting
    waiting --> starting: ouvert ou visible
    starting --> started: réception des données
    started --> started: fermé puis rouvert
:::

Avant le début d'une partie :

- Sa présence seule ne déclenche pas un téléchargement de code.
- Il ne fait aucune demande d'hôte. Les données utilisées uniquement par les parties qui n'ont pas démarré ne sont pas récupérées.
- Son rôle ne s'exécute pas et ses événements ne sont pas en file d'attente.
- Son premier cadre est visible avec `aria-busy="true"`.

Un rôle fermé par `if` se comporte de la même manière. Bien que la condition soit fausse, la pièce ne démarre pas ou ne charge pas de code. Il commence la première fois que la condition devient vraie. Loader reporte également le code pour les éléments intelligents à l'intérieur d'un conteneur fermé, y compris `[hidden]`, `[inert]` ou un `<details>` fermé ou `<dialog>`, jusqu'à ce que le conteneur s'ouvre.

Après une partie commence :

- Il reste commencé. Fermer et rouvrir un onglet ne recharge rien qui est resté le même.
- **Une partie déjà démarrée dont le conteneur se referme diffère les lectures déclenchées par les liaisons jusqu’à la réouverture.** Pendant la fermeture, elle conserve le contenu précédent avec `aria-busy="true"`. À la réouverture, elle effectue une seule lecture avec les dernières valeurs, quel que soit le nombre de changements. Les lectures demandées explicitement par une action de règle s’exécutent toujours. Changer d’enregistrement dans le panneau ne relit donc pas les sections dont les onglets sont fermés.
- Le code partagé par plusieurs rôles se charge du premier rôle. D'autres rôles attendent leur propre condition de départ.
- L'assemblage détermine le moment où une pièce commence.
- Les commandes qui ouvrent les parties différées sont immédiatement accessibles au clavier et au lecteur d’écran, notamment les onglets, les titres de section et les boutons de dialogue. Dans les onglets de panneaux différés, les flèches déplacent le focus, puis Entrée ou Espace ouvre le panneau.

Chaque élément a les valeurs de base `shown` (visibles dans un conteneur ouvert) et `started` (démarré par son assemblage). L'élément expose les informations de démarrage par `data-sf-started` et `data-sf-start`.

Un conteneur peut apparaître fermé tout en conservant les limites de la partie, par exemple lorsqu'il s'est effondré par `block-size: 0`. Il communique son état par `aria-expanded` ou `hidden` afin que le temps d'exécution puisse le déterminer sans mesurer la boîte.

## Ouverture d'une partie à partir d'un onglet

Pour que la partie `opened` commence lorsqu'un onglet, une section ou une boîte de dialogue s'ouvre, placez le rôle dans le panneau contenant dans la mise en page. Il peut s'agir d'un panneau `sf-tabs`, d'une section `sf-accordion`, de contenu `sf-modal` ou d'un élément `<details>`.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- Un composant contenant doit supprimer `hidden` pour afficher son panneau et définir `hidden` pour le fermer.
- Le temps d'exécution commence un rôle `opened` lorsqu'il n'y a pas d'élément avec `hidden`, fermé `<details>`, ou fermé `<dialog>` entre le rôle et l'hôte d'assemblage.
- Cela ne nécessite pas de règles, de clés ou de reliures. Le conteneur lui-même démarre immédiatement, et ses onglets ouvrent les pièces.
- Pour les onglets générés à partir d'une liste d'enregistrements, placez un rôle par enregistrement dans le panneau conteneur. Voir [À l'intérieur d'un panneau de conteneur](/fr/guide/smart-components/assemblies/#à-l-intérieur-d-un-panneau-de-conteneur).

## Une section d’enregistrements

Une carte d'enregistrement affiche une section. Si le port hôte prend en charge `group.load {record_id, group, reason}` (la capacité `group-load`), la première réponse fournit le titre de l'enregistrement, la révision, la structure de la section et les champs pour une section. Chaque section suivante demande ses champs lorsqu'il est ouvert. Pour les hôtes sans cette capacité, l'adaptateur demande l'enregistrement complet une fois par révision et sert les sections de cette réponse.

Le port `simai.property-view-port` prend en charge `group.load`. Le jeu `view` `sf-view-properties` utilise pour lire des sections et revient à `record.load` pour un hôte sans `group-load`. L'ouverture d'un enregistrement demande son titre et la première section. L'ouverture d'une autre section demande cette section. Un onglet fermé ne fait aucune demande jusqu'à ce qu'il soit ouvert, et le retour à un onglet précédemment ouvert ne fait aucune demande supplémentaire.

Toutes les sections partagent une révision d'enregistrement. La réponse `group.load` porte l'ensemble de la révision d'enregistrement, et `group.save` la renvoie pour que l'hôte la compare. Voir [Changements et conflits](/fr/guide/smart-components/data/#changements-et-conflits).

## Autres contenus chargés paresseux

- Une partie exclue par `if`, à l'intérieur d'un conteneur fermé, ou en attente de `start: "opened"` ou `start: "visible"` ne charge pas son code.
- Les éditeurs de champs dans `sf-view-properties` se chargent à la demande. Leur code n'est pas récupéré avant l'ouverture de l'enregistrement.
- Les composants du jeu `view` expédient également une vue initiale. Le squelette `sf-view-properties` montre les onglets de section et les cartes pour les groupes de terrain.

## Où utiliser le chargement paresseux

- Sections et onglets dans une carte d'enregistrement.
- Accordons et onglets avec un contenu coûteux.
- Dialogues et tiroirs dont le contenu est nécessaire à l'ouverture.
- Longues pages et panneaux d'administration avec plusieurs widgets.
- Tableaux ci-dessous le viseur initial.
- Pages de documentation avec des dizaines d'exemples.

## Voir aussi

- [Balisage et modèles](/fr/guide/smart-components/markup/) couvre le marquage statique et l'hydratation.
- [Chargement et environnement d’exécution commun](/fr/guide/smart-components/runtime/) couvre l'ordre de chargement, le rendu après l'arrivée des styles et le support du navigateur.
- [Assemblages](/fr/guide/smart-components/assemblies/) décrit les rôles et les mises en page.
- [Données du serveur](/fr/guide/smart-components/data/) explique les ports et les sources de données.
- [Vérifications](/fr/guide/smart-components/quality/) décrit les vérifications 24 et 33.
- [Lignes directrices pour l'élaboration](/fr/guide/smart-components/authors/) explique quand régénérer les instantanés et quand bosser une version.
