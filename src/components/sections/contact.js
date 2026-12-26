import React from "react";

export default function Contact() {
  return (
    <section
      className="wrap contact section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <p className="eyebrow">Get in touch</p>
      <h2 id="contact-title">
        Let’s work together<span>.</span>
      </h2>
      <p>
        I’m looking for remote AI developer and data engineering roles, and
        consulting projects where I can help a team build with AI or make better
        use of its data.
      </p>
      <a className="cta" href="mailto:bcx785@gmail.com">
        Email Christopher
      </a>
    </section>
  );
}
