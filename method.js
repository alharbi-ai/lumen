// Lumen method pages: C1 contracts, C2 closed-loop ML, C3 Capacity Autopilot, C4 Trust Score.
(() => {
const {L, esc, fmt, $, I, IC} = U;
const head = (k, t, d) => `<div class="ph"><div><span class="kick">${k}</span><h2>${t}</h2><p>${d}</p></div></div>`;

// ================= C1 · CONTRACT-DRIVEN ENGINEERING =================
const CONTRACT = `dataset: gold.fact_sales
domain: retail
owner: sara.m@group.sa
version: 3.2.0                      # semver: breaking change = major
sla:
  freshness: "06:30 Asia/Riyadh"
  completeness: 99.5%
schema:
  - {name: sale_id,        type: bigint,        unique: true,  required: true}
  - {name: store_key,      type: int,           references: gold.dim_store}
  - {name: net_amount_sar, type: decimal(18,2), min: 0}
  - {name: vat_amount_sar, type: decimal(18,2), rule: "≈ net * 0.15 ± 0.5"}
  - {name: customer_key,   type: bigint,        pii: true, label: Confidential}
reconcile:
  against: erp.daily_sales_total
  tolerance: 0.1%
on_breach: quarantine_and_block`;
const TESTS = [
 ['unique(sale_id)', 'COUNT(*) = COUNT(DISTINCT sale_id)', '100%', 100, 100],
 ['not_null(sale_id, store_key)', 'sale_id IS NOT NULL AND store_key IS NOT NULL', '99.5%', 99.98, 97.1],
 ['fk(store_key → dim_store)', 'store_key IN (SELECT store_key FROM gold.dim_store)', '99.9%', 99.99, 99.99],
 ['range(net_amount_sar ≥ 0)', 'net_amount_sar >= 0', '99.9%', 99.97, 99.97],
 ['rule(vat ≈ net × 0.15)', 'ABS(vat_amount_sar - net_amount_sar*0.15) <= 0.5', '99.5%', 99.91, 99.91],
 ['reconcile(ERP total)', 'ABS(SUM(net) - erp_total) / erp_total <= 0.001', '0.1%', 99.997, 96.8],
 ['freshness(06:30)', 'max(_ingested_at) >= today 02:00', 'SLA', 100, 100]
];
U.V.eng = p => {
 const S = U.st.eng = U.st.eng || {tab: 'gate', bad: false, ran: false};
 p.innerHTML = head(L('C1 · Method', 'م1 · المنهجية'), L('Contract-driven data engineering', 'هندسة بيانات مبنية على العقود'), L('The contract is the single source of truth for a dataset: schema, owner, SLA and rules. Lumen compiles it into PySpark tests and a promotion gate, so quality is enforced by the pipeline, not by memory.', 'العقد هو المرجع الوحيد للبيانات: البنية والمالك ومستوى الخدمة والقواعد. لومن يحوّله إلى اختبارات PySpark وبوابة ترقية، فالجودة يفرضها الخط، مو الذاكرة.')) +
  U.tabs('et', [['gate', L('Contract → gate', 'العقد ← البوابة')], ['run', L('Medallion run', 'تشغيل الطبقات')], ['rt', L('Real-time branch', 'الفرع اللحظي')], ['code', L('Code', 'الكود')]], S.tab) + '<div id="eB"></div>';
 const B = $('#eB'); let tm = []; U.on(() => tm.forEach(clearTimeout));
 U.bindTabs(p, 'et', t => { tm.forEach(clearTimeout); S.tab = t; draw(); });
 const draw = () => { U.redraw = null; ({gate, run, rt, code})[S.tab](); U.redraw && U.redraw(); };
 function gate(){
  const pass = t => (S.bad ? t[4] : t[3]) >= (t[2] === 'SLA' ? 100 : t[2] === '0.1%' ? 99.9 : parseFloat(t[2])), fails = TESTS.filter(t => !pass(t)).length;
  B.innerHTML = `<div class="grid g2"><div>${U.code('contracts/retail/fact_sales.yaml', CONTRACT, 'yaml')}</div>
   <div class="card"><h3>${L('Generated tests', 'الاختبارات المولّدة')} <span class="r"><label class="toggle"><input type="checkbox" id="bad" ${S.bad ? 'checked' : ''}> ${L('Inject a bad batch', 'أدخل دفعة خاطئة')}</label></span></h3>
    <div class="tw"><table><thead><tr><th>${L('Test', 'الاختبار')}</th><th>${L('Threshold', 'الحد')}</th><th class="num">${L('Batch', 'الدفعة')}</th><th>${L('Result', 'النتيجة')}</th></tr></thead><tbody>${TESTS.map(t => `<tr><td><b class="mono" style="font-size:12px">${t[0]}</b><div class="mono mut" style="font-size:11px">${esc(t[1])}</div></td><td class="mono">${t[2]}</td><td class="num mono">${S.ran ? (S.bad ? t[4] : t[3]) + '%' : '—'}</td><td>${S.ran ? `<span class="pill ${pass(t) ? 'ok' : 'bad'}">${pass(t) ? L('pass', 'نجح') : L('fail', 'فشل')}</span>` : '<span class="pill">—</span>'}</td></tr>`).join('')}</tbody></table></div>
    <div style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap"><button class="pri" id="runG" type="button">▶ ${L('Evaluate gate on tonight’s batch', 'قيّم البوابة على دفعة الليلة')}</button>${S.ran ? (fails ? `<span class="pill bad">✕ ${L('Gate closed', 'البوابة مغلقة')} · ${fails} ${L('tests failed', 'اختبارات فشلت')}</span>` : `<span class="pill ok">✓ ${L('Gate open · promote to Gold', 'البوابة مفتوحة · ترقية إلى Gold')}</span>`) : ''}</div>
    ${S.ran && fails ? `<div class="card" style="margin-top:12px;background:var(--bad-bg);border-color:transparent;box-shadow:none"><b>${L('What Lumen did automatically', 'وش سوّى لومن تلقائيًا')}</b><div class="step-l"><i>1</i><span><small>${L('Gold left untouched: reports keep showing yesterday’s correct data.', 'Gold ما انلمست: التقارير تعرض بيانات أمس الصحيحة.')}</small></span></div><div class="step-l"><i>2</i><span><small>${L('11,842 failing rows copied to quarantine.fact_sales with the failed rule.', '11,842 صفًا فاشلًا نُسخت إلى quarantine.fact_sales مع القاعدة اللي فشلت.')}</small></span></div><div class="step-l"><i>3</i><span><small>${L('Owner (Sara M.) alerted in Teams; Trust Score of fact_sales drops 97 → 81, so Copilot stops using it until fixed.', 'المالكة (سارة م.) تنبهت في Teams، ومؤشر ثقة fact_sales نزل من 97 إلى 81، فيتوقف Copilot عن استخدامه حتى الإصلاح.')}</small></span></div></div>` : ''}</div></div>
   <div class="grid g3 sec">${[[L('Contracts in Git', 'العقود في Git'), L('Every change is a pull request reviewed by the data owner; breaking changes bump the major version and notify consumers 30 days ahead.', 'كل تغيير طلب دمج يراجعه مالك البيانات، والتغيير الكاسر يرفع الإصدار الرئيسي ويبلّغ المستهلكين قبل 30 يومًا.')], [L('Tests are generated', 'الاختبارات تتولد'), L('A notebook reads the YAML and emits PySpark checks; nobody hand-writes the same null check 400 times.', 'دفتر يقرأ YAML ويولّد فحوصات PySpark، وما أحد يكتب نفس فحص القيم الفارغة 400 مرة.')], [L('The gate is binary', 'البوابة إما أو'), L('Pass → MERGE into Gold and reframe Direct Lake. Fail → quarantine, keep Gold, alert, lower trust.', 'نجاح ← دمج في Gold وتحديث Direct Lake. فشل ← عزل، وإبقاء Gold، وتنبيه، وخفض الثقة.')]].map(([a, b]) => `<div class="card"><b>${a}</b><p class="note" style="margin:6px 0 0">${b}</p></div>`).join('')}</div>`;
  $('#bad').addEventListener('change', e => { S.bad = e.target.checked; S.ran = false; gate(); });
  $('#runG').addEventListener('click', () => { S.ran = true; gate(); }); U.bindCopy(B);
 }
 function run(){
  const N = [['src', L('Mirror + Copy', 'مرآة + نسخ'), 'POS · ERP', 900], ['b', 'Bronze', L('append raw Delta', 'Delta خام إضافة'), 700], ['s', 'Silver', L('dedupe · conform · MERGE', 'إزالة تكرار · توحيد · دمج'), 1100], ['g', L('Contract gate', 'بوابة العقد'), L('7 generated tests', '7 اختبارات مولّدة'), 800, 1], ['gold', 'Gold', 'MERGE fact_sales', 900], ['dl', 'Direct Lake', L('reframe model', 'تحديث النموذج'), 500], ['tr', L('Trust Score', 'مؤشر الثقة'), L('recompute', 'إعادة الحساب'), 400], ['n', L('Notify', 'تبليغ'), 'Teams', 300]];
  B.innerHTML = `<div class="card"><h3>${L('Nightly run · retail domain', 'التشغيل الليلي · نطاق التجزئة')} <span class="r"><label class="toggle"><input type="checkbox" id="bad2" ${S.bad ? 'checked' : ''}> ${L('Bad batch', 'دفعة خاطئة')}</label><button class="pri" id="go" type="button">▶ ${L('Run', 'شغّل')}</button></span></h3>
   <div class="dag">${N.map((n, i) => `<div class="dn${n[4] ? ' gate' : ''}" id="dn_${n[0]}"><small>${i + 1}</small><b>${n[1]}</b><small>${n[2]}</small></div>${i < N.length - 1 ? '<span class="dl"></span>' : ''}`).join('')}</div>
   <pre id="log" style="min-height:190px"></pre></div>`;
  $('#bad2').addEventListener('change', e => { S.bad = e.target.checked; });
  $('#go').addEventListener('click', () => { tm.forEach(clearTimeout); tm = []; const log = $('#log'); log.textContent = ''; B.querySelectorAll('.dn').forEach(d => d.classList.remove('run', 'ok', 'bad')); let t = 0;
   const add = s => { log.textContent += s + '\n'; log.scrollTop = 1e6; };
   const M = {src: 'mirror lag 38 s · copy 412,880 rows since watermark 2026-12-27T23:59', b: 'appended to lh_retail_b.pos_sales_raw (v412)', s: 'dedupe 214 · cast types · map 3 store codes · MERGE 412,666', g: S.bad ? 'gate: not_null 97.1% < 99.5% · reconcile 96.8% → FAIL' : 'gate: 7/7 tests passed → PASS', gold: 'MERGE wh_ret_g.fact_sales: +409,562 / ~3,104', dl: 'SM Retail Sales reframed in 31 s', tr: S.bad ? 'trust(fact_sales) 97 → 81 (quality component)' : 'trust(fact_sales) = 97', n: S.bad ? 'Teams → owner: gate failed, 11,842 rows quarantined, Gold kept at v117' : 'Teams → #retail-data: Gold ready 02:41'};
   for(const n of N){ const k = n[0]; if(S.bad && (k === 'gold' || k === 'dl')) continue;
    tm.push(setTimeout(() => { $('#dn_' + k).classList.add('run'); add(`[${String(Math.floor(t / 1000)).padStart(2, '0')}s] ${n[1]} …`); }, t)); t += n[3];
    tm.push(setTimeout(() => { const el = $('#dn_' + k); el.classList.remove('run'); el.classList.add(S.bad && (k === 'g') ? 'bad' : 'ok'); add('      ' + M[k]); }, t)); }
   tm.push(setTimeout(() => add(S.bad ? '■ run finished: Gold protected, owner notified' : '■ run finished: Gold v118 published'), t + 100)); });
 }
 function rt(){
  B.innerHTML = `<div class="grid g21"><div class="card"><h3>${L('Fleet temperature · Eventhouse (live)', 'حرارة الأسطول · Eventhouse (مباشر)')} <span class="r"><span class="pill"><span class="dot live"></span>&nbsp;Eventstream</span></span></h3><svg class="ch" id="rtC"></svg><div class="legend"><span><i style="background:#0e9aa7"></i>${L('reefer truck °C', 'حرارة الشاحنة المبرّدة °م')}</span><span><i style="background:#c4314b"></i>${L('anomaly → Activator alert', 'شذوذ ← تنبيه Activator')}</span></div></div>
   <div>${U.code('kql · anomalies, last 2 h', `Telemetry
| where Timestamp > ago(2h) and TruckType == "reefer"
| make-series TempC = avg(TempC) on Timestamp step 1m by TruckId
| extend (flag, score, baseline) = series_decompose_anomalies(TempC, 2.5)
| mv-expand Timestamp, TempC, flag
| where flag == 1
| project Timestamp, TruckId, TempC`, 'kql')}<div class="card" style="margin-top:12px"><b>${L('Why a separate branch', 'ليش فرع منفصل')}</b><p class="note" style="margin:6px 0 0">${L('Cold-chain alerts cannot wait for the nightly batch. Eventstream lands events in Eventhouse for second-level queries and in OneLake for history, so the same data feeds both the alert and the monthly report.', 'تنبيهات سلسلة التبريد ما تنتظر التحميل الليلي. Eventstream يرسل الأحداث إلى Eventhouse لاستعلامات بالثواني، وإلى OneLake للتاريخ، فنفس البيانات تغذي التنبيه والتقرير الشهري.')}</p></div></div></div>`;
  let d = Array.from({length: 60}, (_, i) => 3.2 + Math.sin(i / 4) * .5 + Math.random() * .3), k = 0;
  const drawC = () => { const s = $('#rtC'); if(!s) return; const an = d.map((v, i) => v > 5 ? i : -1).filter(i => i >= 0); const r = U.line(s, [{id: 'rt', d, c: '#0e9aa7', area: true}], {min: 1, max: 8, h: 230, ticks: [2, 4, 6, 8], tf: t => t + '°', lines: [{v: 5, c: '#c4314b', t: L('limit 5 °C', 'الحد 5 °م')}], xl: [[0, '-60m'], [59, L('now', 'الآن')]]}); an.forEach(i => s.insertAdjacentHTML('beforeend', `<circle cx="${r.X(i)}" cy="${r.Y(d[i])}" r="5" fill="#c4314b"/>`)); };
  U.redraw = drawC; const iv = setInterval(() => { k++; d = d.slice(1).concat(k % 17 === 0 ? 6.1 : 3.2 + Math.sin(k / 4) * .5 + Math.random() * .3); drawC(); }, 1000); tm.push(iv); U.on(() => clearInterval(iv)); U.bindCopy(B);
 }
 function code(){
  B.innerHTML = `<div class="grid g2">${U.code('nb_contract_gate.py', `import yaml
from pyspark.sql import functions as F

c = yaml.safe_load(open("/lakehouse/default/Files/contracts/retail/fact_sales.yaml"))
df = spark.read.table("lh_ret_s.sales_staging")

checks = []
for col in c["schema"]:
    if col.get("required"):  checks.append((f"not_null({col['name']})", F.col(col["name"]).isNotNull()))
    if "min" in col:         checks.append((f"min({col['name']})", F.col(col["name"]) >= col["min"]))
    if col.get("references"):
        ref = spark.read.table(col["references"]).select(col["name"]).distinct()
        df = df.join(ref.withColumn("_fk_ok", F.lit(True)), col["name"], "left")
        checks.append((f"fk({col['name']})", F.col("_fk_ok").isNotNull()))

total, results, bad = df.count(), [], None
for name, cond in checks:
    ok = df.where(cond).count() / total
    results.append((name, ok))
    bad = df.where(~cond) if bad is None else bad.unionByName(df.where(~cond))

threshold = float(c["sla"]["completeness"].rstrip("%")) / 100
passed = all(ok >= threshold for _, ok in results)
if not passed:
    bad.withColumn("_contract_version", F.lit(c["version"])).write.mode("append").saveAsTable("quarantine.fact_sales")
spark.createDataFrame(results, "test string, pass_rate double").write.mode("append").saveAsTable("ops.contract_results")
mssparkutils.notebook.exit("PASS" if passed else "FAIL")`, 'python')}
  ${U.code('nb_silver_to_gold.py', `from delta.tables import DeltaTable

src = spark.read.table("lh_ret_s.sales_staging").where("_gate = 'PASS'")
(DeltaTable.forName(spark, "wh_ret_g.fact_sales").alias("t")
   .merge(src.alias("s"), "t.sale_id = s.sale_id")
   .whenMatchedUpdateAll()
   .whenNotMatchedInsertAll()
   .execute())                         # idempotent: safe to re-run

spark.sql("OPTIMIZE wh_ret_g.fact_sales ZORDER BY (date_key, store_key)")
# Direct Lake picks up the new Delta version on the next reframe`, 'python')}</div>`;
  U.bindCopy(B);
 }
 draw();
};

// ================= C2 · CLOSED-LOOP ML =================
const LOOP = [
 ['Gold features', 'ميزات Gold', 'features_demand: sales lags, promotions, holidays, weather', 'features_demand: مبيعات سابقة وعروض وإجازات وطقس', '#0e9aa7'],
 ['Train & track', 'التدريب والتتبّع', 'LightGBM per category; every run in MLflow with data version', 'LightGBM لكل فئة، وكل تشغيل في MLflow مع إصدار البيانات', '#7a5af8'],
 ['Register & gate', 'التسجيل والبوابة', 'promote only if MAPE beats champion on a hold-out month', 'الترقية فقط إذا تفوّق MAPE على الحالي في شهر الاختبار', '#7a5af8'],
 ['Batch score', 'التقييم الدفعي', 'MLFlowTransformer / PREDICT writes gold.pred_demand nightly', 'MLFlowTransformer / PREDICT يكتب gold.pred_demand كل ليلة', '#0f6cbd'],
 ['Power BI', 'Power BI', 'planners see forecast next to actuals, same model, same RLS', 'المخططون يشوفون التوقع بجانب الفعلي، بنفس النموذج ونفس RLS', '#c99700'],
 ['Planner override', 'تعديل المخطط', 'write-back from the report (translytical task flow · user data function)', 'كتابة من التقرير (translytical task flow · user data function)', '#e66c37'],
 ['Feedback table', 'جدول الملاحظات', 'gold.forecast_feedback: override, reason code, who, when', 'gold.forecast_feedback: التعديل ورمز السبب ومن ومتى', '#e66c37'],
 ['Drift → retrain', 'الانحراف ← إعادة التدريب', 'PSI > 0.2 or override rate > 15% triggers a new training run', 'PSI > 0.2 أو نسبة التعديل > 15% يشغّل تدريبًا جديدًا', '#c4314b']
];
U.V.ml = p => {
 const S = U.st.ml = U.st.ml || {i: 0, play: false};
 p.innerHTML = head(L('C2 · Method', 'م2 · المنهجية'), L('Closed-loop ML: from Gold to Power BI and back', 'تعلم آلة بحلقة مغلقة: من Gold إلى Power BI ثم العودة'), L('Models usually die in notebooks. In Lumen, features, models, predictions and human corrections all live on one OneLake copy. Planners correct forecasts inside Power BI; those corrections become training data.', 'النماذج عادة تموت في الدفاتر. في لومن، الميزات والنماذج والتوقعات وتصحيحات البشر كلها على نسخة وحدة في OneLake. المخططون يصححون التوقعات داخل Power BI، وهذي التصحيحات تصير بيانات تدريب.')) + `
 <div class="grid g21"><div class="card"><h3>${L('The loop', 'الحلقة')} <span class="r"><button class="pri" id="lp" type="button">▶ ${L('Run the loop', 'شغّل الحلقة')}</button></span></h3><div id="loopW"></div></div><div class="card" id="loopD"></div></div>
 <div class="grid g2 sec"><div class="card"><h3>${L('Forecast error per retraining cycle', 'خطأ التوقع في كل دورة تدريب')}</h3><svg class="ch" id="mapeC"></svg><p class="note">${L('Cycles 1–4: model only. From cycle 5, planner feedback joins the features (promotions they knew about, stock-outs). Error falls from 11.9% to 7.6%.', 'الدورات 1–4: النموذج فقط. من الدورة 5، ملاحظات المخططين تنضم للميزات (عروض يعرفونها ونفاد مخزون). الخطأ ينزل من 11.9% إلى 7.6%.')}</p></div>
  <div class="card"><h3>${L('MLflow · experiment demand_forecast', 'MLflow · تجربة demand_forecast')}</h3><div class="tw"><table><thead><tr><th>Run</th><th>${L('Features', 'الميزات')}</th><th class="num">MAPE</th><th class="num">${L('Bias', 'الانحياز')}</th><th>${L('Stage', 'المرحلة')}</th></tr></thead><tbody>${[['r-0412', 'base (lags, calendar)', 11.9, '+3.1%', ''], ['r-0455', '+ promotions', 10.2, '+2.4%', ''], ['r-0501', '+ weather', 9.8, '+2.2%', ''], ['r-0588', '+ planner feedback', 8.1, '+0.9%', ''], ['r-0612', '+ stock-out flags', 7.6, '+0.4%', 'champion'], ['r-0619', '+ competitor price (test)', 7.9, '+0.6%', 'challenger']].map(r => `<tr><td class="mono">${r[0]}</td><td>${r[1]}</td><td class="num">${r[2]}%</td><td class="num">${r[3]}</td><td>${r[4] ? `<span class="pill ${r[4] === 'champion' ? 'ok' : 'info'}">${r[4]}</span>` : ''}</td></tr>`).join('')}</tbody></table></div></div></div>
 <div class="grid g2 sec">${U.code('nb_train_demand.py', `import mlflow, lightgbm as lgb
mlflow.set_experiment("demand_forecast")
mlflow.autolog()

df = spark.read.table("lh_ret_g.features_demand").toPandas()
fb = spark.read.table("lh_ret_g.forecast_feedback").toPandas()     # human corrections
df = df.merge(fb[["store_key", "sku", "week", "override_reason"]], how="left")

with mlflow.start_run(run_name="r-0612") as run:
    mlflow.log_param("data_version", spark.sql("DESCRIBE HISTORY lh_ret_g.features_demand").first()["version"])
    model = lgb.LGBMRegressor(n_estimators=600, learning_rate=0.05).fit(X_train, y_train)
    mape = (abs(model.predict(X_test) - y_test) / y_test).mean()
    mlflow.log_metric("mape", mape)
    mlflow.lightgbm.log_model(model, "model", registered_model_name="demand_forecast")`, 'python')}
 ${U.code('nb_score_demand.py', `from synapse.ml.predict import MLFlowTransformer

scorer = MLFlowTransformer(
    inputCols=FEATURES, outputCol="pred_units",
    modelName="demand_forecast", modelVersion=CHAMPION_VERSION)

(scorer.transform(spark.read.table("lh_ret_g.features_next_14d"))
       .select("store_key", "sku", "forecast_date", "pred_units")
       .write.mode("overwrite").saveAsTable("lh_ret_g.pred_demand"))
# Direct Lake model SM Retail reads pred_demand next to fact_sales`, 'python')}</div>`;
 const R = 150, cx = 380, cy = 185, P = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / LOOP.length; return [cx + Math.cos(a) * R * 1.55, cy + Math.sin(a) * R]; };
 const drawLoop = () => { let s = `<svg class="loop" viewBox="0 0 760 370" role="img" aria-label="${L('Closed ML loop', 'حلقة تعلم الآلة المغلقة')}"><ellipse cx="${cx}" cy="${cy}" rx="${R * 1.55}" ry="${R}" fill="none" style="stroke:var(--line2)" stroke-width="2" stroke-dasharray="6 6"/>`;
  s += `<circle r="7" fill="#f2c811" stroke="#fff" stroke-width="2"><animateMotion dur="9s" repeatCount="indefinite" path="M${cx},${cy - R} a${R * 1.55},${R} 0 1,1 -0.1,0"/></circle>`;
  s += `<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--ink)">OneLake</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="11" style="fill:var(--mut)">${L('one copy for features, predictions and feedback', 'نسخة وحدة للميزات والتوقعات والملاحظات')}</text>`;
  LOOP.forEach((l, i) => { const [x, y] = P(i), on = i === S.i; s += `<g class="an${on ? ' on' : ''}" data-l="${i}" style="cursor:pointer"><rect class="bx" x="${x - 74}" y="${y - 22}" width="148" height="44" rx="12" style="fill:${on ? l[4] : 'var(--panel)'};stroke:${l[4]}" stroke-width="1.6"/><text x="${x}" y="${y - 3}" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:${on ? '#fff' : l[4]}">${i + 1}</text><text x="${x}" y="${y + 12}" text-anchor="middle" font-size="11.5" font-weight="650" style="fill:${on ? '#fff' : 'var(--ink)'}">${L(l[0], l[1])}</text></g>`; });
  $('#loopW').innerHTML = s + '</svg>'; $('#loopW').querySelectorAll('[data-l]').forEach(g => g.addEventListener('click', () => { S.i = +g.dataset.l; drawLoop(); det(); })); };
 const det = () => { const l = LOOP[S.i]; $('#loopD').innerHTML = `<span class="kick">${L('Step', 'الخطوة')} ${S.i + 1} / ${LOOP.length}</span><h3 style="font-size:19px;margin:4px 0 8px;color:${l[4]}">${L(l[0], l[1])}</h3><p style="color:var(--ink2);margin:0 0 12px">${L(l[2], l[3])}</p>
  <div class="kv"><span>${L('Fabric item', 'عنصر Fabric')}</span><b>${['Lakehouse (Gold)', 'Notebook + MLflow experiment', 'ML model registry', 'Notebook · MLFlowTransformer', 'Direct Lake semantic model', 'Translytical task flow · user data function', 'Lakehouse table', 'Pipeline schedule + Activator'][S.i]}</b><span>${L('Owner', 'المالك')}</span><b>${['Data engineering', 'Data science', 'Data science + business', 'Platform', 'BI team', 'Planners', 'Platform', 'Platform'][S.i]}</b></div>
  ${S.i === 5 ? `<div class="note" style="margin-top:10px">${L('Write-back from Power BI through translytical task flows was in preview at the time of writing; a Power Apps visual is the fallback.', 'الكتابة من Power BI عبر translytical task flows كانت في مرحلة المعاينة وقت الكتابة، والبديل مرئي Power Apps.')}</div>` : ''}`; };
 drawLoop(); det();
 let iv = null; U.on(() => clearInterval(iv));
 $('#lp').addEventListener('click', () => { clearInterval(iv); S.i = 0; drawLoop(); det(); iv = setInterval(() => { if(S.i >= LOOP.length - 1){ clearInterval(iv); return; } S.i++; drawLoop(); det(); }, 1700); });
 U.redraw = () => { const s = $('#mapeC'); if(s) U.line(s, [{id: 'mp', d: [11.9, 11.4, 10.2, 9.8, 8.1, 7.9, 7.6, 7.6], c: '#7a5af8', area: true, dots: true}], {min: 6, max: 13, h: 210, ticks: [6, 8, 10, 12], tf: t => t + '%', bands: [{from: 4, to: 7, c: '#e66c37', o: .07}], xl: [[0, 'c1'], [2, 'c3'], [4, L('c5 · feedback', 'د5 · الملاحظات')], [7, 'c8']]}); };
 U.bindCopy(p);
};

// ================= C3 · CAPACITY AUTOPILOT =================
const JOBS = [
 ['pl_sales_daily', 'Retail', 42, 3, [0, 6], 2], ['nb_gold_retail', 'Retail', 30, 2, [1, 6], 5], ['pl_erp_finance', 'Finance', 18, 1, [0, 23], 9], ['nb_features_demand', 'Retail', 36, 2, [0, 5], 9], ['ml_score_demand', 'Retail', 24, 1, [0, 5], 10],
 ['pl_logistics_full', 'Logistics', 40, 2, [19, 23], 8], ['nb_trust_score', 'Platform', 8, 1, [0, 23], 8], ['pl_hr_files', 'Holding', 10, 1, [6, 9], 8], ['nb_optimize_vacuum', 'Platform', 28, 2, [0, 5], 11], ['pl_marketing_s3', 'Retail', 22, 2, [0, 23], 13], ['dataflow_budget', 'Finance', 16, 1, [0, 23], 12]
];
const INTER = h => (h >= 8 && h <= 16 ? 46 + Math.sin((h - 8) / 8 * Math.PI) * 16 : h >= 17 && h <= 20 ? 20 : 6);
const DAYF = [1, 1.05, 1.08, 1.12, .96, .3, .35];
function schedule(target, on){
 const plan = JOBS.map(j => ({j, h: j[5]}));
 const load = () => { const a = Array(24).fill(0).map((_, h) => INTER(h) + 9); plan.forEach(({j, h}) => { for(let k = 0; k < j[3]; k++) a[(h + k) % 24] += j[2] / j[3]; }); return a; };
 if(on){ const order = plan.slice().sort((a, b) => b.j[2] - a.j[2]);
  for(const it of order){ const cur = load(); for(let k = 0; k < it.j[3]; k++) cur[(it.h + k) % 24] -= it.j[2] / it.j[3];
   let best = it.h, bv = 1e9; for(let h = it.j[4][0]; h <= it.j[4][1] - it.j[3] + 1; h++){ let m = 0; for(let k = 0; k < it.j[3]; k++) m = Math.max(m, cur[(h + k) % 24] + it.j[2] / it.j[3]); const pen = m > target ? m * 10 : m; if(pen < bv){ bv = pen; best = h; } } it.h = best; } }
 return {plan, load: load()};
}
U.V.auto = p => {
 const S = U.st.auto = U.st.auto || {on: false, target: 80};
 p.innerHTML = head(L('C3 · Method · new idea', 'م3 · المنهجية · فكرة جديدة'), L('Capacity Autopilot: reshape demand, not the SKU', 'الطيار الآلي للسعة: نعيد تشكيل الطلب بدل ترقية السعة'), L('Fabric bills a capacity, not a job. Most groups upgrade the SKU when peaks appear, although many background jobs could run at another hour. Autopilot learns each job’s CU cost from Capacity Metrics and moves flexible jobs into valleys, keeping interactive hours clear for people.', 'Fabric يفوتر السعة، مو المهمة. أغلب المجموعات ترقّي السعة لما تظهر الذروات، مع إن مهام خلفية كثيرة تقدر تشتغل في ساعة ثانية. الطيار الآلي يتعلم تكلفة كل مهمة من Capacity Metrics، وينقل المهام المرنة لأوقات الفراغ، ويخلي ساعات العمل التفاعلية فاضية للناس.')) + `
 <div class="card"><div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><label class="toggle"><input type="checkbox" id="ap" ${S.on ? 'checked' : ''}> ${L('Autopilot', 'الطيار الآلي')}</label>
  <label class="sl" style="flex:1;min-width:220px;margin:0"><span>${L('Target peak', 'الذروة المستهدفة')} <b id="tv">${S.target}%</b></span><input type="range" id="tg" min="60" max="95" step="5" value="${S.target}"></label>
  <div class="delta" id="dl"></div></div></div>
 <div class="grid g21 sec"><div class="card"><h3>${L('CU % by hour · F64 · one week', 'نسبة CU حسب الساعة · F64 · أسبوع')} <span class="r"><span class="scale">0%<i></i>120%</span></span></h3><div id="hm"></div><div class="hmx">${'<span></span>' + Array.from({length: 24}, (_, h) => `<span>${h % 3 === 0 ? h : ''}</span>`).join('')}</div><p class="note" style="margin-top:8px">${L('Each cell is one hour. Interactive report traffic (Sun–Thu, 08:00–16:00) is fixed; background jobs are what Autopilot can move.', 'كل خلية ساعة. حركة التقارير التفاعلية (الأحد–الخميس 08:00–16:00) ثابتة، ومهام الخلفية هي اللي يقدر الطيار الآلي ينقلها.')}</p></div>
  <div class="card"><h3>${L('Daily CU profile (Tue)', 'منحنى CU اليومي (الثلاثاء)')}</h3><svg class="ch" id="prof"></svg><div class="legend"><span><i style="background:#0f6cbd"></i>${L('total CU %', 'إجمالي CU %')}</span><span><i style="background:#c99700"></i>${L('interactive', 'التفاعلي')}</span></div></div></div>
 <div class="grid g2 sec"><div class="card"><h3>${L('Job plan', 'خطة المهام')}</h3><div class="tw"><table><thead><tr><th>${L('Job', 'المهمة')}</th><th>${L('Domain', 'النطاق')}</th><th class="num">CU%·h</th><th>${L('Window', 'النافذة')}</th><th>${L('Start', 'البداية')}</th></tr></thead><tbody id="jt"></tbody></table></div></div>
  <div><div class="card"><h3>${L('Algorithm', 'الخوارزمية')}</h3><div class="eq">for job in sort(jobs, by=<span class="w">CU</span>, desc):<br>&nbsp;&nbsp;slots = feasible(job.window, job.duration)<br>&nbsp;&nbsp;job.start = argmin<sub>s∈slots</sub> peak(load + job@s) · <span class="w">penalty</span>(&gt; target)<br>apply via Job Scheduler REST API · re-learn CU weekly</div><p class="note" style="margin-top:10px">${L('Greedy, largest job first. Inputs: CU per item from the Capacity Metrics semantic model (last 4 weeks), each job’s allowed window from its contract SLA. Output: new schedules written with the Fabric REST API; anything outside its window is never moved.', 'خوارزمية جشعة تبدأ بالمهمة الأكبر. المدخلات: CU لكل عنصر من النموذج الدلالي لـ Capacity Metrics (آخر 4 أسابيع)، ونافذة كل مهمة من مستوى الخدمة في عقدها. المخرجات: جداول جديدة تُكتب عبر Fabric REST API، وأي مهمة خارج نافذتها ما تُنقل أبدًا.')}</p></div>
  <div class="card sec"><h3>${L('Why it matters', 'ليش هذا مهم')}</h3><div class="kv"><span>${L('Without Autopilot', 'بدون الطيار الآلي')}</span><b>${L('peaks > 100% → throttling risk → upgrade to F128', 'ذروات > 100% ← خطر تقييد ← ترقية إلى F128')}</b><span>${L('With Autopilot', 'مع الطيار الآلي')}</span><b>${L('peak under target → stay on F64', 'الذروة تحت الهدف ← البقاء على F64')}</b><span>${L('Avoided cost', 'التكلفة المتجنّبة')}</span><b style="color:var(--ok)">≈ SAR 225K ${L('per year (reserved F128 vs F64, list price)', 'سنويًا (F128 محجوز مقابل F64، سعر تقريبي)')}</b></div></div></div></div>`;
 const draw = () => { const r = schedule(S.target, S.on), base = schedule(S.target, false);
  const days = [L('Sun', 'الأحد'), L('Mon', 'الإثنين'), L('Tue', 'الثلاثاء'), L('Wed', 'الأربعاء'), L('Thu', 'الخميس'), L('Fri', 'الجمعة'), L('Sat', 'السبت')];
  let h = '<div class="hm">', peak = 0, over = 0;
  days.forEach((d, di) => { h += `<span>${d}</span>`; for(let hr = 0; hr < 24; hr++){ const inter = INTER(hr) * DAYF[di], bg = r.load[hr] - INTER(hr), v = di >= 5 ? bg * .7 + inter : bg + inter; peak = Math.max(peak, v); if(v > S.target) over++; h += `<i title="${d} ${hr}:00 · ${Math.round(v)}%" style="background:${U.heat(v / 120)}"></i>`; } });
  $('#hm').innerHTML = h + '</div>';
  let bpeak = 0; [0, 1, 2, 3, 4].forEach(di => base.load.forEach((v, hr) => { bpeak = Math.max(bpeak, v - INTER(hr) + INTER(hr) * DAYF[di]); }));
  $('#dl').innerHTML = `<div><small>${L('Peak CU', 'ذروة CU')}</small><span class="big" style="color:${peak > 100 ? 'var(--bad)' : peak > S.target ? 'var(--warn)' : 'var(--ok)'}">${Math.round(peak)}%</span></div><div><small>${L('Hours above target / week', 'ساعات فوق الهدف / أسبوع')}</small><span class="big">${over}</span></div><div><small>${L('vs no Autopilot', 'مقارنة بدون الطيار')}</small><span class="big" style="color:var(--ok)">${S.on ? '−' + Math.round((1 - peak / bpeak) * 100) + '%' : '—'}</span></div>`;
  $('#jt').innerHTML = r.plan.map(({j, h: st}) => `<tr><td class="mono"><b>${j[0]}</b></td><td>${j[1]}</td><td class="num">${j[2]}</td><td class="mono">${String(j[4][0]).padStart(2, '0')}–${String(j[4][1]).padStart(2, '0')}</td><td class="mono">${st !== j[5] ? `<s class="mut">${String(j[5]).padStart(2, '0')}:00</s> → <b style="color:var(--acc)">${String(st).padStart(2, '0')}:00</b>` : String(st).padStart(2, '0') + ':00'}</td></tr>`).join('');
  U.redraw = () => { const s = $('#prof'); if(!s) return; const tot = r.load.map((v, hr) => v - INTER(hr) + INTER(hr) * DAYF[2]); U.line(s, [{id: 'pt', d: tot, c: '#0f6cbd', area: true}, {id: 'pi', d: Array.from({length: 24}, (_, hr) => INTER(hr) * DAYF[2]), c: '#c99700', w: 1.8}], {min: 0, max: 130, h: 230, ticks: [0, 50, 100], tf: t => t + '%', lines: [{v: 100, c: '#c4314b', t: '100%'}, {v: S.target, c: '#0b7a5a', t: L('target', 'الهدف')}], xl: [[0, '00'], [6, '06'], [12, '12'], [18, '18'], [23, '23']]}); }; U.redraw(); };
 $('#ap').addEventListener('change', e => { S.on = e.target.checked; draw(); });
 $('#tg').addEventListener('input', e => { S.target = +e.target.value; $('#tv').textContent = S.target + '%'; draw(); });
 draw();
};

// ================= C4 · TRUST SCORE =================
const DS = [
 ['gold.fact_sales', 'Retail', [99, 97, 100, 100, 92]], ['gold.fact_gl', 'Finance', [100, 100, 100, 100, 88]], ['gold.fact_shipments', 'Logistics', [86, 91, 95, 100, 90]], ['gold.dim_customer', 'Retail', [98, 94, 90, 100, 80]],
 ['gold.pred_demand', 'Retail', [100, 93, 100, 60, 65]], ['silver.sales_clean', 'Retail', [99, 88, 80, 40, 30]], ['sandbox.pricing_test', 'Retail', [35, 60, 20, 0, 15]], ['gold.fact_headcount', 'Holding', [95, 99, 100, 100, 60]]
];
const DIMS = [['Freshness', 'الحداثة'], ['Quality (contract)', 'الجودة (العقد)'], ['Lineage complete', 'اكتمال التتبّع'], ['Owned & certified', 'له مالك ومعتمد'], ['Usage stability', 'ثبات الاستخدام']];
U.V.trust = p => {
 const S = U.st.trust = U.st.trust || {w: [30, 30, 15, 15, 10], th: 90, q: 0, gate: true};
 const score = d => d[2].reduce((s, v, i) => s + v * S.w[i], 0) / S.w.reduce((a, b) => a + b, 0);
 p.innerHTML = head(L('C4 · Method · new idea', 'م4 · المنهجية · فكرة جديدة'), L('Trust Score: one number that decides what AI may read', 'مؤشر الثقة: رقم واحد يقرر وش يقرأ الذكاء الاصطناعي'), L('Copilot and data agents answer from whatever they can reach. Lumen computes a Trust Score for every dataset each hour and gates AI on it: below the threshold, the agent must refuse or fall back to a trusted source, and it says which source it used.', 'Copilot ووكلاء البيانات يجاوبون من أي شي يوصلون له. لومن يحسب مؤشر ثقة لكل بيانات كل ساعة ويقيّد الذكاء الاصطناعي به: تحت الحد، الوكيل لازم يرفض أو يرجع لمصدر موثوق، ويقول أي مصدر استخدم.')) + `
 <div class="grid g12"><div class="card"><h3>${L('The formula', 'المعادلة')}</h3><div class="eq">Trust(d) = Σ <span class="w">wᵢ</span> · sᵢ(d) / Σ <span class="w">wᵢ</span></div><div id="ws" style="margin-top:12px"></div>
  <label class="sl"><span>${L('AI access threshold', 'حد وصول الذكاء الاصطناعي')} <b id="thv">${S.th}</b></span><input type="range" id="th" min="60" max="98" step="1" value="${S.th}"></label></div>
  <div class="card"><h3>${L('Datasets', 'البيانات')} <span class="r"><span class="note">${L('recomputed hourly by nb_trust_score', 'يُعاد حسابها كل ساعة بواسطة nb_trust_score')}</span></span></h3><div class="tw"><table><thead><tr><th>${L('Dataset', 'البيانات')}</th>${DIMS.map(d => `<th class="num">${L(...d).split(' ')[0]}</th>`).join('')}<th>${L('Trust', 'الثقة')}</th><th>AI</th></tr></thead><tbody id="dsb"></tbody></table></div></div></div>
 <div class="grid g21 sec"><div class="card"><h3>${L('Ask the group data agent', 'اسأل وكيل بيانات المجموعة')} <span class="r"><label class="toggle"><input type="checkbox" id="gt" ${S.gate ? 'checked' : ''}> ${L('Trust gate', 'بوابة الثقة')}</label></span></h3><div class="chips" id="qs" style="margin-bottom:12px"></div><div class="chat" id="chat"></div></div>
  <div class="card"><h3>${L('Evaluation · 200 business questions', 'التقييم · 200 سؤال أعمال')}</h3><div class="cmp cmph"><span></span><span style="text-align:end">${L('no gate', 'بدون بوابة')}</span><span style="text-align:end">${L('gated', 'مع البوابة')}</span><span style="text-align:end">Δ</span></div>${[[L('Correct answers', 'إجابات صحيحة'), '78%', '94%', '+16'], [L('Confident but wrong', 'واثق لكن خاطئ'), '14%', '1.5%', '−12.5'], [L('Refused / redirected', 'رفض / تحويل'), '0%', '4.5%', '+4.5'], [L('Cited a certified source', 'استشهد بمصدر معتمد'), '61%', '100%', '+39']].map(r => `<div class="cmp"><span>${r[0]}</span><b class="b0">${r[1]}</b><b class="b1">${r[2]}</b><span class="dd">${r[3]}</span></div>`).join('')}<p class="note" style="margin-top:10px">${L('Simulated evaluation design: questions written with finance and retail analysts, graded against certified numbers. The gate trades a few refusals for far fewer confident errors.', 'تصميم تقييم محاكى: أسئلة كُتبت مع محللي المالية والتجزئة، وصُححت مقابل الأرقام المعتمدة. البوابة تقبل عددًا قليلًا من الرفض مقابل أخطاء واثقة أقل بكثير.')}</p></div></div>`;
 const Q = [[L('What was Retail revenue last week?', 'كم كانت إيرادات التجزئة الأسبوع الماضي؟'), ['gold.fact_sales', 'silver.sales_clean'], L('SAR 31.8M (Sun–Sat), +4.2% vs prior week.', '31.8 مليون ريال (الأحد–السبت)، +4.2% عن الأسبوع اللي قبله.'), L('SAR 33.1M.', '33.1 مليون ريال.'), 'silver.sales_clean'],
  [L('What price elasticity should we use for electronics?', 'وش مرونة السعر اللي نستخدمها للإلكترونيات؟'), ['sandbox.pricing_test'], null, L('−1.8, based on the pricing test.', '−1.8، بناءً على اختبار التسعير.'), 'sandbox.pricing_test'],
  [L('How many shipments were late yesterday?', 'كم شحنة تأخرت أمس؟'), ['gold.fact_shipments'], L('1,214 of 61,204 (2.0%); Jeddah–Makkah route accounts for 38%.', '1,214 من 61,204 (2.0%)، وطريق جدة–مكة يمثل 38%.'), L('1,214 of 61,204 (2.0%).', '1,214 من 61,204 (2.0%).'), 'gold.fact_shipments']];
 const drawW = () => { $('#ws').innerHTML = DIMS.map((d, i) => `<label class="sl"><span>${L(...d)} <b>${S.w[i]}</b></span><input type="range" data-w="${i}" min="0" max="50" step="5" value="${S.w[i]}"></label>`).join(''); $('#ws').querySelectorAll('[data-w]').forEach(r => r.addEventListener('input', e => { S.w[+r.dataset.w] = +e.target.value; e.target.previousElementSibling.querySelector('b').textContent = e.target.value; drawT(); chat(); })); };
 const drawT = () => { $('#dsb').innerHTML = DS.map(d => { const t = score(d); return `<tr><td class="mono" style="font-size:12px"><b>${d[0]}</b><div class="mut" style="font-family:var(--font)">${d[1]}</div></td>${d[2].map(v => `<td class="num" style="color:${v < 60 ? 'var(--bad)' : v < 90 ? 'var(--warn)' : 'var(--ink2)'}">${v}</td>`).join('')}<td>${U.tb(t)}</td><td>${t >= S.th ? `<span class="pill ok">${L('allowed', 'مسموح')}</span>` : `<span class="pill bad">${L('blocked', 'محظور')}</span>`}</td></tr>`; }).join(''); };
 const chat = () => { const q = Q[S.q], cands = q[1].map(n => { const d = DS.find(x => x[0] === n); return [n, score(d)]; }), ok = cands.filter(c => c[1] >= S.th), used = S.gate ? (ok[0] || null) : [q[4], score(DS.find(x => x[0] === q[4]))];
  $('#qs').innerHTML = Q.map((x, i) => `<button class="chip" data-q="${i}" aria-pressed="${S.q === i}" type="button">${x[0]}</button>`).join('');
  $('#qs').querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { S.q = +b.dataset.q; chat(); }));
  const ans = !S.gate ? q[3] : used ? q[2] : L('I can’t answer this reliably. The only source (sandbox.pricing_test) has a Trust Score below the threshold: no owner, not certified, stale. Ask the pricing team to certify it, or I can show the last certified elasticity study from 2025.', 'ما أقدر أجاوب على هذا بشكل موثوق. المصدر الوحيد (sandbox.pricing_test) مؤشر ثقته تحت الحد: بدون مالك، وغير معتمد، وقديم. اطلب من فريق التسعير يعتمده، أو أعرض لك آخر دراسة مرونة معتمدة من 2025.');
  const wrong = !S.gate && S.q !== 2;
  $('#chat').innerHTML = `<div class="qa-u">${q[0]}</div><div class="qa-a ${S.gate && !used ? 'refuse' : ''}">${ans}${wrong ? `<div class="note" style="margin-top:6px;color:var(--bad)">⚠ ${L('Wrong: read from an uncertified source.', 'خطأ: قرأ من مصدر غير معتمد.')}</div>` : ''}<div class="src">${cands.map(([n, t]) => `<span class="pill ${used && used[0] === n ? 'info' : ''}">${n} · ${U.tb(t)}${S.gate ? (t >= S.th ? '' : ' ✕') : ''}</span>`).join('')}</div></div>`; };
 drawW(); drawT(); chat();
 $('#th').addEventListener('input', e => { S.th = +e.target.value; $('#thv').textContent = S.th; drawT(); chat(); });
 $('#gt').addEventListener('change', e => { S.gate = e.target.checked; chat(); });
};
})();
