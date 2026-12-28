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
      Backtest audit · {part}/4 · Research date: <time dateTime={iso}>{label}</time>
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
  ["2017–24", 9.58, 3.63, 15.19],
  ["2025–26", 8.23, -3.87, 20.72],
  ["All years", 9.31, 4, 14.45],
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
          "Daily means and 95% bootstrap intervals by period, in basis points.",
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
              "200 refits · observations per 2 bp bin",
              "Mean and 95% interval · daily resampling",
              "Fixed cost sensitivity · 995 observations",
            ][part]
          }
        </figcaption>
        <Chart part={part} cost={cost} />
        {control}
      </figure>
      {children}
      <p className="byline">
        Ekansh Chawla · Historical diagnostics from a private Python backtest.
        One basis point (bp) equals 0.01 percentage points.
      </p>
      <Next part={part} />
    </article>
  );
}
export function Placebo() {
  return (
    <Post part={2}>
      <h2>What would a model trained on noise earn?</h2>
      <p>
        After repairing the input in part one, the model averaged 6.18 basis
        points above its benchmark on 995 test days. I wanted a baseline that
        faced the same historical opportunities and went through the same
        selection process.
      </p>
      <p>
        For each of 200 seeds, I shuffled outcomes within each calendar month.
        That preserved each month’s distribution while breaking the link between
        a row and its outcome. I refit a gradient-boosted tree model and saved
        its choices on the test set. Then I scored those same choices twice.
      </p>
      <pre>{`for seed in seeds:
    shuffled = permute_within_month(y, seed)
    model.fit(X_train, shuffled[train])
    rows = select(model, X_test)
    a = mean(shuffled[rows])
    b = mean(y[rows])`}</pre>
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
      <h2>Nearly identical centers, very different tails</h2>
      <p>
        The second distribution was 2.9 times as wide by standard deviation.
        Scoring against shuffled outcomes also scrambles which returns belong to
        the same day. Scoring against history keeps the original market
        conditions attached to the selected rows. That’s the comparison I’d use
        to judge whether the model beat a randomized selection process.
      </p>
      <p>
        Counting the observed run alongside the refits gives a one-sided tail
        estimate of 32 / 201, or 15.9%. Even the best randomized refit reached
        23.23 bp. Picking the best run out of many would have made noise look
        impressive.
      </p>
      <p>
        There’s a limit to that calculation. Monthly shuffling disrupts serial
        dependence, and the exercise doesn’t replay every earlier research
        choice. I’d treat 15.9% as a diagnostic for this one specification.
      </p>
    </Post>
  );
}
export function Walk() {
  return (
    <Post part={3}>
      <h2>Freeze the model or keep learning?</h2>
      <p>
        One evaluation trained through November 2022 and kept the model fixed.
        The other retrained each month using earlier data, leaving out the
        immediately preceding month. Both used the repaired inputs. To compare
        them fairly, I lined up the same calendar years.
      </p>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Frozen (bp)</th>
            <th>Refit (bp)</th>
            <th>Difference</th>
          </tr>
        </thead>
        <tbody>
          {[
            [2023, 21.9, 18.7],
            [2024, -8.4, 25.1],
            [2025, 0.5, 3.4],
            [2026, 11, 13.2],
          ].map(([year, a, b]) => (
            <tr key={year}>
              <td>{year}</td>
              <td>{a.toFixed(1)}</td>
              <td>{b.toFixed(1)}</td>
              <td>{(b - a).toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The gap in 2024 was 33.5 bp. Across the other three years, the equally
        weighted average gap was just 0.63 bp. An apparent advantage for
        retraining depends heavily on which years make it into the comparison.
        I’d want a paired analysis of daily differences before choosing a
        schedule.
      </p>
      <h2>How certain is the monthly estimate?</h2>
      <p>
        The chart follows only the monthly model. In the first 2,009 sessions it
        averaged 9.58 bp. In the next 493 it averaged 8.23 bp. Those estimates
        look close, yet the later 95% interval runs from −3.87 to +20.72 bp. A
        shorter sample leaves a lot more room for error.
      </p>
      <p>
        Over all 2,502 sessions the daily t-statistic was 3.47. Grouping by
        instrument dropped it to 2.09. Repeated observations on one instrument
        can share a source of error. With only 16 instrument groups, I’d also
        check how much the result moves when each is removed in turn.
      </p>
      <p>
        The intervals resample individual days. They can understate uncertainty
        if nearby days move together. A useful follow-up would resample
        consecutive weeks and preserve the pairing between models.
      </p>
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
      <h2>What the slider holds fixed</h2>
      <p>
        I went back to the frozen model from part two. It had a gross mean of
        6.18 bp and a daily t-statistic of 1.27. Dividing one by the other gives
        an estimated standard error of about 4.87 bp. Subtracting the same cost
        from every observation shifts the average and leaves that standard error
        unchanged.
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
      <h2>Break-even is an estimate too</h2>
      <p>
        At 4 bp, costs absorb roughly 65% of the gross mean. The original
        bootstrap interval was −3.34 to +15.52 bp. Subtract 4 from each
        resampled mean and the interval becomes −7.34 to +11.52 bp. Even if
        costs were known exactly, the sign of the average would still be
        uncertain.
      </p>
      <p>
        Consider two hypothetical fills with gross outcomes of +12 and −4 bp.
        Charge 4 bp each and the net outcomes are +8 and −8. Charge 7 on the
        first and 1 on the second and they become +5 and −5. Both scenarios have
        the same mean cost and net mean, but different dispersion.
      </p>
      <p>
        A realistic follow-up would pair each decision with the quote available
        at that instant, track whether an order could fill and retain the
        unfilled decisions. This sensitivity curve assumes every observation
        survives. Once a fill model changes the sample, subtracting one constant
        can’t describe the result.
      </p>
    </Post>
  );
}
