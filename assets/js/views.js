/* Học chữ Khmer — các trang. Mỗi trang trả về { title, html, mount(root) -> cleanup }. */
(function () {
  'use strict';
  var KH = window.KH, esc = KH.esc, icon = KH.icon;
  var V = (KH.views = {});

  function km(text, cls) { return '<span class="km ' + (cls || '') + '" lang="km">' + esc(text) + '</span>'; }
  function staff(ch, series, cls) {
    return '<span class="staff ' + (series ? 'staff--' + KH.seriesKey(series) : '') + ' ' + (cls || '') + '">' + km(ch) + '</span>';
  }
  var rich = KH.rich;
  function note(text) { return '<p class="note">' + icon('info') + '<span>' + rich(text) + '</span></p>'; }
  function lessonTitle(l) { return 'Bài ' + l.id + ': ' + KH.lessonName(l); }

  /* ================= Trang Học ================= */
  function lessonRow(l, nextId) {
    var ls = KH.lessonState(l.id), glyphs = KH.lessonGlyphs(l);
    var cls = ls.done ? ' is-done' : l.id === nextId ? ' is-next' : '';
    var meta = KH.lessonSummary(l) + (ls.best != null ? ', đúng ' + ls.best + '%' : '');
    return '<li><a class="lesson' + cls + '" href="#/bai/' + l.id + '">' +
      '<span class="lesson__no"><span class="vh">Bài </span>' + l.id + '</span>' +
      '<span><span class="lesson__title">' + (glyphs.length ? km(glyphs.join(' ')) : '') + '<span>' + rich(KH.lessonName(l)) + '</span></span>' +
      '<span class="lesson__meta">' + esc(meta) + '</span></span>' +
      '<span class="lesson__state">' + (ls.done ? icon('check') + '<span class="vh">Đã xong</span>' : icon('right')) + '</span></a></li>';
  }
  V.home = function () {
    var next = KH.nextLesson(), done = KH.doneCount(), total = KH.lessons.length;
    var started = Object.keys(KH.state().lessons).length > 0;
    var H = started ? 'h1' : 'h2';
    var card;
    if (next) {
      var glyphs = KH.lessonGlyphs(next), ser = KH.lessonSeries(next);
      card = '<section class="next oli" aria-labelledby="next-h">' +
        (glyphs.length ? '<div class="next__glyphs">' + glyphs.map(function (g) { return staff(g, ser); }).join('') + '</div>' : '') +
        '<div class="stack"><div><p class="next__label">' + (started ? 'Bài tiếp theo' : 'Bắt đầu từ đây') + '</p>' +
        '<' + H + ' id="next-h">' + rich(lessonTitle(next)) + '</' + H + '></div>' +
        '<p class="muted">' + esc(KH.lessonSummary(next)) + '</p>' +
        '<div class="row"><a class="btn" href="#/bai/' + next.id + '">' + (started ? 'Học tiếp' : 'Bắt đầu học') + '</a>' +
        '<a class="btn btn--line" href="#/bang-chu">Xem bảng chữ</a></div></div></section>';
    } else {
      card = '<section class="next oli" aria-labelledby="next-h"><div class="stack"><div><p class="next__label">Chương I</p>' +
        '<h1 id="next-h">Bạn đã học xong cả 25 bài</h1></div><p class="muted">Giữ nhịp bằng cách luyện tập mỗi ngày trong lúc chờ các chương sau.</p>' +
        '<div class="row"><a class="btn" href="#/luyen-tap">Luyện tập</a><a class="btn btn--line" href="#/tu-vung">Ôn từ vựng</a></div></div></section>';
    }
    var intro = started ? '' :
      '<header class="stack"><h1>Học chữ Khmer từ hai chữ đầu tiên</h1>' +
      '<p class="lede">Web tự học chữ Khmer dành cho người Việt. Mỗi bài đi qua chữ mới, ráp vần, từ vựng, tập đọc rồi kiểm tra ngắn.</p></header>';
    var summary = started
      ? '<p class="summary">Bạn đã xong <b>' + done + ' trên ' + total + ' bài</b> và thuộc <b>' + KH.knownCount() + ' từ</b>. Chuỗi ngày học liên tiếp: <b>' + KH.streak() + '</b>.</p>'
      : '';
    var ex = KH.book.ruleExamples;
    var demo = started ? '' :
      '<section class="sheet demo" aria-labelledby="demo-h"><div class="stack"><h2 id="demo-h">Chữ Khmer ghép vần thế nào</h2>' +
      '<p class="muted">Mỗi vần gồm một phụ âm và một nguyên âm. Nguyên âm có thể đứng trước, sau, trên, dưới hoặc ôm lấy phụ âm. Chọn một ví dụ để xem.</p>' +
      '<div class="chips" role="group" aria-label="Ví dụ ghép vần">' + ex.map(function (e, i) {
        return '<button class="chip" data-demo="' + i + '" aria-pressed="' + (i === 0) + '">' + km(e.km) + '</button>';
      }).join('') + '</div></div><div id="demo-out"></div></section>';
    var stages = KH.stages.map(function (s) {
      var ls = KH.lessons.filter(function (l) { return l.id >= s.from && l.id <= s.to; });
      var n = ls.filter(function (l) { return KH.lessonState(l.id).done; }).length;
      return '<section class="stage ' + (s.series ? 'stage--' + KH.seriesKey(s.series) : '') + '" aria-labelledby="stage-' + s.key + '">' +
        '<div class="stage__head"><div><h3 id="stage-' + s.key + '">' + esc(s.title) + '</h3><p class="small muted">' + esc(s.blurb) + '</p></div>' +
        '<span class="small muted" style="white-space:nowrap">' + n + '/' + ls.length + ' bài</span></div>' +
        '<ul class="lessons">' + ls.map(function (l) { return lessonRow(l, next && next.id); }).join('') + '</ul></section>';
    }).join('');
    var later = KH.book.chapters.filter(function (c) { return !c.ready; }).map(function (c) {
      return '<li><span class="later__no">' + c.roman + '</span><span>' + esc(c.title) +
        (c.lessons ? '<br><span class="small muted">Bài ' + c.lessons[0] + ' đến ' + c.lessons[1] + '</span>' : '') + '</span></li>';
    }).join('');
    return {
      title: 'Học',
      html: '<div class="stack-l">' + intro + card + summary + demo +
        '<section class="stack" aria-labelledby="ch1-h"><div><h2 id="ch1-h">Chương I: ' + esc(KH.chapterTitle) + '</h2>' +
        '<p class="muted">25 bài, chia làm bốn chặng. Bạn có thể học theo thứ tự hoặc mở bất kỳ bài nào.</p></div>' +
        '<div class="stack-l">' + stages + '</div></section>' +
        '<section class="stack" aria-labelledby="later-h"><div><h2 id="later-h">Các chương sau</h2>' +
        '<p class="muted">Đang được biên soạn theo sách, sẽ lần lượt thêm vào.</p></div><ul class="later">' + later + '</ul></section></div>',
      mount: function (root) {
        var out = root.querySelector('#demo-out');
        if (!out) return;
        function show(i) {
          var e = ex[i], c = KH.cons(e.c);
          out.innerHTML = '<div class="demo__eq oli">' + staff(e.c, c.series) + '<span class="demo__op" aria-hidden="true">+</span>' +
            '<span class="staff">' + km(e.v) + '</span><span class="demo__op" aria-hidden="true">=</span>' + staff(e.km, null, 'staff--sum') + '</div>' +
            '<p class="demo__cap"><span class="read">' + esc(e.read) + '</span>, nghĩa là ' + esc(e.vi) + '<br><span class="small muted">' + esc(e.pos) + '</span></p>';
          root.querySelectorAll('[data-demo]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.demo === i); });
        }
        root.addEventListener('click', function (ev) { var b = ev.target.closest('[data-demo]'); if (b) show(+b.dataset.demo); });
        show(0);
      }
    };
  };

  /* ================= Bài học ================= */
  function letterCard(c) {
    return '<article class="sheet letter">' + staff(c.char, c.series) +
      '<div class="stack" style="gap:8px;justify-items:start"><div class="letter__name">' + esc(c.name) + '</div>' + KH.tag(c.series) +
      (c.note ? '<p class="small muted">' + esc(c.note) + '</p>' : '') +
      '<a class="btn btn--line btn--s" href="#/tap-viet/' + encodeURIComponent(c.char) + '">' + icon('pen', 'icon--s') + 'Tập viết</a></div></article>';
  }
  function vowelChips(vs, series) {
    return '<div class="vowels">' + vs.map(function (v) {
      return '<span class="vowel">' + km(v.sign) + '<span class="read">' + esc(KH.vread(v, series)) + '</span></span>';
    }).join('') + '</div>';
  }
  function comboTable(cs, vs) {
    var head = '<tr><td></td>' + vs.map(function (v) {
      return '<th scope="col">' + km(v.sign) + '</th>';
    }).join('') + '</tr>';
    var rows = cs.map(function (c) {
      return '<tr><th scope="row">' + km(c.char) + '<span class="read">' + esc(c.name) + '</span></th>' + vs.map(function (v) {
        var s = KH.combine(c, v), w = KH.word(s.km);
        return '<td' + (w ? ' class="is-word" title="' + esc(w.vi) + '"' : '') + '>' + km(s.km) + '<span class="read">' + esc(w ? w.read : s.read) + '</span></td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="gridwrap" tabindex="0" role="region" aria-label="Bảng ráp vần"><table class="combo"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>';
  }
  function notesList(l) {
    if (!l.notes || !l.notes.length) return '';
    return '<ul class="rule-list">' + l.notes.map(function (n) { return '<li>' + rich(n.replace(/^Ghi chú của người trích/, 'Ghi chú thêm của web')) + '</li>'; }).join('') + '</ul>';
  }
  var STEP = {};
  STEP.chu = function (l) {
    var cs = l.consonants.map(function (c) { return KH.cons(c.char); });
    var ser = cs[0].series;
    return { html: '<div class="stack"><h2>Hai chữ mới</h2><div class="letters">' + cs.map(letterCard).join('') + '</div>' +
      note('Cả hai chữ thuộc ' + KH.seriesName(ser) + '. Giọng của phụ âm quyết định cách đọc nguyên âm đi kèm.') +
      (l.tip && !/vị trí/.test(l.tip) ? note(l.tip) : '') + '</div>' };
  };
  STEP.rap = function (l) {
    var cs = l.consonants.map(function (c) { return KH.cons(c.char); });
    var vs = l.vowels.map(function (v) { return KH.vowel(v.sign); });
    var ser = cs[0].series;
    return { html: '<div class="stack-l"><div class="stack"><h2>Nguyên âm của bài</h2>' +
      '<p class="muted">Đi với phụ âm ' + KH.seriesName(ser) + ', các nguyên âm này đọc như sau. Vòng chấm là chỗ của phụ âm.</p>' +
      vowelChips(vs, ser) + '</div>' +
      '<div class="stack"><h2>Ráp phụ âm với nguyên âm</h2>' +
      '<p class="muted">Mỗi ô là một phụ âm ráp với một nguyên âm. Ô tô màu là từ có trong phần từ vựng của sách.</p>' +
      comboTable(cs, vs) + notesList(l) +
      '<p class="small muted">Âm đọc trong bảng ghép theo quy tắc của sách. Hãy chú ý vị trí của từng nguyên âm so với phụ âm.</p></div></div>' };
  };
  STEP.tu = function (l) {
    var ws = KH.words.filter(function (w) { return w.lesson === l.id; });
    return {
      html: '<div class="stack-l"><div class="stack"><h2>Thẻ từ</h2><div id="cards"></div></div>' +
        '<div class="stack"><h2>Tất cả ' + ws.length + ' từ của bài</h2><ul class="wordlist" id="wl">' + KH.wordRows(ws) + '</ul></div></div>',
      mount: function (root) {
        var wl = root.querySelector('#wl');
        var off = KH.flashcards(root.querySelector('#cards'), ws);
        KH.bindKnown(wl);
        return off;
      }
    };
  };
  STEP.doc = function (l) {
    var r = KH.splitReading(l.reading);
    return {
      html: '<div class="stack-l"><div class="stack"><h2>Đọc lại từng từ</h2>' +
        '<p class="muted">Tự đọc trước, rồi chạm vào từ để kiểm tra cách đọc và nghĩa.</p>' +
        '<div class="drill">' + r.words.map(function (w) {
          var x = KH.word(w);
          return '<button class="drillword" aria-pressed="false" data-gloss="' + (x ? esc(x.read + ': ' + x.vi) : '') + '">' + km(w) + '<span class="gloss"></span></button>';
        }).join('') + '</div></div>' +
        '<div class="stack"><h2>Đọc thành câu</h2>' +
        '<p class="muted">Các câu này ghép từ những từ bạn đã học. Hãy đọc to từng câu.</p>' +
        '<ol class="sentences">' + r.sentences.map(function (s) { return '<li class="sentence">' + km(s) + '</li>'; }).join('') + '</ol>' +
        notesList(l) + '</div></div>',
      mount: function (root) {
        root.addEventListener('click', function (e) {
          var b = e.target.closest('.drillword');
          if (!b) return;
          var on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', on);
          b.querySelector('.gloss').textContent = on ? b.dataset.gloss : '';
        });
      }
    };
  };
  STEP.quytac = function (l) {
    var conv = l.converted || KH.extra.map(function (c) { return { from: c.base, to: c.char, name: c.name }; });
    return { html: '<div class="stack"><h2>Quy tắc</h2><p class="lede">' + rich(l.tip) + '</p>' +
      '<div class="convert">' + conv.map(function (c) {
        return '<span class="convert__item">' + km(c.from) + '<span aria-hidden="true">' + icon('right', 'icon--s') + '</span><span>' + km(c.to) + ' <strong>' + esc(c.name) + '</strong></span></span>';
      }).join('') + '</div>' + notesList(l) + '</div>' };
  };
  function vowelTable(series) {
    var both = series === 'both';
    return '<div class="gridwrap"><table class="vtable"><thead><tr><th scope="col">Nguyên âm</th>' +
      (both || series === 'o' ? '<th scope="col">Với giọng O</th>' : '') + (both || series === 'ô' ? '<th scope="col">Với giọng Ô</th>' : '') +
      '</tr></thead><tbody>' + KH.vowels.map(function (v) {
        return '<tr><td>' + km(v.sign) + '</td>' + (both || series === 'o' ? '<td class="r-o">' + esc(v.reading_o) + '</td>' : '') +
          (both || series === 'ô' ? '<td class="r-oo">' + esc(v.reading_oo) + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function consCells(list, asButtons) {
    return list.map(function (c) {
      var inner = km(c.char) + '<span class="ccell__name">' + esc(c.name) + '</span>';
      var cls = 'ccell ccell--' + KH.seriesKey(c.series);
      return asButtons ? '<button class="' + cls + '" data-cons="' + esc(c.char) + '" data-series="' + c.series + '">' + inner + '</button>'
        : '<div class="' + cls + '">' + inner + '</div>';
    }).join('');
  }
  STEP.on = function (l) {
    var rc = (l.review_consonants || []).map(function (ch) { return KH.cons(ch); });
    var ser = l.review_vowel_series;
    return { html: '<div class="stack-l"><p class="lede">' + rich(l.tip) + '</p>' +
      (rc.length ? '<div class="stack"><h2>Phụ âm</h2><div class="cgrid">' + consCells(rc) + '</div></div>' : '') +
      (ser ? '<div class="stack"><h2>Nguyên âm</h2>' + vowelTable(ser) + '</div>' : '') + notesList(l) + '</div>' };
  };
  STEP.cau = function (l) {
    return {
      html: '<div class="stack"><h2>Đọc và hiểu câu</h2><p class="muted">Tự đọc và đoán nghĩa trước, rồi mở nghĩa để kiểm tra.</p>' +
        '<div><button class="btn btn--line btn--s" data-all aria-pressed="false">' + icon('eye', 'icon--s') + '<span>Hiện tất cả nghĩa</span></button></div>' +
        '<ol class="sentences">' + l.sentences.map(function (s, i) {
          return '<li class="sentence">' + km(s.km) + '<div><button class="btn btn--quiet btn--s" data-vi="' + i + '" aria-expanded="false">Xem nghĩa</button>' +
            '<p class="sentence__vi" id="vi-' + i + '" hidden>' + esc(s.vi) + '</p></div></li>';
        }).join('') + '</ol></div>',
      mount: function (root) {
        function set(btn, on) {
          btn.setAttribute('aria-expanded', on);
          btn.textContent = on ? 'Ẩn nghĩa' : 'Xem nghĩa';
          root.querySelector('#vi-' + btn.dataset.vi).hidden = !on;
        }
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-vi]');
          if (b) return set(b, b.getAttribute('aria-expanded') !== 'true');
          var all = e.target.closest('[data-all]');
          if (all) {
            var on = all.getAttribute('aria-pressed') !== 'true';
            all.setAttribute('aria-pressed', on);
            all.querySelector('span').textContent = on ? 'Ẩn tất cả nghĩa' : 'Hiện tất cả nghĩa';
            root.querySelectorAll('[data-vi]').forEach(function (x) { set(x, on); });
          }
        });
      }
    };
  };
  STEP.kt = function (l) {
    return {
      html: '<div id="quiz"></div>',
      mount: function (root) {
        return KH.runQuiz(root.querySelector('#quiz'), function () { return KH.lessonQuiz(l); }, {
          onDone: function (score) {
            KH.completeLesson(l.id, score);
            var nx = KH.lesson(l.id + 1);
            if (score < 70) return { title: 'Chưa đạt, thử lại nhé', text: 'Cần đúng ít nhất 70% để hoàn thành bài. Bạn có thể xem lại các bước trước rồi làm lại.' };
            return nx
              ? { title: 'Xong bài ' + l.id, text: 'Bài tiếp theo: ' + KH.lessonName(nx) + '.', href: '#/bai/' + nx.id, label: 'Sang bài ' + nx.id }
              : { title: 'Bạn đã học xong Chương I', text: 'Hãy luyện tập thường xuyên để nhớ lâu.', href: '#/luyen-tap', label: 'Luyện tập' };
          }
        });
      }
    };
  };

  V.lesson = function (id, stepKey) {
    var l = KH.lesson(id);
    if (!l) return V.notFound();
    var steps = KH.lessonSteps(l);
    var idx = Math.max(0, steps.findIndex(function (s) { return s[0] === stepKey; }));
    var key = steps[idx][0], ser = KH.lessonSeries(l);
    var seen = KH.lessonState(id).step;
    var part = STEP[key](l);
    var nav = '<nav class="steps" aria-label="Các bước của bài">' + steps.map(function (s, i) {
      return '<a class="step' + (seen >= i && i !== idx ? ' is-seen' : '') + '" href="#/bai/' + id + '/' + s[0] + '"' + (i === idx ? ' aria-current="step"' : '') + '>' +
        '<span class="step__n">' + (i + 1) + '</span>' + s[1] + '</a>';
    }).join('') + '</nav>';
    var prev = idx > 0 ? '<a class="btn btn--line" href="#/bai/' + id + '/' + steps[idx - 1][0] + '">' + icon('left', 'icon--s') + esc(steps[idx - 1][1]) + '</a>' : '<span></span>';
    var next = idx < steps.length - 1 ? '<a class="btn" href="#/bai/' + id + '/' + steps[idx + 1][0] + '">' + esc(steps[idx + 1][1]) + icon('right', 'icon--s') + '</a>' : '';
    return {
      title: lessonTitle(l),
      html: '<div class="stack-l"><header class="lhead"><a class="crumb" href="#/">' + icon('left', 'icon--s') + 'Lộ trình</a>' +
        '<h1>' + rich(lessonTitle(l)) + '</h1>' +
        '<p class="row small muted">' + (ser ? KH.tag(ser) : '') + '<span>Theo sách, trang ' + esc(String(l.page).replace('-', ' và ')) + '</span></p></header>' +
        nav + '<section id="step-body" aria-label="' + esc(steps[idx][1]) + '">' + part.html + '</section>' +
        (key === 'kt' ? '' : '<div class="lfoot">' + prev + next + '</div>') + '</div>',
      mount: function (root) {
        KH.seeStep(id, idx);
        var cur = root.querySelector('.step[aria-current]');
        if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
        return part.mount ? part.mount(root.querySelector('#step-body')) : null;
      }
    };
  };

  /* ================= Bảng chữ ================= */
  function consDialog(c) {
    var ws = KH.words.filter(function (w) { return w.km.indexOf(c.base || c.char) === 0 && (c.extra ? w.km.indexOf(c.char) === 0 : true); }).slice(0, 5);
    var lessonId = c.first_lesson || (c.extra ? (c.series === 'o' ? 22 : 23) : null);
    return '<div class="dialog__body"><div class="dialog__head"><h2 id="dlg-h">Chữ ' + esc(c.name) + '</h2>' +
      '<button class="iconbtn" data-close aria-label="Đóng">' + icon('x') + '</button></div>' +
      '<div class="letter">' + staff(c.char, c.series) + '<div class="stack" style="gap:8px;justify-items:start">' + KH.tag(c.series) +
      (c.note ? '<p class="small muted">' + esc(c.note) + '</p>' : '') +
      (c.extra ? '<p class="small muted">Phụ âm bổ sung, tạo từ chữ ' + km(c.base) + ' thêm dấu đổi giọng.</p>' : '') +
      (lessonId ? '<a href="#/bai/' + lessonId + '" data-close>Học ở bài ' + lessonId + '</a>' : '<span class="small muted">Chữ này rất ít dùng nên sách không có bài riêng.</span>') +
      '</div></div>' +
      (ws.length ? '<div class="stack" style="gap:8px"><h3>Từ bắt đầu bằng chữ này</h3><ul class="wordlist">' + ws.map(function (w) {
        return '<li class="word" style="grid-template-columns:minmax(88px,auto) 1fr">' + km(w.km) + '<span><span class="word__vi">' + esc(w.vi) + '</span><br><span class="word__sub read">' + esc(w.read) + '</span></span></li>';
      }).join('') + '</ul></div>' : '') +
      (c.extra ? '' : '<a class="btn" href="#/tap-viet/' + encodeURIComponent(c.char) + '" data-close>' + icon('pen', 'icon--s') + 'Tập viết chữ này</a>') + '</div>';
  }
  V.alphabet = function (tab) {
    tab = ['phu-am', 'nguyen-am', 'ghep-van'].indexOf(tab) >= 0 ? tab : 'phu-am';
    var tabs = '<nav class="tabs" aria-label="Các phần của bảng chữ">' + [['phu-am', '33 phụ âm'], ['nguyen-am', '24 nguyên âm'], ['ghep-van', 'Ghép vần']].map(function (t) {
      return '<a href="#/bang-chu/' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + '</a>';
    }).join('') + '</nav>';
    var body, mount;
    if (tab === 'phu-am') {
      var cs = KH.consonants;
      var cells = consCells(cs.slice(0, 29), true) + '<span class="cgrid__gap" aria-hidden="true"></span>' + consCells(cs.slice(29), true);
      body = '<div class="stack-l"><div class="stack"><div class="spread"><div class="chips" role="group" aria-label="Lọc theo giọng">' +
        '<button class="chip" data-filter="all" aria-pressed="true">Tất cả</button>' +
        '<button class="chip" data-filter="o" aria-pressed="false"><i class="dot dot--o"></i>Giọng O, 15 chữ</button>' +
        '<button class="chip" data-filter="ô" aria-pressed="false"><i class="dot dot--oo"></i>Giọng Ô, 18 chữ</button></div></div>' +
        '<p class="muted">Chạm vào một chữ để xem tên đọc, giọng và các từ mẫu. Vạch màu dưới mỗi ô cho biết giọng của chữ.</p>' +
        '<div class="cgrid" id="cgrid">' + cells + '</div></div>' +
        '<div class="stack"><h2>Phụ âm bổ sung</h2><p class="muted">Thêm dấu ' + km('៉') + ' để đổi 7 chữ sang giọng O, thêm dấu ' + km('៊') +
        ' để đổi 4 chữ sang giọng Ô. Học ở bài 22 đến 24.</p><div class="cgrid">' + consCells(KH.extra, true) + '</div></div></div>';
      mount = function (root) {
        root.addEventListener('click', function (e) {
          var f = e.target.closest('[data-filter]');
          if (f) {
            root.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b === f); });
            root.querySelectorAll('#cgrid [data-cons]').forEach(function (b) {
              b.classList.toggle('is-dim', f.dataset.filter !== 'all' && b.dataset.series !== f.dataset.filter);
            });
            return;
          }
          var c = e.target.closest('[data-cons]');
          if (c) KH.dialog(consDialog(KH.cons(c.dataset.cons)));
        });
      };
    } else if (tab === 'nguyen-am') {
      body = '<div class="stack"><p class="muted">Mỗi nguyên âm có hai cách đọc. Đi với phụ âm giọng O thì đọc theo cột vàng, đi với phụ âm giọng Ô thì đọc theo cột xanh. Vòng chấm là chỗ của phụ âm.</p>' +
        vowelTable('both') + note('Ba nguyên âm ួ (ua), ឿ (ưa), ៀ (ia) đọc giống nhau ở cả hai giọng.') + '</div>';
    } else {
      var all = KH.consonants.concat(KH.extra);
      body = '<div class="stack-l"><p class="muted">Chọn một phụ âm và một nguyên âm để xem vần ghép lại và cách đọc.</p>' +
        '<div class="picker"><h2 id="pc-h">Phụ âm</h2><div class="pick" id="pick-c" role="group" aria-labelledby="pc-h">' + all.map(function (c, i) {
          return '<button class="is-' + KH.seriesKey(c.series) + '" data-c="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(c.char + ' ' + c.name) + '">' + km(c.char) + '</button>';
        }).join('') + '</div></div>' +
        '<div class="picker"><h2 id="pv-h">Nguyên âm</h2><div class="pick" id="pick-v" role="group" aria-labelledby="pv-h">' + KH.vowels.map(function (v, i) {
          return '<button data-v="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(v.sign) + ' nguyên âm ' + esc(v.reading_o) + '">' + km(v.sign) + '</button>';
        }).join('') + '</div></div>' +
        '<div class="sheet" id="combo-out" aria-live="polite"></div>' +
        '<p class="small muted">Âm đọc ghép theo quy tắc của sách. Một số từ có cách đọc riêng, sách ghi chú ở từng bài.</p></div>';
      mount = function (root) {
        var ci = 0, vi = 0, out = root.querySelector('#combo-out');
        function show() {
          var c = all[ci], v = KH.vowels[vi], s = KH.combine(c, v), w = KH.word(s.km);
          out.innerHTML = '<div class="demo__eq">' + staff(c.char, c.series) + '<span class="demo__op" aria-hidden="true">+</span><span class="staff">' + km(v.sign) +
            '</span><span class="demo__op" aria-hidden="true">=</span>' + staff(s.km, null, 'staff--sum') + '</div>' +
            '<p class="demo__cap"><span class="read">' + esc(s.read) + '</span><br><span class="small muted">' + esc(c.name) + ' thuộc ' +
            KH.seriesName(c.series) + ' nên nguyên âm đọc là ' + esc(KH.vread(v, c.series)) + '.</span>' +
            (w ? '<br><span class="small">Có trong từ vựng bài ' + w.lesson + ': đọc là <span class="read">' + esc(w.read) + '</span>, nghĩa là ' + esc(w.vi) + '.</span>' : '') + '</p>';
        }
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-c],[data-v]');
          if (!b) return;
          if (b.dataset.c != null) ci = +b.dataset.c; else vi = +b.dataset.v;
          b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          show();
        });
        show();
      };
    }
    return {
      title: 'Bảng chữ',
      html: '<div class="stack-l"><header class="stack"><h1>Bảng chữ Khmer</h1>' +
        '<div class="legend"><span><i class="dot dot--o"></i>Giọng O</span><span><i class="dot dot--oo"></i>Giọng Ô</span></div></header>' + tabs + body + '</div>',
      mount: mount
    };
  };

  /* ================= Luyện tập ================= */
  V.practice = function (modeId) {
    var mode = KH.practiceModes.filter(function (m) { return m.id === modeId; })[0];
    var scope = KH.state().settings.scope || 'learned';
    var done = KH.doneCount();
    if (mode) {
      return {
        title: mode.title,
        html: '<div class="stack-l"><header class="lhead"><a class="crumb" href="#/luyen-tap">' + icon('left', 'icon--s') + 'Luyện tập</a><h1>' + esc(mode.title) + '</h1></header><div id="quiz"></div></div>',
        mount: function (root) {
          return KH.runQuiz(root.querySelector('#quiz'), function () { return KH.practiceQuiz(mode.id, scope); }, {
            onDone: function () {
              KH.touchDay();
              return { title: 'Xong một lượt', text: 'Những mục bạn hay sai sẽ được hỏi lại nhiều hơn ở lượt sau.', href: '#/luyen-tap', label: 'Chọn kiểu luyện khác' };
            }
          });
        }
      };
    }
    return {
      title: 'Luyện tập',
      html: '<div class="stack-l"><header class="stack"><h1>Luyện tập</h1>' +
        '<p class="lede">Mỗi lượt có 10 câu. Chọn phạm vi rồi chọn kiểu luyện.</p></header>' +
        '<div class="stack"><div class="seg" role="group" aria-label="Phạm vi câu hỏi">' +
        '<button data-scope="learned" aria-pressed="' + (scope === 'learned') + '">Các bài đã xong</button>' +
        '<button data-scope="all" aria-pressed="' + (scope === 'all') + '">Cả Chương I</button></div>' +
        (done === 0 ? '<p class="small muted" id="scope-note">Bạn chưa xong bài nào nên câu hỏi sẽ lấy từ cả Chương I.</p>' : '') + '</div>' +
        '<ul class="modes">' + KH.practiceModes.map(function (m) {
          return '<li><a class="mode" href="#/luyen-tap/' + m.id + '"><span class="mode__pic">' + km(m.pic) + '</span><span><h2>' + esc(m.title) + '</h2>' +
            '<span class="small muted">' + esc(m.text) + '</span></span>' + icon('right') + '</a></li>';
        }).join('') + '</ul></div>',
      mount: function (root) {
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-scope]');
          if (!b) return;
          scope = b.dataset.scope;
          KH.setSetting('scope', scope);
          root.querySelectorAll('[data-scope]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        });
      }
    };
  };

  /* ================= Tập viết ================= */
  V.write = function (startChar) {
    var list = KH.consonants;
    var cur = { text: (KH.cons(startChar) || list[0]).char };
    return {
      title: 'Tập viết',
      html: '<div class="stack-l"><header class="stack"><h1>Tập viết</h1>' +
        '<p class="lede">Tô theo chữ mẫu mờ trên giấy ô li. Viết bằng ngón tay, bút cảm ứng hoặc chuột.</p></header>' +
        '<div class="writing"><div class="stack"><div class="board oli"><div class="board__guide" aria-hidden="true"><span></span></div>' +
        '<canvas aria-label="Vùng tập viết"></canvas></div>' +
        '<div class="tools"><button class="btn btn--line btn--s" data-undo>' + icon('undo', 'icon--s') + 'Hoàn tác</button>' +
        '<button class="btn btn--line btn--s" data-clear>' + icon('trash', 'icon--s') + 'Xóa hết</button>' +
        '<button class="btn btn--line btn--s" data-guide aria-pressed="true">' + icon('eye', 'icon--s') + '<span>Ẩn chữ mẫu</span></button></div></div>' +
        '<div class="stack-l"><div class="sheet sheet--flat" id="w-info" aria-live="polite"></div>' +
        '<div class="picker"><h2 id="w-h">Chọn chữ</h2><div class="pick pick--grid" role="group" aria-labelledby="w-h">' + list.map(function (c) {
          return '<button class="is-' + KH.seriesKey(c.series) + '" data-w="' + esc(c.char) + '" aria-label="' + esc(c.char + ' ' + c.name) + '" aria-pressed="false">' + km(c.char) + '</button>';
        }).join('') + '</div></div>' +
        '<div class="stack"><h2>Viết cả từ</h2><p class="muted">Lấy một từ trong phần từ vựng để tập viết liền nét.</p>' +
        '<div><button class="btn btn--line" data-word>' + icon('again', 'icon--s') + 'Lấy một từ khác</button></div></div></div></div></div>',
      mount: function (root) {
        var board = root.querySelector('.board'), canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
        var guide = root.querySelector('.board__guide'), gspan = guide.querySelector('span'), info = root.querySelector('#w-info');
        var strokes = [], live = null, size = 0;
        function ink() { return getComputedStyle(document.documentElement).getPropertyValue('--violet').trim() || '#4636AE'; }
        function fit() {
          var w = board.clientWidth;
          if (!w) return;
          size = w;
          var dpr = window.devicePixelRatio || 1;
          canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          guide.style.fontSize = '100px';
          var gw = gspan.getBoundingClientRect().width || 100;
          guide.style.fontSize = Math.min(w * 0.58, (w * 0.84) / gw * 100) + 'px';
          redraw();
        }
        function path(s) {
          var p = s.pts;
          ctx.beginPath();
          ctx.moveTo(p[0][0] * size, p[0][1] * size);
          if (p.length === 1) ctx.lineTo(p[0][0] * size + 0.1, p[0][1] * size + 0.1);
          for (var i = 1; i < p.length - 1; i++) {
            var mx = (p[i][0] + p[i + 1][0]) / 2 * size, my = (p[i][1] + p[i + 1][1]) / 2 * size;
            ctx.quadraticCurveTo(p[i][0] * size, p[i][1] * size, mx, my);
          }
          if (p.length > 1) ctx.lineTo(p[p.length - 1][0] * size, p[p.length - 1][1] * size);
          ctx.stroke();
        }
        function redraw() {
          ctx.clearRect(0, 0, size, size);
          ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ink(); ctx.lineWidth = Math.max(4, size * 0.016);
          strokes.forEach(path);
          if (live) path(live);
        }
        function pt(e) { var r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
        function down(e) { e.preventDefault(); canvas.setPointerCapture(e.pointerId); live = { pts: [pt(e)] }; redraw(); }
        function move(e) { if (!live) return; live.pts.push(pt(e)); redraw(); }
        function up() { if (!live) return; strokes.push(live); live = null; redraw(); }
        canvas.addEventListener('pointerdown', down);
        canvas.addEventListener('pointermove', move);
        canvas.addEventListener('pointerup', up);
        canvas.addEventListener('pointercancel', up);
        function setText(text) {
          cur.text = text; strokes = []; live = null;
          gspan.textContent = text;
          var c = KH.cons(text), w = KH.word(text);
          info.innerHTML = c
            ? '<div class="row"><strong>Chữ ' + esc(c.name) + '</strong>' + KH.tag(c.series) + '</div>'
            : '<p><strong class="read" style="color:var(--ink)">' + esc(w.read) + '</strong>, nghĩa là ' + esc(w.vi) + '</p>';
          root.querySelectorAll('[data-w]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.w === text); });
          fit();
        }
        function onClick(e) {
          var b;
          if ((b = e.target.closest('[data-w]'))) return setText(b.dataset.w);
          if (e.target.closest('[data-undo]')) { strokes.pop(); return redraw(); }
          if (e.target.closest('[data-clear]')) { strokes = []; return redraw(); }
          if ((b = e.target.closest('[data-guide]'))) {
            var on = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', on);
            b.querySelector('span').textContent = on ? 'Ẩn chữ mẫu' : 'Hiện chữ mẫu';
            guide.hidden = !on;
            return;
          }
          if (e.target.closest('[data-word]')) {
            var doneIds = KH.lessons.filter(function (l) { return KH.lessonState(l.id).done; }).map(function (l) { return l.id; });
            var pool = KH.words.filter(function (w) { return doneIds.indexOf(w.lesson) >= 0; });
            if (pool.length < 5) pool = KH.words;
            var w;
            do { w = pool[Math.floor(Math.random() * pool.length)]; } while (w.km === cur.text);
            setText(w.km);
          }
        }
        root.addEventListener('click', onClick);
        window.addEventListener('resize', fit);
        KH.onTheme = redraw;
        setText(cur.text);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
        return function () { window.removeEventListener('resize', fit); KH.onTheme = null; };
      }
    };
  };

  /* ================= Từ vựng ================= */
  V.vocab = function () {
    var lessonOpts = KH.lessons.filter(function (l) { return l.vocab; }).map(function (l) {
      return '<option value="' + l.id + '">Bài ' + l.id + ': ' + esc(KH.lessonName(l)) + '</option>';
    }).join('');
    return {
      title: 'Từ vựng',
      html: '<div class="stack-l"><header class="stack"><h1>Từ vựng</h1>' +
        '<p class="lede">' + KH.words.length + ' từ của Chương I. Tìm theo nghĩa tiếng Việt, cách đọc hoặc chữ Khmer, gõ không dấu cũng được.</p></header>' +
        '<div class="stack"><label class="search"><span class="vh">Tìm từ</span>' + icon('search') +
        '<input type="search" id="q" placeholder="Ví dụ: con ngựa, khe, ខែ" autocomplete="off" enterkeyhint="search"></label>' +
        '<div class="row"><label style="flex:1 1 220px;min-width:0"><span class="vh">Lọc theo bài</span><select class="select" id="lesson"><option value="">Tất cả các bài</option>' + lessonOpts + '</select></label>' +
        '<button class="chip" id="unknown" aria-pressed="false">Chỉ từ chưa thuộc</button>' +
        '<button class="btn btn--line btn--s" id="cards-btn" aria-pressed="false">' + icon('cards', 'icon--s') + '<span>Ôn bằng thẻ từ</span></button></div>' +
        '<p class="small muted" id="count" role="status"></p></div>' +
        '<div id="cards"></div><div id="list"></div></div>',
      mount: function (root) {
        var q = root.querySelector('#q'), sel = root.querySelector('#lesson'), unk = root.querySelector('#unknown');
        var list = root.querySelector('#list'), cards = root.querySelector('#cards'), count = root.querySelector('#count'), cbtn = root.querySelector('#cards-btn');
        var off = null, cardMode = false;
        var index = KH.words.map(function (w) { return { w: w, key: KH.fold(w.vi + ' ' + w.read) + ' ' + w.km }; });
        function current() {
          var term = KH.fold(q.value.trim()), lid = +sel.value, only = unk.getAttribute('aria-pressed') === 'true';
          return index.filter(function (x) {
            return (!term || x.key.indexOf(term) >= 0) && (!lid || x.w.lesson === lid) && (!only || !KH.isKnown(x.w.km));
          }).map(function (x) { return x.w; });
        }
        function draw() {
          var ws = current();
          count.textContent = ws.length ? 'Có ' + ws.length + ' từ. Đã thuộc ' + KH.knownCount() + ' trên ' + KH.words.length + '.' : '';
          if (off) { off(); off = null; }
          cards.innerHTML = '';
          if (!ws.length) {
            list.innerHTML = '<div class="empty"><h2>Không có từ nào khớp</h2><p class="muted">Thử gõ ngắn hơn, hoặc bỏ bớt bộ lọc.</p>' +
              '<button class="btn btn--line" data-clearfilter>Xóa bộ lọc</button></div>';
            return;
          }
          if (cardMode) { off = KH.flashcards(cards, ws); list.innerHTML = ''; }
          else list.innerHTML = '<ul class="wordlist">' + KH.wordRows(ws, true) + '</ul>';
        }
        q.addEventListener('input', draw);
        sel.addEventListener('change', draw);
        unk.addEventListener('click', function () { unk.setAttribute('aria-pressed', unk.getAttribute('aria-pressed') !== 'true'); draw(); });
        cbtn.addEventListener('click', function () {
          cardMode = !cardMode;
          cbtn.setAttribute('aria-pressed', cardMode);
          cbtn.querySelector('span').textContent = cardMode ? 'Xem dạng danh sách' : 'Ôn bằng thẻ từ';
          draw();
        });
        list.addEventListener('click', function (e) {
          if (e.target.closest('[data-clearfilter]')) { q.value = ''; sel.value = ''; unk.setAttribute('aria-pressed', 'false'); draw(); q.focus(); }
        });
        KH.bindKnown(list, function () {
          count.textContent = 'Có ' + current().length + ' từ. Đã thuộc ' + KH.knownCount() + ' trên ' + KH.words.length + '.';
        });
        draw();
        return function () { if (off) off(); };
      }
    };
  };

  /* ================= Giới thiệu và cài đặt ================= */
  V.about = function () {
    var s = KH.book.source, theme = KH.state().settings.theme;
    return {
      title: 'Giới thiệu và cài đặt',
      html: '<div class="stack-l"><header><h1>Giới thiệu và cài đặt</h1></header>' +
        '<section class="stack"><h2>Giao diện</h2><div class="seg" role="group" aria-label="Chọn giao diện">' +
        [['auto', 'Theo máy'], ['light', 'Giấy vở'], ['dark', 'Bảng đen']].map(function (t) {
          return '<button data-theme-set="' + t[0] + '" aria-pressed="' + (theme === t[0]) + '">' + t[1] + '</button>';
        }).join('') + '</div></section>' +
        '<section class="stack"><h2>Tiến độ học</h2><p class="muted">Tiến độ được lưu ngay trên trình duyệt của máy này, không cần tài khoản. Đổi máy hoặc xóa dữ liệu trình duyệt thì tiến độ sẽ mất.</p>' +
        '<p>Bạn đã xong ' + KH.doneCount() + ' trên ' + KH.lessons.length + ' bài và thuộc ' + KH.knownCount() + ' trên ' + KH.words.length + ' từ.</p>' +
        '<div><button class="btn btn--line" data-reset>' + icon('trash', 'icon--s') + 'Xóa tiến độ học</button></div></section>' +
        '<section class="prose"><h2>Nội dung lấy từ đâu</h2>' +
        '<p>Bài học được biên soạn theo sách <em>' + esc(s.title) + '</em> của ' + esc(s.author) + ', ' + esc(s.publisher) + ', 2012. Thứ tự bài, từ vựng, câu tập đọc và cách ghi âm đọc đều theo sách.</p>' +
        '<p>Cách ghi âm đọc như <span class="read">co, kho, ây, ắs</span> là phiên âm kiểu tiếng Việt của sách, giúp người Việt đọc gần đúng. Nó không thay được việc nghe người bản ngữ.</p>' +
        '<h2>Những điều cần biết</h2>' +
        '<p>Chữ Khmer trên web được nhập lại từ sách và đang chờ người thạo tiếng Khmer rà soát, nên có thể còn sót lỗi.</p>' +
        '<p>Web chưa có âm thanh phát âm. Hiện mới có Chương I, gồm 25 bài; các chương sau sẽ được thêm dần.</p></section></div>',
      mount: function (root) {
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-theme-set]');
          if (b) {
            KH.setSetting('theme', b.dataset.themeSet);
            KH.applyTheme();
            root.querySelectorAll('[data-theme-set]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
            return;
          }
          if (e.target.closest('[data-reset]')) {
            KH.dialog('<div class="dialog__body"><div class="dialog__head"><h2 id="dlg-h">Xóa toàn bộ tiến độ học?</h2></div>' +
              '<p>Các bài đã xong, từ đã thuộc và chuỗi ngày học sẽ bị xóa khỏi máy này. Việc này không hoàn tác được.</p>' +
              '<div class="row"><button class="btn" data-confirm-reset>Xóa tiến độ</button><button class="btn btn--line" data-close>Giữ lại</button></div></div>',
              function (dlg) {
                dlg.querySelector('[data-confirm-reset]').addEventListener('click', function () {
                  KH.reset(); KH.applyTheme(); dlg.close(); KH.toast('Đã xóa tiến độ học.'); KH.go();
                });
              });
          }
        });
      }
    };
  };

  V.notFound = function () {
    return { title: 'Không tìm thấy trang', html: '<div class="empty"><h1>Không tìm thấy trang này</h1><p class="muted">Đường dẫn có thể đã đổi.</p><a class="btn" href="#/">Về trang Học</a></div>' };
  };
})();
