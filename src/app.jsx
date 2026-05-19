/* app.jsx — shell, router, tweaks integration */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mode": "dark",
  "accent": "#4cf0d6",
  "font": "Space Grotesk",
  "radius": 14,
  "heroVariant": "split",
  "language": "zh"
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  "#4cf0d6", // cyan / mint
  "#6aa8ff", // electric blue
  "#a4f06a", // lime green
  "#ff8a5c", // amber
];

const FONT_OPTIONS = ["Space Grotesk", "DM Serif Display", "Manrope"];

function App() {
  const [t_, setTweak] = window.useTweaks(TWEAK_DEFAULTS);
  const [page, setPage] = React.useState("home");
  const [lang, setLang] = React.useState(t_.language || "zh");

  // Apply mode + accent + font + radius live
  React.useEffect(() => {
    document.documentElement.setAttribute("data-mode", t_.mode);
  }, [t_.mode]);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--accent", t_.accent);
    // generate glow color
    document.documentElement.style.setProperty("--accent-glow",
      `0 0 0 1px ${t_.accent}55, 0 8px 40px ${t_.accent}28`);
  }, [t_.accent]);

  React.useEffect(() => {
    const map = {
      "Space Grotesk": "\"Space Grotesk\", \"Noto Sans TC\", ui-sans-serif, system-ui",
      "DM Serif Display": "\"DM Serif Display\", \"Noto Sans TC\", ui-serif, Georgia",
      "Manrope": "\"Manrope\", \"Noto Sans TC\", ui-sans-serif, system-ui",
    };
    document.documentElement.style.setProperty("--ff-display", map[t_.font] || map["Space Grotesk"]);
  }, [t_.font]);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--radius", t_.radius + "px");
    document.documentElement.style.setProperty("--radius-sm", Math.max(4, t_.radius - 6) + "px");
    document.documentElement.style.setProperty("--radius-lg", (t_.radius + 8) + "px");
  }, [t_.radius]);

  // Scroll to top on page change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const onToggleMode = () => setTweak("mode", t_.mode === "dark" ? "light" : "dark");
  const setLangAndStore = (l) => { setLang(l); setTweak("language", l); };

  const hideChrome = page === "dashboard" || page === "auth";

  const PageComp = {
    home: window.LandingPage,
    services: window.ServicesPage,
    cases: window.CasesPage,
    booking: window.BookingPage,
    pricing: window.CalculatorPage,
    dashboard: window.DashboardPage,
    about: window.AboutPage,
    auth: window.AuthPage,
    calculator: window.CalculatorPage,
  }[page] || window.LandingPage;

  return (
    <div className="app">
      {!hideChrome || page === "dashboard" ? <NavBar page={page} setPage={setPage} lang={lang} setLang={setLangAndStore} mode={t_.mode} onToggleMode={onToggleMode} /> : null}

      <main style={{ flex: 1 }}>
        <PageComp lang={lang} setPage={setPage} tweaks={t_} />
      </main>

      {!hideChrome && <Footer lang={lang} />}

      <window.TweaksPanel title="Tweaks">
        <window.TweakSection label={lang === "zh" ? "外觀" : "Appearance"} />
        <window.TweakRadio label={lang === "zh" ? "模式" : "Mode"} value={t_.mode}
          options={[{ label: "Dark", value: "dark" }, { label: "Light", value: "light" }]}
          onChange={(v) => setTweak("mode", v)} />
        <window.TweakColor label={lang === "zh" ? "強調色" : "Accent"} value={t_.accent}
          options={ACCENT_OPTIONS}
          onChange={(v) => setTweak("accent", v)} />
        <window.TweakSelect label={lang === "zh" ? "標題字體" : "Display font"} value={t_.font}
          options={FONT_OPTIONS}
          onChange={(v) => setTweak("font", v)} />
        <window.TweakSlider label={lang === "zh" ? "卡片圓角" : "Card radius"} value={t_.radius} min={0} max={28} step={2} unit="px"
          onChange={(v) => setTweak("radius", v)} />

        <window.TweakSection label={lang === "zh" ? "首頁版型" : "Landing"} />
        <window.TweakRadio label={lang === "zh" ? "Hero 版型" : "Hero variant"} value={t_.heroVariant}
          options={[
            { label: lang === "zh" ? "分欄" : "Split", value: "split" },
            { label: lang === "zh" ? "全幅" : "Full", value: "fullbleed" },
            { label: lang === "zh" ? "影片" : "Video", value: "video" },
          ]}
          onChange={(v) => setTweak("heroVariant", v)} />

        <window.TweakSection label={lang === "zh" ? "頁面" : "Page"} />
        <window.TweakSelect label={lang === "zh" ? "跳轉到" : "Jump to"} value={page}
          options={[
            { label: lang === "zh" ? "首頁" : "Home", value: "home" },
            { label: lang === "zh" ? "服務" : "Services", value: "services" },
            { label: lang === "zh" ? "案例" : "Cases", value: "cases" },
            { label: lang === "zh" ? "預約" : "Booking", value: "booking" },
            { label: lang === "zh" ? "報價" : "Pricing", value: "pricing" },
            { label: lang === "zh" ? "後台" : "Dashboard", value: "dashboard" },
            { label: lang === "zh" ? "關於" : "About", value: "about" },
            { label: lang === "zh" ? "登入" : "Auth", value: "auth" },
          ]}
          onChange={(v) => setPage(v)} />
        <window.TweakRadio label={lang === "zh" ? "語言" : "Language"} value={lang}
          options={[{ label: "繁中", value: "zh" }, { label: "EN", value: "en" }]}
          onChange={(v) => setLangAndStore(v)} />
      </window.TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
