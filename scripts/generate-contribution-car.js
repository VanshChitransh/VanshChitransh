#!/usr/bin/env node

/**
 * Generates animated contribution charts with a car cruising across the cells.
 * Outputs light and dark theme SVGs based on the user's past year of contributions.
 */

const { mkdir, writeFile } = require("node:fs/promises");

const username = process.env.GITHUB_USERNAME || "VanshChitransh";
const outDir = process.env.OUTPUT_DIR || "dist";
const lightPalette = ["#ebedf0", "#d0f2d0", "#9ae79a", "#5bd75b", "#2eb02e"];
const darkPalette = ["#161b22", "#1f3225", "#285230", "#3d7f45", "#58c15d"];
const backgroundLight = "#ffffff";
const backgroundDark = "#0d1117";

async function main() {
  await mkdir(outDir, { recursive: true });

  const html = await fetchContributions(username);
  const svgMeta = extractSvgMeta(html);
  const cells = extractCells(html);

  if (!cells.length) {
    throw new Error("No contribution cells found. Unable to build animation.");
  }

  const pathD = buildMotionPath(cells);

  const lightSvg = buildSvg({
    width: svgMeta.width,
    height: svgMeta.height,
    palette: lightPalette,
    background: backgroundLight,
    cells,
    pathD,
    username,
  });

  const darkSvg = buildSvg({
    width: svgMeta.width,
    height: svgMeta.height,
    palette: darkPalette,
    background: backgroundDark,
    cells,
    pathD,
    username,
  });

  await writeFile(`${outDir}/car-light.svg`, lightSvg, "utf8");
  await writeFile(`${outDir}/car-dark.svg`, darkSvg, "utf8");
}

async function fetchContributions(user) {
  const endpoint = `https://github.com/users/${user}/contributions`;
  const res = await fetch(endpoint, {
    headers: { "User-Agent": "contribution-car-script" },
  });

  if (!res.ok) {
    throw new Error(
      `Failed to fetch contributions for ${user}. Status: ${res.status}`
    );
  }

  return res.text();
}

function extractSvgMeta(html) {
  const svgTagMatch = html.match(
    /<svg[^>]*class="js-calendar-graph-svg"[^>]*>/i
  );

  if (!svgTagMatch) {
    return { width: 721, height: 110 };
  }

  const tag = svgTagMatch[0];
  return {
    width: Number(getAttr(tag, "width")) || 721,
    height: Number(getAttr(tag, "height")) || 110,
  };
}

function extractCells(html) {
  const cellRegex =
    /<rect[^>]*class="ContributionCalendar-day"[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  const cells = [];

  let match;
  while ((match = cellRegex.exec(html)) !== null) {
    const rawRect = match[0];
    const dateStr = match[1];
    const date = new Date(dateStr);
    const x = Number(getAttr(rawRect, "x"));
    const y = Number(getAttr(rawRect, "y"));
    const width = Number(getAttr(rawRect, "width")) || 10;
    const height = Number(getAttr(rawRect, "height")) || 10;
    const level = Number(getAttr(rawRect, "data-level")) || 0;

    if (
      Number.isFinite(x) &&
      Number.isFinite(y) &&
      Number.isFinite(level) &&
      !Number.isNaN(date.getTime())
    ) {
      cells.push({ x, y, width, height, level, date });
    }
  }

  // Sort chronologically to build a smooth path.
  cells.sort((a, b) => a.date - b.date);
  return cells;
}

function buildMotionPath(cells) {
  if (!cells.length) return "";

  const commands = [];
  for (let i = 0; i < cells.length; i += 1) {
    const cell = cells[i];
    const cx = cell.x + cell.width / 2;
    const cy = cell.y + cell.height / 2;
    const commandPrefix = i === 0 ? "M" : "L";
    commands.push(`${commandPrefix} ${cx.toFixed(2)} ${cy.toFixed(2)}`);
  }

  return commands.join(" ");
}

function buildSvg({
  width,
  height,
  palette,
  background,
  cells,
  pathD,
  username,
}) {
  const carSvg = `
    <g id="car" transform="translate(-18,-14)">
      <rect x="4" y="14" width="28" height="10" rx="3" fill="#21262d" />
      <rect x="7" y="7" width="22" height="10" rx="3" fill="#4caf4f" />
      <rect x="10" y="3" width="16" height="6" rx="2" fill="#7ddb7f" />
      <circle cx="13" cy="26" r="4.5" fill="#050505" stroke="#6f8375" stroke-width="1.2" />
      <circle cx="25" cy="26" r="4.5" fill="#050505" stroke="#6f8375" stroke-width="1.2" />
      <circle cx="13" cy="26" r="2.2" fill="#cfd6d0" />
      <circle cx="25" cy="26" r="2.2" fill="#cfd6d0" />
      <rect x="8" y="9" width="4" height="4" rx="1" fill="#1b1f23" />
      <rect x="24" y="9" width="4" height="4" rx="1" fill="#1b1f23" />
      <rect x="12" y="6" width="12" height="2" rx="1" fill="#1b1f23" />
      <animateMotion dur="95s" repeatCount="indefinite" rotate="auto">
        <mpath xlink:href="#drivePath" />
      </animateMotion>
    </g>`;

  const cellsSvg = cells
    .map((cell) => {
      const paletteIndex = Math.max(0, Math.min(4, cell.level));
      return `    <rect x="${cell.x}" y="${cell.y}" width="${cell.width}" height="${cell.height}" rx="2" ry="2" fill="${palette[paletteIndex]}" />`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${username}'s contribution drive animation">
  <title>${username}'s contributions with a cruising car</title>
  <rect width="100%" height="100%" fill="${background}" />
  <g id="calendar">
${cellsSvg}
  </g>
  <path id="drivePath" d="${pathD}" fill="none" stroke="none" />
${carSvg}
</svg>
`;
}

function getAttr(tag, attrName) {
  const regex = new RegExp(`${attrName}="([^"]+)"`, "i");
  const match = tag.match(regex);
  return match ? match[1] : undefined;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
