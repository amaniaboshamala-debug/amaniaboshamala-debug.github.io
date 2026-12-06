/* Portfolio stats: project views + likes (countapi.mileshilliard.com, free, no account).
   Views count once per visitor session. A like counts once per browser.
   If the service is unreachable, the counters stay hidden. */
(function () {
  const API = 'https://countapi.mileshilliard.com/api/v1/';
  const P = 'amani_pf_';
  const cache = {};
  const ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  async function call(op, key) {
    try {
      const r = await fetch(API + op + '/' + P + key);
      if (op === 'get' && r.status === 404) return 0;
      if (!r.ok) return null;
      const n = parseInt((await r.json()).value, 10);
      return isFinite(n) ? n : null;
    } catch (e) { return null; }
  }
  const fmt = n => n.toLocaleString('en-US');
  const liked = slug => ls.get(P + 'liked_' + slug) === '1';
  async function stat(slug, kind) {
    const k = kind + '_' + slug;
    if (cache[k] == null) cache[k] = await call('get', k);
    return cache[k];
  }
  async function setLike(slug, on) {
    const key = 'like_' + slug;
    let n;
    if (on) n = await call('hit', key);
    else {
      const cur = await call('get', key);
      if (cur == null) return null;
      try {
        const r = await fetch(API + 'set/' + P + key + '?value=' + Math.max(0, cur - 1));
        n = r.ok ? parseInt((await r.json()).value, 10) : null;
      } catch (e) { n = null; }
    }
    if (n != null && isFinite(n)) { cache[key] = n; ls.set(P + 'liked_' + slug, on ? '1' : '0'); return n; }
    return null;
  }
  function burst(btn) {
    const box = btn.querySelector('.hrt'); if (!box) return;
    for (let i = 0; i < 8; i++) {
      const d = document.createElement('i');
      d.className = 'spark'; d.style.setProperty('--a', (i * 45) + 'deg');
      box.appendChild(d); setTimeout(() => d.remove(), 650);
    }
  }
  function wireLike(btn, slug) {
    const num = btn.querySelector('.num');
    const paint = on => { btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false'); btn.setAttribute('aria-label', on ? 'Unlike this project' : 'Like this project'); };
    const bump = (n, up) => { num.classList.remove('up', 'down'); void num.offsetWidth; num.textContent = fmt(n); num.classList.add(up ? 'up' : 'down'); };
    paint(liked(slug));
    let busy = false;
    btn.onclick = async () => {
      if (busy) return; busy = true;
      const on = !liked(slug), before = cache['like_' + slug] || 0;
      paint(on); bump(Math.max(0, before + (on ? 1 : -1)), on);
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
      if (on) burst(btn);
      const n = await setLike(slug, on);
      if (n == null) { paint(!on); bump(before, !on); }
      else if (parseInt(num.textContent.replace(/,/g, ''), 10) !== n) num.textContent = fmt(n);
      busy = false;
    };
  }
  window.PFStats = {
    /* case-study page: counts the view and wires the like button */
    async page(slug) {
      const seen = ss.get(P + 'seen_' + slug) === '1';
      const v = seen ? await stat(slug, 'view') : await call('hit', 'view_' + slug);
      if (v != null) {
        ss.set(P + 'seen_' + slug, '1');
        const cell = document.getElementById('views-cell');
        if (cell) { cell.querySelector('b').textContent = fmt(v); cell.hidden = false; }
      }
      const btn = document.getElementById('like-btn');
      const l = await stat(slug, 'like');
      if (btn && l != null) { btn.querySelector('.num').textContent = fmt(l); wireLike(btn, slug); btn.hidden = false; }
    },
    /* home showcase: shows the selected app's numbers */
    async card(slug) {
      const row = document.getElementById('s-stats'), btn = document.getElementById('s-like'), vw = document.getElementById('s-views');
      if (!row) return;
      if (!slug) { if (btn) btn.hidden = true; vw.hidden = true; return; }
      row.dataset.slug = slug;
      const [v, l] = await Promise.all([stat(slug, 'view'), btn ? stat(slug, 'like') : null]);
      if (row.dataset.slug !== slug) return;
      if (btn) { if (l != null) { btn.querySelector('.num').textContent = fmt(l); wireLike(btn, slug); btn.hidden = false; } else btn.hidden = true; }
      if (v != null) { vw.querySelector('b').textContent = fmt(v); vw.hidden = false; } else vw.hidden = true;
    }
  };
})();
