import React from "react";

export default function Education() {
  return (
    <section id="education" className="wrap section" aria-labelledby="education-title">
      <div className="section-heading">
        <h2 id="education-title">Education<span>.</span></h2>
        <i aria-hidden="true"></i>
      </div>
      <dl className="credentials">
        <div>
          <dt>Georgia Institute of Technology</dt>
          <dd>
            M.S. in Computer Science <span className="study-status">In progress</span>
            <p>Specialization in Computing Systems. My graduate work includes databases, software engineering, and artificial intelligence.</p>
          </dd>
        </div>
        <div>
          <dt>Stanford University</dt>
          <dd>Certificate in Energy Innovation</dd>
        </div>
        <div>
          <dt>Nevada State College</dt>
          <dd>B.S. in Management, emphasis in Information Systems</dd>
        </div>
        <div>
          <dt>College of Southern Nevada</dt>
          <dd>A.S. in Computing Systems</dd>
        </div>
      </dl>
    </section>
  );
}
