# Call Transcript Dashboard — Adstia Agency Frontend Task

A high-performance, single-page React dashboard built with **TypeScript**, **Tailwind CSS**, and **React Context API** for browsing, searching, filtering, and analyzing call transcript records.

---

## 🚀 Setup Instructions

Follow these exact steps to run the project locally from a clean clone:

### Prerequisites
- Node.js (v18.x or higher)
- npm (v9.x or higher)

### Installation & Local Server
```bash
# 1. Clone the repository
git clone <repository-url>
cd call-transcript-dashboard

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

The application will be accessible locally at `http://localhost:5173` (or the port indicated in your terminal).

### Production Build Verification
To compile TypeScript and test the production build bundle:
```bash
npm run build
npm run preview
```

---

## 🛠️ Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + Vite |
| **Language** | TypeScript (Strict mode enabled) |
| **Styling** | Tailwind CSS + Lucide Icons |
| **State Management** | React Context API + `useReducer` (`DashboardContext`) |
| **URL Parameter Sync** | `useUrlFilters` custom hook (`URLSearchParams`) |
| **Date & Time Formatting** | `date-fns` |

### Codebase Organization (`feeleat-web-portal` Pattern)

```
src/
├── types/                      # Explicit TypeScript interfaces (I-prefixed, NO inline types in components)
│   ├── ICallRecord.ts
│   ├── IFilterState.ts
│   ├── ISummaryStats.ts
│   └── IDashboardContext.ts
├── enums/                      # Enum declarations (Enum-suffixed)
│   ├── CallOutcomeEnum.ts
│   ├── SortFieldEnum.ts
│   └── SortOrderEnum.ts
├── context/                    # Centralized React Context & Reducer state hub
│   ├── DashboardContext.tsx
│   ├── DashboardReducer.ts
│   └── useDashboardContext.ts
├── services/                   # Pure business logic and data fetching layer
│   ├── callService.ts
│   └── filterService.ts
├── hooks/                      # Custom state & URL sync hooks
│   └── useUrlFilters.ts
├── utils/                      # Formatting & regex search highlight helpers
│   ├── formatters.ts
│   └── highlightUtils.ts
├── components/
│   ├── common/                 # Reusable UI controls (AppBadge, AppCard, AppMultiSelect, AppRangeSlider, AppTextHighlight, AppSkeleton)
│   └── dashboard/              # Modular dashboard features (SummaryStrip, FilterBar, CallsTable, PaginationControl, CallDetailDrawer, EmptyState)
├── pages/
│   └── DashboardPage.tsx       # Main page container
├── App.tsx
├── index.css
└── main.tsx
```

---

## 💡 Technical Features

1. **Live Summary Strip**:
   - Live calculations for **Total Calls**, **Average Duration** (mm:ss), **Qualified Lead Conversion Rate**, and **Outcome Breakdown** reflecting the active filter set.
2. **Composable Filters & URL Query Parameters Sync**:
   - Multi-select dropdown for **Agents** and **Outcomes**.
   - **Date Range** timestamp picker (Start / End Date).
   - Dual numeric **Duration Range** slider/input.
   - All filter parameters compile into URL Query Parameters (`?search=...&agents=...&outcomes=...&sortBy=...&page=...`), ensuring filter state survives page refreshes and can be shared.
3. **Free-Text Transcript Search & Term Highlighting**:
   - Case-insensitive free-text search matching transcript text.
   - Matched terms are highlighted with regex term matching in table snippets and inside the full transcript drawer.
4. **Sortable Table & Deliberate Pagination**:
   - Interactive column sorting by Agent, Duration, Timestamp, Outcome, or Sentiment score.
   - Deliberate pagination selector (10, 25, 50 rows per page).
5. **Slide-Over Detail View Drawer**:
   - Clicking any call record row opens a slide-over panel displaying full metadata and complete call transcript.
   - Closing the detail view retains exact scroll position and filter state.
6. **Designed Loading, Empty & Error States**:
   - Custom skeleton loaders during data fetch.
   - High-quality empty state when zero records match filters, with a 1-click filter reset action.

---

## 🧠 Challenges & Solutions

### 1. Bidirectional URL Query Parameter Sync with Complex Multi-Select Filters
- **Challenge**: Syncing multi-select array states (agents, outcomes), date strings, numeric range inputs, and pagination into URL query parameters without causing infinite render loops or unnecessary browser history stack spamming.
- **Solution**: Developed a dedicated `useUrlFilters` hook that utilizes `window.history.replaceState` instead of pushing new entries on every character keystroke. It reads initial parameters once on mount and syncs updates cleanly via React Context's `useEffect`.

### 2. Multi-Word Transcript Search Term Highlighting
- **Challenge**: Highlighting multi-word or multi-token search terms accurately in both truncated table preview snippets and full transcript text without breaking HTML element nodes or regex special character syntax.
- **Solution**: Implemented `highlightTextChunks` in `src/utils/highlightUtils.ts`, which tokenizes search terms, escapes regex characters safely, and returns a structured array of `{ text, isMatch }` chunks rendered via `<AppTextHighlight />`.

---

## 🤖 AI Usage Disclosure

In compliance with the assignment submission guidelines, AI tools were used for scaffolding and refinement during this project:

- **AI Tools Used**: Google Antigravity AI Coding Assistant (Gemini 3.6 Flash).
- **Scaffolding & Architecture**: Scaffolded the Vite + TypeScript setup, generated realistic synthetic data (`calls.json`), and established the `feeleat-web-portal` module layout (`src/types/`, `src/enums/`, `src/context/`).
- **Logic & Component Development**: Formulated pure filter/sort helper utilities (`filterService.ts`), term highlighting logic (`highlightUtils.ts`), and polished Tailwind CSS responsive dashboard components.
- **Debugging & Verification**: Validated TypeScript compilation build outputs and verified URL state persistence behavior.
