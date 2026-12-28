import { paths, Chart, Stamp } from "./Series";
import pages from "../content/pages.json";
import React from "react";
import { Link } from "react-router-dom";
import "./blogs.css";

const runs = [
  ["Original", 3.61],
  ["Past only", 1.27],
  ["Removed", 1.74],
  ["Prior session", 1.19],
];
export function AuditChart() {
  return (
    <svg
      className="curve"
      viewBox="0 0 350 164"
      role="img"
      aria-label="Daily t-statistics for the four runs"
    >
      {[0, 1, 2, 3, 4].map((n) => (
        <g key={n}>
          <path
            d={`M86 22V146`}
            transform={`translate(${n * 60})`}
            stroke="currentColor"
            opacity=".14"
          />
          <text x={86 + n * 60} y="159" textAnchor="middle">
            {n}
          </text>
        </g>
      ))}
      <text x="86" y="11">
        Daily t-statistic
      </text>
      {runs.map(([name, t], i) => (
        <g key={name} transform={`translate(0 ${30 + i * 31})`}>
          <text y="12">{name}</text>
          <rect
            x="86"
            width={60 * t}
            height="16"
            fill={i ? "#299b93" : "#ce7040"}
          />
          <text x={92 + 60 * t} y="12">
            {t.toFixed(2)}
          </text>
        </g>
      ))}
    </svg>
  );
}
export default function Blogs() {
  return (
    <article className="page blog-list">
      <Link className="back" to="/">
        ← Ekansh Chawla
      </Link>
      <h1>Blogs</h1>
      <Link to="/notes/backtest-weighting" className="entry">
        <div>
          <Stamp part={1} />
          <h2>The backtest that knew too much</h2>
          <p>
            I cut the price history off at each decision and rebuilt 30 model
            inputs. One changed. How much of the result depended on it?
          </p>
          <span>Read the audit →</span>
        </div>
        <AuditChart />
      </Link>
      {paths.slice(1).map((url, i) => (
        <Link key={url} to={url} className="entry">
          <div>
            <Stamp part={i + 2} />
            <h2>{pages[url].title}</h2>
            <p>{pages[url].description}</p>
            <span>Read part {i + 2} →</span>
          </div>
          <Chart part={i + 2} />
        </Link>
      ))}
    </article>
  );
}
