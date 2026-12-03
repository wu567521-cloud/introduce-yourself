# Wu｜個人作品集

**Personal Portfolio Website**

這是一個以個人介紹與程式開發成果展示為核心的網站，用於記錄個人學習歷程、GitHub 專案及程式競賽成績。

網站採用原生 HTML、CSS 與 JavaScript 開發，透過可收合式側邊欄（Collapsible Sidebar）進行頁面導覽，讓使用者能依照需求瀏覽不同內容。

---

## 1. Project Overview

### 專案目的

建立個人化的網頁作品集，集中展示個人背景與程式開發經歷。

### 設計理念

- **簡潔導覽**：使用側邊欄分類網站內容。
- **模組化頁面**：不同主題使用獨立內容區塊。
- **互動式介面**：支援側邊欄展開、收合與頁面切換。
- **個人化視覺**：採用米白色與咖啡色作為主要配色。
- **成果展示**：以實際專案與競賽紀錄呈現學習成果。

## 2. Technology Stack

| 技術 | 用途 |
|---|---|
| HTML5 | 網頁結構與內容 |
| CSS3 | 網頁外觀、排版與動畫 |
| JavaScript | 側邊欄互動及頁面切換 |
| Font Awesome 6 | 網頁圖示 |
| Git | 版本控制 |
| GitHub | 原始碼管理 |
| GitHub Pages | 靜態網站部署 |

本專案採用原生前端技術，不依賴大型前端框架。

## 3. Project Structure

```text
introduce-yourself/
│
├── index.html
│   └── 網頁主要結構與內容
│
├── styles.css
│   └── 網頁樣式、配色與版面配置
│
├── scripts.js
│   └── 側邊欄互動與頁面切換
│
└── README.md
    └── 專案技術說明文件
```

## 4. Website Architecture

網站主要分為兩個區域：

### 4.1 Sidebar Navigation

採用可收合式側邊欄設計，提供不同內容頁面的導覽功能。

側邊欄分為三個分類：

**主要選單**
- 首頁
- 個人介紹

**專案與成果**
- GitHub 專案
- 競賽成績

**學習歷程**
- 學習歷程
- 開發中

側邊欄支援展開與收合，收合時保留圖示，以增加主要內容區域的可用空間。

### 4.2 Main Content

右側為主要內容顯示區域。

使用者點選側邊欄項目後，JavaScript 會根據對應的頁面識別碼（Page ID）顯示指定內容，並隱藏其他頁面。

目前規劃的內容頁面如下：

| 頁面 | 主要內容 |
|---|---|
| Home | 個人作品集首頁 |
| About Me | 個人介紹 |
| GitHub Projects | 程式開發專案 |
| Achievements | APCS 與 CPE 成績 |
| Learning Journey | 個人求學歷程 |
| Contact | 開發中頁面 |

## 5. Core Features

### 5.1 Collapsible Sidebar

可收合側邊欄。

主要功能：
- 展開及收合導覽列。
- 收合時保留圖示。
- 透過不同分類管理選單。
- 顯示目前選取的導覽項目。

### 5.2 Dynamic Page Switching

動態頁面切換功能。

透過 JavaScript 的 DOM 操作實現：

- `querySelectorAll()`：取得導覽按鈕與內容頁面。
- `addEventListener()`：監聽使用者點擊事件。
- `classList.toggle()`：切換側邊欄收合狀態。
- `classList.add()` / `remove()`：控制選單啟用狀態。
- `dataset`：取得導覽按鈕對應的頁面資訊。
- `hidden`：控制不同內容頁面的顯示狀態。

### 5.3 Font Awesome Icons

使用 Font Awesome 提供介面圖示，讓導覽選單具有較一致的視覺風格。

目前使用的圖示包括：
- Home
- User
- Trophy
- Graduation Cap
- Screwdriver Wrench

### 5.4 Custom Color Theme

使用 CSS Custom Properties（CSS 自訂屬性）集中管理網站配色。

```css
:root {
    --bg-dark: #faf6f0;
    --bg-sidebar: #dbcab5;
    --bg-card: #ffffff;
    --primary: #5c341a;
    --text-main: #1f140c;
    --text-muted: #5e4d40;
    --border: #b59f88;
}
```

採用米白、淺咖啡與深棕色作為主要配色，建立一致的網站視覺風格。

## 6. Portfolio Contents

### 6.1 GitHub Projects

展示個人參與及開發的程式專案。

**Tetris**

- 類型：個人專案
- 開發語言：Python
- 專案內容：俄羅斯方塊遊戲開發。
- GitHub：https://github.com/wu567521-cloud/Tetris

**LocalGenPhoto**

- 類型：團隊專案
- 專案內容：本地端 AI 圖片生成系統。
- 參與內容：前端介面開發及 API 契約相關工作。
- GitHub：https://github.com/watermelen63/LocalGenPhoto

### 6.2 Programming Achievements

程式競賽與解題紀錄。

| 項目 | 成績 |
|---|---|
| APCS 觀念題 | 4 級分 |
| APCS 實作題 | 2 級分 |
| CPE | 2 題 |

未來將持續補充程式競賽與演算法練習紀錄。

### 6.3 Learning Journey

以時間順序展示個人求學歷程。

目前包含：

1. 建功國小
2. 新光國中
3. 東山高中
4. 亞洲大學

透過不同求學階段的簡短紀錄，呈現個人學習與成長經歷。

## 7. Local Development

本專案為靜態網站，不需要額外架設資料庫或後端伺服器即可執行。

### Clone Repository

```powershell
git clone https://github.com/wu567521-cloud/introduce-yourself.git
```

### Enter Project Directory

```powershell
cd introduce-yourself
```

### Run Website

使用瀏覽器直接開啟 `index.html` 即可查看網站。

請確保 HTML、CSS 與 JavaScript 檔案位於正確位置，且 HTML 引用的檔名與實際檔名一致。

## 8. Deployment

本專案使用 GitHub Pages 作為靜態網站發布平台。

### Deployment Configuration

- Source：Deploy from a branch
- Branch：main
- Folder：/ (root)

### Update Workflow

修改網站程式碼後，使用 Git 更新 Repository：

```powershell
git add .

git commit -m "Update portfolio"

git push origin main
```

GitHub Pages 會依照發布設定更新網站內容。

### Repository

https://github.com/wu567521-cloud/introduce-yourself

### Website

https://wu567521-cloud.github.io/introduce-yourself/

## 9. Future Improvements

未來預計改善以下項目：

- [ ] 優化側邊欄收合動畫。
- [ ] 改善手機與平板的瀏覽體驗。
- [ ] 增加 GitHub 專案封面與詳細介紹。
- [ ] 增加 APCS 成績相關紀錄。
- [ ] 增加 CPE 解題清單與題目連結。
- [ ] 將學習歷程改為時間軸（Timeline）。
- [ ] 完善聯絡方式頁面。
- [ ] 增加網站深色模式（Dark Mode）。

---

## Project Information

**Project Name:** Wu Personal Portfolio

**Author:** Wu

**Project Type:** Personal Website

**Development:** HTML / CSS / JavaScript

**Repository:** wu567521-cloud/introduce-yourself

**Deployment:** GitHub Pages

**License:** 尚未指定
