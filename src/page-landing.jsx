/* page-landing.jsx — homepage */

function LandingPage({ lang, setPage, tweaks }) {
  return (
    <div className="page-enter">
      <section className="hero">
        <div className="bg-grid" />
        <div className="container">
          {tweaks.heroVariant === "split" && <HeroSplit lang={lang} setPage={setPage} />}
          {tweaks.heroVariant === "fullbleed" && <HeroFullBleed lang={lang} setPage={setPage} />}
          {tweaks.heroVariant === "video" && <HeroVideo lang={lang} setPage={setPage} />}
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ paddingTop: 0, paddingBottom: 40 }}>
        <div className="container">
          <div className="card pad" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            <div className="stat">
              <div className="num"><Counter to={20} suffix="µm" /></div>
              <div className="lbl">{t("stats.precision", lang)} · ISO 4287</div>
            </div>
            <div className="stat">
              <div className="num"><Counter to={72} suffix="h" /></div>
              <div className="lbl">{t("stats.leadTime", lang)}</div>
            </div>
            <div className="stat">
              <div className="num"><Counter to={320} suffix="+" /></div>
              <div className="lbl">{t("stats.clinics", lang)}</div>
            </div>
            <div className="stat">
              <div className="num"><Counter to={18400} /></div>
              <div className="lbl">{t("stats.implants", lang)} · 2019–2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow preview */}
      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">// {lang === "zh" ? "流程" : "Process"}</div>
              <h2 style={{ marginTop: 8 }}>{t("flow.title", lang)}</h2>
              <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>{t("flow.sub", lang)}</p>
            </div>
            <button className="btn" onClick={() => setPage("services")}>
              {lang === "zh" ? "完整流程" : "See full process"} <Icon name="arrow-right" size={14} />
            </button>
          </div>
          <FlowGrid lang={lang} />
        </div>
      </section>

      {/* Service lines */}
      <section style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">// {lang === "zh" ? "三條產品線" : "Product lines"}</div>
              <h2 style={{ marginTop: 8 }}>{t("services.title", lang)}</h2>
            </div>
          </div>
          <div className="grid grid-3">
            <ServiceCard lang={lang} icon="implant" tag="ZR-MONO" t1={t("services.impTitle", lang)} d={t("services.impDesc", lang)} spec={[["精度", "±20µm"],["材料","ZrO₂"],["保固","5y"]]} />
            <ServiceCard lang={lang} icon="shield" tag="GUIDE-V3" t1={t("services.guideTitle", lang)} d={t("services.guideDesc", lang)} spec={[["精度","±50µm"],["殺菌","134°C"],["材料","Class IIa"]]} />
            <ServiceCard lang={lang} icon="lab" tag="LAB-PRO" t1={t("services.modelTitle", lang)} d={t("services.modelDesc", lang)} spec={[["批量","72/件"],["工時","6h"],["格式","STL/PLY"]]} />
          </div>
        </div>
      </section>

      {/* Live printer feed */}
      <section>
        <div className="container">
          <div className="card pad" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 24 }}>
            <div>
              <span className="chip"><span className="pulse" /> LIVE · {t("hero.livefeed", lang)}</span>
              <h2 style={{ marginTop: 14, marginBottom: 10 }}>{lang === "zh" ? "林口廠 8 台印表機現在的狀態" : "Linkou facility · 8 printers, right now"}</h2>
              <p className="muted">{lang === "zh" ? "每 4 秒從產線回傳。看到完成的批次代表 8 小時後就能送達合作診所。" : "Updates every 4s straight from the production floor. A completed batch ships to partner clinics within 8h."}</p>
              <div className="row gap-sm" style={{ marginTop: 18 }}>
                <button className="btn btn-primary" onClick={() => setPage("dashboard")}>
                  {lang === "zh" ? "看診所後台" : "See clinic portal"} <Icon name="arrow-right" size={14} />
                </button>
                <button className="btn" onClick={() => setPage("booking")}>{lang === "zh" ? "預約諮詢" : "Book consult"}</button>
              </div>
            </div>
            <PrinterFeed lang={lang} />
          </div>
        </div>
      </section>

      {/* Before/After preview */}
      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">// {lang === "zh" ? "病例" : "Cases"}</div>
              <h2 style={{ marginTop: 8 }}>{t("cases.title", lang)}</h2>
            </div>
            <button className="btn" onClick={() => setPage("cases")}>{lang === "zh" ? "更多案例" : "More cases"} <Icon name="arrow-right" size={14} /></button>
          </div>
          <div className="grid grid-2">
            <BeforeAfter caption={lang==="zh" ? "案例 #C-1284 · 52 歲 · 上顎雙缺" : "Case #C-1284 · F52 · upper bilateral"} />
            <BeforeAfter caption={lang==="zh" ? "案例 #C-1399 · 39 歲 · 前牙修復" : "Case #C-1399 · M39 · anterior restoration"} />
          </div>
        </div>
      </section>

      {/* Big CTA */}
      <section>
        <div className="container">
          <div className="card pad" style={{ padding: 48, textAlign: "center", background: "linear-gradient(135deg, var(--bg-1), var(--bg-2))", position: "relative", overflow: "hidden" }}>
            <div className="bg-grid" />
            <span className="chip" style={{ position: "relative" }}><Icon name="spark" size={12} />2026 Q3 早鳥</span>
            <h2 style={{ marginTop: 16, position: "relative", textWrap: "balance", maxWidth: 760, marginInline: "auto" }}>{t("cta.headline", lang)}</h2>
            <div className="row" style={{ justifyContent: "center", marginTop: 22, position: "relative" }}>
              <button className="btn btn-primary" onClick={() => setPage("booking")}>{t("cta.cta1", lang)} <Icon name="arrow-right" size={14} /></button>
              <button className="btn" onClick={() => setPage("auth")}>{t("cta.cta2", lang)}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ----- Hero variants -----

function HeroSplit({ lang, setPage }) {
  return (
    <div className="hero-grid">
      <div>
        <span className="chip"><span className="pulse" />{t("hero.eyebrow", lang)}</span>
        <h1 style={{ marginTop: 18 }}>
          {t("hero.title1", lang)}<br/>
          <span className="accent">{t("hero.title2", lang)}</span>
        </h1>
        <p style={{ marginTop: 18, fontSize: 17, color: "var(--fg-dim)", maxWidth: 520, lineHeight: 1.55, textWrap: "pretty" }}>
          {t("hero.sub", lang)}
        </p>
        <div className="row" style={{ marginTop: 28, flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={() => setPage("booking")}>{t("hero.primary", lang)} <Icon name="arrow-right" size={14} /></button>
          <button className="btn" onClick={() => setPage("auth")}>{t("hero.secondary", lang)}</button>
        </div>
        {/* mini bullets */}
        <div className="row gap-lg" style={{ marginTop: 36, flexWrap: "wrap" }}>
          {[
            ["check","ISO 13485 / FDA QSR"],
            ["check","Open files · STL / PLY / OBJ"],
            ["check", lang === "zh" ? "保固 5 年" : "5-year warranty"],
          ].map(([i, txt]) => (
            <span key={txt} style={{ display: "inline-flex", gap: 6, alignItems: "center", fontSize: 13, color: "var(--fg-dim)" }}>
              <span style={{ color: "var(--accent)" }}><Icon name={i} size={14} /></span> {txt}
            </span>
          ))}
        </div>
      </div>
      <div className="hero-stage">
        <Tooth3D />
      </div>
    </div>
  );
}

function HeroFullBleed({ lang, setPage }) {
  return (
    <div style={{ position: "relative", aspectRatio: "16/8", maxHeight: 640, borderRadius: 28, overflow: "hidden", border: "1px solid var(--line)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.5 }}><Tooth3D /></div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, var(--bg) 10%, transparent 70%)" }} />
      <div style={{ position: "absolute", inset: 0, padding: 56, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 720 }}>
        <span className="chip"><span className="pulse" />{t("hero.eyebrow", lang)}</span>
        <h1 style={{ marginTop: 20 }}>{t("hero.title1", lang)} <span className="accent">{t("hero.title2", lang)}</span></h1>
        <p style={{ marginTop: 18, fontSize: 16, color: "var(--fg-dim)", maxWidth: 520 }}>{t("hero.sub", lang)}</p>
        <div className="row" style={{ marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => setPage("booking")}>{t("hero.primary", lang)}</button>
          <button className="btn" onClick={() => setPage("auth")}>{t("hero.secondary", lang)}</button>
        </div>
      </div>
    </div>
  );
}

function HeroVideo({ lang, setPage }) {
  return (
    <div style={{ position: "relative", borderRadius: 28, overflow: "hidden", border: "1px solid var(--line)", aspectRatio: "16/8", maxHeight: 640, background: "#000" }}>
      {/* fake video as animated rings */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 50%, rgba(76,240,214,0.2), transparent 60%), radial-gradient(circle at 20% 80%, rgba(106,168,255,0.15), transparent 60%), #050a0e" }} />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 800 400">
        {[...Array(10)].map((_, i) => (
          <circle key={i} cx="600" cy="200" r={20 + i*22} fill="none" stroke="rgba(76,240,214,0.12)" strokeDasharray="4 6">
            <animateTransform attributeName="transform" type="rotate" from={i*36 + " 600 200"} to={i*36+360 + " 600 200"} dur={(8+i)+"s"} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <div style={{ position: "absolute", inset: 0, padding: 56, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 640 }}>
        <span className="chip"><Icon name="play" size={10} /> {lang === "zh" ? "影片背景" : "Film background"}</span>
        <h1 style={{ marginTop: 20 }}>{t("hero.title1", lang)} <span className="accent">{t("hero.title2", lang)}</span></h1>
        <p style={{ marginTop: 18, fontSize: 16, color: "var(--fg-dim)", maxWidth: 520 }}>{t("hero.sub", lang)}</p>
        <div className="row" style={{ marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => setPage("booking")}>{t("hero.primary", lang)}</button>
          <button className="btn"><Icon name="play" size={12} /> {lang === "zh" ? "看 90 秒介紹" : "Watch 90s film"}</button>
        </div>
      </div>
    </div>
  );
}

// Flow grid
function FlowGrid({ lang }) {
  const steps = [
    { k: "s1", icon: "scan", t: "10 min" },
    { k: "s2", icon: "cpu", t: "8 min" },
    { k: "s3", icon: "printer", t: "6–12 h" },
    { k: "s4", icon: "implant", t: "22 min" },
    { k: "s5", icon: "shield", t: lang === "zh" ? "終身" : "Lifetime" },
  ];
  return (
    <div className="grid" style={{ gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
      {steps.map((s, i) => (
        <div key={s.k} className="feature">
          <div className="row between">
            <div className="icon"><Icon name={s.icon} size={20} /></div>
            <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>0{i+1}/05</span>
          </div>
          <h3 style={{ marginTop: 4 }}>{t("flow." + s.k + "t", lang)}</h3>
          <p>{t("flow." + s.k + "d", lang)}</p>
          <div style={{ marginTop: "auto", fontFamily: "var(--ff-mono)", fontSize: 12, color: "var(--accent)" }}>~{s.t}</div>
        </div>
      ))}
    </div>
  );
}

function ServiceCard({ icon, tag, t1, d, spec }) {
  return (
    <div className="feature" style={{ minHeight: 240 }}>
      <div className="row between">
        <div className="icon"><Icon name={icon} size={20} /></div>
        <span className="mono" style={{ fontSize: 10.5, color: "var(--fg-mute)", letterSpacing: "0.1em" }}>{tag}</span>
      </div>
      <h3 style={{ marginTop: 6 }}>{t1}</h3>
      <p style={{ marginBottom: 8 }}>{d}</p>
      <div style={{ marginTop: "auto", borderTop: "1px dashed var(--line)", paddingTop: 12, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {spec.map(([k, v]) => (
          <div key={k}>
            <div style={{ fontSize: 10.5, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--ff-mono)" }}>{k}</div>
            <div className="mono" style={{ fontSize: 14, color: "var(--accent)", marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Printer feed (animated mock)
function PrinterFeed({ lang }) {
  const printers = [
    { id: "P-01", model: "Origin · 25µm", job: "GUIDE-V3 · #4421", pct: 78, status: "print" },
    { id: "P-02", model: "Origin · 25µm", job: "ZR-MONO · #4418", pct: 23, status: "print" },
    { id: "P-03", model: "Asiga MAX 2", job: "LAB-PRO ×24",     pct: 100, status: "ready" },
    { id: "P-04", model: "Asiga MAX 2", job: "—",                pct: 0,   status: "queue" },
    { id: "P-05", model: "Form 3B+",    job: "GUIDE-V3 · #4419", pct: 56, status: "print" },
    { id: "P-06", model: "Form 3B+",    job: "ZR-MONO · #4420", pct: 91, status: "print" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
      {printers.map(p => (
        <div key={p.id} style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 12, background: "var(--bg-1)" }}>
          <div className="row between">
            <div className="mono" style={{ fontSize: 12, color: "var(--fg)" }}>{p.id}</div>
            <span className={"pill " + p.status}>{p.status}</span>
          </div>
          <div style={{ fontSize: 11.5, color: "var(--fg-mute)", marginTop: 4, fontFamily: "var(--ff-mono)" }}>{p.model}</div>
          <div style={{ fontSize: 12.5, marginTop: 8 }}>{p.job}</div>
          <div style={{ height: 4, borderRadius: 2, background: "var(--bg-3)", marginTop: 10, overflow: "hidden" }}>
            <div style={{ width: p.pct + "%", height: "100%", background: p.status === "ready" ? "var(--accent)" : "linear-gradient(90deg, var(--accent-2), var(--accent))", transition: "width 1s" }} />
          </div>
          <div className="row between" style={{ marginTop: 6 }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{p.pct}%</span>
            <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>ETA {(100 - p.pct) * 2} min</span>
          </div>
        </div>
      ))}
    </div>
  );
}

window.LandingPage = LandingPage;
