/* SIMAI Framework — vérification de la disposition des composants.
 *
 * Le CSS d’un composant habille ses éléments. Les utilitaires appliqués dans
 * le HTML définissent leur disposition. Sans eux, le point d’un bouton radio
 * peut se retrouver dans un angle au lieu d’être centré dans le cercle.
 *
 * Le script examine les styles calculés des éléments visibles. Il signale
 * les écarts d’alignement et les espacements sans effet hors de flex ou grid.
 * Un modificateur qui choisit une autre disposition est pris en compte.
 *
 * Chargez <script src="/fr/assets/tools/layout-check.js"></script> pendant
 * le développement ou collez le script dans la console. sfLayoutCheck()
 * affiche les résultats, renvoie leur liste et ne transmet aucune donnée.
 */
(function (global) {
  'use strict';

  var EXPECTATIONS = {
    "sf-alert-buttons": {
      "alignItems": "center"
    },
    "sf-alert-content": {
      "flexDirection": "column"
    },
    "sf-alert-wrap": {
      "flexDirection": "column"
    },
    "sf-avatar-card": {
      "flexDirection": "column"
    },
    "sf-avatar-card-content": {
      "flexDirection": "column"
    },
    "sf-avatar-card-row": {
      "alignItems": "center"
    },
    "sf-avatar-label-group": {
      "alignItems": "center"
    },
    "sf-avatar-label-group-container": {
      "flexDirection": "column"
    },
    "sf-badge-icon-container": {
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-badge-text-container": {
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-breadcrumbs": {
      "alignItems": "center"
    },
    "sf-breadcrumbs-item": {
      "alignItems": "center"
    },
    "sf-breadcrumbs-item-container": {
      "alignItems": "center"
    },
    "sf-checkbox-container": {
      "flexDirection": "column"
    },
    "sf-checkbox-label": {
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-country-code": {
      "flexDirection": "column"
    },
    "sf-country-code-left": {
      "alignItems": "center"
    },
    "sf-dropdown": {
      "flexDirection": "column"
    },
    "sf-dropdown-tag-container": {
      "alignItems": "center"
    },
    "sf-file-upload-block": {
      "alignItems": "center"
    },
    "sf-file-upload-bottom": {
      "flexDirection": "column",
      "alignItems": "center"
    },
    "sf-input": {
      "flexDirection": "column"
    },
    "sf-link-icon": {
      "alignItems": "center"
    },
    "sf-list-container": {
      "flexDirection": "column"
    },
    "sf-list-item-container": {
      "alignItems": "center"
    },
    "sf-list-item-wrap": {
      "justifyContent": "space-between",
      "alignItems": "center"
    },
    "sf-loader-container": {
      "flexDirection": "column",
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-menu": {
      "flexDirection": "column"
    },
    "sf-menu-item": {
      "flexDirection": "column"
    },
    "sf-pagination": {
      "flexDirection": "column",
      "alignItems": "center"
    },
    "sf-pagination-actions": {
      "alignItems": "center"
    },
    "sf-pagination-bottom": {
      "alignItems": "center"
    },
    "sf-pagination-container": {
      "flexWrap": "wrap",
      "alignItems": "center"
    },
    "sf-pagination-count": {
      "justifyContent": "flex-end",
      "alignItems": "center"
    },
    "sf-pagination-left": {
      "alignItems": "center"
    },
    "sf-pagination-main": {
      "flexWrap": "wrap",
      "justifyContent": "space-between",
      "alignItems": "center"
    },
    "sf-pagination-marked": {
      "alignItems": "center"
    },
    "sf-pagination-top": {
      "flexDirection": "column",
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-pagination-total": {
      "alignItems": "center"
    },
    "sf-progress-bar--size-1": {
      "alignItems": "end"
    },
    "sf-quantity": {
      "flexDirection": "column"
    },
    "sf-radio-button-container": {
      "flexDirection": "column"
    },
    "sf-radio-button-text": {
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-switch-container": {
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-switch-container-wrap": {
      "flexDirection": "column"
    },
    "sf-tag--size-2": {
      "flexDirection": "column",
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-tag-count": {
      "flexDirection": "column",
      "justifyContent": "center",
      "alignItems": "center"
    },
    "sf-textarea": {
      "flexDirection": "column"
    },
    "sf-toast-bottom": {
      "alignItems": "center"
    },
    "sf-toast-container": {
      "flexDirection": "column"
    },
    "sf-toast-wrap": {
      "flexDirection": "column"
    },
    "sf-tooltip-wrap": {
      "flexDirection": "column"
    },
    "sf-upload-progress-content": {
      "flexDirection": "column"
    },
    "sf-upload-progress-left": {
      "flexDirection": "column"
    }
  };

  var LABEL = {
    display: 'mode d’affichage',
    flexDirection: 'direction',
    flexWrap: 'retour à la ligne',
    alignItems: 'alignement sur l’axe transversal',
    justifyContent: 'alignement sur l’axe principal',
  };

  var CLASS_FOR = {
    'flexDirection:column': 'flex-col',
    'flexWrap:wrap': 'flex-wrap',
    'alignItems:center': 'items-center',
    'alignItems:end': 'items-end',
    'justifyContent:center': 'justify-center',
    'justifyContent:flex-end': 'justify-end',
    'justifyContent:space-between': 'justify-between',
  };

  // Les valeurs end et flex-end sont équivalentes ici.
  function matches(actual, wanted) {
    if (actual === wanted) return true;
    if (wanted === 'end' && actual === 'flex-end') return true;
    if (wanted === 'flex-end' && actual === 'end') return true;
    return false;
  }

  // Retirez temporairement les modificateurs pour déterminer si le choix de disposition est intentionnel.
  function decidedByModifier(element, part, property, wanted) {
    var original = element.getAttribute('class') || '';
    var kept = original.split(/\s+/).filter(function (name) {
      return name.indexOf(part + '--') !== 0;
    });
    if (kept.length === original.split(/\s+/).length) return false;
    element.setAttribute('class', kept.join(' '));
    var without = global.getComputedStyle(element)[property];
    element.setAttribute('class', original);
    return matches(without, wanted);
  }

  function describe(element) {
    var name = element.tagName.toLowerCase();
    var classes = String(element.className || '').trim();
    return classes ? name + '.' + classes.split(/\s+/).join('.') : name;
  }

  function check(root) {
    var scope = root || document;
    var findings = [];
    var elements = scope.querySelectorAll('[class]');
    for (var i = 0; i < elements.length; i += 1) {
      var element = elements[i];
      var classes = String(element.className || '').split(/\s+/);
      for (var j = 0; j < classes.length; j += 1) {
        var wanted = EXPECTATIONS[classes[j]];
        if (!wanted) continue;
        // Un libellé sans élément enfant ne nécessite pas de conteneur flex.
        if (element.children.length === 0) continue;
        // Ignorez les éléments qui ne sont pas affichés.
        if (element.getClientRects().length === 0) continue;
        var style = global.getComputedStyle(element);
        var container = /flex|grid/.test(style.display);
        var missing = [];
        if (!container) {
          // Sans conteneur flex ou grid, un gap déclaré entre les enfants reste sans effet.
          var gap = style.columnGap === 'normal' && style.rowGap === 'normal' ? null : style.gap;
          if (gap) {
            missing.push({ property: 'display', want: 'flex', got: style.display + ' — gap ' + gap + ' sans effet',
              suggest: 'flex' });
          }
        } else {
          for (var property in wanted) {
            if (!Object.prototype.hasOwnProperty.call(wanted, property)) continue;
            if (matches(style[property], wanted[property])) continue;
            if (decidedByModifier(element, classes[j], property, wanted[property])) continue;
            missing.push({ property: property, want: wanted[property], got: style[property],
              suggest: CLASS_FOR[property + ':' + wanted[property]] });
          }
        }
        if (missing.length > 0) {
          findings.push({ element: element, selector: describe(element), part: classes[j], missing: missing });
        }
      }
    }
    return findings;
  }

  function report(findings) {
    if (findings.length === 0) {
      global.console.log('%cMise en page : aucun écart détecté', 'color:#1b7f3b');
      return;
    }
    global.console.group('Mise en page : ' + findings.length + ' élément(s) à vérifier');
    for (var i = 0; i < findings.length; i += 1) {
      var finding = findings[i];
      var want = finding.missing.map(function (item) {
        return LABEL[item.property] + ' — ' + item.got + ', valeur attendue : ' + item.want
          + (item.suggest ? ' (classe ' + item.suggest + ')' : '');
      }).join('; ');
      global.console.log(finding.selector + ' → ' + want, finding.element);
    }
    global.console.groupEnd();
  }

  global.sfLayoutCheck = function (root) {
    var findings = check(root);
    report(findings);
    return findings;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { global.sfLayoutCheck(); });
  } else {
    global.sfLayoutCheck();
  }
}(window));
