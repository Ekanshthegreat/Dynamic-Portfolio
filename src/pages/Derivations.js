import React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

// Only static, author-supplied TeX. Keep MathML alongside the visual output.
function eq(strings) {
  const html = katex.renderToString(strings.raw[0], {
    displayMode: true,
    trust: false,
    strict: "error",
  });
  return (
    <div className="derivation" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export function TimingMath() {
  return (
    <>
      <h2>How much of the future got in?</h2>
      <p>
        I can work it out exactly for the slider above. Call the weighted mean
        before the cutoff A and the mean of the remaining bars B. Let W and V be
        their respective sums of positive weights. Subtracting the available
        mean from the full mean gives
      </p>
      {eq`\frac{WA+VB}{W+V}-A=\frac{V}{W+V}(B-A).`}
      <p>
        With the slider at 18 the two means are 4 and 19. The weights are equal
        in this example, so half the gap leaks into the displayed average. It
        reads 11.5. A one-unit increase in all three future bars moves that
        number by 0.5. The value available at the cutoff stays at 4.
      </p>
      <p>
        There’s a nasty edge case here. If B happens to equal A, the discrepancy
        is zero even though the computation reads the future. That’s why I’d
        deliberately perturb the suffix. For any two continuations u and v of
        the same observed prefix p, I want both the eligible row set S and the
        feature map F to satisfy
      </p>
      {eq`\begin{aligned}S_t(p,u)&=S_t(p,v),\\ F_t(i;p,u)&=F_t(i;p,v)\quad(i\in S_t).\end{aligned}`}
      <pre>{`left = snapshot(prefix, suffix, cutoff)
right = snapshot(prefix, perturbed, cutoff)
assert left.index.is_unique and right.index.is_unique
assert left.index.sort_values().equals(
    right.index.sort_values()
)
np.testing.assert_allclose(
    left, right.loc[left.index, left.columns],
    atol=tol_bp, rtol=0, equal_nan=True
)`}</pre>
      <p>
        I’d change future prices and delete future rows in separate tests,
        keeping row IDs stable. The first catches a bad aggregate. The second
        catches a filter that needed to see the close. Both tests require the
        prefix to be defined by when a record became available, including any
        corrections.
      </p>
    </>
  );
}

export function TrimMath() {
  return (
    <>
      <h2>What’s the error bar on 5.79?</h2>
      <p>
        I was tempted to take the standard deviation of the middle 895
        observations and divide by √895. That treats the two cutoffs as known.
        Draw another sample and the 51st smallest observation moves too.
      </p>
      <p>
        Write the ordered scores as x₍₁₎ through x₍ₙ₎. After dropping k from
        each side I have h = n − 2k scores. The trimmed mean T and the values W
        used to estimate its uncertainty are different objects.
      </p>
      {eq`T=\frac{1}{h}\sum_{j=k+1}^{n-k}x_{(j)}`}
      {eq`W_i=\min\{x_{(n-k)},\max(x_i,x_{(k+1)})\}`}
      <p>
        For W I kept all 995 positions and pinned the outer observations to
        −237.09 and +251.11 bp. Those are the two retained endpoints. With s²
        denoting the sample variance of the resulting Winsorized series, the
        independent-session approximation is
      </p>
      {eq`\widehat{\mathrm{SE}}(T)=s_W\sqrt{\frac{n-1}{h(h-1)}}.`}
      <pre>{`n, h = len(x), len(x) - 2*k
w = np.clip(x, x[k], x[-k-1])  # x is sorted
se = w.std(ddof=1) * np.sqrt((n-1)/(h*(h-1)))`}</pre>
      <p>
        I get 4.58 bp. A rough normal interval is 5.79 ± 1.96 × 4.58, or about
        −3.2 to 14.8 bp. The trimmed estimate looks stable across those cuts and
        still has a lot of sampling uncertainty. For dependent days I’d resample
        blocks in date order and sort inside each draw. Sorting first would put
        all the bad days together.
      </p>
    </>
  );
}

export function PermutationMath() {
  return (
    <>
      <h2>How much can 200 runs resolve?</h2>
      <p>
        For each random fit b, let Iᵦ be its selected row IDs and πᵦ the
        within-month permutation. The same selection appears in both averages,
        so subtracting them is particularly useful.
      </p>
      {eq`A_b-B_b=\frac{1}{|I_b|}\sum_{i\in I_b}(y_{\pi_b(i)}-y_i)`}
      <p>
        Holding the IDs fixed within a pair removes one source of variation. I
        can’t recover the uncertainty of that difference by adding the variances
        in the two table rows. I’d need their covariance, or just the 200 paired
        differences.
      </p>
      <p>
        Now freeze the observed threshold at its unrounded value. Let q be the
        probability that another randomized run clears it, conditional on this
        dataset and randomization scheme. For independent seeds the count K is
        binomial. In the shuffled column I observed K = 0.
      </p>
      {eq`\Pr(K=0\mid q)=(1-q)^{200}`}
      {eq`q_{95}=1-0.05^{1/200}\approx 0.0149`}
      <p>
        Even zero hits leaves a one-sided 95% upper bound of 1.49% on that
        simulation probability. For the historical column I estimate q as
        31/200. The Monte Carlo standard error is about 2.56 percentage points.
      </p>
      {eq`\sqrt{\frac{0.155(1-0.155)}{200}}\approx0.0256`}
      <p>
        The familiar add-one rank calculation gives 1/201 and 32/201. Calling
        either an exact permutation p-value would require the observed statistic
        and randomized statistics to be exchangeable under the null. A monthly
        shuffle can break dependence between rows on the same day. More seeds
        would tighten the Monte Carlo error without repairing that assumption.
      </p>
    </>
  );
}

export function BlockMath() {
  return (
    <>
      <h2>How much weight did 2024 actually have?</h2>
      <p>
        I kept mixing up the annual mean with its contribution to the pooled
        mean. Let d be the refit score minus the frozen score. For a year y
        containing nᵧ sessions, the two calculations I need are
      </p>
      {eq`\bar d=\sum_y\frac{n_y}{N}\bar d_y,\qquad
 \bar d_{-y}=\frac{N\bar d-n_y\bar d_y}{N-n_y}.`}
      <p>
        2024 had 252 of the 995 dates, just over a quarter. Its contribution was
        8.503 bp, leaving 0.463 bp from the other years. Divide 8.503 by the
        unrounded pooled gap and I get 94.84%. When I actually delete 2024, the
        denominator falls to 743. That’s how 0.463 becomes 0.62.
      </p>
      <h2>Why the block length enters the variance</h2>
      <p>
        If differences L days apart have covariance γ(L) and that covariance
        depends only on the lag, expanding the variance of their sum gives
      </p>
      {eq`N\,\mathrm{Var}(\bar d)=\gamma(0)+2\sum_{j=1}^{N-1}\left(1-\frac jN\right)\gamma(j).`}
      <p>
        There are N − j pairs at lag j, each counted twice. Shuffling individual
        days removes those pairs. In a block of length five, four of the five
        possible positions have their next neighbor inside the block. Only one
        position keeps its neighbor four days away.
      </p>
      <p>
        I checked the standard deviation of the 10,000 bootstrap means as well
        as the endpoints. It was 5.58, 5.61 and 5.91 bp for blocks of one, five
        and twenty sessions respectively. That’s a fairly small change compared
        with deleting a whole year. A stationary block model can preserve nearby
        shocks while still missing a shift in the average between years.
      </p>
    </>
  );
}

export function PairMath() {
  return (
    <>
      <h2>A second way to get the error bar</h2>
      <p>
        I used a covariance estimate as a cross-check on the bootstrap. Start
        with paired differences d and subtract their sample mean. The sample
        covariance between the two models was 8,074.75 bp². Twice that amount
        disappears from the variance of their difference, leaving a daily
        standard deviation of 175.70 bp.
      </p>
      {eq`s_d^2=s_a^2+s_b^2-2s_{ab}`}
      <p>
        Then I estimated the lag covariances of the differences themselves. I
        divide by N even though the number of overlapping pairs gets smaller as
        j increases.
      </p>
      {eq`u_t=d_t-\bar d,\qquad \hat\gamma_j=\frac1N\sum_{t=j+1}^{N}u_t u_{t-j}`}
      <p>
        The Newey–West estimate below gives distant pairs progressively less
        weight. At a maximum lag L of four, the weights on lags one through four
        are 0.8, 0.6, 0.4 and 0.2, just like the neighbor fractions in a
        five-day block.
      </p>
      {eq`\widehat V_L=\frac1N\left[\hat\gamma_0+2\sum_{j=1}^L\frac{L+1-j}{L+1}\hat\gamma_j\right]`}
      <pre>{`def mean_se(d, L):
    u = np.asarray(d, dtype=float)
    n = len(u)
    assert 0 <= L < n and np.isfinite(u).all()
    u = u - u.mean()
    total = u @ u
    for j in range(1, L+1):
        weight = 1 - j/(L+1)
        total += 2 * weight * (u[j:] @ u[:-j])
    return np.sqrt(total) / n`}</pre>
      <p>
        In chronological order, I get 5.57, 5.66 and 5.92 bp at lags 0, 4 and
        19. The five-day bootstrap gave 5.61. I wouldn’t expect exact equality.
        The bootstrap wraps the sample at the ends and uses a finite number of
        draws. This calculation does neither. Both assume the historical
        dependence is informative about another sample.
      </p>
    </>
  );
}

export function CostMath() {
  return (
    <>
      <h2>Two different break-even costs</h2>
      <p>
        The average crosses zero near 6.18 bp. If I want a majority of days to
        stay positive, my limit is much lower. Write F for the empirical
        cumulative distribution of the gross scores. The fraction still positive
        after a charge c is
      </p>
      {eq`H(c)=1-\hat F(c)=\frac1N\sum_{i=1}^N\mathbf{1}\{x_i>c\}.`}
      <p>
        The strict inequality means a day that exactly covers its cost drops
        out. The median here is the 498th sorted score, just 0.8631 bp. At that
        charge at most 497 days are positive. By 4 bp the count is 490.
      </p>
      {eq`H(0)-H(4)=\frac{501-490}{995}\approx 1.11\%.`}
      <p>
        That’s a drop of 1.11 percentage points in frequency. The relative drop
        in the mean is 4 / 6.1765 ≈ 64.76%. Every score pays the charge even if
        almost none cross zero.
      </p>
      <pre>{`x = np.sort(gross)
fees = np.array([0., np.median(x), 4.])
positive = len(x) - np.searchsorted(
    x, fees, side="right"
)`}</pre>
      <p>
        Sorting costs O(N log N) once. Each threshold then needs a binary
        search. I can price a grid of M fees in O(M log N) time without
        allocating an N by M matrix of net scores.
      </p>
      <p>
        For unequal turnover I’d replace c by c times qᵢ, where qᵢ is the amount
        charged in units of a reference position. Setting the mean to zero gives
        a different threshold.
      </p>
      {eq`c^*=\frac{\sum_i x_i}{\sum_i q_i}\quad (\textstyle\sum_i q_i>0)`}
      <p>
        The slider assumes qᵢ = 1 throughout. I don’t have measured turnover or
        fills for this ranking exercise, so I can’t estimate that last threshold
        for live orders.
      </p>
    </>
  );
}

const counts = [
  24, 25, 23, 24, 28, 28, 31, 28, 28, 29, 28, 26, 28, 28, 28, 29, 29, 28, 30,
  27, 26,
];

export function CalendarMath() {
  return (
    <>
      <h2>What if a month began six sessions later?</h2>
      <p>
        I replaced calendar months with nonoverlapping blocks of 21 sessions.
        Starting from the first observation gives 24 positive blocks out of 47.
        Skip the first six dates and I get 31. I didn’t change a single daily
        score.
      </p>
      {eq`K_s=\left\lfloor\frac{995-s}{21}\right\rfloor,\quad
 B_{s,j}=\frac1{21}\sum_{i=0}^{20}x_{s+21j+i}`}
      <p>
        I index sessions from zero. For each offset s from 0 to 20, I count
        blocks with a strictly positive mean, dropping any incomplete block at
        the end.
      </p>
      <pre>{`x = np.asarray(scores.sort_index())
for s in range(21):
    k = (len(x)-s)//21
    blocks = x[s:s+21*k].reshape(k, 21)
    print(s, (blocks.mean(axis=1) > 0).sum(), k)`}</pre>
      <figure>
        <figcaption>
          Positive blocks as a fraction of complete blocks
        </figcaption>
        <svg
          className="curve"
          viewBox="0 0 360 140"
          role="img"
          aria-label="The positive fraction ranges from 23 of 47 at offset two to 31 of 47 at offset six."
        >
          {[50, 60, 70].map((v) => (
            <g key={v}>
              <text x="2" y={104 - 4 * (v - 50)}>
                {v}%
              </text>
              <path
                d={`M32 ${100 - 4 * (v - 50)}h320`}
                stroke="currentColor"
                opacity=".2"
              />
            </g>
          ))}
          {counts.map((v, i) => (
            <circle
              key={i}
              cx={38 + 15 * i}
              cy={300 - (400 * v) / Math.floor((995 - i) / 21)}
              r="3"
              fill="#476d95"
            />
          ))}
          {[0, 5, 10, 15, 20].map((i) => (
            <text key={i} x={38 + 15 * i} y="123" textAnchor="middle">
              {i}
            </text>
          ))}
          <text x="185" y="138" textAnchor="middle">
            Sessions skipped at the start
          </text>
        </svg>
      </figure>
      <p>
        The denominator changes at offset nine. I get 47 complete blocks up to
        offset eight and 46 thereafter. The low was 48.9% at offset two, the
        high 66.0% at offset six. Different offsets also discard different
        observations at the edges.
      </p>
      <p>
        Adjacent offsets reuse twenty of the same twenty-one observations in
        corresponding blocks. I’d be counting almost the same evidence
        repeatedly if I pooled all those blocks into a binomial test. I use the
        spread as a sensitivity check on where I drew the lines.
      </p>
    </>
  );
}

export function ClusterMath() {
  return (
    <>
      <h2>Sixteen groups, but how concentrated?</h2>
      <p>
        Let n<sub>g</sub> be the number of dates assigned to instrument g and U
        <sub>g</sub> its residual sum. In an intercept-only regression the slope
        of the estimating equation has magnitude N. Dividing the group sums by N
        gives their contributions to the error in the mean. Squaring and adding
        gives the cluster variance estimate with a small-sample multiplier.
      </p>
      {eq`U_g=\sum_{i\in g}(y_i-\bar y),\quad
 \widehat V=\frac G{G-1}\frac{\sum_g U_g^2}{N^2}`}
      <p>
        The sum of squares came to 76,462,415 bp². Multiplying by 16/15, taking
        the square root and dividing by 2,502 gives 3.61 bp. The cross terms are
        easier to see with a two-day example. Residuals of +10 and +10
        contribute 400 when grouped and 200 when separate. Change the second to
        −10 and the grouped contribution vanishes.
      </p>
      <p>
        I wanted one number to summarize the long, thin right side of the plot.
        I used the reciprocal of the sum of squared variance shares.
      </p>
      {eq`p_g=\frac{U_g^2}{\sum_h U_h^2},\qquad C=\frac1{\sum_g p_g^2}`}
      <p>
        If all 16 groups contributed equally, C would be 16. If a single group
        carried the entire sum of squares, it would be 1. Here I get 2.96.
        That’s the concentration of about three equal contributions. I wouldn’t
        plug 2.96 into a t distribution as degrees of freedom.
      </p>
      <h2>Deleting a group without refitting</h2>
      {eq`\bar y_{-g}-\bar y=-\frac{U_g}{N-n_g}`}
      <p>
        Subtract the group’s raw total from the overall total and divide by the
        remaining count to get this identity. It explains why the tallest bar
        needn’t move the mean furthest. Deleting a larger group also removes
        more of the denominator.
      </p>
      <pre>{`n = np.bincount(g)
share = u**2 / (u @ u)
concentration = 1 / (share @ share)
leave_one_out = y.mean() - u / (len(y) - n)
assert np.isclose(u.sum(), 0, atol=1e-7)`}</pre>
      <p>
        All of this still assumes independence across instruments for the
        variance calculation. A shock shared across instruments could violate
        that assumption. The concentration calculation tells me which terms
        dominate the estimate, without testing whether those terms are
        independent.
      </p>
    </>
  );
}
