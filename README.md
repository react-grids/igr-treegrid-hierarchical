# React Tree Grid & Hierarchical Grid — Fintech Portfolio + Client Dashboard

A production-quality **React fintech sample application** built with [Ignite UI for React](https://www.infragistics.com/products/ignite-ui-react) featuring a **Tree Grid** (recursive portfolio roll-up) alongside a **Hierarchical Grid** (master-detail client drill-down) — both inside a draggable, resizable **Tile Manager** layout with Material Dark theming and **cross-grid filtering**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-blue?style=for-the-badge&logo=github)](https://react-grids.github.io/igr-treegrid-hierarchical/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Ignite UI](https://img.shields.io/badge/Ignite_UI-React-orange?style=flat-square)](https://www.infragistics.com/products/ignite-ui-react)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**[View Live Demo](https://react-grids.github.io/igr-treegrid-hierarchical/)** | [Tree Grid Docs](https://www.infragistics.com/products/ignite-ui-react/react/components/grids/tree-grid/overview) | [Hierarchical Grid Docs](https://www.infragistics.com/products/ignite-ui-react/react/components/grids/hierarchical-grid/overview)

---

![React Tree Grid and Hierarchical Grid Fintech Dashboard](images/app_sample.jpg)

---

## What Does This Sample Demonstrate?

This application places the two most powerful multi-level React grid components **side by side** so you can see exactly how they differ — and how they interact:

| Tile | Component | Data Shape | Interaction |
|------|-----------|-----------|-------------|
| **Left** | `IgrTreeGrid` | Portfolio holdings: Asset Class → Sector → Holding | Click a leaf holding to filter the right grid |
| **Right** | `IgrHierarchicalGrid` | Prime Brokerage: Client → Account → Position | Shows only clients holding the selected symbol |

Selecting **AAPL** in the Tree Grid instantly filters the Hierarchical Grid to show only the 2 clients that hold Apple — with a one-click chip to clear the filter.

---

## React Tree Grid vs. Hierarchical Grid — When to Use Which

The most common question in React grid development is: **"Should I use a Tree Grid or a Hierarchical Grid?"** This sample answers that question definitively by showing both on the same data domain.

### Tree Grid (`IgrTreeGrid`)

A **React Tree Grid** renders recursive parent-child data where **every level shares the same column schema**. Rows are indented in-place, and parent rows can display aggregated roll-ups of their children.

```
Equities ($2.4M)
  ├── Technology ($1.1M)
  │   ├── Apple Inc.     AAPL  $189.23  2,220 shares
  │   ├── Microsoft      MSFT  $412.55    921 shares
  │   └── NVIDIA         NVDA  $878.19    342 shares
  ├── Financials ($800K)
  │   ├── JPMorgan Chase JPM   $198.42  2,267 shares
  │   └── Goldman Sachs  GS    $442.18    791 shares
  └── Healthcare ($500K)
      ├── UnitedHealth   UNH   $512.84    546 shares
      └── Eli Lilly      LLY   $768.31    286 shares
```

**Best for:** Portfolios, org charts, file systems, category trees, bill of materials — any recursive data with a uniform schema.

### Hierarchical Grid (`IgrHierarchicalGrid`)

A **React Hierarchical Grid** renders **parent-child-grandchild** relationships where **each level has its own distinct column schema**. Each child band is a separate nested grid (a "Row Island") with independent columns, sorting, filtering, and selection.

```
Client: HRZN — Horizon Capital Partners
  └── Account: HRZN-001 (Margin, USD, $42.3M cash)
      ├── AAPL  Apple Inc.      42,000 shares  $7.9M
      ├── NVDA  NVIDIA Corp.    18,500 shares  $16.2M
      └── MSFT  Microsoft       22,000 shares  $9.1M
  └── Account: HRZN-002 (Swap, USD, $18.9M cash)
      ├── TSLA  Tesla Inc.      12,400 shares  $3.0M
      └── META  Meta Platforms   6,800 shares  $3.3M
```

**Best for:** Prime brokerage, CRM, e-commerce (customer → order → line item), fund-of-funds — any data where each level is a fundamentally different entity.

### Side-by-Side Comparison

| Feature | Tree Grid | Hierarchical Grid |
|---------|-----------|-------------------|
| **Column schema** | Same columns at every level | Different columns at each level |
| **Data structure** | Recursive (`children[]` array) | Nested distinct entities |
| **Child rendering** | Indented rows in the same grid | Separate nested grid per Row Island |
| **Row Islands** | No | Yes — `IgrRowIsland` per level |
| **Sorting / Filtering** | Shared across all levels | Independent per level |
| **Aggregation** | Parent rows can show roll-ups | Each level aggregates independently |
| **Expand behavior** | Indents child rows in-place | Opens a nested grid inside the row |
| **Ideal row count** | Thousands (with virtualization) | Hundreds of parents, nested children |
| **Column width** | Shared across all levels | Each level has its own widths |

### Decision Flowchart

```
Is every level the same entity type?
  ├── YES → Use Tree Grid (IgrTreeGrid)
  │         Example: all levels are "Category" or "Department"
  └── NO  → Does each level need different columns?
              ├── YES → Use Hierarchical Grid (IgrHierarchicalGrid)
              │         Example: Client → Account → Position
              └── NO  → Use Tree Grid with optional hidden columns
```

---

## Features

### React Tree Grid (Portfolio Holdings)
- **3-level recursive tree**: Asset Class → Sector → Individual Holding
- **13 leaf positions** across Equities, Fixed Income, Alternatives, and Cash
- **`childDataKey="children"`** for automatic parent-child rendering
- **Row selection** — click a leaf holding to cross-filter the Hierarchical Grid
- **Price vs. Avg Cost coloring** — green/red arrows based on cost basis
- **Sortable, filterable columns** with type-aware formatting (currency, percent)
- **Roll-up columns** — Market Value, P&L, Weight, YTD at every level
- **Rich column set** — Price, Shares, Avg Cost, Rating, Region, Target allocation

### React Hierarchical Grid (Prime Brokerage Book)
- **3-level drill-down**: Client → Account → Position with distinct column schemas per level
- **16 institutional clients** with realistic AUM, strategy, risk profile, and status data
- **Row Islands** (`IgrRowIsland`) for independent child grids with their own columns
- **Auto-expand on load** — first client's accounts open automatically
- **Cross-grid filtering** — shows only clients holding the selected symbol from the Tree Grid
- **Filter chip UI** with one-click clear and dynamic client count
- **Conditional cell styling** — P&L up/down arrows, risk profile pills, status badges
- **Custom cell templates** — symbol chips, currency formatting, percent formatting

### Cross-Grid Interaction
- **Symbol-based filtering** — selecting AAPL in the Tree Grid shows only clients holding AAPL
- **Real-time client count** — "3 clients holding AAPL" updates dynamically
- **One-click filter clear** — chip button resets both grids to unfiltered state
- **Bidirectional context** — understand both portfolio allocation AND client exposure at a glance

### Tile Manager Layout
- **Draggable, resizable tiles** powered by `IgrTileManager`
- **Responsive 2-column layout** that fills the viewport
- **Material Dark theme** with consistent design tokens across all components

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Ignite UI for React](https://www.infragistics.com/products/ignite-ui-react) | Tree Grid, Hierarchical Grid, Tile Manager |
| [Vite](https://vite.dev) | Build tooling |
| [GitHub Pages](https://pages.github.com/) | Hosting |

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/react-grids/igr-treegrid-hierarchical.git
cd igr-treegrid-hierarchical

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173/igr-treegrid-hierarchical/](http://localhost:5173/igr-treegrid-hierarchical/) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
igr-treegrid-hierarchical/
├── src/
│   ├── App.tsx          # Main dashboard — Tree Grid + Hierarchical Grid + cross-filtering
│   ├── App.css          # Dark theme styling, grid pills, conditional formatting
│   ├── data.ts          # Portfolio tree data + hierarchical client data + helpers
│   ├── types.ts         # TypeScript types for TreePosition, Client, Account, HierPosition
│   ├── templates.tsx    # Reusable cell templates (P&L, chips, pills, price coloring)
│   ├── main.tsx         # React entry point
│   └── index.css        # Global reset
├── images/
│   └── app_sample.jpg   # Dashboard screenshot
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Pages CI/CD
├── index.html           # Vite HTML entry
├── vite.config.ts       # Vite config with GitHub Pages base path
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

---

## How the Tree Grid Works

### Data Model — Recursive Children

The Tree Grid uses a single recursive type where every node has the same shape. The `children` array creates the hierarchy:

```typescript
type TreePosition = {
  name: string;           // "Equities", "Technology", "Apple Inc."
  symbol?: string;        // only on leaf nodes: "AAPL"
  marketValue: number;
  pnl: number;
  weight: number;         // portfolio weight %
  change: number;         // daily % change
  price?: number;         // leaf only
  shares?: number;        // leaf only
  avgCost?: number;       // leaf only
  ytd?: number;           // YTD return %
  target?: number;        // target allocation %
  rating?: string;        // credit rating
  region?: string;
  children?: TreePosition[];  // recursive child nodes
};
```

### JSX — childDataKey

```tsx
<IgrTreeGrid
  data={portfolio}
  childDataKey="children"
  autoGenerate={false}
  allowFiltering={true}
  rowSelection="single"
  onSelectedRowsChange={onTreeSelection}
>
  <IgrColumn field="name"        header="Holding"      width="230px" />
  <IgrColumn field="symbol"      header="Symbol"       width="90px"  bodyTemplate={symbolTemplate} />
  <IgrColumn field="price"       header="Price"        width="130px" bodyTemplate={priceTemplate} />
  <IgrColumn field="marketValue" header="Market Value" width="140px" />
  <IgrColumn field="pnl"         header="Day P&L"      width="140px" bodyTemplate={pnlTemplate} />
  <IgrColumn field="change"      header="Chg %"        width="100px" bodyTemplate={changeTemplate} />
  <IgrColumn field="weight"      header="Weight"       width="100px" />
  {/* ... more columns */}
</IgrTreeGrid>
```

---

## How the Hierarchical Grid Works

### Data Model — Nested Distinct Entities

Unlike the Tree Grid, the Hierarchical Grid has a **different type at each level**:

```typescript
type Client = {
  code: string;
  name: string;
  strategy: string;
  riskProfile: 'Conservative' | 'Balanced' | 'Aggressive' | 'Hedge';
  aum: number;
  ytdReturn: number;
  pnl: number;
  status: 'Active' | 'Review' | 'Restricted';
  accounts: Account[];   // ← different entity
};

type Account = {
  accountId: string;
  type: 'Margin' | 'Cash' | 'Custody' | 'Swap';
  currency: 'USD' | 'EUR' | 'GBP' | 'JPY';
  cash: number;
  marginUsed: number;
  equity: number;
  pnl: number;
  positions: HierPosition[];  // ← yet another entity
};

type HierPosition = {
  symbol: string;
  instrument: string;
  shares: number;
  price: number;
  avgCost: number;
  marketValue: number;
  pnl: number;
  change: number;
  sector: string;
};
```

### JSX — Row Islands

Each level gets its own `IgrRowIsland` with independent columns:

```tsx
<IgrHierarchicalGrid
  data={filteredClients}
  primaryKey="code"
  autoGenerate={false}
  allowFiltering={true}
>
  {/* Root level: Client */}
  <IgrColumn field="code"     header="Code"     bodyTemplate={symbolTemplate} />
  <IgrColumn field="name"     header="Client"   width="230px" />
  <IgrColumn field="strategy" header="Strategy" width="190px" />
  <IgrColumn field="pnl"      header="Day P&L"  bodyTemplate={pnlTemplate} />

  {/* Child level: Account — completely different columns */}
  <IgrRowIsland childDataKey="accounts" primaryKey="accountId">
    <IgrColumn field="accountId"  header="Account" />
    <IgrColumn field="type"       header="Type" />
    <IgrColumn field="currency"   header="Ccy" />
    <IgrColumn field="cash"       header="Cash" />
    <IgrColumn field="marginUsed" header="Margin Used" />

    {/* Grandchild level: Position — yet another column set */}
    <IgrRowIsland childDataKey="positions" primaryKey="symbol">
      <IgrColumn field="symbol"     header="Symbol" />
      <IgrColumn field="instrument" header="Instrument" />
      <IgrColumn field="sector"     header="Sector" />
      <IgrColumn field="shares"     header="Shares" />
    </IgrRowIsland>
  </IgrRowIsland>
</IgrHierarchicalGrid>
```

---

## Cross-Grid Filtering — How It Works

The key interaction in this sample is **symbol-based cross-filtering** between the two grids:

```tsx
// 1. Tree Grid selection fires when user clicks a leaf holding
const onTreeSelection = (e: CustomEvent) => {
  const selected = e.detail?.[0];
  if (selected?.symbol) setSymbolFilter(selected.symbol);
  else setSymbolFilter(null);
};

// 2. Helper collects all symbols held by a client (across all accounts)
function getClientSymbols(client: Client): Set<string> {
  const symbols = new Set<string>();
  for (const acct of client.accounts) {
    for (const pos of acct.positions) symbols.add(pos.symbol);
  }
  return symbols;
}

// 3. Hierarchical Grid data is filtered reactively
const filteredClients = useMemo(
  () => symbolFilter
    ? clients.filter(c => getClientSymbols(c).has(symbolFilter))
    : clients,
  [symbolFilter]
);
```

This pattern — **selecting in one grid to filter another** — is a common requirement in fintech dashboards. The same approach works for:
- Selecting a sector in a Tree Grid to filter a trade blotter
- Selecting a client in a Hierarchical Grid to filter an order book
- Selecting a risk rating to highlight matching positions

---

## React Grid Best Practices for Fintech Applications

### 1. Choose the Right Grid for Your Data Shape

| Data Shape | Grid Component | Example |
|-----------|----------------|---------|
| Flat rows | `IgrGrid` | Trade blotter, order book, watchlist |
| Recursive same-schema tree | `IgrTreeGrid` | Portfolio by asset class, org chart, categories |
| Parent-child with different schemas | `IgrHierarchicalGrid` | Client → Account → Position, Customer → Order → Line Item |

### 2. Performance with Large Datasets

- **Virtualization** is built-in with Ignite UI grids — smooth 60fps scrolling at 10,000+ rows
- Always set `primaryKey` on every grid and Row Island for efficient change detection
- Generate data once at module level — never create arrays inside `render()` or component body
- Use `useMemo` for derived/filtered data to avoid recalculating on every render

### 3. Cross-Grid Selection Patterns

- Use `rowSelection="single"` with `onSelectedRowsChange` for master-detail filtering
- Store the filter key in React state and derive filtered data with `useMemo`
- Provide a clear/reset mechanism (filter chip with × button) for discoverability
- Show context (e.g., "3 clients holding AAPL") so users understand the filter

### 4. Conditional Cell Formatting

Use `bodyTemplate` to render custom JSX based on cell values:

```tsx
const pnlTemplate = (ctx) => {
  const v = ctx.cell.value ?? 0;
  const cls = v > 0 ? 'pnl-up' : v < 0 ? 'pnl-down' : 'pnl-flat';
  const arrow = v > 0 ? '▲' : v < 0 ? '▼' : '■';
  return <span className={`pnl-cell ${cls}`}>{formatCurrency(v)}</span>;
};

<IgrColumn field="pnl" bodyTemplate={pnlTemplate} />
```

### 5. Theming

- Import the dark Material theme: `igniteui-webcomponents-grids/grids/themes/dark/material.css`
- Use CSS custom properties (`--ig-size`, `--ig-gray-*`) for consistent dark mode
- Set `--ig-size: var(--ig-size-small)` for high-density financial data displays

---

## Common Fintech Grid Scenarios

| Scenario | Grid Type | Why |
|----------|-----------|-----|
| Trade blotter / order book | Data Grid | Flat rows, high volume, real-time updates |
| Portfolio holdings (by asset class) | Tree Grid | Recursive roll-up with shared columns |
| Prime brokerage (client → account → position) | Hierarchical Grid | Each level has different columns |
| Risk matrix / exposure report | Pivot Grid | Cross-tabulation with aggregation |
| Watchlist / market movers | Data Grid | Simple flat list with live cell updates |
| Fund of funds (fund → sub-fund → holding) | Hierarchical Grid | Nested entities with distinct schemas |
| Organizational hierarchy | Tree Grid | Recursive same-type nodes (department → team → person) |
| E-commerce (customer → order → line item) | Hierarchical Grid | Three distinct entity types |

---

## Frequently Asked Questions

### What is the difference between a React Tree Grid and a Hierarchical Grid?

A **Tree Grid** uses a single column schema for all levels and renders children as indented rows in-place. A **Hierarchical Grid** uses separate column schemas (Row Islands) for each level and renders children as nested grids. Use Tree Grid for recursive same-type data (categories, portfolios). Use Hierarchical Grid for parent-child data with different entity types (client → account → position).

### Can I use both grids in the same application?

Yes — this sample demonstrates exactly that. The Tree Grid and Hierarchical Grid are independent components that can coexist on the same page. You can wire them together with React state to create cross-grid interactions like filtering, highlighting, or synchronized scrolling.

### How does cross-grid filtering work?

When a row is selected in one grid, the selection event handler stores a filter key (e.g., a symbol) in React state. The other grid's `data` prop is a `useMemo` that filters the full dataset based on that key. React re-renders only the filtered grid, preserving scroll position and expand state in the source grid.

### How do I deploy a React grid app to GitHub Pages?

Set `base: '/your-repo-name/'` in `vite.config.ts`, add the included GitHub Actions workflow (`.github/workflows/deploy.yml`), enable Pages in your repository settings (Settings → Pages → Source: GitHub Actions), and push to `main`. The workflow runs `npm ci && npm run build` and deploys the `dist/` folder automatically.

### What is the maximum number of rows these grids can handle?

Ignite UI grids use row virtualization out of the box, meaning only visible rows are rendered in the DOM. This allows smooth 60fps scrolling with **100,000+ rows** in a Data Grid. Tree Grids and Hierarchical Grids handle thousands of parent rows with deeply nested children efficiently because child grids are only created when a parent row is expanded.

---

## Related Projects

| Project | Grid Types | Description |
|---------|-----------|-------------|
| [igr-datagrid-hierarchical](https://github.com/react-grids/igr-datagrid-hierarchical) | Hierarchical Grid + Data Grid | Hierarchical Grid (drill-down) vs. flat Data Grid (trade blotter) |
| [igr-datagrid-treegrid](https://github.com/react-grids/igr-datagrid-treegrid) | Tree Grid + Data Grid | Tree Grid (portfolio roll-up) vs. flat Data Grid (trade blotter) |

---

## Deployment

This project deploys automatically to GitHub Pages on every push to `main` via the included GitHub Actions workflow (`.github/workflows/deploy.yml`).

**Live URL:** [https://react-grids.github.io/igr-treegrid-hierarchical/](https://react-grids.github.io/igr-treegrid-hierarchical/)

---

## Keywords

React Tree Grid, React Hierarchical Grid, React Tree Grid vs Hierarchical Grid, React Nested Grid, React Master Detail Grid, React Multi-Level Grid, React Grid Row Islands, React Grid childDataKey, React Fintech Dashboard, React Trading App, React Grid Component, React Grid Cross Filtering, React Grid Selection, React Grid Filtering, React Grid Sorting, React Grid Virtualization, React Tile Manager, Ignite UI for React, React TypeScript Grid, React Financial Grid, React Prime Brokerage, React Portfolio Dashboard, React Grid Cell Templates, React Grid Conditional Formatting, React Grid Dark Theme, React Grid Material Design, React Grid Comparison, React Grid Best Practices, React Grid Tutorial, React Grid Example

---

## License

This sample application is provided under the [MIT License](LICENSE). Ignite UI for React components require a [valid license](https://www.infragistics.com/products/ignite-ui-react/react/components/general-licensing) for production use.
