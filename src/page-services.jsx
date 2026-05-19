/* page-services.jsx — process timeline + tech specs */

function ServicesPage({ lang, setPage }) {
  const steps = ["s1","s2","s3","s4","s5"];
  const icons = ["scan","cpu","printer","implant","shield"];
  const meta = [
    [["時間","10 min"],["設備","TRIOS 5 Pod"],["輸出","OBJ + 紋理"]],
    [["時間","8 min"],["核心","Implant-AI v4.2"],["人工複核","2/案"]],
    [["時間","6–12 h"],["精度","±20µm"],["材料","ZrO₂ / Resin IIa"]],
    [["時間","22 min"],["導板","Class IIa"],["麻醉","局部"]],
    [["時間","終身"],["保固","5 年"],["回診","6 / 12 mo"]],
  ];
  const [active, setActive] = React.useState(2);

  return (
    <div className="page-enter">
      <section>
        <div className="container">
          <div className="row between" style={{ marginBottom: 20, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div className="eyebrow">// {lang === "zh" ? "完整流程" : "Full process"}</div>
              <h1 style={{ fontSize: "clamp(36px, 4vw, 56px)", marginTop: 10 }}>{t("flow.title", lang)}</h1>
              <p className="muted" style={{ marginTop: 12, maxWidth: 620 }}>{t("flow.sub", lang)}</p>
            </div>
            <div className="row gap-sm">
              <button className="btn" onClick={() => setPage("calculator")}><Icon name="cpu" size={14} /> {t("calc.title", lang)}</button>
              <button className="btn btn-primary" onClick={() => setPage("booking")}>{t("hero.primary", lang)}</button>
            </div>
          </div>

          {/* Step selector chips */}
          <div className="row gap-sm" style={{ flexWrap: "wrap", marginBottom: 28 }}>
            {steps.map((k, i) => (
              <button key={k} onClick={() => setActive(i)}
                className={"btn btn-sm" + (active === i ? " btn-primary" : "")}
                style={{ borderRadius: 999 }}>
                <span className="mono" style={{ opacity: 0.7 }}>0{i+1}</span> {t("flow." + k + "t", lang)}
              </button>
            ))}
          </div>

          <div className="card pad" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 32, alignItems: "stretch", padding: 0 }}>
            <div style={{ padding: 32 }}>
              <div className="tl">
                {steps.map((k, i) => (
                  <div key={k} className={"tl-step" + (i === active ? " active" : "")} onClick={() => setActive(i)} style={{ cursor: "pointer" }}>
                    <div className="when">STEP {String(i+1).padStart(2, "0")}</div>
                    <div className="col-rail">
                      <div className="dot" />
                      {i < steps.length - 1 && <div className="rail" />}
                    </div>
                    <div>
                      <h3>{t("flow." + k + "t", lang)}</h3>
                      <p style={{ color: "var(--fg-dim)", fontSize: 14 }}>{t("flow." + k + "d", lang)}</p>
                      {i === active && (
                        <div className="meta">
                          {meta[i].map(([a,b]) => <span key={a}><span style={{ color: "var(--fg-mute)" }}>{a}</span> <b style={{ color: "var(--accent)", fontFamily: "var(--ff-mono)" }}>{b}</b></span>)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "var(--bg-2)", borderLeft: "1px solid var(--line)", padding: 32, display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="chip"><Icon name={icons[active]} size={12} /> STEP {String(active+1).padStart(2,"0")} · {t("flow." + steps[active] + "t", lang)}</span>
              <div style={{ aspectRatio: "4/3", borderRadius: 14, background: "var(--bg-1)", border: "1px solid var(--line)", position: "relative", overflow: "hidden" }}>
                <StepIllust step={active} />
              </div>
              <p style={{ color: "var(--fg-dim)" }}>{t("flow." + steps[active] + "d", lang)}</p>
              <div className="kv"><span>{lang === "zh" ? "預估時間" : "Estimated time"}</span><b style={{ color: "var(--accent)" }}>{meta[active][0][1]}</b></div>
              <div className="kv"><span>{meta[active][1][0]}</span><b>{meta[active][1][1]}</b></div>
              <div className="kv"><span>{meta[active][2][0]}</span><b>{meta[active][2][1]}</b></div>
            </div>
          </div>

          {/* Tech specs */}
          <div style={{ marginTop: 56 }}>
            <h2 style={{ marginBottom: 18 }}>{lang === "zh" ? "技術規格" : "Technical specifications"}</h2>
            <div className="grid grid-3">
              <SpecCard t1={lang === "zh" ? "雙波長 LCD 列印" : "Dual-wavelength LCD"} d="385nm + 405nm" sub={lang === "zh" ? "兼容醫療樹脂與牙模樹脂。" : "Medical-grade & lab resins."} />
              <SpecCard t1={lang === "zh" ? "層厚" : "Layer height"} d="25–100 µm" sub={lang === "zh" ? "預設 25µm，急件 50µm。" : "Default 25µm; rush 50µm."} />
              <SpecCard t1={lang === "zh" ? "建構容積" : "Build volume"} d="192 × 120 × 200 mm" sub={lang === "zh" ? "單批可達 72 件牙模。" : "Up to 72 models per batch."} />
              <SpecCard t1={lang === "zh" ? "後固化" : "Post-cure"} d="UV 405nm · 60 °C" sub={lang === "zh" ? "氮氣環境 20 分鐘。" : "20 min under N₂." } />
              <SpecCard t1={lang === "zh" ? "雷射雕刻批號" : "Laser-etched batch ID"} d="QR · 90×90 µm" sub={lang === "zh" ? "每件可追溯到具體機台。" : "Each part traces to a specific printer."} />
              <SpecCard t1={lang === "zh" ? "支援檔案" : "Supported files"} d=".STL · .PLY · .OBJ" sub="3Shape · Medit · Exocad · TRIOS" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SpecCard({ t1, d, sub }) {
  return (
    <div className="feature">
      <div style={{ fontSize: 11.5, color: "var(--fg-mute)", fontFamily: "var(--ff-mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t1}</div>
      <div style={{ fontFamily: "var(--ff-display)", fontSize: 26, fontWeight: 600, color: "var(--accent)", letterSpacing: "-0.01em" }}>{d}</div>
      <p>{sub}</p>
    </div>
  );
}

// per-step abstract SVG illustration
function StepIllust({ step }) {
  if (step === 0) return (
    // intraoral scanner — beams
    <svg viewBox="0 0 400 300" width="100%" height="100%">
      <defs><linearGradient id="b1" x1="0" x2="1"><stop stopColor="#4cf0d6" stopOpacity="0"/><stop offset="1" stopColor="#4cf0d6"/></linearGradient></defs>
      <rect width="400" height="300" fill="none"/>
      <g transform="translate(70 110)">
        <rect width="180" height="40" rx="12" fill="#21303e" stroke="rgba(255,255,255,.1)"/>
        <rect x="180" y="8" width="60" height="24" rx="6" fill="#1a2632" stroke="rgba(255,255,255,.1)"/>
        <circle cx="240" cy="20" r="4" fill="#4cf0d6"/>
      </g>
      {[...Array(20)].map((_,i)=><line key={i} x1="240+70" x2={310 + 60*Math.cos(i*0.3)} y1="130" y2={130 + 60*Math.sin(i*0.3-0.5)} stroke="url(#b1)" strokeWidth=".8"/>)}
      <g transform="translate(280 100)">
        {[...Array(6)].map((_,i)=>(
          <rect key={i} x={i*16} y={Math.sin(i)*6+10} width="12" height={36 + Math.cos(i)*8} rx="3" fill="#e8d9c2" />
        ))}
      </g>
      <text x="20" y="280" fill="rgba(255,255,255,.4)" fontSize="10" fontFamily="JetBrains Mono">TRIOS 5 POD · 16,000 pts/s · WIFI 6E</text>
    </svg>
  );
  if (step === 1) return (
    // AI planning — neural mesh
    <svg viewBox="0 0 400 300" width="100%" height="100%">
      {[...Array(40)].map((_,i)=>{
        const r = 90 + Math.random()*30;
        const a = (i/40)*Math.PI*2;
        const x = 200 + r*Math.cos(a);
        const y = 150 + r*Math.sin(a);
        return <circle key={i} cx={x} cy={y} r="2" fill={i%4? "#4cf0d6" : "#6aa8ff"} opacity={0.5 + Math.random()*0.5}/>;
      })}
      {[...Array(30)].map((_,i)=>{
        const a1 = (i/30)*Math.PI*2, a2 = a1 + Math.random()*1;
        const r1 = 90+Math.random()*30, r2 = 90+Math.random()*30;
        return <line key={i} x1={200+r1*Math.cos(a1)} y1={150+r1*Math.sin(a1)} x2={200+r2*Math.cos(a2)} y2={150+r2*Math.sin(a2)} stroke="#4cf0d6" strokeWidth="0.4" opacity=".5"/>;
      })}
      <text x="200" y="155" textAnchor="middle" fill="rgba(255,255,255,.85)" fontSize="14" fontFamily="JetBrains Mono">implant-ai/v4.2</text>
      <text x="200" y="172" textAnchor="middle" fill="#4cf0d6" fontSize="10" fontFamily="JetBrains Mono">CONFIDENCE 98.4%</text>
    </svg>
  );
  if (step === 2) return (
    // 3D printer build plate
    <svg viewBox="0 0 400 300" width="100%" height="100%">
      <rect x="60" y="40" width="280" height="200" rx="10" fill="#0f161e" stroke="rgba(255,255,255,.08)"/>
      {/* lifting platform */}
      <rect x="100" y="220" width="200" height="6" fill="#374b5e"/>
      <g transform="translate(110 80)">
        {[...Array(12)].map((_,i)=>{
          const x = (i%6)*30, y = Math.floor(i/6)*60;
          return <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse cx="12" cy="48" rx="14" ry="6" fill="#1a2530"/>
            <rect x="2" y="0" width="20" height="50" rx="6" fill="#d5e4e0"/>
          </g>;
        })}
      </g>
      {/* UV light */}
      <rect x="80" y="50" width="240" height="6" fill="#6aa8ff" opacity=".7"/>
      <rect x="80" y="50" width="240" height="3" fill="#4cf0d6"/>
      <text x="76" y="32" fill="rgba(255,255,255,.5)" fontSize="10" fontFamily="JetBrains Mono">385nm + 405nm DUAL-LCD</text>
      <text x="76" y="262" fill="rgba(255,255,255,.5)" fontSize="10" fontFamily="JetBrains Mono">LAYER 412 / 1640 · 25 µm</text>
    </svg>
  );
  if (step === 3) return (
    // implant placement with guide
    <svg viewBox="0 0 400 300" width="100%" height="100%">
      <path d="M40,170 Q200,80 360,170 L360,230 L40,230 Z" fill="#4a1f25" opacity=".6"/>
      {[...Array(7)].map((_,i)=>{
        const x = 60+i*45;
        return <rect key={i} x={x} y="120" width="38" height="60" rx="6" fill="#e8d9c2" opacity={i===3?0.15:0.9}/>;
      })}
      {/* guide */}
      <rect x="35" y="100" width="330" height="40" rx="20" fill="none" stroke="#4cf0d6" strokeWidth="1.5" strokeDasharray="2 3"/>
      <rect x="183" y="80" width="42" height="80" rx="4" fill="none" stroke="#4cf0d6"/>
      {/* drill */}
      <rect x="195" y="40" width="18" height="80" rx="4" fill="#9aa6b8"/>
      <polygon points="195,120 213,120 204,160" fill="#9aa6b8"/>
      <text x="200" y="280" textAnchor="middle" fill="rgba(255,255,255,.5)" fontSize="10" fontFamily="JetBrains Mono">SURGICAL GUIDE · ±50µm · #14 OSTEOTOMY</text>
    </svg>
  );
  return (
    // restoration & timeline
    <svg viewBox="0 0 400 300" width="100%" height="100%">
      <line x1="40" y1="200" x2="360" y2="200" stroke="rgba(255,255,255,.15)"/>
      {[["D0","SCAN"],["D1","SURG."],["W6","FIT"],["M6","CHECK"],["Y1","X-RAY"],["Y5","SCAN"]].map(([k,l], i) => (
        <g key={k} transform={`translate(${40 + i*64} 200)`}>
          <circle r="6" fill={i<3? "#4cf0d6" : "#374b5e"}/>
          <text y="-18" textAnchor="middle" fill="rgba(255,255,255,.7)" fontSize="11" fontFamily="JetBrains Mono">{k}</text>
          <text y="24" textAnchor="middle" fill="rgba(255,255,255,.45)" fontSize="9.5" fontFamily="JetBrains Mono">{l}</text>
        </g>
      ))}
      <text x="200" y="80" textAnchor="middle" fill="rgba(255,255,255,.85)" fontSize="22" fontFamily="Space Grotesk" fontWeight="600">5-year warranty</text>
      <text x="200" y="105" textAnchor="middle" fill="#4cf0d6" fontSize="11" fontFamily="JetBrains Mono">in-app reminders · cloud x-ray archive</text>
    </svg>
  );
}

window.ServicesPage = ServicesPage;
