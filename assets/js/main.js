/* Học chữ Khmer — khung trang: điều hướng, bộ định tuyến theo #, giao diện sáng tối, hộp thoại. */
(function () {
  'use strict';
  var KH = window.KH, V = KH.views, icon = KH.icon;
  var SITE = 'Học chữ Khmer';
  var main = document.getElementById('main');
  var dlg = document.getElementById('sheet');

  var NAV = [
    { key: '', href: '#/', label: 'Học', icon: 'book' },
    { key: 'bang-chu', href: '#/bang-chu', label: 'Bảng chữ', km: 'ក' },
    { key: 'luyen-tap', href: '#/luyen-tap', label: 'Luyện tập', icon: 'target' },
    { key: 'tap-viet', href: '#/tap-viet', label: 'Tập viết', icon: 'pen' },
    { key: 'tu-vung', href: '#/tu-vung', label: 'Từ vựng', icon: 'cards' }
  ];
  function glyph(n) {
    return n.km ? '<span class="km" lang="km" aria-hidden="true">' + n.km + '</span>' : icon(n.icon);
  }

  /* ---------- Điều hướng ---------- */
  document.getElementById('rail-links').innerHTML = NAV.map(function (n) {
    return '<a class="rail__link" data-nav="' + n.key + '" href="' + n.href + '">' + glyph(n) + '<span>' + n.label + '</span></a>';
  }).join('');
  document.getElementById('tabbar').innerHTML = NAV.map(function (n) {
    return '<a class="tab" data-nav="' + n.key + '" href="' + n.href + '">' + glyph(n) + '<span>' + n.label + '</span></a>';
  }).join('');
  document.getElementById('rail-foot').innerHTML =
    '<p class="row small muted" style="padding:0 4px">' + icon('flame', 'icon--s') + '<span>Chuỗi ngày học: <b data-streak>0</b></span></p>' +
    '<a class="rail__link" data-nav="gioi-thieu" href="#/gioi-thieu">' + icon('sliders') + '<span>Giới thiệu và cài đặt</span></a>';
  document.getElementById('topbar-tools').innerHTML =
    '<span class="streak" title="Chuỗi ngày học liên tiếp">' + icon('flame', 'icon--s') + '<span class="vh">Chuỗi ngày học liên tiếp: </span><span data-streak>0</span></span>' +
    '<a class="iconbtn" data-nav="gioi-thieu" href="#/gioi-thieu" aria-label="Giới thiệu và cài đặt">' + icon('sliders') + '</a>';

  function drawStreak() {
    var n = KH.streak();
    document.querySelectorAll('[data-streak]').forEach(function (el) { el.textContent = n; });
  }
  KH.onChange(drawStreak);

  function setCurrent(key) {
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ---------- Giao diện giấy vở hoặc bảng đen ---------- */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  KH.applyTheme = function () {
    var t = KH.state().settings.theme || 'auto';
    var dark = t === 'dark' || (t === 'auto' && !!mq && mq.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', dark ? '#12231D' : '#F5F7FB');
    if (KH.onTheme) KH.onTheme();
  };
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', KH.applyTheme);
    else if (mq.addListener) mq.addListener(KH.applyTheme);
  }

  /* ---------- Hộp thoại ---------- */
  KH.dialog = function (html, onOpen) {
    dlg.innerHTML = html;
    if (!dlg.open) {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    }
    dlg.scrollTop = 0;
    if (onOpen) onOpen(dlg);
  };
  function closeDialog() {
    if (!dlg.open) return;
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
  }
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('[data-close]')) closeDialog();
  });

  /* ---------- Bộ định tuyến ---------- */
  function parts() {
    return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
  }
  function resolve(p) {
    switch (p[0] || '') {
      case '': return { nav: '', view: V.home() };
      case 'bai': return { nav: '', view: V.lesson(p[1], p[2]) };
      case 'chuong': return { nav: +p[1] >= 6 ? 'tu-vung' : '', view: V.chapter(p[1]) };
      case 'bang-chu': return { nav: 'bang-chu', view: V.alphabet(p[1]) };
      case 'luyen-tap': return { nav: 'luyen-tap', view: V.practice(p[1], p[2]) };
      case 'tap-viet': return { nav: 'tap-viet', view: V.write(p[1]) };
      case 'tu-vung': return { nav: 'tu-vung', view: V.vocab(p[1], p[2]) };
      case 'gioi-thieu': return { nav: 'gioi-thieu', view: V.about() };
      default: return { nav: null, view: V.notFound() };
    }
  }
  var cleanup = null, first = true;
  function render() {
    if (cleanup) { try { cleanup(); } catch (e) { /* trang cũ đã gỡ xong */ } cleanup = null; }
    closeDialog();
    var r = resolve(parts());
    /* Mỗi lần vẽ dùng một khung mới, để các bộ nghe sự kiện của trang cũ mất theo. */
    main.innerHTML = '<div class="view">' + r.view.html + '</div>';
    document.title = r.nav === '' && !parts().length ? SITE : r.view.title + ' | ' + SITE;
    setCurrent(r.nav);
    cleanup = (r.view.mount && r.view.mount(main.firstElementChild)) || null;
    if (!first) {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
      main.focus({ preventScroll: true });
    }
    first = false;
  }
  KH.go = render;

  document.querySelector('.skip').addEventListener('click', function (e) {
    e.preventDefault();
    main.focus();
  });
  window.addEventListener('hashchange', render);

  if (!V) {
    main.innerHTML = '<div class="empty"><h1>Không tải được web</h1><p class="muted">Thiếu file trong thư mục assets. Hãy tải lại đầy đủ thư mục.</p></div>';
    return;
  }
  KH.applyTheme();
  drawStreak();
  render();
})();
