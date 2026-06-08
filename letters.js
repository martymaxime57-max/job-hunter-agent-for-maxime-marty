import { getOpenAIClient, MODEL, buildLetterPrompt } from './openai.js';

export function fallbackLetter(job, evaluation) {
  return `Madame, Monsieur,\n\nJe souhaite vous proposer ma candidature pour le poste de ${job.title} au sein de ${job.company}. Votre offre a particulièrement retenu mon attention car elle correspond à plusieurs compétences que je développe, notamment ${evaluation.matchingSkills.slice(0, 4).join(', ') || 'la gestion de projet, le digital et l’analyse'}.\n\nMon parcours me permet d’intervenir avec sérieux sur des missions mêlant analyse, outils numériques, communication et adaptation aux besoins d’une entreprise. Je suis motivé par l’idée de contribuer à vos projets tout en renforçant mes compétences opérationnelles.\n\nJe serais heureux d’échanger avec vous afin de vous présenter plus en détail ma motivation et la manière dont je pourrais contribuer à vos objectifs.\n\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nMaxime Marty`;
}

export async function generateCoverLetter(cvText, job, evaluation) {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.startsWith('sk-your')) {
    return fallbackLetter(job, evaluation);
  }

  try {
    const client = getOpenAIClient();
    const response = await client.responses.create({
      model: MODEL,
      input: buildLetterPrompt(cvText, job, evaluation)
    });
    return response.output_text;
  } catch (error) {
    console.error('OpenAI cover letter failed:', error);
    return fallbackLetter(job, evaluation);
  }
}
