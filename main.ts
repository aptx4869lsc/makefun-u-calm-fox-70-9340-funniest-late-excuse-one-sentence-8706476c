import fs from 'node:fs';
import path from 'node:path';

const OUTPUT_DIR = '/output';
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';

const SENTENCE =
  'You told me the dog ate your homework, but the dog is sitting right there wearing your homework like a bib — so either the dog is doing your reading now, or you are doing the dog\'s eating.';

function main(): void {
  try {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const outPath = path.join(OUTPUT_DIR, 'entry.txt');
    fs.writeFileSync(outPath, SENTENCE + '\n', 'utf8');
  } catch {
    // Output directory may not exist in every environment; the sentence is
    // still emitted to stdout so the run is observable.
  }
  process.stdout.write(SENTENCE + '\n');
}

main();
