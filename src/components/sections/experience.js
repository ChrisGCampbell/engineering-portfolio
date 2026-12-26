import React from "react";

export default function Experience() {
  return (
    <section
      className="wrap section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <h2 id="experience-title">
          Engineering background<span>.</span>
        </h2>
        <i></i>
      </div>
      <div className="experience-row">
        <div>
          <p className="eyebrow">Web development</p>
          <h3>Southern Company Gas</h3>
        </div>
        <div>
          <p>
            I build and maintain pages in Adobe Experience Manager and work with
            content owners to resolve layout and publishing problems. One
            example is a mobile rebate chart that groups each appliance with its
            eligibility tiers.
          </p>
          <details>
            <summary>Compare chart layouts</summary>
            <fieldset className="layout-demo">
              <legend>Illustrative rebate chart</legend>
              <label>
                <input type="radio" name="layout" value="wide" defaultChecked />{" "}
                Desktop
              </label>
              <label>
                <input type="radio" name="layout" value="compact" /> Phone
              </label>
              <div className="chart-sample">
                <dl>
                  <dt>Furnace</dt>
                  <dd>Standard tier</dd>
                  <dd>High-efficiency tier</dd>
                </dl>
                <dl>
                  <dt>Water heater</dt>
                  <dd>Standard tier</dd>
                  <dd>High-efficiency tier</dd>
                </dl>
              </div>
            </fieldset>
          </details>
        </div>
      </div>
      <div className="experience-row">
        <div>
          <p className="eyebrow">Software engineering</p>
          <h3>AT&amp;T</h3>
        </div>
        <p>
          I developed database-driven tools and reporting interfaces for
          internal teams, using Node.js, React, and SQL to bring data into
          charts and reports.
        </p>
      </div>
    </section>
  );
}
