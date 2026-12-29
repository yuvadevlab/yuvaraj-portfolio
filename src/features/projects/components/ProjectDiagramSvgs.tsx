/**
 * @file ProjectDiagramSvgs.tsx
 * @description Compact animated SVG diagrams for AI Studio, FinAI, and QuantAI project cards.
 */

/** AI Gateway routing diagram with curved animated teal connectors. */
export function AiStudioDiagram() {
  return (
    <svg viewBox="0 0 420 156" className="pf-dg-svg" aria-hidden="true">
      <rect
        x="10"
        y="58"
        width="82"
        height="38"
        rx="10"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <text
        x="51"
        y="81"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="11"
        fontFamily="var(--pf-font-mono)"
      >
        request
      </text>

      <path
        d="M92 77 H132"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />

      <rect
        x="132"
        y="54"
        width="124"
        height="46"
        rx="12"
        fill="var(--card)"
        stroke="var(--teal)"
        strokeWidth="1.4"
      />
      <text
        x="194"
        y="81"
        textAnchor="middle"
        fill="var(--teal-ink)"
        fontSize="11"
        fontWeight="600"
        fontFamily="var(--pf-font-mono)"
      >
        gateway :8002
      </text>

      <path
        d="M256 77 C286 77, 286 30, 316 30"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <path
        d="M256 77 H316"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />
      <path
        d="M256 77 C286 77, 286 124, 316 124"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.5"
        className="pf-flow-line"
      />

      {[
        { y: 12, label: "model a" },
        { y: 59, label: "model b" },
        { y: 106, label: "model c" },
      ].map((model) => (
        <g key={model.label} transform={`translate(316, ${model.y})`}>
          <rect width="92" height="36" rx="10" fill="var(--card)" stroke="var(--border)" />
          <text
            x="46"
            y="22"
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="10.5"
            fontFamily="var(--pf-font-mono)"
          >
            {model.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** FinAI actuals-to-forecast chart with shaded confidence band. */
export function FinAiDiagram() {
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

/** QuantAI polyglot pipeline diagram with animated teal connectors. */
export function QuantAiDiagram() {
  return (
    <svg viewBox="0 0 420 132" className="pf-dg-svg" aria-hidden="true">
      <rect
        x="14"
        y="42"
        width="102"
        height="48"
        rx="12"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <text
        x="65"
        y="70"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="12"
        fontWeight="600"
        fontFamily="var(--pf-font-mono)"
      >
        next.js
      </text>

      <path
        d="M116 66 H158"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.6"
        className="pf-flow-line"
      />

      <rect
        x="158"
        y="42"
        width="84"
        height="48"
        rx="12"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <text
        x="200"
        y="70"
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="12"
        fontWeight="600"
        fontFamily="var(--pf-font-mono)"
      >
        api
      </text>

      <path
        d="M242 66 H282"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="1.6"
        className="pf-flow-line"
      />

      <rect
        x="282"
        y="42"
        width="124"
        height="48"
        rx="12"
        fill="var(--card)"
        stroke="var(--teal)"
        strokeWidth="1.5"
      />
      <text
        x="344"
        y="70"
        textAnchor="middle"
        fill="var(--teal-ink)"
        fontSize="12"
        fontWeight="600"
        fontFamily="var(--pf-font-mono)"
      >
        python :8003
      </text>
    </svg>
  );
}
