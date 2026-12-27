import React from "react";

export default function Hero({ img }) {
  return (
    <header className="intro" id="About">
      <img alt="Ekansh Chawla" src={img} />
      <div>
        <h1>Ekansh Chawla</h1>
        <h2 className="visually-hidden">About Me</h2>
        <p>
          I build software for market replay, data storage and robotics. I study
          Computing Science at Simon Fraser University (class of 2027) and
          previously worked at AWS, Visier and Amazon.
        </p>
        <nav aria-label="Contact">
          <a href="mailto:eca162@sfu.ca">Email</a>
          <a href="https://github.com/Ekanshthegreat">GitHub</a>
          <a href="https://www.linkedin.com/in/ekansh-chawla/">LinkedIn</a>
        </nav>
      </div>
    </header>
  );
}
