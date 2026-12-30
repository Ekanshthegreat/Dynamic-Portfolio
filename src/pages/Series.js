import React, { useState } from "react";
import { Link } from "react-router-dom";
import pages from "../content/pages.json";
import "./weighting.css";
import "./blogs.css";

export const paths = [
  "/notes/backtest-weighting",
  "/notes/placebo",
  "/notes/walk-forward",
  "/notes/costs",
];
const researchDates = [
  ["2026-02-18", "18 Feb 2026"],
  ["2026-03-01", "1 Mar 2026"],
  ["2026-08-25", "25 Aug 2026"],
  ["2026-09-20", "20 Sep 2026"],
];

export function Stamp({ part }) {
  const [iso, label] = researchDates[part - 1];
  return (
    <p className="eyebrow">
      Backtest notes / 0{part} · Research date:{" "}
      <time dateTime={iso}>{label}</time>
    </p>
  );
}
export function Next({ part }) {
  const url = paths[part] || "/blogs";
  return (
    <Link className="data-link" to={url}>
      {part === 4 ? "All posts" : pages[url].title} →
    </Link>
  );
}
const hist = [
  [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 21, 36, 67, 54, 19, 3, 0, 0, 0, 0, 0, 0, 0,
    0, 0,
  ],
  [
    1, 0, 0, 1, 0, 2, 0, 6, 3, 10, 13, 21, 26, 28, 21, 34, 11, 8, 3, 5, 2, 2, 2,
    0, 0, 1,
  ],
];
const periods = [
  ["1 day", 8.97, -2.11, 19.87],
  ["5 days", 8.97, -2.07, 20.08],
  ["20 days", 8.97, -2.6, 20.58],
];
export function Chart({ part, cost = 4 }) {
  const x = (n) => 118 + 9 * n;
  return (
    <svg
      className="curve"
      viewBox="0 0 360 175"
      role="img"
      aria-label={
        [
          "",
          "",
          "Histogram of 200 refits scored twice. Zero and 31 respectively reach the original mean.",
          "Monthly refit minus frozen model, 8.97 bp. All three paired intervals include zero.",
          "Net mean falls one basis point per basis point of cost.",
        ][part]
      }
    >
      {part === 2 ? (
        <>
          {hist.map((counts, i) => (
            <g key={i} transform={`translate(0 ${i * 77})`}>
              <text x="12" y="13">
                {i ? "Historical outcomes" : "Shuffled outcomes"}
              </text>
              {counts.map((v, j) => (
                <rect
                  key={j}
                  x={12 + j * 13}
                  width="12"
                  y={74 - v * 0.85}
                  height={v * 0.85}
                  fill={i ? "#228980" : "#b46c3e"}
                />
              ))}
              <path d="M12 74H350" stroke="currentColor" opacity=".3" />
            </g>
          ))}
          <path
            d="M227.67 20V152"
            stroke="currentColor"
            strokeDasharray="3 3"
          />
          <text x="231" y="13">
            Observed +6.18
          </text>
          {[-20, -10, 0, 10, 20].map((n) => (
            <text key={n} x={187.5 + n * 6.5} y="166" textAnchor="middle">
              {n} bp
            </text>
          ))}
        </>
      ) : part === 3 ? (
        <>
          {[0, 5, 10, 15, 20].map((n) => (
            <g key={n}>
              <path
                d={`M${x(n)} 10v135`}
                stroke="currentColor"
                opacity={n ? 0.14 : 0.6}
              />
              <text x={x(n)} y="163" textAnchor="middle">
                {n} bp
              </text>
            </g>
          ))}
          {periods.map(([label, m, l, h], i) => (
            <g key={label} transform={`translate(0 ${32 + 46 * i})`}>
              <text y="4">{label}</text>
              <path d={`M${x(l)} 0H${x(h)}`} stroke="#228980" strokeWidth="3" />
              <circle cx={x(m)} r="5" fill="currentColor" />
            </g>
          ))}
        </>
      ) : (
        <>
          {[0, 2, 4, 6, 8, 10].map((n) => (
            <text key={n} x={35 + 30 * n} y="147" textAnchor="middle">
              {n}
            </text>
          ))}
          {[-4, -2, 0, 2, 4, 6].map((n) => (
            <g key={n}>
              <text x="25" y={85 - n * 11} textAnchor="end">
                {n}
              </text>
              <path
                d={`M35 ${81 - n * 11}h300`}
                stroke="currentColor"
                opacity={n ? 0.13 : 0.55}
              />
            </g>
          ))}
          <path d="M35 13.02L335 123.02" stroke="#228980" strokeWidth="2" />
          <circle
            cx={35 + cost * 30}
            cy={13.02 + cost * 11}
            r="5"
            fill="#ce7040"
          />
          <text x="185" y="166" textAnchor="middle">
            Cost per observation (bp)
          </text>
          <text x="330" y="17" textAnchor="end">
            Net mean (bp)
          </text>
        </>
      )}
    </svg>
  );
}
function Post({ part, children, control, cost }) {
  const page = pages[paths[part - 1]];
  return (
    <article className="page weighting">
      <Link className="back" to="/blogs">
        ← Blogs
      </Link>
      <Stamp part={part} />
      <h1>{page.title}</h1>
      <p>{page.description}</p>
      <figure>
        <figcaption>
          {
            [
              "",
              "",
              "Each bar counts refits in a 2 bp range",
              "Refit minus frozen model · 95% intervals by block length",
              "Mean after a flat charge on each of 995 days",
            ][part]
          }
        </figcaption>
        <Chart part={part} cost={cost} />
        {control}
      </figure>
      {children}
      <p className="byline">
        Revised 30 Dec 2026. These results score historical rankings after each
        session. They do not measure executable returns. One basis point (bp)
        equals 0.01 percentage points.
      </p>
      <Next part={part} />
    </article>
  );
}
export function Placebo() {
  return (
    <Post part={2}>
      <h2>The choice I had to make after fitting</h2>
      <p>
        The corrected model averaged 6.18 basis points above the benchmark over
        995 test days. To see how easily I could get there by chance, I shuffled
        the outcomes within each calendar month and retrained a gradient-boosted
        tree 200 times.
      </p>
      <p>
        Each run produced a list of row IDs. I could look up those IDs in either
        of two columns. The shuffled column tested whether the pipeline could
        recover labels I’d deliberately scrambled. The original column told me
        how well those same picks did on the days they actually occurred.
      </p>
      <pre>{`# Same row IDs, two scorecards
rows = selected_rows[seed]
a = shuffled_outcomes[rows].mean()
b = historical_outcomes[rows].mean()`}</pre>
      <table>
        <thead>
          <tr>
            <th>Score against</th>
            <th>Mean</th>
            <th>Std. dev.</th>
            <th>≥ 6.18 bp</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Shuffled</td>
            <td>0.21</td>
            <td>2.27</td>
            <td>0 / 200</td>
          </tr>
          <tr>
            <td>Historical</td>
            <td>0.20</td>
            <td>6.62</td>
            <td>31 / 200</td>
          </tr>
        </tbody>
      </table>
      <h2>Why the second test is harder to beat</h2>
      <p>
        Take a volatile Tuesday and a quiet Friday. A monthly shuffle can put
        Tuesday’s move on a Friday row. Looking up the original outcome keeps
        Friday’s market conditions attached to that row. The two averages
        differed by only 0.01 bp, but the standard deviation nearly tripled.
      </p>
      <p>
        The best randomized run reached 23.23 bp. Had I kept only that run, it
        would have looked much better than the model trained on real labels.
      </p>
      <p>
        Counting the observed run too gives (31 + 1) / (200 + 1), about 15.9%.
        That’s a rough upper-tail estimate for this experiment. Shuffling breaks
        time dependence, and these 200 runs don’t include all the earlier
        choices about what to test.
      </p>
    </Post>
  );
}
export function Walk() {
  return (
    <Post part={3}>
      <h2>One comparison per session</h2>
      <p>
        I kept one model fixed after November 2022. The other retrained monthly,
        skipping the month immediately before each test month. The original
        reports covered different years, so I joined the saved predictions on
        session date and kept the 995 days they shared.
      </p>
      <p>
        The frozen model averaged 6.18 bp above the benchmark and the monthly
        model averaged 15.14 bp. The mean difference was 8.97 bp before
        rounding. The median difference was zero. The refit won on 473 days,
        lost on 451 and picked the same row on 71.
      </p>
      <h2>Drop a year</h2>
      <p>
        The last column recomputes the average across all remaining days. Try
        the 2024 row first.
      </p>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Days</th>
            <th>Gap that year</th>
            <th>Gap without it</th>
          </tr>
        </thead>
        <tbody>
          {[
            [2023, 250, -3.16, 13.03],
            [2024, 252, 33.57, 0.62],
            [2025, 250, 2.91, 11.0],
            [2026, 243, 2.15, 11.17],
          ].map(([year, n, gap, without]) => (
            <tr key={year}>
              <td>{year}</td>
              <td>{n}</td>
              <td>{gap.toFixed(2)} bp</td>
              <td>{without.toFixed(2)} bp</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        In 2024 the frozen model averaged −8.44 bp while the refit averaged
        +25.13. That one year accounts for about 95% of the cumulative
        difference. I’d keep it in the sample. Dropping it here tells me how
        much weight that year carries.
      </p>
      <h2>Keeping the days paired</h2>
      <p>
        I subtracted the two scores on each date before resampling. Otherwise a
        bad day for both models might appear in one sample and disappear from
        the other.
      </p>
      <p>
        With five-day blocks, the middle 95% of the resampled means ran from
        −2.07 to +20.08 bp. Changing the block length to one or twenty days left
        zero inside the interval. I’d keep the frozen model running alongside
        the refit until I have a fresh comparison.
      </p>
      <details>
        <summary>How to reproduce the intervals</summary>
        <p>
          Use the 995 daily differences in chronological order. For each block
          length, reset NumPy’s default random generator to seed 42. Draw 10,000
          samples of consecutive blocks with replacement, wrapping at the end.
          Trim each sample to 995 days and take the 2.5th and 97.5th percentiles
          of the means. This holds the trained models fixed.
        </p>
      </details>
    </Post>
  );
}
export function Costs() {
  const [cost, setCost] = useState(4);
  return (
    <Post
      part={4}
      cost={cost}
      control={
        <>
          <label htmlFor="cost">Assumed cost (bp)</label>
          <input
            id="cost"
            type="range"
            min="0"
            max="10"
            step=".01"
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
          />
          <output className="result">
            At {cost.toFixed(2)} bp, the net mean is {(6.18 - cost).toFixed(2)}{" "}
            bp.
          </output>
        </>
      }
    >
      <h2>Counting winners missed most of the cost</h2>
      <p>
        Before costs, 501 of the frozen model’s 995 daily scores were positive.
        At 4 bp, 490 were still positive. A day that went from +100 to +96
        looked identical in that count. So did a day that went from −100 to
        −104.
      </p>
      <p>
        The median gross score was only +0.86 bp. The mean was +6.18 bp. That
        difference explains how the average could stay positive while more than
        half the days finished below zero after the charge.
      </p>
      <table>
        <thead>
          <tr>
            <th>Cost (bp)</th>
            <th>Net mean (bp)</th>
            <th>Daily t</th>
          </tr>
        </thead>
        <tbody>
          {[
            [0, 6.18, 1.27],
            [2, 4.18, 0.86],
            [4, 2.18, 0.45],
            [8, -1.82, -0.37],
          ].map(([c, m, t]) => (
            <tr key={c}>
              <td>{c}</td>
              <td>{m}</td>
              <td>{t}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>What the straight line assumes</h2>
      <p>
        The slider subtracts the same amount from every day. The standard error
        stays put, so the whole bootstrap interval shifts down by exactly the
        fee. At 4 bp the interval moves from [−3.34, +15.52] to [−7.34, +11.52]
        bp.
      </p>
      <p>
        Here’s where I’d stop using this calculation. Suppose the biggest
        positive days also had the widest spreads. A limit order might have
        missed those days entirely. Subtracting a larger average fee would still
        count every one of them as filled.
      </p>
      <p>
        The next dataset I’d want is a log of every attempted order, including
        the ones that never filled. Then I could measure the return per attempt
        alongside the return per fill.
      </p>
    </Post>
  );
}
