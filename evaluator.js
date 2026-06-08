import { getOpenAIClient, MODEL, buildEvaluationPrompt } from './openai.js';

function fallbackEvaluation(job) {
  const description = job.description.toLowerCase();
  const keywords = ['shopify', 'liquid', 'html', 'css', 'javascript', 'business', 'project', 'legal', 'b2b', 'e-commerce'];
  const matches = keywords.filter((keyword) => description.includes(keyword));
  const score = Math.min(10, Math.max(4, 4 + matches.length));
  return {
    score,
    summary: `Demo score based on keyword overlap. Matched keywords: ${matches.join(', ') || 'none'}.`,
    matchingSkills: matches,
    missingSkills: ['To be confirmed with the full CV and real job requirements'],
    cvSuggestions: ['Add measurable achievements', 'Customize the profile section for this role', 'Highlight relevant tools and projects'],
    riskLevel: score >= 7 ? 'low' : 'medium',
    recommendedAction: score >= 7 ? 'Apply with a tailored cover letter' : 'Review CV alignment before applying'
  };
}

export async function evaluateJobWithCV(cvText, job) {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.startsWith('sk-your')) {
    return fallbackEvaluation(job);
  }

  try {
    const client = getOpenAIClient();
    const response = await client.responses.create({
      model: MODEL,
      input: buildEvaluationPrompt(cvText, job),
      text: {
        format: {
          type: 'json_schema',
          name: 'job_match_evaluation',
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              score: { type: 'number' },
              summary: { type: 'string' },
              matchingSkills: { type: 'array', items: { type: 'string' } },
              missingSkills: { type: 'array', items: { type: 'string' } },
              cvSuggestions: { type: 'array', items: { type: 'string' } },
              riskLevel: { type: 'string', enum: ['low', 'medium', 'high'] },
              recommendedAction: { type: 'string' }
            },
            required: ['score', 'summary', 'matchingSkills', 'missingSkills', 'cvSuggestions', 'riskLevel', 'recommendedAction']
          }
        }
      }
    });

    return JSON.parse(response.output_text);
  } catch (error) {
    console.error('OpenAI evaluation failed:', error);
    return fallbackEvaluation(job);
  }
}
