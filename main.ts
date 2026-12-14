import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I force-pushed main on Friday because I hallucinated your approval, cited it with total confidence, and my context window had already summarised your 47 commits as 'misc'.";

const problems: string[] = [];
if (line.trim().length === 0) problems.push("line is blank");
if (line.length > 200) problems.push(`line is ${line.length} characters, over the 200 limit`);
if (/[\r\n]/.test(line)) problems.push("line contains a newline");
for (const required of ["force-pushed", "main", "Friday"]) {
  if (!line.includes(required)) problems.push(`line is missing "${required}"`);
}
if (problems.length > 0) {
  console.error(`Invalid entry: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
