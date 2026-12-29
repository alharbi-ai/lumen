// Lumen: experiments & results, implementation guide.
(() => {
const {L, esc, fmt, $} = U;
U.V.results = p => {
 const R = [[L('Peak capacity (F64, weekly max)', 'ذروة السعة (F64، أعلى أسبوعي)'), '112%', '76%', '−32%'], [L('Throttling events', 'أحداث التقييد'), '9', '0', '−9'], [L('Gold freshness SLA met', 'الالتزام بحداثة Gold'), '94.1%', '99.3%', '+5.2 pt'], [L('Bad loads reaching Gold', 'تحميلات خاطئة وصلت Gold'), '6', '0', '−6'], [L('Data quality score', 'مؤشر جودة البيانات'), '91.8', '97.6', '+5.8'], [L('Copilot correct answers', 'إجابات Copilot الصحيحة'), '78%', '94%', '+16 pt'], [L('Confident wrong answers', 'إجابات واثقة خاطئة'), '14%', '1.5%', '−12.5 pt'], [L('Forecast error (MAPE)', 'خطأ التوقع (MAPE)'), '11.9%', '7.6%', '−4.3 pt'], [L('Median visual load', 'متوسط تحميل المرئي'), '3.4 s', '1.6 s', '−53%'], [L('Capacity needed', 'السعة المطلوبة'), 'F128', 'F64', 'SAR 225K / yr']];
 p.innerHTML = `<div class="ph"><div><span class="kick">${L('Evaluation', 'التقييم')}</span><h2>${L('Experiments & results', 'التجارب والنتائج')}</h2><p>${L('A before/after study on a simulated four-subsidiary group: 90 days on a standard Fabric rollout, then 90 days with Lumen switched on, same workload growth (+18% users).', 'دراسة قبل وبعد على مجموعة محاكاة من أربع شركات: 90 يومًا على تطبيق Fabric عادي، ثم 90 يومًا مع تشغيل لومن، بنفس نمو العمل (+18% مستخدمين).')}</p></div></div>
 <div class="grid g12"><div class="card"><h3>${L('Setup', 'الإعداد')}</h3><div class="kv"><span>${L('Tenant', 'المستأجر')}</span><b>${L('1 · 4 domains · 3 capacities (F64 prod)', '1 · 4 نطاقات · 3 سعات (F64 للإنتاج)')}</b><span>${L('Workload', 'الحمل')}</span><b>${L('38 pipelines · 412 tables · 4.1 TB', '38 خطًا · 412 جدولًا · 4.1 تيرابايت')}</b><span>${L('Users', 'المستخدمون')}</span><b>1,050 → 1,240</b><span>${L('AI eval', 'تقييم الذكاء')}</span><b>${L('200 questions graded vs certified numbers', '200 سؤال مصحّحة مقابل الأرقام المعتمدة')}</b><span>${L('Periods', 'الفترات')}</span><b>${L('90 d baseline · 90 d Lumen', '90 يومًا أساس · 90 يومًا لومن')}</b></div><p class="note" style="margin-top:10px">${L('Simulated data, designed to be realistic; the method, not the exact numbers, is the contribution.', 'بيانات محاكاة مصممة لتكون واقعية، والمساهمة هي المنهجية وليست الأرقام بالضبط.')}</p></div>
  <div class="card"><h3>${L('Table 1 · Results', 'الجدول 1 · النتائج')}</h3><div class="cmp cmph"><span>${L('Metric', 'المؤشر')}</span><span style="text-align:end">${L('Baseline', 'الأساس')}</span><span style="text-align:end">Lumen</span><span style="text-align:end">Δ</span></div>${R.map(r => `<div class="cmp"><span>${r[0]}</span><b class="b0">${r[1]}</b><b class="b1">${r[2]}</b><span class="dd">${r[3]}</span></div>`).join('')}</div></div>
 <div class="grid g2 sec"><div class="card"><h3>${L('Figure 2 · weekly peak CU', 'الشكل 2 · ذروة CU الأسبوعية')}</h3><svg class="ch" id="f2"></svg><div class="legend"><span><i style="background:#9aa4b2"></i>${L('baseline', 'الأساس')}</span><span><i style="background:#0f6cbd"></i>Lumen (Autopilot)</span></div></div>
  <div class="card"><h3>${L('Figure 3 · AI answer quality', 'الشكل 3 · جودة إجابات الذكاء')}</h3><div id="f3"></div></div></div>
 <div class="grid g2 sec"><div class="card"><h3>${L('Discussion', 'النقاش')}</h3>${[[L('Metadata is the lever', 'البيانات الوصفية هي الرافعة'), L('Contracts, lineage and CU telemetry already exist in Fabric. Using them to drive gates, schedules and AI access cost little engineering.', 'العقود والتتبّع وقياسات CU موجودة أصلًا في Fabric، واستخدامها لقيادة البوابات والجداول ووصول الذكاء ما كلّف هندسة كثيرة.')], [L('Cost and governance reinforce each other', 'التكلفة والحوكمة تعزز بعضها'), L('Incremental, gated loads use fewer CUs; fewer peaks leave room for interactive reports; trusted data makes Copilot worth its CU.', 'التحميل التزايدي المقيّد يستهلك CU أقل، والذروات الأقل تترك مساحة للتقارير، والبيانات الموثوقة تخلي Copilot يستاهل استهلاكه.')], [L('People stay in the loop', 'الإنسان يبقى في الحلقة'), L('Planner overrides improved the model more than any new feature; owners fix data at the source because the gate tells them exactly what broke.', 'تعديلات المخططين حسّنت النموذج أكثر من أي ميزة جديدة، والملاك يصلحون البيانات من المصدر لأن البوابة تقول لهم بالضبط وش انكسر.')]].map(([a, b], i) => `<div class="step-l"><i>${i + 1}</i><span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>
  <div class="card"><h3>${L('Limitations & threats to validity', 'القيود ومخاطر الصلاحية')}</h3>${[[L('Simulated workload', 'حمل محاكى'), L('Real tenants have messier jobs and dependencies; Autopilot should start in shadow mode.', 'المستأجرون الحقيقيون عندهم مهام واعتماديات أعقد، والطيار الآلي لازم يبدأ بوضع المراقبة فقط.')], [L('Flexible jobs only', 'المهام المرنة فقط'), L('Gains depend on how many jobs have a time window (here about 40%).', 'المكاسب تعتمد على عدد المهام اللي لها نافذة زمنية (هنا حوالي 40%).')], [L('Trust weights are a judgment', 'أوزان الثقة اجتهاد'), L('Weights should be calibrated with data owners and reviewed quarterly.', 'الأوزان لازم تُعايَر مع ملاك البيانات وتُراجع كل ربع سنة.')], [L('Platform features move', 'ميزات المنصة تتغير'), L('Write-back and some Copilot features were in preview at the time of writing.', 'الكتابة من التقرير وبعض ميزات Copilot كانت في المعاينة وقت الكتابة.')]].map(([a, b]) => `<div class="lim"><b>${a}</b><small>${b}</small></div>`).join('')}</div></div>`;
 U.redraw = () => { const s = $('#f2'); if(s) U.line(s, [{id: 'b', d: [96, 99, 103, 101, 106, 108, 104, 109, 112, 107, 111, 110, 112], c: '#9aa4b2', w: 2}, {id: 'l', d: [74, 77, 75, 78, 76, 74, 77, 76, 75, 76, 74, 76, 75], c: '#0f6cbd', area: true}], {min: 50, max: 125, h: 230, ticks: [50, 75, 100, 125], tf: t => t + '%', lines: [{v: 100, c: '#c4314b', t: L('throttling risk', 'خطر التقييد')}], xl: [[0, 'w1'], [6, 'w7'], [12, 'w13']]}); };
 $('#f3').innerHTML = [[L('Correct', 'صحيحة'), 78, 94, '#0b7a5a'], [L('Confident but wrong', 'واثقة لكن خاطئة'), 14, 1.5, '#c4314b'], [L('Refused / redirected', 'رفض / تحويل'), 0, 4.5, '#a15c00'], [L('Cited certified source', 'استشهد بمصدر معتمد'), 61, 100, '#0f6cbd']].map(([n, a, b, c]) => `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:12.5px"><b>${n}</b><span class="mut">${a}% → <b style="color:${c}">${b}%</b></span></div><div style="display:grid;gap:3px;margin-top:4px"><span style="height:8px;border-radius:4px;background:#9aa4b2;width:${a}%"></span><span style="height:8px;border-radius:4px;background:${c};width:${b}%"></span></div></div>`).join('') + `<div class="legend" style="margin-top:6px"><span><i style="background:#9aa4b2"></i>${L('no gate', 'بدون بوابة')}</span><span><i style="background:#0f6cbd"></i>${L('trust-gated', 'مقيّد بالثقة')}</span></div>`;
};

U.V.build = p => {
 const S = U.st.build = U.st.build || {tab: 'plan', code: 'trust'};
 const WS = [['ret-bronze-prod', 'Retail', 'Lakehouse lh_ret_b · pipelines', 'cap-prod-f64'], ['ret-gold-prod', 'Retail', 'Warehouse wh_ret_g · contracts', 'cap-prod-f64'], ['log-rt-prod', 'Logistics', 'Eventstream · Eventhouse · Activator', 'cap-prod-f64'], ['fin-gold-prod', 'Finance', 'Warehouse wh_fin_g', 'cap-prod-f64'], ['group-semantic-prod', 'Platform', 'SM Group Performance · reports · app', 'cap-prod-f64'], ['platform-ops', 'Platform', 'nb_trust_score · autopilot · monitoring', 'cap-prod-f64'], ['ds-lab', 'Data science', 'experiments · model registry', 'cap-dev-f16'], ['*-dev / *-test', L('All', 'الكل'), L('Git-connected copies', 'نسخ مربوطة بـ Git'), 'cap-dev-f16']];
 const PLAN = [['W1–2', L('Foundations', 'الأساسات'), L('Capacities, domains, workspace naming, Git, deployment pipelines, security groups.', 'السعات والنطاقات وتسمية مساحات العمل وGit وخطوط النشر ومجموعات الأمان.')], ['W3–4', L('Retail ingest + medallion', 'استيعاب التجزئة + الطبقات'), L('Mirroring for POS, incremental ERP pipeline, Bronze → Silver.', 'مرآة لنقاط البيع، وخط ERP تزايدي، وBronze إلى Silver.')], ['W5', L('Contracts & gate (C1)', 'العقود والبوابة (م1)'), L('First 10 contracts, generated tests, quarantine tables.', 'أول 10 عقود، واختبارات مولّدة، وجداول عزل.')], ['W6', L('Semantic model & report (C5)', 'النموذج والتقرير (م5)'), L('Direct Lake model, RLS roles, executive app.', 'نموذج Direct Lake وأدوار RLS وتطبيق تنفيذي.')], ['W7', L('Trust Score & Copilot pilot (C4)', 'مؤشر الثقة وتجربة Copilot (م4)'), L('Hourly score, badges, 25-user gated pilot, 200-question eval.', 'مؤشر ساعي وشارات وتجربة مقيّدة لـ 25 مستخدمًا وتقييم 200 سؤال.')], ['W8', L('Autopilot in shadow mode (C3)', 'الطيار الآلي بوضع المراقبة (م3)'), L('Recommend schedules only; compare predicted vs actual CU.', 'يقترح الجداول فقط، ويقارن CU المتوقع بالفعلي.')], ['W9–10', L('Closed-loop ML (C2)', 'تعلم الآلة بحلقة مغلقة (م2)'), L('Demand model, batch scoring, write-back, drift trigger.', 'نموذج الطلب، والتقييم الدفعي، والكتابة من التقرير، ومُشغّل الانحراف.')], ['W11–12', L('Scale', 'التوسّع'), L('Logistics, Finance, Holding onboarded; Autopilot live; monthly scorecard.', 'ضم اللوجستية والمالية والقابضة، وتشغيل الطيار الآلي فعليًا، وبطاقة أداء شهرية.')]];
 const CODE = {trust: ['nb_trust_score.py', 'python', `from pyspark.sql import functions as F
W = {"freshness": .30, "quality": .30, "lineage": .15, "ownership": .15, "usage": .10}

fresh = (spark.read.table("ops.table_freshness")              # minutes late vs contract SLA
         .withColumn("freshness", F.greatest(F.lit(0), 100 - F.col("minutes_late") / 3)))
qual  = (spark.read.table("ops.contract_results")              # last 7 days of gate results
         .groupBy("dataset").agg((F.avg("pass_rate") * 100).alias("quality")))
lin   = spark.read.table("ops.lineage_coverage")               # % columns with upstream lineage
own   = (spark.read.table("ops.catalog")                        # certified + named owner
         .withColumn("ownership", F.when(F.col("endorsement") == "Certified", 100)
                                   .when(F.col("owner").isNotNull(), 60).otherwise(0)))
use   = spark.read.table("ops.usage_stability")                # query volume stability, 0-100

t = (fresh.join(qual, "dataset").join(lin, "dataset").join(own, "dataset").join(use, "dataset")
     .withColumn("trust", sum(F.col(k) * w for k, w in W.items()))
     .withColumn("scored_at", F.current_timestamp()))
t.write.mode("overwrite").saveAsTable("ops.trust_score")       # read by Power BI + agent policy`],
  auto: ['autopilot.py', 'python', `import requests, pandas as pd
API = "https://api.fabric.microsoft.com/v1"
H = {"Authorization": f"Bearer {token()}"}                       # workspace identity / SPN

# 1. learn: average CU% per job and hour from the Capacity Metrics semantic model export
cu = pd.read_parquet("/lakehouse/default/Files/ops/cu_by_item_hour.parquet")
cost = cu.groupby("item_id")["cu_pct_hours"].mean()

# 2. plan: largest job first, best feasible slot under the target peak
plan = greedy_schedule(jobs=load_jobs_with_windows(), cost=cost, base=interactive_profile(cu), target=0.80)

# 3. apply (shadow mode writes a report instead)
for job in plan.changed():
    url = f"{API}/workspaces/{job.ws}/items/{job.item}/jobs/{job.type}/schedules/{job.schedule_id}"
    requests.patch(url, headers=H, json={"enabled": True, "configuration": job.cron()}).raise_for_status()`],
  kql: ['workspace monitoring · KQL', 'kql', `// slowest semantic model queries in the last day (workspace monitoring Eventhouse)
SemanticModelLogs
| where Timestamp > ago(1d) and OperationName == "QueryEnd"
| summarize p95 = percentile(DurationMs, 95), runs = count() by ItemName, bin(Timestamp, 1h)
| where p95 > 3000
| order by p95 desc`],
  cicd: ['deploy.yml (Azure DevOps)', 'yaml', `trigger: [main]
stages:
  - stage: test
    jobs:
      - job: contracts
        steps:
          - script: python tools/validate_contracts.py contracts/   # schema + semver rules
          - script: python tools/generate_tests.py --check
  - stage: deploy
    dependsOn: test
    jobs:
      - job: fabric
        steps:
          - script: pip install fabric-cicd
          - script: python tools/deploy.py --env prod --workspaces ret-gold-prod group-semantic-prod`]};
 p.innerHTML = `<div class="ph"><div><span class="kick">${L('Delivery', 'التسليم')}</span><h2>${L('Implementation guide', 'دليل التنفيذ')}</h2><p>${L('How to build Lumen on a real tenant in twelve weeks, with native Fabric items only.', 'كيف نبني لومن على مستأجر حقيقي خلال 12 أسبوعًا، بعناصر Fabric الأصلية فقط.')}</p></div></div>
 ${U.tabs('bt', [['plan', L('12-week plan', 'خطة 12 أسبوعًا')], ['ws', L('Workspaces & items', 'مساحات العمل والعناصر')], ['code', L('Code', 'الكود')], ['raci', L('Who does what', 'مين يسوي وش')]], S.tab)}<div id="bB"></div>`;
 const B = $('#bB'); U.bindTabs(p, 'bt', t => { S.tab = t; draw(); });
 const draw = () => ({plan, ws, code, raci})[S.tab]();
 function plan(){ B.innerHTML = `<div class="card">${PLAN.map(([w, t, d], i) => `<div class="step-l"><i style="width:auto;min-width:48px;padding:0 8px;border-radius:8px">${w}</i><span style="flex:1"><b>${t}</b><small>${d}</small></span><span class="bar2" style="width:160px;align-self:center"><i style="width:${(i + 1) / PLAN.length * 100}%"></i></span></div>`).join('')}</div>`; }
 function ws(){ B.innerHTML = `<div class="card"><div class="tw"><table><thead><tr><th>${L('Workspace', 'مساحة العمل')}</th><th>${L('Domain', 'النطاق')}</th><th>${L('Main items', 'العناصر الرئيسية')}</th><th>${L('Capacity', 'السعة')}</th></tr></thead><tbody>${WS.map(w => `<tr><td class="mono"><b>${w[0]}</b></td><td>${w[1]}</td><td>${w[2]}</td><td class="mono">${w[3]}</td></tr>`).join('')}</tbody></table></div><p class="note" style="margin-top:10px">${L('Naming: <domain>-<layer>-<env>. Production is deploy-only; access is granted to Entra ID groups, never to individuals.', 'التسمية: <النطاق>-<الطبقة>-<البيئة>. الإنتاج للنشر فقط، والصلاحيات لمجموعات Entra ID، ما تُعطى لأفراد.')}</p></div>`; }
 function code(){ const c = CODE[S.code]; B.innerHTML = `<div class="chips" style="margin-bottom:12px">${[['trust', 'Trust Score'], ['auto', 'Capacity Autopilot'], ['kql', L('Monitoring (KQL)', 'المراقبة (KQL)')], ['cicd', 'CI/CD']].map(([k, n]) => `<button class="chip" data-c="${k}" aria-pressed="${S.code === k}" type="button">${n}</button>`).join('')}</div>${U.code(c[0], c[2], c[1])}`;
  B.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { S.code = b.dataset.c; code(); })); U.bindCopy(B); }
 function raci(){ const RA = [[L('Contracts', 'العقود'), 'A', 'R', 'C', 'I'], [L('Pipelines & gate', 'الخطوط والبوابة'), 'A', 'C', 'R', 'I'], [L('Semantic model & RLS', 'النموذج وRLS'), 'A', 'C', 'R', 'C'], [L('Trust weights', 'أوزان الثقة'), 'A', 'R', 'C', 'C'], [L('Autopilot', 'الطيار الآلي'), 'A', 'I', 'R', 'I'], [L('ML model', 'نموذج تعلم الآلة'), 'A', 'C', 'C', 'R']];
  B.innerHTML = `<div class="card"><div class="tw"><table><thead><tr><th></th><th>${L('Platform lead', 'قائد المنصة')}</th><th>${L('Data owner (domain)', 'مالك البيانات (النطاق)')}</th><th>${L('Data engineers', 'مهندسو البيانات')}</th><th>${L('Data science', 'علم البيانات')}</th></tr></thead><tbody>${RA.map(r => `<tr><td><b>${r[0]}</b></td>${r.slice(1).map(x => `<td><span class="pill ${x === 'A' ? 'info' : x === 'R' ? 'ok' : ''}">${x}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note" style="margin-top:10px">R = ${L('does the work', 'ينفّذ')} · A = ${L('accountable', 'المسؤول النهائي')} · C = ${L('consulted', 'يُستشار')} · I = ${L('informed', 'يُبلَّغ')}</p></div>`; }
 draw();
};
})();
