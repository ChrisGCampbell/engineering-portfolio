import React from "react";
import { graphql } from "gatsby";
import Header from "../components/header";
import PortfolioIntro from "../components/PortfolioIntro";
import Hero from "../components/sections/hero";
import Projects from "../components/sections/projects";
import Research from "../components/sections/research";
import Experience from "../components/sections/experience";
import Education from "../components/sections/education";
import Contact from "../components/sections/contact";
import Footer from "../components/footer";
import "../styles/portfolio.css";

export default function IndexPage() {
  return (
    <div id="top">
      <PortfolioIntro />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Research />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export const query = graphql`
  query PortfolioMetadata {
    site {
      siteMetadata {
        title
        description
      }
    }
  }
`;

export function Head({ data }) {
  const { title, description } = data.site.siteMetadata;
  return (
    <>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#0a192f" />
    </>
  );
}
