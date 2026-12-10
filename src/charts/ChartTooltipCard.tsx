import type { ReactNode } from 'react';

export interface ChartTooltipRow {
  key?: string;
  label: string;
  value: string;
  dotColor?: string;
  tone?: 'ok' | 'no' | 'wa' | '';
  muted?: boolean;
}

export interface ChartTooltipCardProps {
  title: string;
  badge?: ReactNode;
  desc?: string;
  rows?: ChartTooltipRow[];
  summaryRows?: ChartTooltipRow[];
  note?: string;
  maxWidth?: number;
}

export function ChartTooltipCard({
  title,
  badge,
  desc,
  rows = [],
  summaryRows = [],
  note,
  maxWidth = 330,
}: ChartTooltipCardProps) {
  return (
    <div
      className="app-tip-card ana-line-tip"
      role="status"
      aria-live="polite"
      style={{
        position: 'static',
        pointerEvents: 'none',
        minWidth: 0,
        maxWidth: `min(${maxWidth}px, calc(100vw - 24px))`,
      }}
    >
      <div className="app-tip-hd">
        <strong>{title}</strong>
        {badge ? <span className="app-tip-badge">{badge}</span> : null}
      </div>
      {desc ? <p className="app-tip-desc">{desc}</p> : null}
      {(rows.length > 0 || summaryRows.length > 0 || note) && (
        <div className="app-tip-box">
          {rows.map((r, idx) => (
            <div className="app-tip-row" key={r.key ?? `${r.label}-${idx}`}>
              <span className={r.dotColor ? 'app-tip-nm' : r.muted ? 'mut' : undefined}>
                {r.dotColor ? <i style={{ background: r.dotColor }} aria-hidden="true" /> : null}
                <span>{r.label}</span>
              </span>
              <b className={`saas-mono${r.tone ? ` ${r.tone}` : ''}`}>{r.value}</b>
            </div>
          ))}
          {summaryRows.map((r, idx) => (
            <div
              className="app-tip-row app-tip-row-sep"
              key={r.key ?? `sum-${r.label}-${idx}`}
            >
              <span className={r.dotColor ? 'app-tip-nm' : r.muted ? 'mut' : undefined}>
                {r.dotColor ? <i style={{ background: r.dotColor }} aria-hidden="true" /> : null}
                <span>{r.label}</span>
              </span>
              <b className={`saas-mono${r.tone ? ` ${r.tone}` : ''}`}>{r.value}</b>
            </div>
          ))}
          {note ? (
            <div className="app-tip-note">{note}</div>
          ) : null}
        </div>
      )}
    </div>
  );
}
