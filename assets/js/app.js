/* ============================================================
   LÒ RÈN CODE — ứng dụng một trang (hash router)
   ============================================================ */
Store.load();
const RES = Object.fromEntries(RESOURCES.map(r => [r.id, r]));
const LES = Object.fromEntries(LESSONS.map(l => [l.id, l]));
const ORDER = CURRICULUM.flatMap(p => p.lessons);
const ALL_CARDS = LESSONS.flatMap(l => (l.cards || []).map((c, i) => ({ id: `${l.id}#${i}`, lesson: l.id, front: c[0], back: c[1] })));
const LANG_NAME = { python: 'Python', javascript: 'JavaScript', html: 'HTML/CSS', c: 'C', sql: 'SQL' };
const isDone = id => !!Store.s.done[id];
const trackLessons = t => ORDER.filter(id => LES[id] && LES[id].track === t);
const app = () => $('#view');

function nextLesson() { return ORDER.find(id => !isDone(id)); }
function updateHud() {
  const li = levelInfo(Store.s.xp);
  const hud = $('#hud'); if (!hud) return;
  hud.innerHTML = `<div class="hud-lv" title="Cấp độ">Lv ${li.lv}</div>
    <div class="hud-main"><div class="hud-title">${li.title}</div><div class="bar"><i style="width:${li.pct}%"></i></div><div class="hud-xp">${Store.s.xp} XP</div></div>
    <div class="hud-streak" title="Chuỗi ngày học liên tiếp">🔥 ${streak()}</div>`;
  const due = dueCards().length; const b = $('#due-badge');
  if (b) { b.textContent = due; b.hidden = !due; }
}
function resChip(id) {
  const r = RES[id]; if (!r) return '';
  return `<a class="chip res" href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.desc)}">${esc(r.name)}${r.vi ? ' <span class="vi">VI</span>' : ''} ↗</a>`;
}
function lessonRow(id) {
  const l = LES[id]; if (!l) return '';
  const t = TRACKS[l.track];
  return `<a class="lrow ${isDone(id) ? 'done' : ''}" href="#/lesson/${id}">
    <span class="lrow-dot" style="--c:${t.color}">${isDone(id) ? '✓' : t.icon}</span>
    <span class="lrow-t">${esc(l.title)}</span>
    <span class="lrow-m">${l.minutes}′ · ${l.xp} XP</span></a>`;
}

/* ======================= TRANG CHỦ ======================= */
function viewHome() {
  const nx = nextLesson();
  const doneN = Object.keys(Store.s.done).length;
  app().innerHTML = `
  <section class="hero">
    <div class="hero-glow"></div>
    <p class="eyebrow">Học viện lập trình mở · từ số 0 đến sản phẩm thật</p>
    <h1>Rèn <span class="ember">tư duy</span>.<br>Đúc <span class="ember">sản phẩm</span>.</h1>
    <p class="lead">Lộ trình 52 tuần gom tinh hoa của ${RESOURCES.length}+ nguồn học hàng đầu thế giới — freeCodeCamp, DevDocs, CS50, MDN, The Odin Project… — thành một giáo án duy nhất, với ${LESSONS.length} bài học tương tác <b>chạy code thật ngay trong trình duyệt</b>: Python, HTML/CSS, JavaScript, C, SQL.</p>
    <div class="cta">
      <a class="btn primary big" href="#/lesson/${nx || ORDER[0]}">${doneN ? 'Tiếp tục: ' + esc(LES[nx]?.title || 'Ôn tập') : 'Bắt đầu bài đầu tiên'} →</a>
      <a class="btn ghost big" href="#/roadmap">Xem lộ trình 52 tuần</a>
    </div>
    <div class="stats">
      <div><b>${LESSONS.length}</b><span>bài tương tác</span></div>
      <div><b>${RESOURCES.length}</b><span>nguồn học tuyển chọn</span></div>
      <div><b>${PROJECTS.length}</b><span>dự án theo bậc</span></div>
      <div><b>${ALL_CARDS.length}</b><span>thẻ ghi nhớ</span></div>
    </div>
  </section>

  <section class="sec">
    <h2 class="h2"><span>01</span> Phương pháp: học như các nhà khoa học nhận thức khuyên</h2>
    <div class="grid3">${METHOD.map(m => `<div class="card method"><div class="m-ico">${m.icon}</div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div>`).join('')}</div>
  </section>

  <section class="sec">
    <h2 class="h2"><span>02</span> Các nhánh học</h2>
    <div class="grid3">${Object.entries(TRACKS).map(([k, t]) => {
      const ids = trackLessons(k), d = ids.filter(isDone).length;
      return `<a class="card track" href="#/learn#${k}" style="--c:${t.color}">
        <div class="tr-ico">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p>
        <div class="bar thin"><i style="width:${ids.length ? 100 * d / ids.length : 0}%"></i></div>
        <div class="muted small">${d}/${ids.length} bài</div></a>`;
    }).join('')}</div>
  </section>

  <section class="sec two">
    <div>
      <h2 class="h2"><span>03</span> Vì sao những ngôn ngữ này?</h2>
      <div class="why">${WHY_LANGS.map(w => `<div class="why-i"><b>${esc(w.lang)}</b><p>${esc(w.why)}</p></div>`).join('')}</div>
    </div>
    <div>
      <h2 class="h2"><span>04</span> 7 luật của lò rèn</h2>
      <ol class="rules">${RULES.map(r => `<li>${esc(r)}</li>`).join('')}</ol>
      <div class="card note">
        <h3>Một ngày học mẫu (60 phút)</h3>
        <ul class="plain">
          <li><b>5′</b> — Ôn thẻ ghi nhớ đến hạn</li>
          <li><b>35′</b> — Một bài học: dự đoán → đọc → thực hành</li>
          <li><b>15′</b> — Làm dự án / luyện tập ở nguồn ngoài</li>
          <li><b>5′</b> — Ghi 3 dòng nhật ký: học gì, kẹt ở đâu, mai làm gì</li>
        </ul>
      </div>
    </div>
  </section>`;
}

/* ======================= LỘ TRÌNH ======================= */
function viewRoadmap() {
  app().innerHTML = `
  <header class="page-h"><p class="eyebrow">Giáo án tổng thể</p><h1>Lộ trình 52 tuần</h1>
  <p class="lead">9 giai đoạn, mỗi giai đoạn có mục tiêu đo được, bài học tương tác, nguồn đào sâu và một dự án cột mốc. Học 1–1,5 giờ/ngày. Đi nhanh hay chậm hơn đều được — quan trọng là đi đều.</p></header>
  <div class="timeline">${CURRICULUM.map(p => {
    const d = p.lessons.filter(isDone).length;
    return `<article class="phase" id="${p.id}">
      <div class="ph-n">${p.n}</div>
      <div class="ph-body card">
        <div class="ph-top"><span class="pill">${esc(p.weeks)}</span>${p.lessons.length ? `<span class="muted small">${d}/${p.lessons.length} bài xong</span>` : ''}</div>
        <h2>${esc(p.title)}</h2><p class="muted">${esc(p.subtitle)}</p>
        <div class="ph-cols">
          <div><h4>Mục tiêu đầu ra</h4><ul class="checks">${p.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
          <div>${p.lessons.length ? `<h4>Bài học trong lò</h4><div class="lrows">${p.lessons.map(lessonRow).join('')}</div>` :
            `<h4>Học ở đâu?</h4><p class="muted small">Giai đoạn này học chủ yếu bằng các nguồn bên dưới — Lò Rèn cung cấp lộ trình, dự án và sân chơi để luyện.</p>`}</div>
        </div>
        ${p.branches ? `<h4>Chọn nhánh</h4><div class="branches">${p.branches.map(b => `<div class="branch"><b>${esc(b.name)}</b><div class="muted small">${esc(b.stack)}</div><div class="chips">${b.resources.map(resChip).join('')}</div></div>`).join('')}</div>` : ''}
        <h4>Nguồn đào sâu</h4><div class="chips">${p.resources.map(resChip).join('')}</div>
        <div class="milestone"><span>🏁 Cột mốc</span><b>${esc(p.milestone.title)}</b><p>${md(p.milestone.text)}</p></div>
      </div></article>`;
  }).join('')}</div>`;
}

/* ======================= DANH SÁCH BÀI ======================= */
function viewLearn() {
  app().innerHTML = `<header class="page-h"><p class="eyebrow">Bài học tương tác</p><h1>Học & thực hành</h1>
    <p class="lead">Mỗi bài: <b>đoán</b> kết quả → <b>đọc</b> ví dụ mẫu → <b>viết</b> code được chấm tự động → <b>kiểm tra</b> nhanh → thẻ ôn tập tự lên lịch.</p></header>
    ${Object.entries(TRACKS).map(([k, t]) => {
      const ids = trackLessons(k);
      return `<section class="sec" id="${k}"><h2 class="track-h" style="--c:${t.color}"><span class="tr-ico sm">${t.icon}</span>${t.name}<span class="muted small">${ids.filter(isDone).length}/${ids.length}</span></h2>
        <div class="lrows wide">${ids.map(lessonRow).join('')}</div></section>`;
    }).join('')}`;
  const h = location.hash.split('#')[2]; if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView({ behavior: 'smooth' }), 50);
}

/* ======================= TRANG BÀI HỌC ======================= */
function renderBody(blocks) {
  return blocks.map(b => {
    if (typeof b === 'string') return `<p>${md(b)}</p>`;
    if (b.h) return `<h3>${md(b.h)}</h3>`;
    if (b.code) return codeBlock(b.code, b.lang);
    if (b.ul) return `<ul>${b.ul.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
    if (b.tip) return `<div class="callout tip"><b>💡</b><div>${md(b.tip)}</div></div>`;
    if (b.warn) return `<div class="callout warn"><b>⚠️</b><div>${md(b.warn)}</div></div>`;
    if (b.table) return `<div class="tbl"><table><thead><tr>${b.table[0].map(c => `<th>${md(c)}</th>`).join('')}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return '';
  }).join('');
}

function viewLesson(id) {
  const L = LES[id];
  if (!L) return viewNotFound();
  const t = TRACKS[L.track];
  const idx = ORDER.indexOf(id), prev = ORDER[idx - 1], next = ORDER[idx + 1];
  const ex = L.exercise;
  const predicted = Store.s.predict[id] !== undefined || !L.predict;
  let step = 1;
  const sec = (title, inner, cls = '') => `<section class="lsec ${cls}"><div class="lsec-n">${step++}</div><div class="lsec-b"><h2>${title}</h2>${inner}</div></section>`;

  app().innerHTML = `
  <div class="lesson" style="--c:${t.color}">
    <nav class="crumbs"><a href="#/learn">Học</a> / <a href="#/learn#${L.track}">${t.name}</a> / <span>${esc(L.title)}</span></nav>
    <header class="lh">
      <div class="tr-ico">${t.icon}</div>
      <div><h1>${esc(L.title)}</h1><div class="muted">${L.minutes} phút · ${L.xp} XP ${isDone(id) ? '· <span class="ok">✓ Đã hoàn thành</span>' : ''}</div></div>
    </header>

    ${sec('Mục tiêu', `<ul class="checks">${L.goals.map(g => `<li>${md(g)}</li>`).join('')}</ul>`)}

    ${L.predict ? sec('🔮 Dự đoán trước', `<p class="muted">Đừng chạy vội — đọc code và đoán. Đoán sai cũng tốt: đó là lúc bạn học nhiều nhất.</p>
      ${codeBlock(L.predict.code, L.predict.lang)}<p class="q">${md(L.predict.q)}</p>
      <div class="opts" id="pred">${L.predict.options.map((o, i) => `<button class="opt" data-i="${i}">${md(o)}</button>`).join('')}</div>
      <div id="pred-exp"></div>${predicted ? '' : '<button class="link" id="pred-skip">Bỏ qua bước này</button>'}`) : ''}

    ${predicted ? '' : '<div class="lock-msg" id="lock-msg">🔒 Chọn một đáp án dự đoán ở trên (hoặc bỏ qua) để mở khoá bài học</div>'}
    <div id="locked" class="${predicted ? '' : 'is-locked'}">
      ${sec('Đọc hiểu', `<div class="prose">${renderBody(L.body)}</div>`)}

      ${ex ? sec('🔨 Thực hành', `
        <div class="ex">
          <div class="ex-l">
            <div class="prose prompt">${mdBlock(ex.prompt)}</div>
            <div id="hints"></div>
            <div class="row gap">
              <button class="btn sm ghost" id="hint-btn">💡 Gợi ý (${ex.hints.length})</button>
              <button class="btn sm ghost" id="sol-btn" hidden>🔑 Xem lời giải</button>
            </div>
            ${ex.lang === 'sql' ? `<details class="schema"><summary>Cấu trúc CSDL</summary>${codeBlock(ex.setup.split('\n').filter(x => x.startsWith('CREATE')).join('\n'), 'sql')}</details>` : ''}
          </div>
          <div class="ex-r">
            <div class="ed-bar"><span class="lang-tag">${LANG_NAME[ex.lang]}</span><span class="muted small">Ctrl/⌘ + Enter để chạy</span>
              <button class="btn sm ghost" id="reset-btn" title="Khôi phục code ban đầu">↺</button></div>
            <div id="editor"></div>
            <div class="row gap"><button class="btn" id="run-btn">▶ Chạy thử</button><button class="btn primary" id="check-btn">✓ Nộp & chấm</button><span id="status" class="muted small"></span></div>
            ${ex.lang === 'html' ? '<iframe class="preview" id="preview" title="Xem trước"></iframe>' : ''}
            <div class="out" id="out"><div class="muted">Kết quả sẽ hiện ở đây.</div></div>
          </div>
        </div>`) : ''}

      ${L.quiz?.length ? sec('🧠 Kiểm tra nhanh', `<div id="quiz">${L.quiz.map((q, qi) => `
        <div class="qz" data-q="${qi}"><p class="q">${qi + 1}. ${md(q.q)}</p>
          <div class="opts">${q.options.map((o, i) => `<button class="opt" data-i="${i}">${md(o)}</button>`).join('')}</div><div class="qexp"></div></div>`).join('')}</div>
          <div id="quiz-res"></div>`) : ''}

      ${sec('📚 Đào sâu', `<p class="muted">Muốn hiểu sâu hơn? Những nguồn tốt nhất cho chủ đề này:</p><div class="chips">${(L.resources || []).map(resChip).join('')}</div>
        ${L.cards?.length ? `<p class="muted small">🔁 ${L.cards.length} thẻ ghi nhớ của bài này sẽ vào hàng ôn tập khi bạn hoàn thành bài.</p>` : ''}`)}
    </div>

    <nav class="lnav">
      ${prev ? `<a class="btn ghost" href="#/lesson/${prev}">← ${esc(LES[prev].title)}</a>` : '<span></span>'}
      ${next ? `<a class="btn ${isDone(id) ? 'primary' : 'ghost'}" id="next-btn" href="#/lesson/${next}">${esc(LES[next].title)} →</a>` : '<a class="btn ghost" href="#/projects">Sang Thang dự án →</a>'}
    </nav>
  </div>`;

  // ----- Dự đoán -----
  const unlock = () => { $('#locked').classList.remove('is-locked'); $('#lock-msg')?.remove(); };
  if (L.predict) {
    const show = (pick) => {
      $$('#pred .opt').forEach((b, i) => { b.disabled = true; b.classList.toggle('right', i === L.predict.answer); b.classList.toggle('wrong', i === pick && pick !== L.predict.answer); });
      $('#pred-exp').innerHTML = `<div class="callout ${pick === L.predict.answer ? 'tip' : 'warn'}"><b>${pick === L.predict.answer ? '🎯' : '🤔'}</b><div>${pick === L.predict.answer ? 'Chuẩn! ' : 'Chưa đúng — và điều đó tốt! '}${md(L.predict.explain)}</div></div>`;
      $('#pred-skip')?.remove();
    };
    if (Store.s.predict[id] !== undefined && Store.s.predict[id] !== -1) show(Store.s.predict[id]);
    $$('#pred .opt').forEach(b => b.onclick = () => {
      const i = +b.dataset.i; const first = Store.s.predict[id] === undefined;
      Store.s.predict[id] = i; Store.save(); show(i); unlock();
      if (first && i === L.predict.answer) Store.addXp(5, 'Dự đoán đúng');
    });
    $('#pred-skip') && ($('#pred-skip').onclick = () => { Store.s.predict[id] = -1; Store.save(); unlock(); $('#pred-skip').remove(); });
  }

  // ----- Thực hành -----
  if (ex) {
    const saved = Store.s.code[id];
    let timer;
    const ed = createEditor($('#editor'), {
      value: saved ?? ex.starter, lang: ex.lang, onRun: () => run(false),
      onChange: v => {
        clearTimeout(timer);
        timer = setTimeout(() => { Store.s.code[id] = v; Store.save(); if (ex.lang === 'html') Runners.html(v, { frame: $('#preview') }); }, 400);
      }
    });
    if (ex.lang === 'html') Runners.html(ed.value, { frame: $('#preview') });
    let hintN = 0;
    const solBtn = $('#sol-btn');
    if ((Store.s.attempts[id] || 0) >= 2 || isDone(id)) solBtn.hidden = false;
    $('#hint-btn').onclick = () => {
      if (hintN >= ex.hints.length) return;
      $('#hints').insertAdjacentHTML('beforeend', `<div class="hint"><b>Gợi ý ${hintN + 1}:</b> ${md(ex.hints[hintN])}</div>`);
      hintN++; if (hintN >= ex.hints.length) $('#hint-btn').disabled = true;
    };
    solBtn.onclick = () => {
      if (!confirm('Xem lời giải? Gợi ý: hãy thử tự sửa thêm một lần nữa trước đã 😉')) return;
      $('#hints').insertAdjacentHTML('beforeend', `<div class="hint sol"><b>Lời giải tham khảo</b> — đọc hiểu, rồi tự gõ lại (đừng copy):${codeBlock(ex.solution, ex.lang)}</div>`);
      solBtn.hidden = true;
    };
    $('#reset-btn').onclick = () => { if (confirm('Khôi phục code ban đầu? Code hiện tại sẽ mất.')) ed.value = ex.starter; };

    const status = s => { $('#status').textContent = { loading: '⏳ Đang tải trình chạy (lần đầu mất vài giây)…', running: '⚙️ Đang chạy…', compiling: '⚙️ Đang biên dịch bằng GCC…' }[s] || ''; };
    const busy = b => { $('#run-btn').disabled = b; $('#check-btn').disabled = b; };
    async function run(graded) {
      busy(true); $('#out').innerHTML = '<div class="muted">…</div>';
      const code = ed.value; Store.s.code[id] = code; Store.save();
      let r;
      try {
        if (ex.lang === 'python') r = await Runners.python(code, { tests: graded ? ex.tests : null, onStatus: status });
        else if (ex.lang === 'javascript') r = await Runners.javascript(code, { tests: graded ? ex.tests : null, onStatus: status });
        else if (ex.lang === 'html') r = await Runners.html(code, { frame: $('#preview'), check: graded ? ex.check : null });
        else if (ex.lang === 'sql') r = await Runners.sql(code, { setup: ex.setup, verify: ex.verify, solution: graded ? ex.solution : null, ordered: ex.ordered, onStatus: status });
        else if (ex.lang === 'c') r = await Runners.c(code, { expect: graded ? ex.expect : null, onStatus: status });
      } catch (e) { r = { ok: false, err: String(e) }; }
      status(''); busy(false);
      if (graded && !r.ok && r.pass === undefined) r.pass = false, r.fails = ['Code bị lỗi khi chạy — sửa lỗi bên dưới trước nhé.'];
      $('#out').innerHTML = renderResult(r, { graded });
      Store.touch();
      if (graded) {
        if (r.pass) {
          celebrate();
          if (!isDone(id)) { Store.s.done[id] = Date.now(); Store.save(); Store.addXp(L.xp, 'Hoàn thành bài'); }
          solBtn.hidden = false;
          const nb = $('#next-btn'); if (nb) nb.classList.replace('ghost', 'primary');
          $('#out').insertAdjacentHTML('afterbegin', next ? `<a class="btn primary nextcta" href="#/lesson/${next}">Bài tiếp theo: ${esc(LES[next].title)} →</a>` : '');
        } else {
          Store.s.attempts[id] = (Store.s.attempts[id] || 0) + 1; Store.save();
          if (Store.s.attempts[id] >= 2) solBtn.hidden = false;
        }
      }
    }
    $('#run-btn').onclick = () => run(false);
    $('#check-btn').onclick = () => run(true);
  }

  // ----- Quiz -----
  if (L.quiz?.length) {
    const answers = {};
    $$('#quiz .qz').forEach(box => {
      const qi = +box.dataset.q, q = L.quiz[qi];
      $$('.opt', box).forEach(b => b.onclick = () => {
        const i = +b.dataset.i; answers[qi] = i;
        $$('.opt', box).forEach((x, j) => { x.disabled = true; x.classList.toggle('right', j === q.a); x.classList.toggle('wrong', j === i && i !== q.a); });
        $('.qexp', box).innerHTML = `<div class="callout ${i === q.a ? 'tip' : 'warn'}"><b>${i === q.a ? '✔' : '✘'}</b><div>${md(q.explain)}</div></div>`;
        if (Object.keys(answers).length === L.quiz.length) {
          const score = L.quiz.filter((qq, k) => answers[k] === qq.a).length;
          const first = Store.s.quiz[id] === undefined;
          Store.s.quiz[id] = Math.max(Store.s.quiz[id] || 0, score); Store.save();
          $('#quiz-res').innerHTML = `<div class="verdict ${score === L.quiz.length ? 'ok' : 'bad'}">Điểm: ${score}/${L.quiz.length}. ${score === L.quiz.length ? 'Xuất sắc!' : 'Đọc kỹ giải thích các câu sai, rồi <button class="link" id="quiz-retry">làm lại</button>.'}</div>`;
          $('#quiz-retry') && ($('#quiz-retry').onclick = () => viewLesson(id));
          if (first && score === L.quiz.length) Store.addXp(20, 'Kiểm tra tuyệt đối');
          if (!ex && score === L.quiz.length && !isDone(id)) { Store.s.done[id] = Date.now(); Store.save(); Store.addXp(L.xp, 'Hoàn thành bài'); celebrate(); }
        }
      });
    });
  }
  window.scrollTo(0, 0);
}

/* ======================= ÔN TẬP (Leitner) ======================= */
const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32];
function dueCards() {
  const t = today();
  return ALL_CARDS.filter(c => isDone(c.lesson) && (!Store.s.cards[c.id] || Store.s.cards[c.id].due <= t));
}
function viewReview() {
  const due = dueCards();
  const unlocked = ALL_CARDS.filter(c => isDone(c.lesson));
  const boxes = [1, 2, 3, 4, 5, 6].map(b => unlocked.filter(c => (Store.s.cards[c.id]?.box || 1) === b).length);
  app().innerHTML = `<header class="page-h"><p class="eyebrow">Lặp lại ngắt quãng</p><h1>Ôn tập</h1>
    <p class="lead">Thẻ của các bài bạn đã hoàn thành. Nhớ → thẻ lên hộp cao hơn, gặp lại thưa hơn (1, 2, 4, 8, 16, 32 ngày). Quên → về hộp 1. Chỉ 5 phút mỗi ngày.</p></header>
    <div class="boxes">${boxes.map((n, i) => `<div class="box"><b>${n}</b><span>Hộp ${i + 1}</span></div>`).join('')}</div>
    <div id="deck"></div>`;
  const deck = $('#deck');
  if (!unlocked.length) { deck.innerHTML = `<div class="card empty">Chưa có thẻ nào. Hoàn thành bài học đầu tiên để mở khoá thẻ ghi nhớ! <a class="btn primary" href="#/lesson/${ORDER[0]}">Học ngay</a></div>`; return; }
  let q = [...due].sort(() => Math.random() - .5), n = 0;
  const show = () => {
    if (!q.length) { deck.innerHTML = `<div class="card empty">🎉 Hết thẻ đến hạn hôm nay${n ? ` — bạn đã ôn ${n} thẻ` : ''}. Hẹn gặp lại ngày mai!</div>`; updateHud(); return; }
    const c = q[0], L = LES[c.lesson];
    deck.innerHTML = `<div class="flash" tabindex="0"><div class="muted small">${esc(TRACKS[L.track].name)} · ${esc(L.title)} · còn ${q.length} thẻ</div>
      <div class="f-front">${md(c.front)}</div><div class="f-back" hidden>${md(c.back)}</div>
      <div class="row gap center" id="f-act"><button class="btn primary" id="flip">Lật thẻ (Space)</button></div></div>`;
    const flip = () => {
      $('.f-back').hidden = false;
      $('#f-act').innerHTML = `<button class="btn bad" id="forgot">✘ Quên (1)</button><button class="btn ok" id="knew">✔ Nhớ (2)</button>`;
      $('#forgot').onclick = () => grade(false); $('#knew').onclick = () => grade(true);
    };
    const grade = ok => {
      const cur = Store.s.cards[c.id]?.box || 1;
      const box = ok ? Math.min(6, cur + 1) : 1;
      Store.s.cards[c.id] = { box, due: addDays(today(), ok ? BOX_DAYS[box] : 0) };
      Store.s.reviews++; Store.save(); n++;
      q.shift(); if (!ok) q.push(c);
      if (ok) Store.addXp(2, 'Ôn thẻ'); show();
    };
    $('#flip').onclick = flip;
    document.onkeydown = e => {
      if (!location.hash.startsWith('#/review')) { document.onkeydown = null; return; }
      if (e.code === 'Space' && $('#flip')) { e.preventDefault(); flip(); }
      else if (e.key === '1' && $('#forgot')) grade(false);
      else if (e.key === '2' && $('#knew')) grade(true);
    };
  };
  show();
}

/* ======================= DỰ ÁN ======================= */
function viewProjects() {
  const st = Store.s.projects;
  app().innerHTML = `<header class="page-h"><p class="eyebrow">Học bằng cách xây</p><h1>Thang dự án</h1>
    <p class="lead">${PROJECTS.length} sản phẩm thật, 6 bậc. Làm phần <b>MVP</b> trước cho chạy được, rồi mới tới <b>thử thách mở rộng</b>. Mỗi dự án = một repo GitHub có README và ảnh chụp. Đây chính là portfolio của bạn.</p></header>
    ${PROJECT_LEVELS.map(lv => `<section class="sec"><h2 class="h2"><span>${lv.n}</span>${esc(lv.name)} <small class="muted">${esc(lv.after)}</small></h2>
      <div class="grid2">${PROJECTS.filter(p => p.level === lv.n).map(p => `
        <article class="card proj ${st[p.id] || ''}">
          <div class="pj-top"><div class="chips">${p.tracks.filter(x => TRACKS[x]).map(x => `<span class="tag" style="--c:${TRACKS[x].color}">${TRACKS[x].name}</span>`).join('')}</div><span class="muted small">~${p.hours} giờ</span></div>
          <h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
          <h4>MVP bắt buộc</h4><ul class="checks">${p.mvp.map(x => `<li>${md(x)}</li>`).join('')}</ul>
          <h4>Thử thách mở rộng</h4><ul class="stars">${p.stretch.map(x => `<li>${md(x)}</li>`).join('')}</ul>
          <div class="chips">${p.refs.map(resChip).join('')}</div>
          <div class="pj-st" data-id="${p.id}">
            ${['', 'doing', 'done'].map(s => `<button class="seg ${(st[p.id] || '') === s ? 'on' : ''}" data-s="${s}">${{ '': 'Chưa làm', doing: 'Đang làm', done: 'Hoàn thành ✓' }[s]}</button>`).join('')}
          </div>
        </article>`).join('')}</div></section>`).join('')}`;
  $$('.pj-st').forEach(g => $$('.seg', g).forEach(b => b.onclick = () => {
    const id = g.dataset.id, s = b.dataset.s, was = Store.s.projects[id];
    Store.s.projects[id] = s; Store.save();
    if (s === 'done' && was !== 'done') { Store.addXp(100 * PROJECTS.find(p => p.id === id).level, 'Hoàn thành dự án'); celebrate(); }
    viewProjects();
  }));
}

/* ======================= THƯ VIỆN ======================= */
const LIB_TAGS = { all: 'Tất cả', general: 'Tổng hợp', python: 'Python', html: 'HTML/CSS', js: 'JavaScript', c: 'C', sql: 'SQL', git: 'Git', algo: 'Thuật toán', ai: 'Data/AI', frontend: 'Frontend', backend: 'Backend', systems: 'Hệ thống', mobile: 'Mobile', security: 'Bảo mật', career: 'Sự nghiệp' };
function viewLibrary() {
  const f = { q: '', tag: 'all', type: 'all', level: 'all', cost: 'all', vi: false, star: false };
  app().innerHTML = `<header class="page-h"><p class="eyebrow">Tuyển chọn & phân loại</p><h1>Thư viện nguồn học</h1>
    <p class="lead">${RESOURCES.length} nguồn tốt nhất — tài liệu, khoá học, sách, sân luyện tập, trò chơi — đã được lọc kỹ. ⭐ = nên dùng nhất. Gần như tất cả miễn phí.</p></header>
    <div class="filters card">
      <input id="f-q" type="search" placeholder="🔎 Tìm: react, con trỏ, sql, sách…" aria-label="Tìm kiếm">
      <div class="chips" id="f-tag">${Object.entries(LIB_TAGS).map(([k, v]) => `<button class="chip ${k === 'all' ? 'on' : ''}" data-k="${k}">${v}</button>`).join('')}</div>
      <div class="row gap wrap">
        <select id="f-type" aria-label="Loại"><option value="all">Mọi loại</option>${Object.entries(RESOURCE_TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
        <select id="f-level" aria-label="Trình độ"><option value="all">Mọi trình độ</option><option value="1">Mới bắt đầu</option><option value="2">Trung cấp</option><option value="3">Nâng cao</option></select>
        <select id="f-cost" aria-label="Chi phí"><option value="all">Mọi chi phí</option><option value="free">Miễn phí</option><option value="freemium">Có bản miễn phí</option></select>
        <label class="tog"><input type="checkbox" id="f-vi"> Có tiếng Việt</label>
        <label class="tog"><input type="checkbox" id="f-star"> Chỉ ⭐</label>
        <span class="muted small" id="f-count"></span>
      </div>
    </div>
    <div class="grid3" id="lib"></div>`;
  const LV = { 1: 'Mới bắt đầu', 2: 'Trung cấp', 3: 'Nâng cao' }, COST = { free: 'Miễn phí', freemium: 'Freemium', paid: 'Trả phí' };
  const draw = () => {
    const q = f.q.toLowerCase();
    const list = RESOURCES.filter(r => (f.tag === 'all' || r.tags.includes(f.tag)) && (f.type === 'all' || r.type === f.type) &&
      (f.level === 'all' || r.level === +f.level) && (f.cost === 'all' || r.cost === f.cost) && (!f.vi || r.vi) && (!f.star || r.star) &&
      (!q || (r.name + ' ' + r.desc + ' ' + r.tags.join(' ')).toLowerCase().includes(q)))
      .sort((a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0) || a.level - b.level);
    $('#f-count').textContent = `${list.length} kết quả`;
    $('#lib').innerHTML = list.map(r => `<a class="card resc" href="${esc(r.url)}" target="_blank" rel="noopener">
      <div class="rc-top"><span class="tag">${RESOURCE_TYPES[r.type]}</span>${r.star ? '<span title="Khuyên dùng">⭐</span>' : ''}</div>
      <h3>${esc(r.name)} <span class="ext">↗</span></h3><p>${esc(r.desc)}</p>
      <div class="rc-meta"><span>${LV[r.level]}</span><span>${COST[r.cost]}</span>${r.vi ? '<span class="vi">Tiếng Việt</span>' : ''}<span class="host">${esc(new URL(r.url).hostname.replace('www.', ''))}</span></div></a>`).join('') || '<div class="card empty">Không có kết quả. Thử bỏ bớt bộ lọc.</div>';
  };
  $('#f-q').oninput = e => { f.q = e.target.value; draw(); };
  $$('#f-tag .chip').forEach(b => b.onclick = () => { f.tag = b.dataset.k; $$('#f-tag .chip').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('#f-type').onchange = e => { f.type = e.target.value; draw(); };
  $('#f-level').onchange = e => { f.level = e.target.value; draw(); };
  $('#f-cost').onchange = e => { f.cost = e.target.value; draw(); };
  $('#f-vi').onchange = e => { f.vi = e.target.checked; draw(); };
  $('#f-star').onchange = e => { f.star = e.target.checked; draw(); };
  draw();
}

/* ======================= SÂN CHƠI ======================= */
const PG_SAMPLES = {
  python: C`
# Sân chơi Python — thử mọi thứ bạn muốn!
import random

ten = input("Tên bạn là gì? ")   # dữ liệu lấy từ ô "Đầu vào" bên dưới
print(f"Chào {ten}! Con số may mắn hôm nay: {random.randint(1, 99)}")

for i in range(1, 6):
    print("🔥" * i)`,
  javascript: C`
// Sân chơi JavaScript
const ngonNgu = ["Python", "JavaScript", "C", "SQL"];
ngonNgu.forEach((n, i) => console.log(\`\${i + 1}. \${n}\`));
console.log({ tong: ngonNgu.length, dai_nhat: ngonNgu.reduce((a, b) => b.length > a.length ? b : a) });`,
  html: C`
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  body { font-family: system-ui; display: grid; place-items: center; min-height: 90vh; background: #111; color: #fff; }
  button { font-size: 20px; padding: 12px 24px; border: 0; border-radius: 12px; background: #ff7a2f; color: #fff; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <h1 id="t">Xin chào 👋</h1>
    <button onclick="document.querySelector('#t').textContent = 'Bạn vừa viết web! 🎉'">Bấm thử</button>
  </div>
</body>
</html>`,
  c: C`
#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) n = 10;   // đọc từ ô "Đầu vào"
    long long a = 0, b = 1;
    printf("%d so Fibonacci dau tien:\n", n);
    for (int i = 0; i < n; i++) {
        printf("%lld ", a);
        long long t = a + b; a = b; b = t;
    }
    printf("\n");
    return 0;
}`,
  sql: C`
-- CSDL trường học mẫu đã được nạp sẵn: lop, hoc_sinh, diem
SELECT l.ten AS lop, COUNT(*) AS si_so, ROUND(AVG(d.diem), 2) AS diem_tb
FROM hoc_sinh hs
JOIN lop l ON hs.lop_id = l.id
JOIN diem d ON d.hs_id = hs.id
GROUP BY l.ten
ORDER BY diem_tb DESC;`
};
function viewPlayground() {
  const lang = Store.s.pg.lang || 'python';
  app().innerHTML = `<header class="page-h"><p class="eyebrow">Tự do thử nghiệm</p><h1>Sân chơi</h1>
    <p class="lead">Chạy Python, JavaScript, HTML/CSS, C và SQL ngay trong trình duyệt — không cần cài gì. Code được tự lưu.</p></header>
    <div class="pg card">
      <div class="row gap wrap">
        <div class="segs" id="pg-lang">${Object.entries(LANG_NAME).map(([k, v]) => `<button class="seg ${k === lang ? 'on' : ''}" data-k="${k}">${v}</button>`).join('')}</div>
        <span class="grow"></span>
        <button class="btn sm ghost" id="pg-sample">Ví dụ mẫu</button>
        <button class="btn primary" id="pg-run">▶ Chạy (Ctrl+Enter)</button>
      </div>
      <div class="pg-grid">
        <div><div id="pg-ed"></div>
          ${lang === 'python' || lang === 'c' ? `<label class="muted small">Đầu vào (stdin) — mỗi dòng là một lần input()/scanf</label><textarea id="pg-in" class="stdin" rows="3">${esc(Store.s.pg.stdin || 'Lan\n15')}</textarea>` : ''}
        </div>
        <div>${lang === 'html' ? '<iframe class="preview tall" id="pg-prev" title="Xem trước"></iframe>' : ''}<div class="out" id="pg-out"><div class="muted">Kết quả sẽ hiện ở đây.</div></div><div id="pg-st" class="muted small"></div></div>
      </div>
    </div>`;
  let t;
  const ed = createEditor($('#pg-ed'), {
    value: Store.s.pg['c_' + lang] ?? PG_SAMPLES[lang], lang, onRun: () => run(),
    onChange: v => { clearTimeout(t); t = setTimeout(() => { Store.s.pg['c_' + lang] = v; Store.save(); if (lang === 'html') Runners.html(v, { frame: $('#pg-prev') }); }, 400); }
  });
  if (lang === 'html') Runners.html(ed.value, { frame: $('#pg-prev') });
  $$('#pg-lang .seg').forEach(b => b.onclick = () => { Store.s.pg.lang = b.dataset.k; Store.save(); viewPlayground(); });
  $('#pg-sample').onclick = () => { ed.value = PG_SAMPLES[lang]; };
  const st = s => { $('#pg-st').textContent = { loading: '⏳ Đang tải trình chạy…', running: '⚙️ Đang chạy…', compiling: '⚙️ Đang biên dịch…' }[s] || ''; };
  async function run() {
    const code = ed.value, stdin = $('#pg-in')?.value || '';
    Store.s.pg['c_' + lang] = code; Store.s.pg.stdin = stdin; Store.save();
    $('#pg-run').disabled = true; $('#pg-out').innerHTML = '<div class="muted">…</div>';
    let r;
    if (lang === 'python') r = await Runners.python(code, { stdin, onStatus: st });
    else if (lang === 'javascript') r = await Runners.javascript(code, { onStatus: st });
    else if (lang === 'html') r = await Runners.html(code, { frame: $('#pg-prev') });
    else if (lang === 'sql') r = await Runners.sql(code, { setup: SQL_SCHOOL, onStatus: st });
    else r = await Runners.c(code, { stdin, onStatus: st });
    st(''); $('#pg-run').disabled = false;
    $('#pg-out').innerHTML = lang === 'html' ? '<div class="muted">Đã cập nhật bản xem trước.</div>' : renderResult(r);
  }
  $('#pg-run').onclick = run;
}

/* ======================= TIẾN ĐỘ ======================= */
function badges() {
  const s = Store.s, d = id => isDone(id), all = t => trackLessons(t).every(d);
  return [
    ['🔥', 'Nhóm lửa', 'Hoàn thành bài đầu tiên', Object.keys(s.done).length >= 1],
    ['⚒️', 'Thợ chăm chỉ', 'Hoàn thành 10 bài', Object.keys(s.done).length >= 10],
    ['🐍', 'Thuần hoá Python', 'Xong toàn bộ nhánh Python', all('python')],
    ['🎨', 'Kiến trúc sư web', 'Xong toàn bộ HTML & CSS', all('html')],
    ['⚡', 'Phù thuỷ JS', 'Xong toàn bộ JavaScript', all('js')],
    ['🧠', 'Thầy con trỏ', 'Xong toàn bộ C', all('c')],
    ['🗄️', 'Người giữ dữ liệu', 'Xong SQL và Git', all('sql') && all('git')],
    ['🏆', 'Tốt nghiệp lò rèn', 'Hoàn thành mọi bài học', ORDER.every(d)],
    ['📅', 'Bền bỉ', 'Chuỗi 7 ngày học liên tiếp', streak() >= 7],
    ['🔁', 'Trí nhớ thép', 'Ôn 100 thẻ', s.reviews >= 100],
    ['🚀', 'Người xây', 'Hoàn thành 3 dự án', Object.values(s.projects).filter(x => x === 'done').length >= 3],
    ['💎', 'Siêu đỉnh', 'Hoàn thành một dự án bậc 6', PROJECTS.some(p => p.level === 6 && s.projects[p.id] === 'done')]
  ];
}
function viewProgress() {
  const li = levelInfo(Store.s.xp);
  const last28 = Array.from({ length: 28 }, (_, i) => addDays(today(), i - 27));
  app().innerHTML = `<header class="page-h"><p class="eyebrow">Hồ sơ người học</p><h1>Tiến độ của bạn</h1></header>
    <div class="grid3">
      <div class="card big-stat"><div class="muted">Cấp độ</div><b>Lv ${li.lv}</b><div>${li.title}</div><div class="bar"><i style="width:${li.pct}%"></i></div><div class="muted small">${Store.s.xp} / ${li.next} XP</div></div>
      <div class="card big-stat"><div class="muted">Chuỗi ngày học</div><b>🔥 ${streak()}</b><div class="heat">${last28.map(d => `<i class="${Store.s.days.includes(d) ? 'on' : ''}" title="${d}"></i>`).join('')}</div></div>
      <div class="card big-stat"><div class="muted">Đã hoàn thành</div><b>${Object.keys(Store.s.done).length}/${LESSONS.length}</b><div>bài học · ${Object.values(Store.s.projects).filter(x => x === 'done').length} dự án · ${Store.s.reviews} lượt ôn</div></div>
    </div>
    <section class="sec"><h2 class="h2"><span>◆</span> Theo nhánh</h2>
      <div class="card">${Object.entries(TRACKS).map(([k, t]) => { const ids = trackLessons(k), d = ids.filter(isDone).length; return `<div class="trow"><span style="color:${t.color}">${t.name}</span><div class="bar"><i style="width:${ids.length ? 100 * d / ids.length : 0}%;background:${t.color}"></i></div><span class="muted small">${d}/${ids.length}</span></div>`; }).join('')}</div></section>
    <section class="sec"><h2 class="h2"><span>◆</span> Huy hiệu</h2>
      <div class="badges">${badges().map(([i, n, d, ok]) => `<div class="badge ${ok ? 'on' : ''}"><div class="b-i">${i}</div><b>${n}</b><span>${d}</span></div>`).join('')}</div></section>
    <section class="sec"><h2 class="h2"><span>◆</span> Sao lưu dữ liệu</h2>
      <div class="card"><p class="muted">Tiến độ được lưu trong trình duyệt này (localStorage). Xuất file để chuyển sang máy khác.</p>
        <div class="row gap wrap"><button class="btn" id="exp">⬇ Xuất tiến độ</button><label class="btn ghost">⬆ Nhập tiến độ<input type="file" id="imp" accept=".json" hidden></label><button class="btn bad ghost" id="rst">Xoá toàn bộ tiến độ</button></div></div></section>`;
  $('#exp').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(Store.s, null, 1)], { type: 'application/json' }));
    a.download = `lo-ren-code-tien-do-${today()}.json`; a.click();
  };
  $('#imp').onchange = async e => {
    try { const d = JSON.parse(await e.target.files[0].text()); if (d.v !== 1) throw 0; Store.s = Object.assign(Store.blank(), d); Store.save(); toast('Đã nhập tiến độ'); route(); }
    catch { toast('File không hợp lệ', 'bad'); }
  };
  $('#rst').onclick = () => { if (confirm('Xoá TOÀN BỘ tiến độ, XP, code đã lưu? Không thể hoàn tác.')) { Store.s = Store.blank(); Store.save(); route(); } };
}

function viewNotFound() { app().innerHTML = `<div class="card empty"><h1>404</h1><p>Không tìm thấy trang.</p><a class="btn primary" href="#/">Về trang chủ</a></div>`; }

/* ======================= ROUTER ======================= */
const ROUTES = { '': viewHome, roadmap: viewRoadmap, learn: viewLearn, lesson: viewLesson, review: viewReview, projects: viewProjects, library: viewLibrary, playground: viewPlayground, progress: viewProgress };
function route() {
  const [path] = location.hash.replace(/^#\/?/, '').split('#');
  const [name, arg] = path.split('/');
  (ROUTES[name] || viewNotFound)(arg);
  $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + name || (name === 'lesson' && a.getAttribute('href') === '#/learn')));
  document.body.classList.remove('menu-open');
  updateHud();
  if (name !== 'lesson') window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
$('#menu-btn').onclick = () => document.body.classList.toggle('menu-open');
route();
