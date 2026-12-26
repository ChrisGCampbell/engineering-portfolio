import React from "react";
import SignalSurface from "../SignalSurface";

export default function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="name">
      <div className="intro">
        <p className="greeting">
          <span aria-hidden="true"></span>Hi, my name is
        </p>
        <h1 id="name">
          Christopher
          <br />
          Campbell<span>.</span>
        </h1>
        <p className="profession">
          Software engineer building AI and data tools.
        </p>
        <p className="intro-copy">
          I bring 15+ years in software development and am finishing my M.S. in
          Computer Science at Georgia Tech, specializing in Computing Systems.
          I’m open to remote engineering and consulting work.
        </p>
        <div className="actions">
          <a className="cta" href="#work">
            Explore my projects
          </a>
          <a className="text-link" href="https://github.com/ChrisGCampbell">
            GitHub profile
          </a>
        </div>
      </div>
      <figure
        className="hero-art"
        aria-label="An illustrated data surface with intersecting mint grid lines"
      >
        <div className="plot-field">
          <SignalSurface />
        </div>
        <figcaption>
          <span>Signal surface</span>
          <span>Generative study</span>
        </figcaption>
      </figure>
    </section>
  );
}
