/* ui.jsx — shared building blocks */

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// LangContext
const LangCtx = React.createContext({ lang: "zh", setLang: () => {} });

// Top nav
function NavBar({ page, setPage, lang, setLang, mode, onToggleMode }) {
  const items = [
    ["home", "nav.home"],
    ["services", "nav.services"],
    ["cases", "nav.cases"],
    ["booking", "nav.booking"],
    ["pricing", "nav.pricing"],
    ["dashboard", "nav.dashboard"],
    ["about", "nav.about"],
  ];
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-brand" onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          <span className="dot" />
          <span>3D<span style={{ color: "var(--accent)" }}>teeth</span></span>
        </div>
        <div className="nav-links">
          {items.map(([k, l]) => (
            <button key={k} className={page === k ? "active" : ""} onClick={() => setPage(k)}>{t(l, lang)}</button>
          ))}
        </div>
        <div className="nav-actions">
          <div className="lang-toggle">
            <button className={lang === "zh" ? "active" : ""} onClick={() => setLang("zh")}>繁中</button>
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
          <button className="btn btn-icon btn-ghost" title="theme" onClick={onToggleMode}>
            <Icon name={mode === "dark" ? "sun" : "moon"} size={16} />
          </button>
          <button className="btn btn-sm hide-sm" onClick={() => setPage("auth")}>{t("nav.signin", lang)}</button>
          <button className="btn btn-sm btn-primary" onClick={() => setPage("booking")}>
            {t("hero.primary", lang)}
            <Icon name="arrow-right" size={14} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Footer({ lang }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="nav-brand" style={{ marginBottom: 14 }}>
              <span className="dot" />
              <span>3D<span style={{ color: "var(--accent)" }}>teeth</span></span>
            </div>
            <p style={{ maxWidth: 360, lineHeight: 1.6 }}>{t("footer.p", lang)}</p>
          </div>
          <div>
            <h4>{t("footer.co", lang)}</h4>
            <ul>
              <li><a>{t("nav.about", lang)}</a></li>
              <li><a>{t("nav.cases", lang)}</a></li>
              <li><a>Newsroom</a></li>
              <li><a>Careers</a></li>
            </ul>
          </div>
          <div>
            <h4>{t("footer.cer", lang)}</h4>
            <ul>
              <li><a>ISO 13485 : 2016</a></li>
              <li><a>FDA QSR 820</a></li>
              <li><a>CE Class IIa</a></li>
              <li><a>TFDA 醫療器材製造</a></li>
            </ul>
          </div>
          <div>
            <h4>{t("footer.legal", lang)}</h4>
            <ul>
              <li><a>Terms of service</a></li>
              <li><a>Privacy policy</a></li>
              <li><a>Patient consent form</a></li>
              <li><a>DPA / HIPAA</a></li>
            </ul>
          </div>
        </div>
        <div className="row between" style={{ borderTop: "1px solid var(--line)", paddingTop: 20, fontSize: 12 }}>
          <span className="mono">© 2026 3DTEETH MFG. CO., LTD. · UI build 2026.05.19</span>
          <span className="mono">VAT 25691043 · 醫療廣告字第 11030245 號</span>
        </div>
      </div>
    </footer>
  );
}

// Counter that ticks up on mount
function Counter({ to, suffix = "", duration = 1200, prefix = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(to * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  const isInt = Number.isInteger(to);
  return <span>{prefix}{isInt ? Math.floor(v).toLocaleString() : v.toFixed(1)}<small>{suffix}</small></span>;
}

// Before/After comparator
function BeforeAfter({ label1 = "BEFORE", label2 = "AFTER", before, after, caption }) {
  const [clip, setClip] = useState(50);
  const dragging = useRef(false);
  const ref = useRef(null);

  const move = (e) => {
    if (!dragging.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    setClip(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  };
  useEffect(() => {
    const up = () => (dragging.current = false);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move);
    return () => {
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchend", up);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
    };
  }, []);
  return (
    <div className="ba" ref={ref}
      style={{ "--clip": clip + "%" }}
      onMouseDown={(e) => { dragging.current = true; move(e); }}
      onTouchStart={(e) => { dragging.current = true; move(e); }}>
      <div className="ba-half before">{before || <DefaultBefore />}</div>
      <div className="ba-half after">{after || <DefaultAfter />}</div>
      <span className="ba-label before">{label1}</span>
      <span className="ba-label after">{label2}</span>
      <div className="ba-handle">
        <div className="knob"><Icon name="chevron-left" size={14} /><Icon name="chevron-right" size={14} /></div>
      </div>
      {caption && <div style={{ position: "absolute", left: 14, bottom: 14, fontSize: 12, color: "rgba(255,255,255,0.7)", fontFamily: "var(--ff-mono)" }}>{caption}</div>}
    </div>
  );
}

// Stylised placeholder mouths — geometric, not realistic
function DefaultBefore() {
  return (
    <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="gum1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7a2e36" />
          <stop offset="1" stopColor="#3a1219" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#gum1)" opacity="0.4" />
      {[0,1,2,3,4,5,6,7].map(i => {
        const x = 30 + i * 45;
        const missing = i === 3 || i === 5;
        return missing
          ? <rect key={i} x={x-2} y="110" width="42" height="48" rx="6" fill="#1a0a10" />
          : <g key={i}>
              <rect x={x} y={100 + Math.random()*8} width="38" height="60" rx="8" fill="#e8d9c2" opacity={0.85 - i*0.03} />
              <rect x={x+4} y={104 + Math.random()*8} width="30" height="20" rx="4" fill="#3a2a1f" opacity="0.25" />
            </g>;
      })}
      <text x="200" y="220" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="JetBrains Mono">[ #14 · #16 missing — bone density 0.82 g/cm³ ]</text>
    </svg>
  );
}
function DefaultAfter() {
  return (
    <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="gum2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1f4a45" />
          <stop offset="1" stopColor="#082722" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#gum2)" opacity="0.5" />
      {[0,1,2,3,4,5,6,7].map(i => {
        const x = 30 + i * 45;
        const replaced = i === 3 || i === 5;
        return <g key={i}>
          <rect x={x} y={100} width="38" height="60" rx="8" fill={replaced ? "#fff" : "#f3ece1"} />
          {replaced && <rect x={x+13} y={156} width="12" height="40" rx="2" fill="#9aa6b8" />}
          {replaced && <circle cx={x+19} cy="98" r="3" fill="#4cf0d6" opacity="0.7" />}
        </g>;
      })}
      <text x="200" y="220" textAnchor="middle" fill="#4cf0d6" fontSize="11" fontFamily="JetBrains Mono">[ MONOLITHIC ZIRCONIA · IMPLANTED 2025/09/14 ]</text>
    </svg>
  );
}

Object.assign(window, { LangCtx, NavBar, Footer, Counter, BeforeAfter });
