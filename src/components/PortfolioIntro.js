import React from "react";
import "../styles/portfolio-intro.css";

export default function PortfolioIntro() {
  return (
    <div className="portfolio-intro" aria-hidden="true">
      <svg className="portfolio-intro__mark" viewBox="0 0 100 100" focusable="false">
        <path
          className="portfolio-intro__frame"
          d="M50 5 11 27v45l39 23 39-22V28Z"
          pathLength="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="portfolio-intro__letter"
          d="M63 39.5 58.8 42.6C56.7 39.9 54.2 38.5 50.8 38.5c-6.2 0-10.2 4.8-10.2 11.5s4 11.5 10.2 11.5c3.5 0 6.3-1.5 8.2-4.3l4.2 3.1c-3 4.4-7.3 6.6-12.6 6.6-9.5 0-15.6-7.1-15.6-16.9s6.2-16.9 15.7-16.9c5.2 0 9.4 2.1 12.3 6.4Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
