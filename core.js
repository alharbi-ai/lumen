// Lumen core: language, router, shell, charts, code highlighting, tooltip.
(() => {
const U = window.U = {V: {}, st: {}, clean: [], lang: 'en'};
try { U.lang = localStorage.getItem('lumen.lang') || 'en'; } catch(e) {}
const L = U.L = (en, ar) => U.lang === 'ar' ? (ar ?? en) : en;
const $ = U.$ = s => document.querySelector(s);
const esc = U.esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const fmt = U.fmt = (n, d = 0) => Number(n).toLocaleString('en-US', {maximumFractionDigits: d, minimumFractionDigits: d});
U.on = f => U.clean.push(f);
const I = U.I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
U.IC = {
 paper: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>', arch: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v2h11v-2M12 12v2"/>',
 eng: '<path d="M4 6h16M4 12h10M4 18h6"/><circle cx="18" cy="15" r="3"/><path d="M18 18v3"/>', ml: '<path d="M12 3a9 9 0 1 0 9 9"/><path d="M21 3l-9 9"/><path d="M15 3h6v6"/>', auto: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1.5"/>',
 trust: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', pbi: '<rect x="4" y="11" width="3.5" height="9" rx="1"/><rect x="10.25" y="7" width="3.5" height="13" rx="1"/><rect x="16.5" y="3" width="3.5" height="17" rx="1"/>', res: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', build: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
 db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>', spark: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', flow: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h6a4 4 0 0 1 4 4v6"/>', wave: '<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>', ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', tag: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>', contract: '<path d="M7 3h10v18H7z"/><path d="M10 8h4M10 12h4M10 16h2"/>', gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-5"/>'
};
U.NAV = [
 ['paper', ['The paper · overview', 'الورقة · نظرة عامة'], 'paper', ['Paper', 'الورقة']],
 ['arch', ['Figure 1 · architecture', 'الشكل 1 · المعمارية'], 'arch', ['Paper', 'الورقة']],
 ['eng', ['C1 · Contract-driven engineering', 'م1 · هندسة مبنية على العقود'], 'contract', ['Method', 'المنهجية']],
 ['ml', ['C2 · Closed-loop ML', 'م2 · تعلم آلة بحلقة مغلقة'], 'ml', ['Method', 'المنهجية']],
 ['auto', ['C3 · Capacity Autopilot', 'م3 · الطيار الآلي للسعة'], 'auto', ['Method', 'المنهجية'], 1],
 ['trust', ['C4 · Trust Score & gated AI', 'م4 · مؤشر الثقة والذكاء المقيّد'], 'trust', ['Method', 'المنهجية'], 1],
 ['pbi', ['C5 · Power BI report', 'م5 · تقرير Power BI'], 'pbi', ['Delivery', 'التسليم']],
 ['results', ['Experiments & results', 'التجارب والنتائج'], 'res', ['Delivery', 'التسليم']],
 ['build', ['Implementation guide', 'دليل التنفيذ'], 'build', ['Delivery', 'التسليم']]
];

// ---------- charts ----------
U.line = (svg, S, o = {}) => {
 const W = svg.clientWidth || 640, H = o.h || 220, pl = o.pl ?? 42, pr = 12, pt = 12, pb = 26, n = S[0].d.length;
 const mn = o.min ?? Math.min(0, ...S.flatMap(s => s.d)), mx = o.max ?? Math.max(...S.flatMap(s => s.d)) * 1.08;
 const X = o.cols ? (i => pl + (i + .5) * (W - pl - pr) / n) : (i => pl + i * (W - pl - pr) / Math.max(1, n - 1)), Y = v => pt + (1 - (v - mn) / (mx - mn || 1)) * (H - pt - pb);
 let g = '';
 (o.ticks || [mn, mn + (mx - mn) / 2, mx]).forEach(t => { g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(t)}" y2="${Y(t)}" style="stroke:var(--line)"/><text x="${pl - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="10.5" style="fill:var(--mut)">${o.tf ? o.tf(t) : fmt(t)}</text>`; });
 (o.xl || []).forEach(([i, t]) => { g += `<text x="${X(i)}" y="${H - 6}" text-anchor="middle" font-size="10.5" style="fill:var(--mut)">${t}</text>`; });
 (o.bands || []).forEach(b => { g += `<rect x="${X(b.from)}" width="${X(b.to) - X(b.from)}" y="${pt}" height="${H - pt - pb}" style="fill:${b.c}" opacity="${b.o ?? .08}"/>`; });
 (o.cols || []).forEach(c => { const bw = Math.max(3, (W - pl - pr) / n * .56); c.d.forEach((v, i) => { g += `<rect class="${o.colClass || ''}" data-i="${i}" x="${X(i) - bw / 2}" y="${Y(v)}" width="${bw}" height="${Y(mn) - Y(v)}" rx="2" style="fill:${typeof c.c === 'function' ? c.c(i) : c.c}"/>`; }); });
 S.forEach(s => { const pts = s.d.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
  if(s.area) g += `<defs><linearGradient id="g${s.id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".32"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient></defs><path d="M${X(0)},${Y(mn)} L${pts.join(' L')} L${X(n - 1)},${Y(mn)} Z" fill="url(#g${s.id})"/>`;
  g += `<polyline points="${pts.join(' ')}" fill="none" stroke="${s.c}" stroke-width="${s.w || 2.2}" stroke-linejoin="round" stroke-linecap="round" ${s.dash ? 'stroke-dasharray="5 5"' : ''}/>`;
  if(s.dots) s.d.forEach((v, i) => { g += `<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${s.c}"/>`; }); });
 (o.lines || []).forEach(l => { g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(l.v)}" y2="${Y(l.v)}" stroke="${l.c}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${W - pr}" y="${Y(l.v) - 6}" text-anchor="end" font-size="10.5" font-weight="700" fill="${l.c}">${l.t}</text>`; });
 svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px'; svg.innerHTML = g; return {X, Y};
};
U.donut = (parts, size = 150, th = 22, center = '', sub = '') => { const r = (size - th) / 2, C = 2 * Math.PI * r, tot = parts.reduce((s, p) => s + p.v, 0); let off = 0;
 return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" style="stroke:var(--panel3)" stroke-width="${th}"/>${parts.map((p, k) => { const l = p.v / tot * C, s = `<circle class="dseg" data-k="${k}" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${th}" stroke-dasharray="${Math.max(0, l - 2)} ${C - l + 2}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size / 2} ${size / 2})" style="opacity:${p.dim ? .25 : 1};transition:opacity .2s"/>`; off += l; return s; }).join('')}<text x="50%" y="${sub ? '47%' : '52%'}" text-anchor="middle" dominant-baseline="middle" font-size="${size / 9.5}" font-weight="700" style="fill:var(--ink)">${center}</text>${sub ? `<text x="50%" y="62%" text-anchor="middle" font-size="${size / 13}" style="fill:var(--mut)">${sub}</text>` : ''}</svg>`; };
U.spark = (d, c = '#118dff', w = 110, h = 30) => { const mx = Math.max(...d), mn = Math.min(...d), X = i => i * w / (d.length - 1), Y = v => h - 3 - (v - mn) / ((mx - mn) || 1) * (h - 6);
 return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="M0,${h} L${d.map((v, i) => X(i) + ',' + Y(v)).join(' L')} L${w},${h} Z" fill="${c}" opacity=".12"/><polyline fill="none" stroke="${c}" stroke-width="1.8" points="${d.map((v, i) => X(i) + ',' + Y(v)).join(' ')}"/></svg>`; };
U.heat = v => { const s = [[0, [219, 234, 254]], [.45, [96, 165, 250]], [.7, [15, 108, 189]], [.85, [245, 158, 11]], [1, [220, 38, 38]]]; v = Math.max(0, Math.min(1, v)); let i = 0; while(i < s.length - 2 && v > s[i + 1][0]) i++; const [a, ca] = s[i], [b, cb] = s[i + 1], t = (v - a) / (b - a); return `rgb(${ca.map((x, k) => Math.round(x + (cb[k] - x) * t)).join(',')})`; };
U.ring = (v, c) => { const r = 26, C = 2 * Math.PI * r; return `<div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r}" fill="none" style="stroke:var(--panel3)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${v / 100 * C} ${C}"/></svg><b>${Math.round(v)}</b></div>`; };
U.tb = v => `<span class="tbadge ${v >= 90 ? 'hi' : v >= 75 ? 'md' : 'lo'}"><i>✓</i>${L('Trust', 'الثقة')} ${Math.round(v)}</span>`;
U.tabs = (k, items, cur) => `<div class="tabs" role="tablist">${items.map(([id, n]) => `<button role="tab" data-${k}="${id}" aria-selected="${cur === id}" type="button">${n}</button>`).join('')}</div>`;
U.bindTabs = (root, k, set) => root.querySelector('.tabs').addEventListener('click', e => { const b = e.target.closest(`[data-${k}]`); if(!b) return; root.querySelectorAll(`[data-${k}]`).forEach(x => x.setAttribute('aria-selected', x === b)); set(b.dataset[k]); });

// ---------- code ----------
const RX = {
 python: /(#[^\n]*)|("""[\s\S]*?"""|f?"[^"\n]*"|f?'[^'\n]*')|(@[\w.]+)|\b(from|import|as|def|return|if|else|elif|for|in|not|and|or|None|True|False|with|lambda|class|while|yield|try|except|raise)\b|\b(\d+(?:\.\d+)?)\b/g,
 sql: /(--[^\n]*)|('[^'\n]*')|(@\w+)|\b(SELECT|FROM|WHERE|AND|OR|JOIN|LEFT|ON|GROUP|BY|ORDER|MERGE|INTO|USING|WHEN|MATCHED|THEN|UPDATE|SET|INSERT|VALUES|NOT|AS|CREATE|TABLE|VIEW|WITH|CASE|END|IS|NULL|IN|OVER|PARTITION|COUNT|SUM|AVG|MAX|MIN|DISTINCT|HAVING|LIMIT|TOP)\b|\b(\d+(?:\.\d+)?)\b/g,
 kql: /(\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*')|(\|)|\b(where|summarize|by|bin|extend|project|render|take|join|on|ago|count|avg|percentile|series_decompose_anomalies|make-series|from|to|step|timechart)\b|\b(\d+(?:\.\d+)?[mhd]?)\b/g,
 dax: /(\/\/[^\n]*|--[^\n]*)|("[^"\n]*")|(\[[^\]\n]+\])|\b(VAR|RETURN|CALCULATE|DIVIDE|SUM|SUMX|FILTER|ALL|ALLSELECTED|SELECTEDVALUE|IF|SWITCH|TRUE|DATEADD|SAMEPERIODLASTYEAR|TOTALYTD|KEEPFILTERS|REMOVEFILTERS|VALUES|USERPRINCIPALNAME|CALCULATETABLE|COALESCE|MAX|MIN|FORMAT|BLANK|ISBLANK)\b|\b(\d+(?:\.\d+)?)\b/g,
 yaml: /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|(^\s*-?\s*[\w.]+(?=:))|\b(true|false|null)\b|\b(\d+(?:\.\d+)?%?)\b/gm,
 json: /("[^"\n]*")(?=\s*:)|("[^"\n]*")|()|\b(true|false|null)\b|\b(-?\d+(?:\.\d+)?)\b/g,
 bash: /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|(\$\{?\w+\}?)|\b(curl|az|fab|git|pip|python|export)\b|(--?[\w-]+)/g
};
const CLS = {python: ['cc', 'cs', 'cd', 'ck', 'cn'], sql: ['cc', 'cs', 'cd', 'ck', 'cn'], kql: ['cc', 'cs', 'cf', 'ck', 'cn'], dax: ['cc', 'cs', 'cd', 'ck', 'cn'], yaml: ['cc', 'cs', 'ck', 'cf', 'cn'], json: ['ck', 'cs', 'cc', 'cf', 'cn'], bash: ['cc', 'cs', 'cd', 'ck', 'cf']};
U.hl = (src, lang) => { const re = RX[lang]; if(!re) return esc(src); let out = '', last = 0; re.lastIndex = 0;
 src.replace(re, (m, ...g) => { const i = g[g.length - 2]; if(!m) return m; out += esc(src.slice(last, i)); const k = g.slice(0, 5).findIndex(x => x !== undefined && x !== ''); out += `<span class="${CLS[lang][k] || ''}">${esc(m)}</span>`; last = i + m.length; return m; });
 return out + esc(src.slice(last)); };
U.code = (file, src, lang) => `<div class="code"><div class="codeh"><span>${esc(file)}</span><button type="button" data-cp>${L('Copy', 'نسخ')}</button></div><pre>${U.hl(src, lang)}</pre></div>`;
U.bindCopy = root => root.querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', () => { try { navigator.clipboard.writeText(b.closest('.code').querySelector('pre').textContent).then(() => { b.textContent = '✓'; }, () => {}); } catch(e) {} }));
U.tip = (html, e) => { const t = $('#tip'); if(!html){ t.style.display = 'none'; return; } t.innerHTML = html; t.style.display = 'block'; const x = Math.min(innerWidth - t.offsetWidth - 10, e.clientX + 14), y = Math.min(innerHeight - t.offsetHeight - 10, e.clientY + 14); t.style.left = x + 'px'; t.style.top = y + 'px'; };

// ---------- shell ----------
function shell(){
 const r = document.documentElement; r.lang = U.lang; r.dir = U.lang === 'ar' ? 'rtl' : 'ltr';
 $('#lang').textContent = U.lang === 'ar' ? 'English' : 'العربية';
 $('#bsub').textContent = L('Trust-gated · capacity-aware Fabric', 'منصة Fabric مقيّدة بالثقة وواعية بالسعة');
 let h = '', g = '';
 U.NAV.forEach(([id, n, ic, grp, isNew]) => { if(grp[0] !== g){ g = grp[0]; h += `<div class="rh">${L(...grp)}</div>`; } h += `<a class="rl" href="#${id}" data-v="${id}">${I(U.IC[ic])}<span>${L(...n)}</span>${isNew ? `<span class="tag">${L('NEW', 'جديد')}</span>` : ''}</a>`; });
 $('#nav').innerHTML = h;
 $('#railf').innerHTML = `<b>${L('Applied research prototype', 'نموذج بحث تطبيقي')}</b><br>${L('All figures are simulated for demonstration.', 'كل الأرقام محاكاة لأغراض العرض.')}<br><br>Abdulaziz Al-Harbi · 2026`;
}
function route(){
 U.clean.forEach(f => { try { f(); } catch(e) {} }); U.clean = []; U.redraw = null; U.tip(null);
 const id = U.V[(location.hash || '#paper').slice(1)] ? (location.hash || '#paper').slice(1) : 'paper', n = U.NAV.find(x => x[0] === id);
 document.querySelectorAll('#nav .rl').forEach(a => a.dataset.v === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 $('#cr1').textContent = L(...n[3]); $('#cr2').textContent = L(...n[1]);
 const p = $('#page'); p.innerHTML = ''; window.scrollTo(0, 0);
 U.V[id](p); U.redraw && U.redraw();
 $('#rail').classList.remove('open'); $('#scrim').classList.remove('on');
}
U.route = route;
addEventListener('hashchange', route);
addEventListener('resize', () => { clearTimeout(U._r); U._r = setTimeout(() => U.redraw && U.redraw(), 120); });
document.addEventListener('DOMContentLoaded', () => {
 shell();
 $('#lang').addEventListener('click', () => { U.lang = U.lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lumen.lang', U.lang); } catch(e) {} shell(); route(); });
 $('#theme').addEventListener('click', () => { const r = document.documentElement, cur = r.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); r.dataset.theme = cur === 'dark' ? 'light' : 'dark'; setTimeout(() => U.redraw && U.redraw(), 30); });
 $('#menu').addEventListener('click', () => { $('#rail').classList.toggle('open'); $('#scrim').classList.toggle('on'); });
 $('#scrim').addEventListener('click', () => { $('#rail').classList.remove('open'); $('#scrim').classList.remove('on'); });
 route();
});
})();
