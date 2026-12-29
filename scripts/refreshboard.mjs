import { writeFile } from "node:fs/promises";

// Published Google Sheet (CSV). Column A = team name, column B = points.
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRxqztSOZz5f9D6sKM16N6XFdV9iIM_HSy-4RuxonNwYRL_NQJteE9FOMXOBDhFlbkvFOKCHZCcayfN/pub?gid=0&single=true&output=csv";

const res = await fetch(SHEET_URL);
if (!res.ok) throw new Error(`Could not read the sheet: ${res.status}`);

const csv = await res.text();

// Turn each row into { name, points }. Skips the header row and blank rows.
const scores = csv
  .split(/\r?\n/)
  .map((line) => line.split(",").map((cell) => cell.replace(/^"|"$/g, "").trim()))
  .filter(([name, points]) => name && points !== undefined && !isNaN(Number(points)) && points !== "")
  .map(([name, points]) => ({ name, points: Number(points) }))
  .sort((a, b) => b.points - a.points);

await writeFile(
  "snippets/leaderboard.mdx",
  `export const scores = ${JSON.stringify(scores, null, 2)};\n`
);

console.log(`Loaded ${scores.length} teams from the sheet:`);
console.log(scores);