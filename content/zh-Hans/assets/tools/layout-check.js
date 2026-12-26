/* SIMAI Framework 布局检查工具。开发时可在页面中加载，也可将其粘贴到控制台。sfLayoutCheck(root) 检查指定范围，在控制台显示结果并返回数组，不发送数据。 */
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
    display: '显示方式',
    flexDirection: '排列方向',
    flexWrap: '换行',
    alignItems: '交叉轴对齐',
    justifyContent: '主轴对齐',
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

  // 浏览器可以将 end 表示为 flex-end。normal 和 initial 属于默认值。
  function matches(actual, wanted) {
    if (actual === wanted) return true;
    if (wanted === 'end' && actual === 'flex-end') return true;
    if (wanted === 'flex-end' && actual === 'end') return true;
    return false;
  }

  // 修饰符可能有意改变布局，临时移除后比较计算值。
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
        // 仅含文本的标签没有需要对齐的子元素。
        if (element.children.length === 0) continue;
        // 跳过没有显示的元素。
        if (element.getClientRects().length === 0) continue;
        var style = global.getComputedStyle(element);
        var container = /flex|grid/.test(style.display);
        var missing = [];
        if (!container) {
          // 其他布局也可能有效，仅报告未生效的间距。
          var gap = style.columnGap === 'normal' && style.rowGap === 'normal' ? null : style.gap;
          if (gap) {
            missing.push({ property: 'display', want: 'flex', got: style.display + ' — gap ' + gap + ' 未生效',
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
      global.console.log('%c布局检查：未发现问题', 'color:#1b7f3b');
      return;
    }
    global.console.group('布局检查：' + findings.length + ' 处需要检查');
    for (var i = 0; i < findings.length; i += 1) {
      var finding = findings[i];
      var want = finding.missing.map(function (item) {
        return LABEL[item.property] + ' — ' + item.got + ', 预期：' + item.want
          + (item.suggest ? ' （类名 ' + item.suggest + '）' : '');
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
