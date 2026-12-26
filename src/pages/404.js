import React from "react";
import { Link } from "gatsby";
import "../styles/portfolio.css";

export default function NotFoundPage() {
  return (
    <main className="wrap section" style={{ paddingTop: "15vh" }}>
      <p className="eyebrow">404</p>
      <h1>
        Page missing<span>.</span>
      </h1>
      <div className="actions">
        <Link className="cta" to="/">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}

export function Head() {
  return (
    <>
      <html lang="en" />
      <title>Page missing | Christopher Campbell</title>
    </>
  );
}
