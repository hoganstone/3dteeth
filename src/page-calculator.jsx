/* page-calculator.jsx — interactive pricing */

function CalculatorPage({ lang, setPage }) {
  const items = [
    { id: "zr",     name: lang==="zh" ? "ZR 一體式假體" : "ZR Monolithic crown",  sub: lang==="zh" ? "全鋯 · 含內冠" : "Full zirconia, with abutment",   unit: 22000 },
    { id: "guide",  name: lang==="zh" ? "手術導板" : "Surgical guide",            sub: lang==="zh" ? "Class IIa · 含金屬套筒" : "Class IIa · w/ metal sleeves",  unit: 6500 },
    { id: "model",  name: lang==="zh" ? "石膏級工作模" : "Lab-grade model",        sub: lang==="zh" ? "上下顎一組" : "Upper & lower pair",                unit: 2400 },
    { id: "temp",   name: lang==="zh" ? "臨時假牙" : "Provisional crown",          sub: lang==="zh" ? "光固化樹脂" : "Photopolymer resin",                  unit: 3800 },
    { id: "bite",   name: lang==="zh" ? "咬合板" : "Bite splint",                  sub: lang==="zh" ? "夜間使用 · 透明" : "Nightguard · clear",            unit: 5200 },
    { id: "imp",    name: lang==="zh" ? "植體 (Straumann SLA)" : "Implant fixture (Straumann SLA)", sub: lang==="zh" ? "鈦合金 · Ø4.1×10mm" : "Ti alloy · Ø4.1×10mm", unit: 36000 },
  ];

  const [qty, setQty] = React.useState({ zr: 1, guide: 1, model: 1, temp: 0, bite: 0, imp: 1 });
  const [rush, setRush] = React.useState(false);

  const subtotal = items.reduce((s, it) => s + qty[it.id] * it.unit, 0);
  const totalQty = Object.values(qty).reduce((a,b)=>a+b, 0);
  const volumeDisc = subtotal >= 100000 ? Math.round(subtotal * 0.07) : subtotal >= 50000 ? Math.round(subtotal * 0.04) : 0;
  const rushFee = rush ? Math.round((subtotal - volumeDisc) * 0.15) : 0;
  const total = subtotal - volumeDisc + rushFee;

  const setQ = (id, n) => setQty(q => ({ ...q, [id]: Math.max(0, Math.min(99, n)) }));

  return (
    <div className="page-enter">
      <section>
        <div className="container">
          <div className="eyebrow">// {lang === "zh" ? "線上報價" : "Live pricing"}</div>
          <h1 style={{ marginTop: 10, fontSize: "clamp(36px, 4vw, 56px)" }}>{t("calc.title", lang)}</h1>
          <p className="muted" style={{ marginTop: 12, maxWidth: 620 }}>{t("calc.sub", lang)}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28, marginTop: 32 }}>
            <div className="card pad">
              <div className="price-table">
                <div className="row" style={{ paddingBottom: 8, color: "var(--fg-mute)", fontFamily: "var(--ff-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", borderBottom: "1px solid var(--line)" }}>
                  <div style={{ flex: 1.5 }}>{lang === "zh" ? "項目" : "Item"}</div>
                  <div style={{ flex: 1, textAlign: "center" }}>{lang === "zh" ? "數量" : "Qty"}</div>
                  <div style={{ flex: 1, textAlign: "right" }}>{lang === "zh" ? "小計" : "Subtotal"}</div>
                </div>
                {items.map(it => (
                  <div key={it.id} className="price-row">
                    <div className="name"><b>{it.name}</b><span className="mono">NT$ {it.unit.toLocaleString()} {lang === "zh" ? "/ 件" : "/ unit"}</span></div>
                    <div className="qty">
                      <div className="stepper">
                        <button onClick={() => setQ(it.id, qty[it.id] - 1)}><Icon name="minus" size={12} /></button>
                        <input value={qty[it.id]} onChange={e => setQ(it.id, parseInt(e.target.value || "0"))} />
                        <button onClick={() => setQ(it.id, qty[it.id] + 1)}><Icon name="plus" size={12} /></button>
                      </div>
                    </div>
                    <div className="price"><b className="mono">NT$ {(qty[it.id] * it.unit).toLocaleString()}</b></div>
                  </div>
                ))}
              </div>

              <label className="checkbox" style={{ marginTop: 24 }}>
                <input type="checkbox" checked={rush} onChange={e => setRush(e.target.checked)} />
                <Icon name="spark" size={14} color="var(--accent)" />
                <span>{t("calc.rushHint", lang)}</span>
              </label>

              <div style={{ marginTop: 20, padding: 16, background: "var(--bg-2)", borderRadius: 10, fontSize: 12.5, color: "var(--fg-dim)" }}>
                <b style={{ color: "var(--fg)" }}>{lang === "zh" ? "量產折扣：" : "Volume discount: "}</b>
                {lang === "zh" ? "小計 NT$ 50,000 以上享 4%；NT$ 100,000 以上享 7%。" : "Subtotal ≥ NT$50,000 → 4% off; ≥ NT$100,000 → 7% off."}
              </div>
            </div>

            <div className="col">
              <div className="card pad" style={{ position: "sticky", top: 80 }}>
                <h3 style={{ marginBottom: 14 }}>{t("calc.summary", lang)}</h3>
                <div className="kv"><span>{lang === "zh" ? "總件數" : "Total items"}</span><b className="mono">{totalQty}</b></div>
                <div className="kv"><span>{t("calc.subtotal", lang)}</span><b className="mono">NT$ {subtotal.toLocaleString()}</b></div>
                <div className="kv"><span>{t("calc.discount", lang)}</span><b className="mono" style={{ color: volumeDisc ? "var(--accent)" : "var(--fg-mute)" }}>{volumeDisc ? "−NT$ " + volumeDisc.toLocaleString() : "—"}</b></div>
                <div className="kv"><span>{t("calc.rush", lang)}</span><b className="mono" style={{ color: rushFee ? "var(--accent-warn)" : "var(--fg-mute)" }}>{rushFee ? "+NT$ " + rushFee.toLocaleString() : "—"}</b></div>
                <div className="kv" style={{ marginTop: 8, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
                  <span style={{ fontWeight: 600, color: "var(--fg)" }}>{t("calc.total", lang)}</span>
                  <b className="mono" style={{ fontSize: 22, color: "var(--accent)" }}>NT$ {total.toLocaleString()}</b>
                </div>

                <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 18 }} onClick={() => setPage("dashboard")}>
                  <Icon name="upload" size={14} /> {lang === "zh" ? "上傳口掃並下單" : "Upload scans & order"}
                </button>
                <button className="btn" style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
                  <Icon name="download" size={14} /> {t("calc.download", lang)}
                </button>

                <div style={{ marginTop: 18, fontSize: 12, color: "var(--fg-mute)" }}>
                  {lang === "zh" ? "估價含製造、含運費（台灣本島）、未稅。報價 30 天內有效。" : "Includes manufacturing & shipping (Taiwan). Pre-tax. Quote valid 30 days."}
                </div>
              </div>

              <div className="card pad" style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--accent) 8%, var(--bg-1)), var(--bg-1))" }}>
                <span className="chip"><Icon name="users" size={12} /> {lang === "zh" ? "團體價" : "Volume pricing"}</span>
                <h3 style={{ marginTop: 12 }}>{lang === "zh" ? "你的診所每月有 20 件以上？" : "20+ pieces a month at your clinic?"}</h3>
                <p className="muted" style={{ marginTop: 8, fontSize: 13.5 }}>{lang === "zh" ? "簽約客戶可享 12–18% 階梯折扣與專屬產線排程。" : "Contract clients get 12–18% tiered discounts and dedicated print slots."}</p>
                <button className="btn btn-sm" style={{ marginTop: 12 }} onClick={() => setPage("auth")}>{lang === "zh" ? "聯絡業務" : "Talk to sales"} <Icon name="arrow-right" size={12} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.CalculatorPage = CalculatorPage;
