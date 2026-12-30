import {
  PermutationMath,
  BlockMath,
  CostMath,
  ClusterMath,
  TrimMath,
  PairMath,
  CalendarMath,
} from "./Derivations";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import pages from "../content/pages.json";
import "./weighting.css";
import "./blogs.css";

export const paths = [
  "/notes/backtest-weighting",
  "/notes/tails",
  "/notes/placebo",
  "/notes/walk-forward",
  "/notes/pairing",
  "/notes/costs",
  "/notes/months",
  "/notes/clusters",
];
const researchDates = [
  ["2026-02-18", "18 Feb 2026"],
  ["2026-12-30", "30 Dec 2026"],
  ["2026-03-01", "1 Mar 2026"],
  ["2026-08-25", "25 Aug 2026"],
  ["2026-12-30", "30 Dec 2026"],
  ["2026-09-20", "20 Sep 2026"],
  ["2026-12-30", "30 Dec 2026"],
  ["2026-12-30", "30 Dec 2026"],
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
      {part === paths.length ? "All posts" : pages[url].title} →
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
const audit = [
  ["Original", 20.28, 9.3, 31.37],
  ["Past only", 6.18, -3.34, 15.52],
  ["Removed", 7.93, -0.73, 17.12],
  ["Prior session", 5.39, -3.07, 14.64],
];
const annual = [
  ["2023", -3.16],
  ["2024", 33.57],
  ["2025", 2.91],
  ["2026", 2.15],
];
const shares = [
  44.797, 35.62, 6.861, 6.455, 4.212, 0.599, 0.291, 0.29, 0.27, 0.242, 0.163,
  0.089, 0.062, 0.047, 0.001, 0.001,
];
const accent = "var(--ink-accent)";

function Comparisons({ intervals }) {
  const x = (v) => 110 + 5.8 * v;
  return (
    <>
      {[-5, 0, 10, 20, 30].map((t) => (
        <g key={t}>
          <line
            x1={x(t)}
            x2={x(t)}
            y1="18"
            y2="147"
            stroke="currentColor"
            opacity={t ? 0.12 : 0.5}
          />
          <text x={x(t)} y="162" textAnchor="middle">
            {t}
          </text>
        </g>
      ))}
      <text x="357" y="162" textAnchor="end">
        bp
      </text>
      {(intervals ? audit : annual).map(([name, m, l, h], i) => (
        <g key={name} transform={"translate(0 " + (32 + i * 34) + ")"}>
          <text y="4">{name}</text>
          <line
            x1={intervals ? x(l) : 110}
            x2={intervals ? x(h) : x(m)}
            stroke="currentColor"
          />
          {intervals &&
            [l, h].map((n) => (
              <line
                key={n}
                x1={x(n)}
                x2={x(n)}
                y1="-4"
                y2="4"
                stroke="currentColor"
              />
            ))}
          <circle cx={x(m)} r="3.8" fill={accent} />
          <text x="357" y="4" textAnchor="end">
            {m.toFixed(2)}
          </text>
        </g>
      ))}
    </>
  );
}
function Concentration() {
  return (
    <>
      {[0, 20, 40].map((t) => (
        <g key={t}>
          <text x="28" textAnchor="end" y={140 - t * 2.6}>
            {t}%
          </text>
          <line
            x1="34"
            x2="356"
            y1={136 - t * 2.6}
            y2={136 - t * 2.6}
            stroke="currentColor"
            opacity=".18"
          />
        </g>
      ))}
      {shares.map((v, i) => (
        <g key={i}>
          <rect
            x={37 + i * 20}
            y={136 - v * 2.6}
            width="13"
            height={v * 2.6}
            fill={i < 2 ? accent : "currentColor"}
            opacity={i < 2 ? 1 : 0.65}
          />
          <text x={43.5 + i * 20} y="150" textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      <text x="194" y="172" textAnchor="middle">
        Instrument rank by variance contribution
      </text>
      <path d="M55 29H93" stroke={accent} />
      <text x="98" y="24">
        First two combined
      </text>
      <text x="98" y="48" fontWeight="bold">
        80.4%
      </text>
    </>
  );
}
export function Chart({ part, cost = 4 }) {
  return (
    <svg
      className="curve"
      viewBox="0 0 360 180"
      role="img"
      aria-label={
        [
          "",
          "Mean scores and 95% intervals. Only the original interval excludes zero.",
          "Removing both tails leaves a mean of 5.79 bp.",
          "Two placebo distributions with the observed mean marked at 6.18 bp.",
          "Annual refit minus frozen score. 2024 accounts for 95% of the total gap.",
          "Pairing reduces the estimated standard error from 6.87 to 5.57 bp.",
          "Net mean crosses zero at 6.18 bp.",
          "30 of 48 monthly means were positive. The range was −117.57 to 109.95 bp.",
          "Two of sixteen instruments account for 80.4% of estimated variance.",
        ][part]
      }
    >
      {(part === 1 || part === 4) && <Comparisons intervals={part === 1} />}
      {part === 2 && <TailPlot />}
      {part === 5 && <PairPlot />}
      {part === 7 && <MonthPlot />}
      {part === 8 && <Concentration />}
      {part === 3 && (
        <>
          {hist.map((counts, i) => (
            <g key={i} transform={"translate(0 " + i * 78 + ")"}>
              <text x="5" y="14">
                {i ? "Historical outcomes" : "Shuffled outcomes"}
              </text>
              {counts.map((v, j) => (
                <rect
                  key={j}
                  x={12 + j * 13}
                  width="12"
                  y={74 - v * 0.85}
                  height={v * 0.85}
                  fill="currentColor"
                  opacity=".68"
                />
              ))}
              <path d="M12 74H350" stroke="currentColor" opacity=".45" />
              <text x="345" y="47" textAnchor="end">
                {i ? "31" : "0"} of 200 ≥ 6.18
              </text>
            </g>
          ))}
          <path d="M227.67 18V154" stroke={accent} strokeWidth="1.4" />
          <text x="227.67" y="12" textAnchor="middle">
            6.18 bp
          </text>
          {[-20, -10, 0, 10, 20].map((n) => (
            <text key={n} x={187.5 + n * 6.5} y="170" textAnchor="middle">
              {n} bp
            </text>
          ))}
        </>
      )}
      {part === 6 && (
        <>
          {[0, 2, 4, 6, 8, 10].map((n) => (
            <text key={n} x={35 + 30 * n} y="148" textAnchor="middle">
              {n}
            </text>
          ))}
          {[-4, -2, 0, 2, 4, 6].map((n) => (
            <g key={n}>
              <text x="25" y={85 - n * 11} textAnchor="end">
                {n}
              </text>
              <line
                x1="35"
                x2="335"
                y1={81 - n * 11}
                y2={81 - n * 11}
                stroke="currentColor"
                opacity={n ? 0.13 : 0.55}
              />
            </g>
          ))}
          <path
            d="M35 13.02L335 123.02"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M220.4 81V134" stroke="currentColor" strokeDasharray="3 3" />
          <text x="226" y="72">
            Break-even 6.18
          </text>
          <circle
            cx={35 + cost * 30}
            cy={13.02 + cost * 11}
            r="4"
            fill={accent}
          />
          <text x="185" y="170" textAnchor="middle">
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
              "Daily mean after dropping 50 sessions from either end or both",
              "Each bar counts refits in a 2 bp range",
              "Monthly refit minus frozen model, by year",
              "Standard error of the mean gap, in basis points",
              "Mean after a flat charge on each of 995 days",
              "Daily mean by calendar month, in basis points",
              "Share of the instrument-clustered variance estimate",
            ][part]
          }
        </figcaption>
        <Chart part={part} cost={cost} />
        {control}
      </figure>
      {children}
      <p className="byline">
        These results score historical rankings after each session. They do not
        measure executable returns. One basis point (bp) equals 0.01 percentage
        points.
      </p>
      <Next part={part} />
    </article>
  );
}
export function Placebo() {
  return (
    <Post part={3}>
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
      <p>
        Each fit used up to 1.2 million training rows. I clipped the training
        targets to ±400 bp and used scikit-learn’s histogram gradient boosting
        with at most 31 leaves per tree. I kept the outcomes unclipped for
        scoring so the tails would count.
      </p>
      <pre>{`# One permutation, with fixed row positions
rng = np.random.default_rng(10_000 + seed)
shuffled = y.copy()
for idx in month_groups:
    shuffled[idx] = y[rng.permutation(idx)]

# After fitting, score the same rows twice
a = shuffled[rows].mean()
b = y[rows].mean()`}</pre>
      <p>
        One detail I missed in my first description: the seed also changes the
        training subsample. The gap between A and B is paired within a run, but
        the spread across runs includes both sources of randomness. To isolate
        the effect of shuffling alone, I’d hold the training indices fixed.
      </p>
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
      <PermutationMath />
    </Post>
  );
}
export function Walk() {
  return (
    <Post part={4}>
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
      <h2>The resampling loop</h2>
      <p>
        I used a circular block bootstrap. A block that starts two days before
        the end of the series wraps to the beginning. That gives every session
        the same chance of appearing, at the price of an artificial boundary
        between the last and first days.
      </p>
      <pre>{`def interval(delta, block):
    rng = np.random.default_rng(42)
    n = len(delta)
    k = (n + block - 1) // block
    draws = np.empty(10_000)
    for i in range(len(draws)):
        start = rng.integers(n, size=k)
        ix = start[:, None] + np.arange(block)
        draws[i] = delta[ix.ravel()[:n] % n].mean()
    return np.percentile(draws, [2.5, 97.5])`}</pre>
      <table>
        <thead>
          <tr>
            <th>Block length</th>
            <th>2.5%</th>
            <th>97.5%</th>
          </tr>
        </thead>
        <tbody>
          {[
            [1, -2.11, 19.87],
            [5, -2.07, 20.08],
            [20, -2.6, 20.58],
          ].map(([b, l, h]) => (
            <tr key={b}>
              <td>
                {b} {b === 1 ? "day" : "days"}
              </td>
              <td>{l.toFixed(2)} bp</td>
              <td>{h.toFixed(2)} bp</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        These intervals condition on the saved predictions. They don’t include
        uncertainty from choosing the training schedule or fitting a new set of
        models.
      </p>
      <BlockMath />
    </Post>
  );
}
export function Costs() {
  const [cost, setCost] = useState(4);
  return (
    <Post
      part={6}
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
      <h2>The denominator under a flat fee</h2>
      <p>
        The sample standard deviation was 153.68 bp. Dividing by √995 gives a
        standard error of 4.87 bp. A constant cost changes the numerator of the
        daily t-statistic but leaves the denominator alone. At 4 bp I get (6.18
        − 4) / 4.87 ≈ 0.45.
      </p>
      <pre>{`net = gross - cost
wins = np.count_nonzero(net > 0)
se = net.std(ddof=1) / np.sqrt(net.size)
t = net.mean() / se`}</pre>
      <p>
        With varying costs, Var(R − C) = Var(R) + Var(C) − 2 Cov(R, C). If costs
        spike on the worst days, that covariance is negative and the net results
        spread out further. I’d need paired cost and return observations to
        estimate it.
      </p>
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
      <CostMath />
    </Post>
  );
}

export function Clusters() {
  return (
    <Post part={8}>
      <h2>Three numbers for the same mean</h2>
      <p>
        I went back to the saved monthly refits from{" "}
        <Link to="/notes/walk-forward">part four</Link>. This time I used the
        full 2017–2026 evaluation, including the years before the frozen model’s
        test period. I didn’t train anything. I kept one score per session and
        changed a single argument to the standard error calculation.
      </p>
      <p>
        Each time, the average was 9.31 basis points above the benchmark. What
        moved was the uncertainty around it. If two days share an instrument,
        some of the error might repeat. If they share a month, a common market
        shock might matter more.
      </p>
      <table>
        <thead>
          <tr>
            <th>Group by</th>
            <th>Groups</th>
            <th>SE (bp)</th>
            <th>Mean / SE</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Day", 2502, 2.68, 3.48],
            ["Month", 120, 2.57, 3.62],
            ["Instrument", 16, 3.61, 2.58],
          ].map((row) => (
            <tr key={row[0]}>
              {row.map((v) => (
                <td key={v}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Grouping by month actually lowered the standard error a little. Errors
        of opposite signs can cancel within a month. With instrument groups, the
        standard error rose by 35% relative to the daily calculation.
      </p>
      <h2>The line I had to change</h2>
      <p>
        My original helper summed the raw scores within each group, squared
        those sums, then added them up. That measures dispersion around a
        hypothesized mean of zero. To estimate the sampling error around the
        fitted mean, I needed to subtract that mean <em>before</em> grouping.
      </p>
      <pre>{`import numpy as np

def clustered_mean(y, group):
    y = np.asarray(y, dtype=float)
    _, g = np.unique(group, return_inverse=True)
    u = np.bincount(g, weights=y - y.mean())
    G = u.size
    if G < 2:
        raise ValueError("need two or more groups")
    variance = G / (G - 1) * (u @ u) / y.size**2
    return y.mean(), np.sqrt(variance)`}</pre>
      <p>
        That function fits an intercept only. Each element of <code>u</code> is
        the sum of residuals in one group. The dot product squares those totals,
        so it includes every within-group cross product. The factor G / (G − 1)
        is a finite-group correction. Give every day its own ID and the formula
        reduces to the sample standard deviation divided by √N.
      </p>
      <p>
        Here’s an easy mistake to make with unequal group sizes. If one
        instrument appears on 100 days, its residual sum is its raw sum minus{" "}
        <em>100 × 9.31</em>, not its raw sum minus 9.31. On these data, changing
        the centering moved the instrument-level ratio from 2.09 to 2.58. I’d
        label the old calculation separately if I were testing a zero-mean null.
      </p>
      <h2>Where the 80.4% came from</h2>
      <p>
        I divided each squared residual sum by the sum of all sixteen squares.
        The largest contributions were 44.8% and 35.6%. A large negative
        residual sum counts just as much as a positive one of the same size.
        Those percentages tell me where the variance estimate comes from. They
        say nothing about which instruments were profitable.
      </p>
      <p>
        As a second check, I dropped one instrument at a time and recomputed the
        mean of the remaining days. Across sixteen runs the mean ranged from
        6.74 to 11.87 bp. That’s a sensitivity range, not a confidence interval.
        I didn’t retrain the model or replace any dropped observations.
      </p>
      <p>
        I’d now put the group count beside any t-statistic I report. Sixteen
        groups leave very little room for two to dominate, and instruments
        exposed to the same market can still move together. I wouldn’t use a
        conventional normal cutoff to settle the question here.
      </p>
      <ClusterMath />
    </Post>
  );
}

function TailPlot() {
  return (
    <>
      <line
        x1="174"
        x2="174"
        y1="9"
        y2="151"
        stroke="currentColor"
        opacity=".45"
      />
      {["All days", "Drop best", "Drop worst", "Drop both"].map((label, i) => {
        const value = [6.18, -12.24, 24.23, 5.79][i];
        return (
          <g key={label} transform={`translate(0 ${24 + i * 36})`}>
            <text x="2" y="4">
              {label}
            </text>
            <rect
              x={174 + Math.min(0, value) * 5}
              width={Math.abs(value) * 5}
              y="-6"
              height="12"
              fill={i === 3 ? "#476d95" : "currentColor"}
              opacity={i === 3 ? 1 : 0.55}
            />
            <text x="350" textAnchor="end" y="4">
              {value.toFixed(2)}
            </text>
          </g>
        );
      })}
      {[-15, 0, 15].map((v) => (
        <text key={v} x={174 + 5 * v} y="166" textAnchor="middle">
          {v} bp
        </text>
      ))}
    </>
  );
}

export function Tails() {
  return (
    <Post part={2}>
      <h2>The 50 days I kept</h2>
      <p>
        My first instinct was to ask if a few spectacular days had carried the
        whole backtest. I sorted the 995 daily scores from the frozen model and
        cut off the top 50. That left me with a negative average and a fairly
        obvious problem. I’d kept every single terrible day.
      </p>
      <p>
        For symmetry I ran the opposite test. Removing just the worst 50 pushed
        the mean up to 24.23 bp. I could tell two completely different stories
        about the same model depending on which end I covered up.
      </p>
      <pre>{`x = np.sort(daily_scores)
k = 50
low, middle, high = x[:k], x[k:-k], x[-k:]
for group in (low, middle, high):
    print(len(group), group.mean())`}</pre>
      <h2>Where the 6.18 came from</h2>
      <p>
        The bottom 50 averaged −335.08 bp. The top 50 averaged +354.31. Together
        they contributed just 0.97 bp to the full mean, calculated as 50 ×
        (354.31 − 335.08) / 995. The other 895 sessions supplied the remaining
        5.21 bp.
      </p>
      <p>
        Why does the chart say 5.79 for the middle? I divided the same sum by
        895 there. It took writing out the denominators for me to see why those
        numbers should differ.
      </p>
      <p>
        I’d keep both tails in the main result. I only know which days to drop
        after I’ve seen their scores. What I learned from trimming is narrower.
        Even with the outer tenth gone, there’s still a positive average to
        explain. My next question was how easily a randomized model could
        produce one.
      </p>
      <TrimMath />
    </Post>
  );
}

function PairPlot() {
  const x = (r) => 44 + 350 * r;
  const y = (r) =>
    143 -
    19 *
      (Math.sqrt(4.87213 ** 2 + 4.84962 ** 2 - 2 * r * 4.87213 * 4.84962) - 3);
  return (
    <>
      {[3, 5, 7].map((v) => (
        <g key={v}>
          <text x="23" y={147 - (v - 3) * 19}>
            {v}
          </text>
          <path
            d={`M40 ${143 - (v - 3) * 19}h296`}
            stroke="currentColor"
            opacity=".18"
          />
        </g>
      ))}
      <polyline
        points={Array.from(
          { length: 81 },
          (_, i) => x(i / 100) + "," + y(i / 100),
        ).join(" ")}
        fill="none"
        stroke="#476d95"
        strokeWidth="2"
      />
      {[0, 0.34346, 0.8].map((r, i) => (
        <g key={r}>
          <circle cx={x(r)} cy={y(r)} r="3.5" fill="#476d95" />
          <text textAnchor={i === 2 ? "end" : "start"} x={x(r)} y={y(r) - 12}>
            {["Independent · 6.87", "Observed · 5.57", ""][i]}
          </text>
          <text x={x(r)} y="158" textAnchor="middle">
            {r.toFixed(2)}
          </text>
        </g>
      ))}
      <text x="180" y="177" textAnchor="middle">
        Assumed correlation between daily scores
      </text>
    </>
  );
}

export function Pairing() {
  return (
    <Post part={5}>
      <h2>One date, two scores</h2>
      <p>
        Suppose the frozen model scores −90 bp on Tuesday and the refit scores
        −85. On Wednesday they score +70 and +75. I’d be nervous about
        predicting either level. I know the refit’s advantage in this little
        example exactly. It’s five on both days.
      </p>
      <p>
        That’s the intuition behind a paired comparison. On the 995 dates the
        models shared, their scores had a correlation of 0.343. Some of the
        variation disappears when I subtract one score from the other.
      </p>
      <pre>{`# Both Series have a unique session date as index.
a, b = frozen.align(refit, join="inner")
assert a.index.is_unique and len(a) == 995
assert a.notna().all() and b.notna().all()

independent = np.hypot(a.sem(), b.sem())
paired = (b - a).sem()`}</pre>
      <h2>The term I’d lose by shuffling one column</h2>
      <p>
        The two standard errors were 4.87 and 4.85 bp. Treating the models as
        independent gives √(4.87² + 4.85²), about 6.87 bp. Inside that square
        root I can subtract twice the correlation times the two standard errors.
        Using the unrounded inputs gives 5.57 bp.
      </p>
      <p>
        The curve holds the two individual standard errors fixed. Only the point
        at 0.343 comes from my observed correlation. If the models moved in
        opposite directions, pairing could actually increase the standard error.
      </p>
      <p>
        There’s a second assumption hiding in that last line of Python. It
        treats Tuesday and Wednesday as independent. For the interval in the{" "}
        <Link to="/notes/walk-forward">retraining comparison</Link>, I kept
        consecutive dates together in blocks as well.
      </p>
      <PairMath />
    </Post>
  );
}

const monthlyMeans = [
  3, 62.7, -47.11, -35.54, 19.4, 57.18, 46.15, 81.27, -6.36, 23.45, 52.11, 3.61,
  30.04, 21.55, -117.57, 26.39, 3.35, -34.71, 16.64, -10.68, -22.06, -6.32,
  -31.49, 12.02, -24.14, 109.95, -58.93, 23.92, 10.51, 10.45, -6, 14.08, -21.14,
  -42.65, -30.88, 30.49, -40.07, 42.56, 20.29, -10.2, 22.59, -37.38, 51.38,
  17.49, 8.23, 11.5, 28.27, 20.47,
];
function MonthPlot() {
  return (
    <>
      {[-100, 0, 100].map((v) => (
        <g key={v}>
          <text x="29" textAnchor="end" y={86 - v * 0.57}>
            {v}
          </text>
          <path
            d={`M34 ${82 - v * 0.57}h320`}
            stroke="currentColor"
            opacity={v === 0 ? 0.6 : 0.15}
          />
        </g>
      ))}
      {monthlyMeans.map((v, i) => (
        <rect
          key={i}
          x={36 + i * 6.6}
          width="5"
          y={82 - Math.max(0, v) * 0.57}
          height={Math.abs(v) * 0.57}
          fill={v > 0 ? "#476d95" : "currentColor"}
          opacity={v > 0 ? 1 : 0.58}
        />
      ))}
      {[2023, 2024, 2025, 2026].map((v, i) => (
        <text key={v} x={74 + i * 79.2} y="170" textAnchor="middle">
          {v}
        </text>
      ))}
    </>
  );
}

export function Months() {
  return (
    <Post part={7}>
      <h2>January was enough to see it</h2>
      <p>
        I went back to January 2023, the first month in the frozen model’s
        sample. Just eight of twenty sessions finished above the benchmark. Add
        up the scores, though, and the month came out about 60 bp ahead, or 3 bp
        per day.
      </p>
      <p>
        Counting signs throws away size. A positive month can have a minority of
        positive days. That happened five times here. I wanted the exact count
        because it’s easy to look at a blue bar and picture a run of good days.
      </p>
      <pre>{`# One gross score per session, indexed by date
groups = scores.groupby(scores.index.to_period("M"))
monthly = groups.mean()
hit_rate = groups.apply(lambda x: (x > 0).mean())
print(((hit_rate < .5) & (monthly > 0)).sum())`}</pre>
      <h2>What gets one vote?</h2>
      <p>
        Give each day a vote and 50.4% are positive. Give each calendar month a
        vote and it’s 62.5%. I used the gross scores here so you can compare the
        counts directly with the opening paragraph of the{" "}
        <Link to="/notes/costs">cost study</Link>.
      </p>
      <p>
        Changing the weights barely moved the average score. The simple average
        of the 48 bars was 6.20 bp. Weight each bar by its session count and I
        get the original 6.18 back. Each bar is an average daily score, not a
        compounded monthly return.
      </p>
      <p>
        The last bar only covers 14 sessions through December 18. Drop it and I
        get 29 positive months out of 47. I’d report the count alongside the
        chart. A single percentage hides how different March 2024 and February
        2025 were, and it tells me very little about whether adjacent months are
        independent.
      </p>
      <CalendarMath />
    </Post>
  );
}
