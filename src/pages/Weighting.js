import { TimingMath } from "./Derivations";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Stamp, Next, Chart } from "./Series";

import "./weighting.css";

function Replay() {
  const [future, setFuture] = useState(18);
  const bars = [3, 5, 4, future, future + 2, future + 1];
  const average = (values) =>
    (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  return (
    <figure>
      <figcaption>Try changing the future · illustrative data</figcaption>
      <svg
        className="curve"
        viewBox="0 0 320 114"
        role="img"
        aria-label="Three fixed observations followed by three adjustable observations"
      >
        {bars.map((v, i) => (
          <g key={i}>
            <rect
              x={12 + 51 * i}
              y={89 - v * 3}
              width="39"
              height={v * 3}
              fill={i < 3 ? "currentColor" : "var(--ink-accent)"}
            />
            <text x={31 + 51 * i} y={85 - v * 3} textAnchor="middle">
              {v}
            </text>
          </g>
        ))}
        <path d="M159 3V93" stroke="currentColor" strokeDasharray="3 3" />
        <text x="42" y="108">
          Available
        </text>
        <text x="212" y="108">
          Future
        </text>
      </svg>
      <label htmlFor="future">First future observation</label>
      <input
        id="future"
        type="range"
        min="1"
        max="22"
        value={future}
        onChange={(e) => setFuture(Number(e.target.value))}
      />
      <output className="result">
        Full window mean {average(bars)} · Past only {average(bars.slice(0, 3))}
      </output>
    </figure>
  );
}
export default function Weighting() {
  return (
    <article className="page weighting">
      <Link className="back" to="/blogs">
        ← Blogs
      </Link>
      <Stamp part={1} />
      <h1>One column was reading ahead</h1>
      <p>
        The model averaged 20.28 basis points above its benchmark. I changed how
        one input was calculated, trained it again on the same dates, and got
        6.18. Both runs used the same corrected benchmark.
      </p>
      <figure>
        <figcaption>
          Daily mean and 95% bootstrap interval, in basis points
        </figcaption>
        <Chart part={1} />
      </figure>
      <h2>A month between training and testing</h2>
      <p>
        I left December 2022 out of the data. Training ended in November and
        testing began in January. That gap was useless against a bug inside a
        single morning.
      </p>
      <p>
        One calculation used a fixed window of prices. For early decisions the
        end of that window was still in the future. Here’s a toy version using a
        mean. Move the blue bars. If the decision happened after the third bar,
        the only average available then was 4.
      </p>
      <Replay />
      <h2>A second bug in the benchmark</h2>
      <p>
        Before comparing models, I rebuilt the target from raw prices. I wanted
        to know how much an asset moved relative to the market over the same
        period. The stored calculation subtracted a market move that had already
        happened from an asset move that came later.
      </p>
      <p>
        Suppose an asset gains 8 basis points while the market gains 6. Its
        relative gain is 2. If the market had fallen 5 before the decision,
        using that earlier return gives 13 instead. The model could learn the
        wrong task even with perfectly timed inputs.
      </p>
      <p>
        As a check, reconstructing the old calculation matched the stored target
        within 0.00044 basis points on average. That confirmed which window the
        pipeline had used. I aligned the two windows for all four runs.
      </p>
      <h2>Rebuilding a row from scratch</h2>
      <p>
        For 616 historical rows across six sessions, the audit masked every bar
        at or after the decision before recomputing the inputs. Of 30 columns,
        29 agreed within 0.002 basis points. The remaining column differed by up
        to 61.6 basis points. A basis point is one hundredth of a percentage
        point.
      </p>
      <p>
        The test I’d put in CI is prefix invariance. For the same row ID, the
        feature vector at time <em>t</em> should be identical whether the input
        file ends just before <em>t</em> or continues through the close. Here’s
        the NumPy check I’d use after lining up the columns in matching units.
      </p>
      <pre>{`# rows sorted by timestamp, t excluded
end = np.searchsorted(ts, t, side="left")
past = build_features(bars[:end], row_id)
np.testing.assert_allclose(
    past, cached[row_id], rtol=0,
    atol=tol_bp, equal_nan=True
)`}</pre>
      <p>
        The left boundary matters when several updates share a timestamp.
        Including even one update stamped <em>t</em> could change what the model
        sees. The absolute tolerance keeps larger features from getting a more
        forgiving test.
      </p>
      <p>
        That check locates a mismatch. To measure its effect, I retrained the
        same model on the same split four times. Each run used the same
        corrected target and evaluation procedure. The dots show the mean and
        the whiskers span the central 95% of 2,000 daily bootstrap draws. The
        table reports the original zero-centered test statistics, which I
        revisit in <Link to="/notes/clusters">part eight</Link>.
      </p>
      <table>
        <thead>
          <tr>
            <th>Input used</th>
            <th>Daily t</th>
            <th>95% bootstrap interval (bp)</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Original", "3.61", "+9.30 to +31.37"],
            ["Past only", "1.27", "−3.34 to +15.52"],
            ["Removed", "1.74", "−0.73 to +17.12"],
            ["Prior session", "1.19", "−3.07 to +14.64"],
          ].map((row) => (
            <tr key={row[0]}>
              {row.map((v) => (
                <td key={v}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h2>The rows that never made it into the table</h2>
      <p>
        Dropping the input gave a higher t-statistic than repairing it. All
        three alternatives had intervals spanning zero. I couldn’t justify
        keeping the original estimate.
      </p>
      <p>
        There’s still a hole in the test. One filter used later data to decide
        which rows were available. Suppose a quote disappears at noon and the
        pipeline drops that instrument’s entire morning. Every surviving value
        could pass my check. The missing row never gets tested.
      </p>
      <p>
        I’d compare the row IDs produced at the cutoff first, then compare the
        values on matching rows.
      </p>
      <TimingMath />
      <p className="byline">
        These are retrospective ranking results. Selecting the highest score
        after a session ends can use information unavailable at order time. The
        slider and pseudocode illustrate the test. The intervals describe
        individual runs and do not account for model selection.
      </p>
      <Next part={1} />
    </article>
  );
}
