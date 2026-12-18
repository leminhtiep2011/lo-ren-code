/* ============================================================
   TIỆN ÍCH GIAO DIỆN: lưu trữ, markdown mini, tô màu cú pháp, editor
   ============================================================ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------- Lưu trữ tiến độ (localStorage) ---------- */
const STORE_KEY = 'lorencode.v1';
const Store = {
  s: null,
  blank() { return { v: 1, xp: 0, done: {}, quiz: {}, predict: {}, code: {}, attempts: {}, cards: {}, reviews: 0, days: [], projects: {}, pg: {} }; },
  load() {
    try { this.s = Object.assign(this.blank(), JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
    catch { this.s = this.blank(); }
    return this.s;
  },
  save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(this.s)); } catch {} },
  touch() { const t = today(); if (!this.s.days.includes(t)) { this.s.days.push(t); this.save(); } },
  addXp(n, why) { this.s.xp += n; this.touch(); this.save(); toast(`+${n} XP · ${why}`); updateHud(); }
};

const LEVELS = ['Tập sự', 'Học việc', 'Thợ rèn', 'Thợ cả', 'Nghệ nhân', 'Bậc thầy', 'Huyền thoại'];
function levelInfo(xp) {
  const lv = Math.floor(Math.sqrt(xp / 60)) + 1;
  const cur = 60 * (lv - 1) ** 2, next = 60 * lv ** 2;
  return { lv, title: LEVELS[Math.min(LEVELS.length - 1, Math.floor((lv - 1) / 2))], pct: Math.round(100 * (xp - cur) / (next - cur)), next };
}
function streak() {
  const set = new Set(Store.s.days); let n = 0; let d = today();
  if (!set.has(d)) d = addDays(d, -1);
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

/* ---------- Toast ---------- */
function toast(msg, kind = '') {
  let box = $('#toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg;
  box.appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3100);
}
function celebrate() {
  const c = document.createElement('div'); c.className = 'sparks';
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('i');
    s.style.setProperty('--x', (Math.random() * 2 - 1) * 260 + 'px');
    s.style.setProperty('--y', -(Math.random() * 260 + 60) + 'px');
    s.style.setProperty('--d', (Math.random() * 0.4) + 's');
    s.style.background = ['#ff7a2f', '#ffb347', '#ffd36e', '#ff4d2e', '#fff3d6'][i % 5];
    c.appendChild(s);
  }
  document.body.appendChild(c); setTimeout(() => c.remove(), 1600);
}

/* ---------- Markdown mini ---------- */
function md(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function mdBlock(text) {
  const parts = String(text).split(/```(\w*)\n?([\s\S]*?)```/);
  let html = '';
  for (let i = 0; i < parts.length; i += 3) {
    const lines = parts[i].split('\n');
    let list = null;
    const flush = () => { if (list) { html += `<${list.t}>${list.items.map(x => `<li>${md(x)}</li>`).join('')}</${list.t}>`; list = null; } };
    for (const raw of lines) {
      const l = raw.trim();
      const ul = l.match(/^[-•]\s+(.*)/), ol = l.match(/^\d+\.\s+(.*)/);
      if (ul || ol) {
        const t = ul ? 'ul' : 'ol';
        if (!list || list.t !== t) { flush(); list = { t, items: [] }; }
        list.items.push((ul || ol)[1]);
      } else { flush(); if (l) html += `<p>${md(l)}</p>`; }
    }
    flush();
    if (parts[i + 2] !== undefined) html += `<pre class="code"><code>${esc(parts[i + 2].replace(/\n$/, ''))}</code></pre>`;
  }
  return html;
}

/* ---------- Tô màu cú pháp ---------- */
const KW = {
  python: 'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield',
  javascript: 'const let var function return if else for while do break continue new class extends import export from async await try catch finally throw typeof instanceof of in true false null undefined this switch case default',
  c: 'int char double float void return if else for while do break continue struct typedef const sizeof unsigned long short static switch case default NULL size_t',
  sql: 'SELECT FROM WHERE AND OR NOT IN LIKE IS NULL ORDER BY GROUP HAVING LIMIT JOIN LEFT INNER ON AS INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE PRIMARY KEY INTEGER TEXT REAL REFERENCES UNIQUE CHECK DESC ASC COUNT AVG SUM MIN MAX ROUND DISTINCT',
  bash: 'git cd ls mkdir python gcc pwd'
};
const BUILTIN = {
  python: 'print len range input int str float bool list dict set tuple sorted sum max min abs type isinstance enumerate zip open self super map filter',
  javascript: 'console document window Math JSON Promise Array Object fetch setTimeout',
  c: 'printf scanf malloc free strlen strcpy qsort abs main'
};
function langRe(lang) {
  const L = lang === 'js' ? 'javascript' : lang === 'css' ? 'css' : lang;
  if (L === 'html') return { re: /(<!--[\s\S]*?-->)|("[^"]*"|'[^']*')|(<\/?[a-zA-Z][\w-]*|\/?>)|(\s[a-zA-Z-:@]+(?==))/g, cls: ['c', 's', 'k', 'a'] };
  if (L === 'css') return { re: /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(-?\d*\.?\d+(?:px|rem|em|fr|%|vh|vw|s|deg)?\b)|([a-z-]+(?=\s*:))|(#[0-9a-fA-F]{3,8}\b)/g, cls: ['c', 's', 'n', 'a', 'n'] };
  const com = L === 'python' || L === 'bash' ? '#.*' : L === 'sql' ? '--.*' : '\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/';
  const str = L === 'python' ? '"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|[fr]?"(?:\\\\.|[^"\\\\\\n])*"|[fr]?\'(?:\\\\.|[^\'\\\\\\n])*\'' :
    L === 'javascript' ? '`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'' :
      '"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'';
  const kw = (KW[L] || '').split(' ').filter(Boolean).join('|');
  const bi = (BUILTIN[L] || '').split(' ').filter(Boolean).join('|');
  const pre = L === 'c' ? '|#\\s*\\w+' : '';
  return {
    re: new RegExp(`(${com})|(${str})|(\\b\\d+\\.?\\d*\\b)|\\b(${kw || '\\uFFFF'})\\b|\\b(${bi || '\\uFFFF'})\\b${pre ? '|(' + pre.slice(1) + ')' : ''}`, L === 'sql' ? 'gi' : 'g'),
    cls: ['c', 's', 'n', 'k', 'b', 'p']
  };
}
const RE_CACHE = {};
function hl(code, lang) {
  if (!lang || lang === 'text') return esc(code);
  const { re, cls } = RE_CACHE[lang] || (RE_CACHE[lang] = langRe(lang));
  re.lastIndex = 0;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    if (m[0] === '') { re.lastIndex++; continue; }
    out += esc(code.slice(last, m.index));
    const gi = m.slice(1).findIndex(g => g !== undefined);
    out += `<span class="t-${cls[gi] || 'k'}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}
const codeBlock = (code, lang) => `<pre class="code" data-lang="${esc(lang || '')}"><code>${hl(code, lang)}</code></pre>`;

/* ---------- Editor (textarea + lớp tô màu phía sau) ---------- */
function createEditor(host, { value = '', lang = 'python', onRun, onChange } = {}) {
  const ind = lang === 'python' || lang === 'c' ? '    ' : '  ';
  host.classList.add('ed');
  host.innerHTML = `<div class="ed-gutter" aria-hidden="true"></div>
    <div class="ed-body"><pre class="ed-hl" aria-hidden="true"><code></code></pre>
    <textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Trình soạn code"></textarea></div>`;
  const ta = $('textarea', host), pre = $('.ed-hl', host), code = $('code', pre), gut = $('.ed-gutter', host);
  const hlLang = lang === 'javascript' ? 'javascript' : lang;
  const paint = () => {
    code.innerHTML = hl(ta.value, hlLang) + '\n';
    const n = ta.value.split('\n').length;
    if (gut.childElementCount !== n) gut.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join('');
  };
  const sync = () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; gut.scrollTop = ta.scrollTop; };
  const insert = (txt) => { if (!document.execCommand('insertText', false, txt)) { ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } };
  ta.value = value; paint();
  ta.addEventListener('input', () => { paint(); sync(); onChange && onChange(ta.value); });
  ta.addEventListener('scroll', sync);
  ta.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun && onRun(); return; }
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); insert(ind); return; }
    if (e.key === 'Tab' && e.shiftKey) {
      e.preventDefault();
      const s = ta.selectionStart, ls = ta.value.lastIndexOf('\n', s - 1) + 1;
      const head = ta.value.slice(ls, ls + ind.length);
      const rm = head.length - head.trimStart().length;
      if (rm) { ta.setSelectionRange(ls, ls + rm); insert(''); ta.setSelectionRange(Math.max(ls, s - rm), Math.max(ls, s - rm)); }
      return;
    }
    if (e.key === 'Enter') {
      const s = ta.selectionStart, ls = ta.value.lastIndexOf('\n', s - 1) + 1;
      const line = ta.value.slice(ls, s);
      let pad = line.match(/^\s*/)[0];
      if (/[:{\[(]\s*$/.test(line)) pad += ind;
      e.preventDefault(); insert('\n' + pad);
    }
  });
  return {
    get value() { return ta.value; },
    set value(v) { ta.value = v; paint(); onChange && onChange(v); },
    focus() { ta.focus(); }
  };
}

/* ---------- Hiển thị kết quả chạy ---------- */
function sqlTable(r) {
  if (!r || !r.columns) return '';
  return `<div class="sqlt"><table><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${r.values.slice(0, 200).map(row => `<tr>${row.map(v => `<td>${v === null ? '<i>NULL</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="muted small">${r.values.length} hàng</div></div>`;
}
function renderResult(r, { graded } = {}) {
  let h = '';
  if (graded && r.pass === true) h += `<div class="verdict ok">✔ Chính xác! Tất cả kiểm tra đều đạt.</div>`;
  if (graded && r.pass === false) h += `<div class="verdict bad">✘ Chưa đạt:<ul>${(r.fails || []).map(f => `<li>${esc(f).replace(/\n/g, '<br>')}</li>`).join('')}</ul></div>`;
  if (r.warn) h += `<pre class="o-warn">${esc(r.warn)}</pre>`;
  if (r.results) {
    h += r.results.length ? r.results.map(sqlTable).join('') : '<div class="muted">Câu lệnh đã chạy (không có bảng kết quả).</div>';
    if (graded && r.pass === false && r.expected) h += `<details class="exp"><summary>Xem kết quả mong đợi</summary>${sqlTable(r.expected)}</details>`;
  }
  if (r.out) h += `<pre class="o-out">${esc(r.out)}</pre>`;
  if (r.err) h += `<pre class="o-err">${esc(r.err)}</pre>`;
  if (!h) h = '<div class="muted">(Chương trình chạy xong, không in ra gì.)</div>';
  return h;
}
