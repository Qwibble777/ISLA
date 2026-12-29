import { writeFile } from "node:fs/promises";

// Replace with your scores API
const API_URL = "https://example.com/api/leaderboard";

// TEST MODE: while API_URL is still the example, skip the API and use only the teams below.
const TEST_MODE = API_URL.includes("example.com");

let data = [];
if (!TEST_MODE) {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${process.env.LEADERBOARD_API_KEY}` },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  data = await res.json();
}

// Add custom Life Series scores
const customScores = [
  { name: "Z-life", points: 0 },
  { name: "Silly Life", points: 1 },
  { name: "Test Team", points: 50 }, // Delete this line when you're done testing
];

// Combine API scores with custom scores
const scores = [
  ...data.map((p) => ({ name: p.name, points: p.points })),
  ...customScores,
].sort((a, b) => b.points - a.points);

await writeFile(
  "snippets/leaderboard.mdx",
  `export const scores = ${JSON.stringify(scores, null, 2)};\n`
);

console.log(TEST_MODE ? "Test mode: no API called." : "Scores fetched from API.");
console.log(scores);
