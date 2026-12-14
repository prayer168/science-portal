# 🐻 Science Portal — memory.md

## 2026-12-14 更新｜食蟲植物科學探究中心

「教學網站」透過 data/ai-teaching-articles.js 固定清單加入 🪴 食蟲植物科學探究中心 https://prayer168.github.io/carnivorous-plant-lab/ ，沿用網址去重。保留「科學探究」的 AI-SIM 與四年級照顧手冊，未寫入 Firestore。

## 2026-12-13 更新：六年級單元四

- 新增「單元四｜電磁作用」固定入口，連至 https://prayer168.github.io/blackbear-electromagnetism-lab/ 。在「奇妙的電磁世界」旁顯示，保留原教材，沿用網址去重，不寫入 Firestore。

## 2026-12-12 更新：從好奇心到科學發展

- 「科展」新增「從好奇心到科學發展｜科展精神、態度與研究方法」，網址 https://prayer168.github.io/from-curiosity-to-scientific-development/ ，圖示 🔎。
- 沿用 data/ai-teaching-articles.js 固定清單及既有去重合併，Firestore同步後仍顯示，不直接寫入Firestore。入口腳本快取版本改為20261212-science-fair-workshop。
- 研習教材共41頁（新增封面＋原40頁），含四個活動、20組提示詞及教師備忘。
> 最後更新：2026-11-10　專案：prayer168/science-portal

---

## 2026-12-01 更新：研習入口版本名稱

- 依使用者指定，教學應用兩入口改為「AI教師工作流｜錦湖國小研習學習站第一版」及「AI教師工作流｜電磁鐵與單極馬達 錦湖國小研習學習站第二版」。
- 只修改固定清單名稱及快取版本；兩個網址、分類、圖示與研習內容保持原設定。既有依網址合併機制會替換快取舊名稱，不直接寫入Firestore。

## 2026-12-01 更新：電磁鐵與單極馬達教師研習

- 「教學應用」新增「電磁鐵與單極馬達｜120分鐘教師探究研習」，網址 https://prayer168.github.io/electromagnet-homopolar-motor-workshop/ ，圖示 🧲。
- 沿用 data/ai-teaching-articles.js 的固定入口與合併去重，不寫入Firestore；快取參數改為20261201-electromagnet-workshop。
- 正式入口、技術文件及data-chart已核對，教學應用為31筆，統計清單可見新研習。原AI教師研習入口保留。

## 2026-11-30 更新：AI教師工作流研習學習站

- 在「教學應用」加入 `https://prayer168.github.io/ai-teacher-workflow-workshop/`，名稱「AI教師工作流｜錦湖國小研習學習站」，圖示 🧭。
- 沿用 `data/ai-teaching-articles.js` 固定清單與既有合併去重機制，不寫入Firestore；技術文件及統計頁讀取相同清單。
- 網站區分新版80頁文字導覽與2026-09-24原版80頁簡報，並提供本機保存學習單及互動練習。

## 2026-11-18 更新：太陽系探險家

- 將 `https://prayer168.github.io/solar-system-explorer/` 加入「科學探究」，名稱為「太陽系探險家｜3D 互動太陽系，可比大小、比距離、銀河系縮放、自動導覽」，圖示 🪐。
- 沿用 `data/ai-teaching-articles.js` 固定入口清單，Firestore 同步後仍合併顯示；不直接寫入 Firestore。腳本版本參數改為 `v=20261118-solar-system`。
- 入口卡片格式只有圖示與名稱，沒有縮圖欄位，所以沒有使用太陽系網站的 og 分享圖。

## 2026-11-10 更新：BearFlow 置頂於網站設計

- 固定入口名稱為「BearFlow 影片工作室｜個人專業影片製作工作室。開啟時需要先登入 Vercel 帳號。」網址仍是 `https://bearflow-ai-video-studio.vercel.app/`，圖示 🎬。沒有寫入 Firestore。
- `mergeStaticTeachingArticles()` 把這張卡片插到「網站設計」第一筆。GitHub 手冊、AI 團隊辦公室、網站優化檢核表、雙頻道儀表板仍接在動態教材之後，相對順序不變。
- 「網站維護」「網頁應用」繼續從頁籤移除，`#網站維護`、`#網頁應用` 仍改到 `#網站設計`，`#admin` 不變。

## 2026-11-10 更新：網站維護併入網站設計

- 「網站維護」的教材改掛到「網站設計」。Firestore 與 localStorage 載入時由 `rehomeRetiredCategoryItem()` 改 `cat`，名稱、網址、圖示不變；固定入口「網站優化檢核表」「雙頻道成長與營利儀表板」改在 `staticPortalEntries()` 裡歸類，並排在 GitHub 手冊與 AI 團隊辦公室之後。BearFlow 另見上方置頂更新。
- 「黑熊自然科學工作室」（`https://blackbear-office.vercel.app/`）與「黑熊老師 AI 團隊辦公室」網址相同，只留後者。
- 「網站維護」「網頁應用」從頁籤、類別快取、後台選單移除。網址 `#網站維護`、`#網頁應用` 會改到 `#網站設計`。`#admin` 不變。

## 2026-11-10 更新：黑熊老師 AI 團隊辦公室

- 將 `https://blackbear-office.vercel.app` 加入「網站設計」，名稱為「黑熊老師 AI 團隊辦公室」，圖示 🏢。
- 沿用「網站設計」既有固定入口 `staticPortalEntries()`（與「GitHub 完全實戰手冊」「BearFlow AI Video Studio」相同），經 `mergeStaticTeachingArticles()` 在 localStorage 與 Firestore 載入後合併顯示；新卡片不另寫入 Firestore。
- 此入口不放進 `data/ai-teaching-articles.js`。文章清單產生器只重建該檔，不會移除此卡片；入口腳本的快取參數因此維持 `v=20261021-aisim-github`。
- 網址不加結尾斜線。「網站維護」裡原本由 Firestore 同步進來的「黑熊自然科學工作室」（`https://blackbear-office.vercel.app/`）已在載入時排除，只保留「網站設計」這張新卡片；「網站維護」其餘教材仍在。
- 技術文件站與統計頁只另外解析 `STATIC_SKILL_REPORTS` 與靜態文章清單；這次未改那兩處結構，計數頁仍可載入。統計頁直接讀 Firestore，文件裡的舊列要等下次管理後台存檔才會一併寫掉。

## 2026-10-21 更新：AI-SIM 食蟲植物智慧探究實驗室

- 將 `https://prayer168.github.io/ai-sim-carnivorous-plant-system/` 設為「科學探究」入口，名稱為「AI-SIM × 食蟲植物智慧探究實驗室」，圖示 🪴；此入口連向 AI-SIM GitHub repo 的 Pages 網站。
- 使用 `data/ai-teaching-articles.js` 固定入口清單，Firestore 同步後仍會合併顯示；更新腳本版本參數以刷新入口快取。

## 2026-10-20 更新：AI 科學探究研究證據中心

- 新增至「科學探究」：https://prayer168.github.io/ai-science-evidence-inquiry/，圖示 🔎。
- 沿用既有固定清單 `data/ai-teaching-articles.js` 與合併／去重機制，不直接修改 Firestore。
- 字級切換、分頁案例與全螢幕研習圖卡由教材網站提供；入口僅連結，未變更資料架構。

## 2026-10-20 更新：3D 月相與日月食實驗室

- 將 `https://prayer168.github.io/moon-eclipse-lab-v2/` 加入「科學探究」，名稱為「3D 月相與日月食科學探究實驗室 V2.0」，圖示🌒。
- 沿用 `data/ai-teaching-articles.js` 的固定教材合併機制，不直接寫入 Firestore；文章產生器保留非教學文章分類，後續重建不會刪除本入口。
- 技術文件站與統計頁讀取同一清單，自動計入科學探究數量。


## 2026-10-16 更新：動物王國大亨

- 將 `https://prayer168.github.io/animal-paradise/` 加入「休閒（動動腦）」；圖示為 🐾。
- 沿用 `data/ai-teaching-articles.js` 的固定教材清單與既有 `mergeStaticTeachingArticles()`，Firestore 同步後仍保留此入口；不直接修改 Firestore。
- 既有清單產生器會保留非「教學文章」分類；技術文件與統計頁會讀取同一清單，自動計入。

## 2026-10-02 更新：教學應用研習手冊

- 加入「AI 時代的國小自然科數位教學整合流程」，原檔完整保留於 `articles/teaching-applications/ai-science-teaching-workflow.html`。
- 沿用 `data/ai-teaching-articles.js` 靜態清單，分類為「教學應用」；Firestore 載入後仍會合併顯示，技術文件站也會自動計入。
- 文章產生器保留清單中非「教學文章」的固定入口，避免重建每日文章清單時移除此教材。

## 2026-09-10 更新：教學文章續篇

- 新增 2026-08-29～2026-09-10 共 13 篇「AI 與教學／自然科學教育」每日文章頁，沿用 `articles/ai-teaching/YYYY-MM-DD.html` 版型。
- `data/ai-teaching-articles.js` 保留既有 27 篇並按日期接續新增 13 筆，首頁「教學文章」頁籤維持每篇一列。
- 首頁加入 Facebook／Twitter Open Graph 預覽標記；公開縮圖為 `assets/ai-teaching-2026-08-29-09-10.png`，分享預覽若仍顯示舊圖需在 Facebook Sharing Debugger 重新抓取。

---

## 2026-08-28 更新：教學文章靜態頁

- 從 `AI教學文章_2026-07-05起_可完整取回原文合集.md` 依 `日期：YYYY 年 MM 月 DD 日` 拆出每日文章頁，輸出到 `articles/ai-teaching/YYYY-MM-DD.html`。
- 文章入口清單由 `tools/build_ai_teaching_articles.py` 產生到 `data/ai-teaching-articles.js`，首頁載入後以 `window.AI_TEACHING_ARTICLES` 合併到「教學文章」分類。
- 因 Firestore 會覆蓋教材資料，首頁用 `mergeStaticTeachingArticles()` 在 localStorage 與 Firestore 兩條載入路徑後追加靜態文章；`saveData()` 會先排除這批靜態文章，避免管理後台存檔時把它們寫回 Firestore。

---

## 1. 專案基本資訊

| 項目 | 內容 |
|------|------|
| 網站名稱 | 黑熊老師自然科學數位教材中心 |
| 網站網址 | https://prayer168.github.io/science-portal/ |
| GitHub Repo | https://github.com/prayer168/science-portal |
| 使用手冊 | https://prayer168.github.io/science-portal-manual/ |
| 使用手冊 Repo | https://github.com/prayer168/science-portal-manual |
| 部署方式 | GitHub Pages（單一 `index.html`） |
| 管理員帳號 | prayer168@gmail.com |
| 資料庫 | Firebase Firestore（`portal/v1` 單一文件） |

---

## 2. 技術架構

```
index.html（單檔）
├── CSS：CSS 變數 + 動態注入類別顏色（injectCatStyles）
├── HTML：
│   ├── loginOverlay（Google 登入彈窗）
│   ├── header（黑熊 favicon + 標題 + 📋使用手冊 + ⚙️管理教材）
│   ├── page-wrap（grid: 236px 1fr）
│   │   ├── aside.sidebar（左側目錄，order:-1）
│   │   └── div.main-col
│   │       ├── manage-panel（後台管理面板）
│   │       └── main.content-area（教材卡片區）
│   └── footer（版權聲明）
├── <script type="module">：Firebase Auth + Firestore onSnapshot
└── <script>：頁面邏輯（CRUD、拖曳、音效、tab 切換）
```

**技術棧：**
- 純 HTML + CSS + Vanilla JS（無框架）
- Firebase Authentication（Google Sign-In）
- Firebase Firestore
- localStorage 離線快取
- Web Audio API（hover 滑動音效）
- GitHub Contents API 部署

---

## 3. 目前功能清單

### 前台
- 左側目錄（sticky）+ 右側教材卡片列表
- 分類 Tab 切換（三年級、四年級、五年級、六年級、教學應用、休閒動動腦、AI程式設計、教案命題）
- Hover 效果：反白 + 晃動動畫 + 滑動音效（Web Audio API，需先點擊頁面啟動）
- 右上角「📋 使用手冊」按鈕（綠色）
- 右上角「⚙️ 管理教材」按鈕（藍色，需登入）
- 黑熊 favicon（透明背景 PNG，以 data URI 嵌入）
- footer：設計者資訊 + 版權聲明（© 2026）
- RWD：760px / 640px / 480px / 360px 四段斷點

### 後台（管理員登入後）
- 類別管理（上方）：新增自訂類別、重新命名（✏）、刪除（✕）
- 新增教材表單：類別 + 名稱 + 網址
- 管理列表：按類別排序 + 右側目錄點擊同步篩選
- 拖曳排序：⠿ 把手 mousedown/mousemove/mouseup，同類別內可拖曳
- 批次操作：勾選多筆 → 刪除 / 移動類別
- 重新命名（inline 編輯）
- 移動類別（下拉選單）
- 刪除（確認後執行）
- 匯出資料（JSON 備份，複製到剪貼簿）
- 打包匯出（Markdown / HTML / PDF / Word，管理員專屬，預設隱藏）
- Firestore 同步狀態指示（☁️ 已同步 / ⏳ 儲存中 / ⚠️ 失敗）

---

## 4. 資料模型

```json
// Firestore: portal/v1
{
  "materials": [
    { "cat": "三年級", "name": "打雷示範動畫", "url": "https://...", "icon": "⚡" }
  ],
  "customCats": [
    { "key": "AI程式設計", "emoji": "🤖", "desc": "AI程式設計", "color": "#e17055", "custom": true },
    { "key": "教案命題", "emoji": "📝", "desc": "教案命題", "color": "#e17055", "custom": true }
  ]
}
```

**資料來源優先順序：**
```
Firestore（最優先）> localStorage 快取 > DEFAULT_DATA（備用）
```

---

## 5. MATERIAL_ICON_MAP（強制覆蓋 icon）

每次資料載入後（Firestore 和 localStorage 兩條路徑）都會執行 `applyIconMap()`：

```js
const MATERIAL_ICON_MAP = {
  '加特林射擊場': '🎯', '月相盈虧互動遊戲': '🌙', '月相變化': '🌙',
  '傅科擺': '🌍', '深海水母': '🌊', 'Q版俄羅斯方塊': '🧩',
  'QR Code 生成器': '🔳', '雨量筒水位模擬1': '🌧️', '雨量筒水位模擬2': '🌧️',
  '雨量筒水位模擬3': '🌧️', '虹吸現象大解密': '💧', '植物蒸散作用': '🌫️',
  '植物有哪些妙招': '🪤', '食蟲植物照顧手冊': '🪤', '台灣外來種植物翻牌': '🌿',
  '台灣外來種動物翻牌': '🐾', '溫度與物質變化': '⚗️', '溫度改變對物質體積的影響': '📏',
  '自然知識大冒險': '🗺️', '巨石陣': '🪨', '開心農場': '🌾',
  '教室互動儀表板': '📊', '智慧錄音': '🎙️', '黑熊老師的使用說明書': '📖',
  '熊學堂': '🏫', '教師用語播放站': '🔊', '網站使用手冊': '📋',
  '用 Claude Code Desktop 打造數位互動教材': '🖥️',
  '使用 Claude Code 編寫數位互動教材': '⌨️',
};
function applyIconMap(arr) {
  arr.forEach(d => { if (MATERIAL_ICON_MAP[d.name]) d.icon = MATERIAL_ICON_MAP[d.name]; });
  return arr;
}
```

---

## 6. ⚠️ 重要陷阱（踩過的坑）

### 坑 1：改 DEFAULT_DATA 沒有用
**問題**：修改程式碼裡的 icon、名稱，前台完全看不到變化。
**原因**：Firestore 資料會蓋過 DEFAULT_DATA。
**解法**：新增到 `MATERIAL_ICON_MAP`，並確保 `applyIconMap` 同時掛在 `loadDataLocal()` 和 `_firestoreDataCallback()` 兩個路徑。
**順序**：`applyIconMap` 函式必須在 `loadDataLocal()` 呼叫之前定義。

### 坑 2：教材名稱要完全一致
**問題**：「月相變化」和「月相盈虧互動遊戲」是兩筆不同教材，ICON_MAP 只對其中一個。
**解法**：ICON_MAP 的 key 必須與 Firestore 裡的 `name` 欄位完全相同（包含全形/半形、空格）。

### 坑 3：打包匯出區塊顯示控制
預設 `display:none`，管理員登入/登出時切換：
```js
document.getElementById('export-pack-box').style.display = isAdmin ? 'block' : 'none';
```

### 坑 4：類別重新命名要同步更新教材的 cat 欄位
```js
DATA.forEach(d => { if (d.cat === oldKey) d.cat = newName; });
```

### 坑 5：拖曳排序的 index 計算
```js
const item = DATA[srcDataIdx];
DATA.splice(srcDataIdx, 1);
const adjustedTgt = tgtDataIdx > srcDataIdx ? tgtDataIdx - 1 : tgtDataIdx;
DATA.splice(adjustedTgt, 0, item);
```
splice 後目標 index 若在來源後面要減 1。

### 坑 6：音效需要先有用戶互動
瀏覽器安全規定：AudioContext 必須在用戶點擊後才能初始化。
```js
document.addEventListener('click', () => getCtx(), { once: false });
```

### 坑 7：favicon 用 data URI 嵌入
直接 `href="favicon.png"` 在某些情況會載入失敗，改成 base64 data URI 嵌入 `<link>` 標籤更穩定。

### 坑 8：GitHub Contents API 檔案大小限制
超過約 100KB 需要改用 git push 或分批處理。Token 每次工作階段都需要重新提供。

### 坑 9：sidebar 左右位置
HTML 結構順序：`main-col` 在前，`sidebar` 在後。
要讓目錄顯示在左邊：`grid: 236px 1fr` + `sidebar { order: -1 }`

---

## 7. GitHub 部署流程

因環境無法使用 git CLI，改用 **GitHub Contents API**：

```python
import json, urllib.request, base64

# 1. 取得目前 SHA
sha = json.load(urllib.request.urlopen(
    urllib.request.Request(
        f"https://api.github.com/repos/{user}/{repo}/contents/{path}",
        headers={"Authorization": f"token {token}"}
    )
))['sha']

# 2. 上傳
with open(file, 'rb') as f:
    encoded = base64.b64encode(f.read()).decode()

data = json.dumps({"message": "commit msg", "content": encoded, "sha": sha}).encode()
req = urllib.request.Request(url, data=data, method='PUT')
req.add_header('Authorization', f'token {token}')
req.add_header('Content-Type', 'application/json')
urllib.request.urlopen(req)
```

---

## 8. 教材備份

- 最新備份日期：**2026-05-23**
- 教材總數：**62 筆**（含後來新增的）
- 備份方式：後台「📋 匯出資料」→ 複製 JSON → 貼給 Claude 保存
- 備份檔名：`science_portal_backup_20260523.json`

**類別與數量（2026-05-31）：**

| 類別 | 數量 |
|------|------|
| 三年級 | 9 |
| 四年級 | 16 |
| 五年級 | 7 |
| 六年級 | 5 |
| 教學應用 | 10 |
| 休閒（動動腦） | 19 |
| AI程式設計 | 11 |
| 教案命題 | 1 |

---

## 9. 相關 Repo 一覽

| Repo | 用途 | 網址 |
|------|------|------|
| `science-portal` | 教材中心主站 | https://prayer168.github.io/science-portal/ |
| `science-portal-manual` | 網站使用手冊 | https://prayer168.github.io/science-portal-manual/ |
| `teacher-chen-manual` | 黑熊老師個人使用說明書（簡報） | https://prayer168.github.io/teacher-chen-manual/ |
| `response-web-design-guide` | RWD 技術指南 | https://prayer168.github.io/response-web-design-guide/ |
| `web_site_skill_guide` | AI Agent 同步指南 | — |

---

## 10. 待辦 / 未來方向

- [ ] 確認拖曳排序在 Firestore 實際存檔後順序是否正確
- [ ] 音效在行動裝置的觸控支援
- [ ] 使用手冊同步更新最新功能（拖曳排序、左側目錄）
- [ ] 考慮將 DEFAULT_DATA 完全廢棄，改以 Firestore 為唯一資料來源
