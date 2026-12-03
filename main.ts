import fs from 'node:fs';
import path from 'node:path';

const OUTPUT_DIR = '/output';
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';

const SENTENCE =
  'You told me the dog ate your homework, but the dog is sitting right there wearing your homework like a bib — so either the dog is doing your reading now, or you are doing the dog\'s eating.';

function main(): void {
  try {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const inputFile = path.join(INPUT_DIR, 'prompt.txt');
    let prompt = '';
    try {
      prompt = fs.readFileSync(inputFile, 'utf8').trim();
    } catch {
      prompt = '';
    }
    const output = { sentence: SENTENCE, prompt };
    fs.writeFileSync(path.join(OUTPUT_DIR, 'result.json'), JSON.stringify(output, null, 2) + '\n');
    console.log(SENTENCE);
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
}

main();
