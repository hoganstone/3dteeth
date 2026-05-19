/* page-dashboard.jsx — B2B clinic portal */

function DashboardPage({ lang, setPage }) {
  const [section, setSection] = React.useState("overview");
  const [over, setOver] = React.useState(false);
  const [uploads, setUploads] = React.useState([
    { name: "TRIOS_22054_upper.stl",  size: 28.4, dt: "2026/05/19 14:21", status: "queue", pct: 0 },
    { name: "TRIOS_22054_lower.stl",  size: 31.1, dt: "2026/05/19 14:22", status: "print", pct: 56 },
    { name: "Medit_PT3399_arch.ply",  size: 19.7, dt: "2026/05/18 09:08", status: "ready", pct: 100 },
  ]);

  const orders = [
    { id: "ORD-4421", patient: "PT-3399", type: "ZR-MONO ×2", placed: "05/16", eta: "05/20", status: "print", value: "NT$ 168,000" },
    { id: "ORD-4418", patient: "PT-3422", type: "GUIDE-V3",  placed: "05/16", eta: "05/19", status: "ready", value: "NT$ 92,000" },
    { id: "ORD-4411", patient: "PT-3401", type: "LAB-PRO ×24", placed: "05/14", eta: "05/18", status: "ship", value: "NT$ 57,600" },
    { id: "ORD-4399", patient: "PT-3380", type: "ZR-MONO",   placed: "05/12", eta: "05/15", status: "done", value: "NT$ 84,000" },
    { id: "ORD-4387", patient: "PT-3372", type: "ALL-ON-6",  placed: "05/08", eta: "05/13", status: "done", value: "NT$ 612,000" },
  ];

  const onDrop = (e) => {
    e.preventDefault();
    setOver(false);
    const files = Array.from(e.dataTransfer?.files || []);
    if (!files.length) return;
    const next = files.map(f => ({
      name: f.name,
      size: +(f.size / 1048576).toFixed(1),
      dt: new Date().toISOString().slice(0, 16).replace("T", " "),
      status: "queue", pct: 0,
    }));
    setUploads(u => [...next, ...u]);
  };

  return (
    <div className="page-enter dash">
      <aside className="dash-side">
        <div className="row gap-sm" style={{ padding: "0 8px 14px", borderBottom: "1px solid var(--line)" }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg-2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", fontWeight: 600 }}>林</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lang === "zh" ? "林口康橋牙醫" : "Linkou Cambridge Dental"}</div>
            <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>CLN-2238</div>
          </div>
        </div>
        <div className="label">{lang === "zh" ? "工作區" : "Workspace"}</div>
        <button className={section === "overview" ? "active" : ""} onClick={() => setSection("overview")}><Icon name="spark" size={14} /> {t("dash.overview", lang)}</button>
        <button className={section === "orders" ? "active" : ""} onClick={() => setSection("orders")}><Icon name="file" size={14} /> {t("dash.orders", lang)}</button>
        <button className={section === "upload" ? "active" : ""} onClick={() => setSection("upload")}><Icon name="upload" size={14} /> {t("dash.upload", lang)}</button>
        <button className={section === "cases" ? "active" : ""} onClick={() => setSection("cases")}><Icon name="users" size={14} /> {t("dash.cases", lang)}</button>
        <button className={section === "invoices" ? "active" : ""} onClick={() => setSection("invoices")}><Icon name="file" size={14} /> {t("dash.invoices", lang)}</button>
        <div className="label">{lang === "zh" ? "設定" : "Settings"}</div>
        <button onClick={() => setSection("settings")}><Icon name="cpu" size={14} /> {t("dash.settings", lang)}</button>
        <button onClick={() => setPage("home")} style={{ marginTop: "auto" }}><Icon name="logout" size={14} /> {lang === "zh" ? "登出" : "Sign out"}</button>
      </aside>

      <main className="dash-main">
        {section === "overview" && <Overview lang={lang} orders={orders} setSection={setSection} />}
        {section === "orders" && <Orders lang={lang} orders={orders} />}
        {section === "upload" && <UploadView lang={lang} uploads={uploads} over={over} setOver={setOver} onDrop={onDrop} />}
        {section === "cases" && <CasesList lang={lang} />}
        {section === "invoices" && <Invoices lang={lang} />}
        {section === "settings" && <Settings lang={lang} />}
      </main>
    </div>
  );
}

function PageHead({ title, sub, action }) {
  return (
    <div className="row between" style={{ marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
      <div>
        <h2 style={{ fontSize: 28 }}>{title}</h2>
        {sub && <p className="muted" style={{ marginTop: 6 }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function Overview({ lang, orders, setSection }) {
  return (
    <div>
      <PageHead title={t("dash.welcome", lang)} sub={t("dash.today", lang)} action={<button className="btn btn-primary" onClick={() => setSection("upload")}><Icon name="plus" size={14} /> {t("dash.newOrder", lang)}</button>} />

      <div className="grid grid-4">
        <KPI label={t("dash.queue", lang)} value="3" tone="queue" />
        <KPI label={t("dash.printing", lang)} value="5" tone="print" />
        <KPI label={t("dash.ready", lang)} value="2" tone="ready" />
        <KPI label={t("dash.shipped", lang)} value="12" tone="ship" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18, marginTop: 24 }}>
        <div className="card pad">
          <div className="row between" style={{ marginBottom: 12 }}>
            <h3>{lang === "zh" ? "進行中的訂單" : "In-flight orders"}</h3>
            <button className="btn btn-sm btn-ghost" onClick={() => setSection("orders")}>{lang === "zh" ? "全部" : "All"} <Icon name="arrow-right" size={12} /></button>
          </div>
          <OrderTable rows={orders.filter(o => o.status !== "done").slice(0, 4)} lang={lang} />
        </div>
        <div className="card pad">
          <h3 style={{ marginBottom: 12 }}>{lang === "zh" ? "30 天產能" : "30-day throughput"}</h3>
          <BarChart />
          <div className="kv"><span>{lang === "zh" ? "本月件數" : "Pieces this month"}</span><b className="mono">87</b></div>
          <div className="kv"><span>{lang === "zh" ? "平均工時" : "Avg turnaround"}</span><b className="mono" style={{ color: "var(--accent)" }}>71h</b></div>
          <div className="kv"><span>{lang === "zh" ? "二次返工" : "Rework rate"}</span><b className="mono">0.2%</b></div>
        </div>
      </div>

      <div className="card pad" style={{ marginTop: 18 }}>
        <div className="row between" style={{ marginBottom: 12 }}>
          <h3>{lang === "zh" ? "最近活動" : "Recent activity"}</h3>
          <span className="chip"><span className="pulse" /> LIVE</span>
        </div>
        <Activity lang={lang} />
      </div>
    </div>
  );
}

function KPI({ label, value, tone }) {
  return (
    <div className="card pad" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="row between">
        <span className="lbl mono" style={{ fontSize: 11.5, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
        <span className={"pill " + tone}>{tone}</span>
      </div>
      <div className="num" style={{ fontFamily: "var(--ff-display)", fontSize: 36, fontWeight: 600, letterSpacing: "-0.02em" }}>{value}</div>
    </div>
  );
}

function OrderTable({ rows, lang }) {
  return (
    <table className="tbl">
      <thead>
        <tr>
          <th>ID</th>
          <th>{lang === "zh" ? "病患" : "Patient"}</th>
          <th>{lang === "zh" ? "項目" : "Item"}</th>
          <th>ETA</th>
          <th>{lang === "zh" ? "狀態" : "Status"}</th>
          <th style={{ textAlign: "right" }}>{lang === "zh" ? "金額" : "Value"}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(o => (
          <tr key={o.id}>
            <td className="mono">{o.id}</td>
            <td className="mono">{o.patient}</td>
            <td>{o.type}</td>
            <td className="mono">{o.eta}</td>
            <td><span className={"pill " + o.status}>{o.status}</span></td>
            <td className="mono" style={{ textAlign: "right" }}>{o.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Orders({ lang, orders }) {
  return (
    <div>
      <PageHead title={t("dash.orders", lang)} sub={lang === "zh" ? "點任一筆查看進度與檔案。" : "Click any row to see progress and files."} action={<input className="input" placeholder={lang === "zh" ? "搜尋訂單 / 病患 ID" : "Search orders / patient ID"} style={{ width: 280 }} />} />
      <div className="card" style={{ overflow: "hidden" }}>
        <OrderTable rows={orders} lang={lang} />
      </div>
    </div>
  );
}

function UploadView({ lang, uploads, over, setOver, onDrop }) {
  return (
    <div>
      <PageHead title={t("dash.upload", lang)} sub={t("dash.maxSize", lang)} />
      <div
        className={"upload" + (over ? " over" : "")}
        onDragOver={e => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: "color-mix(in oklab, var(--accent) 12%, var(--bg-2))", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
          <Icon name="stl" size={28} />
        </div>
        <h3 style={{ marginTop: 16 }}>{t("dash.dropFiles", lang)} <a style={{ color: "var(--accent)", textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer" }}>{t("dash.browse", lang)}</a></h3>
        <p className="muted" style={{ marginTop: 6, fontSize: 13 }}>{t("dash.maxSize", lang)}</p>
      </div>

      <div style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 12 }}>{lang === "zh" ? "我的檔案" : "My files"}</h3>
        <div className="grid grid-3">
          {uploads.map(f => (
            <div key={f.name + f.dt} className="card pad">
              <div className="row between">
                <div className="row gap-sm">
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg-2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
                    <Icon name="stl" size={18} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</div>
                    <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{f.size} MB · {f.dt}</div>
                  </div>
                </div>
                <button className="btn btn-icon btn-ghost"><Icon name="more" size={14} /></button>
              </div>
              {/* preview */}
              <div style={{ marginTop: 12, aspectRatio: "16/9", borderRadius: 10, background: "linear-gradient(135deg, #08161c, #0e2530)", position: "relative", overflow: "hidden", border: "1px solid var(--line)" }}>
                <ScanPreview seed={f.name.length} />
                <div style={{ position: "absolute", left: 8, bottom: 8 }}><span className={"pill " + f.status}>{f.status}</span></div>
              </div>
              <div style={{ marginTop: 12 }}>
                <div className="row between" style={{ fontSize: 11.5, color: "var(--fg-mute)", fontFamily: "var(--ff-mono)", marginBottom: 6 }}>
                  <span>{f.status === "queue" ? "WAITING" : f.status === "print" ? "PRINTING" : "READY"}</span>
                  <span>{f.pct}%</span>
                </div>
                <div style={{ height: 4, background: "var(--bg-3)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: f.pct + "%", height: "100%", background: f.status === "ready" ? "var(--accent)" : "linear-gradient(90deg, var(--accent-2), var(--accent))" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScanPreview({ seed = 0 }) {
  // abstract scan preview — animated wireframe arc
  const n = 14;
  return (
    <svg viewBox="0 0 400 200" width="100%" height="100%">
      <defs>
        <linearGradient id={"g"+seed} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#4cf0d6" stopOpacity="0.9"/>
          <stop offset="1" stopColor="#4cf0d6" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map(layer => (
        <path key={layer}
          d={`M 30 ${140 - layer*8} Q 200 ${20 + layer*4} 370 ${140 - layer*8}`}
          fill="none" stroke={"url(#g"+seed+")"} strokeWidth="1" opacity={1 - layer*0.2}/>
      ))}
      {[...Array(n)].map((_, i) => {
        const x = 30 + (i / (n - 1)) * 340;
        const y = 130 - Math.sin(Math.PI * (i / (n - 1))) * 70 + ((seed * i) % 5);
        return <g key={i}>
          <rect x={x-7} y={y} width="14" height="22" rx="3" fill="#dfe9e5" opacity={0.85}/>
          <line x1={x} y1={y+22} x2={x} y2="170" stroke="#4cf0d6" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.5"/>
        </g>;
      })}
      <text x="10" y="14" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="JetBrains Mono">MESH · {54000 + seed*1320} vertices</text>
      <text x="390" y="14" textAnchor="end" fill="#4cf0d6" fontSize="9" fontFamily="JetBrains Mono">VALIDATED</text>
    </svg>
  );
}

function CasesList({ lang }) {
  const rows = [
    { id: "PT-3399", who: lang==="zh" ? "陳○芬 · F52" : "Anon · F52", last: "05/16", count: 4 },
    { id: "PT-3422", who: lang==="zh" ? "張○志 · M39" : "Anon · M39", last: "05/16", count: 1 },
    { id: "PT-3401", who: lang==="zh" ? "黃○慧 · F44" : "Anon · F44", last: "05/14", count: 2 },
    { id: "PT-3380", who: lang==="zh" ? "李○成 · M61" : "Anon · M61", last: "05/08", count: 6 },
  ];
  return (
    <div>
      <PageHead title={t("dash.cases", lang)} sub={lang === "zh" ? "所有檔案以匿名病患 ID 儲存，符合 HIPAA / 個資法。" : "All files stored under anonymized patient IDs. HIPAA / PDPA compliant."} action={<button className="btn btn-primary"><Icon name="plus" size={14} /> {lang === "zh" ? "新增病患" : "New patient"}</button>} />
      <div className="card" style={{ overflow: "hidden" }}>
        <table className="tbl">
          <thead><tr>
            <th>ID</th><th>{lang === "zh" ? "病患" : "Patient"}</th><th>{lang === "zh" ? "最近上傳" : "Last upload"}</th><th>{lang === "zh" ? "檔案數" : "Files"}</th><th></th>
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td className="mono">{r.id}</td>
                <td>{r.who}</td>
                <td className="mono">{r.last}</td>
                <td className="mono">{r.count}</td>
                <td style={{ textAlign: "right" }}><button className="btn btn-sm btn-ghost">{lang === "zh" ? "開啟" : "Open"} <Icon name="arrow-right" size={12} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Invoices({ lang }) {
  const rows = [
    { id: "INV-25104", date: "2026/05/15", amt: "NT$ 168,000", status: "paid" },
    { id: "INV-25102", date: "2026/05/08", amt: "NT$ 612,000", status: "paid" },
    { id: "INV-25099", date: "2026/05/02", amt: "NT$ 92,000",  status: "due" },
  ];
  return (
    <div>
      <PageHead title={t("dash.invoices", lang)} sub={lang === "zh" ? "發票會在出貨後 24 小時內開立。" : "Invoices issued within 24h of shipping."} />
      <div className="card" style={{ overflow: "hidden" }}>
        <table className="tbl">
          <thead><tr>
            <th>{lang === "zh" ? "發票號" : "Invoice"}</th><th>{lang === "zh" ? "日期" : "Date"}</th><th>{lang === "zh" ? "金額" : "Amount"}</th><th>{lang === "zh" ? "狀態" : "Status"}</th><th></th>
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td className="mono">{r.id}</td>
                <td className="mono">{r.date}</td>
                <td className="mono">{r.amt}</td>
                <td><span className={"pill " + (r.status === "paid" ? "done" : "ship")}>{r.status}</span></td>
                <td style={{ textAlign: "right" }}><button className="btn btn-sm btn-ghost"><Icon name="download" size={12} /> PDF</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Settings({ lang }) {
  return (
    <div>
      <PageHead title={t("dash.settings", lang)} sub={lang === "zh" ? "診所基本資訊、開放檔格式、API key、人員權限。" : "Clinic profile, open file formats, API keys, member roles."} />
      <div className="grid grid-2">
        <div className="card pad col">
          <h3>{lang === "zh" ? "診所資訊" : "Clinic profile"}</h3>
          <div className="field"><label>{lang === "zh" ? "診所名稱" : "Clinic name"}</label><input className="input" defaultValue={lang === "zh" ? "林口康橋牙醫診所" : "Linkou Cambridge Dental"} /></div>
          <div className="grid grid-2" style={{ gap: 12 }}>
            <div className="field"><label>{lang === "zh" ? "負責醫師" : "Lead doctor"}</label><input className="input" defaultValue={lang === "zh" ? "林書翰" : "Dr. S. Lin"} /></div>
            <div className="field"><label>{lang === "zh" ? "執照字號" : "License #"}</label><input className="input" defaultValue="北市衛字 25691" /></div>
          </div>
          <div className="field"><label>{lang === "zh" ? "出貨地址" : "Shipping address"}</label><input className="input" defaultValue={lang === "zh" ? "新北市林口區文化三路一段 6 號" : "6 Wenhua 3rd Rd, Linkou"} /></div>
        </div>
        <div className="card pad col">
          <h3>{lang === "zh" ? "API 金鑰" : "API keys"}</h3>
          <p className="muted" style={{ fontSize: 13 }}>{lang === "zh" ? "用於 PMS / HIS 整合下單。" : "Used for PMS / HIS integrations."}</p>
          <div className="field">
            <label>Live key</label>
            <div className="row gap-sm">
              <input className="input mono" readOnly value="sk_live_a82b…dc4f" />
              <button className="btn btn-sm">Copy</button>
              <button className="btn btn-sm">Rotate</button>
            </div>
          </div>
          <div className="field">
            <label>Webhook URL</label>
            <input className="input mono" defaultValue="https://api.linkou-dental.tw/3dt/hook" />
          </div>
          <label className="checkbox"><input type="checkbox" defaultChecked /> {lang === "zh" ? "允許自動下單（PMS 觸發）" : "Allow auto-ordering (triggered by PMS)"}</label>
        </div>
      </div>
    </div>
  );
}

function BarChart() {
  const bars = [4, 6, 5, 7, 9, 6, 8, 10, 7, 11, 9, 12, 8, 9, 14, 10, 11, 13, 9, 12, 15, 11, 13, 10, 14, 16, 12, 15, 11, 13];
  const max = Math.max(...bars);
  return (
    <div style={{ display: "flex", alignItems: "end", height: 110, gap: 3, marginBottom: 14 }}>
      {bars.map((b, i) => (
        <div key={i} style={{ flex: 1, height: (b/max)*100 + "%", background: i >= bars.length - 7 ? "var(--accent)" : "var(--bg-3)", borderRadius: 2, opacity: i >= bars.length - 7 ? 1 : 0.6 }} />
      ))}
    </div>
  );
}

function Activity({ lang }) {
  const events = [
    { t: "14:21", e: lang === "zh" ? "ORD-4421 進入列印階段（P-05）" : "ORD-4421 entered printing (P-05)", k: "print" },
    { t: "13:42", e: lang === "zh" ? "TRIOS_22054_upper.stl 通過 mesh 驗證" : "TRIOS_22054_upper.stl passed mesh validation", k: "ready" },
    { t: "11:08", e: lang === "zh" ? "ORD-4418 已包裝，等待 SF 取件" : "ORD-4418 packed, awaiting SF pickup", k: "ship" },
    { t: "09:30", e: lang === "zh" ? "PT-3401 上傳 4 個新檔案" : "PT-3401 uploaded 4 new files", k: "queue" },
    { t: "08:01", e: lang === "zh" ? "ORD-4399 病患取件回饋：滿意度 10/10" : "ORD-4399 patient feedback: 10/10", k: "done" },
  ];
  return (
    <div className="col" style={{ gap: 4 }}>
      {events.map((ev, i) => (
        <div key={i} className="row gap-sm" style={{ padding: "10px 0", borderBottom: i < events.length - 1 ? "1px dashed var(--line)" : 0 }}>
          <span className="mono" style={{ width: 50, fontSize: 12, color: "var(--fg-mute)" }}>{ev.t}</span>
          <span className={"pill " + ev.k} style={{ width: 78, justifyContent: "center" }}>{ev.k}</span>
          <span style={{ fontSize: 13.5 }}>{ev.e}</span>
        </div>
      ))}
    </div>
  );
}

window.DashboardPage = DashboardPage;
