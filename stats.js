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
  async function like(slug) {
    if (liked(slug)) return cache['like_' + slug];
    const n = await call('hit', 'like_' + slug);
    if (n != null) { cache['like_' + slug] = n; ls.set(P + 'liked_' + slug, '1'); }
    return n;
  }
  function wireLike(btn, slug) {
    const num = btn.querySelector('span');
    btn.classList.toggle('on', liked(slug));
    const lbl = btn.querySelector('.lbl'); if (lbl) lbl.textContent = liked(slug) ? 'Liked' : 'Like';
    btn.setAttribute('aria-pressed', liked(slug) ? 'true' : 'false');
    btn.onclick = async () => {
      if (liked(slug)) return;
      btn.classList.add('on', 'pop');
      const n = await like(slug);
      if (n == null) { btn.classList.remove('on', 'pop'); return; }
      num.textContent = fmt(n);
      if (lbl) lbl.textContent = 'Liked';
      btn.setAttribute('aria-pressed', 'true');
      setTimeout(() => btn.classList.remove('pop'), 400);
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
      if (btn && l != null) { btn.querySelector('span').textContent = fmt(l); wireLike(btn, slug); btn.hidden = false; }
    },
    /* home showcase: shows the selected app's numbers */
    async card(slug) {
      const row = document.getElementById('s-stats'), btn = document.getElementById('s-like'), vw = document.getElementById('s-views');
      if (!row) return;
      if (!slug) { if (btn) btn.hidden = true; vw.hidden = true; return; }
      row.dataset.slug = slug;
      const [v, l] = await Promise.all([stat(slug, 'view'), btn ? stat(slug, 'like') : null]);
      if (row.dataset.slug !== slug) return;
      if (btn) { if (l != null) { btn.querySelector('span').textContent = fmt(l); wireLike(btn, slug); btn.hidden = false; } else btn.hidden = true; }
      if (v != null) { vw.querySelector('b').textContent = fmt(v); vw.hidden = false; } else vw.hidden = true;
    }
  };
})();
