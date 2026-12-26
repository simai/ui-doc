/* SIMAI Framework 레이아웃 검사 도구.
 * 컴포넌트 CSS는 각 부분의 모양을 정하며, 배치는 마크업의 유틸리티로 지정합니다.
 * 이 도구는 브라우저에서 계산한 스타일로 기본 정렬과 적용되지 않는 gap을 검사합니다.
 * 컴포넌트 수정자가 의도적으로 바꾼 값은 허용합니다.
 * /ko/assets/tools/layout-check.js를 개발 페이지에서 불러오거나 콘솔에 붙여 넣으세요.
 * sfLayoutCheck(root)는 지정한 범위의 결과를 콘솔에 표시하고 배열로 반환합니다.
 * 결과를 외부로 보내지 않습니다. 운영 빌드에서는 제외하세요.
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
    display: '표시 방식',
    flexDirection: '배치 방향',
    flexWrap: '줄바꿈',
    alignItems: '교차축 정렬',
    justifyContent: '주축 정렬',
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

  // 브라우저는 end를 flex-end로 표시하기도 합니다. normal과 initial은 기본값입니다.
  function matches(actual, wanted) {
    if (actual === wanted) return true;
    if (wanted === 'end' && actual === 'flex-end') return true;
    if (wanted === 'flex-end' && actual === 'end') return true;
    return false;
  }

  // 이 부분의 수정자를 잠시 제거해 값이 달라지면 수정자가 의도한 배치입니다.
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
        // 자식 요소가 없는 텍스트 레이블에는 정렬 검사가 필요하지 않습니다.
        if (element.children.length === 0) continue;
        // 접힌 메뉴나 닫힌 대화상자처럼 화면에 표시되지 않는 요소는 건너뜁니다.
        if (element.getClientRects().length === 0) continue;
        var style = global.getComputedStyle(element);
        var container = /flex|grid/.test(style.display);
        var missing = [];
        if (!container) {
          // 다른 방식으로 같은 배치를 구현할 수 있으므로 여기서는 적용되지 않는 gap만 보고합니다.
          var gap = style.columnGap === 'normal' && style.rowGap === 'normal' ? null : style.gap;
          if (gap) {
            missing.push({ property: 'display', want: 'flex', got: style.display + ' — gap ' + gap + ' 적용 안 됨',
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
      global.console.log('%c레이아웃 검사: 이상 없음', 'color:#1b7f3b');
      return;
    }
    global.console.group('레이아웃 검사: ' + findings.length + '곳에서 필요한 레이아웃 클래스 확인');
    for (var i = 0; i < findings.length; i += 1) {
      var finding = findings[i];
      var want = finding.missing.map(function (item) {
        return LABEL[item.property] + ' — ' + item.got + ', 기대값: ' + item.want
          + (item.suggest ? ' (클래스 ' + item.suggest + ')' : '');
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
