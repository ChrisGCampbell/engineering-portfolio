import React, { useEffect, useRef } from "react";

function drawSurface(canvas, context) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height || !context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  function elevation(x, z) {
    const main =
      1.05 * Math.exp(-((x + 0.22) ** 2 / 0.21 + (z + 0.34) ** 2 / 0.4));
    const ridge =
      0.64 * Math.exp(-((x - 0.6) ** 2 / 0.13 + (z - 0.15) ** 2 / 0.24));
    const shoulder =
      0.26 * Math.exp(-((x + 0.62) ** 2 / 0.12 + (z - 0.55) ** 2 / 0.18));
    return (
      main +
      ridge +
      shoulder +
      0.035 * Math.sin(6 * x + 3 * z) * Math.cos(3 * z)
    );
  }
  function project(x, z, y) {
    return [
      width * (0.5 + 0.233 * (x - z)),
      height * (0.65 + 0.108 * (x + z) - 0.395 * y),
    ];
  }
  function stroke(points, color, thickness) {
    context.beginPath();
    points.forEach(([x, y], index) =>
      index === 0 ? context.moveTo(x, y) : context.lineTo(x, y),
    );
    context.strokeStyle = color;
    context.lineWidth = thickness;
    context.stroke();
  }

  // The sparse background grid stays behind the surface and its projection.
  for (let x = 12; x < width; x += 17) {
    for (let y = 14; y < height - 10; y += 17) {
      const distance = Math.hypot(
        (x / width - 0.5) * 1.7,
        (y / height - 0.5) * 1.45,
      );
      context.fillStyle =
        "rgba(134,197,211," + Math.max(0, 0.22 - 0.23 * distance) + ")";
      context.fillRect(x, y, 1, 1);
    }
  }

  for (let lane = 0; lane <= 10; lane++) {
    const t = -1 + lane / 5;
    stroke([project(-1, t, -0.23), project(1, t, -0.23)], "#23424e", 0.65);
    stroke([project(t, -1, -0.23), project(t, 1, -0.23)], "#23424e", 0.65);
  }
  for (const [x, z] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    context.setLineDash([2, 4]);
    stroke(
      [project(x, z, -0.23), project(x, z, elevation(x, z))],
      "#4a7781",
      0.85,
    );
    context.setLineDash([]);
  }

  const count = 52;
  const points = Array.from({ length: count + 1 }, (_, i) =>
    Array.from({ length: count + 1 }, (_, j) => {
      const x = -1 + (2 * i) / count;
      const z = -1 + (2 * j) / count;
      const y = elevation(x, z);
      return { at: project(x, z, y), y };
    }),
  );
  // Paint strips from back to front, so the nearer folds cover the grid behind them.
  for (let j = 0; j < count; j++) {
    context.beginPath();
    points.forEach((row, i) => {
      const [x, y] = row[j].at;
      if (i === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    for (let i = count; i >= 0; i--) context.lineTo(...points[i][j + 1].at);
    context.closePath();
    context.fillStyle = "#0e2d3c";
    context.fill();
    for (let i = 0; i < count; i++) {
      const point = points[i][j + 1];
      const glow = Math.min(1, Math.max(0, point.y + 0.1));
      const color =
        "rgba(" +
        Math.round(64 + 61 * glow) +
        "," +
        Math.round(168 + 86 * glow) +
        "," +
        Math.round(171 + 40 * glow) +
        "," +
        (0.54 + glow * 0.4) +
        ")";
      stroke([points[i][j].at, point.at, points[i + 1][j + 1].at], color, 0.78);
    }
  }
}

export default function SignalSurface() {
  const element = useRef(null);

  useEffect(() => {
    const canvas = element.current;
    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const redraw = () => drawSurface(canvas, context);
    redraw();
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(redraw);
      observer.observe(canvas);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", redraw);
    return () => window.removeEventListener("resize", redraw);
  }, []);

  return <canvas id="surface" ref={element} aria-hidden="true" />;
}
