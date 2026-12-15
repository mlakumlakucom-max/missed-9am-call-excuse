import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ASCII only, so character count and byte count agree; the 9:04 detail
// makes the excuse specific to the missed 9 AM call.
const line =
  "Sorry: my toddler hid my phone in the laundry basket; I found it buzzing under yesterday's socks at 9:04.";

function validate(value: string): void {
  const total = value.length + 1; // include trailing newline
  if (total > 120) {
    throw new Error(`Entry is ${total} characters including newline; maximum is 120.`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (value !== value.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  if (value.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  if (!/[.!?]$/.test(value)) {
    throw new Error("Entry must end with terminal punctuation.");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
console.log(`${line.length + 1} characters including newline`);
