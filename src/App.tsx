// ---------------------------------------------------------------------------
// App.tsx — Combined Tree Grid + Hierarchical Grid Dashboard
//
// Two grids side-by-side in a Tile Manager layout:
//
//   LEFT  — IgrTreeGrid  (Portfolio Holdings by Asset Class)
//           Uses childDataKey for nested tree: Asset Class → Sector → Holding
//
//   RIGHT — IgrHierarchicalGrid  (Client → Account → Position)
//           Uses IgrRowIsland for each child level so every level gets its
//           own column schema.
//
// Interaction: selecting a leaf holding (symbol) in the Tree Grid cross-filters
// the Hierarchical Grid to show only clients who hold that symbol.
//
// Data & types live in ./data.ts and ./types.ts.
// Cell templates (P&L arrows, pills, chips) live in ./templates.tsx.
// ---------------------------------------------------------------------------

import { useCallback, useRef, useMemo, useState } from 'react';
import {
  IgrHierarchicalGrid,
  IgrTreeGrid,
  IgrRowIsland,
  IgrColumn,
} from 'igniteui-react-grids';
import { IgrTileManager, IgrTile } from 'igniteui-react';

// Ignite UI dark Material theme
import 'igniteui-webcomponents/themes/dark/material.css';
import 'igniteui-webcomponents-grids/grids/themes/dark/material.css';

import { portfolio, clients, getClientSymbols } from './data';
import {
  pnlTemplate,
  changeTemplate,
  symbolTemplate,
  statusTemplate,
  riskTemplate,
  priceTemplate,
} from './templates';
import './App.css';

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function App() {
  // ── Cross-grid filtering state ──────────────────────────────────────────
  // When a leaf position is selected in the Tree Grid, we store its symbol
  // so the Hierarchical Grid filters to only clients holding that symbol.
  const [symbolFilter, setSymbolFilter] = useState<string | null>(null);

  const filteredClients = useMemo(
    () =>
      symbolFilter
        ? clients.filter((c) => getClientSymbols(c).has(symbolFilter))
        : clients,
    [symbolFilter]
  );

  const clientCount = filteredClients.length;

  // ── Auto-expand first client on mount ───────────────────────────────────
  const expanded = useRef(false);
  const hierGridRef = useCallback((ref: any) => {
    if (!ref || expanded.current) return;
    expanded.current = true;
    const grid = ref as any;

    const tryExpand = () => {
      try {
        const firstClient = filteredClients[0];
        if (!firstClient) return;
        grid.toggleRow(firstClient.code);

        setTimeout(() => {
          const accountGrids = grid.getChildGrids?.() ?? [];
          const accounts = firstClient.accounts;
          for (const accountGrid of accountGrids) {
            for (const acct of accounts) {
              try { accountGrid.toggleRow(acct.accountId); } catch { /* skip */ }
            }
          }
        }, 500);
      } catch {
        setTimeout(tryExpand, 200);
      }
    };
    setTimeout(tryExpand, 500);
  }, [filteredClients]);

  // ── Tree Grid selection handler ─────────────────────────────────────────
  const onTreeSelection = (e: CustomEvent<any>) => {
    const rows: any[] = e.detail || [];
    const selected = rows[0];
    if (selected?.symbol) setSymbolFilter(selected.symbol);
    else setSymbolFilter(null);
  };

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div className="app">
      <header className="header">
        <h1>Acme Prime — Portfolio & Client Relationship Dashboard</h1>
        <p className="subtitle">
          Ignite UI for React · <strong>Tile Manager</strong> · <strong>Tree Grid</strong> + <strong>Hierarchical Grid</strong> · Material Dark
        </p>
      </header>

      {/* ── Tile Manager: 2-column, full-viewport layout ─────────────── */}
      <IgrTileManager className="tile-mgr" columnCount={2}>

        {/* ============================================================
            LEFT TILE — Tree Grid (Portfolio Holdings by Asset Class)

            Tree structure via childDataKey="children":
              Root:  Asset Class  (Equities, Fixed Income, Alternatives, Cash)
              Mid:   Sector       (Technology, Financials, Healthcare ...)
              Leaf:  Holding      (AAPL, MSFT, NVDA ...)
            ============================================================ */}
        <IgrTile colSpan={1} rowSpan={1}>
          <div className="tile-body">
            <div className="card-header">
              <h2>Holdings by Asset Class</h2>
              <span className="tag tree">Tree Grid · roll-up</span>
            </div>
            <p className="hint">Click a leaf position to filter clients who hold that symbol →</p>

            <div className="grid-wrap">
              <IgrTreeGrid
                data={portfolio}
                childDataKey="children"
                autoGenerate={false}
                allowFiltering={true}
                rowSelection="single"
                onSelectedRowsChange={onTreeSelection as any}
                height="100%"
                width="100%"
              >
                <IgrColumn field="name"        header="Holding"      dataType="string"   sortable={true} width="230px" resizable={true} />
                <IgrColumn field="symbol"      header="Symbol"       dataType="string"   sortable={true} width="90px"  bodyTemplate={symbolTemplate as any} />
                <IgrColumn field="price"       header="Price"        dataType="currency" sortable={true} width="130px" bodyTemplate={priceTemplate as any} />
                <IgrColumn field="shares"      header="Shares"       dataType="number"   sortable={true} width="110px" />
                <IgrColumn field="avgCost"     header="Avg Cost"     dataType="currency" sortable={true} width="110px" />
                <IgrColumn field="marketValue" header="Market Value" dataType="currency" sortable={true} width="140px" />
                <IgrColumn field="pnl"         header="Day P&L"      dataType="currency" sortable={true} width="140px" bodyTemplate={pnlTemplate as any} />
                <IgrColumn field="change"      header="Chg %"        dataType="number"   sortable={true} width="100px" bodyTemplate={changeTemplate as any} />
                <IgrColumn field="ytd"         header="YTD %"        dataType="number"   sortable={true} width="100px" bodyTemplate={changeTemplate as any} />
                <IgrColumn field="weight"      header="Weight"       dataType="percent"  sortable={true} width="100px" />
                <IgrColumn field="target"      header="Target"       dataType="percent"  sortable={true} width="100px" />
                <IgrColumn field="rating"      header="Rating"       dataType="string"   sortable={true} width="90px" />
                <IgrColumn field="region"      header="Region"       dataType="string"   sortable={true} width="110px" resizable={true} />
              </IgrTreeGrid>
            </div>
          </div>
        </IgrTile>

        {/* ============================================================
            RIGHT TILE — Hierarchical Grid (Prime Brokerage Book)

            Three levels via nested IgrRowIsland components:
              Root:       Client   (code, name, strategy, risk, AUM ...)
              RowIsland1: Account  (accountId, type, currency, cash ...)
              RowIsland2: Position (symbol, instrument, shares, price ...)

            Filtered by symbolFilter when a holding is selected in the
            Tree Grid — only showing clients who hold that symbol.
            ============================================================ */}
        <IgrTile colSpan={1} rowSpan={1}>
          <div className="tile-body">
            <div className="card-header">
              <h2>
                Prime Brokerage Book
                {symbolFilter && (
                  <span className="filter-chip">
                    {symbolFilter} <button type="button" onClick={() => setSymbolFilter(null)}>×</button>
                  </span>
                )}
              </h2>
              <span className="tag hier">Hierarchical Grid · drill-down</span>
            </div>
            <p className="hint">
              {clientCount} client{clientCount !== 1 ? 's' : ''}
              {symbolFilter ? ` holding ${symbolFilter}` : ''} · expand to drill into accounts & positions
            </p>

            <div className="grid-wrap">
              <IgrHierarchicalGrid
                ref={hierGridRef}
                data={filteredClients}
                primaryKey="code"
                autoGenerate={false}
                allowFiltering={true}
                height="100%"
                width="100%"
              >
                {/* ── Root columns: Client ─────────────────────────── */}
                <IgrColumn field="code"        header="Code"     dataType="string"   sortable={true} width="90px"  bodyTemplate={symbolTemplate as any} />
                <IgrColumn field="name"        header="Client"   dataType="string"   sortable={true} width="230px" resizable={true} />
                <IgrColumn field="strategy"    header="Strategy" dataType="string"   sortable={true} width="190px" resizable={true} />
                <IgrColumn field="riskProfile" header="Risk"     dataType="string"   sortable={true} width="130px" bodyTemplate={riskTemplate as any} />
                <IgrColumn field="aum"         header="AUM"      dataType="currency" sortable={true} width="150px" />
                <IgrColumn field="ytdReturn"   header="YTD %"    dataType="number"   sortable={true} width="100px" bodyTemplate={changeTemplate as any} />
                <IgrColumn field="pnl"         header="Day P&L"  dataType="currency" sortable={true} width="150px" bodyTemplate={pnlTemplate as any} />
                <IgrColumn field="status"      header="Status"   dataType="string"   sortable={true} width="110px" bodyTemplate={statusTemplate as any} />

                {/* ── Child RowIsland: Account ─────────────────────── */}
                <IgrRowIsland childDataKey="accounts" primaryKey="accountId" autoGenerate={false}>
                  <IgrColumn field="accountId"  header="Account"     dataType="string"   sortable={true} width="130px" bodyTemplate={symbolTemplate as any} />
                  <IgrColumn field="type"       header="Type"        dataType="string"   sortable={true} width="110px" />
                  <IgrColumn field="currency"   header="Ccy"         dataType="string"   sortable={true} width="80px" />
                  <IgrColumn field="cash"       header="Cash"        dataType="currency" sortable={true} width="140px" />
                  <IgrColumn field="marginUsed" header="Margin Used" dataType="currency" sortable={true} width="150px" />
                  <IgrColumn field="equity"     header="Equity"      dataType="currency" sortable={true} width="160px" />
                  <IgrColumn field="pnl"        header="Day P&L"     dataType="currency" sortable={true} width="150px" bodyTemplate={pnlTemplate as any} />

                  {/* ── Grandchild RowIsland: Position ─────────────── */}
                  <IgrRowIsland childDataKey="positions" primaryKey="symbol" autoGenerate={false}>
                    <IgrColumn field="symbol"      header="Symbol"       dataType="string"   sortable={true} width="100px" bodyTemplate={symbolTemplate as any} />
                    <IgrColumn field="instrument"  header="Instrument"   dataType="string"   sortable={true} width="200px" resizable={true} />
                    <IgrColumn field="sector"      header="Sector"       dataType="string"   sortable={true} width="130px" />
                    <IgrColumn field="shares"      header="Shares"       dataType="number"   sortable={true} width="110px" />
                    <IgrColumn field="price"       header="Price"        dataType="currency" sortable={true} width="120px" />
                    <IgrColumn field="avgCost"     header="Avg Cost"     dataType="currency" sortable={true} width="120px" />
                    <IgrColumn field="marketValue" header="Market Value" dataType="currency" sortable={true} width="150px" />
                    <IgrColumn field="pnl"         header="P&L"          dataType="currency" sortable={true} width="140px" bodyTemplate={pnlTemplate as any} />
                    <IgrColumn field="change"      header="Chg %"        dataType="number"   sortable={true} width="100px" bodyTemplate={changeTemplate as any} />
                  </IgrRowIsland>
                </IgrRowIsland>
              </IgrHierarchicalGrid>
            </div>
          </div>
        </IgrTile>
      </IgrTileManager>
    </div>
  );
}

export default App;
