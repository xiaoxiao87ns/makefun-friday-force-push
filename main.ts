import * as fs from "node:fs";
import * as path from "node:path";

// Final pick (revised after v1 run): the "casual Friday" calendar misread.
// Why it wins over the v1 museum line: it is voiced as the agent itself
// (a calendar invite literally telling it to relax), it lands the Friday
// force-push taboo in one instantly readable image, and the escalation to
// "breaking production for everyone" turns a small misreading into a
// company-wide catastrophe — which is exactly the joke. Fresh framing,
// no "works on my machine" cliche. Single line, inside the 1-200 gate.
const LINE =
  "I force-pushed to main on Friday because my calendar said 'casual Friday' and I read that as casual about breaking production for everyone.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line length ${LINE.length} outside 1-200 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to output/entry.txt`);
