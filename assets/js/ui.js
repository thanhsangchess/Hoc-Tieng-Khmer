/* Học chữ Khmer — biểu tượng và các thành phần dùng chung: câu hỏi, thẻ từ, danh sách từ. */
(function () {
  'use strict';
  var KH = window.KH, esc = KH.esc;

  var ICONS = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
    pen: '<path d="M4 20l1-4.2L16.3 4.5a2.1 2.1 0 0 1 3 3L8 18.9z"/><path d="M14 7l3 3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1 2.5 2 3 0-3 .2-5.6 1-8.5z"/>',
    sliders: '<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',
    undo: '<path d="M4 9h10a5 5 0 0 1 0 10H8"/><path d="M8 5L4 9l4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.3"/>',
    again: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    cards: '<rect x="3.5" y="7" width="13" height="13" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V16"/>'
  };
  KH.icon = function (name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
  };
  var icon = KH.icon;

  KH.toast = function (msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(KH._toast);
    KH._toast = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  };

  KH.tag = function (series) {
    var k = KH.seriesKey(series);
    return '<span class="tag tag--' + k + '"><i class="dot dot--' + k + '"></i>' + KH.seriesLabel(series) + '</span>';
  };

  /* ---------- Bộ câu hỏi ----------
     opts: { title, onDone(score, total), doneLabel, doneHref, intro } */
  KH.runQuiz = function (root, makeQuestions, opts) {
    var qs, i, right, missed, answered;
    function start() { qs = makeQuestions(); i = 0; right = 0; missed = []; answered = false; draw(); }
    function optHtml(o, k) {
      var body = o.t === 'km' ? '<span class="km" lang="km">' + esc(o.v) + '</span>'
        : o.t === 'read' ? '<span class="read" style="color:inherit">' + KH.rd(o.v) + '</span>' : '<span>' + esc(o.v) + '</span>';
      return '<button class="option" data-k="' + k + '"><span class="option__key" aria-hidden="true">' + (k + 1) + '</span>' + body +
        '<span class="option__mark"></span></button>';
    }
    function draw() {
      var q = qs[i], p = q.prompt;
      var prompt = p.km
        ? '<div class="km' + (p.long ? ' is-long' : '') + '" lang="km">' + esc(p.km) + '</div>'
        : '<div class="big">' + esc(p.text) + '</div>';
      root.innerHTML =
        '<div class="quiz">' +
        '<div class="quiz__top"><div class="spread small muted"><span>Câu ' + (i + 1) + ' trên ' + qs.length + '</span><span>Đúng ' + right + '</span></div>' +
        '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + i + '" aria-label="Tiến độ bài kiểm tra"><i style="width:' + (i / qs.length * 100) + '%"></i></div></div>' +
        '<div class="quiz__prompt">' + prompt + (p.sub ? '<div class="muted small">' + esc(p.sub) + '</div>' : '') + '</div>' +
        '<h2 class="quiz__q" id="quiz-q" tabindex="-1">' + KH.rich(q.ask) + '</h2>' +
        '<div class="options' + (q.options.length === 2 || q.options[0].t === 'km' || q.options[0].t === 'read' ? ' options--2' : '') + '" role="group" aria-labelledby="quiz-q">' +
        q.options.map(optHtml).join('') + '</div>' +
        '<div id="quiz-fb" aria-live="polite"></div>' +
        '</div>';
      answered = false;
    }
    function answer(k) {
      if (answered) return;
      answered = true;
      var q = qs[i], o = q.options[k], ok = !!o.ok;
      KH.record(q.key, ok);
      if (ok) right++; else missed.push(q);
      var btns = root.querySelectorAll('.option');
      btns.forEach(function (b, idx) {
        b.disabled = true;
        if (q.options[idx].ok) { b.classList.add('is-right'); b.querySelector('.option__mark').innerHTML = icon('check'); }
        else if (idx === k) { b.classList.add('is-wrong'); b.querySelector('.option__mark').innerHTML = icon('x'); }
      });
      var ex = q.explain;
      var last = i === qs.length - 1;
      root.querySelector('#quiz-fb').innerHTML =
        '<div class="stack"><div class="feedback feedback--' + (ok ? 'ok' : 'bad') + '">' + icon(ok ? 'check' : 'x') +
        '<div><strong>' + (ok ? 'Đúng rồi.' : 'Chưa đúng.') + '</strong> ' +
        (ex.km ? '<span class="km" lang="km">' + esc(ex.km) + '</span> ' : '') + KH.rich(ex.text) + '</div></div>' +
        '<button class="btn btn--wide" data-next>' + (last ? 'Xem kết quả' : 'Câu tiếp theo') + '</button></div>';
      root.querySelector('[data-next]').focus();
    }
    function next() {
      if (i < qs.length - 1) { i++; draw(); root.querySelector('#quiz-q').focus({ preventScroll: true }); return; }
      finish();
    }
    function finish() {
      var total = qs.length, score = Math.round(right / total * 100), pass = score >= 70;
      var info = opts.onDone ? opts.onDone(score, right, total) || {} : {};
      var miss = missed.length
        ? '<div class="missed stack"><h3>Những câu cần xem lại</h3><ul class="wordlist">' + missed.map(function (q) {
            var ex = q.explain;
            return '<li class="word" style="grid-template-columns:1fr"><div>' + (ex.km ? '<span class="km" lang="km">' + esc(ex.km) + '</span> ' : '') +
              '<span class="word__sub">' + KH.rich(ex.text) + '</span></div></li>';
          }).join('') + '</ul></div>'
        : '';
      root.innerHTML =
        '<div class="quiz"><div class="sheet result">' +
        '<div class="result__score" style="color:var(' + (pass ? '--ok' : '--ink') + ')">' + right + '/' + total + '</div>' +
        '<h2 tabindex="-1" id="quiz-result">' + esc(info.title || (pass ? 'Bạn đã qua bài kiểm tra' : 'Chưa đạt, thử lại nhé')) + '</h2>' +
        '<p class="muted">' + esc(info.text || (pass ? 'Trả lời đúng từ 70% là đạt.' : 'Cần đúng ít nhất 70% để hoàn thành.')) + '</p>' +
        '<div class="row" style="justify-content:center">' +
        (info.href ? '<a class="btn" href="' + info.href + '">' + esc(info.label) + '</a>' : '') +
        '<button class="btn ' + (info.href ? 'btn--line' : '') + '" data-again>' + icon('again', 'icon--s') + 'Làm lại</button>' +
        '</div>' + miss + '</div></div>';
      root.querySelector('#quiz-result').focus({ preventScroll: true });
      KH.save();
    }
    function onClick(e) {
      var b = e.target.closest('.option');
      if (b && root.contains(b)) return answer(+b.dataset.k);
      if (e.target.closest('[data-next]')) return next();
      if (e.target.closest('[data-again]')) return start();
    }
    function onKey(e) {
      if (!root.isConnected || e.altKey || e.ctrlKey || e.metaKey) return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      var n = parseInt(e.key, 10);
      if (!answered && n >= 1 && qs[i] && n <= qs[i].options.length && root.querySelector('.option')) { e.preventDefault(); answer(n - 1); }
    }
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    start();
    return function cleanup() { root.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  };

  /* ---------- Thẻ từ ---------- */
  KH.flashcards = function (root, words) {
    var i = 0, flipped = false;
    function draw(focus) {
      var w = words[i], known = KH.isKnown(w.km);
      root.innerHTML =
        '<div class="cardwrap">' +
        '<button class="flash' + (flipped ? ' is-flipped' : '') + '" data-flip>' +
        '<span class="flash__in">' +
        '<span class="flash__face flash__face--front"' + (flipped ? ' aria-hidden="true"' : '') + '><span class="km" lang="km">' + esc(w.km) + '</span><span class="flash__hint">Chạm để lật thẻ</span></span>' +
        '<span class="flash__face flash__face--back"' + (flipped ? '' : ' aria-hidden="true"') + '><span class="flash__read">' + KH.rd(w.read) + '</span><span class="flash__vi">' + esc(w.vi) + '</span>' +
        (w.note ? '<span class="small muted">' + KH.rich(w.note) + '</span>' : '') + '</span>' +
        '</span></button>' +
        '<div class="cardnav">' +
        '<button class="btn btn--line btn--s" data-prev ' + (i === 0 ? 'disabled' : '') + ' aria-label="Thẻ trước">' + icon('left', 'icon--s') + '</button>' +
        '<span class="cardnav__pos" aria-live="polite">' + (i + 1) + ' / ' + words.length + '</span>' +
        '<button class="btn btn--line btn--s" data-nextcard ' + (i === words.length - 1 ? 'disabled' : '') + ' aria-label="Thẻ sau">' + icon('right', 'icon--s') + '</button>' +
        '<button class="chip" data-known aria-pressed="' + known + '">' + icon('done', 'icon--s') + (known ? 'Đã thuộc' : 'Đánh dấu đã thuộc') + '</button>' +
        '</div></div>';
      if (focus) { var el = root.querySelector(focus); if (el) el.focus({ preventScroll: true }); }
    }
    function onClick(e) {
      if (e.target.closest('[data-flip]')) { flipped = !flipped; return draw('[data-flip]'); }
      if (e.target.closest('[data-prev]') && i > 0) { i--; flipped = false; return draw(i === 0 ? '[data-nextcard]' : '[data-prev]'); }
      if (e.target.closest('[data-nextcard]') && i < words.length - 1) { i++; flipped = false; return draw(i === words.length - 1 ? '[data-prev]' : '[data-nextcard]'); }
      if (e.target.closest('[data-known]')) { KH.setKnown(words[i].km, !KH.isKnown(words[i].km)); return draw('[data-known]'); }
    }
    root.addEventListener('click', onClick);
    draw();
    return function () { root.removeEventListener('click', onClick); };
  };

  /* ---------- Danh sách từ ---------- */
  KH.wordRows = function (words, showLesson) {
    return words.map(function (w) {
      var known = KH.isKnown(w.km);
      return '<li class="word"><span class="km" lang="km">' + esc(w.km) + '</span>' +
        '<span><span class="word__vi">' + esc(w.vi) + '</span><br><span class="word__sub"><span class="read">' + KH.rd(w.read) + '</span>' +
        (w.note ? ', ' + KH.rich(w.note) : '') + (showLesson ? ', <a href="#/bai/' + w.lesson + '">Bài ' + w.lesson + '</a>' : '') + '</span></span>' +
        '<button class="starbtn" data-known-km="' + esc(w.km) + '" aria-pressed="' + known + '" aria-label="' + (known ? 'Bỏ đánh dấu đã thuộc từ ' : 'Đánh dấu đã thuộc từ ') + esc(w.read.replace(/_/g, '')) + '">' + icon('done') + '</button></li>';
    }).join('');
  };
  KH.bindKnown = function (root, after) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-known-km]');
      if (!b) return;
      var km = b.dataset.knownKm, on = !KH.isKnown(km);
      KH.setKnown(km, on);
      b.setAttribute('aria-pressed', on);
      if (after) after();
    });
  };
})();
