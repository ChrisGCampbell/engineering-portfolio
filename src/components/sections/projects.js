import React from "react";

export default function Projects() {
  return (
    <section className="wrap section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">
          Selected projects<span>.</span>
        </h2>
        <i></i>
      </div>
      <article className="featured">
        <div className="feature-body">
          <p className="eyebrow">Featured project</p>
          <h3>AI4Trading</h3>
          <p>
            A stock research dashboard that brings prices, news, and SEC filings
            into one view. Readers can trace a signal back to its source and see
            when the app is showing sample data.
          </p>
          <p className="tech">
            TypeScript <b>·</b> React <b>·</b> Express <b>·</b> PostgreSQL
          </p>
          <a
            className="text-link"
            href="https://github.com/ChrisGCampbell/AI4Trading"
          >
            View repository
          </a>
        </div>
        <div className="feature-visual">
          <div className="diagram-title">
            <span className="mini-icon" aria-hidden="true">
              ⌁
            </span>{" "}
            Research workflow
          </div>
          <div className="source-row">
            <span>Market prices</span>
            <span>News</span>
            <span>SEC filings</span>
          </div>
          <div className="join" aria-hidden="true"></div>
          <div className="process">Ticker research API</div>
          <div className="stem" aria-hidden="true"></div>
          <div className="output">Source-linked report</div>
        </div>
      </article>
      <div className="project-pair">
        <article className="project-card">
          <p className="eyebrow">AI development</p>
          <h3>Claims intake with Claude</h3>
          <p>
            In this Claude Engineering exercise, the model’s stop reason
            determines what the claims intake agent does next. When Claude
            requests a tool, the loop returns the result so intake can continue.
          </p>
          <p className="tech">
            Python <b>·</b> Claude API <b>·</b> Tool use
          </p>
          <a
            className="text-link"
            href="https://github.com/ChrisGCampbell/Claude-Engineering/tree/main/Projects/Build%20a%20Claims%20Intake%20Agent%20with%20a%20stop_reason-Driven%20Loop/exercises"
          >
            Explore the exercises
          </a>
        </article>
        <article className="project-card">
          <p className="eyebrow">Data engineering</p>
          <h3>Modeling listening history</h3>
          <p>
            I combined music app event logs in Python and modeled three
            Cassandra tables around three questions about what played in a
            session, what a listener played in order, and who listened to a
            particular song.
          </p>
          <p className="tech">
            Python <b>·</b> Apache Cassandra <b>·</b> Jupyter
          </p>
          <a
            className="text-link"
            href="https://github.com/ChrisGCampbell/DataEngineeringAws/blob/main/Projects/project1/Project_1B_%20Project_Template.ipynb"
          >
            Read the notebook
          </a>
        </article>
      </div>
    </section>
  );
}
