import { paths, Chart, Stamp } from "./Series";
import pages from "../content/pages.json";
import React from "react";
import { Link } from "react-router-dom";
import "./blogs.css";

export default function Blogs() {
  return (
    <article className="page blog-list">
      <Link className="back" to="/">
        ← Ekansh Chawla
      </Link>
      <h1>Blogs</h1>
      <p className="series-intro">
        Eight notes from a single backtest. I started with a timing bug and ended
        up questioning how I was comparing models.
      </p>
      {paths
        .map((url, i) => (
          <Link key={url} to={url} className="entry">
            <div>
              <Stamp part={i + 1} />
              <h2>{pages[url].title}</h2>
              <p>{pages[url].description}</p>
            </div>
            <Chart part={i + 1} />
          </Link>
        ))
        .reverse()}
    </article>
  );
}
