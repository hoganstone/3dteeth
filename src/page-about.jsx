/* page-about.jsx — team & mission */

function AboutPage({ lang, setPage }) {
  const team = [
    { name: lang === "zh" ? "陳冠廷" : "Dr. Kuan-Ting Chen", role: lang === "zh" ? "臨床總監 · DDS, PhD" : "Clinical Director · DDS, PhD",  bg: "linear-gradient(135deg, #1a2a3a, #07151c)" },
    { name: lang === "zh" ? "鄭詠晴" : "Dr. Yung-Ching Cheng", role: lang === "zh" ? "材料研發 · MIT Materials" : "R&D · MIT Materials",  bg: "linear-gradient(135deg, #0c2b26, #06120f)" },
    { name: lang === "zh" ? "李宥安" : "Yu-An Lee", role: lang === "zh" ? "軟體工程主管 · ex-3Shape" : "Eng Lead · ex-3Shape",  bg: "linear-gradient(135deg, #2a1a2a, #15071a)" },
    { name: lang === "zh" ? "張惟仁" : "Wei-Jen Chang", role: lang === "zh" ? "製造主管 · ASE Group" : "Mfg Director · ex-ASE Group",  bg: "linear-gradient(135deg, #2a2a1a, #1c1c08)" },
  ];

  return (
    <div className="page-enter">
      <section>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: "end", gap: 48 }}>
            <div>
              <div className="eyebrow">// {lang === "zh" ? "關於我們" : "About"}</div>
              <h1 style={{ marginTop: 10, fontSize: "clamp(36px, 4vw, 56px)" }}>{t("about.title", lang)}</h1>
            </div>
            <p style={{ color: "var(--fg-dim)", fontSize: 17, lineHeight: 1.6, textWrap: "pretty" }}>{t("about.sub", lang)}</p>
          </div>

          <div className="grid grid-4" style={{ marginTop: 48 }}>
            {team.map(p => (
              <div key={p.name} className="card" style={{ overflow: "hidden" }}>
                <div style={{ aspectRatio: "1", background: p.bg, position: "relative" }}>
                  <div className="bg-grid" style={{ opacity: 0.3 }}/>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-serif)", fontSize: 56, color: "var(--accent)" }}>{p.name.split(" ").map(w => w[0]).slice(0,2).join("")}</div>
                  <div style={{ position: "absolute", left: 12, bottom: 12 }}><span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,.5)", letterSpacing: "0.08em" }}>// PORTRAIT</span></div>
                </div>
                <div style={{ padding: 18 }}>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: "var(--fg-mute)", marginTop: 4 }}>{p.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Mission stats */}
          <div className="card pad" style={{ marginTop: 56 }}>
            <div className="grid grid-3" style={{ gap: 40 }}>
              <Mission n="01" t={lang === "zh" ? "病患安全" : "Patient safety"} d={lang === "zh" ? "每批材料保留 30 年原始紀錄，每件雷射雕刻批號可逆查到具體機台、操作員、樹脂批號。" : "Material provenance kept for 30 years. Every part traces back to a specific printer, operator and resin lot via its laser-etched ID."} />
              <Mission n="02" t={lang === "zh" ? "開放生態系" : "Open ecosystem"} d={lang === "zh" ? "從不鎖檔。我們開放 STL / PLY / OBJ 匯入與 webhook API，讓你的 PMS、CAD 軟體完全自主。" : "We never lock files. Open STL / PLY / OBJ imports and webhook APIs, so your PMS and CAD stay yours."} />
              <Mission n="03" t={lang === "zh" ? "成本透明" : "Transparent pricing"} d={lang === "zh" ? "線上報價即合約價，無隱藏費用。我們是業界第一家公開單價、量產折扣與急件費率的牙科實驗室。" : "Online quote = contract price. We were the first dental lab to publish unit prices, volume tiers and rush fees."} />
            </div>
          </div>

          {/* Logos / clients */}
          <div style={{ marginTop: 64 }}>
            <div className="eyebrow">// {lang === "zh" ? "合作夥伴" : "Partners"}</div>
            <div className="grid" style={{ gridTemplateColumns: "repeat(6, 1fr)", gap: 1, marginTop: 18, border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden", background: "var(--line)" }}>
              {["3Shape", "Medit", "Exocad", "Straumann", "Asiga", "Form Labs"].map(n => (
                <div key={n} style={{ padding: 22, background: "var(--bg-1)", textAlign: "center", fontFamily: "var(--ff-mono)", fontSize: 13, color: "var(--fg-dim)", letterSpacing: "0.04em" }}>{n}</div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 56, textAlign: "center" }}>
            <h2>{lang === "zh" ? "加入我們" : "Join us"}</h2>
            <p className="muted" style={{ marginTop: 12, maxWidth: 540, margin: "12px auto 0" }}>{lang === "zh" ? "我們正在招募牙技人員、機械工程師、與後端 / 醫療軟體工程師。" : "We're hiring dental technicians, mechanical engineers and backend / med-software engineers."}</p>
            <button className="btn btn-primary" style={{ marginTop: 22 }}>{lang === "zh" ? "查看職缺" : "Open roles"} <Icon name="arrow-right" size={14} /></button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Mission({ n, t: title, d }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 11.5, color: "var(--accent)", letterSpacing: "0.1em" }}>{n} / 03</div>
      <h3 style={{ marginTop: 6, fontSize: 22, fontFamily: "var(--ff-display)" }}>{title}</h3>
      <p className="muted" style={{ marginTop: 8 }}>{d}</p>
    </div>
  );
}

window.AboutPage = AboutPage;
