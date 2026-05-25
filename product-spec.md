# 3Dteeth — 產品規格書 v1.0

> **版本：** v1.0 · 2026-05-25  
> **適用對象：** 產品經理、業務、設計師、工程師、法規人員  
> **機密等級：** 公司內部（Internal Confidential）  
> **聯絡：** tech@3dteeth.com.tw · +886 2 8521-0099

---

## 目錄

1. [產品概述](#1-產品概述)
2. [目標用戶與使用情境](#2-目標用戶與使用情境)
3. [功能清單](#3-功能清單-feature-list)
4. [服務項目與定價](#4-服務項目與定價)
5. [製程流程與 SLA](#5-製程流程與-sla)
6. [技術規格](#6-技術規格)
7. [平台功能規格](#7-平台功能規格)
8. [合規與認證](#8-合規與認證)
9. [支援的語言與地區](#9-支援的語言與地區)
10. [已知限制與開發路線](#10-已知限制與開發路線)

---

## 1. 產品概述

3Dteeth 是台灣首家同時獲得 **FDA QSR 820** 與 **ISO 13485 : 2016** 雙認證的牙科 3D 列印製造服務平台，提供從口腔掃描到植牙完工的端到端數位工作流。

平台服務兩類主要用戶：**病患**（B2C 諮詢預約）與**合作診所 / 牙技所**（B2B 訂單管理與製造委外），以 **72 小時** 完成從口掃到主結構交件的目標交期。

### 核心價值主張

> 精準度 ±20µm、ISO 13485 / FDA 認證材料、AI 輔助治療計畫、72 小時主結構交件。服務全台 320 家合作診所，累積交付 18,400 顆植牙（2019–2026）。

### 核心數據一覽

| 指標 | 數值 | 說明 |
|------|------|------|
| 列印精準度 | `±20 µm` | ISO 4287 量測標準 |
| 平均工時 | `72 小時` | 口掃上傳至主結構完工 |
| 合作診所 | `320+` | 台灣全島，持續成長中 |
| 累計植牙 | `18,400 顆` | 2019 年成立至今（2026） |
| 手術時間縮短 | `90 min → 22 min` | 搭配手術導板，實際測量值 |
| AI 計畫準確率 | `98.4%` | Implant-AI v4.2 信心分數中位數 |

---

## 2. 目標用戶與使用情境

### 2.1 用戶角色 (Personas)

**病患 — 王小明，52 歲**  
需要植牙，擔心療程時間長、費用不透明。希望在線上了解流程、預約諮詢，並追蹤進度。  
關鍵功能：首次諮詢、費用試算、病例參考

**牙科醫師 — 林醫師，診所院長**  
每月委外 20–50 件製造訂單，需要快速上傳口掃、追蹤訂單狀態、下載發票，並希望 API 整合 PMS。  
關鍵功能：B2B 後台、口掃上傳、訂單追蹤

**牙技所技師 — 陳技師**  
批量委外工作模製作，使用 3Shape / Exocad 開放格式，需要快速批次報價與出貨確認。  
關鍵功能：批量訂單、API 整合

**系統管理員 — 3Dteeth 內部**  
管理診所帳號、監控生產排程、維護 Webhook 設定、稽核日誌。  
關鍵功能：Admin 後台、稽核日誌

### 2.2 主要使用情境 (Key Use Cases)

| 情境 | 角色 | 關鍵功能 |
|------|------|---------|
| 線上了解療程，預約首次諮詢 | 病患 | Landing → 流程說明 → 月曆預約 → SMS 確認 |
| 費用試算後下載報價單 | 病患 / 診所 | 線上報價計算器 → PDF 下載 |
| 觀看植牙前後病例 | 病患 | 病例展示 + 拖曳對比滑桿 |
| 上傳口掃檔並建立製造訂單 | 診所 | 拖曳上傳（STL/PLY/OBJ）→ 選品項 → 確認下單 |
| 即時追蹤訂單生產進度 | 診所 | Dashboard 訂單列表 + 狀態時間軸 |
| 下載電子發票 PDF | 診所 | 發票清單 → SAS URL 下載（30 min 有效） |
| PMS 系統接收訂單狀態推播 | 診所 IT | Webhook + HMAC-SHA256 簽章驗證 |

---

## 3. 功能清單 (Feature List)

### 3.1 公開前台 (B2C)

| 功能模組 | 功能說明 | 狀態 |
|---------|---------|------|
| 首頁 Landing | Hero 三款版型（分割 / 全出血 / 影片）、統計數字動態計數器、流程預覽、產品線卡片、即時列印機狀態、病例對比、CTA | ✅ 完成 |
| 服務介紹頁 | 5 步驟互動時間軸、步驟插圖、技術規格卡片（6 項） | ✅ 完成 |
| 病例展示頁 | 前後拖曳對比滑桿 (BeforeAfter)、病患資料匿名顯示 | ✅ 完成 |
| 預約諮詢頁 | 純前端月曆、時段選取、諮詢類型（首次 / 回診 / 遠距）、表單送出 + SMS 確認 | ✅ 完成 |
| 線上報價計算器 | 6 品項 + 數量步進器 + 量產折扣 + 急件加成，即時計算；PDF 報價單下載 | ✅ 完成 |
| 關於我們頁 | 公司簡介、認證徽章、創辦人資訊 | ✅ 完成 |
| 多語系切換 | 繁中 / 英文，所有頁面即時切換，字串集中管理 | ✅ 完成 |
| 深色 / 淺色主題 | CSS variables 驅動，Tweaks 面板即時切換 | ✅ 完成 |

### 3.2 診所 B2B 後台 (Clinic Portal)

| 功能模組 | 功能說明 | 狀態 |
|---------|---------|------|
| 登入 / 註冊 | Email + 密碼、SSO（LINE Login / Microsoft Entra ID），診所帳號與病患帳號分離 | ✅ 完成 |
| 總覽 Dashboard | 今日進度卡（進行中 / 排隊 / 列印中 / 可取貨 / 已出貨），近期訂單快覽 | ✅ 完成 |
| 訂單追蹤 | 訂單列表（狀態篩選 / 日期範圍 / 分頁）、單筆詳情（OrderItems + 進度時間軸） | ✅ 完成 |
| 口掃檔上傳 | Drag & Drop，支援 .STL / .PLY / .OBJ，最大 200MB / 檔，分塊上傳，SHA-256 校驗，Mesh 水密驗證 | ✅ 完成 |
| 病患檔案 | 匿名病患清單（patientCode），關聯訂單與口掃記錄，電子同意書連結 | ✅ 完成 |
| 發票與付款 | 發票列表（已付 / 待付）、PDF Azure SAS URL 下載（30 分鐘有效） | ✅ 完成 |
| 診所設定 | Webhook URL 設定、ApiKey 管理、通知偏好 | ✅ 完成 |
| 3D Viewer（預覽） | 簡化 mesh glTF 預覽（原型：CSS-3D；生產：three.js） | ⚠️ 生產待接 |

---

## 4. 服務項目與定價

### 4.1 產品線

| SKU | 名稱 | 單價（NT$） | 說明 |
|-----|------|------------|------|
| `ZR-MONO` | 全鋯一體式植牙 | 22,000 / 件 | 從基台到牙冠單塊鋯打磨，無黏接面，咬合力 1,200N 認證 |
| `GUIDE-V3` | 手術導板 | 6,500 / 件 | Class IIa 生物相容樹脂，±50µm，可高壓蒸氣消毒（134°C） |
| `LAB-PRO` | 石膏級工作模 | 2,400 / 件 | 開放格式（3Shape/Exocad/Medit），72 件批量 6 小時 |
| `TEMP` | 臨時假牙 | 3,800 / 件 | 光固化樹脂，等待期過渡使用 |
| `BITE` | 咬合板 | 5,200 / 件 | 夜間透明 Nightguard，防止磨牙 |
| `IMP-STR` | 植體（Straumann SLA） | 36,000 / 顆 | Ti-6Al-4V，Ø4.1×10mm，SLA 表面促骨整合 |

### 4.2 定價規則

| 規則 | 條件 | 加減幅 |
|------|------|--------|
| 量產折扣 Tier 1 | 單次小計 ≥ NT$ 50,000 | **−4%** |
| 量產折扣 Tier 2 | 單次小計 ≥ NT$ 100,000 | **−7%** |
| 急件加成 Rush | 勾選急件，48 小時內出貨 | **+15%** |
| 合約客戶 | 每月 20+ 件簽約 | **12–18%** 階梯折扣 |
| 含運費 | 台灣本島 | 已含 |
| 有效期 | 自報價單產出起 | 30 天 |

> **注意：** 以上報價為製造費，不含手術費、診所自費項目。稅額另計（5% 營業稅）。

---

## 5. 製程流程與 SLA

### 5.1 五步驟工作流

**Step 01 — 口腔 3D 數位掃描**  
無感 10 分鐘口內掃描，取代傳統印模。資料即時上傳雲端 CAD。  
- 時間：`~10 min` · 設備：TRIOS 5 POD（16,000 pts/s）· 輸出：OBJ + 紋理

**Step 02 — AI 治療計畫**  
Implant-AI v4.2 在 8 分鐘內生成手術導板與假體建議，信心分數中位數 98.4%，每案由 2 位工程師複核。  
- 時間：`~8 min` · AI 信心：98.4%

**Step 03 — 高精度 3D 列印**  
雙波長 LCD 樹脂列印（385nm + 405nm），層厚 25µm，UV 後固化（60°C · 氮氣環境 20 min）。每件雷射雕刻 QR 批號（90×90µm）。  
- 時間：`6–12 h` · 精度：±20 µm · 材料：ZrO₂ / Resin IIa

**Step 04 — 微創植入手術**  
搭配 GUIDE-V3，手術時間從 90 分鐘降至 22 分鐘，局部麻醉。  
- 時間：`~22 min` · 導板精度：±50 µm

**Step 05 — 假體裝戴與長期追蹤**  
終身電子病歷、5 年假體保固、App 推播保養提醒（D0、W6、M6、Y1、Y5）。  
- 保固：5 年 · 回診：6 / 12 mo

### 5.2 服務等級協議 (SLA)

| 指標 | 標準工期 | 急件工期 |
|------|---------|---------|
| 主結構（ZR-MONO / GUIDE）交件 | 72 小時 | 48 小時（+15%） |
| 工作模（LAB-PRO，批量 72 件） | 6 小時 | — |
| 口掃檔 Mesh 驗證通知 | 30 分鐘內 | 同上 |
| 預約諮詢 SMS 確認 | 1 小時內 | 同上 |
| 平台可用率 | 99.5% / 月（計畫維護除外） | — |

---

## 6. 技術規格

### 6.1 列印設備規格

| 參數 | 規格 | 備註 |
|------|------|------|
| 列印技術 | 雙波長 LCD | 385nm + 405nm，兼容醫療樹脂與牙模樹脂 |
| 層厚 | 25 µm（預設）/ 50 µm（急件） | 最大 100 µm 可選 |
| 建構容積 | 192 × 120 × 200 mm | 單批最多 72 件牙模 |
| 後固化 | UV 405nm · 60°C · 20 min | 氮氣環境，防氧化 |
| 批號雷射雕刻 | QR Code · 90 × 90 µm | 每件可追溯到具體機台 |
| 廠房列印機台數 | 8 台（林口廠） | Origin 25µm × 2、Asiga MAX 2 × 2、Form 3B+ × 2 等 |

### 6.2 支援的口掃格式

| 格式 | 說明 | 相容設備 |
|------|------|---------|
| `.STL` | Standard Tessellation Language | 所有口掃設備 |
| `.PLY` | Polygon File Format，含紋理色彩 | Medit、3Shape |
| `.OBJ` | Wavefront OBJ，含 MTL 材質 | 3Shape、Exocad |

相容設備：3Shape TRIOS、Medit i700、Exocad、TRIOS 5 Pod

### 6.3 技術堆疊

| 層次 | 技術 |
|------|------|
| 前端（原型） | HTML5 · CSS3 · React 18 |
| 前端（生產選項） | Razor / Blazor / React + Web API |
| 後端 | C# · ASP.NET Core 6 或 ASP.NET MVC 5 (.NET Framework 4.8) |
| ORM | Entity Framework（Code-First） |
| 資料庫 | MS SQL Server 2019+ |
| 檔案儲存 | Azure Blob Storage（最大 200MB / 檔，AES-256 加密） |
| 認證 | JWT HS256（1h）+ Refresh Token（httpOnly Cookie） |
| 瀏覽器支援 | Chrome 110+ · Safari 16+ · Edge 110+ · iOS Safari 16+ |

---

## 7. 平台功能規格

### 7.1 頁面與路由

| 路由 | 頁面名稱 | 權限 | 後端（建議） |
|------|---------|------|------------|
| `/` | 首頁 Landing | 公開 | `HomeController.Index` |
| `/services` | 服務介紹 | 公開 | `ServicesController.Index` |
| `/cases` | 病例展示 | 公開 | `CasesController.Index, Detail/{id}` |
| `/booking` | 預約諮詢 | 公開 · CSRF | `BookingController.Create [POST]` |
| `/pricing` | 線上報價 | 公開 | `PricingController.Quote [POST]` |
| `/dashboard` | 診所 B2B 後台 | Clinic role · JWT | `Area=Clinic` |
| `/about` | 關於我們 | 公開 | `HomeController.About` |
| `/auth` | 登入 / 註冊 | 公開 | `AccountController.Login/Register` |

### 7.2 API 端點摘要

> 前綴統一 `/api/v1/...`，回應格式 `application/json; charset=utf-8`，錯誤遵循 RFC 7807 problem+json。

| Method | 路徑 | 說明 | 權限 |
|--------|------|------|------|
| `POST` | `/api/v1/bookings` | 建立預約（需 reCAPTCHA） | 公開 |
| `POST` | `/api/v1/pricing/quote` | 線上報價試算（不寫入 DB） | 公開 |
| `GET` | `/api/v1/clinic/orders` | 列出本診所訂單，支援篩選 / 分頁 | JWT |
| `GET` | `/api/v1/clinic/orders/{code}` | 單筆訂單詳情，含 items + 時間軸 | JWT |
| `POST` | `/api/v1/clinic/orders` | 建立製造訂單 | JWT |
| `POST` | `/api/v1/clinic/scans` | 分塊上傳口掃檔（multipart，chunk ≤ 8MB） | JWT · multipart |
| `GET` | `/api/v1/clinic/scans/{id}/preview` | 取簡化 mesh glTF 預覽 | JWT |
| `GET` | `/api/v1/clinic/invoices` | 發票列表，含 PDF SAS URL | JWT |
| `POST` | `/api/v1/auth/login` | Email + password → JWT (1h) + refresh token | 公開 |

### 7.3 Webhook 事件

以 `POST` 推送至診所設定的 Webhook URL，`X-3DT-Signature` header 含 HMAC-SHA256 簽章。

| 事件名稱 | 觸發時機 | 主要 Payload 欄位 |
|---------|---------|----------------|
| `order.created` | 訂單成立 | `order.code`, `order.total` |
| `order.printing` | 進入列印排程 | `order.code`, `printerId`, `etaAt` |
| `order.ready` | 列印完成，待出貨 | `order.code` |
| `order.shipped` | 已出貨 | `order.code`, `trackingNo`, `carrier` |
| `scan.validated` | 口掃檔驗證通過 / 失敗 | `scan.id`, `status`, `errors[]` |

---

## 8. 合規與認證

### 製造認證

- **ISO 13485 : 2016** — 醫療器材品質管理系統
- **FDA QSR 820** — 美國食品藥物管理局品質系統規定
- **TFDA 製造字 第 005623 號** — 台灣衛福部食藥署
- **CE Class IIa** — 歐盟醫療器材認證（手術導板 / 樹脂）

### 資訊安全與隱私

- **HIPAA** — 美國健康資訊保護法
- **個人資料保護法** — 台灣
- 口掃檔 AES-256 at-rest 加密，KMS 金鑰管理
- PII 存入 Vault，DB 僅存 `patientCode`（匿名化）
- 稽核日誌保留 **7 年**（記錄 actor + IP + time）

### 傳輸與存取安全

- CSRF：POST 端點 antiforgery token
- Blob URI 使用 SAS / Pre-signed URL（有效 ≤ 30 min）
- Rate limit：公開 booking 5 req / min / IP；登入 10 req / 5 min
- Webhook 簽章：HMAC-SHA256
- JWT HS256，存取 token 1h，refresh token httpOnly Cookie

### 上傳檔案驗證

- 伺服器端驗證副檔名 + magic number
- 拒絕 macro-enabled / 可執行格式
- Mesh 水密（manifold）驗證
- SHA-256 完整性校驗
- 單檔最大 200 MB，分塊 ≤ 8 MB

---

## 9. 支援的語言與地區

| 語言 | 代碼 | 狀態 | 說明 |
|------|------|------|------|
| 繁體中文 | `zh-Hant` | ✅ 主要語言 | 所有頁面完整支援 |
| 英文 | `en-US` | ✅ 完整 | 所有頁面完整支援 |
| 簡體中文 | `zh-Hans` | 🔜 規劃中 | 海外診所擴張需求 |
| 日文 | `ja-JP` | 🔜 規劃中 | 日本市場評估中 |

所有字串集中管理於 `src/i18n.jsx`，頁面無硬寫文字，可即時切換語言。

---

## 10. 已知限制與開發路線

### 10.1 目前已知限制

| 項目 | 現況 | 建議方向 |
|------|------|---------|
| 3D Viewer | 原型使用 CSS 3D 動畫 | 生產導入 three.js + 後端以 `meshoptimizer` 簡化至 50k 三角形，KTX2 紋理傳輸 |
| 時區處理 | 台北 (UTC+8) 統一處理 | 海外擴張時引入用戶時區；後端 UTC 存儲，前端轉換 |
| 支付串接 | PDF 報價單下載為 mock | 對接綠界 / NewebPay（台灣）；海外視需求評估 Stripe |
| SSO | UI 已規劃，未完整實作 | 優先 LINE Login（C 端）+ Microsoft Entra ID（診所 / 醫院） |
| 預約可用時段 | 月曆為純前端 mock | 生產應接 `GET /api/v1/availability?month=`，依診所排班 |

### 10.2 產品路線圖（規劃中）

| 功能 | 預計時程 | 說明 |
|------|---------|------|
| three.js 真實 3D Viewer | 2026 Q3 | 生產環境取代 CSS 3D，支援 GLB 旋轉 / 量測 |
| LINE Login SSO | 2026 Q3 | 病患端優先 |
| Microsoft Entra ID SSO | 2026 Q3 | 診所 / 醫院 IT 整合 |
| 綠界金流串接 | 2026 Q3 | 線上報價轉訂單直接付款 |
| 行動 App（iOS / Android） | 2026 Q4 | 病患追蹤、保養提醒推播 |
| 簡體中文 / 日文 | 2026 Q4 | 海外市場評估 |
| AI 診斷圖像報告 | 2027 Q1 | X 光 AI 分析，整合病歷系統 |

---

**工程交付文件：** 詳細資料模型、API 請求/回應格式、設計 token、元件規格，請參閱 `handoff.html`。

**聯絡：** tech@3dteeth.com.tw · service@3dteeth.com.tw · +886 2 8521-0099  
**地址：** 新北市林口區文化三路一段 6 號

---

*3Dteeth 產品規格書 v1.0 · 2026-05-25 · TFDA 製造字 第 005623 號 · ISO 13485 : 2016 · FDA QSR 820*
