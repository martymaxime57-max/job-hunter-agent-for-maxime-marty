import OpenAI from 'openai';

export function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('Missing OPENAI_API_KEY. Add it to your .env or Vercel environment variables.');
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export const MODEL = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

export function buildEvaluationPrompt(cvText, job) {
  return `You are a strict but fair recruitment assistant.

Compare the candidate CV with the job offer and return ONLY valid JSON.

The JSON schema must be:
{
  "score": number,
  "summary": string,
  "matchingSkills": string[],
  "missingSkills": string[],
  "cvSuggestions": string[],
  "riskLevel": "low" | "medium" | "high",
  "recommendedAction": string
}

Scoring rules:
- 1 to 3: weak match
- 4 to 6: partial match
- 7 to 8: strong match
- 9 to 10: excellent match

Candidate CV:
${cvText}

Job offer:
Title: ${job.title}
Company: ${job.company}
Location: ${job.location}
Source: ${job.source}
Description: ${job.description}`;
}

export function buildLetterPrompt(cvText, job, evaluation) {
  return `Write a professional French cover letter for Maxime Marty.

Use the candidate CV, the job offer and the evaluation summary.
Keep the letter concise, credible and personalized.
Do not invent degrees or experiences that are not supported by the CV.

Candidate CV:
${cvText}

Job offer:
Title: ${job.title}
Company: ${job.company}
Location: ${job.location}
Description: ${job.description}

Evaluation:
${JSON.stringify(evaluation, null, 2)}

Return only the cover letter text in French.`;
}
