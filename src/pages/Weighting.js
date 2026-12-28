import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Stamp, Next } from "./Series";
import { AuditChart } from "./Blogs";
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
              fill={i < 3 ? "#299b93" : "#ce7040"}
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
      <h1>The backtest that knew too much</h1>
      <p>
        A model in my Python research pipeline looked convincing until I
        replayed its inputs. One feature could see past the decision time.
        Rebuilding it from earlier observations dropped the daily t-statistic
        from 3.61 to 1.27.
      </p>
      <figure>
        <figcaption>One input changed across four training runs</figcaption>
        <AuditChart />
      </figure>
      <h2>How a clean train/test split missed it</h2>
      <p>
        I trained on data through November 2022 and evaluated from January 2023
        onward. That gap kept the training dates separate. But inside each test
        day, a preprocessing step used a fixed block of observations. For an
        early decision, the block extended into the future.
      </p>
      <p>
        Here’s a smaller version using a mean. Drag the slider. The first three
        observations stay fixed, so any change in the value passed to the model
        at that point exposes a dependency on the future.
      </p>
      <Replay />
      <h2>First, check the answer key</h2>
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
      <h2>Replay the inputs, then retrain</h2>
      <p>
        For 616 historical rows across six sessions, the audit masked every bar
        at or after the decision before recomputing the inputs. Of 30 columns,
        29 agreed within 0.002 basis points. The remaining column differed by up
        to 61.6 basis points. A basis point is one hundredth of a percentage
        point.
      </p>
      <pre>{`# Test each input before scoring the row
past = bars[bars.time < decision]
replayed = features(past)
error = abs(stored_row - replayed)
flagged = error > tolerance`}</pre>
      <p>
        That check locates a mismatch. To measure its effect, I retrained the
        same model on the same split four times. Each run used the same
        corrected target and evaluation procedure. The chart shows the mean
        daily result divided by its estimated standard error.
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
      <h2>What I would trust</h2>
      <p>
        Removing the column entirely gave a higher t-statistic than repairing
        it. That surprised me. The model could still rank candidates without the
        input, but all three alternatives had intervals spanning zero. I retired
        the original result as evidence for the model. This comparison alone
        can’t establish whether the remaining effect is real.
      </p>
      <p>
        There’s another way future data can sneak in. A filter that drops rows
        when a later observation is missing changes who gets scored. The audit
        held that filter fixed. My next check would rebuild the eligible set at
        each cutoff and compare row IDs before comparing any values.
      </p>
      <p className="byline">
        The chart and table summarize one historical model audit from a private
        backtesting project. The slider and pseudocode illustrate the test. The
        intervals describe individual runs and do not account for model
        selection.
      </p>
      <Next part={1} />
    </article>
  );
}
