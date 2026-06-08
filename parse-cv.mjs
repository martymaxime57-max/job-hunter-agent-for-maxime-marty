import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';

const filePath = process.argv[2];
if (!filePath) {
  console.error('Usage: node scripts/parse-cv.mjs ./cv.pdf');
  process.exit(1);
}

const ext = path.extname(filePath).toLowerCase();
const buffer = await fs.readFile(filePath);

if (ext === '.pdf') {
  const data = await pdf(buffer);
  console.log(data.text.trim());
} else if (ext === '.docx') {
  const data = await mammoth.extractRawText({ buffer });
  console.log(data.value.trim());
} else if (ext === '.txt') {
  console.log(buffer.toString('utf8').trim());
} else {
  throw new Error('Unsupported CV format. Use PDF, DOCX or TXT.');
}
