/* page-auth.jsx — sign in / sign up */

function AuthPage({ lang, setPage }) {
  const [mode, setMode] = React.useState("signin"); // signin | signup
  const [role, setRole] = React.useState("clinic"); // patient | clinic
  return (
    <div className="page-enter auth">
      <aside className="auth-side">
        <div className="bg-grid" />
        <div className="nav-brand">
          <span className="dot" />
          <span>3D<span style={{ color: "var(--accent)" }}>teeth</span></span>
        </div>
        <div style={{ position: "relative" }}>
          <span className="chip"><span className="pulse" /> {t("hero.eyebrow", lang)}</span>
          <h2 style={{ marginTop: 16, fontSize: 38, textWrap: "balance" }}>{lang === "zh" ? "把實驗室搬到你的診所。" : "We put a printing lab inside your clinic."}</h2>
          <p className="muted" style={{ marginTop: 14, fontSize: 15, maxWidth: 380 }}>{lang === "zh" ? "320 家合作診所共用同一條製程鏈。每天上午 11:00 截單，72 小時內到貨。" : "320 partner clinics on one production chain. Cut-off 11:00am daily, delivered in 72h."}</p>

          {/* mini live counters */}
          <div className="grid grid-3" style={{ marginTop: 36, gap: 22 }}>
            <div className="stat"><div className="num"><Counter to={20} suffix="µm" /></div><div className="lbl">{t("stats.precision", lang)}</div></div>
            <div className="stat"><div className="num"><Counter to={72} suffix="h" /></div><div className="lbl">{t("stats.leadTime", lang)}</div></div>
            <div className="stat"><div className="num"><Counter to={320} suffix="+" /></div><div className="lbl">{t("stats.clinics", lang)}</div></div>
          </div>
        </div>
        <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", letterSpacing: "0.08em", position: "relative" }}>
          ISO 13485 : 2016 · FDA QSR 820 · CE Class IIa · TFDA 製造字 第 005623 號
        </div>
      </aside>

      <div className="auth-form">
        <button className="btn btn-sm btn-ghost" style={{ alignSelf: "flex-start" }} onClick={() => setPage("home")}>
          <Icon name="arrow-left" size={14} /> {lang === "zh" ? "回到首頁" : "Back"}
        </button>
        <h2 style={{ fontSize: 32 }}>{mode === "signin" ? t("auth.signinTitle", lang) : t("auth.signupTitle", lang)}</h2>

        {/* Role switcher */}
        <div className="row gap-sm" style={{ background: "var(--bg-1)", border: "1px solid var(--line)", padding: 4, borderRadius: 12 }}>
          {["patient", "clinic"].map(r => (
            <button key={r}
              onClick={() => setRole(r)}
              className="btn btn-sm"
              style={{
                flex: 1, justifyContent: "center", borderRadius: 8,
                background: role === r ? "var(--accent)" : "transparent",
                color: role === r ? "#001813" : "var(--fg-dim)",
                border: 0,
              }}>
              <Icon name={r === "patient" ? "user" : "users"} size={14} />
              {t(r === "patient" ? "auth.asPatient" : "auth.asClinic", lang)}
            </button>
          ))}
        </div>

        <div className="col">
          {mode === "signup" && role === "clinic" && (
            <>
              <div className="field"><label>{t("auth.clinic", lang)}</label><input className="input" placeholder={lang === "zh" ? "例：林口康橋牙醫診所" : "e.g. Linkou Cambridge Dental"} /></div>
              <div className="field"><label>{t("auth.licence", lang)}</label><input className="input" placeholder="北市衛字 ____" /></div>
            </>
          )}
          {mode === "signup" && role === "patient" && (
            <div className="field"><label>{t("book.name", lang)}</label><input className="input" placeholder={lang === "zh" ? "王小明" : "Your full name"} /></div>
          )}
          <div className="field"><label>{t("auth.email", lang)}</label><input className="input" placeholder="you@email.com" /></div>
          <div className="field">
            <div className="row between"><label>{t("auth.pwd", lang)}</label>
              {mode === "signin" && <a style={{ fontSize: 12, color: "var(--accent)", cursor: "pointer" }}>{t("auth.forgot", lang)}</a>}
            </div>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <button className="btn btn-primary" style={{ justifyContent: "center" }} onClick={() => setPage(role === "clinic" ? "dashboard" : "booking")}>
            {t("auth.submit", lang)} <Icon name="arrow-right" size={14} />
          </button>
          <div className="row" style={{ alignItems: "center", margin: "8px 0", color: "var(--fg-mute)" }}>
            <div style={{ flex: 1, height: 1, background: "var(--line)" }} /><span style={{ fontSize: 11.5, padding: "0 12px", fontFamily: "var(--ff-mono)" }}>OR</span><div style={{ flex: 1, height: 1, background: "var(--line)" }} />
          </div>
          <button className="btn" style={{ justifyContent: "center" }}><Icon name="shield" size={14} /> {t("auth.sso", lang)}</button>
        </div>

        <div style={{ fontSize: 13, color: "var(--fg-dim)" }}>
          {mode === "signin" ? t("auth.swap", lang) : t("auth.swap2", lang)}{" "}
          <a style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
            {mode === "signin" ? t("nav.signup", lang) : t("nav.signin", lang)}
          </a>
        </div>
      </div>
    </div>
  );
}

window.AuthPage = AuthPage;
