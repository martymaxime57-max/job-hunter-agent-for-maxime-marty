import { readCVText } from '../lib/cv.js';
import { evaluateJobWithCV } from '../lib/evaluator.js';
import { generateCoverLetter } from '../lib/letters.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }
  const cvText = await readCVText();
  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const job = body.job;
  const evaluation = body.evaluation || await evaluateJobWithCV(cvText, job);
  const letter = await generateCoverLetter(cvText, job, evaluation);
  res.status(200).json({ letter });
}
