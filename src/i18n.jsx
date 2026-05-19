/* i18n.jsx — bilingual strings (zh-Hant / en) */

const STR = {
  brand: { zh: "3Dteeth", en: "3Dteeth" },
  tagline: { zh: "數位植牙 · 24 小時 3D 列印", en: "Digital Implants · 24h 3D Printing" },

  nav: {
    home: { zh: "首頁", en: "Home" },
    services: { zh: "服務", en: "Services" },
    cases: { zh: "案例", en: "Cases" },
    booking: { zh: "預約", en: "Book" },
    pricing: { zh: "報價", en: "Pricing" },
    dashboard: { zh: "診所後台", en: "Clinic Portal" },
    about: { zh: "關於", en: "About" },
    signin: { zh: "登入", en: "Sign in" },
    signup: { zh: "註冊", en: "Sign up" },
  },

  hero: {
    eyebrow: { zh: "ISO 13485 醫療器材 · 牙科 3D 列印", en: "ISO 13485 · Dental Additive Mfg." },
    title1: { zh: "從口掃到植入", en: "Scan to implant" },
    title2: { zh: "壓縮到 72 小時", en: "in 72 hours" },
    title3: { zh: "由 AI 主導的數位植牙工作流。", en: "AI-driven digital implant workflow." },
    sub: {
      zh: "精準度 ±20µm，材料通過 FDA 與 CE Class IIa 認證。我們服務全台 320 家診所、累積 18,400 顆植牙。",
      en: "±20µm precision, FDA & CE Class IIa-certified resins. Serving 320 clinics, 18,400 implants delivered."
    },
    primary: { zh: "預約諮詢", en: "Book consult" },
    secondary: { zh: "我是診所，立即下單", en: "I'm a clinic — start an order" },
    livefeed: { zh: "印表機運作中", en: "Printers live" },
  },

  stats: {
    precision: { zh: "列印精準度", en: "Print precision" },
    leadTime: { zh: "平均工時", en: "Avg. turnaround" },
    clinics: { zh: "合作診所", en: "Partner clinics" },
    implants: { zh: "累計植牙", en: "Implants placed" },
  },

  flow: {
    title: { zh: "你的植牙全流程", en: "Your implant journey" },
    sub: { zh: "從第一次諮詢到完工，全程 5 步、72 小時內完成主結構。", en: "Five steps, main structure delivered within 72 hours." },
    s1t: { zh: "口腔 3D 數位掃描", en: "Intraoral 3D scan" },
    s1d: { zh: "10 分鐘無感掃描，取代傳統印模。即時上傳至雲端 CAD。", en: "10-min impression-free scan. Streamed straight to cloud CAD." },
    s2t: { zh: "AI 治療計畫", en: "AI treatment plan" },
    s2d: { zh: "演算法在 8 分鐘內生成手術導板與最終假體建議。", en: "Algorithm proposes the surgical guide and final crown in 8 minutes." },
    s3t: { zh: "高精度 3D 列印", en: "High-precision 3D print" },
    s3d: { zh: "雙波長 LCD 樹脂列印，層厚 25µm。每件雷射雕刻批號。", en: "Dual-wavelength LCD resin, 25µm layers. Laser-etched per-part batch ID." },
    s4t: { zh: "微創植入手術", en: "Minimally-invasive surgery" },
    s4d: { zh: "搭配導板，手術時間從 90 分鐘降到 22 分鐘。", en: "With the guide, surgery time drops from 90 to 22 minutes." },
    s5t: { zh: "假體裝戴與追蹤", en: "Restoration & follow-up" },
    s5d: { zh: "終身電子病歷與 5 年保固，App 推播保養提醒。", en: "Lifetime e-record, 5-year warranty, in-app care reminders." },
  },

  cta: {
    headline: { zh: "你的下一顆牙，從掃描到笑容只要 72 小時。", en: "Your next tooth — scan to smile in 72 hours." },
    cta1: { zh: "預約免費諮詢", en: "Book a free consult" },
    cta2: { zh: "成為合作診所", en: "Become a partner clinic" },
  },

  services: {
    title: { zh: "服務 & 技術參數", en: "Services & Tech specs" },
    sub: { zh: "三條產品線、共用同一條製程鏈。", en: "Three product lines, one production chain." },
    impTitle: { zh: "全鋯一體式植牙", en: "Monolithic Zr Implant" },
    impDesc: { zh: "從基台到牙冠以單塊鋯打磨，無黏接面，咬合力測試 1,200N。", en: "Single-block zirconia, no bonded seam, 1,200N bite-test certified." },
    guideTitle: { zh: "手術導板", en: "Surgical Guide" },
    guideDesc: { zh: "Class IIa 生物相容樹脂，誤差 ±50µm，可重複高壓蒸氣消毒。", en: "Class IIa biocompatible resin, ±50µm tolerance, autoclave-safe." },
    modelTitle: { zh: "石膏級工作模", en: "Lab-grade Models" },
    modelDesc: { zh: "兼容 3Shape / Exocad / Medit 開放檔。72 件批量 6 小時完工。", en: "Open import: 3Shape / Exocad / Medit. 72-piece batch in 6 hours." },
  },

  cases: {
    title: { zh: "病例對照", en: "Case studies" },
    sub: { zh: "拖曳中央滑桿觀看治療前後。所有案例皆經病患書面同意。", en: "Drag the slider to compare. All cases used with written patient consent." },
  },

  book: {
    title: { zh: "預約諮詢", en: "Book a consultation" },
    sub: { zh: "選擇日期、診所與聯絡方式。免費首次評估約 30 分鐘。", en: "Pick a date, clinic and contact. First eval is free (~30 min)." },
    date: { zh: "選擇日期", en: "Pick a date" },
    slot: { zh: "可用時段", en: "Available slots" },
    type: { zh: "諮詢類型", en: "Consult type" },
    types: {
      first: { zh: "首次評估", en: "First evaluation" },
      followup: { zh: "回診", en: "Follow-up" },
      remote: { zh: "遠距視訊", en: "Remote video" },
    },
    name: { zh: "姓名", en: "Full name" },
    phone: { zh: "手機", en: "Phone" },
    email: { zh: "Email", en: "Email" },
    notes: { zh: "備註（牙位、過敏、保險等）", en: "Notes (tooth #, allergies, insurance)" },
    confirm: { zh: "確認預約", en: "Confirm booking" },
    summary: { zh: "預約摘要", en: "Booking summary" },
    confirmed: { zh: "預約已送出", en: "Booking confirmed" },
    confirmedSub: { zh: "我們會在 1 小時內以簡訊與你確認。", en: "We'll confirm by SMS within 1 hour." },
  },

  calc: {
    title: { zh: "線上報價計算器", en: "Live pricing calculator" },
    sub: { zh: "選擇項目與數量，即時看到稅前總額。報價含製造、不含手術與診所自費項。", en: "Pick line items and quantities to see the pre-tax total. Manufacturing only — surgery and clinic fees not included." },
    summary: { zh: "報價摘要", en: "Quote summary" },
    subtotal: { zh: "小計", en: "Subtotal" },
    discount: { zh: "量產折扣", en: "Volume discount" },
    rush: { zh: "急件加成", en: "Rush surcharge" },
    total: { zh: "稅前總額", en: "Pre-tax total" },
    download: { zh: "下載 PDF 報價單", en: "Download PDF quote" },
    rushHint: { zh: "勾選急件，48 小時內出貨（+15%）", en: "Rush: ship within 48h (+15%)" },
  },

  dash: {
    overview: { zh: "總覽", en: "Overview" },
    orders: { zh: "訂單追蹤", en: "Orders" },
    upload: { zh: "上傳口掃檔", en: "Upload scan" },
    invoices: { zh: "發票與付款", en: "Invoices" },
    cases: { zh: "病患檔案", en: "Patient cases" },
    settings: { zh: "診所設定", en: "Clinic settings" },
    welcome: { zh: "您好，林醫師", en: "Welcome, Dr. Lin" },
    today: { zh: "今日進度", en: "Today's pipeline" },
    inflight: { zh: "進行中", en: "In flight" },
    queue: { zh: "排隊中", en: "In queue" },
    printing: { zh: "列印中", en: "Printing" },
    ready: { zh: "可取貨", en: "Ready" },
    shipped: { zh: "已出貨", en: "Shipped" },
    done: { zh: "已完成", en: "Done" },
    newOrder: { zh: "新訂單", en: "New order" },
    dropFiles: { zh: "拖曳 .STL / .PLY / .OBJ 檔案到這裡，或", en: "Drop .STL / .PLY / .OBJ files here, or" },
    browse: { zh: "瀏覽電腦", en: "browse files" },
    maxSize: { zh: "最大 200MB / 檔。支援 3Shape、Medit、Exocad、TRIOS 匯出。", en: "Up to 200MB / file. 3Shape, Medit, Exocad, TRIOS exports supported." },
  },

  about: {
    title: { zh: "由臨床、機械、軟體三方共同打造", en: "Built by clinicians, machinists and engineers" },
    sub: { zh: "我們是台灣第一家獲得 FDA QSR 與 ISO 13485 雙認證的牙科 3D 列印實驗室。", en: "Taiwan's first dental 3D printing lab with both FDA QSR and ISO 13485." },
  },

  auth: {
    signinTitle: { zh: "登入 3Dteeth", en: "Sign in to 3Dteeth" },
    signupTitle: { zh: "建立診所帳號", en: "Create clinic account" },
    asPatient: { zh: "我是病患", en: "I'm a patient" },
    asClinic: { zh: "我是診所 / 牙技所", en: "I'm a clinic / lab" },
    email: { zh: "Email", en: "Email" },
    pwd: { zh: "密碼", en: "Password" },
    clinic: { zh: "診所名稱", en: "Clinic name" },
    licence: { zh: "牙醫師執照字號", en: "Dental license #" },
    forgot: { zh: "忘記密碼？", en: "Forgot password?" },
    submit: { zh: "繼續", en: "Continue" },
    sso: { zh: "使用 SSO 登入", en: "Continue with SSO" },
    swap: { zh: "還沒帳號？", en: "No account?" },
    swap2: { zh: "已有帳號？", en: "Have an account?" },
  },

  footer: {
    p: { zh: "新北市林口區文化三路一段 6 號 · service@3dteeth.com.tw · +886 2 8521-0099", en: "6 Wenhua 3rd Rd, Linkou, New Taipei · service@3dteeth.com.tw · +886 2 8521-0099" },
    cer: { zh: "認證", en: "Certifications" },
    co: { zh: "公司", en: "Company" },
    legal: { zh: "法務", en: "Legal" },
  },
};

const t = (key, lang) => {
  const path = key.split(".");
  let cur = STR;
  for (const p of path) cur = cur && cur[p];
  if (!cur) return key;
  return cur[lang] ?? cur.en ?? key;
};

Object.assign(window, { STR, t });
