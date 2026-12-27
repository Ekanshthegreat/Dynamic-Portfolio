import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./weighting.css";

const fmt = (value) => (value > 0 ? "+" : "") + value.toFixed(2);

export default function Weighting() {
  const [count, setCount] = useState(4);
  const pooled = (10 * count - 6 - 8) / (count + 2);
  const daily = (10 - 6 - 8) / 3;
  return (
    <article className="page weighting">
      <Link className="back" to="/#Research">
        ← Research &amp; writing
      </Link>
      <p className="eyebrow">Field note · Quantitative research</p>
      <h1>What counts as one observation?</h1>
      <p className="byline">Ekansh Chawla · Python and NumPy</p>
      <p>
        If I gave you six trades that averaged a gain of 4.33 basis points,
        would you expect the average trading day to look good too?
      </p>
      <p>
        Four of those trades happened on the same day. It’s the kind of question
        I check in my private Python backtesting system. Here’s a made-up
        dataset small enough to check by hand.
      </p>
      <figure>
        <figcaption>Three synthetic days · Outcomes in basis points</figcaption>
        {[
          [count, 10],
          [1, -6],
          [1, -8],
        ].map(([n, outcome], i) => (
          <div className="observations" key={i}>
            <span>Day {i + 1}</span>
            <div aria-hidden="true">
              {Array.from({ length: n }, (_, j) => (
                <i key={j} className={i ? "loss" : ""} />
              ))}
            </div>
            <span>
              {n} × {outcome > 0 ? "+" : ""}
              {outcome}
            </span>
          </div>
        ))}
        <label htmlFor="observations">
          Trades on day 1 <strong>{count}</strong>
        </label>
        <input
          type="range"
          min="1"
          max="10"
          id="observations"
          value={count}
          onChange={(event) => setCount(Number(event.target.value))}
        />
        <output aria-live="polite">
          <span>
            Equal weight per trade<strong>{fmt(pooled)} bp</strong>
          </span>
          <span>
            Equal weight per day<strong>{fmt(daily)} bp</strong>
          </span>
        </output>
        <button type="button" onClick={() => setCount(4)}>
          Reset example
        </button>
      </figure>
      <p>
        One basis point is 0.01 percentage points. At the starting values, the
        first calculation divides 40 − 6 − 8 by six trades. The second averages
        each day’s mean, so it divides 10 − 6 − 8 by three days.
      </p>
      <p>
        Set day 1 to a single trade. The two estimates agree. Add one more
        identical trade and the pooled mean turns positive. We’ve observed
        another trade, but we haven’t seen another day.
      </p>

      <h2>Which average would I report?</h2>
      <p>
        For the outcome of a randomly selected trade, I’d use the first. For the
        mean trade outcome on a randomly selected active day, I’d use the
        second. Neither tells me the return on an account. That requires
        position sizes, overlapping exposure, idle capital and costs.
      </p>
      <p>
        Weighting is only half the question. Trades on the same day can share a
        market shock. Treating each as independent can make the uncertainty
        around either estimate look smaller than it is.
      </p>

      <h2>Keeping the day intact</h2>
      <p>
        In my private research code I use NumPy to resample trading days. For a
        trade-weighted estimate, I can keep two numbers per day, the sum of
        outcomes and the count. When I draw a day twice, both numbers travel
        together. Here’s a small implementation of that idea.
      </p>
      <pre>
        <code>{`import numpy as np

def draw_mean(sums, counts, rng):
    days = rng.integers(len(sums), size=len(sums))
    return sums[days].sum() / counts[days].sum()

rng = np.random.default_rng(42)
draw_mean(np.array([40, -6, -8]),
          np.array([4, 1, 1]), rng)`}</code>
      </pre>
      <p>
        Repeated draws give a distribution of possible means. Resampling whole
        days preserves the grouping within a day. If dependence persists across
        days, I also check consecutive blocks. Three days are enough to show the
        arithmetic and far too few to infer a reliable effect.
      </p>

      <h2>What I check before trusting a run</h2>
      <p>
        I separate market replay from statistical analysis. If I change the unit
        I resample, I don’t want to rerun the market simulation or accidentally
        change which observations made it into the test. I cache intermediate
        arrays in NumPy files, then reuse the same observations across
        comparisons. For this mean, I can reduce a whole day to two numbers.
        That shortcut would fail for maximum drawdown, because the order of
        losses matters.
      </p>
      <p>
        I split the data chronologically and leave a gap at the boundary when
        outcomes can overlap. A separate permutation check asks how often a
        result of similar size appears after breaking the pairing between
        observations and outcomes.
      </p>
      <p>
        The easiest mistake is to keep changing the analysis in response to the
        holdout. Once I use a result to make a design choice, I count that
        period as part of development.
      </p>
      <p className="byline">
        The example and code here use invented data. The underlying research and
        its results are private.
      </p>
      <Link className="back" to="/research">
        Related paper · Fewer Rebalances, Lower Costs? →
      </Link>
    </article>
  );
}
