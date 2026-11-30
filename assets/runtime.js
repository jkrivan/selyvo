/* SELYVO homepage — a small runtime for the page's design-component template (30 Nov 2026).
   The page's markup is kept as a tree (window.__DC_TPL) with {{ holes }}, <sc-if> and <sc-for>; its logic is the page's own
   Component class (window.__DC_COMPONENT), whose renderVals() gives the values. Rendering is done with Preact 10 (MIT). */
(function () {
  'use strict';
  var P = window.preact, h = P.h;
  // the site's root (where assets/ and media/ are), from this script's own address: the same files serve every
  // language's page (/, /cz/, /de/ …), so the page's films and pictures are addressed from the root
  var ROOT = '';
  try { var me = document.currentScript; if (me && me.src) ROOT = me.src.replace(/assets\/runtime\.js(?:\?.*)?$/, ''); } catch (e) {}
  if (ROOT && !window.__SELYVO_ROOT) window.__SELYVO_ROOT = ROOT;
  var URLS = { src: 1, poster: 1, href: 1 };
  function rooted(v) { return typeof v === 'string' && (v.lastIndexOf('media/', 0) === 0 || v.lastIndexOf('assets/', 0) === 0) ? ROOT + v : v; }
  var BOOL = { muted: 1, autoplay: 1, loop: 1, controls: 1, disabled: 1, checked: 1, hidden: 1, playsinline: 1, selected: 1,
    readonly: 1, required: 1, multiple: 1, open: 1, reversed: 1, novalidate: 1, allowfullscreen: 1, default: 1 };

  function lookup(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (path === 'undefined' || path === '') return undefined;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    var q = path.charAt(0);
    if ((q === '"' || q === "'") && path.charAt(path.length - 1) === q) return path.slice(1, -1);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function text(v) { return v == null || v === false || v === true ? '' : String(v); }
  function value(spec, scope) {
    if (typeof spec === 'string') return spec;
    if (spec.h !== undefined) return lookup(scope, spec.h);
    var out = '';
    for (var i = 0; i < spec.t.length; i++) { var p = spec.t[i]; out += typeof p === 'string' ? p : text(lookup(scope, p.h)); }
    return out;
  }
  function build(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (typeof n === 'string') { out.push(n); continue; }
      if (!Array.isArray(n)) {                     // text with holes
        if (n.t.length === 1 && typeof n.t[0] !== 'string') {
          var v1 = lookup(scope, n.t[0].h);
          if (v1 != null && v1 !== false && v1 !== true) out.push(String(v1));
        } else out.push(value(n, scope));
        continue;
      }
      var tag = n[0], at = n[1], kids = n[2];
      if (tag === 'sc-if') {
        if (at.value !== undefined && value(at.value, scope)) build(kids, scope, out);
        continue;
      }
      if (tag === 'sc-for') {
        var list = at.list !== undefined ? value(at.list, scope) : null, as = at.as || 'item';
        if (list && typeof list.length === 'number') {
          for (var j = 0; j < list.length; j++) {
            var s = Object.create(scope); s[as] = list[j]; s.$index = j;
            build(kids, s, out);
          }
        }
        continue;
      }
      var props = {};
      for (var k in at) {
        if (k.lastIndexOf('hint-', 0) === 0) continue;
        var v = value(at[k], scope);
        if (BOOL[k] && v === '') v = true;
        if (URLS[k]) v = rooted(v);
        if (k === 'class') props['class'] = v;
        else if (k === 'for') props.htmlFor = v;
        else props[k] = v;
      }
      var c = [];
      build(kids, scope, c);
      out.push(h.apply(null, [tag, props].concat(c)));
    }
    return out;
  }

  // the base class the page's Component extends, as in its design canvas
  function DCLogic(props, context) { P.Component.call(this, props, context); }
  DCLogic.prototype = Object.create(P.Component.prototype);
  DCLogic.prototype.constructor = DCLogic;
  DCLogic.prototype.render = function () {
    var vals = (this.renderVals && this.renderVals()) || {};
    try {                                          // the page's language, for screen readers and the browser's translator
      var l = typeof this.lang === 'function' ? this.lang() : null;
      if (l && document.documentElement.lang !== l) document.documentElement.lang = l;
    } catch (e) {}
    return h.apply(null, [P.Fragment, null].concat(build(window.__DC_TPL, vals, [])));
  };
  window.DCLogic = DCLogic;
  // the page's content as written into the HTML for search engines goes, and the live page takes its place
  window.__dcMount = function (Component, el) { el.textContent = ''; P.render(h(Component, {}), el); };
})();
