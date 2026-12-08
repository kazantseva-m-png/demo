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
      if (n.indexOf('on') === 0 && mm) { var f = look(sc, mm[1]); if (typeof f === 'function') el.addEventListener(n.slice(2), function (e) { f(e); }); return; }
      if (mm) {
        var val = look(sc, mm[1]);
        if (val === false || val == null) { if (n.indexOf('aria-') === 0) el.setAttribute(n, 'false'); return; }
        el.setAttribute(n, val === true ? (n.indexOf('aria-') === 0 ? 'true' : '') : String(val));
      } else el.setAttribute(n, interp(v, sc));
    });
    node.childNodes.forEach(function (c) { build(c, sc, el); });
    out.appendChild(el);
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
      var y = window.scrollY, app = document.getElementById('app');
      app.replaceChildren(frag); window.scrollTo(0, y);
    }
  };
  window.DCLogic = function (props) { this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function (u) { var n = typeof u === 'function' ? u(this.state, this.props) : u; this.state = Object.assign({}, this.state, n); DC.render(); };
  window.DCLogic.prototype.forceUpdate = function () { DC.render(); };
})();
