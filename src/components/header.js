import React from "react";
import Monogram from "./Monogram";

export default function Header() {
  return (
    <header className="masthead">
      <a href="#top" className="brand" aria-label="Christopher Campbell, home">
        <Monogram className="mark" />
        <span className="brand-name">C. Campbell</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">Projects</a>
        <a href="#research">Research</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a className="contact-nav" href="#contact">
          Contact
        </a>
      </nav>
    </header>
  );
}
