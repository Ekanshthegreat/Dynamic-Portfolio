import React from "react";
import { Link } from "react-router-dom";
import External from "../components/External";

export default function StrataDB() {
  return (
    <article className="page">
      <Link className="back" to="/#Projects">
        ← Selected work
      </Link>
      <p className="eyebrow">Storage engines / Rust</p>
      <h1>StrataDB</h1>
      <p className="subtitle">
        What price could a program have seen before a correction arrived?
      </p>
      <div className="actions">
        <External
          className="button"
          href="https://ekanshthegreat.github.io/StrataDB/"
        >
          Try the log walkthrough
        </External>
        <External
          className="text-link"
          href="https://github.com/Ekanshthegreat/StrataDB"
        >
          View source on GitHub
        </External>
      </div>
      <img
        className="work-shot"
        src="/previews/stratadb.jpg"
        alt="StrataDB’s interactive write-ahead log walkthrough"
      />
      <div className="prose">
        <h2>Two clocks, one query</h2>
        <p>
          A quote can arrive after a trade even if its exchange timestamp is
          earlier. In the replay example I use exchange time to order quotes and
          the journal sequence to limit what each trade could have seen. A later
          correction changes future queries while preserving the original
          answer.
        </p>
        <h2>Recovery and verification</h2>
        <p>
          A single writer appends checksummed records to a log. Reopening the
          log rebuilds a sorted index of keys and versions in memory. Reads use
          binary search within a key’s history. Restart cost grows with the log.
        </p>
        <p>
          In a separate experiment I compared live and recovered lookups with a
          DuckDB query over Parquet. All 419 trade lookups agreed across two
          synthetic datasets. This checks correctness on those inputs, not
          throughput.
        </p>
        <External
          className="text-link"
          href="https://github.com/Ekanshthegreat/StrataDB/pull/25"
        >
          Inspect the replay experiment
        </External>
      </div>
    </article>
  );
}
