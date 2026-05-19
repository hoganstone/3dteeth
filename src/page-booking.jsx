/* page-booking.jsx — calendar + slots + form */

function BookingPage({ lang, setPage }) {
  const now = new Date();
  const [month, setMonth] = React.useState({ y: 2026, m: 5 }); // June 2026 (0-indexed -> 5)
  const [dateSel, setDateSel] = React.useState(12);
  const [slot, setSlot] = React.useState("10:30");
  const [type, setType] = React.useState("first");
  const [form, setForm] = React.useState({ name: "", phone: "", email: "", notes: "", clinic: lang==="zh" ? "林口總院" : "Linkou HQ", agree: true });
  const [done, setDone] = React.useState(false);

  const slots = [
    ["09:00", true], ["09:30", true], ["10:00", false], ["10:30", true],
    ["11:00", true], ["13:30", true], ["14:00", true], ["14:30", false],
    ["15:00", true], ["15:30", true], ["16:00", true], ["16:30", true],
  ];

  if (done) {
    return (
      <div className="page-enter">
        <section>
          <div className="container" style={{ maxWidth: 640, textAlign: "center" }}>
            <div className="card pad" style={{ padding: 48 }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "color-mix(in oklab, var(--accent) 18%, transparent)", color: "var(--accent)", display: "inline-flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                <Icon name="check" size={32} stroke={2.5} />
              </div>
              <h2>{t("book.confirmed", lang)}</h2>
              <p className="muted" style={{ marginTop: 10 }}>{t("book.confirmedSub", lang)}</p>
              <div style={{ marginTop: 24, textAlign: "left", border: "1px solid var(--line)", borderRadius: 12, padding: 20, background: "var(--bg-1)" }}>
                <div className="kv"><span>{lang === "zh" ? "預約編號" : "Reference"}</span><b className="mono">3DT-{Math.floor(Math.random()*900000+100000)}</b></div>
                <div className="kv"><span>{lang === "zh" ? "日期" : "Date"}</span><b>2026 / 06 / {dateSel} · {slot}</b></div>
                <div className="kv"><span>{lang === "zh" ? "診所" : "Clinic"}</span><b>{form.clinic}</b></div>
                <div className="kv"><span>{lang === "zh" ? "類型" : "Type"}</span><b>{t("book.types." + type, lang)}</b></div>
                <div className="kv"><span>{lang === "zh" ? "聯絡人" : "Contact"}</span><b>{form.name || "—"}</b></div>
              </div>
              <div className="row" style={{ justifyContent: "center", marginTop: 22 }}>
                <button className="btn" onClick={() => setDone(false)}>{lang === "zh" ? "修改" : "Modify"}</button>
                <button className="btn btn-primary" onClick={() => setPage("home")}>{lang === "zh" ? "回到首頁" : "Back to home"}</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section>
        <div className="container">
          <div className="eyebrow">// {lang === "zh" ? "預約系統" : "Booking"}</div>
          <h1 style={{ marginTop: 10, fontSize: "clamp(36px, 4vw, 56px)" }}>{t("book.title", lang)}</h1>
          <p className="muted" style={{ marginTop: 12, maxWidth: 620 }}>{t("book.sub", lang)}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28, marginTop: 32 }}>
            <div className="card pad">
              <h3 style={{ marginBottom: 16 }}>{t("book.date", lang)}</h3>
              <div className="cal">
                <div className="cal-month">
                  <div className="cal-head">
                    <button className="btn btn-icon btn-ghost" onClick={() => setMonth(m => ({ ...m, m: m.m - 1 < 0 ? 11 : m.m - 1, y: m.m - 1 < 0 ? m.y - 1 : m.y }))}><Icon name="chevron-left" size={16} /></button>
                    <div style={{ fontFamily: "var(--ff-display)", fontSize: 18, fontWeight: 600 }}>
                      {monthLabel(month, lang)}
                    </div>
                    <button className="btn btn-icon btn-ghost" onClick={() => setMonth(m => ({ ...m, m: (m.m + 1) % 12, y: m.m + 1 > 11 ? m.y + 1 : m.y }))}><Icon name="chevron-right" size={16} /></button>
                  </div>
                  <div className="cal-grid">
                    {(lang === "zh" ? ["日","一","二","三","四","五","六"] : ["S","M","T","W","T","F","S"]).map((d, i) => (
                      <div key={i} className="dow">{d}</div>
                    ))}
                    {buildMonth(month.y, month.m).map((d, i) => {
                      if (!d) return <div key={i} className="day empty" />;
                      const has = [3,5,8,9,10,12,15,17,18,19,22,24,25,26].includes(d);
                      const disabled = [1,2,6,7,13,14,20,21,27,28].includes(d) && !has;
                      const sel = dateSel === d;
                      return (
                        <div key={i}
                          className={"day " + (sel ? "selected " : "") + (has ? "has " : disabled ? "disabled " : "")}
                          onClick={() => has && setDateSel(d)}>{d}</div>
                      );
                    })}
                  </div>
                  <div className="row gap-sm" style={{ marginTop: 16, fontSize: 11.5, color: "var(--fg-mute)" }}>
                    <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} /> {lang === "zh" ? "可預約" : "Available"}</span>
                    <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--fg-mute)", opacity: 0.4 }} /> {lang === "zh" ? "已額滿" : "Full"}</span>
                  </div>
                </div>
                <div className="cal-slots">
                  <h4>{t("book.slot", lang)}</h4>
                  {slots.map(([s, ok]) => (
                    <div key={s} className={"slot " + (slot === s ? "active " : "") + (!ok ? "full" : "")} onClick={() => ok && setSlot(s)}>
                      <span className="mono">{s}</span>
                      {ok ? (slot === s ? <Icon name="check" size={14} color="var(--accent)" /> : <span className="mono" style={{ fontSize: 11 }}>30 min</span>) : <span className="mono" style={{ fontSize: 11 }}>FULL</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Type selector */}
              <div style={{ marginTop: 28 }}>
                <h3 style={{ marginBottom: 12 }}>{t("book.type", lang)}</h3>
                <div className="row gap-sm" style={{ flexWrap: "wrap" }}>
                  {["first","followup","remote"].map(k => (
                    <button key={k} className={"btn" + (type === k ? " btn-primary" : "")} onClick={() => setType(k)}>
                      <Icon name={k==="first" ? "user" : k==="followup" ? "clock" : "wave"} size={14} /> {t("book.types." + k, lang)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: form summary */}
            <div className="col">
              <div className="card pad">
                <h3 style={{ marginBottom: 14 }}>{t("book.summary", lang)}</h3>
                <div className="kv"><span>{lang === "zh" ? "日期" : "Date"}</span><b className="mono">2026/06/{String(dateSel).padStart(2,"0")} · {slot}</b></div>
                <div className="kv"><span>{lang === "zh" ? "類型" : "Type"}</span><b>{t("book.types." + type, lang)}</b></div>
                <div className="kv"><span>{lang === "zh" ? "預估時長" : "Duration"}</span><b>30 min</b></div>
                <div className="kv"><span>{lang === "zh" ? "費用" : "Fee"}</span><b style={{ color: "var(--accent)" }}>{lang === "zh" ? "免費" : "FREE"}</b></div>
              </div>

              <div className="card pad">
                <div className="grid" style={{ gap: 14 }}>
                  <div className="field">
                    <label>{t("book.name", lang)}</label>
                    <input className="input" placeholder={lang === "zh" ? "王小明" : "Your full name"} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="grid grid-2" style={{ gap: 12 }}>
                    <div className="field">
                      <label>{t("book.phone", lang)}</label>
                      <input className="input" placeholder="0912 345 678" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    <div className="field">
                      <label>{t("book.email", lang)}</label>
                      <input className="input" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>
                  <div className="field">
                    <label>{lang === "zh" ? "診所地點" : "Clinic location"}</label>
                    <select className="select" value={form.clinic} onChange={e => setForm({ ...form, clinic: e.target.value })}>
                      <option>{lang === "zh" ? "林口總院" : "Linkou HQ"}</option>
                      <option>{lang === "zh" ? "台北信義門市" : "Taipei Xinyi clinic"}</option>
                      <option>{lang === "zh" ? "新竹園區門市" : "Hsinchu Science Park clinic"}</option>
                      <option>{lang === "zh" ? "台中七期" : "Taichung Qiqi clinic"}</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>{t("book.notes", lang)}</label>
                    <textarea className="textarea" placeholder={lang === "zh" ? "例：上顎右側臼齒缺牙、麻藥過敏" : "e.g. Upper-right molar missing, anesthetic allergy"} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
                  </div>
                  <label className="checkbox"><input type="checkbox" checked={form.agree} onChange={e => setForm({ ...form, agree: e.target.checked })} /> {lang === "zh" ? "我同意 3Dteeth 隱私政策與診療同意書。" : "I agree to 3Dteeth's privacy policy & consent form."}</label>
                  <button className="btn btn-primary" style={{ justifyContent: "center" }} disabled={!form.agree} onClick={() => setDone(true)}>
                    {t("book.confirm", lang)} <Icon name="arrow-right" size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function buildMonth(y, m) {
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const out = [];
  for (let i = 0; i < first; i++) out.push(null);
  for (let d = 1; d <= days; d++) out.push(d);
  while (out.length % 7 !== 0) out.push(null);
  return out;
}
function monthLabel(m, lang) {
  const names = lang === "zh"
    ? ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"]
    : ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return lang === "zh" ? `${m.y} 年 ${names[m.m]}` : `${names[m.m]} ${m.y}`;
}

window.BookingPage = BookingPage;
