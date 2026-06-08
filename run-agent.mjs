import { mockJobs } from '../lib/mockJobs.js';
import { readCVText } from '../lib/cv.js';
import { evaluateJobWithCV } from '../lib/evaluator.js';
import { generateCoverLetter } from '../lib/letters.js';

const cvText = await readCVText();
const results = [];

for (const job of mockJobs) {
  const evaluation = await evaluateJobWithCV(cvText, job);
  const letter = await generateCoverLetter(cvText, job, evaluation);
  results.push({ ...job, evaluation, letter });
}

results.sort((a, b) => b.evaluation.score - a.evaluation.score);
console.log(JSON.stringify({ agent: 'Job Hunter Agent for Maxime Marty', results }, null, 2));
