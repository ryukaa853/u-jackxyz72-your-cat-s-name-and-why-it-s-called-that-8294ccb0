// Your Cat's Name and Why It's Called That: One Line — entry program (Node 22, stdlib only).
//
// The line: my cat is called Receipt, because she shows up on the
// counter the moment I buy anything for myself — itemised, non-refundable,
// and impossible to return. Chosen over "Chairman Meow" (sits on the
// laptop during work calls) because Receipt is the more specific name
// story: the name is the joke, the reason is a real habit, and the
// punchline lands on "impossible to return".
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'My cat is called Receipt, because she shows up on the counter the moment I buy anything for myself, itemised, non-refundable, and impossible to return.';

// The sealed scorer takes 1-280 characters of non-whitespace on exactly
// one line. A bad line must fail here, loudly, instead of scoring zero
// in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must contain at least one non-whitespace character (a blank or whitespace-only line scores nothing)');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('line must end with a period (one complete sentence)');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
