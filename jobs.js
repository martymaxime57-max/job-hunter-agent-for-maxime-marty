import { mockJobs } from '../lib/mockJobs.js';
import { readCVText } from '../lib/cv.js';
import { evaluateJobWithCV } from '../lib/evaluator.js';
import { generateCoverLetter } from '../lib/letters.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const cvText = await readCVText();
  const results = [];

  for (const job of mockJobs) {
    const evaluation = await evaluateJobWithCV(cvText, job);
    const letter = await generateCoverLetter(cvText, job, evaluation);
    results.push({ ...job, evaluation, letter });
  }

  results.sort((a, b) => b.evaluation.score - a.evaluation.score);
  res.status(200).json({
    agent: 'Job Hunter Agent for Maxime Marty',
    generatedAt: new Date().toISOString(),
    count: results.length,
    results
  });
}
