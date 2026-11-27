/* 데일리보카 설정 파일 — 이 파일만 고치면 됩니다 */

// 1) 구글 Apps Script를 '웹 앱'으로 배포한 뒤 받은 주소를 따옴표 안에 붙여넣으세요.
window.WN_URL = 'https://script.google.com/macros/s/AKfycbxFdWbjp32WVN9Q8FfHIdXYSagbePYxfbFWombtbAB4DkHT27asKAj7_1Y6lgB9iUcJ/exec';

// 2) 선생님 이름 (주소 끝에 ?t=1 을 붙여 열면 이 이름으로 기록됩니다)
window.TEACHER_NAME = '선생님';

// 3) 비밀번호 — Apps Script 코드(Code.gs)의 PIN과 똑같이 맞춰 주세요.
window.WN_PIN = '6900';

// 4) 단계별 색 (포인트색, 보조색)
window.LEVEL_COLORS = {
  B: ['#4c5fd5', '#ffb547'],   // 인디고 + 오렌지
  H: ['#e0517a', '#ffc94d'],   // 베리 + 옐로
  M: ['#7b4fd8', '#5fd3f3']    // 퍼플 + 스카이
};

/* ↓ 고치지 마세요 ---------------------------------------------- */

/* 디자인 테마 */
(function () {
  var lv = ((document.title || '').match(/데일리보카\s*([A-Z])/) || [])[1] || 'B';
  var c = window.LEVEL_COLORS[lv] || window.LEVEL_COLORS.B;
  var h = c[0].replace('#', '');
  var rgb = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(',');
  document.write(
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">' +
    '<link rel="stylesheet" href="theme.css">' +
    '<style>:root{--acc:' + c[0] + ';--acc2:' + c[1] + ';--accSoft:rgba(' + rgb + ',.12)}' +
    '#vcgate{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;' +
      'background:var(--navy,#1d2340);font-family:inherit}' +
    '#vcgate .vcbox{width:100%;max-width:400px;background:var(--card,#fff);color:var(--ink,#1d2340);border-radius:26px;padding:26px 22px;' +
      'box-shadow:0 20px 50px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:12px}' +
    '#vcgate .vck{font-size:11px;letter-spacing:.22em;font-weight:800;color:var(--acc)}' +
    '#vcgate .vct{font-size:24px;font-weight:800;margin:-6px 0 6px;letter-spacing:-.02em}' +
    '#vcgate label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700;color:var(--sub,#666)}' +
    '#vcgate input{font:inherit;font-size:18px;font-weight:600;padding:13px 14px;border:2px solid var(--line,#ddd);border-radius:16px;' +
      'background:var(--bg,#fff);color:var(--ink,#111)}' +
    '#vcgate input:focus{outline:none;border-color:var(--acc)}' +
    '#vcgate .vcnote{margin:0;font-size:13px;line-height:1.5;color:var(--sub,#666);background:var(--accSoft);padding:10px 12px;border-radius:12px}' +
    '#vcgate button{font:inherit;font-size:17px;font-weight:800;padding:14px;border:0;border-radius:999px;background:var(--acc);color:#fff;cursor:pointer}' +
    '#vcgate button:disabled{opacity:.5}' +
    '#vcm{margin:0;min-height:20px;font-size:14px;font-weight:700;color:var(--ng,#d6453d)}' +
    '.vs{margin-top:22px}.vs h2{font-size:20px;margin:0 0 2px;letter-spacing:-.02em}.vs h3{font-size:16px;margin:20px 0 8px}' +
    '.vs .vsub{color:var(--sub);font-size:14px;margin:0 0 12px}' +
    '.vsw{background:var(--card);border-radius:18px;box-shadow:var(--shadow,0 2px 8px rgba(0,0,0,.06));margin:8px 0;overflow:hidden}' +
    '.vsw>summary{list-style:none;cursor:pointer;padding:14px 16px;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;border-left:5px solid var(--ng,#d6453d)}' +
    '.vsw>summary::-webkit-details-marker{display:none}' +
    '.vsw>summary b{font-size:18px}.vsw>summary .m{color:var(--ink);font-weight:600}.vsw>summary .t{margin-left:auto;font-size:12px;color:var(--sub)}' +
    '.vsw>summary::after{content:"설명 보기 ▾";font-size:12px;font-weight:800;color:var(--acc)}.vsw[open]>summary::after{content:"접기 ▴"}' +
    '.vsw .fc{margin:0 10px 12px;box-shadow:none}' +
    '.vsl{width:100%;border-collapse:collapse;background:var(--card);border-radius:18px;overflow:hidden;box-shadow:var(--shadow,0 2px 8px rgba(0,0,0,.06));font-size:14px}' +
    '.vsl td{padding:10px 10px;border-bottom:1px solid var(--line);vertical-align:top}.vsl tr:last-child td{border-bottom:0}' +
    '.vsl .k{width:26px;font-weight:900;text-align:center}.vsl .x{color:var(--ng,#d6453d)}.vsl .o{color:var(--ok,#1f8a70)}' +
    '.vsl .w{font-weight:800;white-space:nowrap}.vsl .h{display:block;color:var(--sub);font-size:13px;margin-top:3px;word-break:keep-all}' +
    '.vsl tr.bad td{background:var(--ngBg,#fdeceb)}' +
    '.vsbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}' +
    '.vstep{background:var(--card);border-radius:20px;box-shadow:var(--shadow,0 2px 8px rgba(0,0,0,.06));padding:16px;margin:12px 0;transition:opacity .2s}' +
    '.vstep.lock{opacity:.45}.vstep.lock .vsw,.vstep.lock button{pointer-events:none}' +
    '.vstep.done .vsh span{background:var(--ok,#1f8a70)}.vstep.done .vsh span::before{content:"✓"}.vstep.done .vsh span i{display:none}' +
    '.vsh{display:flex;align-items:center;gap:10px;font-weight:900;font-size:17px}' +
    '.vsh span{width:30px;height:30px;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:15px;flex:none}.vsh span i{font-style:normal}' +
    '.vsh em{margin-left:auto;font-style:normal;font-size:13px;color:var(--sub);font-weight:800}' +
    '.vstep p{margin:6px 0 10px;color:var(--sub);font-size:14px}' +
    '.vsn{margin:8px 0 12px;padding-left:22px}.vsn li{margin:6px 0}.vsn b{font-size:16px}.vsn small{display:block;color:var(--sub)}' +
    '.vstep .btn.pri,.vstep #rt{width:100%;background:var(--acc);border-color:var(--acc);color:#fff;font-weight:800}' +
    '.vstep #rt:disabled{background:var(--line);border-color:var(--line);color:var(--sub)}' +
    '.vsw.ok>summary{border-left-color:var(--ok,#1f8a70)}' +
    '.vsw.read>summary{border-left-color:var(--ok,#1f8a70)}.vsw.read>summary .m::after{content:" ✓";color:var(--ok,#1f8a70)}' +
    '#vcwho{position:absolute;top:14px;right:max(14px,calc(50% - 326px));z-index:5;font:inherit;font-size:12px;font-weight:700;' +
      'color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:5px 11px;cursor:pointer}' +
    '</style>'
  );
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', '#1d2340');
})();

/* 이름 + 학생 코드(숫자 4자리) 로그인, 기록 전송 */
(function (W) {
  var URL_ = W.WN_URL, PIN = W.WN_PIN || '6900';
  if (!URL_) {   // 주소가 비어 있으면 기록 없이(학생 기기에만 저장) 동작
    W.WN = { gate: function (f) { f(); }, name: function () { return 'guest'; },
      hw: function () {}, hwget: function () { return Promise.resolve([]); },
      add: function () {}, flush: function () {} };
    return;
  }
  var TM = /[?&]t=1(&|$)/.test(W.location.search); if (TM) W.TEACHER_MODE = true;
  var QK = 'vc_q', HK = 'vc_hq', NK = 'vc_name', CK = 'vc_code';
  function g(k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { W.localStorage.setItem(k, v); } catch (e) {} }
  function del(k) { try { W.localStorage.removeItem(k); } catch (e) {} }
  function jq(k) { try { return JSON.parse(g(k) || '[]'); } catch (e) { return []; } }
  function name() { return TM ? (W.TEACHER_NAME || '선생님') : (g(NK) || ''); }
  function code() { return TM ? 'T' : (g(CK) || ''); }
  function post(b) {
    b.pin = PIN; b.name = b.name || name(); b.code = b.code || code();
    return fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(b), keepalive: true }).then(function (r) { return r.json(); });
  }
  var busy = false, again = false;
  function flush() {
    var n = name(), Q = jq(QK), H = jq(HK);
    if (busy) { again = true; return Promise.resolve(false); }
    if (!n || (!Q.length && !H.length)) return Promise.resolve(false);
    busy = true; var p = Promise.resolve();
    if (Q.length) {
      var items = []; Q.forEach(function (b) { items = items.concat(b); });
      p = p.then(function () { return post({ act: 'add', items: items }).then(function (r) {
        if (r && r.ok) s(QK, JSON.stringify(jq(QK).slice(Q.length))); }); });
    }
    H.forEach(function (h) {
      p = p.then(function () { return post({ act: 'hw', level: h.level, day: h.day, score: h.score }).then(function (r) {
        if (r && r.ok) s(HK, JSON.stringify(jq(HK).filter(function (x) {
          return !(x.level === h.level && x.day === h.day && x.score === h.score); }))); }); });
    });
    return p.then(function () { busy = false; if (again) { again = false; flush(); } return true; },
      function () { busy = false; again = false; return false; });
  }
  function logout() { del(NK); del(CK); W.location.reload(); }

  /* ---- 오답노트·별표 기기 간 이어보기 ----
     앱은 오답(S.wrong)과 별표(S.star)를 기기 안(localStorage 'dv_레벨_이름')에만 저장해요.
     바뀔 때마다 '언제 무엇이 바뀌었는지'를 기록해 시트로 보내고, 들어올 때 시트 기록과 합쳐요. */
  var LVL = ((document.title || '').match(/데일리보카\s*([A-Z])/) || [])[1] || '';
  var ST = W.Storage && W.Storage.prototype, rawSet = ST && ST.setItem;
  var syncing = false, upT = null;
  function now() { return Math.floor(Date.now() / 1000); }
  function akey() { return 'dv_' + LVL + '_' + name(); }
  function skey() { return 'vc_ns_' + LVL + '_' + name(); }
  function setRaw(k, v) { try { if (rawSet) rawSet.call(W.localStorage, k, v); else W.localStorage.setItem(k, v); } catch (e) {} }
  function pj(t, d) { try { return JSON.parse(t) || d; } catch (e) { return d; } }
  function shadow() { var m = pj(g(skey()), null) || {}; m.w = m.w || {}; m.r = m.r || {}; return m; }
  function diff(o, n, M, t) {   // o, n: 앱 상태 / M: 기록(qid → [상태, 맞힌횟수, 시각])
    var ow = (o && o.wrong) || {}, nw = (n && n.wrong) || {}, os = (o && o.star) || {}, ns = (n && n.star) || {}, ch = false, k;
    for (k in nw) if (!ow[k] || (ow[k].s || 0) !== (nw[k].s || 0)) { M.w[k] = ['w', nw[k].s || 0, t]; ch = true; }
    for (k in ow) if (!nw[k]) { M.w[k] = ['g', 2, t]; ch = true; }
    for (k in ns) if (!os[k]) { M.r[k] = [1, t]; ch = true; }
    for (k in os) if (!ns[k]) { M.r[k] = [0, t]; ch = true; }
    return ch;
  }
  function merge(A, B) {
    ['w', 'r'].forEach(function (s) { var b = (B && B[s]) || {}; for (var k in b) {
      var a = A[s][k], x = b[k], ta = a ? a[a.length - 1] : -1, tb = x[x.length - 1]; if (tb > ta) A[s][k] = x; } });
    return A;
  }
  function apply(M, S) {
    var w = {}, r = {}, k;
    for (k in M.w) if (M.w[k][0] === 'w') w[k] = { s: M.w[k][1] };
    for (k in M.r) if (M.r[k][0] === 1) r[k] = 1;
    S.wrong = w; S.star = r; return S;
  }
  function upload() {
    clearTimeout(upT);
    upT = setTimeout(function () {
      if (!LVL || !name()) return;
      post({ act: 'nput', level: LVL, map: shadow() }).then(function (r) {
        if (r && r.ok) del('vc_nd_' + LVL + '_' + name());
      }, function () {});
    }, 1200);
  }
  if (ST && rawSet && LVL) {
    ST.setItem = function (k, v) {
      var watch = this === W.localStorage && !syncing && name() && k === akey(), old = watch ? this.getItem(k) : null;
      rawSet.call(this, k, v);
      if (!watch) return;
      var M = shadow();
      if (diff(pj(old, {}), pj(v, {}), M, now())) {
        rawSet.call(this, skey(), JSON.stringify(M));
        rawSet.call(this, 'vc_nd_' + LVL + '_' + name(), '1');
        upload();
      }
    };
  }
  function syncIn(done) {
    if (!LVL || !name()) return done();
    var fin = false, finish = function () { if (fin) return; fin = true; syncing = false; done(); };
    syncing = true;
    var M = shadow(), S = pj(g(akey()), {});
    if (!g(skey())) diff({}, S, M, 1);           // 처음: 이 기기에 있던 오답을 가장 낮은 순위로 등록
    setRaw(skey(), JSON.stringify(M));
    var to = setTimeout(finish, 5000);           // 인터넷이 느리면 이 기기 기록으로 먼저 시작
    post({ act: 'nget', level: LVL }).then(function (r) {
      clearTimeout(to); if (fin) { if (r && r.ok && r.map) { setRaw(skey(), JSON.stringify(merge(shadow(), r.map))); } return; }
      if (r && r.ok) {
        M = merge(M, r.map || {});
        setRaw(skey(), JSON.stringify(M));
        S = pj(g(akey()), {}); apply(M, S);
        setRaw(akey(), JSON.stringify(S));
        upload();
      }
      finish();
    }, function () { clearTimeout(to); finish(); });
  }
  try { W.addEventListener('online', function () { if (LVL && name() && g('vc_nd_' + LVL + '_' + name())) upload(); }); } catch (e) {}

  /* 홈 화면 오른쪽 위 '이름 · 다른 이름으로' */
  function chip() {
    if (TM || !name()) return;
    var el = document.createElement('button');
    el.id = 'vcwho'; el.type = 'button';
    el.textContent = name() + ' · 다른 이름';
    el.onclick = function () { if (confirm(name() + ' 학생이 아니면 다른 이름으로 들어갈게요.')) logout(); };
    document.body.appendChild(el);
    var app = document.getElementById('app');
    var sync = function () { el.style.display = (app && app.querySelector(':scope>.grid')) ? '' : 'none'; };
    if (app && W.MutationObserver) new MutationObserver(sync).observe(app, { childList: true });
    sync();
  }

  /* ---- 오늘의 단어 정리: 결과 화면에 틀린 단어 설명 + 꼭 알아야 할 단어 ---- */
  function txt(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function esc2(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dayQs(day) {
    try { var st = D.sets.filter(function (x) { return x.day === day; })[0]; return st ? st.q : []; } catch (e) { return []; }
  }
  function wordOf(q) { return q.wb || q.wd || ''; }
  function hkText(q) { try { return q.hk ? txt(typeof hkl === 'function' ? hkl(q.hk) : q.hk) : ''; } catch (e) { return ''; } }
  function wrongSet(day, extra) {
    var w = {}; try { Object.keys(S.wrong || {}).forEach(function (id) { if (+String(id).split('-')[0] === day) w[id] = 1; }); } catch (e) {}
    (extra || []).forEach(function (id) { w[id] = 1; });
    return w;
  }
  function summaryHtml(day, wrongIds) {
    var qs = dayQs(day); if (!qs.length) return '';
    var bad = qs.filter(function (q) { return wrongIds[q.id]; });
    var h = '<section class="vs"><h2>📒 ' + day + '일 단어 정리</h2><p class="vsub">틀린 단어는 「설명 보기」를 눌러 꼭 읽고, 오답노트에 옮겨 적어요.</p>';
    if (bad.length) {
      h += '<h3>❌ 틀린 단어 ' + bad.length + '개</h3>';
      bad.forEach(function (q) {
        var c = ''; try { c = (typeof card === 'function') ? card(q, false) : ''; } catch (e) { c = ''; }
        if (!c) c = '<div class="fc ng"><div class="body"><div class="note"><span class="lab">이것만 챙기기</span><p>' + esc2(hkText(q)) + '</p></div></div></div>';
        h += '<details class="vsw"><summary><b>' + esc2(wordOf(q)) + '</b><span class="m">' + esc2(q.mn || '') + '</span><span class="t">' + esc2(q.tn || '') + '</span></summary>' + c + '</details>';
      });
    } else h += '<p class="vsub">🎉 오늘은 틀린 단어가 없어요!</p>';
    h += '<h3>⭐ 꼭 알아야 할 단어 ' + qs.length + '개</h3><table class="vsl"><tbody>';
    qs.forEach(function (q) {
      var x = !!wrongIds[q.id], hk = hkText(q);
      h += '<tr' + (x ? ' class="bad"' : '') + '><td class="k ' + (x ? 'x">✗' : 'o">✓') + '</td><td class="w">' + esc2(wordOf(q)) + '</td><td>' + esc2(q.mn || '') + (hk ? '<span class="h">' + esc2(hk) + '</span>' : '') + '</td></tr>';
    });
    h += '</tbody></table><div class="vsbtns"><button class="btn" data-vscopy="' + day + '">오답노트용으로 복사</button></div></section>';
    return h;
  }
  function stepKey(day) { return 'vc_step_' + LVL + '_' + name() + '_' + day; }
  function gatedHtml(day, wrongIds) {
    var qs = dayQs(day), bad = qs.filter(function (q) { return wrongIds[q.id]; });
    var h = '<section class="vs"><h2>📒 ' + day + '일 오답 학습</h2><p class="vsub">아래 순서대로 하면 「틀린 문제 다시 풀기」가 열려요.</p>';
    h += '<div class="vstep" id="vs1"><div class="vsh"><span><i>1</i></span>틀린 단어 오답노트에 적기</div><p>아래 단어와 뜻, ★ 한 줄을 오답노트에 옮겨 적어요.</p><ol class="vsn">' +
      bad.map(function (q) { var hk = hkText(q); return '<li><b>' + esc2(wordOf(q)) + '</b> — ' + esc2(q.mn || '') + (hk ? '<small>★ ' + esc2(hk) + '</small>' : '') + '</li>'; }).join('') +
      '</ol><button class="btn pri" id="vs1b">✏️ 오답노트에 다 적었어요</button></div>';
    h += '<div class="vstep lock" id="vs2"><div class="vsh"><span><i>2</i></span>다시 학습하기<em id="vs2c">0 / ' + bad.length + '</em></div><p>단어를 하나씩 눌러 설명을 끝까지 읽어요.</p>';
    bad.forEach(function (q) {
      var c = ''; try { c = (typeof card === 'function') ? card(q, false) : ''; } catch (e) { c = ''; }
      if (!c) c = '<div class="fc ng"><div class="body"><div class="note"><span class="lab">이것만 챙기기</span><p>' + esc2(hkText(q)) + '</p></div></div></div>';
      h += '<details class="vsw" data-q="' + esc2(q.id) + '"><summary><b>' + esc2(wordOf(q)) + '</b><span class="m">' + esc2(q.mn || '') + '</span><span class="t">' + esc2(q.tn || '') + '</span></summary>' + c + '</details>';
    });
    h += '</div><div class="vstep lock" id="vs3"><div class="vsh"><span><i>3</i></span>틀린 문제 다시 풀기</div><p id="vs3m">1·2단계를 마치면 열려요.</p></div>';
    h += '<h3>⭐ 꼭 알아야 할 단어 ' + qs.length + '개</h3><table class="vsl"><tbody>';
    qs.forEach(function (q) { var x = !!wrongIds[q.id], hk = hkText(q);
      h += '<tr' + (x ? ' class="bad"' : '') + '><td class="k ' + (x ? 'x">✗' : 'o">✓') + '</td><td class="w">' + esc2(wordOf(q)) + '</td><td>' + esc2(q.mn || '') + (hk ? '<span class="h">' + esc2(hk) + '</span>' : '') + '</td></tr>'; });
    h += '</tbody></table><div class="vsbtns"><button class="btn" data-vscopy="' + day + '">오답노트용으로 복사</button></div></section>';
    return h;
  }
  function wireSteps(app, day, total, rt) {
    var st = pj(g(stepKey(day)), {}) || {}; st.read = st.read || {};
    var s1 = app.querySelector('#vs1'), s2 = app.querySelector('#vs2'), s3 = app.querySelector('#vs3'), cnt = app.querySelector('#vs2c'), m3 = app.querySelector('#vs3m');
    s3.appendChild(rt); rt.textContent = '🔁 틀린 문제 다시 풀기';
    function save() { s(stepKey(day), JSON.stringify(st)); }
    function paint() {
      var n = Object.keys(st.read).length;
      s1.classList.toggle('done', !!st.s1);
      s2.classList.toggle('lock', !st.s1); s2.classList.toggle('done', n >= total);
      cnt.textContent = Math.min(n, total) + ' / ' + total;
      app.querySelectorAll('#vs2 .vsw').forEach(function (d) { d.classList.toggle('read', !!st.read[d.getAttribute('data-q')]); });
      var open = !!st.s1 && n >= total;
      s3.classList.toggle('lock', !open); rt.disabled = !open;
      m3.textContent = open ? '잘했어요! 이제 틀린 문제를 다시 풀어 봐요.' : (!st.s1 ? '1단계를 마치면 2단계가 열려요.' : '2단계 설명을 모두 읽으면 열려요.');
      var b1 = app.querySelector('#vs1b'); if (b1) { b1.textContent = st.s1 ? '✓ 오답노트에 적었어요' : '✏️ 오답노트에 다 적었어요'; }
    }
    app.querySelector('#vs1b').onclick = function () { st.s1 = 1; save(); paint(); var f = s2.querySelector('.vsw'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    app.querySelectorAll('#vs2 .vsw').forEach(function (d) {
      d.addEventListener('toggle', function () { if (d.open && st.s1) { st.read[d.getAttribute('data-q')] = 1; save(); paint(); } });
    });
    paint();
  }

  function copyText(day, wrongIds) {
    var qs = dayQs(day), out = ['[' + (document.title || '데일리보카') + ' ' + day + '일 단어 정리]'], n = 0;
    var bad = qs.filter(function (q) { return wrongIds[q.id]; });
    if (bad.length) { out.push('', '❌ 틀린 단어'); bad.forEach(function (q) { n++; out.push(n + '. ' + wordOf(q) + ' — ' + (q.mn || '')); var hk = hkText(q); if (hk) out.push('   ★ ' + hk); }); }
    out.push('', '⭐ 꼭 알아야 할 단어'); qs.forEach(function (q, i) { out.push((i + 1) + '. ' + wordOf(q) + ' — ' + (q.mn || '') + (wrongIds[q.id] ? '  ✗' : '')); });
    return out.join('\n');
  }
  function bindCopy(root, wrongIds) {
    root.querySelectorAll('[data-vscopy]').forEach(function (b) {
      b.onclick = function () {
        var t = copyText(+b.getAttribute('data-vscopy'), wrongIds), ok = function () { b.textContent = '복사했어요 ✓'; setTimeout(function () { b.textContent = '오답노트용으로 복사'; }, 1500); };
        if (navigator.clipboard && W.isSecureContext) navigator.clipboard.writeText(t).then(ok, function () { W.prompt('복사해 주세요', t); }); else W.prompt('복사해 주세요', t);
      };
    });
  }
  function addSummary() {
    try {
      if (typeof R === 'undefined' || !R || R.mode !== 'day') return;
      var app = document.getElementById('app'); if (!app || app.querySelector('.vs')) return;
      var extra = []; try { if (R.round === 1) R.list.forEach(function (q, i) { if (!R.res[i]) extra.push(q.id); }); } catch (e) {}
      var w = wrongSet(R.day, extra), rt = app.querySelector('#rt');
      var nbad = dayQs(R.day).filter(function (q) { return w[q.id]; }).length;
      if (rt && R.round === 1 && nbad) {
        var h1 = gatedHtml(R.day, w); if (!h1) return;
        app.insertAdjacentHTML('beforeend', h1); bindCopy(app, w); wireSteps(app, R.day, nbad, rt);
        var hm = app.querySelector('#hm'); if (hm) app.querySelector('.vs').appendChild(hm);
        return;
      }
      var h = summaryHtml(R.day, w); if (!h) return;
      app.insertAdjacentHTML('beforeend', h); bindCopy(app, w);
    } catch (e) {}
  }
  function showDay(day) {
    var app = document.getElementById('app'); if (!app) return;
    var w = wrongSet(day), h = summaryHtml(day, w);
    app.innerHTML = '<div class="top"><button class="sbtn" id="vsback">홈</button><div class="t">단어 정리</div></div>' + (h || '<p class="vsub">이 날 단어를 찾지 못했어요.</p>');
    bindCopy(app, w); W.scrollTo(0, 0);
    document.getElementById('vsback').onclick = function () { try { home(); } catch (e) { W.location.reload(); } };
  }
  function addHomeButton() {
    try {
      var app = document.getElementById('app'); if (!app || !app.querySelector(':scope>.grid') || app.querySelector('#vsday')) return;
      var done = Object.keys((S && S.done) || {}).map(Number).filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
      var row = app.querySelector('.row') || app;
      var b = document.createElement('button'); b.className = 'btn'; b.id = 'vsday'; b.type = 'button';
      b.textContent = '📒 날짜별 단어 정리' + (done.length ? '' : ' (푼 날이 생기면 열려요)'); b.disabled = !done.length;
      b.style.flexBasis = '100%';
      row.appendChild(b);
      b.onclick = function () {
        var d = W.prompt('몇 일차 단어 정리를 볼까요?\n푼 날: ' + done.join(', '), String(done[done.length - 1]));
        d = parseInt(d, 10); if (d) showReview(d);
      };
    } catch (e) {}
  }
  /* ---- 완료한 날 다시 보기: ✓/✗ + 해설 + 오답 학습 ---- */
  var serverWrong = null;   // { 'M:2-5': 1, ... } 시트에 쌓인 이 학생의 오답 기록
  function loadServerWrong() {
    if (serverWrong) return Promise.resolve(serverWrong);
    return post({ act: 'mywrong' }).then(function (r) {
      var m = {}; if (r && r.ok && r.list) r.list.forEach(function (x) { m[String(x[0]).toUpperCase() + ':' + x[1]] = 1; });
      serverWrong = m; return m;
    }, function () { return {}; });
  }
  function dayWrongs(day) {
    return loadServerWrong().then(function (sw) {
      var w = {}, qs = dayQs(day);
      var M = shadow();
      qs.forEach(function (q) {
        if (sw[LVL + ':' + q.id] || M.w[q.id] || (S && S.wrong && S.wrong[q.id])) w[q.id] = 1;
      });
      return w;
    });
  }
  function reviewHtml(day, w) {
    var qs = dayQs(day), d = (S && S.done && S.done[day]) || {}, bad = qs.filter(function (q) { return w[q.id]; });
    var h = '<div class="top"><button class="sbtn" id="vsback">홈</button><div class="t">' + day + '일 복습</div></div>';
    h += '<section class="vs" style="margin-top:8px"><h2>📖 ' + day + '일 복습</h2><p class="vsub">처음 점수 <b>' + esc2(d.s || '—') + '</b>' + (d.dt ? ' · ' + esc2(d.dt) : '') +
      ' · 틀린 문제 ' + bad.length + '개. 단어를 누르면 해설을 볼 수 있어요.</p>';
    if (bad.length) h += '<div class="vsbtns" style="margin:0 0 6px"><button class="btn pri" id="vsstudy" style="background:var(--acc);border-color:var(--acc);color:#fff">📒 틀린 문제 오답 학습하기</button></div>';
    qs.forEach(function (q, i) {
      var x = !!w[q.id], c = ''; try { c = (typeof card === 'function') ? card(q, !x) : ''; } catch (e) { c = ''; }
      if (!c) c = '<div class="fc"><div class="body"><div class="note"><span class="lab">이것만 챙기기</span><p>' + esc2(hkText(q)) + '</p></div></div></div>';
      h += '<details class="vsw' + (x ? '' : ' ok') + '"><summary><b style="min-width:22px;color:' + (x ? 'var(--ng,#d6453d)' : 'var(--ok,#1f8a70)') + '">' + (x ? '✗' : '✓') + '</b><b>' + esc2(wordOf(q)) + '</b><span class="m">' + esc2(q.mn || '') + '</span><span class="t">' + (i + 1) + '번 · ' + esc2(q.tn || '') + '</span></summary>' + c + '</details>';
    });
    h += '<div class="vsbtns"><button class="btn" data-vscopy="' + day + '">오답노트용으로 복사</button><button class="btn" id="vsredo">처음부터 다시 풀어 보기</button></div></section>';
    return h;
  }
  function startRetry(day, w) {
    try {
      var list = dayQs(day).filter(function (q) { return w[q.id]; }); if (!list.length) return;
      R = { mode: 'day', day: day, list: list, i: 0, res: [], round: 2, first: 0 };
      quiz();
    } catch (e) { try { startDay(day); } catch (e2) {} }
  }
  function studyView(day, w) {
    var app = document.getElementById('app'), qs = dayQs(day), nbad = qs.filter(function (q) { return w[q.id]; }).length;
    app.innerHTML = '<div class="top"><button class="sbtn" id="vsback">홈</button><div class="t">' + day + '일 오답 학습</div></div>' + gatedHtml(day, w);
    var rt = document.createElement('button'); rt.className = 'btn'; rt.id = 'rt'; rt.onclick = function () { startRetry(day, w); };
    bindCopy(app, w); wireSteps(app, day, nbad, rt); W.scrollTo(0, 0);
    document.getElementById('vsback').onclick = function () { try { home(); } catch (e) { W.location.reload(); } };
  }
  function showReview(day) {
    var app = document.getElementById('app'); if (!app) return;
    app.innerHTML = '<div class="top"><button class="sbtn" id="vsback">홈</button><div class="t">' + day + '일 복습</div></div><p class="vsub" style="margin-top:20px">기록을 불러오는 중…</p>';
    document.getElementById('vsback').onclick = function () { try { home(); } catch (e) { W.location.reload(); } };
    dayWrongs(day).then(function (w) {
      app.innerHTML = reviewHtml(day, w); W.scrollTo(0, 0);
      bindCopy(app, w);
      document.getElementById('vsback').onclick = function () { try { home(); } catch (e) { W.location.reload(); } };
      var st = document.getElementById('vsstudy'); if (st) st.onclick = function () { studyView(day, w); };
      document.getElementById('vsredo').onclick = function () { try { startDay(day); } catch (e) {} };
    });
  }
  function hookDays() {
    try {
      var app = document.getElementById('app'); if (!app || !app.querySelector(':scope>.grid')) return;
      app.querySelectorAll('.day').forEach(function (b) {
        var d = +b.getAttribute('data-day');
        if (d && S && S.done && S.done[d]) b.onclick = function () { showReview(d); };
      });
    } catch (e) {}
  }

  function enhance() {
    if (W.__vsOn) return; W.__vsOn = true;
    try { if (typeof result === 'function') { var orr = result; result = function () { orr.apply(this, arguments); addSummary(); }; } } catch (e) {}
    var app = document.getElementById('app');
    if (app && W.MutationObserver) new MutationObserver(function () { addHomeButton(); hookDays(); }).observe(app, { childList: true });
    addHomeButton(); hookDays();
  }

  function gate(cb) {
    var start = function () { syncIn(function () { cb(); chip(); enhance(); flush();
      if (LVL && g('vc_nd_' + LVL + '_' + name())) upload(); }); };
    if (name() && code()) { start(); return; }
    var title = (document.title || '데일리보카');
    var d = document.createElement('div'); d.id = 'vcgate';
    d.innerHTML =
      '<form class="vcbox" autocomplete="off">' +
        '<div class="vck">DAILY VOCA</div><div class="vct">' + title + '</div>' +
        '<label>이름<input id="vcn" placeholder="예: 김민준" maxlength="12"></label>' +
        '<label>학생 코드<input id="vcc" inputmode="numeric" placeholder="숫자 4자리" maxlength="4"></label>' +
        '<p class="vcnote">처음이면 <b>내가 정한 숫자 4자리</b>가 학생 코드가 돼요. 다른 기기에서 들어올 때 필요하니 꼭 기억하세요!</p>' +
        '<button type="submit" id="vcb">시작하기</button><p id="vcm"></p>' +
      '</form>';
    document.body.appendChild(d);
    var f = d.querySelector('form'), b = d.querySelector('#vcb'), m = d.querySelector('#vcm'),
      ni = d.querySelector('#vcn'), ci = d.querySelector('#vcc');
    ni.value = g(NK) || '';
    f.onsubmit = function (e) {
      e.preventDefault();
      var n = (ni.value || '').replace(/\s+/g, ''), c = (ci.value || '').replace(/\D/g, '');
      if (!/^[가-힣]{2,10}$/.test(n)) { m.textContent = '이름은 띄어쓰기 없이 한글로 적어 주세요. 예: 김민준'; ni.focus(); return; }
      if (c.length !== 4) { m.textContent = '학생 코드는 숫자 딱 4자리예요. (지금 ' + c.length + '자리)'; ci.focus(); return; }
      b.disabled = true; m.textContent = '확인 중…';
      post({ act: 'login', name: n, code: c }).then(function (r) {
        if (r && r.ok) {
          s(NK, n); s(CK, c); d.remove(); start();
          return;
        }
        b.disabled = false;
        m.textContent = (r && r.err === 'code') ? '이 이름은 다른 코드로 이미 등록돼 있어요. 내 코드를 잊었다면 선생님께 물어보세요.'
          : (r && r.err === 'blocked') ? '지금은 이 이름으로 학습할 수 없어요. 선생님께 말씀드려 주세요.'
          : '이름이나 학생 코드를 확인해 주세요.';
      }, function () { b.disabled = false; m.textContent = '연결이 안 됐어요. 인터넷을 확인해 주세요.'; });
    };
    ni.focus();
  }

  W.WN = {
    add: function (items) { if (!items || !items.length) return Promise.resolve(false);
      var Q = jq(QK); Q.push(items); s(QK, JSON.stringify(Q)); return flush(); },
    hw: function (level, day, score) { var H = jq(HK); H.push({ level: level, day: day, score: score });
      s(HK, JSON.stringify(H)); return flush(); },
    hwget: function () { if (!name()) return Promise.resolve([]);
      return post({ act: 'hwget' }).then(function (r) { return (r && r.ok && r.hw) || []; }, function () { return []; }); },
    gate: gate, flush: flush, name: name, logout: logout
  };
  try { W.addEventListener('online', flush); } catch (e) {}
})(window);
