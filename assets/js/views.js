/* Học chữ Khmer — các trang. Mỗi trang trả về { title, html, mount(root) -> cleanup }. */
(function () {
  'use strict';
  var KH = window.KH, esc = KH.esc, icon = KH.icon, rich = KH.rich, rd = KH.rd;
  var V = (KH.views = {});

  function km(text, cls) { return '<span class="km ' + (cls || '') + '" lang="km">' + esc(text) + '</span>'; }
  function staff(ch, series, cls) {
    return '<span class="staff ' + (series ? 'staff--' + KH.seriesKey(series) : '') + ' ' + (cls || '') + '">' + km(ch) + '</span>';
  }
  function note(text) { return '<p class="note">' + icon('info') + '<span>' + rich(text) + '</span></p>'; }
  function noteHtml(html) { return '<p class="note">' + icon('info') + '<span>' + html + '</span></p>'; }
  var lessonTitle = KH.lessonTitle;
  function pages(p) { return String(p).replace('-', ' đến '); }
  function wordItems(list, opts) {
    opts = opts || {};
    return '<ul class="wordlist">' + list.map(function (w) {
      return '<li class="word word--plain">' + km(w.km) + '<span>' + (w.vi ? '<span class="word__vi">' + esc(w.vi) + '</span><br>' : '') +
        '<span class="word__sub"><span class="read">' + rd(w.read || '') + '</span>' + (w.note ? ', ' + rich(w.note) : '') + '</span></span></li>';
    }).join('') + '</ul>';
  }
  /* Ghi chú về chỗ sách in khác nhau hoặc chỗ chép lại chưa chắc. */
  function checkList(items) {
    if (!items || !items.length) return '';
    return '<details class="fine"><summary>Ghi chú về bản chép</summary><ul class="rule-list">' +
      items.map(function (t) { return '<li>' + rich(t) + '</li>'; }).join('') + '</ul></details>';
  }
  function notesList(l) {
    if (!l.notes || !l.notes.length) return '';
    return '<ul class="rule-list">' + l.notes.map(function (n) { return '<li>' + rich(n.replace(/^Ghi chú của người trích/, 'Ghi chú thêm của web')) + '</li>'; }).join('') + '</ul>';
  }
  function lessonNo(l) {
    if (KH.numbered(l)) return '<span class="vh">Bài </span>' + l.id;
    return km(l.id === 'so' ? '១' : 'ក');
  }
  function lessonsRange(c) {
    if (!c.lessons) return '';
    return 'Bài ' + c.lessons[0] + ' đến ' + c.lessons[1] + (c.id === 5 ? ', thêm chữ hoa và chữ số' : '');
  }

  /* ================= Trang Học ================= */
  function lessonRow(l, nextId) {
    var ls = KH.lessonState(l.id), glyphs = KH.lessonGlyphs(l);
    var cls = ls.done ? ' is-done' : l.id === nextId ? ' is-next' : '';
    var meta = KH.lessonSummary(l) + (ls.best != null ? ', đúng ' + ls.best + '%' : '');
    return '<li><a class="lesson' + cls + '" href="#/bai/' + l.id + '">' +
      '<span class="lesson__no">' + lessonNo(l) + '</span>' +
      '<span><span class="lesson__title">' + (glyphs.length ? km(glyphs.join(' ')) : '') + '<span>' + rich(KH.lessonName(l)) + '</span></span>' +
      '<span class="lesson__meta">' + esc(meta) + '</span></span>' +
      '<span class="lesson__state">' + (ls.done ? icon('check') + '<span class="vh">Đã xong</span>' : icon('right')) + '</span></a></li>';
  }
  function stageBlock(s, next, H) {
    var ls = KH.stageLessons(s);
    var n = KH.doneCount(ls);
    return '<section class="stage ' + (s.series ? 'stage--' + KH.seriesKey(s.series) : '') + '" aria-labelledby="stage-' + s.key + '">' +
      '<div class="stage__head"><div><' + H + ' id="stage-' + s.key + '">' + esc(s.title) + '</' + H + '><p class="small muted">' + esc(s.blurb) + '</p></div>' +
      '<span class="small muted" style="white-space:nowrap">' + n + '/' + ls.length + ' bài</span></div>' +
      '<ul class="lessons">' + ls.map(function (l) { return lessonRow(l, next && next.id); }).join('') + '</ul></section>';
  }
  function chapterStages(n, next, H) {
    return KH.stages.filter(function (s) { return s.ch === n; }).map(function (s) { return stageBlock(s, next, H); }).join('');
  }
  function chapterBlock(c, next) {
    var ls = KH.chapterLessons(c.id), n = KH.doneCount(ls);
    var saved = (KH.state().settings.open || {})[c.id];
    var open = saved != null ? saved : next ? next.chapter === c.id : c.id === 1;
    return '<li><details class="chapter" data-ch="' + c.id + '"' + (open ? ' open' : '') + '>' +
      '<summary class="chapter__sum"><span class="chapter__no" aria-hidden="true">' + c.roman + '</span>' +
      '<span class="chapter__text"><span class="chapter__title"><span class="vh">Chương ' + c.roman + ': </span>' + esc(c.title) + '</span>' +
      '<span class="chapter__meta">' + esc(lessonsRange(c)) + '. Đã xong ' + n + ' trên ' + ls.length + ' bài.</span>' +
      '<span class="bar bar--thin" aria-hidden="true"><i style="width:' + Math.round(n / ls.length * 100) + '%"></i></span></span>' +
      '<span class="chapter__chev">' + icon('down') + '</span></summary>' +
      '<div class="chapter__body stack-l">' +
      '<div class="row"><a class="btn btn--line btn--s" href="#/chuong/' + c.id + '">' + icon('book', 'icon--s') + (c.data.intro ? 'Đọc phần mở đầu chương' : 'Xem trang của chương') + '</a></div>' +
      chapterStages(c.id, next, 'h3') + '</div></details></li>';
  }
  function linkChapter(c, href, meta) {
    return '<li><a class="chapter chapter--link" href="' + href + '"><span class="chapter__no" aria-hidden="true">' + c.roman + '</span>' +
      '<span class="chapter__text"><span class="chapter__title"><span class="vh">Chương ' + c.roman + ': </span>' + esc(c.title) + '</span>' +
      '<span class="chapter__meta">' + esc(meta) + '</span></span><span class="chapter__chev">' + icon('right') + '</span></a></li>';
  }
  V.home = function () {
    var next = KH.nextLesson(), done = KH.doneCount(), total = KH.lessons.length;
    var started = Object.keys(KH.state().lessons).length > 0;
    var H = started ? 'h1' : 'h2';
    var card;
    if (next) {
      var glyphs = KH.lessonGlyphs(next), ser = KH.lessonSeries(next), ch = KH.chapter(next.chapter);
      card = '<section class="next oli" aria-labelledby="next-h">' +
        (glyphs.length ? '<div class="next__glyphs">' + glyphs.map(function (g) { return staff(g, ser); }).join('') + '</div>' : '') +
        '<div class="stack"><div><p class="next__label">' + (started ? 'Bài tiếp theo' : 'Bắt đầu từ đây') + ', Chương ' + ch.roman + '</p>' +
        '<' + H + ' id="next-h">' + rich(lessonTitle(next)) + '</' + H + '></div>' +
        '<p class="muted">' + esc(KH.lessonSummary(next)) + '</p>' +
        '<div class="row"><a class="btn" href="#/bai/' + next.id + '">' + (started ? 'Học tiếp' : 'Bắt đầu học') + '</a>' +
        '<a class="btn btn--line" href="#/bang-chu">Xem bảng chữ</a></div></div></section>';
    } else {
      card = '<section class="next oli" aria-labelledby="next-h"><div class="stack"><div><p class="next__label">Đủ năm chương có bài học</p>' +
        '<h1 id="next-h">Bạn đã học xong cả ' + total + ' bài</h1></div><p class="muted">Giữ nhịp bằng cách luyện tập mỗi ngày, ôn từ thông dụng hoặc tra từ điển Khmer-Việt.</p>' +
        '<div class="row"><a class="btn" href="#/luyen-tap">Luyện tập</a><a class="btn btn--line" href="#/tu-vung/thong-dung">Từ thông dụng</a></div></div></section>';
    }
    var intro = started ? '' :
      '<header class="stack"><h1>Học chữ Khmer từ hai chữ đầu tiên</h1>' +
      '<p class="lede">Web tự học chữ Khmer dành cho người Việt, đi theo đủ bảy chương của sách. Mỗi bài đi qua chữ mới, ráp vần, từ vựng, tập đọc rồi kiểm tra ngắn.</p></header>';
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
    var chapters = KH.chapters.map(function (c) {
      if (c.id === 6) return linkChapter(c, '#/tu-vung/thong-dung', KH.groups.length + ' nhóm từ: số đếm, ngày, tháng, phương hướng, con giáp, thân thể.');
      if (c.id === 7) return linkChapter(c, '#/tu-vung/tu-dien', KH.dict.length + ' mục từ, tra theo chữ cái, cách đọc hoặc nghĩa.');
      return chapterBlock(c, next);
    }).join('');
    return {
      title: 'Học',
      html: '<div class="stack-l">' + intro + card + summary + demo +
        '<section class="stack" aria-labelledby="path-h"><div><h2 id="path-h">Lộ trình theo sách</h2>' +
        '<p class="muted">' + total + ' bài trong năm chương đầu, học theo thứ tự hoặc mở bất kỳ bài nào. Chương VI và VII là phần tra cứu.</p></div>' +
        '<ol class="chapters">' + chapters + '</ol></section></div>',
      mount: function (root) {
        root.addEventListener('click', function (ev) {
          var s = ev.target.closest('summary.chapter__sum');
          if (s) {
            var d = s.parentNode, set = KH.state().settings;
            set.open = set.open || {};
            set.open[d.dataset.ch] = !d.open;
            KH.save();
          }
        });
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

  /* ================= Trang của một chương ================= */
  function exampleCard(e) {
    return '<article class="sheet ex"><div class="ex__head">' + km(e.km) + '<span><span class="read">' + rd(e.read) + '</span>' +
      (e.vi ? '<br><span class="ex__vi">' + esc(e.vi) + '</span>' : '') + '</span></div>' +
      (e.steps ? (Array.isArray(e.steps) ? '<ol class="ex__steps">' + e.steps.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol>'
        : '<p class="small">' + rich(e.steps) + '</p>') : '') + '</article>';
  }
  function ruleBlock(r) {
    return '<li class="stack"><p>' + rich(r.text) + '</p>' + (r.examples && r.examples.length ? wordItems(r.examples) : '') + '</li>';
  }
  var INTRO = {};
  INTRO[2] = function (it) {
    return '<div class="prose">' + it.paragraphs.map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('') + '</div>' +
      '<section class="stack"><h2>Ví dụ</h2><div class="exs">' + it.examples.map(function (e) {
        var eq = '<div class="eq">' + km(e.base) + '<span class="eq__op">+</span>' + km('្' + e.sub) + '<span class="eq__op">=</span>' + km(e.km) +
          (e.word ? '<span class="eq__op">+</span>' + km(e.vowel) + '<span class="eq__op">=</span>' + km(e.word) : '') + '</div>';
        return '<article class="sheet ex">' + eq + '<p class="small">' + esc(e.base) + ' đọc ' + esc(e.base_read) + ', chân ' + esc(e.sub) + ' đọc ' + esc(e.sub_read) +
          ', ghép lại đọc <span class="read">' + esc(e.read) + '</span>' +
          (e.word ? '. Thêm nguyên âm đọc ' + esc(e.vowel_read) + ' thành <span class="read">' + esc(e.word_read) + '</span>, nghĩa là ' + esc(e.vi) : '') + '.</p></article>';
      }).join('') + '</div></section>' +
      '<section class="stack"><h2>Quy tắc đọc</h2><ol class="rules">' + it.rules.map(ruleBlock).join('') + '</ol>' + note(it.hyphen_note) + '</section>';
  };
  INTRO[3] = function (it) {
    return '<p class="lede">' + rich(it.definition) + '</p>' +
      '<section class="stack"><h2>Ví dụ</h2><div class="exs">' + it.examples.map(exampleCard).join('') + '</div>' + note(it.grouping_note) + '</section>' +
      '<section class="stack"><h2>Cách phát âm</h2><ol class="rules">' + it.pronunciation_rules.map(function (r) {
        return '<li class="stack"><p>' + rich(r.text) + '</p><div class="vowels">' + r.examples.map(function (e) {
          return '<span class="vowel">' + km(e.km) + '<span class="read">' + rd(e.read) + '</span></span>';
        }).join('') + '</div></li>';
      }).join('') + '</ol><ul class="rule-list">' + it.notes.map(function (n) { return '<li>' + rich(n) + '</li>'; }).join('') + '</ul></section>';
  };
  INTRO[4] = function (it) {
    return '<p class="lede">' + rich(it.definition) + '</p>' +
      '<section class="stack"><h2>Âm đọc nhấn mạnh</h2><p>' + rich(it.attention.text) + '</p>' + wordItems(it.attention.examples) + '</section>' +
      '<section class="stack"><h2>Ví dụ</h2><div class="exs">' + it.examples.map(exampleCard).join('') + '</div></section>' +
      '<section class="stack"><h2>Lưu ý</h2><ol class="rules">' + it.notes.map(ruleBlock).join('') + '</ol></section>';
  };
  V.chapter = function (n) {
    n = +n;
    if (n === 6) return V.vocab('thong-dung');
    if (n === 7) return V.vocab('tu-dien');
    var c = KH.chapter(n);
    if (!c || !c.data) return V.notFound();
    var ls = KH.chapterLessons(n), next = KH.nextLesson();
    var first = ls.filter(function (l) { return !KH.lessonState(l.id).done; })[0] || ls[0];
    var it = c.data.intro;
    return {
      title: 'Chương ' + c.roman,
      html: '<div class="stack-l"><header class="lhead"><a class="crumb" href="#/">' + icon('left', 'icon--s') + 'Lộ trình</a>' +
        '<h1>Chương ' + c.roman + ': ' + esc(c.title) + '</h1>' +
        '<p class="small muted">' + esc(lessonsRange(c)) + '. Theo sách, trang ' + esc(pages(c.pages)) + '.</p></header>' +
        (it && INTRO[n] ? '<section class="stack-l" aria-label="Phần mở đầu chương"><p class="small muted">Phần mở đầu, sách trang ' + esc(pages(it.pages)) + '</p>' + INTRO[n](it) + '</section>' : '') +
        '<div class="row"><a class="btn" href="#/bai/' + first.id + '">' + (KH.doneCount(ls) ? 'Học tiếp: ' : 'Vào bài đầu tiên: ') + esc(lessonTitle(first)) + '</a></div>' +
        '<section class="stack-l" aria-labelledby="ch-lessons"><h2 id="ch-lessons">Các bài của chương</h2>' + chapterStages(n, next, 'h3') + '</section></div>'
    };
  };

  /* ================= Bài học ================= */
  function letterCard(c) {
    return '<article class="sheet letter">' + staff(c.char, c.series) +
      '<div class="stack" style="gap:8px;justify-items:start"><div class="letter__name">' + esc(c.name) + '</div>' + KH.tag(c.series) +
      (c.note ? '<p class="small muted">' + esc(c.note) + '</p>' : '') +
      '<a class="btn btn--line btn--s" href="#/tap-viet/' + encodeURIComponent(c.char) + '">' + icon('pen', 'icon--s') + 'Tập viết</a></div></article>';
  }
  function clusterCard(c) {
    var base = KH.cons(c.km[0]), sub = KH.cons(c.km[2]);
    return '<article class="sheet letter letter--cluster">' + staff(c.km, c.series) +
      '<div class="stack" style="gap:8px;justify-items:start"><div class="letter__name">' + esc(c.name) + '</div>' + KH.tag(c.series) +
      '<p class="small muted">Chữ ' + km(c.km[0], 'km--in') + ' (' + esc(base ? base.name : '') + ') gởi chân ' + km('្' + c.km[2], 'km--in') + ' (' + esc(sub ? sub.name : '') + ')</p>' +
      '<a class="btn btn--line btn--s" href="#/tap-viet/' + encodeURIComponent(c.km) + '">' + icon('pen', 'icon--s') + 'Tập viết</a></div></article>';
  }
  function vowelChips(vs, series) {
    return '<div class="vowels">' + vs.map(function (v) {
      return '<span class="vowel">' + km(v.sign) + '<span class="read">' + esc(series ? KH.vread(v, series) : v.reading) + '</span></span>';
    }).join('') + '</div>';
  }
  function comboTable(cs, vs, dots) {
    var head = '<tr><td></td>' + vs.map(function (v) {
      return '<th scope="col">' + km(v.sign) + '</th>';
    }).join('') + '</tr>';
    var rows = cs.map(function (c) {
      return '<tr><th scope="row">' + km(c.char) + '<span class="read">' + (dots ? '<i class="dot dot--' + KH.seriesKey(c.series) + '"></i>' : '') + esc(c.name) + '</span></th>' + vs.map(function (v) {
        var s = KH.combine(c, v), w = KH.word(s.km);
        return '<td' + (w ? ' class="is-word" title="' + esc(w.vi) + '"' : '') + '>' + km(s.km) + '<span class="read">' + rd(w ? w.read : s.read) + '</span></td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="gridwrap" tabindex="0" role="region" aria-label="Bảng ráp vần"><table class="combo"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>';
  }
  function consCells(list, asButtons) {
    return list.map(function (c) {
      var inner = km(c.char) + '<span class="ccell__name">' + esc(c.name) + '</span>';
      var cls = 'ccell ccell--' + KH.seriesKey(c.series);
      return asButtons ? '<button class="' + cls + '" data-cons="' + esc(c.char) + '" data-series="' + c.series + '">' + inner + '</button>'
        : '<div class="' + cls + '">' + inner + '</div>';
    }).join('');
  }
  /* Ô chữ không mang giọng: chữ Khmer lớn và một dòng chú thích. */
  function cells(list, cls) {
    return '<div class="cgrid ' + (cls || '') + '">' + list.map(function (x) {
      return '<div class="ccell ccell--plain">' + km(x.km) + '<span class="ccell__name">' + rd(x.label) + '</span>' + (x.sub ? '<span class="ccell__sub">' + esc(x.sub) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  /* Danh sách câu tự đọc trước, mở nghĩa sau. */
  function sentenceList(items, showRead) {
    return {
      html: '<div><button class="btn btn--line btn--s" data-all aria-pressed="false">' + icon('eye', 'icon--s') + '<span>Hiện tất cả nghĩa</span></button></div>' +
        '<ol class="sentences">' + items.map(function (s, i) {
          return '<li class="sentence">' + km(s.km) + (showRead && s.read ? '<p class="sentence__read read">' + rd(s.read) + '</p>' : '') +
            '<div><button class="btn btn--quiet btn--s" data-vi="' + i + '" aria-expanded="false" aria-controls="vi-' + i + '">Xem nghĩa</button>' +
            '<p class="sentence__vi" id="vi-' + i + '" hidden>' + esc(s.vi) + '</p></div></li>';
        }).join('') + '</ol>',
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
  }
  function introLink(l, text) {
    return noteHtml(esc(text) + ' <a href="#/chuong/' + l.chapter + '">Xem phần mở đầu chương</a>.');
  }

  var STEP = {};
  STEP.chu = function (l) {
    var cs = l.consonants.map(function (c) { return KH.cons(c.char); });
    var ser = cs[0].series;
    return { html: '<div class="stack"><h2>Hai chữ mới</h2><div class="letters">' + cs.map(letterCard).join('') + '</div>' +
      note('Cả hai chữ thuộc ' + KH.seriesName(ser) + '. Giọng của phụ âm quyết định cách đọc nguyên âm đi kèm.') +
      (l.tip && !/vị trí/.test(l.tip) ? note(l.tip) : '') + '</div>' };
  };
  STEP.gc = function (l) {
    var cl = l.clusters.map(function (c) { return KH.cluster(c.km); });
    return { html: '<div class="stack"><h2>Chữ gởi chân mới</h2><div class="letters">' + cl.map(clusterCard).join('') + '</div>' +
      (l.tip ? note(l.tip) : '') +
      introLink(l, 'Đọc theo thứ tự phụ âm, chân chữ, nguyên âm. Nguyên âm đi sau đọc theo giọng của chân chữ.') + '</div>' };
  };
  STEP.rap = function (l) {
    if (l.type === 'cluster') {
      var rows = l.clusters.map(function (c) { return KH.cluster(c.km); });
      var vs = l.vowels.map(function (v) { return KH.vowel(v.sign); }).filter(Boolean);
      var mixed = rows.some(function (c) { return c.series !== rows[0].series; });
      return { html: '<div class="stack-l"><div class="stack"><h2>Nguyên âm của bài</h2>' +
        '<p class="muted">Sách ghi cách đọc các nguyên âm này như sau. Vòng chấm là chỗ của chữ gởi chân.</p>' +
        vowelChips(l.vowels) + '</div>' +
        '<div class="stack"><h2>Ráp chữ gởi chân với nguyên âm</h2>' +
        '<p class="muted">Ô tô màu là từ có trong phần từ vựng của sách.' +
        (mixed ? ' Bài này có chữ gởi chân thuộc cả hai giọng, nên mỗi hàng đọc nguyên âm theo giọng của chữ đó (chấm vàng là giọng O, chấm xanh là giọng Ô).' : '') + '</p>' +
        comboTable(rows, vs, mixed) +
        '<p class="small muted">Âm đọc trong bảng ghép theo quy tắc của sách. Từ có trong phần từ vựng thì ghi theo cách đọc của sách.</p></div></div>' };
    }
    var cs = l.consonants.map(function (c) { return KH.cons(c.char); });
    var vv = l.vowels.map(function (v) { return KH.vowel(v.sign); });
    var ser = cs[0].series;
    return { html: '<div class="stack-l"><div class="stack"><h2>Nguyên âm của bài</h2>' +
      '<p class="muted">Đi với phụ âm ' + KH.seriesName(ser) + ', các nguyên âm này đọc như sau. Vòng chấm là chỗ của phụ âm.</p>' +
      vowelChips(vv, ser) + '</div>' +
      '<div class="stack"><h2>Ráp phụ âm với nguyên âm</h2>' +
      '<p class="muted">Mỗi ô là một phụ âm ráp với một nguyên âm. Ô tô màu là từ có trong phần từ vựng của sách.</p>' +
      comboTable(cs, vv) + notesList(l) +
      '<p class="small muted">Âm đọc trong bảng ghép theo quy tắc của sách. Hãy chú ý vị trí của từng nguyên âm so với phụ âm.</p></div></div>' };
  };
  STEP.van = function (l) {
    var fs = l.finals.map(function (f) { return KH.cons(f.char) || { char: f.char, name: f.name, series: 'o' }; });
    return { html: '<div class="stack-l"><div class="stack"><h2>Phụ âm cuối</h2>' +
      '<div class="cgrid cgrid--few">' + consCells(fs) + '</div>' +
      (fs.length > 1 ? '<p class="muted">Đứng ở cuối vần, các chữ này đọc giống nhau nên sách học chung một bài.</p>' : '') + '</div>' +
      '<div class="stack"><h2>Các vần của bài</h2>' +
      '<p class="muted">Sách viết vần với chữ ' + km('អ', 'km--in') + ' làm mẫu. Vần viết với ' + km('អ៊', 'km--in') +
      ' (có dấu ' + km('៊', 'km--in') + ') là cách đọc khi phụ âm đầu thuộc giọng Ô.</p>' +
      '<div class="vowels">' + l.rimes.map(function (r) {
        var k = /៊/.test(r.km) ? 'oo' : 'o';
        return '<span class="vowel vowel--' + k + '">' + km(r.km) + '<span class="read">' + rd(r.read) + '</span></span>';
      }).join('') + '</div>' +
      '<div class="legend"><span><i class="dot dot--o"></i>Phụ âm đầu giọng O</span><span><i class="dot dot--oo"></i>Phụ âm đầu giọng Ô</span></div></div>' +
      introLink(l, 'Phải phân biệt âm cuối n, ng, nh, c, ch khi đọc.') + checkList(l.check) + '</div>' };
  };
  STEP.chong = function (l) {
    return { html: '<div class="stack-l"><div class="stack"><h2>Chân chữ của bài</h2>' +
      '<p class="muted">Đầu bài, sách in các phụ âm kèm chân của chính nó. Trong từ, chân chữ nằm dưới vần đứng trước để chồng vần.</p>' +
      cells(l.heads.map(function (h) { return { km: h.km, label: h.name }; }), 'cgrid--few') + '</div>' +
      introLink(l, 'Phần gạch dưới trong cách đọc là âm đầu, đọc hơi nhấn mạnh như có dấu bon tók.') + checkList(l.check) + '</div>' };
  };
  STEP.chan = function (l) {
    var self = l.type === 'self-subscripts';
    return { html: '<div class="stack"><h2>' + (self ? 'Phụ âm có chân của chính nó' : 'Chân của ' + KH.subscripts.length + ' phụ âm') + '</h2>' +
      '<p class="muted">' + (self ? 'Mỗi ô là một phụ âm viết kèm chân của chính nó.' : 'Mỗi ô là chân của một phụ âm, vòng chấm là chỗ của chữ đứng trên.') + '</p>' +
      cells(KH.subscripts.map(function (s) {
        return { km: self ? s.char + s.sub : s.sub, label: s.name };
      })) + notesList(l) + '</div>' };
  };
  STEP.bontok = function (l) {
    function pairRow(p) {
      return '<tr><td>' + km(p.plain) + '<span class="read">' + rd(p.plain_read) + '</span>' + (p.plain_vi ? '<span class="pairs__vi">' + esc(p.plain_vi) + '</span>' : '') + '</td>' +
        '<td>' + km(p.marked) + '<span class="read">' + rd(p.read) + '</span>' + (p.vi ? '<span class="pairs__vi">' + esc(p.vi) + '</span>' : '') + '</td></tr>';
    }
    function pairTable(list) {
      return '<div class="gridwrap"><table class="pairs"><thead><tr><th scope="col">Không có dấu</th><th scope="col">Có dấu ' + km('់', 'km--in') + '</th></tr></thead><tbody>' +
        list.map(pairRow).join('') + '</tbody></table></div>';
    }
    var n2 = l.note2;
    return { html: '<div class="stack-l"><p class="lede">' + rich(l.text) + '</p>' +
      '<div class="stack"><h2>Không dấu và có dấu</h2>' + pairTable(l.pairs) + '</div>' +
      '<div class="stack"><h2>' + l.allowed.length + ' chữ được mang dấu</h2><div class="cgrid cgrid--few">' + consCells(l.allowed.map(function (a) { return KH.cons(a.char); })) + '</div></div>' +
      '<div class="stack"><h2>Khi âm đầu không có nguyên âm hoặc có ' + km('ា', 'km--in') + '</h2>' +
      n2.groups.map(function (g) { return '<h3>' + rich(g.label) + '</h3>' + pairTable(g.pairs); }).join('') + note(n2.tail) + '</div>' +
      '<div class="stack"><h2>Phụ âm giọng Ô với nguyên âm ' + km('ា', 'km--in') + '</h2><p>' + rich(l.rule.text) + '</p>' + wordItems(l.rule.examples) + '</div>' +
      checkList(l.check) + '</div>' };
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
    var r = KH.splitReading(l);
    return {
      html: '<div class="stack-l">' + (r.words.length ? '<div class="stack"><h2>Đọc lại từng từ</h2>' +
        '<p class="muted">Tự đọc trước, rồi chạm vào từ để kiểm tra cách đọc và nghĩa.</p>' +
        '<div class="drill">' + r.words.map(function (w) {
          var x = KH.gloss(w);
          return '<button class="drillword" aria-pressed="false" data-gloss="' + (x ? esc(x.read.replace(/_/g, '') + ': ' + x.vi) : 'Từ này không có trong phần từ vựng') + '">' + km(w) + '<span class="gloss"></span></button>';
        }).join('') + '</div></div>' : '') +
        '<div class="stack"><h2>Đọc thành câu</h2>' +
        '<p class="muted">Các câu này ghép từ những từ bạn đã học. Hãy đọc to từng câu. Sách không dịch các câu tập đọc này.</p>' +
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
  STEP.on = function (l) {
    var rc = (l.review_consonants || []).map(function (ch) { return KH.cons(ch); });
    var ser = l.review_vowel_series;
    return { html: '<div class="stack-l"><p class="lede">' + rich(l.tip) + '</p>' +
      (rc.length ? '<div class="stack"><h2>Phụ âm</h2><div class="cgrid">' + consCells(rc) + '</div></div>' : '') +
      (ser ? '<div class="stack"><h2>Nguyên âm</h2>' + vowelTable(ser) + '</div>' : '') + notesList(l) + '</div>' };
  };
  STEP.cau = function (l) {
    var sl = sentenceList(l.sentences);
    return {
      html: '<div class="stack"><h2>Đọc và hiểu câu</h2><p class="muted">Tự đọc và đoán nghĩa trước, rồi mở nghĩa để kiểm tra.</p>' + sl.html + notesList(l) + '</div>',
      mount: sl.mount
    };
  };
  STEP.doclap = function (l) {
    return { html: '<div class="stack-l"><p class="lede">' + rich(l.text) + '</p>' +
      '<div class="stack"><h2>' + l.letters.length + ' nguyên âm độc lập</h2>' +
      cells(l.letters.map(function (x) { return { km: x.char, label: x.read }; })) +
      '<p class="small muted">' + esc(l.writing_note) + ' Bạn có thể tô các chữ này ở trang <a href="#/tap-viet/' + encodeURIComponent(l.letters[0].char) + '">Tập viết</a>.</p></div>' +
      '<div class="stack"><h2>Ráp với phụ âm</h2><p>' + rich(l.attention.text) + '</p>' + wordItems(l.attention.examples) + '</div>' +
      checkList(l.check) + '</div>' };
  };
  STEP.dau = function (l) {
    return { html: '<div class="stack"><h2>Những dấu thông dụng</h2><div class="signs">' + l.signs.map(function (s) {
      return '<article class="sheet sign"><div class="sign__head">' + staff(KH.dotted(s.sign)) + '<div class="stack" style="gap:4px"><h3>' + esc(s.name) + '</h3><p>' + rich(s.text) + '</p></div></div>' +
        (s.examples.length ? wordItems(s.examples) : '') +
        (s.note ? '<p class="small">' + rich(s.note) + '</p>' + wordItems(s.note_examples || []) : '') + '</article>';
    }).join('') + '</div></div>' };
  };
  STEP.bali = function (l) {
    return { html: '<div class="stack-l"><div class="prose">' + l.text.map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('') + '</div>' +
      '<div class="stack"><h2>Dấu hiệu của từ gốc Ba-lây</h2>' + wordItems(l.marks) + '</div>' +
      '<div class="stack"><h2>Phụ âm đọc theo âm Ba-lây</h2>' +
      cells(l.consonants.map(function (c) { var x = KH.cons(c.char); return { km: c.char, label: c.read, sub: x ? 'thường đọc ' + x.name : '' }; }), 'cgrid--few') +
      note(l.consonant_note) + '</div></div>' };
  };
  STEP.hoa = function (l) {
    var sl = sentenceList(l.samples, true);
    return {
      html: '<div class="stack-l"><p class="lede">' + rich(l.text) + '</p>' +
        '<div class="stack"><h2>' + esc(l.samples_title) + '</h2><p class="muted">Sách in các câu này bằng kiểu chữ hoa trang trí. Web hiện bằng kiểu chữ thường để dễ đọc.</p>' + sl.html + '</div>' +
        checkList(l.check) + '</div>',
      mount: sl.mount
    };
  };
  STEP.so = function (l) {
    return { html: '<div class="stack-l"><p class="lede">' + rich(l.text) + '</p>' +
      cells(l.digits.map(function (d) { return { km: d.char, label: String(d.num), sub: d.read }; }), 'cgrid--digits') +
      noteHtml('Các số lớn hơn như mười, hai mươi, một trăm có trong phần <a href="#/tu-vung/thong-dung/so-dem">Từ thông dụng: Số đếm</a>.') + '</div>' };
  };
  STEP.bai = function (l) {
    var items = l.paragraphs || l.rows;
    var sl = sentenceList(items);
    return {
      html: '<div class="stack-l"><header class="passage__head">' + km(l.km_title) + '<p class="muted">' + esc(l.vi_title) + '</p></header>' +
        '<div class="stack"><p class="muted">Đọc từng ' + (l.paragraphs ? 'đoạn' : 'dòng') + ', đoán nghĩa trước rồi mở nghĩa để kiểm tra.</p>' + sl.html + '</div>' + checkList(l.check) + '</div>',
      mount: sl.mount
    };
  };
  STEP.kt = function (l) {
    return {
      html: '<div id="quiz"></div>',
      mount: function (root) {
        return KH.runQuiz(root.querySelector('#quiz'), function () { return KH.lessonQuiz(l); }, {
          onDone: function (score) {
            KH.completeLesson(l.id, score);
            var nx = KH.nextOf(l);
            if (score < 70) return { title: 'Chưa đạt, thử lại nhé', text: 'Cần đúng ít nhất 70% để hoàn thành bài. Bạn có thể xem lại các bước trước rồi làm lại.' };
            if (!nx) return { title: 'Bạn đã học xong cả ' + KH.lessons.length + ' bài', text: 'Hãy luyện tập thường xuyên để nhớ lâu.', href: '#/luyen-tap', label: 'Luyện tập' };
            var newCh = nx.chapter !== l.chapter;
            return {
              title: newCh ? 'Bạn đã học xong Chương ' + KH.chapter(l.chapter).roman : 'Xong ' + (KH.numbered(l) ? 'bài ' + l.id : 'phần này'),
              text: newCh ? 'Chương tiếp theo: ' + KH.chapter(nx.chapter).title + '.' : 'Tiếp theo: ' + KH.lessonName(nx) + '.',
              href: newCh ? '#/chuong/' + nx.chapter : '#/bai/' + nx.id,
              label: newCh ? 'Sang Chương ' + KH.chapter(nx.chapter).roman : KH.numbered(nx) ? 'Sang bài ' + nx.id : 'Học tiếp'
            };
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
    var key = steps[idx][0], ser = KH.lessonSeries(l), ch = KH.chapter(l.chapter);
    var seen = KH.lessonState(l.id).step;
    var part = STEP[key](l);
    var nav = '<nav class="steps" aria-label="Các bước của bài">' + steps.map(function (s, i) {
      return '<a class="step' + (seen >= i && i !== idx ? ' is-seen' : '') + '" href="#/bai/' + l.id + '/' + s[0] + '"' + (i === idx ? ' aria-current="step"' : '') + '>' +
        '<span class="step__n">' + (i + 1) + '</span>' + s[1] + '</a>';
    }).join('') + '</nav>';
    var prev = idx > 0 ? '<a class="btn btn--line" href="#/bai/' + l.id + '/' + steps[idx - 1][0] + '">' + icon('left', 'icon--s') + esc(steps[idx - 1][1]) + '</a>' : '<span></span>';
    var next = idx < steps.length - 1 ? '<a class="btn" href="#/bai/' + l.id + '/' + steps[idx + 1][0] + '">' + esc(steps[idx + 1][1]) + icon('right', 'icon--s') + '</a>' : '';
    return {
      title: lessonTitle(l),
      html: '<div class="stack-l"><header class="lhead"><a class="crumb" href="#/chuong/' + l.chapter + '">' + icon('left', 'icon--s') + 'Chương ' + ch.roman + '</a>' +
        '<h1>' + rich(lessonTitle(l)) + '</h1>' +
        '<p class="row small muted">' + (ser ? KH.tag(ser) : '') + '<span>Theo sách, trang ' + esc(String(l.page).replace('-', ' và ')) + '</span></p></header>' +
        nav + '<section id="step-body" aria-label="' + esc(steps[idx][1]) + '">' + part.html + '</section>' +
        (key === 'kt' ? '' : '<div class="lfoot">' + prev + next + '</div>') + '</div>',
      mount: function (root) {
        KH.seeStep(l.id, idx);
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
    var sub = !c.extra && c.char !== 'ឡ';
    return '<div class="dialog__body"><div class="dialog__head"><h2 id="dlg-h">Chữ ' + esc(c.name) + '</h2>' +
      '<button class="iconbtn" data-close aria-label="Đóng">' + icon('x') + '</button></div>' +
      '<div class="letter">' + staff(c.char, c.series) + '<div class="stack" style="gap:8px;justify-items:start">' + KH.tag(c.series) +
      (c.note ? '<p class="small muted">' + esc(c.note) + '</p>' : '') +
      (c.extra ? '<p class="small muted">Phụ âm bổ sung, tạo từ chữ ' + km(c.base) + ' thêm dấu đổi giọng.</p>' : '') +
      (sub ? '<p class="small">Chân chữ: ' + km('្' + c.char, 'km--in') + '</p>' : '') +
      (lessonId ? '<a href="#/bai/' + lessonId + '" data-close>Học ở bài ' + lessonId + '</a>' : '<span class="small muted">Chữ này rất ít dùng nên sách không có bài riêng.</span>') +
      '</div></div>' +
      (ws.length ? '<div class="stack" style="gap:8px"><h3>Từ bắt đầu bằng chữ này</h3><ul class="wordlist">' + ws.map(function (w) {
        return '<li class="word" style="grid-template-columns:minmax(88px,auto) 1fr">' + km(w.km) + '<span><span class="word__vi">' + esc(w.vi) + '</span><br><span class="word__sub read">' + rd(w.read) + '</span></span></li>';
      }).join('') + '</ul></div>' : '') +
      (c.extra ? '' : '<a class="btn" href="#/tap-viet/' + encodeURIComponent(c.char) + '" data-close>' + icon('pen', 'icon--s') + 'Tập viết chữ này</a>') + '</div>';
  }
  function subDialog(s) {
    var cl = KH.clusters.filter(function (c) { return c.km[2] === s.char; });
    return '<div class="dialog__body"><div class="dialog__head"><h2 id="dlg-h">Chân của chữ ' + esc(s.name) + '</h2>' +
      '<button class="iconbtn" data-close aria-label="Đóng">' + icon('x') + '</button></div>' +
      '<div class="letter">' + staff(s.sub, s.series) + '<div class="stack" style="gap:8px;justify-items:start">' +
      '<p>Chân của chữ ' + km(s.char, 'km--in') + ' (' + esc(s.name) + ')</p><a href="#/bai/41" data-close>Ôn ở bài 41</a></div></div>' +
      (cl.length ? '<div class="stack" style="gap:8px"><h3>Chữ gởi chân có chân này</h3><ul class="wordlist">' + cl.map(function (c) {
        return '<li class="word" style="grid-template-columns:minmax(88px,auto) 1fr">' + km(c.km) + '<span><span class="word__vi read">' + esc(c.name) + '</span><br>' +
          '<a class="word__sub" href="#/bai/' + c.lesson + '" data-close>Bài ' + c.lesson + '</a></span></li>';
      }).join('') + '</ul></div>' : '') + '</div>';
  }
  var ALPHA_TABS = [['phu-am', '33 phụ âm'], ['nguyen-am', '24 nguyên âm'], ['ghep-van', 'Ghép vần'], ['chan-chu', 'Chân chữ'],
    ['doc-lap', 'Nguyên âm độc lập'], ['dau', 'Dấu'], ['chu-so', 'Chữ số']];
  V.alphabet = function (tab) {
    tab = ALPHA_TABS.some(function (t) { return t[0] === tab; }) ? tab : 'phu-am';
    var tabs = '<nav class="tabs" aria-label="Các phần của bảng chữ">' + ALPHA_TABS.map(function (t) {
      return '<a href="#/bang-chu/' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + '</a>';
    }).join('') + '</nav>';
    var body, mount, legend = true;
    if (tab === 'phu-am') {
      var cs = KH.consonants;
      var cellsHtml = consCells(cs.slice(0, 29), true) + '<span class="cgrid__gap" aria-hidden="true"></span>' + consCells(cs.slice(29), true);
      body = '<div class="stack-l"><div class="stack"><div class="spread"><div class="chips" role="group" aria-label="Lọc theo giọng">' +
        '<button class="chip" data-filter="all" aria-pressed="true">Tất cả</button>' +
        '<button class="chip" data-filter="o" aria-pressed="false"><i class="dot dot--o"></i>Giọng O, 15 chữ</button>' +
        '<button class="chip" data-filter="ô" aria-pressed="false"><i class="dot dot--oo"></i>Giọng Ô, 18 chữ</button></div></div>' +
        '<p class="muted">Chạm vào một chữ để xem tên đọc, giọng, chân chữ và các từ mẫu. Vạch màu dưới mỗi ô cho biết giọng của chữ.</p>' +
        '<div class="cgrid" id="cgrid">' + cellsHtml + '</div></div>' +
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
    } else if (tab === 'chan-chu') {
      body = '<div class="stack"><p class="muted">Có 32 chân chữ, riêng chữ ' + km('ឡ', 'km--in') + ' (Lo) không có chân. Chạm vào một chân để xem các chữ gởi chân có chân đó. Học ở Chương II.</p>' +
        '<div class="cgrid">' + KH.subscripts.map(function (s) {
          return '<button class="ccell ccell--' + KH.seriesKey(s.series) + '" data-sub="' + esc(s.char) + '">' + km(s.sub) +
            '<span class="ccell__name"><span class="vh">Chân của chữ </span>' + esc(s.name) + '</span></button>';
        }).join('') + '</div>' + note('Chữ ញ (Nhô) có hai dạng chân: chân nhỏ đặt dưới các phụ âm khác, chân đầy đủ đặt dưới chính chữ ញ.') +
        '<div class="row"><a class="btn btn--line" href="#/chuong/2">' + icon('book', 'icon--s') + 'Đọc quy tắc chữ gởi chân</a></div></div>';
      mount = function (root) {
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-sub]');
          if (b) KH.dialog(subDialog(KH.subscripts.filter(function (s) { return s.char === b.dataset.sub; })[0]));
        });
      };
    } else if (tab === 'doc-lap') {
      legend = false;
      body = '<div class="stack"><p class="muted">Nguyên âm độc lập tự nó đã là một tiếng, không cần ráp với phụ âm. Học ở bài 64 và 65.</p>' +
        cells(KH.independent.map(function (x) { return { km: x.char, label: x.read }; })) +
        '<div class="row"><a class="btn btn--line" href="#/bai/64">Học ở bài 64</a></div></div>';
    } else if (tab === 'dau') {
      legend = false;
      var L66 = KH.lesson(66);
      body = '<div class="stack"><p class="muted">Những dấu thường gặp trong chữ Khmer. Xem ví dụ của từng dấu ở bài 66.</p>' +
        '<ul class="wordlist">' + L66.signs.map(function (s) {
          return '<li class="word word--plain">' + km(KH.dotted(s.sign)) + '<span><span class="word__vi">' + esc(s.name) + '</span><br><span class="word__sub">' + rich(s.text) + '</span></span></li>';
        }).join('') + '</ul><div class="row"><a class="btn btn--line" href="#/bai/66">Học ở bài 66</a></div></div>';
    } else if (tab === 'chu-so') {
      legend = false;
      body = '<div class="stack"><p class="muted">Mười chữ số Khmer. Học cách viết ở phần Cách viết số của Chương V.</p>' +
        cells(KH.digits.map(function (d) { return { km: d.char, label: String(d.num), sub: d.read }; }), 'cgrid--digits') +
        '<div class="row"><a class="btn btn--line" href="#/bai/so">Học phần chữ số</a><a class="btn btn--line" href="#/tu-vung/thong-dung/so-dem">Xem số đếm</a></div></div>';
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
            (w ? '<br><span class="small">Có trong từ vựng bài ' + w.lesson + ': đọc là <span class="read">' + rd(w.read) + '</span>, nghĩa là ' + esc(w.vi) + '.</span>' : '') + '</p>';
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
        (legend ? '<div class="legend"><span><i class="dot dot--o"></i>Giọng O</span><span><i class="dot dot--oo"></i>Giọng Ô</span></div>' : '') + '</header>' + tabs + body + '</div>',
      mount: mount
    };
  };

  /* ================= Luyện tập ================= */
  V.practice = function (modeId, arg) {
    var mode = KH.practiceMode(modeId);
    var scope = KH.state().settings.scope || 'learned';
    var done = KH.doneCount();
    if (mode) {
      var g = mode.id === 'thong-dung' && KH.group(arg);
      var title = g ? 'Từ thông dụng: ' + g.title : mode.title;
      return {
        title: title,
        html: '<div class="stack-l"><header class="lhead"><a class="crumb" href="' + (g ? '#/tu-vung/thong-dung/' + g.id : '#/luyen-tap') + '">' + icon('left', 'icon--s') + (g ? 'Từ thông dụng' : 'Luyện tập') + '</a><h1>' + esc(title) + '</h1></header><div id="quiz"></div></div>',
        mount: function (root) {
          return KH.runQuiz(root.querySelector('#quiz'), function () { return KH.practiceQuiz(mode.id, scope, g ? g.id : null); }, {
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
        '<button data-scope="all" aria-pressed="' + (scope === 'all') + '">Tất cả các bài</button></div>' +
        (done === 0 ? '<p class="small muted" id="scope-note">Bạn chưa xong bài nào nên câu hỏi sẽ lấy từ tất cả các bài.</p>' : '') + '</div>' +
        KH.practiceGroups.map(function (grp, gi) {
          return '<section class="stack" aria-labelledby="pg-' + gi + '"><h2 id="pg-' + gi + '">' + esc(grp.title) + '</h2><ul class="modes">' + grp.modes.map(function (id) {
            var m = KH.practiceMode(id);
            return '<li><a class="mode" href="#/luyen-tap/' + m.id + '"><span class="mode__pic">' + km(m.pic) + '</span><span><h3>' + esc(m.title) + '</h3>' +
              '<span class="small muted">' + esc(m.text) + '</span></span>' + icon('right') + '</a></li>';
          }).join('') + '</ul></section>';
        }).join('') + '</div>',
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
  V.write = function (startText) {
    var groups = [
      { id: 'w-c', title: 'Phụ âm', items: KH.consonants.map(function (c) { return { text: c.char, label: c.char + ' ' + c.name, cls: 'is-' + KH.seriesKey(c.series) }; }) },
      { id: 'w-i', title: 'Nguyên âm độc lập', items: KH.independent.map(function (x) { return { text: x.char, label: x.char + ' đọc là ' + x.read, cls: '' }; }) },
      { id: 'w-d', title: 'Chữ số', items: KH.digits.map(function (d) { return { text: d.char, label: 'Chữ số ' + d.num, cls: '' }; }) }
    ];
    var start = startText && /[ក-៿]/.test(startText) ? startText : KH.consonants[0].char;
    var cur = { text: start };
    function infoFor(text) {
      var c = KH.cons(text), w = KH.word(text), cl = KH.cluster(text);
      var ind = KH.independent.filter(function (x) { return x.char === text; })[0];
      var dg = KH.digits.filter(function (x) { return x.char === text; })[0];
      if (c) return '<div class="row"><strong>Chữ ' + esc(c.name) + '</strong>' + KH.tag(c.series) + '</div>';
      if (cl) return '<div class="row"><strong>Chữ gởi chân, đọc là <span class="read">' + esc(cl.name) + '</span></strong>' + KH.tag(cl.series) + '</div>';
      if (ind) return '<p><strong>Nguyên âm độc lập</strong>, đọc là <span class="read">' + esc(ind.read) + '</span></p>';
      if (dg) return '<p><strong>Chữ số ' + dg.num + '</strong>, đọc là <span class="read">' + esc(dg.read) + '</span></p>';
      var x = w || KH.gloss(text);
      return x ? '<p><strong class="read" style="color:var(--ink)">' + rd(x.read) + '</strong>, nghĩa là ' + esc(x.vi) + '</p>' : '<p class="muted">Tô theo chữ mẫu.</p>';
    }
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
        groups.map(function (g) {
          return '<div class="picker"><h2 id="' + g.id + '">' + g.title + '</h2><div class="pick pick--grid" role="group" aria-labelledby="' + g.id + '">' + g.items.map(function (it) {
            return '<button class="' + it.cls + '" data-w="' + esc(it.text) + '" aria-label="' + esc(it.label) + '" aria-pressed="false">' + km(it.text) + '</button>';
          }).join('') + '</div></div>';
        }).join('') +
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
          info.innerHTML = infoFor(text);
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
            var pool = KH.words.filter(function (w) { return doneIds.indexOf(w.lesson) >= 0 && w.km.length <= 8; });
            if (pool.length < 5) pool = KH.words.filter(function (w) { return KH.lesson(w.lesson).chapter === 1; });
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
  var VOCAB_TABS = [['', 'Từ trong bài'], ['thong-dung', 'Thông dụng'], ['tu-dien', 'Từ điển']];
  function vocabTabs(cur) {
    return '<nav class="tabs" aria-label="Các phần từ vựng">' + VOCAB_TABS.map(function (t) {
      return '<a href="#/tu-vung' + (t[0] ? '/' + t[0] : '') + '"' + (t[0] === cur ? ' aria-current="page"' : '') + '>' + t[1] + '</a>';
    }).join('') + '</nav>';
  }
  function lessonVocab() {
    var lessonOpts = KH.chapters.filter(function (c) { return c.data && c.data.lessons; }).map(function (c) {
      return '<optgroup label="Chương ' + c.roman + '">' + KH.chapterLessons(c.id).filter(function (l) { return l.vocab; }).map(function (l) {
        return '<option value="' + l.id + '">' + esc(lessonTitle(l)) + '</option>';
      }).join('') + '</optgroup>';
    }).join('');
    return {
      html: '<p class="lede">' + KH.wordTotal + ' từ trong các bài của Chương I đến V. Tìm theo nghĩa tiếng Việt, cách đọc hoặc chữ Khmer, gõ không dấu cũng được.</p>' +
        '<div class="stack"><label class="search"><span class="vh">Tìm từ</span>' + icon('search') +
        '<input type="search" id="q" placeholder="Ví dụ: con ngựa, khe, ខែ" autocomplete="off" enterkeyhint="search"></label>' +
        '<div class="row"><label style="flex:1 1 220px;min-width:0"><span class="vh">Lọc theo bài</span><select class="select" id="lesson"><option value="">Tất cả các bài</option>' + lessonOpts + '</select></label>' +
        '<button class="chip" id="unknown" aria-pressed="false">Chỉ từ chưa thuộc</button>' +
        '<button class="btn btn--line btn--s" id="cards-btn" aria-pressed="false">' + icon('cards', 'icon--s') + '<span>Ôn bằng thẻ từ</span></button></div>' +
        '<p class="small muted" id="count" role="status"></p></div>' +
        '<div id="cards"></div><div id="list"></div>',
      mount: function (root) {
        var q = root.querySelector('#q'), sel = root.querySelector('#lesson'), unk = root.querySelector('#unknown');
        var list = root.querySelector('#list'), cards = root.querySelector('#cards'), count = root.querySelector('#count'), cbtn = root.querySelector('#cards-btn');
        var off = null, cardMode = false;
        var index = KH.words.map(function (w) { return { w: w, key: KH.fold(w.vi + ' ' + w.read) + ' ' + w.km }; });
        function current() {
          var term = KH.fold(q.value.trim()), lid = sel.value, only = unk.getAttribute('aria-pressed') === 'true';
          return index.filter(function (x) {
            return (!term || x.key.indexOf(term) >= 0) && (!lid || String(x.w.lesson) === lid) && (!only || !KH.isKnown(x.w.km));
          }).map(function (x) { return x.w; });
        }
        function countText(n) { return n ? 'Có ' + n + ' từ. Đã thuộc ' + KH.knownCount() + ' trên ' + KH.wordTotal + '.' : ''; }
        function draw() {
          var ws = current();
          count.textContent = countText(ws.length);
          if (off) { off(); off = null; }
          cards.innerHTML = '';
          if (!ws.length) {
            list.innerHTML = '<div class="empty"><h2>Không có từ nào khớp</h2><p class="muted">Thử gõ ngắn hơn, bỏ bớt bộ lọc, hoặc tìm trong từ điển Khmer-Việt.</p>' +
              '<div class="row" style="justify-content:center"><button class="btn btn--line" data-clearfilter>Xóa bộ lọc</button><a class="btn btn--line" href="#/tu-vung/tu-dien">Mở từ điển</a></div></div>';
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
        KH.bindKnown(list, function () { count.textContent = countText(current().length); });
        draw();
        return function () { if (off) off(); };
      }
    };
  }
  function commonVocab(gid) {
    var g = KH.group(gid) || KH.groups[0];
    var ws = KH.groupWords(g);
    var withNum = g.cols.indexOf('num') >= 0;
    var rows = '<ul class="wordlist">' + g.rows.map(function (r) {
      return '<li class="word word--plain">' + km(withNum ? r.num : r.km) + '<span>' +
        (withNum ? km(r.km, 'km--in') + ' ' : '') + '<span class="word__vi">' + esc(r.vi) + '</span><br><span class="word__sub read">' + rd(r.read) + '</span></span></li>';
    }).join('') + '</ul>';
    return {
      html: '<p class="lede">Những nhóm từ hay dùng hằng ngày ở Chương VI của sách.</p>' +
        '<nav class="chips" aria-label="Các nhóm từ">' + KH.groups.map(function (x) {
          return '<a class="chip" href="#/tu-vung/thong-dung/' + x.id + '"' + (x.id === g.id ? ' aria-current="page"' : '') + '>' + esc(x.title) + '</a>';
        }).join('') + '</nav>' +
        '<section class="stack" aria-labelledby="g-h"><div class="spread"><div><h2 id="g-h">' + esc(g.title) + '</h2><p class="small muted">' + g.rows.length + ' từ, theo sách trang ' + esc(pages(g.page)) + '</p></div></div>' +
        '<div class="row"><button class="btn btn--line btn--s" id="g-cards" aria-pressed="false">' + icon('cards', 'icon--s') + '<span>Ôn bằng thẻ từ</span></button>' +
        '<a class="btn btn--s" href="#/luyen-tap/thong-dung/' + g.id + '">' + icon('target', 'icon--s') + 'Kiểm tra nhóm này</a></div>' +
        (g.note ? note(g.note) : '') + '<div id="g-flash"></div><div id="g-list">' + rows + '</div></section>',
      mount: function (root) {
        var btn = root.querySelector('#g-cards'), flash = root.querySelector('#g-flash'), list = root.querySelector('#g-list'), off = null;
        btn.addEventListener('click', function () {
          var on = btn.getAttribute('aria-pressed') !== 'true';
          btn.setAttribute('aria-pressed', on);
          btn.querySelector('span').textContent = on ? 'Xem dạng danh sách' : 'Ôn bằng thẻ từ';
          if (off) { off(); off = null; }
          flash.innerHTML = '';
          list.hidden = on;
          if (on) off = KH.flashcards(flash, ws);
        });
        return function () { if (off) off(); };
      }
    };
  }
  function dictionary() {
    var letters = [];
    KH.dict.forEach(function (e) { if (letters.indexOf(e.letter) < 0) letters.push(e.letter); });
    var STEP_N = 120;
    return {
      html: '<p class="lede">' + KH.dict.length + ' mục từ Khmer-Việt dùng trong sách, xếp theo chữ cái đầu như ở cuối sách. Gõ để tìm theo nghĩa, cách đọc hoặc chữ Khmer.</p>' +
        '<div class="stack"><label class="search"><span class="vh">Tìm trong từ điển</span>' + icon('search') +
        '<input type="search" id="dq" placeholder="Ví dụ: nước, tức, ទឹក" autocomplete="off" enterkeyhint="search"></label>' +
        '<div class="picker"><h2 id="dl-h" class="small">Chữ cái đầu</h2><div class="pick" id="letters" role="group" aria-labelledby="dl-h">' + letters.map(function (x, i) {
          return '<button data-letter="' + esc(x) + '" aria-pressed="' + (i === 0) + '">' + km(x) + '</button>';
        }).join('') + '</div></div>' +
        '<p class="small muted" id="dcount" role="status"></p></div><div id="dlist"></div>' + checkList(D7check()),
      mount: function (root) {
        var q = root.querySelector('#dq'), list = root.querySelector('#dlist'), count = root.querySelector('#dcount');
        var letter = letters[0], limit = STEP_N;
        var index = KH.dict.map(function (e) { return { e: e, key: KH.fold(e.vi + ' ' + e.read) + ' ' + e.km }; });
        function draw() {
          var term = KH.fold(q.value.trim());
          var res = index.filter(function (x) { return term ? x.key.indexOf(term) >= 0 : x.e.letter === letter; }).map(function (x) { return x.e; });
          count.textContent = term ? (res.length ? 'Tìm thấy ' + res.length + ' mục từ.' : '') : 'Vần ' + letter + ': ' + res.length + ' mục từ.';
          if (!res.length) {
            list.innerHTML = '<div class="empty"><h2>Không có mục từ nào khớp</h2><p class="muted">Thử gõ ngắn hơn hoặc gõ không dấu.</p></div>';
            return;
          }
          list.innerHTML = '<ul class="wordlist">' + res.slice(0, limit).map(function (e) {
            return '<li class="word word--plain' + (e.sub ? ' is-sub' : '') + '">' + km(e.km) + '<span><span class="word__vi">' + esc(e.vi) + '</span><br>' +
              '<span class="word__sub"><span class="read">' + rd(e.read) + '</span>, trang ' + e.page + '</span></span></li>';
          }).join('') + '</ul>' +
            (res.length > limit ? '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn btn--line" data-more>Hiện thêm ' + Math.min(STEP_N, res.length - limit) + ' mục từ</button></div>' : '');
        }
        q.addEventListener('input', function () { limit = STEP_N; draw(); });
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-letter]');
          if (b) {
            letter = b.dataset.letter; limit = STEP_N; q.value = '';
            root.querySelectorAll('[data-letter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
            return draw();
          }
          if (e.target.closest('[data-more]')) { limit += STEP_N; draw(); }
        });
        draw();
      }
    };
  }
  function D7check() { return window.KHMER_DATA.chapter7 ? window.KHMER_DATA.chapter7.check : []; }
  V.vocab = function (sub, arg) {
    sub = sub === 'thong-dung' || sub === 'tu-dien' ? sub : '';
    var part = sub === 'thong-dung' ? commonVocab(arg) : sub === 'tu-dien' ? dictionary() : lessonVocab();
    var title = sub === 'thong-dung' ? 'Từ thông dụng' : sub === 'tu-dien' ? 'Từ điển Khmer-Việt' : 'Từ vựng';
    return {
      title: title,
      html: '<div class="stack-l"><header class="stack"><h1>Từ vựng</h1></header>' + vocabTabs(sub) + part.html + '</div>',
      mount: part.mount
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
        '<p>Bạn đã xong ' + KH.doneCount() + ' trên ' + KH.lessons.length + ' bài và thuộc ' + KH.knownCount() + ' trên ' + KH.wordTotal + ' từ.</p>' +
        '<div><button class="btn btn--line" data-reset>' + icon('trash', 'icon--s') + 'Xóa tiến độ học</button></div></section>' +
        '<section class="prose"><h2>Nội dung lấy từ đâu</h2>' +
        '<p>Bài học được biên soạn theo sách <em>' + esc(s.title) + '</em> của ' + esc(s.author) + ', ' + esc(s.publisher) + ', 2012. Thứ tự bài, từ vựng, câu tập đọc và cách ghi âm đọc đều theo sách.</p>' +
        '<p>Web có đủ bảy chương của sách: 72 bài đánh số cùng hai phần cách viết hoa và cách viết số ở năm chương đầu, các nhóm từ thông dụng của Chương VI và ' + KH.dict.length + ' mục từ Khmer-Việt của Chương VII.</p>' +
        '<p>Cách ghi âm đọc như <span class="read">co, kho, ây, ắs</span> là phiên âm kiểu tiếng Việt của sách, giúp người Việt đọc gần đúng. Phần gạch dưới là âm đọc hơi nhấn mạnh. Nó không thay được việc nghe người bản ngữ.</p>' +
        '<h2>Những điều cần biết</h2>' +
        '<p>Chữ Khmer trên web được nhập lại từ sách và đang chờ người thạo tiếng Khmer rà soát, nên có thể còn sót lỗi. Những chỗ sách in khác nhau được ghi ở mục Ghi chú về bản chép của từng bài.</p>' +
        '<p>Bảng ráp vần ghép âm đọc theo quy tắc của sách; những từ có trong phần từ vựng thì ghi đúng cách đọc của sách. Các câu tập đọc trong bài thường không có bản dịch vì sách không dịch.</p>' +
        '<p>Web chưa có âm thanh phát âm.</p></section></div>',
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
