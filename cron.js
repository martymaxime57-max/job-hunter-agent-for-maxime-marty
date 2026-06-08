import { mockJobs } from '../lib/mockJobs.js';
import { readCVText } from '../lib/cv.js';
import { evaluateJobWithCV } from '../lib/evaluator.js';

export default async function handler(req, res) {
  const expectedSecret = process.env.CRON_SECRET;
  const providedSecret = req.headers.authorization?.replace('Bearer ', '') || req.query.secret;

  if (expectedSecret && providedSecret !== expectedSecret) {
    return res.status(401).json({ error: 'Unauthorized cron request' });
  }

  const cvText = await readCVText();
  const evaluated = [];
  for (const job of mockJobs) {
    const evaluation = await evaluateJobWithCV(cvText, job);
    evaluated.push({ id: job.id, title: job.title, company: job.company, source: job.source, score: evaluation.score });
  }

  res.status(200).json({
    ok: true,
    agent: 'Job Hunter Agent for Maxime Marty',
    slot: req.query.slot || 'manual',
    ranAt: new Date().toISOString(),
    evaluated
  });
}
