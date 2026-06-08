import { readCVText } from '../lib/cv.js';
import { evaluateJobWithCV } from '../lib/evaluator.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }
  const cvText = await readCVText();
  const job = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const evaluation = await evaluateJobWithCV(cvText, job);
  res.status(200).json({ evaluation });
}
