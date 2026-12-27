import React from "react";

export default function Research() {
  return (
    <section id="Research" className="folio-section">
      <h2>Research &amp; writing</h2>
      <a className="note-link" href="/notes/backtest-weighting">
        <div>
          <small>Field note · Quantitative research</small>
          <h3>What counts as one observation?</h3>
          <p>
            Six trades, three days and two averages with opposite signs. Change
            the sample to see how a busy day can dominate a backtest.
          </p>
          <span>Read the note →</span>
        </div>
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <path d="M8 71H252" stroke="currentColor" opacity=".45" />
          {[16, 42, 68, 94].map((x) => (
            <rect
              key={x}
              x={x}
              y="18"
              width="18"
              height="53"
              fill="currentColor"
            />
          ))}
          <path d="M159 71v32h18V71M221 71v42h18V71" fill="#36a5a1" />
          <g fill="currentColor" fontSize="12" textAnchor="middle">
            <text x="64" y="89">
              Day 1
            </text>
            <text x="168" y="62">
              Day 2
            </text>
            <text x="230" y="62">
              Day 3
            </text>
          </g>
        </svg>
      </a>
      <a className="paper-row" href="/research">
        <strong>Fewer Rebalances, Lower Costs?</strong>
        <span>Working paper · 2026 →</span>
      </a>
      <a className="paper-row" href="/research/state-validity">
        <strong>When Timely Answers Become Obsolete</strong>
        <span>Technical report · 2026 →</span>
      </a>
    </section>
  );
}
