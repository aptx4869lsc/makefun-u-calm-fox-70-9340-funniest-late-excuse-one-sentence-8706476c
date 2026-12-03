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
    if (fs.existsSync(inputFile)) {
      prompt = fs.readFileSync(inputFile, 'utf8').trim();
    }
    const outputFile = path.join(OUTPUT_DIR, 'sentence.txt');
    fs.writeFileSync(outputFile, SENTENCE + '\n', 'utf8');
    const metaFile = path.join(OUTPUT_DIR, 'meta.json');
    fs.writeFileSync(
      metaFile,
      JSON.stringify({ prompt: prompt || null, sentence: SENTENCE, bytes: Buffer.byteLength(SENTENCE) }, null, 2) + '\n',
      'utf8',
    );
  } catch (err) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    fs.writeFileSync(path.join(OUTPUT_DIR, 'error.txt'), String(err) + '\n', 'utf8');
  }
}

main();
