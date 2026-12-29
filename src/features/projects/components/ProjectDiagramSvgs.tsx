/**
 * @file ProjectDiagramSvgs.tsx
 * @description Compact animated SVG diagrams for AI Studio, FinAI, and QuantAI project cards.
 */

const MONO = "var(--pf-font-mono)";

function DiagramBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
}) {
  const cx = x + w / 2;
  const stroke = accent ? "var(--teal)" : "var(--border)";
  const titleFill = accent ? "var(--teal-ink)" : "var(--foreground)";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={sub ? 12 : 10}
        fill="var(--card)"
        stroke={stroke}
        strokeWidth={accent ? 1.4 : 1}
      />
      <text
        x={cx}
        y={sub ? y + h / 2 - 2 : y + h / 2 + 4}
        textAnchor="middle"
        fill={titleFill}
        fontSize={accent ? "10.5" : "10"}
        fontWeight={accent ? "600" : "500"}
        fontFamily={MONO}
      >
        {title}
      </text>
      {sub && (
        <text
          x={cx}
          y={y + h / 2 + 10}
          textAnchor="middle"
          fill="var(--muted-foreground)"
          fontSize="8.5"
          fontFamily={MONO}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/** AI Gateway request lifecycle: caller -> gateway -> Portal auth & Studio resolve -> models/SSE. */
export function AiStudioDiagram() {
  return (
    <svg viewBox="0 0 420 156" className="pf-dg-svg" aria-hidden="true">
      <DiagramBox x={6} y={56} w={86} h={44} title="request" sub="app · sse" />

      <path
        d="M92 78 H134"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />

      <DiagramBox x={134} y={6} w={128} h={38} title="portal :4000" sub="jwks · dlk_*" />
      <path
        d="M198 56 V44"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />

      <DiagramBox x={134} y={56} w={128} h={44} title="gateway :8002" sub="stream · mcp" accent />

      <path
        d="M198 100 V112"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <DiagramBox x={134} y={112} w={128} h={38} title="studio :4002" sub="profiles · byok" />

      <path
        d="M262 78 C289 78, 289 30, 316 30"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <path
        d="M262 78 H316"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <path
        d="M262 78 C289 78, 289 126, 316 126"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />

      <DiagramBox x={316} y={12} w={96} h={36} title="model a" />
      <DiagramBox x={316} y={60} w={96} h={36} title="model b" />
      <DiagramBox x={316} y={108} w={96} h={36} title="model c" />
    </svg>
  );
}

/** FinAI dual-path flow: manual form writes directly; chat routes through Gateway -> /mcp -> 2-phase confirm. */
export function FinAiDiagram() {
  return (
    <svg viewBox="0 0 420 156" className="pf-dg-svg" aria-hidden="true">
      <DiagramBox x={6} y={18} w={96} h={42} title="form entry" sub="manual ui" />
      <path
        d="M102 39 H304"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <DiagramBox x={304} y={18} w={106} h={42} title="fin-ai :4001" sub="ledger write" />

      <DiagramBox x={6} y={94} w={96} h={42} title={'"spent ₹450"'} sub="chat ui" />
      <path
        d="M102 115 H116"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <DiagramBox x={116} y={94} w={96} h={42} title="gateway :8002" sub="sse · llm" accent />
      <path
        d="M212 115 H226"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <DiagramBox x={226} y={94} w={64} h={42} title="/mcp" sub="propose" accent />
      <path
        d="M290 115 H304"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <DiagramBox x={304} y={94} w={106} h={42} title="✓ confirm" sub="2-phase hitl" accent />

      <path
        d="M357 94 V60"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
    </svg>
  );
}

/** QuantAI actuals-to-forecast chart driven by the Python compute engine (:8003). */
export function QuantAiDiagram() {
  return (
    <div className="pf-dg-chart-wrap">
      <svg viewBox="0 0 380 128" className="pf-dg-svg" aria-hidden="true">
        <line x1="12" y1="24" x2="368" y2="24" stroke="var(--hairline)" strokeWidth="1" />
        <line x1="12" y1="62" x2="368" y2="62" stroke="var(--hairline)" strokeWidth="1" />
        <line x1="12" y1="100" x2="368" y2="100" stroke="var(--hairline)" strokeWidth="1" />

        <polygon
          points="214,56 266,42 318,28 366,14 366,54 318,62 266,68 214,56"
          fill="var(--teal-soft)"
        />

        <polyline
          points="14,98 48,88 80,92 114,76 146,80 180,66 214,56"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <polyline
          points="214,56 266,50 318,40 366,28"
          fill="none"
          stroke="var(--teal)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pf-flow-line"
        />

        <circle cx="214" cy="56" r="5" fill="var(--card)" stroke="var(--teal)" strokeWidth="2.2" />
      </svg>

      <div className="pf-dg-legend">
        <span className="pf-dg-mono-fg">— actuals</span>
        <span className="pf-dg-mono-teal">┄ forecast</span>
      </div>
    </div>
  );
}
