import { mockJobs } from '../lib/mockJobs.js';

console.log(JSON.stringify({
  note: 'Mock scraper output for academic demo. Replace with compliant APIs or approved scraping connectors in production.',
  sources: ['Welcome to the Jungle', 'JobTeaser', 'APEC', 'Cadremploi', 'Indeed'],
  jobs: mockJobs
}, null, 2));
