---
title: "Sélecteur de langue"
description: "Permet de changer la langue du site. Le bouton affiche le code de la langue courante et ouvre la liste des langues, avec recherche à partir de huit langues."
---

# Sélecteur de langue

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

Dans l’en-tête, le sélecteur de langue se présente sous la forme d’un bouton avec une icône et le code courant (« FR ▾ »). Il ouvre un menu avec un champ de recherche à partir de huit langues. Sur une page de préférences, affichez les langues dans une rangée de segments ; dans un formulaire, utilisez un champ. Le composant convient à l’en-tête du site et aux réglages du profil.

## Exemple

:::example {id="smart-components/language/overview" label="Nombre de langues" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Fournissez une liste de codes BCP 47 séparés par des espaces ou des virgules :

```html
<sf-language languages="fr en"></sf-language>
```

Chaque langue apparaît sous son propre nom (« Français », « English », « Deutsch », « العربية »). La ligne de menu ajoute sa traduction dans la langue de la page, par exemple « Deutsch — allemand », sauf si les deux noms sont identiques. Le composant fournit les noms courants et le navigateur complète les autres. Pour afficher vos propres noms, transmettez `items` comme propriété ou bloc JSON. Dans ce cas, `languages` est ignoré.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "fr"}]}
  </script>
</sf-language>
```

| Champ | | Valeur |
|:---|:---|:---|
| `code` | obligatoire | Code de langue BCP 47. |
| `label` | | Nom à afficher à la place de celui fourni par le navigateur. |
| `short` | | Libellé abrégé à la place du code en capitales (pour `labels="code"`). |
| `href` | | Adresse du site dans cette langue. |
| `missing` | | `true` indique que la page n’est pas traduite dans cette langue. Voir [Langue sans traduction](#langue-sans-traduction). |

En l’absence de `value`, la langue de `<html lang>` est sélectionnée si son code exact ou sa langue de base figure dans la liste. Sinon, le premier élément est sélectionné.

Le composant utilise [Bouton](/fr/smart/actions/buttons/) avec l’icône `translate` pour le bouton, [Menu contextuel](/fr/smart/navigation/context-menu/) pour le menu avec recherche et [Sélecteur segmenté](/fr/smart/actions/segmented/) pour les segments. Les langues sont identifiées par leur nom : un drapeau représente un pays.

## Variantes

### Style

`mode` • valeur par défaut : `auto` • [référence](#attributs)

`mode="auto"` (par défaut) adapte le menu au nombre de langues :

- une seule langue : le sélecteur est masqué ;
- à partir de deux langues : un bouton de largeur fixe affiche l’icône, le code (« FR ») et la flèche. Le menu a la largeur du panneau de réglages. Un fond discret indique la langue courante ;
- à partir de huit langues (`search-from`) : le menu ajoute la recherche par nom dans la langue d’origine, par nom traduit ou par code. « allem », « Deutsch » et « de » permettent ainsi de trouver l’allemand. Sur téléphone, un panneau s’ouvre en bas avec la recherche en haut, sans déployer le clavier virtuel à l’ouverture.

`mode="inline"` présente toutes les langues dans un sélecteur segmenté : les flèches déplacent le focus, `Enter` ou Espace sélectionne une langue. `mode="field"` affiche un champ avec libellé au-dessus (voir [Champ de formulaire](#champ-de-formulaire)). `mode="menu"` impose un menu simple et `"search"` un menu avec recherche. Lisez la présentation effective dans `look` ou dans l’attribut `data-look` de l’hôte.

:::example {id="smart-components/language/looks" label="Menu, menu avec recherche et segments" preview=inline}
:::

### Bouton du menu

`trigger` • valeur par défaut : `code` • [référence](#attributs)

Les modes de menu (`mode="auto"`, `"menu"` et `"search"`) proposent trois boutons pour ouvrir le même menu :

- `code` (par défaut) : icône de traduction, code courant et flèche, par exemple « 文A FR ▾ » ;
- `icon` : bouton carré contenant uniquement l’icône « 文A ». Son infobulle indique « Langue : Français ». Il convient aux en-têtes étroits ;
- `name` : icône et nom de la langue dans cette langue (« Français »), sous forme d’un lien de la largeur du nom. Cette variante convient au pied de page.

:::example {id="smart-components/language/triggers" label="Code, icône ou nom" preview=sandbox log="change" log_console=true log_open=false}
:::

### Codes dans les segments

`labels` • valeur par défaut : `name` • [référence](#attributs)

Dans les segments (`mode="inline"`), `labels="code"` affiche les codes, par exemple FR · EN · DE. Le nom accessible de chaque segment reste le nom complet de la langue. Pour personnaliser l’abréviation, indiquez `short` dans `items`. Le bouton conserve son code et le menu ses noms complets.

:::example {id="smart-components/language/compact" label="Noms ou codes dans les segments" preview=inline}
:::

### Taille

`size` suit l’échelle commune : `1/3`, `1/2`, `1` (par défaut), `2` ou `3`. La hauteur du bouton et des segments correspond à celle de [Bouton](/fr/smart/actions/buttons/) de même taille. Les lignes du menu sont compactes jusqu’à `1/2` et plus hautes à partir de `1`. Dans l’en-tête, `1/2` correspond à la hauteur du sélecteur de thème voisin.

:::example {id="smart-components/language/sizes" label="Tailles de 1/3 jusqu’à 3" preview=inline}
:::

### Densité

`data-sf-density` • [densité](/fr/guide/size-and-type/density/)

En densité compacte (`data-sf-density="compact"` à la racine de l’écran ou
du panneau), le sélecteur de langue descend d’un palier avec les boutons et les champs. Il
n’existe pas d’attribut de densité distinct ; un `size` explicite l’emporte sur la densité.
Sur téléphone, les deux exemples sont identiques : la densité ne s’y applique pas.

:::example {id="smart-components/language/density" label="Normale et compacte" preview=inline}
:::

## États

### Langue sans traduction

`missing`, `home` • [référence](#attributs)

Une langue sans traduction de cette page reste dans le menu, accompagnée de la mention « pas de traduction — la page d’accueil s’ouvre ». La sélection ouvre la page d’accueil de cette langue, dont l’adresse provient du modèle `home` avec `{code}`. L’exemple signale l’absence de version allemande et italienne.

:::example {id="smart-components/language/missing" label="Traductions allemande et italienne manquantes" preview=sandbox log="change" log_console=true log_open=false}
:::

### Indisponible

`disabled` désactive le sélecteur ou le bouton de menu. La langue reste visible mais ne peut plus être changée. Un champ désactivé est exclu de l’envoi du formulaire.

:::example {id="smart-components/language/state-disabled" label="Indisponible" preview=inline}
:::

## Comportement

### Effet de la sélection

Avant toute modification, la sélection émet l’événement annulable `change` avec `{value, previous, href, dir, reason}`. `reason` indique `press` pour une sélection manuelle ou `api` pour un appel à `select()`. Si l’événement est annulé, le sélecteur revient à la langue précédente. Sinon :

1. `value` prend le code choisi et `remember` permet de le mémoriser (voir ci-dessous) ;
2. si la langue possède un `href`, le composant ouvre cette adresse (`location.assign(href)`) ;
3. sans adresse, `apply="page"` (par défaut) applique la langue à la page. `SF.language.use(code)` traduit les composants et écrit `lang` sur `<html>`. `dir` sur `<html>` devient `rtl` pour les écritures de droite à gauche et `ltr` pour les autres.

`apply="none"` change uniquement la valeur. Utilisez-le dans un formulaire dont le serveur applique la langue.

L’exemple change la langue de son cadre. La pagination placée sous le sélecteur utilise la nouvelle langue, tandis que la documentation autour du cadre conserve la sienne.

:::example {id="smart-components/language/apply" label="Langue" preview=sandbox log="change" log_console=true log_open=false}
:::

### Une adresse par langue

Si le site dispose d’une adresse telle que `/fr/` ou `/en/` pour chaque langue, configurez le modèle `href` avec `{code}`. Le champ `href` de `items` a priorité sur le modèle.

```html
<sf-language languages="fr en" href="/{code}/"></sf-language>
```

Pour conserver le reste du chemin (`/fr/docs/install/` → `/en/docs/install/`, comme dans Docara) ou naviguer avec votre propre routeur, annulez `change` puis effectuez la navigation :

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="Modèle d’URL" preview=sandbox log="change" log_console=true log_open=false}
:::

### Mémoriser la langue

`remember="site"` enregistre le code choisi sous la clé `sf-language/site` dans `SF.Preferences`. Le navigateur le conserve dans `localStorage` sous le nom `sf-pref:sf-language/site` (JSON, `"en"`). Un hôte qui persiste les préférences utilisateur (`SF.Preferences.useHost`) le reçoit également.

Le site doit restaurer la langue avant le premier affichage pour éviter un changement de langue visible. Placez ce script au début de `<head>`, avant le noyau :

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

Le composant lit `<html lang>` pour indiquer la langue choisie. Un site possédant une adresse par langue effectue plutôt la redirection côté serveur.

### Champ de formulaire

`mode="field"`, `name`, `label` • [référence](#attributs)

Dans un formulaire de préférences, `mode="field"` affiche un champ de sélection avec un libellé au-dessus, comme les autres champs.

:::example {id="smart-components/language/field" label="Langue de l’interface dans un formulaire" preview=sandbox log="change" log_console=true log_open=false}
:::

### Dans un formulaire

Avec `name`, le composant transmet le code choisi lors de l’envoi du formulaire. Une réinitialisation rétablit la valeur initiale. Un champ désactivé n’est pas envoyé. Aucun champ supplémentaire n’est nécessaire.

:::example {id="smart-components/language/form" label="Dans un formulaire" preview=sandbox log="change" log_console=true log_open=false}
:::

### Depuis un script

`select({value})` choisit la langue comme un clic, avec `reason: "api"`. La méthode renvoie `{outcome: 'applied', value}` ou `{outcome: 'refused', reason}` : `unknown` si le code est absent, `unchanged` si la langue est déjà sélectionnée, `disabled` si le composant est désactivé et `prevented` si `change` a été annulé. `toggleMenu()` ouvre ou ferme le menu en mode `menu` ou `search`.

:::example {id="smart-components/language/api" label="Depuis un script" preview=sandbox log="change" log_console=true log_open=false}
:::

## Cas d’utilisation

### Dans l’en-tête du site

Avec `size="1/2"`, placez le sélecteur dans le slot `tools` de [En-tête du site](/fr/smart/composite/site-header/) à côté du sélecteur de thème de même hauteur :

```html
<sf-header-site>
  <sf-language slot="tools" languages="fr en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### Dans le menu des réglages

Si l’en-tête manque de place, ajoutez la langue au menu des réglages avec le thème et la taille du texte. [Réglages](/fr/smart/navigation/settings/) en mode `look="drill"` affiche la langue courante sous « Langue » et ouvre la liste sur place. L’événement `sf-settings-changed` avec `id: "language"` signale le choix au site, qui ouvre l’adresse correspondante. Chaque langue conserve son nom d’origine comme dans le menu de `sf-language`.

:::example {id="smart-components/language/settings-menu" label="Langue dans le menu des réglages" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### Dans le pied de page

Dans le pied de page, `trigger="name"` affiche le nom de la langue courante comme un lien qui hérite de la couleur et de la taille de son contexte : le petit texte du pied de page définit donc aussi sa taille. Le menu est identique à celui du bouton dans l’en-tête.

:::example {id="smart-components/language/footer" label="Langue dans le pied de page" preview=sandbox log="change" log_console=true log_open=false}
:::

### Écriture de droite à gauche

L’arabe, l’hébreu, le persan, l’ourdou et les autres langues d’écriture de droite à gauche reçoivent `dir="rtl"`. La disposition est inversée et le bord initial passe à droite. `detail.dir` dans `change` indique la direction à l’avance pour les sites qui gèrent eux-mêmes la navigation.

:::example {id="smart-components/language/rtl" label="Arabe" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accessibilité

- Le bouton porte le nom accessible « Langue : Français », composé du libellé et du nom natif de la langue courante. Le code affiché ne fait pas partie de ce nom. Le bouton annonce la présence du menu et son état ouvert ou fermé.
- Les segments forment un groupe de boutons radio nommé par `label` (« Langue » en français). Chaque bouton porte `lang` avec sa propre langue : le lecteur d’écran prononce ainsi « Deutsch » en allemand. `Tab` place le focus sur la sélection ; les flèches, `Home` et `End` le déplacent. `Enter` ou Espace sélectionne.
- Le menu est nommé par `label` et ses entrées sont des options radio dans leur langue. Les flèches parcourent les entrées, une lettre atteint une langue, `Enter` sélectionne et `Escape` ferme le menu et ramène le focus au bouton. Avec la recherche, le champ reçoit le focus à l’ouverture et la flèche bas atteint les entrées.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `languages` | chaîne de caractères | vide | — | Langues : codes BCP 47 séparés par des espaces ou des virgules, « ru en de ar », « pt-BR ». Chacune est nommée dans sa propre langue et en anglais : les noms des 56 langues prises en charge sont livrés avec le composant (`data/names.json`, CLDR), toute autre langue est nommée par le navigateur (`Intl.DisplayNames`). Un `published` défini prend sa place, et un `items` défini prend la place des deux. |
| `published` | chaîne de caractères | vide | — | Langues publiées du site, par codes (« en ru ar » ; chacune est une locale, un slug ou un alias du registre des langues SIMAI) : le sélecteur du §6 du standard de localisation (1.10.0). La liste vient du registre (`SF.locales`, noyau) : les langues publiées dans l’ordre du registre, chacune sous son nom du registre dans sa propre langue, avec le slug du registre comme segment d’adresse (zh-Hans donne zh-hans) et le sens d’écriture du registre ; un code absent du registre est ignoré (décision du propriétaire C278). Prend la place de `languages` ; un `items` défini prend la place des deux. Avec un noyau qui ne publie pas le registre, les codes sont lus comme `languages`. |
| `href` | chaîne de caractères | vide | — | Adresse du site dans chaque langue, sous forme de modèle : `{code}` est le code de langue BCP 47, `{slug}` son segment d’adresse (slug du registre, `zh-hans` ; sinon le code en minuscules), `{path}` le reste du chemin de cette page. « /{code}/ » donne /ru/ et /en/ ; « /{slug}/{path} » est la règle du §6 du standard de localisation (1.10.0) : sur /ru/framework/button/?tab=api#props, la ligne anglaise mène à /en/framework/button/?tab=api#props ; le segment de langue est remplacé, le reste du chemin, la requête et l’ancre sont conservés (si le chemin de la page ne commence pas par une langue, rien n’est conservé). Une langue dotée de son propre `href` le garde. Une langue avec adresse se suit au lieu d’être appliquée sur la page, et sa ligne de menu est un vrai lien : une ancre avec ce `href`, `hreflang` et `aria-current="page"` pour la langue dans laquelle la page est ouverte. |
| `missing` | chaîne de caractères | vide | — | Codes des langues sans traduction pour cette page. Ces langues restent proposées avec un avertissement, et leur sélection ouvre l’accueil dans la langue choisie. |
| `home` | chaîne de caractères | vide | — | Modèle d’URL de l’accueil par langue, avec `{code}` ou `{slug}` (« /{slug}/ »), pour les langues de `missing`. Sans modèle, la langue absente utilise son `href`. |
| `mode` | chaîne de caractères | `auto` | `auto`, `inline`, `menu`, `search`, `field` | En mode `auto`, deux langues ou plus donnent un bouton avec code et menu ; huit ou plus ajoutent la recherche, avec un panneau inférieur sur téléphone. `inline` affiche les segments, `field` un champ de formulaire (sf-dropdown avec libellé au-dessus), `menu` et `search` imposent le type de menu. Une seule langue masque le sélecteur dans tous les modes. |
| `inline-max` | entier | `1` | à partir de 1 | Nombre maximal de langues affichées en segments en mode automatique. La valeur par défaut 1 donne un menu à partir de deux langues. Utilisez `mode="inline"` pour imposer les segments. |
| `search-from` | entier | `8` | à partir de 2 | En mode `auto`, nombre minimal de langues à partir duquel la recherche apparaît. |
| `labels` | chaîne de caractères | `name` | `name`, `code` | `name` affiche le nom natif dans chaque segment ; `code` affiche le code et conserve le nom complet pour les lecteurs d’écran. Cette option concerne uniquement les segments. L’ancien drapeau `compact` équivaut à `labels="code"` jusqu’au 1er janvier 2027 et est signalé dans SF.deprecations. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du bouton et des segments. Les lignes du menu mesurent 32 px jusqu’à la taille 1/2 et 40 px à partir de 1. La taille 1/2 convient aux outils de sf-header-site. |
| `trigger` | chaîne de caractères | `code` | `code`, `icon`, `name` | Bouton des modes `menu` et `search` : `code` affiche l’icône, le code courant et la flèche ; `icon` affiche seulement l’icône dans un bouton carré `ghost` avec infobulle (« Langue : Français »). `name` affiche l’icône et le nom natif comme un lien, sans fond, de la largeur du nom ; il est souligné au survol, à l’activation, au focus clavier ou si le menu est ouvert. Le focus est visible, le nom accessible reste complet et aucune infobulle n’est nécessaire. Le noyau réserve la place selon `--sf-language--trigger` avant le chargement du code. |
| `shrink` | chaîne de caractères | `none` | `none`, `code` | Réduction du bouton à code à la demande du conteneur, comme le réglage shrink de sf-button : `code` conserve le code et la flèche et masque l’icône, tout en gardant le nom accessible et l’infobulle. `none` désactive cette réduction. sf-header-site en mode collapse automatique ou avec un seuil et fit demande d’abord cette réduction via `data-shrunk`, avant de réduire sa navigation. Les boutons à icône seule ou à nom complet, les segments et le champ ne rétrécissent pas. |
| `apply` | chaîne de caractères | `page` | `page`, `none` | Action après `change` si la langue n’a pas d’adresse : `page` applique la langue (`SF.language.use(code)`, `lang` et `dir` sur `<html>`). `none` change seulement la valeur, pour un formulaire traité côté serveur. |
| `remember` | chaîne de caractères | vide | — | Nom de la préférence enregistrée pour le code choisi (clé `SF.Preferences` de `sf-language/<name>` ; dans le navigateur, `localStorage` sous `sf-pref:sf-language/<name>`). L’application qui conserve les préférences reçoit aussi le choix. Le site restaure la langue avant le premier affichage. Le sélecteur lit `<html lang>`. |
| `label` | chaîne de caractères | — | — | Nom du groupe et du menu. Le bouton ajoute le nom natif de la langue courante (« Langue : Français »). La valeur par défaut suit la langue de la page. |
| `name` | chaîne de caractères | vide | — | Nom du champ de formulaire. Transmet le code choisi ; la réinitialisation restaure la valeur initiale et un sélecteur désactivé est omis. |
| `disabled` | oui/non | non | — | Désactive le bouton ou les segments. |
| `value` | chaîne de caractères | vide | — | Code sélectionné. En l’absence de valeur, choisit la langue de `<html lang>` si son code exact ou sa langue de base figure dans la liste ; sinon choisit la première. |
| `items` | liste | `[]` | — | Liste d’objets `{code, label?, short?, href?, missing?}`. `label` remplace le nom fourni, `short` définit le code du bouton et de `labels="code"`, `href` donne l’adresse, `missing` vaut `true` si la page n’est pas traduite (voir `missing`). Fournissez la liste par propriété ou par bloc JSON côté serveur. Si elle contient une langue, elle remplace `languages`. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `select(args: object\|string)` | objet | Choisit une langue par code et émet `change` avec `reason: api`. Motifs de refus : `{reason: unknown}` si le code est absent, `{reason: unchanged}` si la langue est déjà choisie, `{reason: disabled}` si le sélecteur est désactivé, `{reason: prevented}` si le site annule `change`. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | Demande annulable émise avant toute modification. Si le site l’annule, rien ne change et la sélection précédente est rétablie. C’est ainsi qu’un site qui gère lui-même la navigation (un routeur, une page Docara qui conserve le chemin) l’annule et navigue. Sinon, le code devient la valeur, `remember` le mémorise, puis l’élément suit `href` (une ligne-lien du menu ouverte dans un nouvel onglet n’envoie pas change) ou applique la langue à la page avec `apply page`. Nom pour la liaison. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-language>`, contrat `smart.language`, version `1.10.4` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Groupe de sélection nommé par le composant. En mode `inline`, Tab atteint la sélection ; flèches, Début et Fin déplacent le focus ; Entrée ou Espace sélectionne. En mode menu, Entrée ou Espace ouvre, les flèches et la saisie d’une lettre déplacent le focus, Entrée sélectionne et Échap revient au bouton. La ligne sélectionnée reste visible et reçoit le focus sans recherche. Avec recherche, le champ reçoit le focus et la flèche bas atteint la liste ; sur téléphone, le panneau donne le focus à la ligne sélectionnée pour éviter d’ouvrir le clavier virtuel. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## Voir aussi

- [En-tête de site](/fr/smart/composite/site-header/) — placer le sélecteur dans le site.
- [Sélecteur segmenté](/fr/smart/actions/segmented/) — composant utilisé pour les langues présentées en segments.
- [Menu contextuel](/fr/smart/navigation/context-menu/) — menu utilisé en mode `menu` et `search`.
- Recettes : [« En-tête du site »](/fr/recipes/navigate/site-header/)
