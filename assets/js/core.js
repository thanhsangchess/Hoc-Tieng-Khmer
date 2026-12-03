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
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/_/g, '');
  };
  KH.today = function () {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  /* Dấu và chân chữ đứng một mình: phông tự vẽ vòng chấm làm chỗ cho chữ đứng trên, nên để nguyên. */
  KH.dotted = function (s) { return s; };

  /* ---------- Dữ liệu ---------- */
  var A = D.alphabet;
  KH.book = D.book;
  KH.consonants = A.consonants;
  KH.vowels = A.vowels;
  KH.extra = A.supplementary_consonants.map(function (x) {
    return { char: x.to, name: x.name, base: x.from, series: /ô$/i.test(x.name) ? 'ô' : 'o', extra: true };
  });

  var cByChar = {};
  KH.consonants.concat(KH.extra).forEach(function (c) { cByChar[c.char] = c; });
  var vBySign = {};
  KH.vowels.forEach(function (v) { vBySign[v.sign] = v; });
  KH.cons = function (ch) { return cByChar[ch]; };
  KH.vowel = function (sign) { return vBySign[sign]; };

  /* Các chương có bài học (I đến V) nối thành một lộ trình. */
  KH.chapters = KH.book.chapters.map(function (c) { return Object.assign({ data: D['chapter' + c.id] || null }, c); });
  KH.chapter = function (n) { return KH.chapters[n - 1]; };
  KH.lessons = [];
  KH.chapters.forEach(function (c) {
    if (c.data && c.data.lessons) c.data.lessons.forEach(function (l) { l.chapter = c.id; KH.lessons.push(l); });
  });
  var lById = {};
  KH.lessons.forEach(function (l, i) { l.idx = i; lById[String(l.id)] = l; });
  KH.lesson = function (id) { return lById[String(id)]; };
  KH.nextOf = function (l) { return KH.lessons[l.idx + 1] || null; };
  KH.chapterLessons = function (n) { return KH.lessons.filter(function (l) { return l.chapter === n; }); };
  KH.numbered = function (l) { return typeof l.id === 'number'; };

  KH.words = [];
  KH.lessons.forEach(function (l) {
    (l.vocab || []).forEach(function (w) { KH.words.push(Object.assign({ lesson: l.id }, w)); });
  });
  var wByKm = {};
  KH.words.forEach(function (w) { if (!wByKm[w.km]) wByKm[w.km] = w; });
  KH.word = function (km) { return wByKm[km]; };
  KH.wordTotal = Object.keys(wByKm).length;

  /* Chương VI: các nhóm từ thông dụng. Chương VII: từ vựng Khmer-Việt cuối sách. */
  KH.groups = D.chapter6 ? D.chapter6.groups : [];
  KH.group = function (id) { return KH.groups.filter(function (g) { return g.id === id; })[0]; };
  KH.groupWords = function (g) {
    return g.rows.map(function (r) { return { km: r.km, read: r.read, vi: r.vi, num: r.num, group: g.id }; });
  };
  KH.dict = D.chapter7 ? D.chapter7.entries.map(function (e) {
    return { km: e[0], read: e[1], vi: e[2], page: e[3], letter: e[4], sub: !!e[5] };
  }) : [];
  var dByKm = {};
  KH.dict.forEach(function (e) { if (!dByKm[e.km]) dByKm[e.km] = e; });
  KH.dictWord = function (km) { return dByKm[km]; };
  KH.gloss = function (km) { return wByKm[km] || dByKm[km] || null; };

  KH.seriesLabel = function (s) { return s === 'o' ? 'Giọng O' : 'Giọng Ô'; };
  /* Dùng giữa câu: "giọng O", "giọng Ô". */
  KH.seriesName = function (s) { return s === 'o' ? 'giọng O' : 'giọng Ô'; };
  /* Thoát HTML rồi bọc các đoạn chữ Khmer lẫn trong câu tiếng Việt, để chúng dùng đúng phông và đủ lớn.
     Phần sách gạch dưới (ghi là _xx_) là âm đọc nhấn mạnh. */
  KH.rich = function (text) {
    return KH.esc(text).replace(/_([^_]+)_/g, '<u>$1</u>')
      .replace(/[ក-៿]+/g, function (m) { return '<span class="km km--in" lang="km">' + m + '</span>'; });
  };
  /* Cách đọc: thoát HTML và gạch dưới phần đọc nhấn mạnh. */
  KH.rd = function (r) { return KH.esc(r).replace(/_([^_]+)_/g, '<u>$1</u>'); };
  KH.seriesKey = function (s) { return s === 'o' ? 'o' : 'oo'; };

  /* Âm đầu theo cách ghi của sách: Co -> c, Chhô -> chh, O -> (không có), Co-đo -> co-đ. */
  KH.onset = function (c) {
    var n = c.name.toLowerCase();
    return n.length === 1 ? '' : n.slice(0, -1);
  };
  KH.vread = function (v, series) { return series === 'o' ? v.reading_o : v.reading_oo; };
  /* Sách viết "kê", "ke" thay cho "cê", "ce" theo chính tả tiếng Việt. */
  KH.spell = function (on, r) {
    return /c$/.test(on) && /^[eêéèẻẽẹếềểễệiíìỉĩị]/.test(r) ? on.slice(0, -1) + 'k' + r : on + r;
  };
  KH.combine = function (c, v) {
    return { km: c.char + v.sign, read: KH.spell(KH.onset(c), KH.vread(v, c.series)) };
  };

  /* Chương II: chân chữ và chữ gởi chân. Tên chữ gởi chân kết thúc bằng o hay ô cho biết giọng. */
  KH.subscripts = KH.consonants.filter(function (c) { return c.char !== 'ឡ'; }).map(function (c) {
    return { char: c.char, sub: '្' + c.char, name: c.name, series: c.series };
  });
  KH.clusters = [];
  KH.lessons.forEach(function (l) {
    (l.clusters || []).forEach(function (c) {
      KH.clusters.push({ char: c.km, km: c.km, name: c.name, series: /ô$/.test(c.name) ? 'ô' : 'o', lesson: l.id });
    });
  });
  var clByKm = {};
  KH.clusters.forEach(function (c) { clByKm[c.km] = c; });
  KH.cluster = function (km) { return clByKm[km]; };
  /* Chương III: vần với phụ âm cuối. Chương IV: chân chữ dùng để chồng vần. */
  KH.rimes = [];
  KH.heads = [];
  KH.lessons.forEach(function (l) {
    (l.rimes || []).forEach(function (r) { KH.rimes.push(Object.assign({ lesson: l.id }, r)); });
    (l.heads || []).forEach(function (h) { KH.heads.push(Object.assign({ lesson: l.id }, h)); });
  });
  /* Chương V: nguyên âm độc lập, chữ số. */
  var L64 = KH.lesson(64), LSO = KH.lesson('so');
  KH.independent = L64 ? L64.letters : [];
  KH.digits = LSO ? LSO.digits : [];

  /* Các chặng của lộ trình. from và to là số bài, kể cả hai bài ở đầu và cuối. */
  KH.stages = [
    { ch: 1, key: 'o', series: 'o', from: 1, to: 9, title: 'Phụ âm giọng O', blurb: '14 phụ âm đầu tiên và cách ráp với nguyên âm.' },
    { ch: 1, key: 'oo', series: 'ô', from: 10, to: 19, title: 'Phụ âm giọng Ô', blurb: '16 phụ âm làm nguyên âm đổi cách đọc.' },
    { ch: 1, key: 'on', series: null, from: 20, to: 21, title: 'Ôn cả bảng chữ', blurb: '33 phụ âm và 24 nguyên âm với hai giọng đọc.' },
    { ch: 1, key: 'bs', series: null, from: 22, to: 25, title: 'Phụ âm bổ sung', blurb: 'Hai dấu đổi giọng và cách viết đi kèm.' },
    { ch: 2, key: 'gc', series: null, from: 26, to: 39, title: 'Chữ gởi chân', blurb: 'Phụ âm ghép với chân chữ thành một giọng âm mới, giống tr, ch, ng trong tiếng Việt.' },
    { ch: 2, key: 'on2', series: null, from: 40, to: 42, title: 'Ôn tập', blurb: 'Đọc câu có nghĩa, ôn bảng chân chữ và 33 phụ âm có chân.' },
    { ch: 3, key: 'rv', series: null, from: 43, to: 54, title: 'Ráp vần với phụ âm cuối', blurb: 'Thêm một phụ âm cuối để thành vần. Những phụ âm cuối đọc giống nhau được học chung một bài.' },
    { ch: 3, key: 'bt', series: null, from: 55, to: 56, title: 'Ôn tập và dấu bon tók', blurb: 'Đọc hội thoại, rồi học dấu ់ làm giọng âm ngắn lại.' },
    { ch: 4, key: 'cv', series: null, from: 57, to: 62, title: 'Chồng vần', blurb: 'Chữ viết chồng lên nhau, đọc thành hai âm nhưng chỉ có một nghĩa.' },
    { ch: 4, key: 'on4', series: null, from: 63, to: 63, title: 'Ôn tập', blurb: 'Một đoạn hội thoại có nghĩa.' },
    { ch: 5, key: 'nd', series: null, from: 64, to: 'so', title: 'Nguyên âm độc lập, dấu và chữ số', blurb: '13 nguyên âm độc lập, các dấu thông dụng, chữ gốc Ba-lây, chữ hoa và chữ số.' },
    { ch: 5, key: 'td', series: null, from: 68, to: 72, title: 'Bài tập đọc', blurb: 'Bốn bài văn và một bản lý lịch kể về chú Som.' }
  ];
  KH.stageLessons = function (s) {
    var a = KH.lesson(s.from), b = KH.lesson(s.to);
    return a && b ? KH.lessons.slice(a.idx, b.idx + 1) : [];
  };

  function names(list) {
    if (list.length < 2) return list.join('');
    return list.slice(0, -1).join(', ') + ' và ' + list[list.length - 1];
  }
  function uniq(list) { return list.filter(function (x, i) { return list.indexOf(x) === i; }); }
  KH.lessonName = function (l) {
    switch (l.type) {
      case 'new': return l.consonants.map(function (c) { return c.name; }).join(' và ');
      case 'cluster': return 'Chữ gởi chân của ' + names(uniq(l.clusters.map(function (c) { return c.name.split('-')[0]; })));
      case 'rime': return l.title || 'Vần với ' + names(l.finals.map(function (f) { return f.name; }));
      case 'stack': return l.title || 'Chồng vần với chân ' + names(l.heads.map(function (h) { return h.name; }));
      default: return l.title;
    }
  };
  KH.lessonTitle = function (l) { return (KH.numbered(l) ? 'Bài ' + l.id + ': ' : '') + KH.lessonName(l); };
  KH.lessonGlyphs = function (l) {
    switch (l.type) {
      case 'new': return l.consonants.map(function (c) { return c.char; });
      case 'new-rule': return (l.converted || []).slice(0, 2).map(function (c) { return c.to; });
      case 'cluster': return l.clusters.slice(0, 2).map(function (c) { return c.km; });
      case 'rime': return l.finals.slice(0, 2).map(function (f) { return f.char; });
      case 'stack': return l.heads.slice(0, 2).map(function (h) { return h.km; });
      case 'subscripts': return ['្ក', '្ខ'];
      case 'self-subscripts': return ['ក្ក', 'ខ្ខ'];
      case 'bontok': return ['់'];
      case 'indep': return l.letters.slice(0, 2).map(function (x) { return x.char; });
      case 'signs': return ['ៗ', '៕'];
      case 'digits': return ['១', '២'];
      default: return [];
    }
  };
  KH.lessonSeries = function (l) {
    if (l.type === 'new') return cByChar[l.consonants[0].char].series;
    if (l.type === 'cluster') {
      var s = uniq(l.clusters.map(function (c) { return clByKm[c.km].series; }));
      return s.length === 1 ? s[0] : null;
    }
    return null;
  };
  KH.lessonSummary = function (l) {
    var parts = [];
    switch (l.type) {
      case 'new': parts.push('2 phụ âm', l.vowels.length + ' nguyên âm'); break;
      case 'cluster': parts.push(l.clusters.length + ' chữ gởi chân'); if (l.vowels && l.vowels.length) parts.push(l.vowels.length + ' nguyên âm'); break;
      case 'rime': parts.push(l.finals.length + ' phụ âm cuối', l.rimes.length + ' vần'); break;
      case 'stack': parts.push(l.heads.length + ' chân chữ'); break;
      case 'subscripts': parts.push(KH.subscripts.length + ' chân chữ'); break;
      case 'self-subscripts': parts.push(KH.subscripts.length + ' phụ âm có chân'); break;
      case 'bontok': parts.push(l.allowed.length + ' chữ được mang dấu'); break;
      case 'indep': parts.push(l.letters.length + ' nguyên âm độc lập'); break;
      case 'signs': parts.push(l.signs.length + ' dấu'); break;
      case 'pali': parts.push(l.consonants.length + ' phụ âm đọc theo Ba-lây'); break;
      case 'capitals': parts.push(l.samples.length + ' câu mẫu'); break;
      case 'digits': parts.push(l.digits.length + ' chữ số'); break;
      case 'passage': parts.push(l.paragraphs.length + ' đoạn văn'); break;
      case 'form': parts.push(l.rows.length + ' dòng có nghĩa'); break;
    }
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
      case 'cluster':
        return [['gc', 'Chữ gởi chân']].concat(l.vowels && l.vowels.length ? [['rap', 'Ráp vần']] : [], [['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']]);
      case 'subscripts': return [['chan', 'Bảng chân chữ'], ['kt', 'Kiểm tra']];
      case 'self-subscripts': return [['chan', 'Phụ âm có chân'], ['kt', 'Kiểm tra']];
      case 'rime': return [['van', 'Vần mới'], ['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']];
      case 'bontok': return [['bontok', 'Quy tắc'], ['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']];
      case 'stack': return [['chong', 'Chân chữ'], ['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']];
      case 'indep': return [['doclap', 'Chữ mới'], ['kt', 'Kiểm tra']];
      case 'words': return [['tu', 'Từ vựng'], ['doc', 'Tập đọc'], ['kt', 'Kiểm tra']];
      case 'signs': return [['dau', 'Các dấu'], ['kt', 'Kiểm tra']];
      case 'pali': return [['bali', 'Cách đọc'], ['kt', 'Kiểm tra']];
      case 'capitals': return [['hoa', 'Câu mẫu'], ['kt', 'Kiểm tra']];
      case 'digits': return [['so', 'Chữ số'], ['kt', 'Kiểm tra']];
      case 'passage': return [['bai', 'Bài đọc'], ['tu', 'Từ vựng'], ['kt', 'Kiểm tra']];
      case 'form': return [['bai', 'Bài đọc'], ['kt', 'Kiểm tra']];
      default: return [['cau', 'Tập đọc'], ['kt', 'Kiểm tra']];
    }
  };
  /* Tách phần tập đọc thành danh sách từ (trước dấu ។ đầu tiên) và các câu luyện đọc. */
  KH.splitReading = function (l) {
    var text = l.reading || '';
    var i = l.reading_sentences_only ? -1 : text.indexOf('។');
    var head = i > 0 ? text.slice(0, i).trim().split(/\s+/) : [];
    var rest = i > 0 ? text.slice(i + 1).trim() : text;
    var sentences = (rest.match(/[^។?!៕]+[។?!៕]/g) || []).map(function (s) { return s.trim(); });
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
  function countDone(list) { return list.filter(function (l) { return KH.lessonState(l.id).done; }).length; }
  KH.doneCount = function (list) { return countDone(list || KH.lessons); };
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
    return Object.keys(wByKm).filter(function (k) { return st.known[k]; }).length;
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
    pools = pools.filter(Boolean);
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
  /* Câu hỏi chọn một trong bốn: field(x) là nội dung lựa chọn, t là kiểu hiển thị (km, read, text). */
  function mcq(q, item, pools, field, t) {
    var right = field(item);
    var d = distract(pools, 3, field, right);
    return build(q, { t: t, v: right }, d.map(function (x) { return { t: t, v: field(x) }; }));
  }
  /* Lựa chọn là chữ Khmer: bỏ những chữ có cùng nội dung hỏi để không có hai đáp án đúng. */
  function mcqKm(q, item, pools, kmFn, sameFn) {
    var d = distract(pools, 3, function (x) { return sameFn(x) ? null : kmFn(x); }, kmFn(item));
    return build(q, { t: 'km', v: kmFn(item) }, d.map(function (x) { return { t: 'km', v: kmFn(x) }; }));
  }
  function wordExplain(w) { return { km: w.km, text: (w.read ? 'đọc là ' + w.read + ', nghĩa là ' : 'nghĩa là ') + w.vi + '.' }; }
  var Q = (KH.Q = {});
  Q.wordMeaning = function (w, pool) {
    return mcq({ key: 'w:' + w.km, prompt: { km: w.km }, ask: 'Từ này nghĩa là gì?', explain: wordExplain(w) },
      w, [pool, KH.words], function (x) { return x.vi; }, 'text');
  };
  Q.wordReading = function (w, pool) {
    /* Sách không ghi cách đọc cho vài cụm từ: hỏi nghĩa thay vì cách đọc. */
    if (!w.read) return Q.wordMeaning(w, pool);
    return mcq({ key: 'r:' + w.km, prompt: { km: w.km }, ask: 'Từ này đọc thế nào?', explain: wordExplain(w) },
      w, [pool, KH.words], function (x) { return x.read || null; }, 'read');
  };
  Q.meaningWord = function (w, pool) {
    return mcqKm({ key: 'w:' + w.km, prompt: { text: w.vi, sub: 'Nghĩa tiếng Việt' }, ask: 'Từ Khmer nào có nghĩa này?', explain: wordExplain(w) },
      w, [pool, KH.words], function (x) { return x.km; }, function (x) { return x.vi === w.vi; });
  };
  Q.consName = function (c, pool) {
    return mcq({ key: 'c:' + c.char, prompt: { km: c.char }, ask: 'Chữ này tên là gì?',
      explain: { km: c.char, text: 'là chữ ' + c.name + ', thuộc ' + KH.seriesName(c.series) + '.' } },
      c, [pool, KH.consonants], function (x) { return x.name; }, 'text');
  };
  Q.nameCons = function (c, pool) {
    return mcqKm({ key: 'c:' + c.char, prompt: { text: c.name, sub: 'Tên chữ' }, ask: 'Chữ nào tên là ' + c.name + '?',
      explain: { km: c.char, text: 'là chữ ' + c.name + '.' } },
      c, [pool, KH.consonants], function (x) { return x.char; }, function (x) { return x.name === c.name; });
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
  Q.sentence = function (s, pool, ask) {
    return mcq({ key: null, prompt: { km: s.km, long: true }, ask: ask || 'Câu này nghĩa là gì?', explain: { km: s.km, text: s.vi } },
      s, [pool], function (x) { return x.vi; }, 'text');
  };
  /* Chương II */
  Q.clusterName = function (c, pool) {
    return mcq({ key: 'cl:' + c.km, prompt: { km: c.km }, ask: 'Chữ gởi chân này đọc thế nào?',
      explain: { km: c.km, text: 'đọc là ' + c.name + ', nguyên âm đi sau đọc theo ' + KH.seriesName(c.series) + '.' } },
      c, [pool, KH.clusters], function (x) { return x.name; }, 'read');
  };
  Q.nameCluster = function (c, pool) {
    return mcqKm({ key: 'cl:' + c.km, prompt: { text: c.name, sub: 'Cách đọc' }, ask: 'Chữ gởi chân nào đọc là ' + c.name + '?',
      explain: { km: c.km, text: 'đọc là ' + c.name + '.' } },
      c, [pool, KH.clusters], function (x) { return x.km; }, function (x) { return x.name === c.name; });
  };
  Q.subFor = function (s, pool) {
    return mcqKm({ key: 'sub:' + s.char, prompt: { km: s.sub, sub: 'Chân chữ' }, ask: 'Đây là chân của chữ nào?',
      explain: { km: s.char, text: '(' + s.name + ') có chân viết là ' + s.sub + '.' } },
      s, [pool, KH.subscripts], function (x) { return x.char; }, function () { return false; });
  };
  Q.subName = function (s, pool) {
    return mcq({ key: 'sub:' + s.char, prompt: { km: s.sub, sub: 'Chân chữ' }, ask: 'Chân chữ này là chân của chữ tên gì?',
      explain: { km: s.sub, text: 'là chân của chữ ' + s.char + ' (' + s.name + ').' } },
      s, [pool, KH.subscripts], function (x) { return x.name; }, 'text');
  };
  Q.selfSub = function (s, pool) {
    return mcq({ key: 'sub:' + s.char, prompt: { km: s.char + s.sub, sub: 'Phụ âm có chân của chính nó' }, ask: 'Đây là chữ tên gì?',
      explain: { km: s.char + s.sub, text: 'là chữ ' + s.name + ' có chân của chính nó.' } },
      s, [pool, KH.subscripts], function (x) { return x.name; }, 'text');
  };
  /* Chương III, IV */
  Q.rimeReading = function (r, pool) {
    return mcq({ key: 'rm:' + r.km, prompt: { km: r.km, sub: 'Vần viết với chữ អ làm mẫu' }, ask: 'Vần này đọc thế nào?',
      explain: { km: r.km, text: 'đọc là ' + r.read + '.' } },
      r, [pool, KH.rimes], function (x) { return x.read; }, 'read');
  };
  Q.bontok = function (p, pool) {
    var d = distract([[{ r: p.plain_read }], pool.map(function (x) { return { r: x.read }; })], 3, function (x) { return x.r; }, p.read);
    return build({ key: 'bt:' + p.marked, prompt: { km: p.marked, sub: 'Có dấu bon tók' }, ask: 'Từ này đọc thế nào?',
      explain: { km: p.marked, text: 'đọc là ' + p.read + (p.vi ? ', nghĩa là ' + p.vi : '') + '. Khi không có dấu, ' + p.plain + ' đọc là ' + p.plain_read + '.' } },
      { t: 'read', v: p.read }, d.map(function (x) { return { t: 'read', v: x.r }; }));
  };
  Q.headName = function (h, pool) {
    return mcq({ key: 'hd:' + h.km, prompt: { km: h.km, sub: 'Phụ âm có chân của chính nó' }, ask: 'Chữ này tên là gì?',
      explain: { km: h.km, text: 'là chữ ' + h.name + ' có chân của chính nó.' } },
      h, [pool, KH.heads], function (x) { return x.name; }, 'text');
  };
  /* Chương V */
  Q.indepRead = function (x, pool) {
    return mcq({ key: 'nd:' + x.char, prompt: { km: x.char, sub: 'Nguyên âm độc lập' }, ask: 'Chữ này đọc thế nào?',
      explain: { km: x.char, text: 'đọc là ' + x.read + '.' } },
      x, [pool], function (y) { return y.read; }, 'read');
  };
  Q.readIndep = function (x, pool) {
    return mcqKm({ key: 'nd:' + x.char, prompt: { text: x.read, sub: 'Cách đọc' }, ask: 'Nguyên âm độc lập nào đọc như vậy?',
      explain: { km: x.char, text: 'đọc là ' + x.read + '.' } },
      x, [pool], function (y) { return y.char; }, function (y) { return y.read === x.read; });
  };
  Q.signName = function (s, pool) {
    return mcq({ key: 'dau:' + s.sign, prompt: { km: KH.dotted(s.sign), sub: 'Dấu' }, ask: 'Dấu này tên là gì?',
      explain: { km: KH.dotted(s.sign), text: 'là dấu ' + s.name + '. ' + s.text } },
      s, [pool], function (y) { return y.name; }, 'text');
  };
  Q.pali = function (c, pool) {
    return mcq({ key: 'pl:' + c.char, prompt: { km: c.char, sub: 'Đọc theo âm Ba-lây' }, ask: 'Trong từ gốc Ba-lây, chữ này đọc thế nào?',
      explain: { km: c.char, text: 'đọc theo âm Ba-lây là ' + c.read + '.' } },
      c, [pool], function (y) { return y.read; }, 'read');
  };
  Q.digitRead = function (d, pool) {
    return mcq({ key: 'dg:' + d.char, prompt: { km: d.char, sub: 'Chữ số' }, ask: 'Chữ số này đọc thế nào?',
      explain: { km: d.char, text: 'là số ' + d.num + ', đọc là ' + d.read + '.' } },
      d, [pool], function (y) { return y.read; }, 'read');
  };
  Q.numDigit = function (d, pool) {
    return mcqKm({ key: 'dg:' + d.char, prompt: { text: String(d.num), sub: 'Số' }, ask: 'Chữ số Khmer nào là số này?',
      explain: { km: d.char, text: 'là số ' + d.num + ', đọc là ' + d.read + '.' } },
      d, [pool], function (y) { return y.char; }, function () { return false; });
  };
  Q.phraseReading = function (s, pool) {
    return mcq({ key: null, prompt: { km: s.km, long: true }, ask: 'Câu này đọc thế nào?', explain: { km: s.km, text: 'đọc là ' + s.read + ', nghĩa là ' + s.vi + '.' } },
      s, [pool], function (x) { return x.read; }, 'read');
  };
  /* Chương VI */
  Q.commonMeaning = function (w, pool) {
    return mcq({ key: 'cw:' + w.km, prompt: { km: w.km }, ask: 'Từ này nghĩa là gì?', explain: wordExplain(w) },
      w, [pool], function (x) { return x.vi; }, 'text');
  };
  Q.commonReading = function (w, pool) {
    return mcq({ key: 'cr:' + w.km, prompt: { km: w.km }, ask: 'Từ này đọc thế nào?', explain: wordExplain(w) },
      w, [pool], function (x) { return x.read; }, 'read');
  };

  /* Từ của các bài từ bài đầu chương đến bài l. */
  function chapterWordsUpTo(l) {
    return KH.words.filter(function (w) { var x = KH.lesson(w.lesson); return x.chapter === l.chapter && x.idx <= l.idx; });
  }
  function wordsOf(from, to) {
    return KH.words.filter(function (w) { return w.lesson >= from && w.lesson <= to; });
  }
  function wordsUpTo(l) {
    return KH.words.filter(function (w) { return KH.lesson(w.lesson).idx <= l.idx; });
  }
  /* Thêm câu hỏi về từ của bài cho đủ n câu. */
  function vocabQs(qs, words, pool, n) {
    var need = n - qs.length;
    KH.sample(words, need).forEach(function (w, k) {
      var m = k % 7;
      qs.push(m < 3 ? Q.wordMeaning(w, pool) : m < 5 ? Q.wordReading(w, pool) : Q.meaningWord(w, pool));
    });
    return qs;
  }
  /* Bài kiểm tra cuối mỗi bài, sinh từ dữ liệu của chính bài đó. */
  KH.lessonQuiz = function (l) {
    var qs = [], pool = wordsUpTo(l), own = KH.words.filter(function (w) { return w.lesson === l.id; });
    switch (l.type) {
      case 'new': {
        var cs = l.consonants.map(function (c) { return cByChar[c.char]; });
        var vs = l.vowels.map(function (v) { return vBySign[v.sign]; });
        var learned = KH.consonants.filter(function (c) { return c.first_lesson && c.first_lesson <= l.id; });
        qs.push(Q.consName(cs[0], learned), Q.nameCons(cs[1], learned));
        KH.sample(vs, 2).forEach(function (v) { qs.push(Q.vowelReading(v, cs[0].series)); });
        var pairs = [];
        cs.forEach(function (c) { vs.forEach(function (v) { pairs.push([c, v]); }); });
        KH.sample(pairs, 2).forEach(function (pv) { qs.push(Q.syllable(pv[0], pv[1], vs)); });
        var ws = KH.sample(own, 4);
        qs.push(Q.wordMeaning(ws[0], pool), Q.wordMeaning(ws[1], pool), Q.wordReading(ws[2], pool), Q.meaningWord(ws[3], pool));
        break;
      }
      case 'new-rule': {
        KH.sample(KH.extra, 2).forEach(function (c) { qs.push(Q.consName(c, KH.extra)); });
        var wr = KH.sample(own, 6);
        wr.forEach(function (w, k) {
          qs.push(k < 3 ? Q.wordMeaning(w, pool) : k < 5 ? Q.wordReading(w, pool) : Q.meaningWord(w, pool));
        });
        break;
      }
      case 'review': {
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
        break;
      }
      case 'cluster': {
        var cl = l.clusters.map(function (c) { return clByKm[c.km]; });
        var pick = KH.sample(cl, Math.min(3, cl.length));
        pick.forEach(function (c, k) { qs.push(k === 2 ? Q.nameCluster(c, cl) : Q.clusterName(c, cl)); });
        vocabQs(qs, own, pool, 10);
        break;
      }
      case 'subscripts':
        KH.sample(KH.subscripts, 10).forEach(function (s, k) { qs.push(k % 2 ? Q.subName(s) : Q.subFor(s)); });
        break;
      case 'self-subscripts':
        KH.sample(KH.subscripts, 10).forEach(function (s) { qs.push(Q.selfSub(s)); });
        break;
      case 'rime':
        KH.sample(l.rimes, 3).forEach(function (r) { qs.push(Q.rimeReading(r, l.rimes)); });
        vocabQs(qs, own, pool, 10);
        break;
      case 'bontok':
        KH.sample(l.pairs, 3).forEach(function (p) { qs.push(Q.bontok(p, l.pairs)); });
        vocabQs(qs, own, pool, 10);
        break;
      case 'stack':
        KH.sample(l.heads, 2).forEach(function (h) { qs.push(Q.headName(h, l.heads)); });
        vocabQs(qs, own, pool, 10);
        break;
      case 'indep':
        KH.sample(l.letters, 10).forEach(function (x, k) { qs.push(k % 3 === 2 ? Q.readIndep(x, l.letters) : Q.indepRead(x, l.letters)); });
        break;
      case 'words':
        vocabQs(qs, own, pool, 10);
        break;
      case 'signs': {
        KH.sample(l.signs, 5).forEach(function (s) { qs.push(Q.signName(s, l.signs)); });
        var ex = [];
        l.signs.forEach(function (s) { ex = ex.concat(s.examples || []); });
        KH.sample(ex, 5).forEach(function (w) { qs.push(Q.wordMeaning(w, ex)); });
        break;
      }
      case 'pali':
        KH.sample(l.consonants, 6).forEach(function (c) { qs.push(Q.pali(c, l.consonants)); });
        KH.sample(l.marks, 4).forEach(function (w) { qs.push(Q.wordMeaning(w, l.marks)); });
        break;
      case 'capitals':
        KH.shuffle(l.samples).forEach(function (s) { qs.push(Q.sentence(s, l.samples)); });
        KH.sample(l.samples, 4).forEach(function (s) { qs.push(Q.phraseReading(s, l.samples)); });
        break;
      case 'digits':
        KH.sample(l.digits, 10).forEach(function (d, k) { qs.push(k % 3 === 2 ? Q.numDigit(d, l.digits) : Q.digitRead(d, l.digits)); });
        break;
      case 'passage':
        KH.sample(l.paragraphs, 2).forEach(function (s) { qs.push(Q.sentence(s, l.paragraphs, 'Đoạn này nghĩa là gì?')); });
        vocabQs(qs, own, pool, 10);
        break;
      case 'form':
        KH.sample(l.rows.filter(function (r) { return r.vi.length > 6; }), 8).forEach(function (s, k, rows) { qs.push(Q.sentence(s, l.rows, 'Dòng này nghĩa là gì?')); });
        break;
      case 'sentences': {
        KH.sample(l.sentences, 6).forEach(function (s) { qs.push(Q.sentence(s, l.sentences)); });
        var cw = chapterWordsUpTo(l);
        KH.sample(cw, 4).forEach(function (w, k) { qs.push(k % 2 ? Q.wordReading(w, cw) : Q.wordMeaning(w, cw)); });
        break;
      }
      default: {
        KH.sample(l.sentences, 6).forEach(function (s) { qs.push(Q.sentence(s, l.sentences)); });
        var rr = l.id === 9 ? wordsOf(1, 7) : l.id === 19 ? wordsOf(10, 17) : wordsOf(22, 24);
        KH.sample(rr, 4).forEach(function (w, k) { qs.push(k % 2 ? Q.wordReading(w, rr) : Q.wordMeaning(w, rr)); });
      }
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
  KH.practiceGroups = [
    { title: 'Chữ cái', modes: ['chu', 'giong', 'nguyen-am', 'ghep', 'chan', 'van', 'so'] },
    { title: 'Từ và câu', modes: ['nghia', 'doc', 'cau', 'thong-dung'] }
  ];
  KH.practiceModes = [
    { id: 'chu', title: 'Nhận mặt phụ âm', text: 'Nhìn chữ gọi tên, đọc tên chọn chữ.', pic: 'ក' },
    { id: 'giong', title: 'Giọng O hay giọng Ô', text: 'Xếp từng phụ âm vào đúng giọng.', pic: 'គ' },
    { id: 'nguyen-am', title: 'Đọc nguyên âm', text: 'Một nguyên âm, hai cách đọc theo giọng.', pic: 'ា' },
    { id: 'ghep', title: 'Ghép vần', text: 'Đọc vần ghép từ phụ âm và nguyên âm.', pic: 'កា' },
    { id: 'chan', title: 'Chân chữ và chữ gởi chân', text: 'Nhận ra chân của từng phụ âm và đọc chữ gởi chân.', pic: 'ក្រ' },
    { id: 'van', title: 'Đọc vần có phụ âm cuối', text: 'Các vần của Chương III.', pic: 'អក' },
    { id: 'so', title: 'Chữ số và số đếm', text: 'Đọc chữ số Khmer và các số đếm.', pic: '១២' },
    { id: 'nghia', title: 'Nghĩa của từ', text: 'Từ Khmer sang nghĩa tiếng Việt và ngược lại.', pic: 'ខែ' },
    { id: 'doc', title: 'Đọc từ', text: 'Nhìn từ Khmer, chọn cách đọc.', pic: 'ចៅ' },
    { id: 'cau', title: 'Hiểu câu', text: 'Câu có nghĩa trong các bài ôn tập và bài đọc.', pic: 'ចៅនី' },
    { id: 'thong-dung', title: 'Từ thông dụng', text: 'Ngày, tháng, phương hướng, con giáp, thân thể.', pic: 'ថ្ងៃ' }
  ];
  KH.practiceMode = function (id) { return KH.practiceModes.filter(function (m) { return m.id === id; })[0]; };
  /* scope: 'learned' = chỉ các bài đã xong, 'all' = tất cả các bài. arg: nhóm từ của Chương VI. */
  KH.practiceQuiz = function (mode, scope, arg) {
    var doneIds = KH.lessons.filter(function (l) { return KH.lessonState(l.id).done; }).map(function (l) { return String(l.id); });
    var limit = scope === 'learned' && doneIds.length;
    function inScope(id) { return !limit || doneIds.indexOf(String(id)) >= 0; }
    var cs = KH.consonants.filter(function (c) { return !limit || (c.first_lesson && inScope(c.first_lesson)); });
    var ws = KH.words.filter(function (w) { return inScope(w.lesson); });
    if (cs.length < 4) cs = KH.consonants;
    if (ws.length < 6) ws = KH.words;
    var qs = [], N = 10, i;
    if (mode === 'chu') {
      weighted(cs, function (c) { return 'c:' + c.char; }, N).forEach(function (c, k) { qs.push(k % 2 ? Q.nameCons(c, cs) : Q.consName(c, cs)); });
    } else if (mode === 'giong') {
      weighted(cs, function (c) { return 's:' + c.char; }, N).forEach(function (c) { qs.push(Q.consSeries(c)); });
    } else if (mode === 'nguyen-am') {
      var vv = [];
      KH.vowels.forEach(function (v) { vv.push([v, 'o'], [v, 'ô']); });
      weighted(vv, function (x) { return 'v:' + x[0].sign + ':' + x[1]; }, N).forEach(function (x) { qs.push(Q.vowelReading(x[0], x[1])); });
    } else if (mode === 'ghep') {
      for (i = 0; i < N; i++) {
        var c = cs[Math.floor(Math.random() * cs.length)], v = KH.vowels[Math.floor(Math.random() * KH.vowels.length)];
        qs.push(Q.syllable(c, v));
      }
    } else if (mode === 'chan') {
      var cl = KH.clusters.filter(function (x) { return inScope(x.lesson); });
      if (cl.length < 6) cl = KH.clusters;
      weighted(KH.subscripts, function (s) { return 'sub:' + s.char; }, 5).forEach(function (s, k) { qs.push(k % 2 ? Q.subName(s) : Q.subFor(s)); });
      weighted(cl, function (x) { return 'cl:' + x.km; }, 5).forEach(function (x, k) { qs.push(k % 3 === 2 ? Q.nameCluster(x, cl) : Q.clusterName(x, cl)); });
      qs = KH.shuffle(qs);
    } else if (mode === 'van') {
      var rm = KH.rimes.filter(function (x) { return inScope(x.lesson); });
      if (rm.length < 6) rm = KH.rimes;
      weighted(rm, function (x) { return 'rm:' + x.km; }, N).forEach(function (x) { qs.push(Q.rimeReading(x, rm)); });
    } else if (mode === 'so') {
      var nums = KH.group('so-dem') ? KH.groupWords(KH.group('so-dem')) : [];
      weighted(KH.digits, function (d) { return 'dg:' + d.char; }, 4).forEach(function (d, k) { qs.push(k % 2 ? Q.numDigit(d, KH.digits) : Q.digitRead(d, KH.digits)); });
      weighted(nums, function (w) { return 'cw:' + w.km; }, N - qs.length).forEach(function (w, k) {
        qs.push(k % 2 ? Q.commonReading(w, nums) : Q.commonMeaning(w, nums));
      });
      qs = KH.shuffle(qs);
    } else if (mode === 'cau') {
      var ss = [];
      KH.lessons.forEach(function (l) {
        if (!inScope(l.id)) return;
        if (l.sentences) ss = ss.concat(l.sentences);
        if (l.samples) ss = ss.concat(l.samples);
      });
      if (ss.length < 6) KH.lessons.forEach(function (l) { if (l.sentences) ss = ss.concat(l.sentences); });
      KH.sample(ss, N).forEach(function (s) { qs.push(Q.sentence(s, ss)); });
    } else if (mode === 'thong-dung') {
      var g = KH.group(arg);
      var cw = [];
      (g ? [g] : KH.groups.filter(function (x) { return x.id !== 'so-dem'; })).forEach(function (x) { cw = cw.concat(KH.groupWords(x)); });
      weighted(cw, function (w) { return 'cw:' + w.km; }, N).forEach(function (w, k) { qs.push(k % 3 === 2 ? Q.commonReading(w, cw) : Q.commonMeaning(w, cw)); });
    } else if (mode === 'nghia') {
      weighted(ws, function (w) { return 'w:' + w.km; }, N).forEach(function (w, k) { qs.push(k % 3 === 2 ? Q.meaningWord(w, ws) : Q.wordMeaning(w, ws)); });
    } else {
      weighted(ws, function (w) { return 'r:' + w.km; }, N).forEach(function (w) { qs.push(Q.wordReading(w, ws)); });
    }
    return qs;
  };
})();
