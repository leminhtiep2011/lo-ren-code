/* ============================================================
   TRÌNH CHẠY CODE — tất cả chạy trong trình duyệt
   - Python: Pyodide (WebAssembly) trong Web Worker, có timeout
   - JavaScript: Web Worker, có timeout
   - HTML/CSS/JS-DOM: iframe srcdoc
   - SQL: sql.js (SQLite WebAssembly)
   - C: biên dịch GCC qua API công khai của Wandbox
   Mọi runner trả về: { ok, out, err, pass?, fails? }
   ============================================================ */
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const SQLJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';

/* ---------- Python ---------- */
const PY_WORKER = `
importScripts('${PYODIDE_URL}pyodide.js');
let py;
const ready = loadPyodide({ indexURL: '${PYODIDE_URL}' }).then(p => { py = p; postMessage({ type: 'ready' }); });
function clean(msg) {
  const lines = String(msg).split('\\n');
  const i = lines.findIndex(l => l.includes('File "<exec>"'));
  return i >= 0 ? 'Traceback (most recent call last):\\n' + lines.slice(i).join('\\n') : lines.filter(l => !l.includes('/lib/python')).join('\\n');
}
onmessage = async (e) => {
  await ready;
  const { code, tests, stdin } = e.data;
  let out = '';
  py.setStdout({ batched: s => { out += s + '\\n'; } });
  py.setStderr({ batched: s => { out += s + '\\n'; } });
  const inputLines = (stdin || '').split('\\n');
  py.setStdin({ stdin: () => inputLines.length ? inputLines.shift() : undefined });
  const ns = py.globals.get('dict')();
  ns.set('__name__', '__main__');
  try {
    await py.runPythonAsync(code, { globals: ns });
  } catch (err) {
    postMessage({ type: 'done', ok: false, out, err: clean(err.message) }); ns.destroy(); return;
  }
  if (tests) {
    ns.set('_out', out); ns.set('_src', code);
    try {
      await py.runPythonAsync(tests, { globals: ns });
      postMessage({ type: 'done', ok: true, out, pass: true });
    } catch (err) {
      const m = String(err.message).trim().split('\\n');
      const last = m[m.length - 1];
      postMessage({ type: 'done', ok: true, out, pass: false, fails: [last.replace(/^AssertionError:?\\s*/, '') || 'Một kiểm tra chưa đạt'] });
    }
  } else postMessage({ type: 'done', ok: true, out });
  ns.destroy();
};`;

class WorkerRunner {
  constructor(src, timeout) { this.src = src; this.timeout = timeout; this.worker = null; this.readyP = null; }
  boot(onStatus) {
    if (this.worker) return this.readyP;
    const url = URL.createObjectURL(new Blob([this.src], { type: 'text/javascript' }));
    this.worker = new Worker(url);
    this.readyP = new Promise((res, rej) => {
      const h = (e) => { if (e.data.type === 'ready') { this.worker.removeEventListener('message', h); res(); } };
      this.worker.addEventListener('message', h);
      this.worker.onerror = (e) => rej(new Error('Không tải được trình chạy: ' + (e.message || 'lỗi mạng')));
    });
    onStatus && onStatus('loading');
    return this.readyP;
  }
  reset() { if (this.worker) this.worker.terminate(); this.worker = null; this.readyP = null; }
  async run(payload, onStatus) {
    await this.boot(onStatus);
    onStatus && onStatus('running');
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this.reset();
        resolve({ ok: false, out: '', err: `⏱ Hết thời gian (${this.timeout / 1000}s). Có vòng lặp vô hạn không? Trình chạy đã được khởi động lại.` });
      }, this.timeout);
      const h = (e) => {
        if (e.data.type !== 'done') return;
        clearTimeout(timer); this.worker.removeEventListener('message', h); resolve(e.data);
      };
      this.worker.addEventListener('message', h);
      this.worker.postMessage(payload);
    });
  }
}

/* ---------- JavaScript ---------- */
const JS_WORKER = `
postMessage({ type: 'ready' });
const fmt = v => typeof v === 'string' ? v : (() => { try { return v === undefined ? 'undefined' : typeof v === 'function' ? v.toString() : JSON.stringify(v, null, 0) ?? String(v); } catch { return String(v); } })();
onmessage = async (e) => {
  const { code, tests } = e.data;
  const logs = [];
  const push = (pre) => (...a) => logs.push(pre + a.map(fmt).join(' '));
  console.log = push(''); console.info = push(''); console.warn = push('⚠ '); console.error = push('✖ ');
  const fails = [];
  const check = (cond, msg) => { if (!cond) fails.push(msg); };
  const output = () => logs.join('\\n');
  const AsyncFn = Object.getPrototypeOf(async function () {}).constructor;
  try {
    const body = code + '\\n;' + (tests ? 'await (async () => {\\n' + tests + '\\n})();' : '');
    await new AsyncFn('check', 'output', '_src', body)(check, output, code);
    postMessage({ type: 'done', ok: true, out: output(), pass: tests ? fails.length === 0 : undefined, fails });
  } catch (err) {
    postMessage({ type: 'done', ok: false, out: output(), err: (err && err.name ? err.name + ': ' : '') + (err && err.message || err) });
  }
};`;

/* ---------- SQL ---------- */
let SQL_P = null;
function loadSqlJs() {
  if (SQL_P) return SQL_P;
  SQL_P = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = SQLJS_URL + 'sql-wasm.js';
    s.onload = () => initSqlJs({ locateFile: f => SQLJS_URL + f }).then(res, rej);
    s.onerror = () => { SQL_P = null; rej(new Error('Không tải được SQLite (kiểm tra kết nối mạng)')); };
    document.head.appendChild(s);
  });
  return SQL_P;
}
function execSql(SQL, setup, code, verify) {
  const db = new SQL.Database();
  try {
    if (setup) db.run(setup);
    let res = db.exec(code);
    if (verify) res = db.exec(verify);
    return { ok: true, results: res };
  } catch (e) { return { ok: false, err: 'Lỗi SQL: ' + e.message }; }
  finally { db.close(); }
}

/* ---------- C (Wandbox) ---------- */
let C_COMPILER = null;
async function pickCCompiler() {
  if (C_COMPILER) return C_COMPILER;
  try {
    const list = await (await fetch('https://wandbox.org/api/list.json')).json();
    const gccC = list.filter(c => c.language === 'C' && /^gcc/.test(c.name) && !/head/.test(c.name));
    const anyC = list.filter(c => c.language === 'C');
    C_COMPILER = (gccC[0] || anyC[0] || {}).name || 'gcc-head-c';
  } catch { C_COMPILER = 'gcc-head-c'; }
  return C_COMPILER;
}

/* ---------- Chuẩn hoá & so sánh output ---------- */
const normOut = s => String(s || '').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();

window.Runners = {
  py: new WorkerRunner(PY_WORKER, 12000),
  js: new WorkerRunner(JS_WORKER, 6000),

  async python(code, { tests, stdin, onStatus } = {}) {
    try { return await this.py.run({ code, tests, stdin }, onStatus); }
    catch (e) { this.py.reset(); return { ok: false, out: '', err: e.message }; }
  },

  async javascript(code, { tests, onStatus } = {}) {
    try { return await this.js.run({ code, tests }, onStatus); }
    catch (e) { this.js.reset(); return { ok: false, out: '', err: e.message }; }
  },

  /* Hiển thị HTML trong iframe có sẵn; nếu có check thì chấm trong iframe ẩn rộng 900px */
  html(code, { frame, check } = {}) {
    if (frame) frame.srcdoc = code;
    if (!check) return Promise.resolve({ ok: true, out: '' });
    return new Promise((resolve) => {
      const f = document.createElement('iframe');
      f.style.cssText = 'position:fixed;left:-10000px;top:0;width:900px;height:700px;border:0;visibility:hidden';
      const logs = [];
      document.body.appendChild(f);
      let done = false;
      const finish = () => {
        if (done) return; done = true;
        let results;
        try { results = check(f.contentDocument, f.contentWindow); }
        catch (e) { results = [[false, 'Lỗi khi chấm: ' + e.message]]; }
        const fails = results.filter(r => !r[0]).map(r => r[1]);
        f.remove();
        resolve({ ok: true, out: logs.join('\n'), pass: fails.length === 0, fails, total: results.length });
      };
      f.onload = () => {
        try { f.contentWindow.console.log = (...a) => logs.push(a.join(' ')); } catch {}
        setTimeout(finish, 120);
      };
      f.srcdoc = code;
      setTimeout(finish, 4000);
    });
  },

  async sql(code, { setup, verify, solution, ordered, onStatus } = {}) {
    let SQL;
    try { onStatus && onStatus('loading'); SQL = await loadSqlJs(); }
    catch (e) { return { ok: false, err: e.message }; }
    onStatus && onStatus('running');
    const mine = execSql(SQL, setup, code, verify);
    if (!mine.ok) return mine;
    const r = { ok: true, results: mine.results };
    if (solution) {
      const ref = execSql(SQL, setup, solution, verify);
      const last = rs => rs.length ? rs[rs.length - 1] : { columns: [], values: [] };
      const a = last(mine.results).values.map(v => JSON.stringify(v));
      const b = last(ref.results).values.map(v => JSON.stringify(v));
      if (!ordered && !verify) { a.sort(); b.sort(); }
      const fails = [];
      if (a.length !== b.length) fails.push(`Số hàng: bạn trả về ${a.length}, kỳ vọng ${b.length}`);
      else if (a.join() !== b.join()) fails.push(ordered ? 'Dữ liệu hoặc THỨ TỰ hàng chưa khớp kết quả mong đợi' : 'Dữ liệu trả về chưa khớp kết quả mong đợi');
      const ca = last(mine.results).columns.length, cb = last(ref.results).columns.length;
      if (!verify && ca !== cb) fails.unshift(`Số cột: bạn trả về ${ca}, kỳ vọng ${cb}`);
      r.pass = fails.length === 0; r.fails = fails;
      r.expected = last(ref.results);
    }
    return r;
  },

  async c(code, { stdin, expect, onStatus } = {}) {
    onStatus && onStatus('compiling');
    try {
      const compiler = await pickCCompiler();
      const res = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, compiler, stdin: stdin || '', options: 'warning', 'compiler-option-raw': '-std=c11\n-lm' })
      });
      if (res.status === 429) return { ok: false, out: '', err: '⏳ Máy chủ biên dịch đang nhận quá nhiều yêu cầu. Đợi khoảng 10–20 giây rồi bấm chạy lại nhé.' };
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const d = await res.json();
      const compileMsg = (d.compiler_error || '').trim();
      if (d.status !== '0' && d.status !== 0 && !d.program_output && compileMsg) {
        return { ok: false, out: '', err: 'Lỗi biên dịch:\n' + compileMsg };
      }
      const out = (d.program_output || '') + (d.program_error ? '\n' + d.program_error : '');
      const r = { ok: String(d.status) === '0', out, warn: compileMsg, err: String(d.status) !== '0' ? `Chương trình kết thúc với mã ${d.status}${d.signal ? ' (' + d.signal + ')' : ''}` : '' };
      if (expect != null) {
        r.pass = normOut(d.program_output) === normOut(expect);
        r.fails = r.pass ? [] : ['Output chưa khớp. Kỳ vọng:\n' + expect];
      }
      return r;
    } catch (e) {
      return { ok: false, out: '', err: 'Không kết nối được máy chủ biên dịch C (' + e.message + ').\nBạn có thể chạy thử ở https://godbolt.org hoặc https://www.onlinegdb.com' };
    }
  }
};
