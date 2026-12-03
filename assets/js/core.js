/* Học chữ Khmer — dữ liệu, tiến độ học và bộ sinh câu hỏi. */
(function () {
  'use strict';
  var D = window.KHMER_DATA;
  var KH = (window.KH = {});

  /* ---------- Tiện ích ---------- */
  KH.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  KH.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  KH.sample = function (arr, n) { return KH.shuffle(arr).slice(0, n); };
  /* Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu. */
  KH.fold = function (s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  };
  KH.today = function () {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  /* ---------- Dữ liệu ---------- */
  var A = D.alphabet, CH = D.chapter1;
  KH.book = D.book;
  KH.consonants = A.consonants;
  KH.vowels = A.vowels;
  KH.extra = A.supplementary_consonants.map(function (x) {
    return { char: x.to, name: x.name, base: x.from, series: /ô$/i.test(x.name) ? 'ô' : 'o', extra: true };
  });
  KH.lessons = CH.lessons;
  KH.chapterTitle = CH.title;

  var cByChar = {};
  KH.consonants.concat(KH.extra).forEach(function (c) { cByChar[c.char] = c; });
  var vBySign = {};
  KH.vowels.forEach(function (v) { vBySign[v.sign] = v; });
  KH.cons = function (ch) { return cByChar[ch]; };
  KH.vowel = function (sign) { return vBySign[sign]; };

  KH.words = [];
  KH.lessons.forEach(function (l) {
    (l.vocab || []).forEach(function (w) { KH.words.push(Object.assign({ lesson: l.id }, w)); });
  });
  var wByKm = {};
  KH.words.forEach(function (w) { if (!wByKm[w.km]) wByKm[w.km] = w; });
  KH.word = function (km) { return wByKm[km]; };
  KH.lesson = function (id) { return KH.lessons[id - 1]; };

  KH.seriesLabel = function (s) { return s === 'o' ? 'Giọng O' : 'Giọng Ô'; };
  /* Dùng giữa câu: "giọng O", "giọng Ô". */
  KH.seriesName = function (s) { return s === 'o' ? 'giọng O' : 'giọng Ô'; };
  /* Thoát HTML rồi bọc các đoạn chữ Khmer lẫn trong câu tiếng Việt, để chúng dùng đúng phông và đủ lớn. */
  KH.rich = function (text) {
    return KH.esc(text).replace(/[\u1780-\u17FF]+/g, function (m) { return '<span class="km km--in" lang="km">' + m + '</span>'; });
  };
  KH.seriesKey = function (s) { return s === 'o' ? 'o' : 'oo'; };

  /* Âm đầu của phụ âm theo cách ghi của sách: Co -> c, Chhô -> chh, O -> (không có). */
  KH.onset = function (c) {
    var n = c.name.toLowerCase();
    return n.length === 1 ? '' : n.slice(0, -1);
  };
  KH.vread = function (v, series) { return series === 'o' ? v.reading_o : v.reading_oo; };
  /* Sách viết "kê", "ke" thay cho "cê", "ce" theo chính tả tiếng Việt. */
  KH.spell = function (on, r) {
    return on === 'c' && /^[eêéèẻẽẹếềểễệiíìỉĩị]/.test(r) ? 'k' + r : on + r;
  };
  KH.combine = function (c, v) {
    return { km: c.char + v.sign, read: KH.spell(KH.onset(c), KH.vread(v, c.series)) };
  };

  /* Bốn chặng của Chương I. */
  KH.stages = [
    { key: 'o', series: 'o', from: 1, to: 9, title: 'Phụ âm giọng O', blurb: '14 phụ âm đầu tiên và cách ráp với nguyên âm.' },
    { key: 'oo', series: 'ô', from: 10, to: 19, title: 'Phụ âm giọng Ô', blurb: '16 phụ âm làm nguyên âm đổi cách đọc.' },
    { key: 'on', series: null, from: 20, to: 21, title: 'Ôn cả bảng chữ', blurb: '33 phụ âm và 24 nguyên âm với hai giọng đọc.' },
    { key: 'bs', series: null, from: 22, to: 25, title: 'Phụ âm bổ sung', blurb: 'Hai dấu đổi giọng và cách viết đi kèm.' }
  ];

  KH.lessonName = function (l) {
    if (l.type === 'new') return l.consonants.map(function (c) { return c.name; }).join(' và ');
    return l.title;
  };
  KH.lessonGlyphs = function (l) {
    if (l.consonants) return l.consonants.map(function (c) { return c.char; });
    if (l.converted) return l.converted.slice(0, 2).map(function (c) { return c.to; });
    return [];
  };
  KH.lessonSeries = function (l) {
    return l.type === 'new' ? cByChar[l.consonants[0].char].series : null;
  };
  KH.lessonSummary = function (l) {
    var parts = [];
    if (l.type === 'new') parts.push('2 phụ âm', l.vowels.length + ' nguyên âm');
    if (l.vocab) parts.push(l.vocab.length + ' từ');
    if (l.sentences) parts.push(l.sentences.length + ' câu có nghĩa');
    if (l.type === 'review') parts.push('ôn tập và kiểm tra');
    return parts.join(', ');
  };
  KH.lessonSteps = function (l) {
    switch (l.type) {
      case 'new': return [['chu', 'Chữ mới'], ['rap', 'Ráp vần'], ['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']];
      case 'new-rule': return [['quytac', 'Quy tắc'], ['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']];
      case 'review': return [['on', 'Ôn tập'], ['kt', 'Kiểm tra']];
      default: return [['cau', 'Tập đọc'], ['kt', 'Kiểm tra']];
    }
  };
  /* Tách phần tập đọc thành danh sách từ (trước dấu ។ đầu tiên) và các câu luyện đọc. */
  KH.splitReading = function (text) {
    var i = text.indexOf('។');
    var head = text.slice(0, i).trim().split(/\s+/);
    var rest = text.slice(i + 1).trim();
    var sentences = (rest.match(/[^។?]+[។?]/g) || []).map(function (s) { return s.trim(); });
    return { words: head, sentences: sentences };
  };

  /* ---------- Tiến độ (lưu trên trình duyệt) ---------- */
  var KEY = 'hocChuKhmerV2';
  var blank = function () {
    return { v: 2, lessons: {}, known: {}, stats: {}, streak: 0, lastDay: null, settings: { theme: 'auto', guide: true } };
  };
  var st = blank();
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var p = JSON.parse(raw);
      st = Object.assign(blank(), p);
      st.settings = Object.assign(blank().settings, p.settings || {});
    }
  } catch (e) { /* không đọc được thì dùng tiến độ trống */ }
  var listeners = [];
  KH.state = function () { return st; };
  KH.onChange = function (fn) { listeners.push(fn); };
  KH.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* hết chỗ lưu: vẫn học tiếp được */ }
    listeners.forEach(function (fn) { fn(st); });
  };
  /* Ghi nhận hôm nay có học, cập nhật chuỗi ngày liên tiếp. */
  KH.touchDay = function () {
    var t = KH.today();
    if (st.lastDay === t) return;
    if (st.lastDay) {
      var diff = Math.round((new Date(t + 'T00:00:00') - new Date(st.lastDay + 'T00:00:00')) / 86400000);
      st.streak = diff === 1 ? (st.streak || 0) + 1 : 1;
    } else st.streak = 1;
    st.lastDay = t;
  };
  KH.streak = function () {
    if (!st.lastDay) return 0;
    var diff = Math.round((new Date(KH.today() + 'T00:00:00') - new Date(st.lastDay + 'T00:00:00')) / 86400000);
    return diff <= 1 ? st.streak || 0 : 0;
  };
  KH.lessonState = function (id) { return st.lessons[id] || {}; };
  KH.seeStep = function (id, i) {
    var ls = (st.lessons[id] = st.lessons[id] || {});
    if (!(ls.step >= i)) { ls.step = i; KH.touchDay(); KH.save(); }
  };
  KH.completeLesson = function (id, score) {
    var ls = (st.lessons[id] = st.lessons[id] || {});
    ls.best = Math.max(ls.best || 0, score);
    if (score >= 70) ls.done = true;
    KH.touchDay(); KH.save();
    return ls;
  };
  KH.doneCount = function () {
    return KH.lessons.filter(function (l) { return KH.lessonState(l.id).done; }).length;
  };
  KH.nextLesson = function () {
    for (var i = 0; i < KH.lessons.length; i++) if (!KH.lessonState(KH.lessons[i].id).done) return KH.lessons[i];
    return null;
  };
  KH.isKnown = function (km) { return !!st.known[km]; };
  KH.setKnown = function (km, on) {
    if (on) st.known[km] = 1; else delete st.known[km];
    KH.touchDay(); KH.save();
  };
  KH.knownCount = function () {
    return KH.words.filter(function (w) { return st.known[w.km]; }).length;
  };
  KH.record = function (key, ok) {
    if (!key) return;
    var s = (st.stats[key] = st.stats[key] || [0, 0]);
    s[ok ? 0 : 1]++;
  };
  KH.reset = function () { st = blank(); KH.save(); };
  KH.setSetting = function (k, v) { st.settings[k] = v; KH.save(); };

  /* ---------- Bộ sinh câu hỏi ---------- */
  /* Lấy n lựa chọn sai, khác nhau theo keyFn và khác đáp án. */
  function distract(pools, n, keyFn, answerKey) {
    var seen = {}; seen[answerKey] = 1;
    var out = [];
    for (var p = 0; p < pools.length && out.length < n; p++) {
      var cand = KH.shuffle(pools[p]);
      for (var i = 0; i < cand.length && out.length < n; i++) {
        var k = keyFn(cand[i]);
        if (k == null || seen[k]) continue;
        seen[k] = 1; out.push(cand[i]);
      }
    }
    return out;
  }
  function build(q, right, wrongs) {
    q.options = KH.shuffle([Object.assign({ ok: true }, right)].concat(wrongs));
    return q;
  }
  var Q = (KH.Q = {});
  Q.wordMeaning = function (w, pool) {
    var d = distract([pool, KH.words], 3, function (x) { return x.vi; }, w.vi);
    return build({ key: 'w:' + w.km, prompt: { km: w.km }, ask: 'Từ này nghĩa là gì?',
      explain: { km: w.km, text: 'đọc là ' + w.read + ', nghĩa là ' + w.vi + '.' } },
      { t: 'text', v: w.vi }, d.map(function (x) { return { t: 'text', v: x.vi }; }));
  };
  Q.wordReading = function (w, pool) {
    var d = distract([pool, KH.words], 3, function (x) { return x.read; }, w.read);
    return build({ key: 'r:' + w.km, prompt: { km: w.km }, ask: 'Từ này đọc thế nào?',
      explain: { km: w.km, text: 'đọc là ' + w.read + ', nghĩa là ' + w.vi + '.' } },
      { t: 'read', v: w.read }, d.map(function (x) { return { t: 'read', v: x.read }; }));
  };
  Q.meaningWord = function (w, pool) {
    var ok = function (x) { return x.vi === w.vi ? null : x.km; };
    var d = distract([pool, KH.words], 3, ok, w.km);
    return build({ key: 'w:' + w.km, prompt: { text: w.vi, sub: 'Nghĩa tiếng Việt' }, ask: 'Từ Khmer nào có nghĩa này?',
      explain: { km: w.km, text: 'đọc là ' + w.read + ', nghĩa là ' + w.vi + '.' } },
      { t: 'km', v: w.km }, d.map(function (x) { return { t: 'km', v: x.km }; }));
  };
  Q.consName = function (c, pool) {
    var d = distract([pool, KH.consonants], 3, function (x) { return x.name; }, c.name);
    return build({ key: 'c:' + c.char, prompt: { km: c.char }, ask: 'Chữ này tên là gì?',
      explain: { km: c.char, text: 'là chữ ' + c.name + ', thuộc ' + KH.seriesName(c.series) + '.' } },
      { t: 'text', v: c.name }, d.map(function (x) { return { t: 'text', v: x.name }; }));
  };
  Q.nameCons = function (c, pool) {
    var ok = function (x) { return x.name === c.name ? null : x.char; };
    var d = distract([pool, KH.consonants], 3, ok, c.char);
    return build({ key: 'c:' + c.char, prompt: { text: c.name, sub: 'Tên chữ' }, ask: 'Chữ nào tên là ' + c.name + '?',
      explain: { km: c.char, text: 'là chữ ' + c.name + '.' } },
      { t: 'km', v: c.char }, d.map(function (x) { return { t: 'km', v: x.char }; }));
  };
  Q.consSeries = function (c) {
    var q = { key: 's:' + c.char, prompt: { km: c.char, sub: 'Chữ ' + c.name }, ask: 'Chữ này thuộc giọng nào?',
      explain: { km: c.char, text: '(' + c.name + ') thuộc ' + KH.seriesName(c.series) + '.' } };
    q.options = [{ t: 'text', v: 'Giọng O', ok: c.series === 'o' }, { t: 'text', v: 'Giọng Ô', ok: c.series === 'ô' }];
    return q;
  };
  Q.vowelReading = function (v, series) {
    var right = KH.vread(v, series);
    var other = KH.vread(v, series === 'o' ? 'ô' : 'o');
    var all = [];
    KH.vowels.forEach(function (x) { all.push({ r: x.reading_o }, { r: x.reading_oo }); });
    var first = other !== right ? [{ r: other }] : [];
    var d = distract([first, all], 3, function (x) { return x.r; }, right);
    return build({ key: 'v:' + v.sign + ':' + series, prompt: { km: v.sign, sub: 'Đi với phụ âm ' + KH.seriesName(series) },
      ask: 'Nguyên âm này đọc thế nào?',
      explain: { km: v.sign, text: 'đọc là ' + v.reading_o + ' với giọng O, đọc là ' + v.reading_oo + ' với giọng Ô.' } },
      { t: 'read', v: right }, d.map(function (x) { return { t: 'read', v: x.r }; }));
  };
  Q.syllable = function (c, v, vpool) {
    var s = KH.combine(c, v);
    var on = KH.onset(c);
    var cand = [];
    var other = KH.vread(v, c.series === 'o' ? 'ô' : 'o');
    cand.push({ r: KH.spell(on, other) });
    (vpool || KH.vowels).forEach(function (x) { cand.push({ r: KH.spell(on, KH.vread(x, c.series)) }); });
    var wide = KH.vowels.map(function (x) { return { r: KH.spell(on, KH.vread(x, c.series)) }; });
    var d = distract([cand.slice(0, 1), cand.slice(1), wide], 3, function (x) { return x.r; }, s.read);
    return build({ key: 'y:' + s.km, prompt: { km: s.km, sub: c.name + ' ráp với nguyên âm' }, ask: 'Vần này đọc thế nào?',
      explain: { km: s.km, text: 'đọc là ' + s.read + ': ' + c.name + ' thuộc ' + KH.seriesName(c.series) +
        ' nên nguyên âm đọc là ' + KH.vread(v, c.series) + '.' } },
      { t: 'read', v: s.read }, d.map(function (x) { return { t: 'read', v: x.r }; }));
  };
  Q.sentence = function (s, pool) {
    var d = distract([pool], 3, function (x) { return x.vi; }, s.vi);
    return build({ key: null, prompt: { km: s.km, long: true }, ask: 'Câu này nghĩa là gì?',
      explain: { km: s.km, text: s.vi } },
      { t: 'text', v: s.vi }, d.map(function (x) { return { t: 'text', v: x.vi }; }));
  };

  function wordsOf(from, to) {
    return KH.words.filter(function (w) { return w.lesson >= from && w.lesson <= to; });
  }
  /* Bài kiểm tra cuối mỗi bài, sinh từ dữ liệu của chính bài đó. */
  KH.lessonQuiz = function (l) {
    var qs = [], pool = wordsOf(1, l.id), i;
    if (l.type === 'new') {
      var cs = l.consonants.map(function (c) { return cByChar[c.char]; });
      var vs = l.vowels.map(function (v) { return vBySign[v.sign]; });
      var learned = KH.consonants.filter(function (c) { return c.first_lesson && c.first_lesson <= l.id; });
      qs.push(Q.consName(cs[0], learned), Q.nameCons(cs[1], learned));
      KH.sample(vs, 2).forEach(function (v) { qs.push(Q.vowelReading(v, cs[0].series)); });
      var pairs = [];
      cs.forEach(function (c) { vs.forEach(function (v) { pairs.push([c, v]); }); });
      KH.sample(pairs, 2).forEach(function (pv) { qs.push(Q.syllable(pv[0], pv[1], vs)); });
      var ws = KH.sample(wordsOf(l.id, l.id), 4);
      qs.push(Q.wordMeaning(ws[0], pool), Q.wordMeaning(ws[1], pool), Q.wordReading(ws[2], pool), Q.meaningWord(ws[3], pool));
    } else if (l.type === 'new-rule') {
      KH.sample(KH.extra, 2).forEach(function (c) { qs.push(Q.consName(c, KH.extra)); });
      var wr = KH.sample(wordsOf(l.id, l.id), 6);
      wr.forEach(function (w, k) {
        qs.push(k < 3 ? Q.wordMeaning(w, pool) : k < 5 ? Q.wordReading(w, pool) : Q.meaningWord(w, pool));
      });
    } else if (l.type === 'review') {
      var rc = (l.review_consonants || []).map(function (ch) { return cByChar[ch]; });
      var ser = l.review_vowel_series;
      if (ser === 'both') {
        var differ = KH.vowels.filter(function (v) { return v.reading_o !== v.reading_oo; });
        KH.sample(differ, 10).forEach(function (v, k) { qs.push(Q.vowelReading(v, k % 2 ? 'ô' : 'o')); });
      } else if (ser) {
        KH.sample(rc, 4).forEach(function (c, k) { qs.push(k % 2 ? Q.nameCons(c, rc) : Q.consName(c, rc)); });
        KH.sample(KH.vowels, 4).forEach(function (v) { qs.push(Q.vowelReading(v, ser)); });
        var range = ser === 'o' ? wordsOf(1, 7) : wordsOf(10, 17);
        KH.sample(range, 2).forEach(function (w) { qs.push(Q.wordMeaning(w, range)); });
      } else {
        KH.sample(rc, 6).forEach(function (c, k) { qs.push(k % 2 ? Q.nameCons(c, rc) : Q.consName(c, rc)); });
        KH.sample(rc, 4).forEach(function (c) { qs.push(Q.consSeries(c)); });
      }
    } else {
      KH.sample(l.sentences, 6).forEach(function (s) { qs.push(Q.sentence(s, l.sentences)); });
      var rr = l.id === 9 ? wordsOf(1, 7) : l.id === 19 ? wordsOf(10, 17) : wordsOf(22, 24);
      KH.sample(rr, 4).forEach(function (w, k) { qs.push(k % 2 ? Q.wordReading(w, rr) : Q.wordMeaning(w, rr)); });
    }
    return KH.shuffle(qs);
  };

  /* Chọn có trọng số: mục hay sai được hỏi nhiều hơn. */
  function weighted(items, keyFn, n) {
    var bag = items.map(function (it) {
      var s = st.stats[keyFn(it)] || [0, 0];
      return { it: it, w: Math.max(0.3, 1 + 2 * s[1] - 0.5 * s[0]) * Math.random() };
    });
    bag.sort(function (a, b) { return b.w - a.w; });
    return bag.slice(0, n).map(function (b) { return b.it; });
  }
  KH.practiceModes = [
    { id: 'chu', title: 'Nhận mặt phụ âm', text: 'Nhìn chữ gọi tên, đọc tên chọn chữ.', pic: 'ក' },
    { id: 'giong', title: 'Giọng O hay giọng Ô', text: 'Xếp từng phụ âm vào đúng giọng.', pic: 'គ' },
    { id: 'nguyen-am', title: 'Đọc nguyên âm', text: 'Một nguyên âm, hai cách đọc theo giọng.', pic: 'ា' },
    { id: 'ghep', title: 'Ghép vần', text: 'Đọc vần ghép từ phụ âm và nguyên âm.', pic: 'កា' },
    { id: 'nghia', title: 'Nghĩa của từ', text: 'Từ Khmer sang nghĩa tiếng Việt và ngược lại.', pic: 'ខែ' },
    { id: 'doc', title: 'Đọc từ', text: 'Nhìn từ Khmer, chọn cách đọc.', pic: 'ចៅ' }
  ];
  /* scope: 'learned' = chỉ các bài đã xong, 'all' = cả Chương I. */
  KH.practiceQuiz = function (mode, scope) {
    var doneIds = KH.lessons.filter(function (l) { return KH.lessonState(l.id).done; }).map(function (l) { return l.id; });
    var limit = scope === 'learned' && doneIds.length;
    var cs = KH.consonants.filter(function (c) { return !limit || (c.first_lesson && doneIds.indexOf(c.first_lesson) >= 0); });
    var ws = KH.words.filter(function (w) { return !limit || doneIds.indexOf(w.lesson) >= 0; });
    if (cs.length < 4) cs = KH.consonants;
    if (ws.length < 6) ws = KH.words;
    var qs = [], N = 10;
    if (mode === 'chu') {
      weighted(cs, function (c) { return 'c:' + c.char; }, N).forEach(function (c, k) { qs.push(k % 2 ? Q.nameCons(c, cs) : Q.consName(c, cs)); });
    } else if (mode === 'giong') {
      weighted(cs, function (c) { return 's:' + c.char; }, N).forEach(function (c) { qs.push(Q.consSeries(c)); });
    } else if (mode === 'nguyen-am') {
      var vv = [];
      KH.vowels.forEach(function (v) { vv.push([v, 'o'], [v, 'ô']); });
      weighted(vv, function (x) { return 'v:' + x[0].sign + ':' + x[1]; }, N).forEach(function (x) { qs.push(Q.vowelReading(x[0], x[1])); });
    } else if (mode === 'ghep') {
      for (var i = 0; i < N; i++) {
        var c = cs[Math.floor(Math.random() * cs.length)], v = KH.vowels[Math.floor(Math.random() * KH.vowels.length)];
        qs.push(Q.syllable(c, v));
      }
    } else if (mode === 'nghia') {
      weighted(ws, function (w) { return 'w:' + w.km; }, N).forEach(function (w, k) { qs.push(k % 3 === 2 ? Q.meaningWord(w, ws) : Q.wordMeaning(w, ws)); });
    } else {
      weighted(ws, function (w) { return 'r:' + w.km; }, N).forEach(function (w) { qs.push(Q.wordReading(w, ws)); });
    }
    return qs;
  };
})();
