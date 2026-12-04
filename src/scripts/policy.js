// AI policy generator (/ai-policy-template/). Runs only in the browser: no network calls (the page CSP has
// connect-src 'none'), no storage. Everything the visitor types is placed with textContent, never as HTML.
// G = form texts + the page's template blocks (G.blocks: "1. Purpose" … "6. Mistakes and questions").
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var out = $('pg-out'), doc = $('pg-doc'), st = $('pg-st'), cs = $('pg-cs');
  var f = { org: $('pg-org'), size: $('pg-size'), sector: $('pg-sector'), tools: $('pg-tools'), never: $('pg-never'), contact: $('pg-contact') };
  var plain = '';
  var BR = /\[[^\]]+\]/g;
  var TOOLS = 1, NEVER = 2; // block indexes in G.blocks

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function one(v, n) { return String(v || '').replace(/\s+/g, ' ').trim().slice(0, n); }
  function lines(v) { return String(v || '').split(/\r?\n/).map(function (s) { return one(s, 200); }).filter(Boolean).slice(0, 20); }
  function day(d) { return d.toLocaleDateString(document.documentElement.lang, { day: 'numeric', month: 'long', year: 'numeric' }); }

  function build() {
    var org = one(f.org.value, 120), who = one(f.contact.value, 120);
    var now = new Date(), next = new Date(now.getTime()); next.setMonth(next.getMonth() + 6);
    var sector = G.sectors[f.sector.value] || null, size = G.sizes[f.size.value] || '';
    var tools = lines(f.tools.value), never = lines(f.never.value);
    // Brackets outside the tools line, in template order: [name] [name] [name] [date] [date plus six months]
    var vals = [who, who, who, day(now), day(next)], n = 0;
    function fill(s) { return s.replace(BR, function (m) { var v = vals[n++]; return v || m; }); }
    var txt = [];
    doc.replaceChildren();

    var h = org ? G.docH.replace('{org}', org) : G.docH0;
    var title = el('h3', 'pg-title', h); title.tabIndex = -1;
    doc.appendChild(title); txt.push(h);
    var meta = [];
    if (size) meta.push(G.size + ': ' + size);
    if (sector) meta.push(G.sector + ': ' + sector[0]);
    meta.push(G.dateL + ': ' + day(now));
    doc.appendChild(el('p', 'small', meta.join(' · '))); txt.push(meta.join(' · '), '');

    G.blocks.forEach(function (b, i) {
      doc.appendChild(el('h4', '', b.h)); txt.push(b.h);
      (b.p || []).forEach(function (p) { var x = fill(p); doc.appendChild(el('p', '', x)); txt.push(x); });
      if (b.list) {
        var items = b.list.slice();
        if (i === TOOLS && tools.length) items.splice(0, 1);
        items = items.map(function (x) { return i === TOOLS ? x : fill(x); });
        if (i === TOOLS && tools.length) items = tools.concat(items);
        if (i === NEVER) { if (sector && sector[1]) items.push(sector[1]); items = items.concat(never); }
        var ul = el('ul');
        items.forEach(function (x) { ul.appendChild(el('li', '', x)); txt.push('- ' + x); });
        doc.appendChild(ul);
      }
      txt.push('');
    });
    if (G.note) { doc.appendChild(el('p', 'small', G.note)); txt.push(G.note); }
    plain = txt.join('\n').trim() + '\n';
  }

  $('pg-make').addEventListener('click', function () {
    build();
    out.hidden = false;
    st.textContent = G.ready;
    doc.querySelector('.pg-title').focus();
  });
  Object.keys(f).forEach(function (k) {
    f[k].addEventListener(f[k].tagName === 'SELECT' ? 'change' : 'input', function () { if (!out.hidden) build(); });
  });

  function unprint() {
    document.documentElement.classList.remove('pp');
    [].slice.call(document.querySelectorAll('.pgprint')).forEach(function (x) { x.remove(); });
  }
  $('pg-print').addEventListener('click', function () {
    build();
    unprint(); // some browsers skip afterprint: never print two copies
    var c = doc.cloneNode(true);
    c.removeAttribute('id');
    c.className = 'pgdoc pgprint';
    document.body.appendChild(c);
    document.documentElement.classList.add('pp');
    window.print();
  });
  window.addEventListener('afterprint', unprint);

  function selectDoc() {
    var r = document.createRange(); r.selectNodeContents(doc);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    cs.textContent = G.copyFail;
  }
  $('pg-copy').addEventListener('click', function () {
    build();
    cs.textContent = '';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(plain).then(function () { cs.textContent = G.copied; }, selectDoc);
    } else selectDoc();
  });
})();
