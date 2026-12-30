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
          <p className="eyebrow">CS 6795 · Cognitive Science · Fall 2026</p>
          <h3>How does an imagined goal become an action?</h3>
        </div>
        <div>
          <p>
            Why do job openings suddenly stand out once you decide to change
            careers? I reviewed 18 scholarly sources on imagery, expectations,
            attention, and planning. I found that a goal can change what we
            notice, and that anticipating an obstacle and choosing an if–then
            response can help us act on it.
          </p>
          <div className="actions">
            <a
              className="text-link"
              href="https://github.com/ChrisGCampbell/cs6795-cognitive-science/blob/main/paper/cognitive-mechanisms-and-goal-pursuit.pdf"
            >
              Read the paper (PDF)
            </a>
            <a
              className="text-link"
              href="https://github.com/ChrisGCampbell/cs6795-cognitive-science"
            >
              View research on GitHub
            </a>
          </div>
          <details>
            <summary>Research notes</summary>
            <p>
              For each source, I tracked the proposed mechanism and what the
              researchers actually measured. Some experiments found that
              imagining only the reward reduced effort. Figure 1 in the paper
              shows how rehearsal, attention, planning, and feedback fit
              together in my Representation-to-Action model.
            </p>
          </details>
        </div>
      </article>
    </section>
  );
}
