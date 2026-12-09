/* ducté — shared header, footer, bag */
(function () {
  var D = window.DUCTE;
  var LOGO = '<svg class="logo-svg" viewBox="0 0 488.89 151.87" aria-hidden="true"><g fill="currentColor"><path d="M77.08,135.5c-11.89,15.030-30.54,19.78-48.4,13.96C.22,140.18-4.57,104.69,3.54,81.6c6.87-19.55,22.68-32.59,42.4-38.14,3.85-1.08,7.56-.93,11.59-2.69-1.89-7.9-4.25-15.64-7.190-23.45-4.71-12.49-12.71-5.11-19-8.09L52.32.75c4.27-1.73,8.88-.51,10.53,4.13,3.5,9.86,5.48,19.76,8.25,30.02l20.44,75.76c3.21,11.91,9.84,35.44,23.3,38.15-7.11,1.5-13.13.7-19.72.54-7.47-.18-12.03-10.83-13.32-17.15-2.03,0-3.29,1.47-4.73,3.29ZM79.9,126.67l-12.67-51.13-8.43-30.66c-12.23-.21-23.06,5.71-31.14,14.69-17.44,19.38-18.24,53-4.41,73.24,6.31,9.24,17.3,15.3,28.46,13.93,12.69-1.570,21.78-9.63,28.18-20.06Z"/><path d="M119.8,112.04c.75-11.75.54-37.89-1.12-48.49-1.07-6.87-5.47-9.46-12.12-11.54,10.39-1.72,18.15-4.38,27.66-10.04l.51,80.87c.02,3.53.59,7.4,1.5,10.380,2.36,7.72,9.22,11.55,16.91,10.3,7.79-1.26,14.56-5.21,20.46-10.67,12.18-11.27,17.25-27.32,17.07-43.96-.1-9.51.1-18.77-2.5-27.76-1.51-5.67-5.980-7.26-12.08-9.06,10.23-1.66,19.13-4.03,28.52-10.4l.52,77.81c.04,5.6.84,10.94,3.4,15.63,1.98,3.57,5.28,4.08,9.54,5.61-9.37,2.27-17.79,4.45-26.95,10.2l-.6-34.71c-2.19.85-2.92,2.83-3.89,4.76-5.04,10.02-11.56,18.84-21.09,25.08-11.43,7.48-27.63,8.46-37.76-1.41-8.67-8.44-8.68-21.42-7.97-32.6Z"/><path d="M397.38,100.09c6.59,28,34.57,44.98,62.38,37.89,13.09-3.34,20.65-11.94,29.13-22.78-7.11,26.43-35.2,40.89-60.69,35.36-30.23-6.56-50.08-36.08-43.04-65.94,7.93-33.63,43.87-52.29,75.49-38.93,11.21,4.74,19.35,14.18,21.26,26.04,1.47,9.16-5.11,16.95-14.43,17.01l-70.44.44c-1.59,3.97-.5,7.33.34,10.92ZM465.47,77.93c3.74-9.04-.29-18.56-7.52-24.32-6.61-5.27-14.16-6.35-22.4-6.97-18.19-1.37-33.650,9.82-37.54,27.87-.78,3.62-2.63,7.08-1.33,11.44l46.96-.2c4.71-.02,19.38-1.9,21.83-7.82Z"/><path d="M242.31,67.89c-4,9.9-5.26,20.48-3.17,30.79,5.63,27.76,32.68,45.66,60.23,39.76,13.67-2.93,24.6-11.48,30.27-23.64,1.74,2.31.67,4.28-.29,6.3-10.67,22.42-35.29,35-59.66,29.36-28.95-6.7-48.38-34.25-42.98-63.47,4.19-22.68,21.51-39.97,43.93-44.49,16.78-3.38,34.02.79,47.27,11.4,4.65,3.72,10.54,8.97,10.92,15.020.34,5.38-8.48,6.83-12.23,4.34-10.18-6.77-17.16-24.5-37.44-26.47-16.25-1.58-30.54,5.51-36.84,21.09Z"/><path d="M389.51,139.34c-2.97,6.38-9.51,10.93-16.85,12.19-6.17,1.07-13.08-.93-17.58-5.29-4.39-4.25-6.47-10.52-6.51-16.77l-.55-81.26c-6.57-2.1-15.33,1.95-15.35-2.98,0-.75.69-2.02,1.8-2.2,4.59-.75,7.3-3.73,10.52-6.55,7.51-6.56,12.06-14.2,17.29-24.35l1.39,31.09c5.56,1.47,21.44-1.63,22.52,2.04.23.79-.5,2.29-1.9,2.31l-20.99.31-.02,86.08c0,2.4,1.32,4.23,1.9,6.1,1.93,6.25,7.7,8.12,13.41,6.15,4.2-1.45,6.59-3.98,10.91-6.87Z"/><path d="M460.03,6.58c2.88,13.17-24.94,33.25-35.7,27.51,12.52-2.57,26.44-15.86,27.49-27.3.2-2.14,1.61-4.06,3.44-4.27,2.09-.24,4.24,1.6,4.78,4.07Z"/></g></svg>';
  D.logo = LOGO;

  /* ---------- bag (localStorage) ---------- */
  var KEY = 'ducte-bag-v1';
  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    updateCount();
    document.dispatchEvent(new CustomEvent('bag:change'));
  }
  D.bag = {
    items: read,
    add: function (shade, format, qty) {
      shade = Number(shade); qty = qty || 1;
      var items = read();
      var hit = items.find(function (i) { return i.shade === shade && i.format === format; });
      if (hit) hit.qty += qty; else items.push({ shade: shade, format: format, qty: qty });
      write(items);
      toast(shade, format);
    },
    setQty: function (shade, format, qty) {
      var items = read().map(function (i) {
        if (i.shade === Number(shade) && i.format === format) i.qty = qty;
        return i;
      }).filter(function (i) { return i.qty > 0; });
      write(items);
    },
    remove: function (shade, format) {
      write(read().filter(function (i) { return !(i.shade === Number(shade) && i.format === format); }));
    },
    clear: function () { write([]); },
    count: function () { return read().reduce(function (a, i) { return a + i.qty; }, 0); },
    subtotal: function () { return read().reduce(function (a, i) { return a + i.qty * D.formats[i.format].price; }, 0); }
  };
  D.money = function (v) { return '$' + v.toLocaleString('en-US'); };
  D.productUrl = function (n, f) { return 'product.html?shade=' + n + '&format=' + f; };

  /* ---------- header ---------- */
  var page = document.body.getAttribute('data-page') || '';
  var links = [
    ['maison', 'maison.html', 'La Maison'],
    ['collection', 'collection.html', 'The Collection'],
    ['consultation', 'consultation.html', 'Shade Consultation'],
    ['ritual', 'ritual.html', 'The Ritual'],
    ['noir', 'noir.html', 'Noir']
  ];
  var ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
    account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>'
  };
  var navLinks = links.map(function (l) {
    return '<a href="' + l[1] + '"' + (page === l[0] ? ' aria-current="page"' : '') + '>' + l[2] + '</a>';
  }).join('');
  var header = document.getElementById('site-header');
  if (header) {
    header.innerHTML =
      (header.hasAttribute('data-no-banner') ? '' : '<div class="banner">Complimentary delivery on every rouleau. Wrapped and sealed by hand.</div>') +
      '<div class="nav">' +
        '<button class="nav-burger" type="button" aria-label="Open menu" aria-expanded="false">' + ICON.menu + '</button>' +
        '<nav class="nav-links" aria-label="Main">' + navLinks + '</nav>' +
        '<a class="nav-logo" href="index.html" aria-label="ducté home">' + LOGO + '</a>' +
        '<div class="nav-icons">' +
          '<a href="collection.html" aria-label="Search the Collection" class="hide-sm">' + ICON.search + '</a>' +
          '<a href="account.html" aria-label="Account" class="hide-sm">' + ICON.account + '</a>' +
          '<a href="bag.html" aria-label="Bag" class="nav-bag">' + ICON.bag + '<span class="bag-count" hidden></span></a>' +
        '</div>' +
      '</div>' +
      '<div class="drawer" hidden>' +
        '<button class="drawer-close" type="button" aria-label="Close menu">' + ICON.close + '</button>' +
        '<nav aria-label="Mobile">' + navLinks + '<a href="account.html">Account</a><a href="bag.html">Bag</a></nav>' +
      '</div>';
    var burger = header.querySelector('.nav-burger');
    var drawer = header.querySelector('.drawer');
    burger.addEventListener('click', function () {
      drawer.hidden = false; burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
    });
    header.querySelector('.drawer-close').addEventListener('click', function () {
      drawer.hidden = true; burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
    });
  }

  /* ---------- footer ---------- */
  var footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML =
      '<div class="footer-inner">' +
        '<div class="footer-cols">' +
          '<div><a href="collection.html">The Collection</a><a href="consultation.html">Shade Consultation</a><a href="ritual.html">The Ritual</a></div>' +
          '<div><a href="maison.html">La Maison</a><a href="maison.html#clientele">Clientele</a></div>' +
          '<div><a href="account.html">Account</a><a href="bag.html">Bag</a><a href="account.html#orders">Orders</a></div>' +
        '</div>' +
        '<div class="footer-brand"><a href="index.html" aria-label="ducté home">' + LOGO + '</a><p>Beauty for the automobile.</p></div>' +
      '</div>' +
      '<div class="footer-base"><span>Hand-wound in Akron, Ohio. Est. 2015.</span><a href="legal.html">Terms of Service · Privacy Policy</a></div>';
  }

  /* ---------- count + toast ---------- */
  function updateCount() {
    var c = D.bag.count();
    document.querySelectorAll('.bag-count').forEach(function (el) { el.textContent = c; el.hidden = c === 0; });
  }
  var toastEl;
  function toast(shade, format) {
    var s = D.shade(shade), f = D.formats[format];
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast'; toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML =
      '<img src="' + D.photo(shade, format + '-hero') + '" alt="">' +
      '<div><p class="eyebrow">Added to your bag</p><p class="toast-name">No. ' + s.n + ' · ' + s.name + '</p><p class="small">' + f.name + ' · ' + D.money(f.price) + '</p></div>' +
      '<a class="btn btn-sm" href="bag.html">View Bag</a>';
    toastEl.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { toastEl.classList.remove('show'); }, 4200);
  }
  updateCount();
  window.addEventListener('storage', updateCount);

  /* ---------- shop card (used on Collection + elsewhere) ---------- */
  D.card = function (n) {
    var s = D.shade(n);
    return '<a class="card" href="' + D.productUrl(n, 'rouleau') + '">' +
      '<div class="card-img"><img src="' + D.photo(n, 'rouleau-hero') + '" alt="No. ' + n + ' ' + s.name + ' roll" loading="lazy">' +
      '<img class="card-hover" src="' + D.photo(n, 'car') + '" alt="" loading="lazy"></div>' +
      '<p class="eyebrow">No. ' + n + '</p><p class="card-name">' + s.name + '</p>' +
      '<p class="small muted">Formulated for ' + s.oem + '</p><p class="price">$85</p></a>';
  };
  /* ---------- typesetting: no widows, orphans or stranded short words ---------- */
  var NB = ' ', BLOCKS = 'h1,h2,h3,h4,p,li,blockquote,figcaption,dt,dd,label>span,.moment b,.moment span,.swatch span';
  function textNodes(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentNode; return p && /^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT)$/.test(p.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var out = [], n; while ((n = w.nextNode())) out.push(n); return out;
  }
  function keepHyphens(el) {
    // hyphenated words (Saint-Tropez, mirror-gloss) never split across lines
    textNodes(el).forEach(function (n) {
      if (n.parentNode.classList && n.parentNode.classList.contains('nw')) return;
      var v = n.nodeValue, re = /[A-Za-zÀ-ÿ]+(?:-[A-Za-zÀ-ÿ]+)+[.,;:!?’”)]*/g, m, last = 0, frag = null;
      while ((m = re.exec(v))) {
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(v.slice(last, m.index)));
        var sp = document.createElement('span'); sp.className = 'nw'; sp.style.whiteSpace = 'nowrap'; sp.textContent = m[0];
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(v.slice(last))); n.parentNode.replaceChild(frag, n); }
    });
  }
  function setType(el) {
    keepHyphens(el);
    var nodes = textNodes(el), orig = nodes.map(function (n) { return n.nodeValue; });
    function fits() { return !el.clientWidth || el.scrollWidth <= el.clientWidth + 1; }
    function restore() { nodes.forEach(function (n, i) { n.nodeValue = orig[i]; }); }
    if (!fits()) return;
    glue(nodes); tail(el, nodes);
    if (fits()) return;
    restore(); glue(nodes);              // lighter passes when a heading would overflow
    if (fits()) return;
    restore(); tail(el, nodes);
    if (!fits()) restore();
  }
  function glue(nodes) {
    nodes.forEach(function (n) {
      var v = n.nodeValue, t = v
        // a short word that opens a sentence travels with the next word ("We recommend")
        .replace(/(^|[.!?…:;]["”’)]?\s+)([A-Za-zÀ-ÿ]{1,3}) (?=\S|$)/g, '$1$2' + NB)
        // one- and two-letter words never sit alone at the end of a line ("a", "to", "of")
        .replace(/(^|\s)([A-Za-zÀ-ÿ&]{1,2}) (?=\S|$)/g, '$1$2' + NB)
        .replace(/(^|\s)([A-Za-zÀ-ÿ&]{1,2}) (?=\S|$)/g, '$1$2' + NB); // twice, for runs like "to a"
      if (t !== v) n.nodeValue = t;
    });
  }
  function tail(el, nodes) {
    // the last two words stay together, so no paragraph ends on a single word
    var words = el.textContent.trim().split(/[\s ]+/);
    if (words.length < 3 || /\u00a0\S+\s*$/.test(el.textContent)) return;
    if (words.slice(-2).join(' ').length > 22) return;
    for (var i = nodes.length - 1; i >= 0; i--) {
      var v2 = nodes[i].nodeValue.replace(/\s+$/, ''), k = v2.lastIndexOf(' ');
      if (!v2) continue;
      if (k > -1) { nodes[i].nodeValue = v2.slice(0, k) + NB + nodes[i].nodeValue.slice(k + 1); }
      break;
    }
  }
  function typeset(root) {
    (root.querySelectorAll ? root : document).querySelectorAll(BLOCKS).forEach(setType);
    if (root.matches && root.matches(BLOCKS)) setType(root);
  }
  D.typeset = typeset;
  typeset(document);
  var pend = false;
  new MutationObserver(function (list) {
    if (pend) return; pend = true;
    requestAnimationFrame(function () { pend = false; typeset(document); });
  }).observe(document.body, { childList: true, subtree: true });
})();
