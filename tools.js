// Lumen: Fabric Workbench — one hands-on lab per Fabric tool, plus the author's signature framework.
(() => {
const {L, esc, fmt} = U;
const st = (k, d) => (U.st[k] = U.st[k] || d);
const pill = (t, c = '') => `<span class="pill ${c}">${t}</span>`;

// Shared lab layout: header, internals, live lab, code, pitfalls.
function lab(p, o){
 p.innerHTML = `<div class="ph"><div><span class="kick">${L('Fabric Workbench', 'ورشة Fabric')} · ${o.n}</span><h2>${o.title}</h2><p>${o.lead}</p></div>${o.badge || ''}</div>
 <div class="grid g12"><div class="card"><h3>${L('How it really works', 'كيف تشتغل فعليًا')}</h3><ul class="facts">${o.facts.map(f => `<li>${f}</li>`).join('')}</ul></div>
 <div class="card lab"><h3>${L('Try it', 'جرّبها')} ${pill(L('live simulation', 'محاكاة حيّة'), 'info')}</h3><div id="lab"></div></div></div>
 <div class="grid g21 sec"><div>${o.code.map(c => U.code(...c)).join('<div style="height:12px"></div>')}</div>
 <div class="grid" style="align-content:start"><div class="card"><h3>${L('Pitfalls I watch for', 'أخطاء أنتبه لها')}</h3><ul class="facts">${o.traps.map(f => `<li>${f}</li>`).join('')}</ul></div></div></div>`;
 U.bindCopy(p);
 o.run(p.querySelector('#lab'));
}

// ---------------- Hub ----------------
const LABS0 = [
 ['onelake', 'db', ['OneLake', 'OneLake'], ['Delta log, versions, OPTIMIZE, VACUUM, time travel, shortcuts', 'سجل Delta والإصدارات وOPTIMIZE وVACUUM والرجوع بالزمن والاختصارات']],
 ['lakehouse', 'spark', ['Lakehouse', 'Lakehouse'], ['Medallion MERGE with dedup and late data; read-only SQL endpoint', 'MERGE بين الطبقات مع إزالة التكرار والبيانات المتأخرة؛ نقطة SQL للقراءة فقط']],
 ['factory', 'flow', ['Data Factory', 'Data Factory'], ['Watermark incremental pipeline with failure and safe re-run', 'خط تحميل تدريجي بالـ Watermark مع فشل وإعادة تشغيل آمنة']],
 ['warehouse', 'db', ['Warehouse', 'Warehouse'], ['Multi-table ACID transaction vs two separate Spark writes', 'معاملة ACID على أكثر من جدول مقابل كتابتين منفصلتين في Spark']],
 ['rti', 'wave', ['Real-Time Intelligence', 'Real-Time Intelligence'], ['Eventstream → Eventhouse (KQL) → Activator alerts, live', 'Eventstream ثم Eventhouse ثم تنبيهات Activator، مباشر']],
 ['directlake', 'pbi', ['Power BI · Direct Lake', 'Power BI · Direct Lake'], ['Framing, guardrails by SKU, DirectQuery fallback', 'التأطير وحدود كل سعة والرجوع إلى DirectQuery']],
 ['capacity', 'gauge', ['Capacity & CU', 'السعة ووحدات CU'], ['Smoothing, carry-forward and the four throttling stages', 'التنعيم والترحيل ومراحل التقييد الأربع']],
 ['govern', 'trust', ['Security & governance', 'الأمان والحوكمة'], ['Workspace roles, RLS by persona, label inheritance', 'أدوار مساحات العمل وRLS حسب المستخدم ووراثة التصنيفات']],
 ['mirror', 'db', ['Mirroring', 'Mirroring'], ['Live CDC replication of an operational DB into Delta, pause and catch up', 'نسخ CDC مباشر لقاعدة تشغيلية إلى Delta، مع إيقاف ولحاق']],
 ['ds', 'ml', ['Data Science · MLflow', 'علم البيانات · MLflow'], ['Experiments, overfitting, model registry and PREDICT batch scoring', 'التجارب والإفراط في التعلم وسجل النماذج والتنبؤ بالدفعات']],
 ['cicd', 'build', ['CI/CD · Git & deployment', 'CI/CD · Git والنشر'], ['Dev → Test → Prod with deployment rules and approvals', 'تطوير ثم اختبار ثم إنتاج مع قواعد النشر والموافقات']],
 ['agent', 'ai', ['Copilot & data agents', 'Copilot ووكلاء البيانات'], ['Grounded vs ungrounded answers, instructions and example queries', 'إجابات مبنية على البيانات مقابل التخمين، والتعليمات والأمثلة']]
];
U.V.wb = p => {
 p.innerHTML = `<div class="hero"><span class="kick">${L('Fabric Workbench', 'ورشة Fabric')}</span><h1>${L('Every Fabric tool, opened up and tested', 'كل أداة في Fabric، مفتوحة ومُجرّبة')}</h1><p class="sub">${L('Twelve hands-on labs. Each one explains what the engine does under the hood, lets you break it on purpose, shows the production code, and lists the pitfalls to avoid.', 'اثنا عشر مختبرًا عمليًا. كل مختبر يشرح وش يسوي المحرك من الداخل، ويخليك تكسره عمدًا، ويعرض كود الإنتاج، والأخطاء اللي لازم تتجنبها.')}</p></div>
 <div class="grid g4 sec">${LABS0.map(([id, ic, n, d], i) => `<a class="card labc" href="#${id}"><span class="ln">${String(i + 1).padStart(2, '0')}</span>${U.I(U.IC[ic])}<b>${L(...n)}</b><span class="note">${L(...d)}</span></a>`).join('')}</div>
 <a class="card sec sigc" href="#sig"><span class="kick">${L('Signature contribution', 'المساهمة المميزة')}</span><h3>${L('NDMO × Fabric control map, and a workload-to-item decision engine', 'خريطة ضوابط NDMO × Fabric، ومحرك قرار يختار الأداة المناسبة')}</h3><p class="note">${L('Built from 8 NDMO assessments I led: every national data-management domain mapped to the Fabric feature that enforces it and the evidence an auditor will ask for.', 'مبنية من 8 تقييمات NDMO قدتها: كل مجال من مجالات إدارة البيانات الوطنية مربوط بميزة Fabric اللي تطبّقه والدليل اللي بيطلبه المدقق.')}</p></a>`;
};

// ---------------- 1 · OneLake ----------------
U.V.onelake = p => lab(p, {
 n: '01', title: L('OneLake · the Delta log, opened up', 'OneLake · سجل Delta من الداخل'),
 lead: L('OneLake is one ADLS Gen2–compatible lake per tenant. Every table is Delta Parquet: immutable Parquet files plus a JSON transaction log. Push the buttons and watch the log.', 'OneLake بحيرة وحدة متوافقة مع ADLS Gen2 لكل مستأجر. كل جدول Delta Parquet: ملفات Parquet ما تتعدل، مع سجل معاملات JSON. اضغط الأزرار وشوف السجل.'),
 facts: [L('<b>Path:</b> <code>abfss://&lt;workspace&gt;@onelake.dfs.fabric.microsoft.com/&lt;item&gt;.Lakehouse/Tables/&lt;table&gt;</code>. Any ADLS-aware tool can read it.', '<b>المسار:</b> <code>abfss://&lt;workspace&gt;@onelake.dfs.fabric.microsoft.com/&lt;item&gt;.Lakehouse/Tables/&lt;table&gt;</code>. أي أداة تفهم ADLS تقدر تقرأه.'),
  L('<b>Parquet files never change.</b> An UPDATE rewrites the affected files and the log records <code>remove</code> + <code>add</code>. That is copy-on-write.', '<b>ملفات Parquet ما تتغير أبدًا.</b> الـ UPDATE يعيد كتابة الملفات المتأثرة، والسجل يسجّل <code>remove</code> و<code>add</code>. هذا اسمه copy-on-write.'),
  L('<b>Every commit is a version.</b> Readers see a consistent snapshot, which makes time travel (<code>VERSION AS OF</code>) possible.', '<b>كل commit إصدار جديد.</b> القارئ يشوف لقطة متسقة، وهذا يخلي الرجوع بالزمن (<code>VERSION AS OF</code>) ممكن.'),
  L('<b>OPTIMIZE</b> compacts small files; Fabric adds <b>V-Order</b>, a write-time sort and encoding that speeds up Direct Lake and SQL reads.', '<b>OPTIMIZE</b> يدمج الملفات الصغيرة، وFabric يضيف <b>V-Order</b>، وهو ترتيب وترميز وقت الكتابة يسرّع قراءة Direct Lake وSQL.'),
  L('<b>VACUUM</b> physically deletes unreferenced files older than the retention (default 7 days). After it, time travel to those versions fails.', '<b>VACUUM</b> يحذف فعليًا الملفات غير المستخدمة الأقدم من مدة الاحتفاظ (الافتراضي 7 أيام). بعده يفشل الرجوع لتلك الإصدارات.'),
  L('<b>Shortcuts</b> point at ADLS, S3, GCS, Dataverse or another OneLake item. Zero bytes copied; security is checked at the target.', '<b>الاختصارات</b> تؤشر على ADLS أو S3 أو GCS أو Dataverse أو عنصر OneLake ثاني. صفر بايت منسوخ، والأمان يُتحقق منه في الوجهة.')],
 code: [['notebook · delta_ops.py', `# Inspect, compact and travel a Delta table in a Fabric notebook
from delta.tables import DeltaTable
t = DeltaTable.forName(spark, "silver.orders")

t.history().select("version", "operation", "operationMetrics").show(truncate=False)

spark.sql("OPTIMIZE silver.orders VORDER")           # compact + V-Order
spark.sql("VACUUM silver.orders RETAIN 168 HOURS")   # keep 7 days of history

# Time travel: what did Gold look like before last night's load?
df_v3 = spark.read.option("versionAsOf", 3).table("silver.orders")
df_v3.count()`, 'python']],
 traps: [L('Streaming and frequent small appends create thousands of tiny files; schedule OPTIMIZE.', 'البث والإضافات الصغيرة المتكررة تسوي آلاف الملفات الصغيرة، فجدول OPTIMIZE.'), L('Running VACUUM with short retention silently kills time travel and audit replays.', 'تشغيل VACUUM بمدة احتفاظ قصيرة يقتل الرجوع بالزمن وإعادة التدقيق بدون ما تنتبه.'), L('A shortcut is not a copy: if the source is deleted or its permissions change, the shortcut breaks.', 'الاختصار مو نسخة: إذا انحذف المصدر أو تغيرت صلاحياته، ينكسر الاختصار.')],
 run: box => {
  const S = st('ol', null) || (U.st.ol = {v: 0, log: [{v: 0, op: 'CREATE TABLE', add: ['part-000'], rm: []}], files: {'part-000': {rows: 5000, small: false, live: true, from: 0}}, n: 1, vac: false, at: 0, sc: false});
  const rowsAt = v => { const live = new Set(); S.log.filter(c => c.v <= v).forEach(c => { c.add.forEach(f => live.add(f)); c.rm.forEach(f => live.delete(f)); }); let r = 0, ok = true; live.forEach(f => { if(!S.files[f] || S.files[f].gone) ok = false; else r += S.files[f].rows; }); return ok ? r : null; };
  const commit = (op, add, rm) => { S.v++; S.log.push({v: S.v, op, add, rm}); add.forEach(f => S.files[f].from = S.v); rm.forEach(f => S.files[f].live = false); S.at = S.v; draw(); };
  const nf = (rows, small) => { const id = 'part-' + String(S.n++).padStart(3, '0'); S.files[id] = {rows, small, live: true}; return id; };
  const act = {
   append: () => commit('WRITE (append)', [nf(1000, true)], []),
   update: () => { const f = Object.keys(S.files).filter(k => S.files[k].live).pop(); commit('UPDATE (120 rows)', [nf(S.files[f].rows, S.files[f].small)], [f]); },
   optimize: () => { const sm = Object.keys(S.files).filter(k => S.files[k].live && S.files[k].small); if(sm.length < 2) return msg(L('Nothing to compact: fewer than two small files.', 'ما فيه شي يندمج: أقل من ملفين صغار.')); const rows = sm.reduce((s, k) => s + S.files[k].rows, 0); commit('OPTIMIZE · VORDER', [nf(rows, false)], sm); },
   vacuum: () => { let n = 0; Object.keys(S.files).forEach(k => { if(!S.files[k].live && !S.files[k].gone){ S.files[k].gone = true; n++; } }); msg(n ? L(`VACUUM deleted ${n} unreferenced file(s). Older versions can no longer be read.`, `VACUUM حذف ${n} ملف غير مستخدم. الإصدارات القديمة ما عاد تنقرأ.`) : L('No unreferenced files to delete.', 'ما فيه ملفات غير مستخدمة للحذف.')); draw(); },
   reset: () => { delete U.st.ol; U.V.onelake($('#page')); }
  };
  let note = '';
  const msg = t => { note = t; draw(); };
  const $ = s => document.querySelector(s);
  function draw(){
   const r = rowsAt(S.at);
   box.innerHTML = `<div class="btns"><button type="button" data-a="append">+ ${L('Append 1,000 rows', 'إضافة 1,000 صف')}</button><button type="button" data-a="update">${L('UPDATE 120 rows', 'تحديث 120 صف')}</button><button type="button" data-a="optimize">OPTIMIZE</button><button type="button" data-a="vacuum">VACUUM</button><button type="button" class="ghost" data-a="reset">${L('Reset', 'إعادة')}</button></div>
   <div class="grid g2" style="margin-top:12px"><div><div class="mini-h">_delta_log/</div><div class="term">${S.log.map(c => `<div class="tl${c.v === S.at ? ' on' : ''}" data-v="${c.v}"><span class="mono">${String(c.v).padStart(20, '0')}.json</span><span>${c.op}</span><small>${c.add.map(f => '+' + f).join(' ')} ${c.rm.map(f => '−' + f).join(' ')}</small></div>`).join('')}</div><p class="note">${L('Click a version to time-travel.', 'اضغط على إصدار عشان ترجع له.')}</p></div>
   <div><div class="mini-h">Tables/silver.orders/</div><table><tr><th>${L('File', 'الملف')}</th><th class="num">${L('Rows', 'الصفوف')}</th><th>${L('State', 'الحالة')}</th></tr>${Object.entries(S.files).map(([k, f]) => `<tr><td class="mono">${k}.parquet</td><td class="num">${fmt(f.rows)}</td><td>${f.gone ? pill(L('deleted', 'محذوف'), 'bad') : f.live ? pill(f.small ? L('live · small', 'نشط · صغير') : L('live', 'نشط'), f.small ? 'warn' : 'ok') : pill(L('tombstoned', 'مُعلَّم للحذف'))}</td></tr>`).join('')}</table></div></div>
   <div class="out">${L('Query', 'الاستعلام')}: <code>SELECT COUNT(*) FROM silver.orders VERSION AS OF ${S.at}</code> → ${r === null ? `<b class="badt">${L('FileNotFound: files removed by VACUUM', 'FileNotFound: الملفات حذفها VACUUM')}</b>` : `<b>${fmt(r)}</b>`}</div>
   ${note ? `<p class="note">${note}</p>` : ''}
   <label class="toggle" style="margin-top:10px"><input type="checkbox" id="sc" ${S.sc ? 'checked' : ''}> ${L('Add a shortcut to S3 (s3://partner-feeds/pos/)', 'أضف اختصار إلى S3 (s3://partner-feeds/pos/)')}</label>
   ${S.sc ? `<div class="out">Files/pos_feed → s3://partner-feeds/pos/ · ${L('bytes copied', 'بايت منسوخة')}: <b>0</b> · ${L('reads go to the source, using the shortcut connection identity', 'القراءة تروح للمصدر، بهوية اتصال الاختصار')}</div>` : ''}`;
   box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { note = ''; act[b.dataset.a](); });
   box.querySelectorAll('.tl').forEach(t => t.onclick = () => { S.at = +t.dataset.v; draw(); });
   box.querySelector('#sc').onchange = e => { S.sc = e.target.checked; draw(); };
  }
  draw();
 }
});

// ---------------- 2 · Lakehouse ----------------
U.V.lakehouse = p => lab(p, {
 n: '02', title: L('Lakehouse · Medallion MERGE done right', 'Lakehouse · MERGE بين الطبقات بالطريقة الصحيحة'),
 lead: L('A Bronze batch arrives with a duplicate, a late-arriving stale update and new orders. Compare a naive append with an idempotent MERGE into Silver.', 'دفعة Bronze توصل وفيها تكرار، وتحديث قديم متأخر، وطلبات جديدة. قارن الإضافة العادية مع MERGE آمن لإعادة التشغيل في Silver.'),
 facts: [L('<b>Two areas:</b> <code>Files/</code> for raw anything (CSV, JSON, images) and <code>Tables/</code> for managed Delta tables.', '<b>قسمين:</b> <code>Files/</code> للبيانات الخام بأي صيغة (CSV وJSON وصور)، و<code>Tables/</code> لجداول Delta المُدارة.'),
  L('<b>Engine:</b> Spark (PySpark, Spark SQL, Scala, R) in notebooks and Spark job definitions; starter pools start in seconds.', '<b>المحرك:</b> Spark (PySpark وSpark SQL وScala وR) في الـ Notebooks وتعريفات مهام Spark، والـ starter pools تشتغل خلال ثواني.'),
  L('<b>SQL analytics endpoint</b> is generated automatically: T-SQL reads, views, functions, and SQL-level security, but <b>no DML</b> on the Delta tables.', '<b>نقطة SQL التحليلية</b> تنشأ تلقائيًا: قراءة بـ T-SQL وViews وFunctions وأمان على مستوى SQL، لكن <b>بدون DML</b> على جداول Delta.'),
  L('<b>Idempotency:</b> dedupe the batch by business key keeping the latest <code>updated_at</code>, and only update when the source is newer. Re-running the same batch changes nothing.', '<b>إعادة التشغيل الآمن:</b> أزل التكرار من الدفعة بالمفتاح مع إبقاء أحدث <code>updated_at</code>، وحدّث بس إذا المصدر أحدث. إعادة نفس الدفعة ما تغير شي.'),
  L('<b>Schema:</b> enforce on write; allow evolution (<code>mergeSchema</code>) only through a reviewed contract.', '<b>الهيكل:</b> فرضه وقت الكتابة، والسماح بتطويره (<code>mergeSchema</code>) بس عبر عقد بيانات مُراجَع.')],
 code: [['nb_silver_orders.py', `from pyspark.sql import functions as F, Window
from delta.tables import DeltaTable

src = spark.read.table("bronze.orders_raw").where(F.col("_batch_id") == batch_id)
w = Window.partitionBy("order_id").orderBy(F.col("updated_at").desc())
src = src.withColumn("_rn", F.row_number().over(w)).where("_rn = 1").drop("_rn")

(DeltaTable.forName(spark, "silver.orders").alias("t")
   .merge(src.alias("s"), "t.order_id = s.order_id")
   .whenMatchedUpdateAll(condition="s.updated_at > t.updated_at")  # ignore stale
   .whenNotMatchedInsertAll()
   .execute())`, 'python']],
 traps: [L('Plain append from Bronze to Silver doubles revenue the first time a source resends a file.', 'الإضافة العادية من Bronze إلى Silver تضاعف الإيرادات أول مرة يعيد المصدر إرسال ملف.'), L('MERGE without a newer-than condition lets late, stale events overwrite fresh data.', 'MERGE بدون شرط "أحدث من" يخلي الأحداث القديمة المتأخرة تكتب فوق البيانات الجديدة.'), L('Trying UPDATE through the SQL endpoint: it is read-only; use Spark or a Warehouse.', 'محاولة UPDATE من نقطة SQL: هي للقراءة فقط، فاستخدم Spark أو Warehouse.')],
 run: box => {
  const base = () => [{id: 101, st: 'paid', amt: 120, at: '10:00'}, {id: 102, st: 'shipped', amt: 80, at: '10:20'}, {id: 103, st: 'paid', amt: 45, at: '10:05'}];
  const batch = [{id: 101, st: 'refunded', amt: 120, at: '10:40', k: L('newer update', 'تحديث أحدث')}, {id: 102, st: 'paid', amt: 80, at: '10:10', k: L('stale, late', 'قديم ومتأخر')}, {id: 104, st: 'paid', amt: 60, at: '10:30', k: L('new', 'جديد')}, {id: 104, st: 'paid', amt: 60, at: '10:30', k: L('duplicate', 'مكرر')}, {id: 105, st: 'paid', amt: 210, at: '10:35', k: L('new', 'جديد')}];
  let silver = base(), res = null, sql = '';
  const t = rows => `<table><tr><th>order_id</th><th>status</th><th class="num">amount</th><th>updated_at</th></tr>${rows.map(r => `<tr${r.hl ? ` class="hl ${r.hl}"` : ''}><td class="mono">${r.id}</td><td>${r.st}</td><td class="num">${r.amt}</td><td class="mono">${r.at}</td></tr>`).join('')}</table>`;
  const dups = () => silver.length - new Set(silver.map(r => r.id)).size, tot = () => silver.reduce((s, r) => s + r.amt, 0);
  function draw(){
   box.innerHTML = `<div class="grid g2"><div><div class="mini-h">bronze.orders_raw · batch 42</div><table><tr><th>order_id</th><th>status</th><th>updated_at</th><th></th></tr>${batch.map(r => `<tr><td class="mono">${r.id}</td><td>${r.st}</td><td class="mono">${r.at}</td><td><small class="mut">${r.k}</small></td></tr>`).join('')}</table></div>
   <div><div class="mini-h">silver.orders</div>${t(silver)}</div></div>
   <div class="btns" style="margin-top:12px"><button type="button" data-a="naive">${L('Naive append', 'إضافة عادية')}</button><button type="button" class="pri" data-a="merge">${L('Idempotent MERGE', 'MERGE آمن')}</button><button type="button" data-a="again">${L('Re-run same batch', 'أعد نفس الدفعة')}</button><button type="button" class="ghost" data-a="reset">${L('Reset', 'إعادة')}</button></div>
   ${res ? `<div class="out">${res}</div>` : ''}
   <div class="out">${L('Quality gate', 'بوابة الجودة')}: ${L('duplicate keys', 'مفاتيح مكررة')} <b class="${dups() ? 'badt' : 'okt'}">${dups()}</b> · ${L('total amount', 'إجمالي المبلغ')} <b>${fmt(tot())}</b> ${dups() ? pill(L('BLOCK promotion to Gold', 'امنع النقل إلى Gold'), 'bad') : pill(L('pass', 'نجح'), 'ok')}</div>
   <div class="mini-h" style="margin-top:12px">${L('SQL analytics endpoint', 'نقطة SQL التحليلية')}</div>
   <div class="btns"><button type="button" data-q="sel">SELECT status, COUNT(*) …</button><button type="button" data-q="upd">UPDATE silver.orders SET …</button></div>${sql}`;
   box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => run(b.dataset.a));
   box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const by = {}; silver.forEach(r => by[r.st] = (by[r.st] || 0) + 1); sql = b.dataset.q === 'sel' ? `<div class="out">${Object.entries(by).map(([k, v]) => `${k}: <b>${v}</b>`).join(' · ')}</div>` : `<div class="out badt">Msg 15868: ${L('The SQL analytics endpoint is read-only for Delta tables. Write with Spark, or model this table in a Warehouse.', 'نقطة SQL التحليلية للقراءة فقط على جداول Delta. اكتب بـ Spark، أو انقل الجدول إلى Warehouse.')}</div>`; draw(); });
  }
  let merged = false;
  function run(a){
   if(a === 'reset'){ silver = base(); res = null; sql = ''; merged = false; return draw(); }
   if(a === 'naive'){ silver = silver.map(r => ({...r, hl: ''})).concat(batch.map(r => ({...r, hl: 'bad'}))); res = L(`Appended ${batch.length} rows: duplicates and a stale status got in.`, `أُضيف ${batch.length} صفوف: دخل التكرار وحالة قديمة.`); return draw(); }
   const latest = {}; batch.forEach(r => { if(!latest[r.id] || r.at > latest[r.id].at) latest[r.id] = r; });
   let ins = 0, upd = 0, skip = 0;
   silver = silver.filter((r, i, a) => a.findIndex(x => x.id === r.id) === i).map(r => ({...r, hl: ''}));
   Object.values(latest).forEach(s => { const t = silver.find(r => r.id === s.id); if(!t){ silver.push({id: s.id, st: s.st, amt: s.amt, at: s.at, hl: 'ok'}); ins++; } else if(s.at > t.at){ Object.assign(t, {st: s.st, amt: s.amt, at: s.at, hl: 'info'}); upd++; } else skip++; });
   silver.sort((a, b) => a.id - b.id);
   res = (a === 'again' || merged) ? L(`Re-run: inserted ${ins}, updated ${upd}, skipped ${skip}. Nothing changed, which is the point.`, `إعادة التشغيل: أُضيف ${ins}، وتحدّث ${upd}، وتُجوهل ${skip}. ما تغير شي، وهذا المطلوب.`) : L(`MERGE: deduped 5 → 4 rows · inserted ${ins} · updated ${upd} · skipped ${skip} stale.`, `MERGE: إزالة التكرار من 5 إلى 4 صفوف · أُضيف ${ins} · تحدّث ${upd} · تُجوهل ${skip} قديم.`);
   merged = true; draw();
  }
  draw();
 }
});

// ---------------- 3 · Data Factory ----------------
U.V.factory = p => lab(p, {
 n: '03', title: L('Data Factory · a watermark pipeline that survives failure', 'Data Factory · خط بـ Watermark يصمد أمام الفشل'),
 lead: L('Load only what changed since the last successful run. Add rows at the source, run, then force a Copy failure and re-run.', 'حمّل بس اللي تغير من آخر تشغيل ناجح. أضف صفوف في المصدر، وشغّل، ثم سبّب فشل في النسخ وأعد التشغيل.'),
 facts: [L('<b>Pipelines</b> orchestrate activities (Lookup, Copy, Notebook, Stored procedure, ForEach, If, Web) with schedules, triggers, retries and dependencies.', '<b>Pipelines</b> تنسّق الأنشطة (Lookup وCopy وNotebook وStored procedure وForEach وIf وWeb) مع الجدولة والمشغلات وإعادة المحاولة والاعتماديات.'),
  L('<b>Copy activity / Copy job</b> moves data from 100+ connectors; Copy job has built-in incremental copy.', '<b>Copy activity / Copy job</b> ينقل البيانات من أكثر من 100 موصل، وCopy job فيه نسخ تدريجي جاهز.'),
  L('<b>Dataflows Gen2</b> = Power Query at scale, writing to Lakehouse/Warehouse destinations; good for low-code shaping.', '<b>Dataflows Gen2</b> = Power Query على نطاق كبير، يكتب في Lakehouse أو Warehouse؛ مناسب للتحويل بدون كود.'),
  L('<b>On-premises data gateway</b> reaches SQL Server, Oracle or SAP behind the firewall.', '<b>بوابة البيانات المحلية</b> توصل لـ SQL Server وOracle وSAP ورا الجدار الناري.'),
  L('<b>The rule:</b> capture the new watermark <i>before</i> copying, copy the window <code>(old, new]</code>, and advance the watermark only after success.', '<b>القاعدة:</b> خذ الـ Watermark الجديد <i>قبل</i> النسخ، وانسخ النافذة <code>(القديم، الجديد]</code>، وحدّث الـ Watermark بس بعد النجاح.')],
 code: [['pl_orders_incremental · Copy source query', `-- Lookup: old watermark (control table)
SELECT last_value AS old_wm FROM ctl.watermark WHERE table_name = 'sales.orders';
-- Lookup: new watermark, captured BEFORE the copy
SELECT MAX(modified_at) AS new_wm FROM sales.orders;

-- Copy source query (dynamic content in the pipeline)
SELECT * FROM sales.orders
WHERE modified_at >  '@{activity('LkpOld').output.firstRow.old_wm}'
  AND modified_at <= '@{activity('LkpNew').output.firstRow.new_wm}';

-- On success only: advance the watermark
UPDATE ctl.watermark SET last_value = @new_wm WHERE table_name = 'sales.orders';`, 'sql']],
 traps: [L('Reading MAX(modified_at) after the copy loses rows that arrived during the copy.', 'قراءة MAX(modified_at) بعد النسخ تضيّع الصفوف اللي وصلت أثناء النسخ.'), L('Updating the watermark in the same step as the copy: a failure skips a window forever.', 'تحديث الـ Watermark بنفس خطوة النسخ: أي فشل يتخطى نافذة للأبد.'), L('Deletes are invisible to a modified_at watermark; use CDC, mirroring or soft-delete flags.', 'الحذف ما يبين في Watermark مبني على modified_at، فاستخدم CDC أو Mirroring أو علامات حذف.')],
 run: box => {
  const S = st('df', {src: 12, wm: '00:00', clock: 0, rows: [], runs: [], fail: false, target: 0});
  if(!S.rows.length){ for(let i = 0; i < 12; i++) S.rows.push({id: 1000 + i, m: i}); S.clock = 12; }
  const tm = m => `${String(8 + Math.floor(m / 6)).padStart(2, '0')}:${String((m % 6) * 10).padStart(2, '0')}`;
  const wmMin = () => S.wm === '00:00' ? -1 : S.rows.reduce((x, r) => tm(r.m) === S.wm ? r.m : x, -1);
  function draw(){
   const steps = [['Lookup', L('old watermark', 'الـ Watermark القديم')], ['Lookup', L('new watermark', 'الـ Watermark الجديد')], ['Copy', L('window → Bronze', 'النافذة ← Bronze')], ['Notebook', L('MERGE → Silver', 'MERGE ← Silver')], ['Stored proc', L('advance watermark', 'تحديث الـ Watermark')]];
   const last = S.runs[S.runs.length - 1];
   box.innerHTML = `<div class="dag2">${steps.map(([a, b], i) => `<div class="act ${last ? (last.ok ? 'ok' : (i < 2 ? 'ok' : i === 2 ? 'bad' : 'skip')) : ''}"><b>${a}</b><small>${b}</small></div>`).join('<i>→</i>')}</div>
   <div class="kv" style="margin-top:12px"><span>${L('Source rows', 'صفوف المصدر')}</span><b>${S.rows.length}</b><span>${L('Watermark', 'الـ Watermark')}</span><b class="mono">${S.wm}</b><span>${L('Rows in target', 'صفوف الهدف')}</span><b>${S.target}</b><span>${L('Pending since watermark', 'معلّق من بعد الـ Watermark')}</span><b>${S.rows.filter(r => r.m > wmMin()).length}</b></div>
   <div class="btns" style="margin-top:12px"><button type="button" data-a="add">+ ${L('3 changed rows at source', '3 صفوف متغيرة في المصدر')}</button><button type="button" class="pri" data-a="run">▶ ${L('Run pipeline', 'شغّل الخط')}</button><label class="toggle"><input type="checkbox" id="ff" ${S.fail ? 'checked' : ''}> ${L('Make Copy fail', 'خلّ النسخ يفشل')}</label><button type="button" class="ghost" data-a="reset">${L('Reset', 'إعادة')}</button></div>
   <table style="margin-top:12px"><tr><th>#</th><th>${L('Window', 'النافذة')}</th><th class="num">${L('Copied', 'منسوخ')}</th><th>${L('Status', 'الحالة')}</th><th>${L('Watermark after', 'الـ Watermark بعدها')}</th></tr>${S.runs.slice(-6).map(r => `<tr><td>${r.n}</td><td class="mono">(${r.a}, ${r.b}]</td><td class="num">${r.c}</td><td>${r.ok ? pill(L('Succeeded', 'نجح'), 'ok') : pill(L('Failed · retried 3×', 'فشل · 3 محاولات'), 'bad')}</td><td class="mono">${r.w}</td></tr>`).join('') || `<tr><td colspan="5" class="mut">${L('No runs yet.', 'ما فيه تشغيل للحين.')}</td></tr>`}</table>`;
   box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
   box.querySelector('#ff').onchange = e => { S.fail = e.target.checked; };
  }
  function act(a){
   if(a === 'reset'){ delete U.st.df; return U.V.factory(document.getElementById('page')); }
   if(a === 'add'){ for(let i = 0; i < 3; i++) S.rows.push({id: 1000 + S.rows.length, m: S.clock}); S.clock++; return draw(); }
   const oldM = wmMin(), newM = Math.max(...S.rows.map(r => r.m)), win = S.rows.filter(r => r.m > oldM && r.m <= newM);
   const run = {n: S.runs.length + 1, a: S.wm, b: tm(newM), c: S.fail ? 0 : win.length, ok: !S.fail};
   if(!S.fail){ S.target += win.length; S.wm = tm(newM); }
   run.w = S.wm; S.runs.push(run); draw();
  }
  draw();
 }
});

// ---------------- 4 · Warehouse ----------------
U.V.warehouse = p => lab(p, {
 n: '04', title: L('Warehouse · when you need a real transaction', 'Warehouse · لما تحتاج معاملة حقيقية'),
 lead: L('An order must insert a row and decrement stock together. Inject a failure between the two statements and compare engines.', 'الطلب لازم يضيف صف وينقص المخزون مع بعض. سبّب فشل بين الأمرين وقارن المحركات.'),
 facts: [L('<b>Full T-SQL with DML:</b> INSERT, UPDATE, DELETE, MERGE, CTAS, stored procedures, views, functions.', '<b>T-SQL كامل مع DML:</b> INSERT وUPDATE وDELETE وMERGE وCTAS وStored procedures وViews وFunctions.'),
  L('<b>Multi-table ACID transactions</b> with snapshot isolation; Spark on a Lakehouse is ACID per table only.', '<b>معاملات ACID على أكثر من جدول</b> بعزل Snapshot؛ أما Spark على Lakehouse فهو ACID لكل جدول بس.'),
  L('<b>Storage is still Delta in OneLake</b>, so Spark and Direct Lake read Warehouse tables without copying.', '<b>التخزين برضو Delta في OneLake</b>، فـ Spark وDirect Lake يقرؤون جداول الـ Warehouse بدون نسخ.'),
  L('<b>Cross-database queries:</b> join a Warehouse with a Lakehouse SQL endpoint in the same workspace by three-part name.', '<b>استعلامات عبر قواعد البيانات:</b> اربط Warehouse مع نقطة SQL لـ Lakehouse في نفس مساحة العمل بالاسم الثلاثي.'),
  L('<b>Security:</b> object-level, row-level (RLS), column-level and dynamic data masking in T-SQL.', '<b>الأمان:</b> على مستوى الكائن والصف (RLS) والعمود، وإخفاء البيانات الديناميكي بـ T-SQL.')],
 code: [['wh_sales · usp_place_order.sql', `CREATE PROCEDURE dbo.usp_place_order @order_id INT, @sku VARCHAR(20), @qty INT
AS
BEGIN
  BEGIN TRANSACTION;
    INSERT INTO dbo.orders (order_id, sku, qty, placed_at)
    VALUES (@order_id, @sku, @qty, SYSUTCDATETIME());

    UPDATE dbo.inventory SET on_hand = on_hand - @qty
    WHERE sku = @sku AND on_hand >= @qty;

    IF @@ROWCOUNT = 0
    BEGIN
      ROLLBACK TRANSACTION;   -- both statements undone
      THROW 50001, 'Insufficient stock', 1;
    END
  COMMIT TRANSACTION;
END;`, 'sql']],
 traps: [L('Assuming Spark writes to two Delta tables are atomic together: they are not.', 'تفترض إن كتابة Spark على جدولين Delta تكون ذرّية مع بعض، وهي مو كذا.'), L('Row-by-row loops in T-SQL: think in sets, use CTAS and MERGE.', 'الحلقات صف بصف في T-SQL: فكّر بالمجموعات، واستخدم CTAS وMERGE.'), L('Defining RLS in the Warehouse and forgetting Direct Lake then falls back to DirectQuery.', 'تعرّف RLS في الـ Warehouse وتنسى إن Direct Lake بعدها يرجع لـ DirectQuery.')],
 run: box => {
  let eng = 'wh', fail = true, inv = 10, orders = [], log = [];
  function draw(){
   box.innerHTML = `<div class="btns"><button type="button" class="chip" aria-pressed="${eng === 'wh'}" data-e="wh">Warehouse · T-SQL ${L('transaction', 'معاملة')}</button><button type="button" class="chip" aria-pressed="${eng === 'sp'}" data-e="sp">Lakehouse · ${L('two Spark writes', 'كتابتين Spark')}</button></div>
   <label class="toggle" style="margin-top:10px"><input type="checkbox" id="wf" ${fail ? 'checked' : ''}> ${L('Fail between statement 1 and 2', 'فشل بين الأمر 1 و2')}</label>
   <div class="btns" style="margin-top:10px"><button type="button" class="pri" data-a="go">▶ ${L('Place order #', 'نفّذ الطلب رقم')}${5000 + orders.length + log.length}</button><button type="button" class="ghost" data-a="reset">${L('Reset', 'إعادة')}</button></div>
   <div class="grid g2" style="margin-top:12px"><div class="card in"><div class="mini-h">dbo.orders</div><b class="big">${orders.length}</b><span class="note">${L('rows', 'صفوف')}</span></div><div class="card in"><div class="mini-h">dbo.inventory · SKU-77</div><b class="big">${inv}</b><span class="note">${L('on hand (started at 10)', 'المتوفر (بدأ بـ 10)')}</span></div></div>
   <div class="out">${L('Consistency check', 'فحص الاتساق')}: orders + on_hand = <b>${orders.length + inv}</b> ${orders.length + inv === 10 ? pill(L('consistent', 'متسق'), 'ok') : pill(L('BROKEN: an order without a stock movement', 'مكسور: طلب بدون حركة مخزون'), 'bad')}</div>
   <div class="term" style="margin-top:10px">${log.slice(-6).map(l => `<div class="tl"><span>${l}</span></div>`).join('') || `<div class="tl"><span class="mut">${L('Run log appears here.', 'سجل التشغيل يظهر هنا.')}</span></div>`}</div>`;
   box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { eng = b.dataset.e; draw(); });
   box.querySelector('#wf').onchange = e => { fail = e.target.checked; };
   box.querySelector('[data-a="go"]').onclick = go;
   box.querySelector('[data-a="reset"]').onclick = () => { inv = 10; orders = []; log = []; draw(); };
  }
  function go(){
   const id = 5000 + orders.length + log.length;
   if(eng === 'wh'){ if(fail) log.push(`BEGIN TRAN → INSERT orders(${id}) ✓ → ✗ ${L('error', 'خطأ')} → ROLLBACK · ${L('nothing persisted', 'ما انحفظ شي')}`); else { orders.push(id); inv--; log.push(`BEGIN TRAN → INSERT ✓ → UPDATE ✓ → COMMIT`); } }
   else { orders.push(id); if(fail) log.push(`df.write orders(${id}) ✓ commit v${orders.length} → ✗ ${L('job failed before inventory write', 'فشل قبل كتابة المخزون')}`); else { inv--; log.push(`write orders ✓ · write inventory ✓ (${L('two separate commits', 'commitين منفصلين')})`); } }
   draw();
  }
  draw();
 }
});

// ---------------- 5 · Real-Time Intelligence ----------------
U.V.rti = p => lab(p, {
 n: '05', title: L('Real-Time Intelligence · from event to action in seconds', 'Real-Time Intelligence · من الحدث إلى الإجراء خلال ثواني'),
 lead: L('Delivery events stream in live. Query them with KQL and set an Activator rule; watch alerts fire when a city breaches the threshold.', 'أحداث التوصيل تتدفق مباشرة. استعلم عنها بـ KQL وحط قاعدة Activator، وشوف التنبيهات تنطلق لما مدينة تتجاوز الحد.'),
 facts: [L('<b>Eventstream:</b> no-code ingestion from Event Hubs, Kafka, IoT Hub, CDC sources; transforms (filter, aggregate, join) and routes to many destinations.', '<b>Eventstream:</b> استيعاب بدون كود من Event Hubs وKafka وIoT Hub ومصادر CDC، مع تحويلات (فلترة وتجميع وربط) وتوجيه لوجهات متعددة.'),
  L('<b>Eventhouse / KQL database:</b> columnar, indexed, built for time-series and logs; queries over billions of rows in seconds; data can be mirrored to OneLake as Delta.', '<b>Eventhouse / قاعدة KQL:</b> عمودية ومفهرسة ومصممة للسلاسل الزمنية والسجلات، تستعلم على مليارات الصفوف خلال ثواني، وتقدر تنعكس على OneLake بصيغة Delta.'),
  L('<b>Real-Time dashboards</b> run KQL tiles with auto-refresh.', '<b>لوحات Real-Time</b> تشغّل مربعات KQL مع تحديث تلقائي.'),
  L('<b>Activator</b> watches streams or Power BI visuals and triggers Teams, email, Power Automate or a pipeline when a condition holds.', '<b>Activator</b> يراقب البث أو مرئيات Power BI، ويشغّل Teams أو البريد أو Power Automate أو خط بيانات لما يتحقق شرط.')],
 code: [['kql · delivery_latency.kql', `Deliveries
| where Timestamp > ago(5m)
| summarize avg_min = avg(DeliveryMinutes), orders = count()
    by City, bin(Timestamp, 1m)
| where avg_min > 35          // Activator condition
| order by Timestamp desc

// anomaly detection over the last day
Deliveries
| make-series m = avg(DeliveryMinutes) on Timestamp from ago(1d) to now() step 5m by City
| extend anomalies = series_decompose_anomalies(m)`, 'kql']],
 traps: [L('Using Spark Structured Streaming for sub-second dashboards: Eventhouse is cheaper and faster for this.', 'استخدام Spark Structured Streaming للوحات تحت الثانية: Eventhouse أرخص وأسرع لهالشي.'), L('No retention or caching policy: hot cache grows and costs CUs.', 'بدون سياسة احتفاظ أو تخزين مؤقت: الذاكرة الساخنة تكبر وتستهلك CUs.'), L('Alert storms: add a minimum duration and a cooldown to Activator rules.', 'عاصفة تنبيهات: أضف مدة دنيا وفترة تهدئة لقواعد Activator.')],
 run: box => {
  const C = ['Riyadh', 'Jeddah', 'Dammam', 'Makkah'], base = {Riyadh: 28, Jeddah: 31, Dammam: 26, Makkah: 33};
  const S = st('rti', {buf: [], thr: 35, q: 'avg', alerts: [], t: 0, surge: false});
  const tick = () => { S.t++; C.forEach(c => { const n = 2 + Math.floor(Math.random() * 3); for(let i = 0; i < n; i++) S.buf.push({c, t: S.t, m: Math.max(8, base[c] + (S.surge && c === 'Jeddah' ? 14 : 0) + (Math.random() - .5) * 14)}); }); S.buf = S.buf.filter(e => e.t > S.t - 60); check(); draw(); };
  const avg = (c, w) => { const a = S.buf.filter(e => e.c === c && e.t > S.t - w); return a.length ? a.reduce((s, e) => s + e.m, 0) / a.length : 0; };
  const check = () => C.forEach(c => { const v = avg(c, 10), last = S.alerts.find(a => a.c === c); if(v > S.thr && (!last || S.t - last.t > 15)) S.alerts.unshift({c, v, t: S.t}); });
  function draw(){
   const rows = S.q === 'avg' ? C.map(c => [c, avg(c, 10).toFixed(1), S.buf.filter(e => e.c === c && e.t > S.t - 10).length]) : S.q === 'p95' ? C.map(c => { const a = S.buf.filter(e => e.c === c).map(e => e.m).sort((x, y) => x - y); return [c, (a[Math.floor(a.length * .95)] || 0).toFixed(1), a.length]; }) : S.buf.slice(-6).reverse().map(e => [e.c, e.m.toFixed(1), 't-' + (S.t - e.t) + 's']);
   const qs = {avg: 'summarize avg(DeliveryMinutes), count() by City // last 10s', p95: 'summarize percentile(DeliveryMinutes, 95) by City // last 60s', take: 'take 6 | order by Timestamp desc'};
   box.innerHTML = `<div class="out"><span class="dot live"></span> Eventstream · ${fmt(S.buf.length)} ${L('events in the last 60 s', 'حدث في آخر 60 ثانية')} · ${L('ingest lag', 'تأخر الاستيعاب')} &lt; 2 s</div>
   <div class="btns" style="margin-top:10px">${Object.keys(qs).map(k => `<button type="button" class="chip" aria-pressed="${S.q === k}" data-q="${k}">${k === 'avg' ? L('Avg by city', 'المتوسط حسب المدينة') : k === 'p95' ? 'P95' : L('Latest events', 'آخر الأحداث')}</button>`).join('')}</div>
   <div class="code" style="margin-top:8px"><pre>${U.hl('Deliveries\n| ' + qs[S.q], 'kql')}</pre></div>
   <table style="margin-top:8px"><tr><th>City</th><th class="num">${S.q === 'take' ? 'DeliveryMinutes' : S.q === 'p95' ? 'p95_min' : 'avg_min'}</th><th class="num">${S.q === 'take' ? 'age' : 'count'}</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td class="num${+r[1] > S.thr && S.q !== 'take' ? ' badt' : ''}">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')}</table>
   <div class="grid g2" style="margin-top:12px"><div><div class="mini-h">Activator · ${L('rule', 'القاعدة')}</div><div class="sl"><span>${L('Alert when avg minutes >', 'نبّه لما المتوسط بالدقائق >')} <b>${S.thr}</b></span><input type="range" min="25" max="45" value="${S.thr}" id="thr"></div><label class="toggle" style="margin-top:8px"><input type="checkbox" id="surge" ${S.surge ? 'checked' : ''}> ${L('Simulate a Jeddah rush hour', 'محاكاة ذروة في جدة')}</label></div>
   <div><div class="mini-h">${L('Alerts sent to Teams', 'تنبيهات أُرسلت لـ Teams')}</div><div class="term">${S.alerts.slice(0, 4).map(a => `<div class="tl"><span>⚡ ${a.c}: ${a.v.toFixed(1)} min > ${S.thr} · ${L('ops lead notified', 'تم تنبيه مسؤول العمليات')}</span></div>`).join('') || `<div class="tl"><span class="mut">${L('No alerts. Lower the threshold or start the rush hour.', 'ما فيه تنبيهات. نزّل الحد أو شغّل الذروة.')}</span></div>`}</div></div></div>`;
   box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { S.q = b.dataset.q; draw(); });
   box.querySelector('#thr').oninput = e => { S.thr = +e.target.value; box.querySelector('.sl b').textContent = S.thr; };
   box.querySelector('#thr').onchange = () => draw();
   box.querySelector('#surge').onchange = e => { S.surge = e.target.checked; };
  }
  for(let i = 0; i < 20; i++) tick();
  const iv = setInterval(tick, 1000); U.on(() => clearInterval(iv));
 }
});

// ---------------- 6 · Direct Lake ----------------
const GR = {F32: [1000, 300, 10], F64: [5000, 1500, 25], F128: [5000, 3000, 50], F256: [5000, 6000, 100], F512: [10000, 12000, 200]};
U.V.directlake = p => lab(p, {
 n: '06', title: L('Power BI · Direct Lake, framing and fallback', 'Power BI · Direct Lake والتأطير والرجوع'),
 lead: L('Direct Lake loads Delta columns straight into the VertiPaq engine: import-like speed without import refreshes. Change the inputs and see which mode the query really runs in.', 'Direct Lake يحمّل أعمدة Delta مباشرة في محرك VertiPaq: سرعة قريبة من Import بدون تحديثات Import. غيّر المدخلات وشوف الاستعلام فعليًا يشتغل بأي وضع.'),
 facts: [L('<b>Framing:</b> a "refresh" only re-points the model at the latest Delta version (seconds, metadata only). Until it reframes, users see the framed version.', '<b>التأطير:</b> الـ "refresh" بس يوجّه النموذج لأحدث إصدار Delta (ثواني، بيانات وصفية فقط). لين يعيد التأطير، المستخدمين يشوفون الإصدار المؤطّر.'),
  L('<b>Transcoding on demand:</b> only the columns a query touches are paged into memory, then cached.', '<b>التحميل عند الطلب:</b> بس الأعمدة اللي يلمسها الاستعلام تنتقل للذاكرة، وبعدها تنحفظ مؤقتًا.'),
  L('<b>Guardrails per SKU</b> (files, row groups, rows per table, model memory). Exceed them and Direct Lake on SQL falls back to DirectQuery.', '<b>حدود لكل سعة</b> (الملفات ومجموعات الصفوف والصفوف لكل جدول وذاكرة النموذج). إذا تجاوزتها، Direct Lake على SQL يرجع إلى DirectQuery.'),
  L('<b>Also triggers fallback:</b> SQL views and RLS/OLS defined at the SQL endpoint. Control it with <code>DirectLakeBehavior</code>: Automatic, DirectLakeOnly or DirectQueryOnly.', '<b>كمان يسبب الرجوع:</b> الـ Views وRLS/OLS المعرّفة في نقطة SQL. تتحكم فيه بـ <code>DirectLakeBehavior</code>: Automatic أو DirectLakeOnly أو DirectQueryOnly.'),
  L('<b>V-Order + OPTIMIZE</b> on Gold tables are what keep Direct Lake fast.', '<b>V-Order وOPTIMIZE</b> على جداول Gold هي اللي تخلي Direct Lake سريع.')],
 code: [['semantic model · TMDL + DAX', `// Model property (Tabular Editor / TMDL)
model 'SM Group Performance'
    directLakeBehavior: directLakeOnly   // fail loudly instead of silently slowing down

// Measures stay plain DAX
Revenue = SUM ( fact_sales[net_amount] )
Revenue YoY % =
VAR cur = [Revenue]
VAR prev = CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( dim_date[date] ) )
RETURN DIVIDE ( cur - prev, prev )`, 'dax'], ['notebook · after the Gold load', `# reframe the model right after Gold is written (semantic-link)
import sempy.fabric as fabric
fabric.refresh_dataset("SM Group Performance", refresh_type="full")  # metadata-only for Direct Lake`, 'python']],
 traps: [L('Silent DirectQuery fallback: reports get slow and nobody knows why. Set DirectLakeOnly in production or monitor it.', 'رجوع صامت إلى DirectQuery: التقارير تبطّأ وما أحد يعرف ليش. حط DirectLakeOnly في الإنتاج أو راقبه.'), L('Too many small Parquet files from streaming: you hit the files guardrail.', 'ملفات Parquet صغيرة كثيرة من البث: توصل لحد عدد الملفات.'), L('Turning off automatic updates without scheduling a reframe.', 'إيقاف التحديثات التلقائية بدون جدولة إعادة التأطير.')],
 run: box => {
  const S = st('dl', {sku: 'F64', rows: 900, files: 1200, rls: false, view: false, beh: 'Automatic', ver: 12, framed: 12, auto: false});
  function draw(){
   const g = GR[S.sku], over = S.rows > g[1] ? L(`rows ${fmt(S.rows)}M > ${fmt(g[1])}M`, `الصفوف ${fmt(S.rows)} مليون > ${fmt(g[1])} مليون`) : S.files > g[0] ? L(`files ${fmt(S.files)} > ${fmt(g[0])}`, `الملفات ${fmt(S.files)} > ${fmt(g[0])}`) : '';
   const why = over || (S.rls ? L('RLS defined at the SQL endpoint', 'RLS معرّف في نقطة SQL') : '') || (S.view ? L('table is a SQL view', 'الجدول عبارة عن View') : '');
   let mode, cls, ms;
   if(S.beh === 'DirectQueryOnly'){ mode = 'DirectQuery'; cls = 'warn'; ms = 2400; }
   else if(why){ if(S.beh === 'DirectLakeOnly'){ mode = L('Query error (fallback blocked)', 'خطأ في الاستعلام (الرجوع ممنوع)'); cls = 'bad'; ms = 0; } else { mode = L('DirectQuery fallback', 'رجوع إلى DirectQuery'); cls = 'warn'; ms = 2400 + S.rows; } }
   else { mode = 'Direct Lake'; cls = 'ok'; ms = 180 + S.rows / 20; }
   if(S.auto) S.framed = S.ver;
   const sel = (id, opts, v) => `<select id="${id}">${opts.map(o => `<option${o === v ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
   box.innerHTML = `<div class="frm"><label>${L('Capacity', 'السعة')} ${sel('sku', Object.keys(GR), S.sku)}</label><label>DirectLakeBehavior ${sel('beh', ['Automatic', 'DirectLakeOnly', 'DirectQueryOnly'], S.beh)}</label></div>
   <div class="sl"><span>fact_sales ${L('rows', 'الصفوف')}: <b>${fmt(S.rows)}M</b></span><input type="range" id="rows" min="100" max="7000" step="100" value="${S.rows}"></div>
   <div class="sl"><span>${L('Parquet files', 'ملفات Parquet')}: <b>${fmt(S.files)}</b></span><input type="range" id="files" min="100" max="12000" step="100" value="${S.files}"></div>
   <div class="btns"><label class="toggle"><input type="checkbox" id="rls" ${S.rls ? 'checked' : ''}> ${L('RLS at SQL endpoint', 'RLS في نقطة SQL')}</label><label class="toggle"><input type="checkbox" id="view" ${S.view ? 'checked' : ''}> ${L('Use a SQL view', 'استخدم View')}</label></div>
   <div class="out big2">${L('Query runs in', 'الاستعلام يشتغل بوضع')}: ${pill(mode, cls)} ${ms ? `· ~${fmt(ms)} ms` : ''}${why ? `<br><small>${L('Reason', 'السبب')}: ${why}</small>` : ''}</div>
   <p class="note">${S.sku} ${L('guardrails', 'الحدود')}: ${fmt(g[0])} ${L('files', 'ملف')} · ${fmt(g[1])}M ${L('rows/table', 'صف لكل جدول')} · ${g[2]} GB ${L('model memory', 'ذاكرة النموذج')}. ${L('Approximate; verify current values in Microsoft Learn.', 'تقريبية؛ تأكد من القيم الحالية في Microsoft Learn.')}</p>
   <div class="mini-h" style="margin-top:10px">${L('Framing', 'التأطير')}</div>
   <div class="out">Delta ${L('version in OneLake', 'الإصدار في OneLake')}: <b>v${S.ver}</b> · ${L('model framed at', 'النموذج مؤطّر على')} <b>v${S.framed}</b> ${S.ver === S.framed ? pill(L('fresh', 'محدّث'), 'ok') : pill(L(`users see data ${S.ver - S.framed} load(s) old`, `المستخدمين يشوفون بيانات قديمة بـ ${S.ver - S.framed} تحميل`), 'warn')}</div>
   <div class="btns"><button type="button" data-a="load">+ ${L('Gold load lands', 'وصل تحميل Gold')}</button><button type="button" class="pri" data-a="frame">${L('Reframe (refresh)', 'أعد التأطير')}</button><label class="toggle"><input type="checkbox" id="auto" ${S.auto ? 'checked' : ''}> ${L('Automatic updates', 'تحديثات تلقائية')}</label></div>`;
   const on = (id, f) => box.querySelector('#' + id).addEventListener('input', e => { f(e.target); draw(); });
   on('sku', t => S.sku = t.value); on('beh', t => S.beh = t.value); on('rows', t => S.rows = +t.value); on('files', t => S.files = +t.value);
   on('rls', t => S.rls = t.checked); on('view', t => S.view = t.checked); on('auto', t => S.auto = t.checked);
   box.querySelector('[data-a="load"]').onclick = () => { S.ver++; draw(); };
   box.querySelector('[data-a="frame"]').onclick = () => { S.framed = S.ver; draw(); };
  }
  draw();
 }
});

// ---------------- 7 · Capacity ----------------
U.V.capacity = p => lab(p, {
 n: '07', title: L('Capacity · smoothing, carry-forward and throttling', 'السعة · التنعيم والترحيل والتقييد'),
 lead: L('Every Fabric workload draws Capacity Units (CU) from one shared F SKU. Push a heavy interactive burst on top of background jobs and watch the throttling stage move.', 'كل أحمال Fabric تسحب وحدات سعة (CU) من سعة F مشتركة وحدة. حط ضغط تفاعلي ثقيل فوق المهام الخلفية وشوف مرحلة التقييد تتحرك.'),
 facts: [L('<b>F SKU = CU per second:</b> F64 provides 64 CU, i.e. 64 × 30 = 1,920 CU-seconds per 30-second timepoint.', '<b>سعة F = وحدات CU في الثانية:</b> F64 يعطي 64 CU، يعني 64 × 30 = 1,920 CU-ثانية لكل نقطة زمنية مدتها 30 ثانية.'),
  L('<b>Smoothing:</b> interactive operations (report queries) are spread over at least 5 minutes; background operations (refreshes, pipelines, Spark) over 24 hours.', '<b>التنعيم:</b> العمليات التفاعلية (استعلامات التقارير) تتوزع على 5 دقائق على الأقل؛ والخلفية (التحديثات والخطوط وSpark) على 24 ساعة.'),
  L('<b>Bursting</b> lets a job run faster than the SKU now; the overage is paid back later as <b>carry-forward</b>.', '<b>الـ Bursting</b> يخلي المهمة تشتغل أسرع من السعة الحين، والزيادة تنسدّ بعدين كـ <b>ترحيل (carry-forward)</b>.'),
  L('<b>Throttling by future capacity consumed:</b> ≤ 10 min none · 10–60 min interactive delay (20 s) · 1–24 h interactive rejection · > 24 h background rejection too.', '<b>التقييد حسب السعة المستقبلية المستهلكة:</b> ≤ 10 دقائق بدون · 10–60 دقيقة تأخير تفاعلي (20 ثانية) · 1–24 ساعة رفض تفاعلي · > 24 ساعة رفض الخلفي كمان.'),
  L('<b>Observe it</b> in the Fabric Capacity Metrics app: utilization, throttling and overages by item and operation.', '<b>راقبها</b> في تطبيق Fabric Capacity Metrics: الاستخدام والتقييد والزيادة حسب العنصر والعملية.')],
 code: [['capacity runbook · decision rules', `# Lumen capacity rules (applied weekly by the platform team)
rules:
  - when: background_smoothed_pct > 60
    do: move non-urgent Spark/refresh jobs out of 08:00-16:00 (Capacity Autopilot)
  - when: throttling_stage >= "interactive_delay" for 3 days
    do: optimize top-5 CU items first (V-Order, partition pruning, incremental refresh)
  - when: still throttling after optimization
    do: scale SKU or split capacity: prod F64 / dev-test F8 with pause schedule
  - chargeback: CU-seconds by workspace -> business unit, monthly`, 'yaml']],
 traps: [L('Dev, test and prod on one capacity: a developer’s notebook throttles the CEO’s report.', 'التطوير والاختبار والإنتاج على سعة وحدة: Notebook مطوّر يقيّد تقرير الرئيس التنفيذي.'), L('Scaling up SKU without fixing the job that caused the overage.', 'تكبير السعة بدون إصلاح المهمة اللي سببت الزيادة.'), L('Forgetting that pausing a capacity settles carry-forward as a one-off charge.', 'تنسى إن إيقاف السعة يسدّد الترحيل كتكلفة لمرة وحدة.')],
 run: box => {
  const S = st('cap', {sku: 64, bg: 45, burst: 60, mins: 20});
  function draw(){
   const cap = S.sku, bgCU = cap * S.bg / 100, intRate = cap * S.burst / 100, total = bgCU + intRate;
   const overCUs = Math.max(0, total - cap) * S.mins * 60, head = Math.max(.001, cap - bgCU), fut = overCUs / head / 60;
   const stage = fut <= 10 ? [L('No throttling', 'بدون تقييد'), 'ok', 0] : fut <= 60 ? [L('Interactive delay', 'تأخير تفاعلي'), 'warn', 1] : fut <= 1440 ? [L('Interactive rejection', 'رفض تفاعلي'), 'bad', 2] : [L('Background rejection', 'رفض خلفي'), 'bad', 3];
   const W = 560, H = 150, pts = 48, xs = i => 30 + i * (W - 40) / (pts - 1), y = v => H - 20 - Math.min(v, 220) / 220 * (H - 30);
   let carry = 0, d = '', dc = '';
   for(let i = 0; i < pts; i++){ const t = i * 2; const inB = t >= 20 && t < 20 + S.mins; const u = (bgCU + (inB ? intRate : 0)) / cap * 100; carry = Math.max(0, carry + (u - 100) * 2); d += `${i ? 'L' : 'M'}${xs(i).toFixed(1)} ${y(u).toFixed(1)}`; dc += `${i ? 'L' : 'M'}${xs(i).toFixed(1)} ${y(carry / 6).toFixed(1)}`; }
   box.innerHTML = `<div class="frm"><label>SKU <select id="sku">${[8, 16, 32, 64, 128].map(s => `<option value="${s}"${s === S.sku ? ' selected' : ''}>F${s}</option>`).join('')}</select></label></div>
   <div class="sl"><span>${L('Background (smoothed) load', 'الحمل الخلفي (منعّم)')}: <b>${S.bg}%</b></span><input type="range" id="bg" min="0" max="100" value="${S.bg}"></div>
   <div class="sl"><span>${L('Interactive burst', 'الضغط التفاعلي')}: <b>${S.burst}% ${L('of SKU', 'من السعة')}</b></span><input type="range" id="burst" min="0" max="200" step="5" value="${S.burst}"></div>
   <div class="sl"><span>${L('Burst duration', 'مدة الضغط')}: <b>${S.mins} min</b></span><input type="range" id="mins" min="5" max="90" step="5" value="${S.mins}"></div>
   <svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Utilization over time', 'الاستخدام عبر الوقت')}"><line x1="30" x2="${W - 10}" y1="${y(100)}" y2="${y(100)}" stroke="var(--bad)" stroke-dasharray="4 4"/><text x="34" y="${y(100) - 4}" font-size="10" fill="var(--bad)">100% F${cap}</text><path d="${d}" fill="none" stroke="var(--blue)" stroke-width="2"/><path d="${dc}" fill="none" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="3 3"/><text x="30" y="${H - 4}" font-size="10" fill="var(--mut)">0 min</text><text x="${W - 10}" y="${H - 4}" font-size="10" fill="var(--mut)" text-anchor="end">96 min</text></svg>
   <div class="legend"><span><i class="lg" style="background:var(--blue)"></i>${L('Utilization %', 'الاستخدام %')}</span><span><i class="lg" style="background:var(--orange)"></i>${L('Carry-forward', 'الترحيل')}</span></div>
   <div class="kv" style="margin-top:10px"><span>${L('Overage', 'الزيادة')}</span><b>${fmt(overCUs)} CU-s</b><span>${L('Future capacity consumed', 'السعة المستقبلية المستهلكة')}</span><b>${fut > 9999 ? '∞' : fmt(fut, 1) + ' min'}</b><span>${L('Stage', 'المرحلة')}</span><b>${pill(stage[0], stage[1])}</b></div>
   <div class="stages">${[L('None ≤10m', 'بدون ≤10د'), L('Delay 10–60m', 'تأخير 10–60د'), L('Reject interactive 1–24h', 'رفض تفاعلي 1–24س'), L('Reject background >24h', 'رفض خلفي >24س')].map((t, i) => `<span class="${i === stage[2] ? 'on s' + i : ''}">${t}</span>`).join('')}</div>`;
   const on = (id, f) => box.querySelector('#' + id).addEventListener('input', e => { f(+e.target.value); draw(); });
   on('sku', v => S.sku = v); on('bg', v => S.bg = v); on('burst', v => S.burst = v); on('mins', v => S.mins = v);
  }
  draw();
 }
});

// ---------------- 8 · Governance ----------------
U.V.govern = p => lab(p, {
 n: '08', title: L('Security & governance · who sees what, and why', 'الأمان والحوكمة · مين يشوف وش، وليش'),
 lead: L('Pick a persona and see the rows RLS returns; follow a sensitivity label from the Lakehouse down to an exported Excel file.', 'اختر مستخدم وشوف الصفوف اللي يرجعها RLS، وتتبع تصنيف الحساسية من الـ Lakehouse لين ملف Excel مُصدَّر.'),
 facts: [L('<b>Workspace roles:</b> Admin, Member, Contributor, Viewer. Contributors build items; Members can also share; only Admins manage the workspace and roles.', '<b>أدوار مساحة العمل:</b> Admin وMember وContributor وViewer. الـ Contributor يبني العناصر، والـ Member كمان يقدر يشارك، والـ Admin بس يدير المساحة والأدوار.'),
  L('<b>Item permissions</b> share one item (for example Read or ReadData on a Lakehouse) without the whole workspace; <b>OneLake security</b> adds folder and table-level roles.', '<b>صلاحيات العنصر</b> تشارك عنصر واحد (مثل Read أو ReadData على Lakehouse) بدون المساحة كاملة، و<b>أمان OneLake</b> يضيف أدوار على مستوى المجلد والجدول.'),
  L('<b>RLS / OLS</b> in the semantic model or T-SQL engines; dynamic RLS uses <code>USERPRINCIPALNAME()</code>.', '<b>RLS / OLS</b> في النموذج الدلالي أو محركات T-SQL، والـ RLS الديناميكي يستخدم <code>USERPRINCIPALNAME()</code>.'),
  L('<b>Microsoft Purview:</b> sensitivity labels inherit downstream (Lakehouse → model → report → export), DLP policies, the OneLake catalog, lineage and endorsement (Promoted, Certified).', '<b>Microsoft Purview:</b> تصنيفات الحساسية تنتقل للأسفل (Lakehouse ← النموذج ← التقرير ← التصدير)، وسياسات DLP، وكتالوج OneLake، والتتبع، والاعتماد (Promoted وCertified).'),
  L('<b>Domains</b> group workspaces by business area for federated, data-mesh-style ownership.', '<b>النطاقات (Domains)</b> تجمع مساحات العمل حسب مجال الأعمال، لملكية موزعة بأسلوب Data Mesh.')],
 code: [['semantic model · dynamic RLS', `// Role: Subsidiary managers  (table filter on dim_entity)
dim_entity[entity_code] IN
    CALCULATETABLE (
        VALUES ( sec_user_entity[entity_code] ),
        sec_user_entity[upn] = USERPRINCIPALNAME ()
    )
// Group CFO is mapped to every entity in sec_user_entity; no second role needed`, 'dax']],
 traps: [L('Giving business users Viewer on the workspace when an app or item share is enough.', 'إعطاء مستخدمي الأعمال Viewer على المساحة كاملة، وتكفيهم مشاركة تطبيق أو عنصر.'), L('RLS does not apply to workspace Admins, Members and Contributors: test as a Viewer.', 'RLS ما ينطبق على Admin وMember وContributor في المساحة، فاختبر بصلاحية Viewer.'), L('Personal workspaces and ungoverned exports undermine labels and PDPL.', 'المساحات الشخصية والتصدير بدون حوكمة يضعفون التصنيفات ونظام حماية البيانات الشخصية.')],
 run: box => {
  const D = [['RET', 'Retail', 'Riyadh', 4.2], ['RET', 'Retail', 'Jeddah', 3.1], ['LOG', 'Logistics', 'Dammam', 2.4], ['LOG', 'Logistics', 'Riyadh', 1.9], ['FIN', 'Finance', 'Riyadh', 0.8], ['HLT', 'Health', 'Jeddah', 2.7]];
  const P = {cfo: ['Group CFO', ['RET', 'LOG', 'FIN', 'HLT']], ret: ['Retail GM', ['RET']], log: ['Logistics analyst', ['LOG']], ext: ['External auditor', []]};
  const R = [['Admin', 1, 1, 1, 1, 1], ['Member', 1, 1, 1, 1, 0], ['Contributor', 1, 1, 1, 0, 0], ['Viewer', 1, 0, 0, 0, 0]];
  let who = 'ret', lbl = 'Confidential';
  function draw(){
   const rows = D.filter(r => P[who][1].includes(r[0]));
   box.innerHTML = `<div class="btns">${Object.entries(P).map(([k, v]) => `<button type="button" class="chip" aria-pressed="${who === k}" data-w="${k}">${v[0]}</button>`).join('')}</div>
   <div class="out mono">USERPRINCIPALNAME() = ${who}@group.sa</div>
   <table><tr><th>Entity</th><th>City</th><th class="num">${L('Revenue (SAR M)', 'الإيراد (مليون)')}</th></tr>${rows.map(r => `<tr><td>${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td></tr>`).join('') || `<tr><td colspan="3" class="mut">${L('0 rows: no entity mapped. Least privilege by default.', '0 صفوف: ما فيه كيان مربوط. أقل صلاحية افتراضيًا.')}</td></tr>`}</table>
   <div class="mini-h" style="margin-top:12px">${L('Workspace roles', 'أدوار مساحة العمل')}</div>
   <div class="tw"><table class="mtx"><tr><th></th><th>${L('View', 'عرض')}</th><th>${L('Create/edit', 'إنشاء/تعديل')}</th><th>${L('Schedule/publish', 'جدولة/نشر')}</th><th>${L('Share & add members', 'مشاركة وإضافة أعضاء')}</th><th>${L('Manage roles', 'إدارة الأدوار')}</th></tr>${R.map(r => `<tr><td><b>${r[0]}</b></td>${r.slice(1).map(v => `<td>${v ? '<span class="okt">✓</span>' : '<span class="mut">—</span>'}</td>`).join('')}</tr>`).join('')}</table></div>
   <div class="mini-h" style="margin-top:12px">${L('Sensitivity label inheritance', 'وراثة تصنيف الحساسية')}</div>
   <div class="btns">${['General', 'Confidential', 'Highly Confidential'].map(l => `<button type="button" class="chip" aria-pressed="${lbl === l}" data-l="${l}">${l}</button>`).join('')}</div>
   <div class="dag2">${['Lakehouse lh_fin_g', 'Semantic model', 'Report', 'Excel export'].map(x => `<div class="act ok"><b>${x}</b><small>🏷 ${lbl}</small></div>`).join('<i>→</i>')}</div>
   ${lbl === 'Highly Confidential' ? `<p class="note">${L('DLP policy: export to Excel blocked for users outside the Finance group; incident logged in Purview.', 'سياسة DLP: التصدير لـ Excel ممنوع لمن هو خارج مجموعة المالية، والحادثة تتسجل في Purview.')}</p>` : ''}`;
   box.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { who = b.dataset.w; draw(); });
   box.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lbl = b.dataset.l; draw(); });
  }
  draw();
 }
});

// ---------------- 9 · Mirroring ----------------
U.V.mirror = p => lab(p, {
 n: '09', title: L('Mirroring · an operational database, live in OneLake', 'Mirroring · قاعدة بيانات تشغيلية، مباشرة في OneLake'),
 lead: L('Change rows in the source database and watch the change feed replicate into a Delta table. Pause replication to build a backlog, then resume.', 'غيّر صفوف في قاعدة البيانات المصدر وشوف تدفق التغييرات ينسخها إلى جدول Delta. أوقف النسخ عشان يتراكم، وبعدها كمّل.'),
 facts: [L('<b>What it does:</b> continuous, near real-time replication of a database into OneLake as Delta tables, with no pipelines to build.', '<b>وش يسوي:</b> نسخ مستمر وشبه فوري لقاعدة بيانات إلى OneLake كجداول Delta، بدون ما تبني أي خطوط.'),
  L('<b>Sources:</b> Azure SQL Database, SQL Server, Azure SQL Managed Instance, Cosmos DB, Snowflake, Azure PostgreSQL, Azure Databricks catalogs, and <b>open mirroring</b> for anything that can write change files.', '<b>المصادر:</b> Azure SQL Database وSQL Server وAzure SQL Managed Instance وCosmos DB وSnowflake وAzure PostgreSQL وكتالوجات Azure Databricks، و<b>Open Mirroring</b> لأي نظام يقدر يكتب ملفات تغييرات.'),
  L('<b>Output:</b> a mirrored database item with a SQL analytics endpoint and Delta tables that Spark, Warehouse queries and Direct Lake read directly.', '<b>الناتج:</b> عنصر قاعدة بيانات منسوخة فيه نقطة SQL تحليلية وجداول Delta، يقرأها Spark واستعلامات الـ Warehouse وDirect Lake مباشرة.'),
  L('<b>Cost model:</b> replication compute is not charged to your capacity and mirroring storage is free up to a limit tied to the SKU; querying the data uses CUs as usual.', '<b>التكلفة:</b> معالجة النسخ ما تنحسب على سعتك، وتخزين المرايا مجاني لحد مرتبط بالسعة؛ أما الاستعلام على البيانات فيستهلك CUs عادي.'),
  L('<b>Prerequisites</b> differ by source (for example CDC or change tracking enabled, primary keys, network access through a gateway or private endpoint).', '<b>المتطلبات</b> تختلف حسب المصدر (مثل تفعيل CDC أو Change Tracking، ووجود مفاتيح أساسية، والوصول للشبكة عبر بوابة أو Private Endpoint).')],
 code: [['silver_from_mirror.sql', `-- Mirrored tables are read-only Delta; build Silver/Gold on top of them.
-- Cross-item query from a Warehouse in the same workspace:
CREATE VIEW gold.v_open_orders AS
SELECT o.order_id, o.branch_id, o.amount, b.region
FROM   [mir_pos_sql].[dbo].[orders]   AS o     -- mirrored database
JOIN   [wh_ref].[dbo].[dim_branch]    AS b ON b.branch_id = o.branch_id
WHERE  o.status IN ('placed', 'preparing');`, 'sql']],
 traps: [L('Tables without primary keys or with unsupported data types are skipped; check the replication status per table.', 'الجداول بدون مفاتيح أساسية أو بأنواع بيانات غير مدعومة تُتخطى، فراجع حالة النسخ لكل جدول.'), L('Mirroring copies data, not business logic: still model Silver and Gold on top.', 'Mirroring ينسخ البيانات مو منطق العمل: لازم تبني Silver وGold فوقها.'), L('Do not point heavy BI directly at the operational source "because it is live": that is what the mirror is for.', 'لا توجّه تقارير ثقيلة على المصدر التشغيلي "لأنه مباشر": هذا دور المرآة.')],
 run: box => {
  const S = st('mir', {src: [], mir: [], q: [], paused: false, seq: 0, lagMs: 0});
  if(!S.src.length){ for(let i = 1; i <= 6; i++){ const r = {id: 700 + i, st: 'placed', amt: 40 + i * 15}; S.src.push({...r}); S.mir.push({...r}); } }
  const ev = (op, r) => { S.seq++; S.q.push({op, r: {...r}, lsn: '0x' + (4096 + S.seq).toString(16).toUpperCase(), at: Date.now()}); };
  const apply = () => { if(S.paused) return; const now = Date.now(); const ready = S.q.filter(e => now - e.at > 700); ready.forEach(e => { const i = S.mir.findIndex(m => m.id === e.r.id); if(e.op === 'DELETE'){ if(i >= 0) S.mir.splice(i, 1); } else if(i >= 0) S.mir[i] = {...e.r}; else S.mir.push({...e.r}); }); if(ready.length) S.lagMs = Math.round(now - ready[ready.length - 1].at); S.q = S.q.filter(e => !ready.includes(e)); };
  function draw(){
   const t = (rows, hl) => `<table><tr><th>order_id</th><th>status</th><th class="num">amount</th></tr>${rows.slice().sort((a, b) => a.id - b.id).map(r => `<tr${hl && hl.has(r.id) ? ' class="hl info"' : ''}><td class="mono">${r.id}</td><td>${r.st}</td><td class="num">${r.amt}</td></tr>`).join('')}</table>`;
   const pend = new Set(S.q.map(e => e.r.id)), lag = S.q.length ? Math.round((Date.now() - S.q[0].at) / 1000) : 0;
   box.innerHTML = `<div class="btns"><button type="button" data-a="ins">INSERT</button><button type="button" data-a="upd">UPDATE</button><button type="button" data-a="del">DELETE</button><label class="toggle"><input type="checkbox" id="pz" ${S.paused ? 'checked' : ''}> ${L('Pause replication', 'أوقف النسخ')}</label></div>
   <div class="grid g2" style="margin-top:12px"><div><div class="mini-h">SQL Server · dbo.orders (${L('source', 'المصدر')})</div>${t(S.src, pend)}</div><div><div class="mini-h">mir_pos_sql · Delta (OneLake)</div>${t(S.mir)}</div></div>
   <div class="out">${L('Change feed backlog', 'التغييرات المعلّقة')}: <b>${S.q.length}</b> · ${L('replication lag', 'تأخر النسخ')}: <b>${S.q.length ? lag + ' s' : '< 1 s'}</b> · ${L('rows', 'الصفوف')} ${S.src.length} / ${S.mir.length} ${S.src.length === S.mir.length && !S.q.length ? pill(L('in sync', 'متزامن'), 'ok') : pill(S.paused ? L('paused', 'متوقف') : L('catching up', 'يلحق'), 'warn')}</div>
   <div class="term" style="margin-top:10px">${S.q.slice(-5).reverse().map(e => `<div class="tl"><span>${e.lsn} ${e.op} order_id=${e.r.id}${e.op === 'UPDATE' ? ' status=' + e.r.st : ''}</span></div>`).join('') || `<div class="tl"><span class="mut">${L('No pending changes.', 'ما فيه تغييرات معلّقة.')}</span></div>`}</div>`;
   box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = b.dataset.a; if(a === 'ins'){ const r = {id: 700 + S.src.length + S.seq + 1, st: 'placed', amt: 25 + Math.round(Math.random() * 200)}; S.src.push(r); ev('INSERT', r); } else if(a === 'upd' && S.src.length){ const r = S.src[Math.floor(Math.random() * S.src.length)]; r.st = ['preparing', 'delivered', 'refunded'][Math.floor(Math.random() * 3)]; ev('UPDATE', r); } else if(a === 'del' && S.src.length){ const r = S.src.splice(Math.floor(Math.random() * S.src.length), 1)[0]; ev('DELETE', r); } draw(); });
   box.querySelector('#pz').onchange = e => { S.paused = e.target.checked; draw(); };
  }
  draw();
  const iv = setInterval(() => { const n = S.q.length; apply(); if(n !== S.q.length || n) draw(); }, 500); U.on(() => clearInterval(iv));
 }
});

// ---------------- 10 · Data Science ----------------
U.V.ds = p => lab(p, {
 n: '10', title: L('Data Science · experiments, registry and PREDICT', 'علم البيانات · التجارب والسجل وPREDICT'),
 lead: L('Train a demand model with different hyperparameters, compare runs, register the best version and batch-score Gold with it.', 'درّب نموذج توقع طلب بمعاملات مختلفة، وقارن التجارب، وسجّل أفضل إصدار، واستخدمه للتنبؤ على Gold دفعة وحدة.'),
 facts: [L('<b>Notebooks</b> run on Spark with Python libraries; read Gold tables directly from OneLake.', '<b>الـ Notebooks</b> تشتغل على Spark مع مكتبات Python، وتقرأ جداول Gold مباشرة من OneLake.'),
  L('<b>Experiments</b> are MLflow-backed items: every run logs parameters, metrics and artifacts; autologging captures them without extra code.', '<b>التجارب (Experiments)</b> عناصر مبنية على MLflow: كل تشغيل يسجّل المعاملات والمقاييس والملفات، والتسجيل التلقائي يلتقطها بدون كود إضافي.'),
  L('<b>ML models</b> are registered, versioned items, governed like any other Fabric item.', '<b>نماذج ML</b> عناصر مسجّلة ولها إصدارات، وتنحكم مثل أي عنصر ثاني في Fabric.'),
  L('<b>PREDICT</b> scores at scale with <code>MLFlowTransformer</code> or Spark SQL, writing predictions back to Delta for Power BI.', '<b>PREDICT</b> يتنبأ على نطاق واسع بـ <code>MLFlowTransformer</code> أو Spark SQL، ويكتب التوقعات في Delta عشان Power BI.'),
  L('<b>SynapseML and semantic link</b> let notebooks use Power BI measures and relationships as features.', '<b>SynapseML وSemantic Link</b> يخلون الـ Notebooks تستخدم مقاييس وعلاقات Power BI كمتغيرات.')],
 code: [['nb_demand_forecast.py', `import mlflow
from synapse.ml.predict import MLFlowTransformer

mlflow.set_experiment("exp-demand-forecast")
mlflow.autolog()
with mlflow.start_run():
    model = GradientBoostingRegressor(max_depth=depth, n_estimators=trees).fit(X_train, y_train)
    mlflow.log_metric("mape", mape(y_test, model.predict(X_test)))
    mlflow.sklearn.log_model(model, "model", registered_model_name="demand-forecast")

scorer = MLFlowTransformer(inputCols=feature_cols, outputCol="pred_demand",
                           modelName="demand-forecast", modelVersion=3)
scorer.transform(spark.read.table("gold.features_daily")) \\
      .write.mode("overwrite").saveAsTable("gold.pred_demand")`, 'python']],
 traps: [L('Random train/test split on time series leaks the future; split by date.', 'التقسيم العشوائي للتدريب والاختبار في السلاسل الزمنية يسرّب المستقبل، فقسّم بالتاريخ.'), L('Scoring with "latest" instead of a pinned model version makes reports change without anyone deciding.', 'التنبؤ بـ "أحدث نسخة" بدل إصدار مثبّت يخلي التقارير تتغير بدون قرار من أحد.'), L('No drift monitoring after release: accuracy decays silently.', 'بدون مراقبة انحراف بعد الإطلاق: الدقة تنزل بهدوء.')],
 run: box => {
  const S = st('ds', {depth: 4, trees: 200, runs: [], reg: [], scored: null});
  const mapeOf = (d, t) => { const v = 6.8 + Math.abs(d - 6) * 0.9 + 260 / t + (d > 8 ? (d - 8) * 1.4 : 0); return Math.round(v * 10) / 10; };
  function draw(){
   const best = S.runs.slice().sort((a, b) => a.mape - b.mape)[0];
   box.innerHTML = `<div class="sl"><span>max_depth: <b>${S.depth}</b></span><input type="range" id="dep" min="2" max="12" value="${S.depth}"></div>
   <div class="sl"><span>n_estimators: <b>${S.trees}</b></span><input type="range" id="tr" min="50" max="600" step="50" value="${S.trees}"></div>
   <div class="btns"><button type="button" class="pri" data-a="train">▶ ${L('Train run', 'شغّل تدريب')}</button><button type="button" data-a="reg" ${best ? '' : 'disabled'}>${L('Register best run', 'سجّل أفضل تجربة')}</button><button type="button" data-a="score" ${S.reg.length ? '' : 'disabled'}>PREDICT → gold.pred_demand</button></div>
   <div class="mini-h" style="margin-top:12px">exp-demand-forecast</div>
   <table><tr><th>run</th><th class="num">max_depth</th><th class="num">n_estimators</th><th class="num">MAPE %</th><th></th></tr>${S.runs.slice(-6).reverse().map(r => `<tr${best && r.id === best.id ? ' class="hl ok"' : ''}><td class="mono">${r.id}</td><td class="num">${r.d}</td><td class="num">${r.t}</td><td class="num">${r.mape}</td><td>${best && r.id === best.id ? pill(L('best', 'الأفضل'), 'ok') : r.d > 8 ? pill(L('overfit', 'إفراط في التعلم'), 'warn') : ''}</td></tr>`).join('') || `<tr><td colspan="5" class="mut">${L('Train a few runs with different settings.', 'شغّل كم تجربة بإعدادات مختلفة.')}</td></tr>`}</table>
   ${S.reg.length ? `<div class="out">${L('Model registry', 'سجل النماذج')} · demand-forecast: ${S.reg.map((r, i) => `v${i + 1} (MAPE ${r.mape}%)`).join(' · ')}</div>` : ''}
   ${S.scored ? `<div class="out">✓ ${fmt(S.scored.rows)} ${L('rows scored with', 'صف تم التنبؤ لها بـ')} <b>demand-forecast v${S.scored.v}</b> → gold.pred_demand · ${L('Power BI reads it via Direct Lake', 'Power BI يقرأها عبر Direct Lake')}</div>` : ''}`;
   box.querySelector('#dep').oninput = e => { S.depth = +e.target.value; box.querySelectorAll('.sl b')[0].textContent = S.depth; };
   box.querySelector('#tr').oninput = e => { S.trees = +e.target.value; box.querySelectorAll('.sl b')[1].textContent = S.trees; };
   box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = b.dataset.a; if(a === 'train') S.runs.push({id: 'run-' + String(S.runs.length + 1).padStart(2, '0'), d: S.depth, t: S.trees, mape: mapeOf(S.depth, S.trees)}); if(a === 'reg' && best) S.reg.push(best); if(a === 'score') S.scored = {v: S.reg.length, rows: 412800}; draw(); });
  }
  draw();
 }
});

// ---------------- 11 · CI/CD ----------------
U.V.cicd = p => lab(p, {
 n: '11', title: L('CI/CD · Git integration and deployment pipelines', 'CI/CD · ربط Git وخطوط النشر'),
 lead: L('Commit a change in Dev, promote it to Test and Prod, and see what happens with and without deployment rules for data sources.', 'سوِّ تغيير في التطوير، وانقله للاختبار والإنتاج، وشوف وش يصير مع قواعد النشر لمصادر البيانات وبدونها.'),
 facts: [L('<b>Git integration</b> connects a workspace to Azure DevOps or GitHub; items are serialized as source files (for example TMDL for semantic models, PBIR for reports).', '<b>ربط Git</b> يوصل مساحة العمل بـ Azure DevOps أو GitHub، والعناصر تنحفظ كملفات مصدرية (مثل TMDL للنماذج الدلالية وPBIR للتقارير).'),
  L('<b>Deployment pipelines</b> promote content across stages (Dev → Test → Prod) and show item-level differences before deploying.', '<b>خطوط النشر</b> تنقل المحتوى بين المراحل (تطوير ← اختبار ← إنتاج)، وتعرض الفروقات لكل عنصر قبل النشر.'),
  L('<b>Deployment rules</b> swap stage-specific values such as data source connections and parameters, so Prod never points at Dev data.', '<b>قواعد النشر</b> تبدّل القيم الخاصة بكل مرحلة، مثل اتصالات مصادر البيانات والمعاملات، عشان الإنتاج ما يؤشر على بيانات التطوير أبدًا.'),
  L('<b>Automation:</b> Fabric REST APIs and the open-source <code>fabric-cicd</code> Python library deploy from a release pipeline with approvals.', '<b>الأتمتة:</b> واجهات Fabric REST ومكتبة <code>fabric-cicd</code> مفتوحة المصدر تنشر من خط إصدار فيه موافقات.')],
 code: [['deploy.py · fabric-cicd', `from fabric_cicd import FabricWorkspace, publish_all_items

ws = FabricWorkspace(
    workspace_id=os.environ["FABRIC_WS_PROD"],
    environment="PROD",                       # picks values from parameter.yml
    repository_directory="./fabric",
    item_type_in_scope=["Notebook", "DataPipeline", "SemanticModel", "Report"],
)
publish_all_items(ws)`, 'python'], ['parameter.yml', `find_replace:
  - find_value: "lh_retail_dev"          # Dev lakehouse id/name
    replace_value:
      TEST: "lh_retail_test"
      PROD: "lh_retail_prod"`, 'yaml']],
 traps: [L('Promoting without rules: the Prod report silently reads Dev data.', 'النشر بدون قواعد: تقرير الإنتاج يقرأ بيانات التطوير بدون ما ينتبه أحد.'), L('Editing directly in Prod: the next deployment overwrites the change.', 'التعديل مباشرة في الإنتاج: النشر الجاي يكتب فوق التعديل.'), L('Secrets in notebooks or parameters committed to Git; use Key Vault and workspace identity.', 'الأسرار في الـ Notebooks أو المعاملات المحفوظة في Git؛ استخدم Key Vault وهوية مساحة العمل.')],
 run: box => {
  const S = st('ci', {v: {dev: 3, test: 3, prod: 3}, rules: true, src: {dev: 'lh_retail_dev', test: 'lh_retail_test', prod: 'lh_retail_prod'}, log: [], approved: false});
  const stages = [['dev', L('Development', 'التطوير')], ['test', L('Test', 'الاختبار')], ['prod', L('Production', 'الإنتاج')]];
  function draw(){
   box.innerHTML = `<div class="stg3">${stages.map(([k, n], i) => `<div class="card in"><div class="mini-h">${n}</div><b>Report · Sales v${S.v[k]}</b><div class="note mono">source: ${S.src[k]}</div>${k !== 'dev' && S.src[k] === 'lh_retail_dev' ? pill(L('reads DEV data', 'يقرأ بيانات التطوير'), 'bad') : pill(L('correct source', 'المصدر صحيح'), 'ok')}${i < 2 ? `<button type="button" data-d="${k}" style="margin-top:8px">${L('Deploy', 'انشر')} →</button>` : ''}</div>`).join('')}</div>
   <div class="btns" style="margin-top:10px"><button type="button" data-a="commit">git commit · ${L('change measure', 'تعديل مقياس')}</button><label class="toggle"><input type="checkbox" id="rl" ${S.rules ? 'checked' : ''}> ${L('Deployment rules (data source per stage)', 'قواعد النشر (مصدر لكل مرحلة)')}</label><label class="toggle"><input type="checkbox" id="ap" ${S.approved ? 'checked' : ''}> ${L('Prod approval granted', 'موافقة الإنتاج')}</label><button type="button" class="ghost" data-a="reset">${L('Reset', 'إعادة')}</button></div>
   <div class="term" style="margin-top:10px">${S.log.slice(-5).reverse().map(l => `<div class="tl"><span>${l}</span></div>`).join('') || `<div class="tl"><span class="mut">${L('Commit a change, then deploy stage by stage.', 'سوِّ تغيير، وبعدها انشر مرحلة مرحلة.')}</span></div>`}</div>`;
   box.querySelector('[data-a="commit"]').onclick = () => { S.v.dev++; S.log.push(`main@${(0xa3f0 + S.v.dev).toString(16)} · SemanticModel/definition/tables/fact_sales.tmdl (+3 −1)`); draw(); };
   box.querySelector('[data-a="reset"]').onclick = () => { delete U.st.ci; U.V.cicd(document.getElementById('page')); };
   box.querySelector('#rl').onchange = e => { S.rules = e.target.checked; draw(); };
   box.querySelector('#ap').onchange = e => { S.approved = e.target.checked; draw(); };
   box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const from = b.dataset.d, to = from === 'dev' ? 'test' : 'prod';
    if(to === 'prod' && !S.approved){ S.log.push(`✗ ${L('Deploy to Production blocked: approval required', 'النشر للإنتاج ممنوع: يحتاج موافقة')}`); return draw(); }
    if(S.v[from] === S.v[to]){ S.log.push(L(`No differences between ${from} and ${to}.`, `ما فيه فروقات بين ${from} و${to}.`)); return draw(); }
    S.v[to] = S.v[from]; S.src[to] = S.rules ? 'lh_retail_' + to : S.src[from];
    S.log.push(`✓ ${from} → ${to}: Report, SemanticModel · ${S.rules ? L('rule applied: source = ', 'تم تطبيق القاعدة: المصدر = ') + S.src[to] : L('no rule: source copied as ', 'بدون قاعدة: انتقل المصدر كما هو ') + S.src[to]}`); draw(); });
  }
  draw();
 }
});

// ---------------- 12 · Copilot & data agents ----------------
U.V.agent = p => lab(p, {
 n: '12', title: L('Copilot & data agents · grounded answers, not guesses', 'Copilot ووكلاء البيانات · إجابات مبنية على البيانات، مو تخمين'),
 lead: L('Ask the same business question to an agent grounded on a certified semantic model and to one pointed at raw tables. Add instructions and example queries and compare.', 'اسأل نفس السؤال لوكيل مبني على نموذج دلالي معتمد، ولوكيل موجّه على جداول خام. أضف تعليمات وأمثلة استعلامات وقارن.'),
 facts: [L('<b>Fabric data agents</b> answer natural-language questions over Lakehouses, Warehouses, semantic models and KQL databases, generating SQL, DAX or KQL.', '<b>وكلاء بيانات Fabric</b> يجاوبون على أسئلة باللغة الطبيعية فوق Lakehouse وWarehouse والنماذج الدلالية وقواعد KQL، ويولّدون SQL أو DAX أو KQL.'),
  L('<b>Agent instructions</b> and <b>example queries</b> teach business vocabulary (for example what "revenue" means) and improve accuracy.', '<b>تعليمات الوكيل</b> و<b>أمثلة الاستعلامات</b> تعلّمه مصطلحات العمل (مثل وش معنى "الإيراد") وترفع الدقة.'),
  L('<b>Security is inherited:</b> the agent queries with the user’s identity, so RLS and permissions still apply.', '<b>الأمان موروث:</b> الوكيل يستعلم بهوية المستخدم، فـ RLS والصلاحيات تنطبق.'),
  L('<b>Copilot</b> in notebooks, Data Factory, Warehouse and Power BI helps build; agents can be consumed in Copilot Studio and Teams. Requires a paid F capacity and tenant settings enabled.', '<b>Copilot</b> في الـ Notebooks وData Factory والـ Warehouse وPower BI يساعد في البناء، والوكلاء ينستخدمون في Copilot Studio وTeams. يحتاج سعة F مدفوعة وتفعيل إعدادات المستأجر.')],
 code: [['agent instructions (excerpt)', `# Data agent: "Group Performance"
sources:
  - semantic_model: "SM Group Performance"     # certified, RLS enforced
instructions: |
  Revenue = [Revenue] measure (net of refunds, excl. VAT). Never sum fact_orders.amount.
  Fiscal year starts 1 January. "Last month" = previous full calendar month.
  If a question needs data outside the model, say so instead of guessing.
example_queries:
  - question: "Revenue by subsidiary last month"
    dax: EVALUATE SUMMARIZECOLUMNS(dim_entity[name], "Revenue", CALCULATE([Revenue], DATEADD(dim_date[date], -1, MONTH)))`, 'yaml']],
 traps: [L('Pointing agents at raw Bronze/Silver tables: they will sum the wrong column with confidence.', 'توجيه الوكلاء على جداول Bronze/Silver الخام: بيجمعون العمود الغلط وهم واثقين.'), L('No evaluation set: measure accuracy against certified numbers before rollout.', 'بدون مجموعة تقييم: قِس الدقة مقابل الأرقام المعتمدة قبل الإطلاق.'), L('Assuming the agent bypasses security: it does not, so test with real user personas.', 'تفترض إن الوكيل يتجاوز الأمان: ما يتجاوزه، فاختبر بمستخدمين حقيقيين.')],
 run: box => {
  const S = st('ag', {src: 'raw', ins: false, q: 0});
  const QS = [[L('What was revenue last month?', 'كم كان الإيراد الشهر الماضي؟'), 18.42], [L('Which subsidiary grew fastest this quarter?', 'أي شركة تابعة نمت أسرع هالربع؟'), 'Logistics +14.2%'], [L('Revenue in Jeddah last month?', 'كم الإيراد في جدة الشهر الماضي؟'), 5.81]];
  function answer(){
   const [q, truth] = QS[S.q], cert = S.src === 'cert';
   if(cert || S.ins){ const qry = cert ? `EVALUATE ROW("Revenue", CALCULATE([Revenue], DATEADD(dim_date[date], -1, MONTH)))` : `SELECT SUM(net_amount - refund_amount) FROM silver.orders WHERE order_month = DATEADD(month,-1,...) AND vat_excluded = 1`;
    return {ok: true, a: typeof truth === 'number' ? `SAR ${truth}M` : truth, qry, lang: cert ? 'DAX' : 'SQL', note: cert ? L('Grounded on the certified [Revenue] measure; RLS applied.', 'مبني على مقياس [Revenue] المعتمد، وRLS مطبّق.') : L('Correct because the instructions defined revenue; still not certified.', 'صحيح لأن التعليمات عرّفت الإيراد، لكنه برضو مو معتمد.')}; }
   return {ok: false, a: typeof truth === 'number' ? `SAR ${(truth * 1.17).toFixed(2)}M` : 'Retail +19.0%', qry: 'SELECT SUM(amount) FROM bronze.orders_raw WHERE ...', lang: 'SQL', note: L('Summed gross amount incl. VAT, refunds and duplicates. Confident and wrong.', 'جمع المبلغ الإجمالي مع الضريبة والمرتجعات والتكرار. واثق وغلط.')};
  }
  function draw(){
   const r = answer();
   box.innerHTML = `<div class="btns"><button type="button" class="chip" aria-pressed="${S.src === 'raw'}" data-s="raw">${L('Raw tables (Bronze)', 'جداول خام (Bronze)')}</button><button type="button" class="chip" aria-pressed="${S.src === 'cert'}" data-s="cert">${L('Certified semantic model', 'نموذج دلالي معتمد')}</button><label class="toggle"><input type="checkbox" id="ins" ${S.ins ? 'checked' : ''}> ${L('Agent instructions + examples', 'تعليمات وأمثلة للوكيل')}</label></div>
   <div class="mini-h" style="margin-top:12px">${L('Question', 'السؤال')}</div><div class="btns">${QS.map((x, i) => `<button type="button" class="chip" aria-pressed="${S.q === i}" data-q="${i}">${x[0]}</button>`).join('')}</div>
   <div class="chat" style="margin-top:12px"><div class="qa-u">${QS[S.q][0]}</div><div class="qa-a${r.ok ? '' : ' refuse'}"><b>${r.a}</b><br><small>${r.note}</small></div></div>
   <div class="code" style="margin-top:8px"><div class="codeh"><span>${L('Generated', 'المولَّد')} ${r.lang}</span></div><pre>${U.hl(r.qry, r.lang === 'DAX' ? 'dax' : 'sql')}</pre></div>
   <div class="out">${L('Certified answer', 'الإجابة المعتمدة')}: <b>${typeof QS[S.q][1] === 'number' ? 'SAR ' + QS[S.q][1] + 'M' : QS[S.q][1]}</b> ${r.ok ? pill(L('match', 'مطابقة'), 'ok') : pill(L('mismatch', 'غير مطابقة'), 'bad')}</div>`;
   box.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S.src = b.dataset.s; draw(); });
   box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { S.q = +b.dataset.q; draw(); });
   box.querySelector('#ins').onchange = e => { S.ins = e.target.checked; draw(); };
  }
  draw();
 }
});

// ---------------- Signature · NDMO × Fabric + decision engine ----------------
const NDMO = [
 ['Data Governance', 'حوكمة البيانات', 'Domains, workspace roles, endorsement, Admin portal tenant settings', 'Data governance RACI, domain owners list, tenant settings export'],
 ['Data Catalog & Metadata', 'فهرس البيانات والبيانات الوصفية', 'OneLake catalog, Purview Data Map scan of Fabric, descriptions & tags', 'Catalog coverage %, business glossary, scan report'],
 ['Data Quality', 'جودة البيانات', 'Quality gates in notebooks/pipelines, data contracts, Purview Data Quality', 'DQ rules register, scorecards, failed-load log'],
 ['Data Operations', 'عمليات البيانات', 'Pipelines with retries, monitoring hub, Capacity Metrics, alerts', 'Run history, SLA report, incident tickets'],
 ['Data Architecture & Modelling', 'معمارية البيانات ونمذجتها', 'Medallion Lakehouse, Warehouse star schema, Git integration', 'Architecture document, model diagrams, Git history'],
 ['Reference & Master Data', 'البيانات المرجعية والرئيسية', 'Conformed dims in Gold, single certified source per entity', 'Golden-record rules, MDM ownership'],
 ['Business Intelligence & Analytics', 'ذكاء الأعمال والتحليلات', 'Certified semantic models, Direct Lake, apps', 'Certified model list, usage metrics'],
 ['Data Sharing & Interoperability', 'مشاركة البيانات والتكامل', 'Shortcuts, external data sharing, item permissions, APIs', 'Sharing agreements, access reviews'],
 ['Data Value Realization', 'تحقيق قيمة البيانات', 'Usage metrics, chargeback by CU, KPI adoption', 'Value register, cost-per-domain report'],
 ['Data Classification', 'تصنيف البيانات', 'Purview sensitivity labels, auto-labeling, label inheritance', 'Classification register, label coverage %'],
 ['Personal Data Protection', 'حماية البيانات الشخصية', 'DLP for Fabric, OLS/column security, masking, retention', 'PDPL records of processing, DLP incident log'],
 ['Data Security & Protection', 'أمن البيانات وحمايتها', 'Entra ID, Conditional Access, Private Links, workspace identity, audit logs', 'Access review evidence, audit log retention'],
 ['Document & Content Management', 'إدارة الوثائق والمحتوى', 'Lakehouse Files with labels, SharePoint shortcuts', 'Content inventory, retention schedule'],
 ['Open Data', 'البيانات المفتوحة', 'Curated public Gold views, publishing pipeline', 'Open-data catalog entries'],
 ['Freedom of Information', 'حرية المعلومات', 'Request workflow fed by certified models', 'FOI request log, response times']
];
U.V.sig = p => {
 const S = st('sig', {on: {0: 1, 2: 1, 4: 1, 6: 1, 9: 1}, ans: {}});
 const Q = [
  ['lat', L('How fresh must the data be?', 'كم لازم تكون البيانات حديثة؟'), [['sec', L('Seconds', 'ثواني')], ['min', L('Minutes to hours', 'دقائق لساعات')], ['day', L('Daily', 'يومي')]]],
  ['team', L('Who builds it?', 'مين يبنيها؟'), [['sql', L('SQL developers', 'مطوري SQL')], ['py', L('Data engineers (Python/Spark)', 'مهندسي بيانات (Python/Spark)')], ['bi', L('Business analysts (low-code)', 'محللين أعمال (بدون كود)')]]],
  ['tx', L('Does a rule span several tables atomically?', 'هل فيه قاعدة على أكثر من جدول لازم تكون ذرّية؟'), [['y', L('Yes', 'نعم')], ['n', L('No', 'لا')]]],
  ['shape', L('Data shape?', 'شكل البيانات؟'), [['str', L('Structured', 'منظمة')], ['semi', L('Semi/unstructured (JSON, files, logs)', 'شبه منظمة أو غير منظمة (JSON وملفات وسجلات)')]]],
  ['src', L('Where does it live today?', 'وين موجودة اليوم؟'), [['db', L('Operational DB (SQL, Cosmos, Snowflake)', 'قاعدة تشغيلية (SQL وCosmos وSnowflake)')], ['lake', L('Another cloud lake (S3, ADLS, GCS)', 'بحيرة سحابية ثانية (S3 وADLS وGCS)')], ['app', L('SaaS / APIs / files', 'تطبيقات SaaS أو APIs أو ملفات')]]]
 ];
 const rec = a => { const r = []; if(a.lat === 'sec') r.push(['Eventstream → Eventhouse (KQL) → Activator', L('second-level freshness needs the real-time stack', 'الحداثة بالثواني تحتاج منظومة الوقت الفعلي')]);
  r.push(a.src === 'db' ? ['Mirroring', L('near real-time replica into OneLake with no pipelines to maintain', 'نسخة شبه فورية في OneLake بدون خطوط تحتاج صيانة')] : a.src === 'lake' ? ['Shortcut', L('zero-copy: read it where it is', 'بدون نسخ: اقرأها في مكانها')] : ['Data Factory (Copy job / pipeline)' + (a.team === 'bi' ? ' + Dataflows Gen2' : ''), L('connectors, scheduling and incremental copy', 'موصلات وجدولة ونسخ تدريجي')]);
  r.push(a.tx === 'y' || (a.team === 'sql' && a.shape !== 'semi') ? ['Warehouse (T-SQL)', a.tx === 'y' ? L('multi-table ACID transactions', 'معاملات ACID على أكثر من جدول') : L('the team works in T-SQL', 'الفريق يشتغل بـ T-SQL')] : ['Lakehouse (Spark, medallion)', a.shape === 'semi' ? L('semi-structured data and heavy transformations', 'بيانات شبه منظمة وتحويلات ثقيلة') : L('engineers in Spark; SQL endpoint for readers', 'مهندسين على Spark، ونقطة SQL للقرّاء')]);
  r.push(['Direct Lake semantic model + Power BI app', L('one certified model, import-like speed', 'نموذج معتمد واحد بسرعة قريبة من Import')]); return r; };
 function draw(){
  const done = Object.keys(S.on).length, pct = Math.round(done / NDMO.length * 100), a = S.ans, full = Q.every(q => a[q[0]]);
  const gaps = NDMO.map((n, i) => [n, i]).filter(([, i]) => !S.on[i]);
  p.innerHTML = `<div class="hero"><span class="kick">${L('Signature contribution · Abdulaziz Al-Harbi', 'المساهمة المميزة · عبدالعزيز الحربي')}</span><h1>${L('Compliance built into the platform, not bolted on after', 'الامتثال مبني داخل المنصة، مو مضاف بعدها')}</h1><p class="sub">${L('Most Fabric rollouts are designed by engineers and audited later. I have led 8 NDMO assessments, so I design the other way round: each national data-management domain is mapped to the Fabric feature that enforces it and the evidence an auditor will ask for. Tick what is in place; the score, gaps and 90-day plan update live.', 'أغلب تطبيقات Fabric يصممها مهندسين وتتدقق بعدين. أنا قدت 8 تقييمات NDMO، فأصمم بالعكس: كل مجال من مجالات إدارة البيانات الوطنية مربوط بميزة Fabric اللي تطبقه والدليل اللي بيطلبه المدقق. علّم على الموجود، والنتيجة والفجوات وخطة 90 يوم تتحدث مباشرة.')}</p></div>
  <div class="grid g21 sec"><div class="card"><h3>${L('Map 1 · NDMO domains × Fabric controls', 'الخريطة 1 · مجالات NDMO × ضوابط Fabric')} <span class="r">${pill(L('Proposed framework', 'إطار مقترح'), 'info')}</span></h3>
   <div class="tw"><table class="ndmo"><tr><th></th><th>${L('NDMO domain', 'مجال NDMO')}</th><th>${L('Fabric feature that enforces it', 'ميزة Fabric اللي تطبّقه')}</th><th>${L('Evidence for the auditor', 'الدليل للمدقق')}</th></tr>${NDMO.map((n, i) => `<tr class="${S.on[i] ? 'done' : ''}"><td><input type="checkbox" data-i="${i}" ${S.on[i] ? 'checked' : ''} aria-label="${n[0]}"></td><td><b>${L(n[0], n[1])}</b></td><td>${n[2]}</td><td class="mut">${n[3]}</td></tr>`).join('')}</table></div>
   <p class="note">${L('Domain names follow the NDMO Data Management & Personal Data Protection standards; the Fabric mapping and evidence list are my own design.', 'أسماء المجالات حسب معايير NDMO لإدارة البيانات وحماية البيانات الشخصية؛ أما الربط مع Fabric وقائمة الأدلة فهي من تصميمي.')}</p></div>
  <div class="grid" style="align-content:start"><div class="card"><h3>${L('Readiness', 'الجاهزية')}</h3><div style="display:flex;align-items:center;gap:14px">${U.ring(pct, pct >= 80 ? 'var(--ok)' : pct >= 50 ? 'var(--warn)' : 'var(--bad)')}<div><b class="big">${done}/${NDMO.length}</b><div class="note">${L('domains with a Fabric control and evidence', 'مجال فيه ضابط Fabric ودليل')}</div></div></div></div>
   <div class="card"><h3>${L('Auto-generated 90-day plan', 'خطة 90 يوم تلقائية')}</h3>${gaps.length ? [[L('Days 1–30', 'الأيام 1–30'), gaps.slice(0, Math.ceil(gaps.length / 3))], [L('Days 31–60', 'الأيام 31–60'), gaps.slice(Math.ceil(gaps.length / 3), Math.ceil(gaps.length * 2 / 3))], [L('Days 61–90', 'الأيام 61–90'), gaps.slice(Math.ceil(gaps.length * 2 / 3))]].filter(x => x[1].length).map(([h, g]) => `<div class="mini-h">${h}</div><ul class="facts">${g.map(([n]) => `<li><b>${L(n[0], n[1])}:</b> ${n[2]}</li>`).join('')}</ul>`).join('') : `<p class="okt">${L('All domains covered. Next: quarterly evidence refresh and access reviews.', 'كل المجالات مغطاة. الخطوة الجاية: تحديث الأدلة كل ربع سنة ومراجعة الصلاحيات.')}</p>`}</div></div></div>
  <div class="card sec"><h3>${L('Map 2 · Decision engine: which Fabric item for this workload?', 'الخريطة 2 · محرك القرار: أي أداة Fabric لهالشغل؟')}</h3>
   <div class="grid g2"><div>${Q.map(([k, q, o]) => `<div class="mini-h">${q}</div><div class="btns">${o.map(([v, t]) => `<button type="button" class="chip" aria-pressed="${a[k] === v}" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`).join('')}</div>
   <div>${full ? `<div class="mini-h">${L('Recommended design', 'التصميم المقترح')}</div><ol class="recs">${rec(a).map(([t, w]) => `<li><b>${t}</b><span class="note">${w}</span></li>`).join('')}</ol><div class="out">${L('Always on top', 'دائمًا فوقها')}: ${L('Purview labels · RLS in the model · Git + deployment pipelines · Capacity Metrics', 'تصنيفات Purview · RLS في النموذج · Git وخطوط النشر · Capacity Metrics')}</div>` : `<p class="note">${L('Answer the five questions to get a design.', 'جاوب على الخمس أسئلة عشان يطلع لك التصميم.')}</p>`}</div></div></div>`;
  p.querySelectorAll('[data-i]').forEach(c => c.onchange = () => { c.checked ? S.on[c.dataset.i] = 1 : delete S.on[c.dataset.i]; draw(); });
  p.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { S.ans[b.dataset.k] = b.dataset.v; draw(); });
 }
 draw();
};

// Register in navigation, after the paper section.
U.IC.lab = '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>';
U.IC.star = '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>';
const G = ['Fabric Workbench', 'ورشة Fabric'];
const items = [['wb', ['Workbench · all labs', 'الورشة · كل المختبرات'], 'lab', G, 1]].concat(LABS0.map(([id, ic, n], i) => [id, [`${i + 1} · ${n[0]}`, `${i + 1} · ${n[1]}`], ic, G])).concat([['sig', ['★ NDMO × Fabric (signature)', '★ NDMO × Fabric (مساهمتي)'], 'star', G, 1]]);
const at = U.NAV.findIndex(x => x[0] === 'arch') + 1;
U.NAV.splice(at, 0, ...items);
})();
