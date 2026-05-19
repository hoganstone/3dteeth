/* page-cases.jsx — before/after gallery */

function CasesPage({ lang, setPage }) {
  const cases = [
    { id: "C-1284", who: lang==="zh" ? "52 歲 · 女" : "F · 52",  cond: lang==="zh" ? "上顎左側雙缺 (#14, #16)" : "Upper-left bilateral loss (#14, #16)", time: "72h", price: "NT$ 168,000", tag: "ZR-MONO" },
    { id: "C-1399", who: lang==="zh" ? "39 歲 · 男" : "M · 39",  cond: lang==="zh" ? "前牙美容修復 (#11)" : "Anterior aesthetic (#11)",  time: "48h", price: "NT$ 92,000",  tag: "ZR-MONO" },
    { id: "C-1421", who: lang==="zh" ? "61 歲 · 男" : "M · 61",  cond: lang==="zh" ? "全口重建上顎 (6 顆植體)" : "Full-arch upper (6 fixtures)",   time: "5d",  price: "NT$ 612,000", tag: "ALL-ON-6" },
    { id: "C-1456", who: lang==="zh" ? "44 歲 · 女" : "F · 44",  cond: lang==="zh" ? "下顎臼齒單缺 (#36)" : "Lower molar single (#36)",        time: "72h", price: "NT$ 84,000",  tag: "GUIDE-V3" },
  ];
  const [active, setActive] = React.useState(0);
  const c = cases[active];

  return (
    <div className="page-enter">
      <section>
        <div className="container">
          <div className="eyebrow">// {lang === "zh" ? "病例對照" : "Case studies"}</div>
          <h1 style={{ marginTop: 10, fontSize: "clamp(36px, 4vw, 56px)" }}>{t("cases.title", lang)}</h1>
          <p className="muted" style={{ marginTop: 12, maxWidth: 620 }}>{t("cases.sub", lang)}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 24, marginTop: 32 }}>
            <div>
              <BeforeAfter caption={`${c.id} · ${c.who} · ${c.cond}`} label1="BEFORE" label2="AFTER" />
              <div className="row gap-sm" style={{ marginTop: 16, flexWrap: "wrap" }}>
                {cases.map((cc, i) => (
                  <button key={cc.id}
                    onClick={() => setActive(i)}
                    className="card"
                    style={{ padding: 12, minWidth: 168, border: i===active? "1px solid var(--accent)" : "1px solid var(--line)", textAlign: "left", cursor: "pointer", background: i===active ? "color-mix(in oklab, var(--accent) 7%, var(--bg-1))" : "var(--bg-1)" }}>
                    <div className="mono" style={{ fontSize: 11, color: "var(--accent)", letterSpacing: "0.08em" }}>{cc.tag} · {cc.id}</div>
                    <div style={{ marginTop: 6, fontSize: 13 }}>{cc.who}</div>
                    <div className="mono" style={{ marginTop: 6, fontSize: 11, color: "var(--fg-mute)" }}>{cc.time} · {cc.price}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="card pad">
              <div className="row between">
                <span className="chip">{c.tag}</span>
                <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{c.id}</span>
              </div>
              <h3 style={{ marginTop: 16, fontSize: 22 }}>{c.cond}</h3>
              <p className="muted" style={{ marginTop: 8 }}>
                {lang === "zh"
                  ? "病患因長期咬合不平衡導致骨質流失。我們以 CBCT 重建後，使用 ZR-MONO 一體式假體配合手術導板進行微創植入，術後無腫脹、隔日即可正常進食。"
                  : "Long-term occlusal imbalance had caused bone loss. After CBCT reconstruction we used a ZR-MONO monolithic prosthesis with a surgical guide for minimally invasive placement; the patient ate normally by day 2."}
              </p>
              <div style={{ borderTop: "1px solid var(--line)", marginTop: 18, paddingTop: 8 }}>
                <div className="kv"><span>{lang==="zh" ? "完工時間" : "Turnaround"}</span><b style={{ color: "var(--accent)" }}>{c.time}</b></div>
                <div className="kv"><span>{lang==="zh" ? "總費用（含手術）" : "Total (incl. surgery)"}</span><b>{c.price}</b></div>
                <div className="kv"><span>{lang==="zh" ? "麻醉" : "Anesthesia"}</span><b>{lang==="zh" ? "局部" : "Local"}</b></div>
                <div className="kv"><span>{lang==="zh" ? "保固" : "Warranty"}</span><b>5 {lang==="zh" ? "年" : "yr"}</b></div>
                <div className="kv"><span>{lang==="zh" ? "回診次數" : "Follow-ups"}</span><b>3</b></div>
                <div className="kv"><span>{lang==="zh" ? "病患滿意度" : "Patient satisfaction"}</span><b style={{ color: "var(--accent)" }}>9.6 / 10</b></div>
              </div>
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 18, justifyContent: "center" }} onClick={() => setPage("booking")}>
                {lang === "zh" ? "預約相同治療" : "Book a similar treatment"} <Icon name="arrow-right" size={14} />
              </button>
              <button className="btn" style={{ width: "100%", marginTop: 8, justifyContent: "center" }}><Icon name="download" size={14} /> {lang === "zh" ? "下載病例報告 (PDF)" : "Download case report (PDF)"}</button>
            </div>
          </div>

          {/* Outcome stats */}
          <div className="card pad" style={{ marginTop: 40, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            <div className="stat"><div className="num"><Counter to={97.3} suffix="%" /></div><div className="lbl">{lang==="zh" ? "10 年存留率" : "10-yr survival rate"}</div></div>
            <div className="stat"><div className="num"><Counter to={2.1} suffix="d" /></div><div className="lbl">{lang==="zh" ? "平均腫脹消退" : "Avg. swelling resolution"}</div></div>
            <div className="stat"><div className="num"><Counter to={9.4} /></div><div className="lbl">{lang==="zh" ? "病患 NPS" : "Patient NPS"}</div></div>
            <div className="stat"><div className="num"><Counter to={0.18} suffix="%" /></div><div className="lbl">{lang==="zh" ? "二次手術率" : "Revision rate"}</div></div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.CasesPage = CasesPage;
