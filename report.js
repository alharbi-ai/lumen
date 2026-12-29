// Lumen C5: a Power BI style report on the certified semantic model (cross-filtering, RLS, trust badges, Copilot narrative).
(() => {
const {L, esc, fmt, $} = U;
const PAL = ['#118dff', '#12239e', '#e66c37', '#6b007b', '#e044a7', '#744ec2', '#d9b300', '#d64550'];
const SUBS = [['Retail', 'التجزئة', .55, 28.4], ['Logistics', 'اللوجستية', .22, 19.1], ['Real Estate', 'العقارات', .13, 41.6], ['Hospitality', 'الضيافة', .10, 23.8]];
const REGS = [['Riyadh', 'الرياض', .38, 2.2, 1.9], ['Makkah', 'مكة المكرمة', .26, .9, 2.4], ['Eastern', 'الشرقية', .17, 3.4, 1.7], ['Madinah', 'المدينة المنورة', .07, 1.2, 1.4], ['Qassim', 'القصيم', .05, 1.6, 1.0], ['Asir', 'عسير', .04, 1.6, 3.4], ['Tabuk', 'تبوك', .03, .6, .6]];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], MON_AR = ['ينا', 'فبر', 'مار', 'أبر', 'ماي', 'يون', 'يول', 'أغس', 'سبت', 'أكت', 'نوف', 'ديس'];
const BASE = [212, 224, 248, 231, 239, 228, 236, 244, 252, 261, 270, 288];
const h = (a, b, c) => { const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return x - Math.floor(x); };
const rev = (m, s, r) => BASE[m] * SUBS[s][2] * REGS[r][2] * (0.92 + h(m, s, r) * 0.16);
const CAT = [['Electronics', 'الإلكترونيات', .27, 21], ['Grocery', 'البقالة', .24, 18], ['Fashion', 'الأزياء', .16, 44], ['Home', 'المنزل', .13, 33], ['Beauty', 'التجميل', .09, 47], ['Toys', 'الألعاب', .06, 36], ['Other', 'أخرى', .05, 25]];

U.V.pbi = p => {
 const S = U.st.pbi = U.st.pbi || {page: 'exec', sub: null, reg: null, mon: null, role: 'cfo', fp: true};
 const role = () => S.role === 'rm' ? {sub: 0, reg: 0} : {sub: null, reg: null};
 const subOk = s => (role().sub === null || role().sub === s) && (S.sub === null || S.sub === s), regOk = r => (role().reg === null || role().reg === r) && (S.reg === null || S.reg === r), monOk = m => S.mon === null || S.mon === m;
 const sum = (fm, fs, fr) => { let t = 0; for(let m = 0; m < 12; m++) if(fm(m)) for(let s = 0; s < 4; s++) if(fs(s)) for(let r = 0; r < 7; r++) if(fr(r)) t += rev(m, s, r); return t; };
 const total = (o = {}) => sum(o.m || monOk, o.s || subOk, o.r || regOk);
 p.innerHTML = `<div class="ph"><div><span class="kick">${L('C5 · delivery', 'م5 · التسليم')}</span><h2>${L('Group Performance · Power BI report', 'أداء المجموعة · تقرير Power BI')}</h2><p>${L('Built on the certified Direct Lake model. Click any bar, slice or region to cross-filter, switch the RLS role, and read the Copilot narrative that updates with every filter. Every visual carries the Trust Score of the data behind it.', 'مبني على نموذج Direct Lake المعتمد. اضغط أي عمود أو شريحة أو منطقة للفلترة المتقاطعة، وبدّل دور RLS، واقرأ ملخص Copilot اللي يتحدث مع كل فلتر. وكل مرئي يحمل مؤشر ثقة البيانات اللي وراه.')}</p></div></div>
 <div class="rpt"><div class="rptbar"><span class="rn">${L('Group Performance', 'أداء المجموعة')}</span><span class="pill ok">✓ ${L('Certified', 'معتمد')}</span><span class="pill info">Direct Lake</span><span class="pill" style="background:#c2410c;color:#fff;border:0">Confidential</span><span class="sp"></span><span class="mut">${L('Refreshed 06:12 · gold v118', 'تحديث 06:12 · gold v118')}</span><button class="ib" id="fpB" type="button" aria-label="Filters" title="${L('Filters', 'الفلاتر')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg></button></div>
  <div class="slc" id="slc"></div>
  <div class="rptb ${S.fp ? '' : 'nofp'}" id="rb"><div class="cv" id="cv"></div><aside class="fpane" id="fp"></aside></div>
  <div class="pages">${[['exec', L('Executive overview', 'النظرة التنفيذية')], ['sales', L('Sales deep dive', 'تحليل المبيعات')], ['ops', L('Operations', 'العمليات')], ['health', L('Data health', 'صحة البيانات')]].map(([k, n]) => `<button data-pg="${k}" aria-selected="${S.page === k}" type="button">${n}</button>`).join('')}</div></div>
 <div class="grid g3 sec">${[[L('One model, many audiences', 'نموذج واحد لجماهير متعددة'), L('The same report serves the CFO and a regional manager; RLS on the model decides the rows, so there is no report per region.', 'نفس التقرير يخدم المدير المالي ومدير المنطقة، وRLS في النموذج يحدد الصفوف، فما فيه تقرير لكل منطقة.')], [L('Measures, not columns', 'مقاييس مو أعمدة'), L('All KPIs are DAX measures in the shared model (Revenue, vs Target, YoY, Margin %), so every report agrees.', 'كل المؤشرات مقاييس DAX في النموذج المشترك (الإيرادات ومقابل المستهدف والنمو السنوي والهامش)، فكل التقارير تتفق.')], [L('Trust on the canvas', 'الثقة على اللوحة'), L('A visual whose source drops below the threshold shows an amber badge before anyone presents the number.', 'المرئي اللي ينزل مؤشر ثقة مصدره تحت الحد يظهر بشارة صفراء قبل ما أحد يعرض الرقم.')]].map(([a, b]) => `<div class="card"><b>${a}</b><p class="note" style="margin:6px 0 0">${b}</p></div>`).join('')}</div>
 <div class="grid g2 sec">${U.code('SM Group Performance · measures (DAX)', `Revenue := SUM ( fact_sales[net_amount_sar] )

Revenue vs Target % :=
VAR Rev = [Revenue]
VAR Tgt = SUM ( fact_target[target_sar] )
RETURN DIVIDE ( Rev - Tgt, Tgt )

Revenue YoY % :=
VAR LY = CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( dim_date[date] ) )
RETURN DIVIDE ( [Revenue] - LY, LY )

Gross Margin % := DIVIDE ( [Revenue] - [Cost of Sales], [Revenue] )

Trust Badge :=                         // shown in every visual header
VAR t = MIN ( trust_score[score] )     // filtered to the tables the visual uses
RETURN SWITCH ( TRUE (), t >= 90, "●", t >= 75, "◐", "○" )`, 'dax')}${U.code('SM Group Performance · RLS roles (DAX)', `// Role: RegionalManager — dynamic, from a mapping table
[region] IN
    CALCULATETABLE (
        VALUES ( dim_user_scope[region] ),
        dim_user_scope[upn] = USERPRINCIPALNAME ()
    )

// Role: Subsidiary — one subsidiary per security group
[subsidiary] = "Retail"

// Object-level security on fact_sales[cost_sar] for external roles`, 'dax')}</div>`;
 const T = (on, ...a) => { const el = $('#tip'); };
 const vz = (cls, title, sub, body, trust = 97) => `<div class="vz ${cls}"><div class="vt">${title}${sub ? `<span class="vs">${sub}</span>` : ''}</div><div class="vh"><span title="Focus">⤢</span><span title="More">⋯</span></div>${body}<div class="trustv">${U.tb(trust)}</div></div>`;
 const fm = v => v >= 1000 ? (v / 1000).toFixed(2) + 'B' : v.toFixed(1) + 'M';
 const slicers = () => { const lock = S.role === 'rm';
  $('#slc').innerHTML = `<span class="sll">${L('YEAR', 'السنة')}</span><button class="slb" aria-pressed="true" type="button">2026</button><span class="sll" style="margin-inline-start:10px">${L('SUBSIDIARY', 'الشركة')}</span>${SUBS.map((s, i) => `<button class="slb" data-s="${i}" aria-pressed="${S.sub === i}" ${lock && i !== 0 ? 'disabled' : ''} type="button">${L(s[0], s[1])}</button>`).join('')}<span class="sll" style="margin-inline-start:10px">${L('MONTH', 'الشهر')}</span><button class="slb" aria-pressed="${S.mon !== null}" type="button" id="monB">${S.mon === null ? L('All', 'الكل') : L(MON[S.mon], MON_AR[S.mon])}</button><span class="sp" style="flex:1"></span><button class="slb" id="rst" type="button">↺ ${L('Reset', 'إعادة')}</button>`;
  $('#slc').querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.s; S.sub = S.sub === i ? null : i; render(); }));
  $('#rst').addEventListener('click', () => { S.sub = S.reg = S.mon = null; render(); }); $('#monB').addEventListener('click', () => { S.mon = null; render(); }); };
 const fpane = () => { const f = []; if(S.sub !== null) f.push([L('Subsidiary', 'الشركة'), L(SUBS[S.sub][0], SUBS[S.sub][1])]); if(S.reg !== null) f.push([L('Region', 'المنطقة'), L(REGS[S.reg][0], REGS[S.reg][1])]); if(S.mon !== null) f.push([L('Month', 'الشهر'), L(MON[S.mon], MON_AR[S.mon])]);
  $('#fp').innerHTML = `<h4>${L('Filters', 'الفلاتر')}<span class="mut">${f.length}</span></h4>${f.length ? f.map(([a, b]) => `<div class="fcard"><b>${a}</b><small>${L('is', '=')} ${b}</small></div>`).join('') : `<div class="fcard"><small>${L('No filters. Click a visual to cross-filter.', 'بدون فلاتر. اضغط أي مرئي للفلترة.')}</small></div>`}
   <h4 style="margin-top:14px">${L('View as (RLS)', 'العرض كـ (RLS)')}</h4>${[['cfo', L('Group CFO · all data', 'المدير المالي · كل البيانات')], ['rm', L('Retail · Riyadh manager', 'مدير التجزئة · الرياض')]].map(([k, n]) => `<label class="fcard" style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="radio" name="role" value="${k}" ${S.role === k ? 'checked' : ''}> <span style="font-size:12px">${n}</span></label>`).join('')}
   ${S.role === 'rm' ? `<div class="note" style="margin-top:6px">${L('RLS role RegionalManager is applied by the model: only Retail · Riyadh rows exist for this user.', 'دور RLS «RegionalManager» يطبّقه النموذج: لهذا المستخدم فقط صفوف التجزئة في الرياض.')}</div>` : ''}
   <h4 style="margin-top:14px">${L('Model', 'النموذج')}</h4><div class="fcard"><b>SM Group Performance</b><small>Direct Lake · 9 tables · 42 measures</small></div>`;
  $('#fp').querySelectorAll('[name=role]').forEach(r => r.addEventListener('change', () => { S.role = r.value; S.sub = S.reg = null; render(); })); };

 function exec(){
  const tot = total(), ly = tot * .918, tgt = tot / 1.034, marg = SUBS.reduce((a, s, i) => a + (subOk(i) ? s[3] * total({s: x => x === i && subOk(x)}) : 0), 0) / (tot || 1);
  const monthly = MON.map((_, m) => sum(x => x === m, subOk, regOk)), mt = monthly.map((v, m) => v / (1.02 + h(m, 9, 9) * .04)), mly = monthly.map(v => v * .918);
  const ord = tot * 0.0019;
  $('#cv').innerHTML = [
   vz('c3', L('Revenue', 'الإيرادات'), S.mon === null ? 'YTD' : L(MON[S.mon], MON_AR[S.mon]), `<div class="kc"><span class="kvv">SAR ${fm(tot)}</span><span class="kd up">▲ ${fmt((tot / ly - 1) * 100, 1)}% ${L('vs LY', 'عن العام الماضي')}</span><span class="tgt">${L('Target', 'المستهدف')} SAR ${fm(tgt)} · <b style="color:var(--ok)">+${fmt((tot / tgt - 1) * 100, 1)}%</b></span>${U.spark(monthly, '#118dff', 200, 34)}</div>`, 97),
   vz('c3', L('Gross margin', 'الهامش الإجمالي'), '%', `<div class="kc"><span class="kvv">${fmt(marg, 1)}%</span><span class="kd up">▲ 0.7 pt</span><span class="tgt">${L('Target', 'المستهدف')} 28.0%</span>${U.spark(MON.map((_, i) => marg - 1 + i * .09 + h(i, 2, 2) * .5), '#12239e', 200, 34)}</div>`, 96),
   vz('c3', L('Orders', 'الطلبات'), L('count', 'العدد'), `<div class="kc"><span class="kvv">${fmt(ord, 2)}M</span><span class="kd up">▲ 5.4%</span><span class="tgt">${L('Avg basket', 'متوسط السلة')} SAR ${fmt(tot * 1e6 / (ord * 1e6), 0)}</span>${U.spark(monthly.map((v, i) => v * (1 + h(i, 4, 1) * .1)), '#e66c37', 200, 34)}</div>`, 95),
   vz('c3', L('Forecast · next quarter', 'التوقع · الربع القادم'), L('from C2 model', 'من نموذج م2'), `<div class="kc"><span class="kvv">SAR ${fm(monthly.slice(9).reduce((a, b) => a + b, 0) * 1.06)}</span><span class="kd up">▲ 6.0% ${L('QoQ', 'ربعيًا')}</span><span class="tgt">MAPE 7.6% · ${L('model v7', 'النموذج v7')}</span>${U.spark([...monthly.slice(6), ...[1.02, 1.05, 1.08].map(f => monthly[11] * f)], '#744ec2', 200, 34)}</div>`, 88),
   vz('c8', L('Revenue by month vs target and last year', 'الإيرادات حسب الشهر مقابل المستهدف والعام الماضي'), L('SAR M · click a column', 'مليون ريال · اضغط عمود'), `<svg class="ch" id="combo"></svg><div class="legend"><span><i style="background:#118dff"></i>${L('Revenue', 'الإيرادات')}</span><span><i style="background:#e66c37"></i>${L('Target', 'المستهدف')}</span><span><i style="background:#9aa4b2"></i>${L('Last year', 'العام الماضي')}</span></div>`, 97),
   vz('c4', L('Revenue by subsidiary', 'الإيرادات حسب الشركة'), L('click to filter', 'اضغط للفلترة'), `<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div id="dn"></div><div id="dnl" style="flex:1;min-width:130px"></div></div>`, 97),
   vz('c5', L('Revenue by region', 'الإيرادات حسب المنطقة'), L('bubble = revenue · colour = YoY', 'الفقاعة = الإيرادات · اللون = النمو'), `<svg class="ch" id="map" viewBox="0 0 420 250" style="height:250px"></svg>`, 94),
   vz('c7', L('Subsidiary scorecard', 'بطاقة أداء الشركات'), '', `<div class="tw"><table class="mtx" id="mtx"></table></div>`, 96),
   `<div class="vz c8 copilot"><div class="vt">✦ ${L('Copilot summary', 'ملخص Copilot')}<span class="vs">${L('generated from the visible data · trust-gated', 'مولّد من البيانات الظاهرة · مقيّد بالثقة')}</span></div><div class="narr" id="narr"></div></div>`,
   vz('c4', L('Category mix', 'توزيع الفئات'), L('share of revenue', 'حصة الإيرادات'), `<div id="cat"></div>`, 97)
  ].join('');
  // donut
  const sv = SUBS.map((s, i) => total({s: x => x === i && subOk(x)}));
  $('#dn').innerHTML = U.donut(SUBS.map((s, i) => ({v: Math.max(.001, sv[i]), c: PAL[i], dim: S.sub !== null && S.sub !== i})), 150, 24, 'SAR ' + fm(tot), L('total', 'الإجمالي'));
  $('#dnl').innerHTML = SUBS.map((s, i) => `<div class="bub" data-s="${i}" style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin:6px 0;opacity:${S.sub !== null && S.sub !== i ? .35 : 1}"><i style="width:10px;height:10px;border-radius:2px;background:${PAL[i]}"></i>${L(s[0], s[1])}<b style="margin-inline-start:auto">${fm(sv[i])}</b></div>`).join('');
  $('#dn').querySelectorAll('.dseg').forEach(c => c.addEventListener('click', () => { const i = +c.dataset.k; if(role().sub !== null) return; S.sub = S.sub === i ? null : i; render(); }));
  $('#dnl').querySelectorAll('[data-s]').forEach(c => c.addEventListener('click', () => { const i = +c.dataset.s; if(role().sub !== null) return; S.sub = S.sub === i ? null : i; render(); }));
  // map
  const rv = REGS.map((r, i) => total({r: x => x === i && regOk(x)})), mx = Math.max(...rv, 1);
  let m = `<path d="M60,40 L250,20 L330,60 L395,120 L380,170 L300,200 L250,240 L170,235 L120,200 L80,150 L40,90 Z" style="fill:var(--panel2);stroke:var(--line2)" stroke-width="1.5"/>`;
  REGS.forEach((r, i) => { const x = 40 + r[3] * 95, y = 20 + r[4] * 60, rr = 6 + Math.sqrt(rv[i] / mx) * 34, yoy = 4 + h(i, 3, 3) * 9, dim = S.reg !== null && S.reg !== i;
   m += `<g class="bub" data-r="${i}" style="opacity:${dim ? .25 : 1}"><circle cx="${x}" cy="${y}" r="${rr}" fill="${yoy > 9 ? '#118dff' : yoy > 6.5 ? '#6aaeff' : '#b7d6ff'}" fill-opacity=".85" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + rr + 13}" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--ink)">${L(r[0], r[1])}</text>${rv[i] / mx > .2 ? `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${fm(rv[i])}</text>` : ''}</g>`; });
  $('#map').innerHTML = m;
  $('#map').querySelectorAll('[data-r]').forEach(g => { const i = +g.dataset.r; g.addEventListener('click', () => { if(role().reg !== null) return; S.reg = S.reg === i ? null : i; render(); }); g.addEventListener('mousemove', e => U.tip(`<b>${L(REGS[i][0], REGS[i][1])}</b>${L('Revenue', 'الإيرادات')}: SAR ${fm(rv[i])}<br>${L('Share', 'الحصة')}: ${fmt(rv[i] / (tot || 1) * 100, 1)}%`, e)); g.addEventListener('mouseleave', () => U.tip(null)); });
  // matrix
  const rows = SUBS.map((s, i) => { const v = total({s: x => x === i && subOk(x)}); return {i, n: L(s[0], s[1]), v, vt: 1.5 + h(i, 5, 5) * 5 - (i === 3 ? 4.2 : 0), mg: s[3] + (h(i, 7, 7) - .5), yoy: 4 + h(i, 6, 6) * 8 - (i === 3 ? 3 : 0)}; }).filter(r => subOk(r.i));
  const mxv = Math.max(...rows.map(r => r.v), 1);
  $('#mtx').innerHTML = `<thead><tr><th>${L('Subsidiary', 'الشركة')}</th><th class="num">${L('Revenue', 'الإيرادات')}</th><th class="num">${L('vs Target', 'مقابل المستهدف')}</th><th class="num">${L('Margin', 'الهامش')}</th><th class="num">YoY</th></tr></thead><tbody>${rows.map(r => `<tr class="bub" data-s="${r.i}"><td><b>${r.n}</b></td><td class="num"><div style="display:flex;align-items:center;gap:6px;justify-content:flex-end"><span style="display:inline-block;height:10px;width:${r.v / mxv * 70}px;background:#118dff;border-radius:2px"></span>${fm(r.v)}</div></td><td class="num"><span class="cf1" style="background:${r.vt >= 0 ? 'var(--ok-bg)' : 'var(--bad-bg)'};color:${r.vt >= 0 ? 'var(--ok)' : 'var(--bad)'}">${r.vt >= 0 ? '▲' : '▼'} ${fmt(Math.abs(r.vt), 1)}%</span></td><td class="num">${fmt(r.mg, 1)}%</td><td class="num">${fmt(r.yoy, 1)}%</td></tr>`).join('')}<tr><td><b>${L('Total', 'الإجمالي')}</b></td><td class="num"><b>${fm(rows.reduce((a, r) => a + r.v, 0))}</b></td><td class="num"><b>+${fmt((tot / tgt - 1) * 100, 1)}%</b></td><td class="num"><b>${fmt(marg, 1)}%</b></td><td class="num"><b>${fmt((tot / ly - 1) * 100, 1)}%</b></td></tr></tbody>`;
  $('#mtx').querySelectorAll('tr[data-s]').forEach(tr => tr.addEventListener('click', () => { if(role().sub !== null) return; const i = +tr.dataset.s; S.sub = S.sub === i ? null : i; render(); }));
  // categories
  $('#cat').innerHTML = CAT.map((c, i) => `<div style="display:grid;grid-template-columns:90px minmax(0,1fr) 44px;gap:8px;align-items:center;font-size:12.3px;margin:5px 0"><span>${L(c[0], c[1])}</span><span style="height:12px;border-radius:2px;background:${PAL[i % PAL.length]};width:${c[2] / .27 * 100}%"></span><b class="num">${fmt(c[2] * 100, 0)}%</b></div>`).join('');
  // narrative
  const best = rows.slice().sort((a, b) => b.yoy - a.yoy)[0], worst = rows.slice().sort((a, b) => a.vt - b.vt)[0], topR = rv.indexOf(Math.max(...rv));
  $('#narr').innerHTML = `${L('Revenue', 'الإيرادات')} ${S.mon === null ? L('year to date', 'منذ بداية السنة') : L('in ' + MON[S.mon], 'في ' + MON_AR[S.mon])} ${L('is', 'بلغت')} <b>SAR ${fm(tot)}</b>, <b>${fmt((tot / tgt - 1) * 100, 1)}% ${L('above target', 'فوق المستهدف')}</b> ${L('and', 'و')} ${fmt((tot / ly - 1) * 100, 1)}% ${L('above last year', 'فوق العام الماضي')}. ${best ? `<b>${best.n}</b> ${L('grew fastest', 'الأسرع نموًا')} (${fmt(best.yoy, 1)}% YoY)` : ''}${topR >= 0 && rv[topR] ? `, ${L('and', 'و')} <b>${L(REGS[topR][0], REGS[topR][1])}</b> ${L('is the largest region at', 'أكبر منطقة بحصة')} ${fmt(rv[topR] / (tot || 1) * 100, 0)}%` : ''}. ${worst && worst.vt < 0 ? `⚠ <b>${worst.n}</b> ${L('is', 'أقل من المستهدف بـ')} ${fmt(Math.abs(worst.vt), 1)}%${L(' below target; margin pressure from higher operating costs in Q4.', '؛ ضغط على الهامش بسبب ارتفاع التكاليف التشغيلية في الربع الرابع.')}` : ''} <span class="mut">${L('Sources: fact_sales (trust 97), fact_target (trust 96). Forecast card uses pred_demand (trust 88, below 90: shown, but excluded from this summary).', 'المصادر: fact_sales (ثقة 97) وfact_target (ثقة 96). بطاقة التوقع تستخدم pred_demand (ثقة 88، أقل من 90: تظهر لكنها مستبعدة من هذا الملخص).')}</span>`;
  U.redraw = () => { const s = $('#combo'); if(!s) return; const lb = U.lang === 'ar' ? MON_AR : MON;
   const r = U.line(s, [{id: 't', d: mt, c: '#e66c37', w: 2.4}, {id: 'l', d: mly, c: '#9aa4b2', dash: 1, w: 1.8}], {min: 0, max: Math.max(...monthly) * 1.15, h: 250, cols: [{d: monthly, c: i => S.mon === null || S.mon === i ? '#118dff' : '#118dff44'}], colClass: 'colb', tf: t => fmt(t), xl: lb.map((x, i) => [i, x])});
   s.querySelectorAll('.colb').forEach(c => { const i = +c.dataset.i; c.style.cursor = 'pointer'; c.addEventListener('click', () => { S.mon = S.mon === i ? null : i; render(); }); c.addEventListener('mousemove', e => U.tip(`<b>${L(MON[i], MON_AR[i])} 2026</b>${L('Revenue', 'الإيرادات')}: SAR ${fm(monthly[i])}<br>${L('Target', 'المستهدف')}: SAR ${fm(mt[i])}<br>${L('Last year', 'العام الماضي')}: SAR ${fm(mly[i])}`, e)); c.addEventListener('mouseleave', () => U.tip(null)); }); };
 }
 function sales(){
  const tot = total(), price = tot * .021, vol = tot * .038, mix = -tot * .006, ly = tot - price - vol - mix;
  $('#cv').innerHTML = [
   vz('c6', L('Revenue bridge vs last year', 'جسر الإيرادات مقابل العام الماضي'), L('price · volume · mix', 'السعر · الحجم · المزيج'), `<svg class="ch" id="wf" viewBox="0 0 520 250" style="height:250px"></svg>`, 95),
   vz('c6', L('Category: revenue vs margin', 'الفئة: الإيرادات مقابل الهامش'), L('bubble = revenue', 'الفقاعة = الإيرادات'), `<svg class="ch" id="sc" viewBox="0 0 520 250" style="height:250px"></svg>`, 96),
   vz('c7', L('Top stores', 'أفضل الفروع'), '', `<div class="tw"><table class="mtx"><thead><tr><th>${L('Store', 'الفرع')}</th><th>${L('Region', 'المنطقة')}</th><th class="num">${L('Revenue', 'الإيرادات')}</th><th class="num">${L('vs Target', 'مقابل المستهدف')}</th><th class="num">${L('Trend', 'الاتجاه')}</th></tr></thead><tbody>${['RYD-Olaya', 'JED-Tahlia', 'RYD-Nakheel', 'DMM-Corniche', 'RYD-Malqa', 'MED-Quba', 'JED-Rawdah'].map((n, i) => { const v = tot * (.031 - i * .0028), t = 6 - i * 1.6 + h(i, 8, 8) * 2; return `<tr><td class="mono"><b>${n}</b></td><td>${n.startsWith('RYD') ? L('Riyadh', 'الرياض') : n.startsWith('JED') ? L('Makkah', 'مكة') : n.startsWith('DMM') ? L('Eastern', 'الشرقية') : L('Madinah', 'المدينة')}</td><td class="num">${fm(v)}</td><td class="num"><span class="cf1" style="background:${t >= 0 ? 'var(--ok-bg)' : 'var(--bad-bg)'};color:${t >= 0 ? 'var(--ok)' : 'var(--bad)'}">${fmt(t, 1)}%</span></td><td class="num">${U.spark(MON.map((_, m) => 1 + h(m, i, 3) * .3 + m * .02 * (t > 0 ? 1 : -.3)), t >= 0 ? '#118dff' : '#d64550', 80, 22)}</td></tr>`; }).join('')}</tbody></table></div>`, 97),
   vz('c5', L('Price vs volume by month', 'السعر مقابل الحجم حسب الشهر'), L('index, Jan = 100', 'مؤشر، يناير = 100'), `<svg class="ch" id="pv"></svg><div class="legend"><span><i style="background:#118dff"></i>${L('Volume', 'الحجم')}</span><span><i style="background:#e044a7"></i>${L('Avg price', 'متوسط السعر')}</span></div>`, 95)].join('');
  const st = [[L('Last year', 'العام الماضي'), ly, 0], [L('Price', 'السعر'), price, 1], [L('Volume', 'الحجم'), vol, 1], [L('Mix', 'المزيج'), mix, 1], [L('This year', 'هذا العام'), tot, 0]];
  let w = '', run = 0; const Y = v => 220 - v / (tot * 1.1) * 200, bw = 70;
  st.forEach(([n, v, d], i) => { const x = 30 + i * 98; let y1, y2; if(!d){ y1 = Y(v); y2 = Y(0); run = v; } else { y1 = Y(run + Math.max(0, v)); y2 = Y(run + Math.min(0, v)); run += v; }
   w += `<rect x="${x}" y="${y1}" width="${bw}" height="${Math.max(2, y2 - y1)}" rx="2" fill="${!d ? '#12239e' : v >= 0 ? '#1aab40' : '#d64550'}"/><text x="${x + bw / 2}" y="${y1 - 6}" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--ink)">${d && v > 0 ? '+' : ''}${fm(v)}</text><text x="${x + bw / 2}" y="240" text-anchor="middle" font-size="11" style="fill:var(--mut)">${n}</text>`; });
  $('#wf').innerHTML = w;
  let sc = `<line x1="40" y1="220" x2="510" y2="220" style="stroke:var(--line)"/><line x1="40" y1="10" x2="40" y2="220" style="stroke:var(--line)"/><text x="275" y="244" text-anchor="middle" font-size="10.5" style="fill:var(--mut)">${L('share of revenue →', 'حصة الإيرادات ←')}</text><text x="14" y="115" font-size="10.5" transform="rotate(-90 14 115)" text-anchor="middle" style="fill:var(--mut)">${L('margin %', 'الهامش %')}</text>`;
  CAT.forEach((c, i) => { const x = 60 + c[2] / .3 * 430, y = 220 - c[3] / 50 * 200, r = 8 + c[2] * 90; sc += `<g class="bub" data-c="${i}"><circle cx="${x}" cy="${y}" r="${r}" fill="${PAL[i % PAL.length]}" fill-opacity=".8" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y - r - 4}" text-anchor="middle" font-size="11" font-weight="600" style="fill:var(--ink)">${L(c[0], c[1])}</text></g>`; });
  $('#sc').innerHTML = sc;
  $('#sc').querySelectorAll('[data-c]').forEach(g => { const c = CAT[+g.dataset.c]; g.addEventListener('mousemove', e => U.tip(`<b>${L(c[0], c[1])}</b>${L('Share', 'الحصة')}: ${c[2] * 100}%<br>${L('Margin', 'الهامش')}: ${c[3]}%`, e)); g.addEventListener('mouseleave', () => U.tip(null)); });
  U.redraw = () => { const s = $('#pv'); if(s) U.line(s, [{id: 'v', d: MON.map((_, i) => 100 + i * 3.1 + h(i, 1, 1) * 4), c: '#118dff', area: true}, {id: 'p', d: MON.map((_, i) => 100 + i * 1.6 + h(i, 2, 1) * 2), c: '#e044a7'}], {min: 90, max: 145, h: 220, xl: [[0, L('Jan', 'ينا')], [5, L('Jun', 'يون')], [11, L('Dec', 'ديس')]]}); };
 }
 function ops(){
  $('#cv').innerHTML = [
   vz('c3', L('On-time delivery', 'التسليم في الوقت'), L('Dec', 'ديسمبر'), `<div class="kc"><span class="kvv">97.9%</span><span class="kd up">▲ 1.1 pt</span><span class="tgt">${L('Target', 'المستهدف')} 97.0%</span></div>`, 91),
   vz('c3', L('Late shipments · yesterday', 'الشحنات المتأخرة · أمس'), '', `<div class="kc"><span class="kvv">1,214</span><span class="kd dn">▲ 3.2%</span><span class="tgt">${L('of 61,204', 'من 61,204')}</span></div>`, 91),
   vz('c3', L('Cold-chain alerts · 24 h', 'تنبيهات سلسلة التبريد · 24 ساعة'), 'Eventhouse', `<div class="kc"><span class="kvv">7</span><span class="kd up">${L('all resolved < 20 min', 'كلها حُلّت خلال 20 دقيقة')}</span><span class="tgt">${L('via Activator', 'عبر Activator')}</span></div>`, 99),
   vz('c3', L('Warehouse utilisation', 'استغلال المستودعات'), '', `<div class="kc"><span class="kvv">84%</span><span class="kd dn">${L('Jeddah DC at 96%', 'مركز جدة عند 96%')}</span><span class="tgt">${L('alert at 90%', 'تنبيه عند 90%')}</span></div>`, 93),
   vz('c7', L('On-time delivery % · last 30 days', 'التسليم في الوقت % · آخر 30 يومًا'), '', `<svg class="ch" id="otd"></svg>`, 91),
   vz('c5', L('Late shipments by route', 'الشحنات المتأخرة حسب الطريق'), '', `${[['Jeddah → Makkah', 38], ['Riyadh → Qassim', 17], ['Dammam → Riyadh', 14], ['Jeddah → Madinah', 12], ['Riyadh → Abha', 9], [L('Other', 'أخرى'), 10]].map(([n, v], i) => `<div style="display:grid;grid-template-columns:130px minmax(0,1fr) 40px;gap:8px;align-items:center;font-size:12.3px;margin:7px 0"><span>${n}</span><span style="height:14px;border-radius:2px;background:${i === 0 ? '#d64550' : '#118dff'};width:${v / 38 * 100}%"></span><b class="num">${v}%</b></div>`).join('')}`, 91)].join('');
  U.redraw = () => { const s = $('#otd'); if(s) U.line(s, [{id: 'o', d: Array.from({length: 30}, (_, i) => 96.6 + Math.sin(i / 3) * .6 + h(i, 4, 4) * .8 + i * .03), c: '#118dff', area: true}], {min: 95, max: 99.5, h: 220, ticks: [95, 97, 99], tf: t => t + '%', lines: [{v: 97, c: '#e66c37', t: L('target', 'المستهدف')}], xl: [[0, '29 Nov'], [29, '28 Dec']]}); };
 }
 function health(){
  const D = [['gold.fact_sales', '02:41', 97, '7/7'], ['gold.fact_gl', '05:02', 99, '9/9'], ['gold.fact_shipments', '06:05', 91, '6/7'], ['gold.dim_customer', '02:44', 94, '5/5'], ['gold.pred_demand', '03:30', 88, '4/4'], ['gold.fact_headcount', '07:12', 92, '4/4']];
  $('#cv').innerHTML = [
   vz('c3', L('Gold freshness', 'حداثة Gold'), L('90 days', '90 يومًا'), `<div class="kc"><span class="kvv">99.3%</span><span class="kd up">${L('days on time', 'أيام في الوقت')}</span></div>`, 99),
   vz('c3', L('Contract tests passed', 'اختبارات العقود الناجحة'), '24 h', `<div class="kc"><span class="kvv">35 / 36</span><span class="kd dn">fact_shipments · not_null(city)</span></div>`, 99),
   vz('c3', L('Peak capacity', 'ذروة السعة'), 'F64', `<div class="kc"><span class="kvv">76%</span><span class="kd up">Autopilot on · −32%</span></div>`, 99),
   vz('c3', L('AI answers from trusted data', 'إجابات الذكاء من بيانات موثوقة'), '', `<div class="kc"><span class="kvv">100%</span><span class="kd up">${L('gate ≥ 90', 'البوابة ≥ 90')}</span></div>`, 99),
   vz('c12', L('Datasets behind this report', 'البيانات خلف هذا التقرير'), L('lineage from the certified model', 'التتبّع من النموذج المعتمد'), `<div class="tw"><table class="mtx"><thead><tr><th>${L('Table', 'الجدول')}</th><th>${L('Last refresh', 'آخر تحديث')}</th><th>${L('Contract', 'العقد')}</th><th>${L('Trust', 'الثقة')}</th><th>${L('Used in AI', 'مستخدم في الذكاء')}</th></tr></thead><tbody>${D.map(d => `<tr><td class="mono"><b>${d[0]}</b></td><td class="mono">${d[1]}</td><td class="mono">${d[3]}</td><td>${U.tb(d[2])}</td><td>${d[2] >= 90 ? `<span class="pill ok">${L('yes', 'نعم')}</span>` : `<span class="pill warn">${L('no · below 90', 'لا · أقل من 90')}</span>`}</td></tr>`).join('')}</tbody></table></div>`, 99)].join('');
 }
 const render = () => { U.redraw = null; U.tip(null); slicers(); fpane(); ({exec, sales, ops, health})[S.page](); p.querySelectorAll('[data-pg]').forEach(b => b.setAttribute('aria-selected', b.dataset.pg === S.page)); $('#rb').className = 'rptb' + (S.fp ? '' : ' nofp'); U.redraw && U.redraw(); };
 p.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => { S.page = b.dataset.pg; render(); }));
 $('#fpB').addEventListener('click', () => { S.fp = !S.fp; render(); });
 render(); U.bindCopy(p);
};
})();
