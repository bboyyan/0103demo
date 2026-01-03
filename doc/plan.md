
# Implementation Plan: LUMIÈRE SPA Website (Astro + React + Framer Motion)

這份計畫旨在將現有的 React 單一檔案 (`doc/code.md`) 重構並遷移至 **Astro** 框架，結合 **React** 元件與 **Framer Motion** 動畫庫，打造高效能且具備頂級視覺體驗的 SPA 官方網站。

## 1. 專案初始化與環境設定 (Project Setup)

### 1.1 初始化 Astro 專案
- [ ] 使用 `npm create astro@latest` 建立新專案。
- [ ] 選擇 "Empty" 模板以保持潔淨。
- [ ] 設定 TypeScript (推薦) 或 JavaScript。

### 1.2 安裝必要依賴
- [ ] 安裝 Astro React 集成: `npx astro add react`
- [ ] 安裝   `npx astro add tailwind`
- [ ] 安裝 Framer Motion: `npm install framer-motion`
- [ ] 安裝 Lucide React: `npm install lucide-react`
- [ ] 安裝其他工具庫 (可選): `clsx`, `tailwind-merge` (用於樣式管理)。

### 1.3 設定全域樣式與 Tailwind
- [ ] 設定 `src/styles/global.css`。
- [ ] 設定 `tailwind.config.mjs`:
    - 定義品牌色彩 (Rose-400, Neutral-900 等)。
    - 定義字體家族 (`Playfair Display`, `Cormorant Garamond`)。
    - 設定容器圓角與陰影變數。
- [ ] 在 `Layout.astro` 或 `global.css` 中引入 Google Fonts。

## 2. 元件拆分與架構設計 (Component Architecture)

將 monolithic `App.js` 拆解為獨立、可重用的 React 元件，並放置於 `src/components` 目錄下。

### 2.1 佈局與基礎元件
- [ ] **`src/layouts/Layout.astro`**:
    - 負責 SEO Meta Tags。
    - 載入全域字體與樣式。
    - 處理最外層背景 (`bg-[#F2F0EB]`) 與容器 (`rounded-[40px]`).
- [ ] **`src/components/ui`**: 存放按鈕、卡片等通用小元件 (可選)。

### 2.2 功能性 React 元件 (使用 Framer Motion 增強)
- [ ] **`Navbar.tsx`**:
    - 處理 Desktop 懸浮選單與 Mobile 漢堡選單。
    - 實作毛玻璃效果 (`backdrop-blur`)。
    - Animation: 選單展開/收合動畫。
- [ ] **`Hero.tsx`**:
    - 主視覺區塊與背景圖。
    - 處理文字進場動畫 (`initial`, `animate`, `transition`)。
    - Desktop 懸浮預約 Bar (作為 Hero 的子元件或獨立元件)。
- [ ] **`Philosophy.tsx`**:
    - "Brand Philosophy" 區塊。
    - 實作 Zig-Zag 佈局與圖片遮罩效果。
    - Animation: 捲動視差或滑入效果 (`whileInView`)。
- [ ] **`Treatments.tsx`**:
    - "Signature Treatment" 區塊。
    - 圓形圖片遮罩與懸浮標籤。
    - Animation: 列表項目逐一浮現。
- [ ] **`Stats.tsx`**:
    - 數據與見證區塊。
    - 實作 Hover 數字變色效果。
    - Animation: 數字滾動或淡入。
- [ ] **`CTA.tsx`**:
    - 底部大型行動呼籲區塊。
    - Animation: 背景視差或內容滑入。
- [ ] **`Footer.tsx`**:
    - 頁尾資訊與社群連結。
- [ ] **`MobileFAB.tsx`**:
    - 手機版底部固定預約按鈕。
    - Animation: 滾動時顯示/隱藏或懸浮效果。

## 3. 頁面組裝 (Page Assembly)

### 3.1 `src/pages/index.astro`
- [ ] 引入 `Layout.astro` 作為外框。
- [ ] 引入上述 React 元件。
- [ ] 設定 Hydration Directive (e.g., `client:load` 或 `client:visible`) 確保互動功能與動畫正常運作。
    - `Navbar`: `client:load` (需要立即互動)。
    - `Hero`, `Philosophy`, `Treatments` 等: `client:visible` (優化效能，視窗捲動到才載入 JS/動畫)。

## 4. 動畫設計細節 (Motion Design)

使用 Framer Motion 替換 CSS Keyframes，提升質感：

- **文字進場**: 使用 `staggerChildren` 讓標題、副標、內文依序滑入。
- **圖片顯現**: 圖片使用 `scale` 微放大或 `opacity` 淡入效果。
- **滾動觸發**: 為所有 Section 加入 `viewport={{ once: true, amount: 0.3 }}` 確保進入視線才播放動畫。
- **互動反饋**: 按鈕 Hover 時的 `scale`, `backgroundColor` 平滑過渡。

## 5. 細節優化與測試 (Refinement)

- [ ] **RWD 檢查**: 確保 Mobile/Desktop 斷點 (md: 768px, lg: 1024px) 顯示正確，特別是 Navbar 與 Grid 佈局。
- [ ] **效能優化**: 檢查圖片載入策略 (Astro `<Image />` 组件使用是加分項，但 React 组件內可能需用 standard `img` tag or optimized assets)。
- [ ] **SEO**: 填寫 Title, Description, Open Graph tags。

## 6. 執行步驟 (Execution Steps)

1. **Setup**: 建立專案結構。
2. **Styles**: 移植 `doc/code.md` 中的顏色與字體設定到 Tailwind config。
3. **Components**: 逐一建立 React 元件 (先求靜態呈現，再加 Motion)。
4. **Integration**: 在 `index.astro` 組合頁面。
5. **Animation**: 加入 Framer Motion 魔法。
6. **Final Polish**: 調整間距、陰影與過渡速度。
