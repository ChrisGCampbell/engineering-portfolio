import React from "react";
import Monogram from "./Monogram";
import "../styles/portfolio-intro.css";

export default function PortfolioIntro() {
  return (
    <div className="portfolio-intro" aria-hidden="true">
      <Monogram className="portfolio-intro__mark" />
    </div>
  );
}
