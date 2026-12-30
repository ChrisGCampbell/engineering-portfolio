import React from "react";

const roles = [
  {
    organization: "Aquent · Georgia Power",
    title: "Contract assignment",
    description: "Aquent hired me for a client assignment at Georgia Power.",
  },
  {
    organization: "Georgia Tech Police Department",
    title: "Software Developer",
    description:
      "I worked with department staff to build and troubleshoot internal web applications. I also traced missing or incorrect equipment records and helped users route technical issues to the team that could resolve them.",
  },
  {
    organization: "Apex Systems · AT&T",
    title: "Contract Software Engineer",
    description:
      "At Apex Systems, I worked on a six-developer team building tools for AT&T’s business solutions group. I updated legacy JavaScript and built reports and interactive charts with Node.js, React, and SQL.",
  },
  {
    organization: "Mitigation and Adaptation Research Institute (MARI)",
    website: "https://www.mari-odu.org/",
    title: "Software Engineer",
    description:
      "I built a database-backed research tool in JavaScript and PHP. I implemented the sign-in and commenting features that researchers used to collaborate, and mentored junior developers and students.",
  },
  {
    organization: "Old Dominion University",
    title: "Software Engineer",
    description:
      "I worked with student designers to rebuild an application the university had inherited from a vendor. I also maintained the Blackboard website and developed new features in PHP and JavaScript.",
  },
  {
    organization: "University of Nevada, Las Vegas",
    title: "Library Media Specialist Co-op",
    description:
      "I maintained the university library’s web code, tested pages across browsers and devices, and upgraded the software on its public computers.",
  },
];

export default function Experience() {
  return (
    <section
      className="wrap section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <h2 id="experience-title">
          Experience<span>.</span>
        </h2>
        <i></i>
      </div>
      <article className="experience-row">
        <div>
          <p className="eyebrow">Web Developer · Current</p>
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
      </article>
      {roles.map(({ organization, title, description, website }) => (
        <article key={organization} className="experience-row">
          <div>
            <p className="eyebrow">{title}</p>
            <h3>
              {website ? <a href={website}>{organization}</a> : organization}
            </h3>
          </div>
          <p>{description}</p>
        </article>
      ))}
      <div className="experience-row">
        <h3>Additional experience</h3>
        <ul className="additional-roles">
          <li>LubbDubb · Web Developer</li>
          <li>Temple Mortgage · Web Developer</li>
        </ul>
      </div>
    </section>
  );
}
