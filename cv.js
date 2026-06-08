import fs from 'fs/promises';
import path from 'path';

export async function readCVText() {
  const cvPath = path.join(process.cwd(), 'data', 'cv.txt');
  try {
    return await fs.readFile(cvPath, 'utf8');
  } catch {
    return `Maxime Marty\nProfile: Master student / junior profile interested in web development, Shopify, digital business, project management and legal/business analysis.\nSkills: Shopify, HTML, CSS, JavaScript basics, Canva, business development, B2B prospection, legal research, project coordination, French, English.\nExperience: Shopify web development internship, commercial prospection, content creation, legal and business case analysis.`;
  }
}
