// ---------------------------------------------------------------------------
// Reusable cell templates for Ignite UI Grid / Tree Grid / Hierarchical Grid.
//
// Each template receives a context object with `ctx.cell.value` and renders
// styled JSX. CSS classes are defined in App.css.
// ---------------------------------------------------------------------------

import type { Client, TreePosition } from './types';

// ── Formatters ─────────────────────────────────────────────────────────────

const fmtCurrency = (v: number) =>
  v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

// ── P&L (absolute $) ──────────────────────────────────────────────────────

export const pnlTemplate = (ctx: { cell: { value: number } }) => {
  const v = ctx.cell.value ?? 0;
  const cls = v > 0 ? 'pnl-up' : v < 0 ? 'pnl-down' : 'pnl-flat';
  const arrow = v > 0 ? '▲' : v < 0 ? '▼' : '■';
  return (
    <span className={`pnl-cell ${cls}`}>
      <span className="arrow">{arrow}</span>
      {fmtCurrency(v)}
    </span>
  );
};

// ── Change (%) ─────────────────────────────────────────────────────────────

export const changeTemplate = (ctx: { cell: { value: number } }) => {
  const v = ctx.cell.value ?? 0;
  const cls = v > 0 ? 'pnl-up' : v < 0 ? 'pnl-down' : 'pnl-flat';
  const arrow = v > 0 ? '▲' : v < 0 ? '▼' : '■';
  return (
    <span className={`pnl-cell ${cls}`}>
      <span className="arrow">{arrow}</span>
      {v.toFixed(2)}%
    </span>
  );
};

// ── BUY / SELL pill ────────────────────────────────────────────────────────

export const sideTemplate = (ctx: { cell: { value: 'BUY' | 'SELL' } }) => {
  const v = ctx.cell.value;
  return <span className={`side-pill side-${v?.toLowerCase()}`}>{v}</span>;
};

// ── Ticker / code chip ─────────────────────────────────────────────────────

export const symbolTemplate = (ctx: { cell: { value: string } }) => (
  <span className="symbol-chip">{ctx.cell.value}</span>
);

// ── Client status pill (Active / Review / Restricted) ──────────────────────

export const statusTemplate = (ctx: { cell: { value: Client['status'] } }) => {
  const v = ctx.cell.value;
  return <span className={`status-pill status-${v?.toLowerCase()}`}>{v}</span>;
};

// ── Risk profile pill (Conservative / Balanced / Aggressive / Hedge) ───────

export const riskTemplate = (ctx: { cell: { value: Client['riskProfile'] } }) => {
  const v = ctx.cell.value;
  return <span className={`risk-pill risk-${v?.toLowerCase()}`}>{v}</span>;
};

// ── Price vs Avg Cost (tree grid leaf positions) ───────────────────────────

export const priceTemplate = (ctx: { cell: { value: number; row: { data: TreePosition } } }) => {
  const v = ctx.cell.value;
  const avg = ctx.cell.row?.data?.avgCost;
  if (v == null) return <span />;
  const diff = avg != null ? ((v - avg) / avg) * 100 : 0;
  const cls = diff > 0 ? 'pnl-up' : diff < 0 ? 'pnl-down' : 'pnl-flat';
  const arrow = diff > 0 ? '▲' : diff < 0 ? '▼' : '■';
  return (
    <span className={`pnl-cell ${cls}`}>
      <span className="arrow">{arrow}</span>
      {v.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
    </span>
  );
};
