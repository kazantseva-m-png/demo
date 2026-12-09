/* Мини-движок для демо-сайтов: шаблоны {{...}}, sc-for, sc-if, onClick, setState */
(function () {
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  function look(sc, p) {
    p = p.trim();
    if (p === 'true') return true; if (p === 'false') return false; if (p === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(p)) return parseFloat(p);
    if (/^'.*'$|^".*"$/.test(p)) return p.slice(1, -1);
    var v = sc, ks = p.split('.');
    for (var i = 0; i < ks.length; i++) { if (v == null) return undefined; v = v[ks[i]]; }
    return v;
  }
  function interp(s, sc) { return s.replace(HOLE, function (m, p) { var v = look(sc, p); return v == null ? '' : String(v); }); }
  function build(node, sc, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, sc))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName.toLowerCase(), m;
    if (tag === 'sc-for') {
      m = WHOLE.exec(node.getAttribute('list') || '');
      var list = m ? look(sc, m[1]) : [], as = node.getAttribute('as') || 'item';
      (list || []).forEach(function (it, i) { var s2 = Object.create(sc); s2[as] = it; s2.$index = i; node.childNodes.forEach(function (c) { build(c, s2, out); }); });
      return;
    }
    if (tag === 'sc-if') {
      m = WHOLE.exec(node.getAttribute('value') || '');
      if (m && look(sc, m[1])) node.childNodes.forEach(function (c) { build(c, sc, out); });
      return;
    }
    var ns = node.namespaceURI, el = (ns && ns !== 'http://www.w3.org/1999/xhtml') ? document.createElementNS(ns, node.tagName) : document.createElement(tag);
    Array.prototype.forEach.call(node.attributes, function (a) {
      var n = a.name, v = a.value;
      if (n.indexOf('hint-') === 0) return;
      var mm = WHOLE.exec(v);
      if (n.indexOf('on') === 0 && mm) { var f = look(sc, mm[1]); if (typeof f === 'function') { var ev = n.slice(2); (el.__h || (el.__h = {}))[ev] = f; el.addEventListener(ev, function (e) { var h = this.__h && this.__h[ev]; if (h) h(e); }); } return; }
      if (mm) {
        var val = look(sc, mm[1]);
        if (val === false || val == null) { if (n.indexOf('aria-') === 0) el.setAttribute(n, 'false'); return; }
        el.setAttribute(n, val === true ? (n.indexOf('aria-') === 0 ? 'true' : '') : String(val));
      } else el.setAttribute(n, interp(v, sc));
    });
    node.childNodes.forEach(function (c) { build(c, sc, el); });
    out.appendChild(el);
  }
  function same(a, b) { return a.nodeType === b.nodeType && (a.nodeType !== 1 || (a.tagName === b.tagName && a.namespaceURI === b.namespaceURI)); }
  function morph(o, n) {
    if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
    var i, a;
    for (i = o.attributes.length - 1; i >= 0; i--) { a = o.attributes[i]; if (!n.hasAttribute(a.name)) o.removeAttribute(a.name); }
    for (i = 0; i < n.attributes.length; i++) { a = n.attributes[i]; if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); }
    if (o.__h) Object.keys(o.__h).forEach(function (ev) { if (!n.__h || !n.__h[ev]) o.__h[ev] = null; });
    if (n.__h) { if (!o.__h) { o.__h = {}; } Object.keys(n.__h).forEach(function (ev) { if (!o.__h[ev]) o.addEventListener(ev, function (e) { var h = this.__h && this.__h[ev]; if (h) h(e); }); o.__h[ev] = n.__h[ev]; }); }
    kids(o, n);
  }
  function kids(o, n) {
    var oc = Array.prototype.slice.call(o.childNodes), nc = Array.prototype.slice.call(n.childNodes), i;
    for (i = 0; i < nc.length; i++) {
      if (i >= oc.length) o.appendChild(nc[i]);
      else if (same(oc[i], nc[i])) morph(oc[i], nc[i]);
      else o.replaceChild(nc[i], oc[i]);
    }
    for (i = nc.length; i < oc.length; i++) o.removeChild(oc[i]);
  }
  window.DC = {
    mount: function (C) {
      this.tpl = document.getElementById('tpl').content;
      this.inst = new C({});
      this.render();
      if (this.inst.componentDidMount) this.inst.componentDidMount();
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    },
    render: function () {
      var vals = this.inst.renderVals(), frag = document.createDocumentFragment();
      this.tpl.childNodes.forEach(function (c) { build(c, vals, frag); });
      var app = document.getElementById('app');
      if (!app.firstChild) app.appendChild(frag); else kids(app, frag);
    }
  };
  window.DCLogic = function (props) { this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function (u) { var n = typeof u === 'function' ? u(this.state, this.props) : u; this.state = Object.assign({}, this.state, n); DC.render(); };
  window.DCLogic.prototype.forceUpdate = function () { DC.render(); };
})();
