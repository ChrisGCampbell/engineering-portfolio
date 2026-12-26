import React from "react";

export default function Research() {
  return (
    <section
      className="wrap section"
      id="research"
      aria-labelledby="research-title"
    >
      <div className="section-heading">
        <h2 id="research-title">
          Georgia Tech research<span>.</span>
        </h2>
        <i></i>
      </div>
      <p className="section-intro">
        Two projects from my graduate work in cognitive science.
      </p>
      <article className="research-item">
        <div>
          <p className="eyebrow">Visual reasoning</p>
          <h3>How do you represent a pattern?</h3>
        </div>
        <div>
          <p>
            I studied a Raven’s Progressive Matrix by translating shape features
            into signed values. Testing the same rule across rows and columns
            gave me two independent checks on the missing figure.
          </p>
          <details>
            <summary>Research notes</summary>
            <p>
              I compared analogical, imagistic, and rule-based accounts.
              Encoding the positions of visual features made it possible to
              check a proposed answer using arithmetic.
            </p>
          </details>
        </div>
      </article>
      <article className="research-item">
        <div>
          <p className="eyebrow">Literature review</p>
          <h3>How does an imagined goal become an action?</h3>
        </div>
        <div>
          <p>
            I synthesized 18 scholarly sources on mental imagery, expectancy,
            attention, and self-regulation. The strongest pattern I found was
            that imagining a goal was more useful when paired with a plan for a
            specific obstacle.
          </p>
          <details>
            <summary>Research notes</summary>
            <p>
              For each source, I tracked what people imagined, which mental
              process the study proposed, and what the researchers actually
              measured. That helped me account for studies where positive
              visualization reduced effort.
            </p>
          </details>
        </div>
      </article>
    </section>
  );
}
