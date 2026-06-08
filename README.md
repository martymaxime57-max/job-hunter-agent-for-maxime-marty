# Job Hunter Agent for Maxime Marty

Premium autonomous job search assistant built for the Antigravity Developer Challenge.

This project uses the **OpenAI ChatGPT API instead of Gemini** to evaluate job compatibility, generate cover letters, and suggest CV improvements.

## Features

- CV parser for PDF, DOCX and TXT files
- Multi-site job source architecture for Welcome to the Jungle, JobTeaser, APEC, Cadremploi and Indeed
- OpenAI-powered compatibility scoring from 1 to 10
- JSON evaluator with matching skills, missing skills and CV improvement suggestions
- Premium dark glassmorphism dashboard
- Cover letter generation and editable letter blocks
- Vercel deployment configuration
- Vercel Cron jobs configured 4 times per day
- GitHub Actions alternative scheduler
- Professional README and `.env.example`

## Dashboard branding

The dashboard is personalized as:

> Job Hunter Agent for Maxime Marty

Repository name:

```bash
job-hunter-agent-for-maxime-marty
```

## Architecture

```text
public/index.html        Premium UI dashboard
public/styles.css        Dark glassmorphism styling
public/app.js            Frontend logic
api/jobs.js              Returns evaluated job matches
api/evaluate.js          Evaluates one job against the CV using OpenAI
api/generate-letter.js   Generates a custom cover letter
api/cron.js              Scheduled task endpoint for Vercel Cron
lib/openai.js            OpenAI client and prompts
lib/mockJobs.js          Demo job offers from target sites
lib/evaluator.js         Compatibility scoring logic
lib/letters.js           Cover letter generation logic
scripts/parse-cv.mjs     Extracts CV text from PDF/DOCX/TXT
scripts/run-agent.mjs    Runs the job hunter locally
vercel.json              Vercel Cron configuration
```

## Setup

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/job-hunter-agent-for-maxime-marty.git
cd job-hunter-agent-for-maxime-marty
```

2. Install dependencies:

```bash
npm install
```

3. Create your environment file:

```bash
cp .env.example .env
```

4. Add your OpenAI API key in `.env`:

```bash
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=gpt-4.1-mini
```

5. Add your CV text.

The fastest option is to create this file:

```bash
data/cv.txt
```

Or parse a PDF/DOCX CV:

```bash
node scripts/parse-cv.mjs ./my-cv.pdf > data/cv.txt
```

6. Run locally:

```bash
npm run agent
```

For the web dashboard:

```bash
npx vercel dev
```

Open the local Vercel URL in your browser.

## Deployment on Vercel

1. Push the project to GitHub.
2. Go to Vercel and import the GitHub repository.
3. Add the environment variables from `.env.example`.
4. Deploy.
5. Copy the Vercel live URL.

## Cron jobs

The project runs 4 scheduled tasks per day using `vercel.json`:

- 08:00
- 12:00
- 16:00
- 20:00

Endpoint used by Vercel:

```text
/api/cron
```

## Submission

Paste these links in the Trello card comment area:

```text
Name: Maxime Marty
GitHub repository: https://github.com/YOUR_USERNAME/job-hunter-agent-for-maxime-marty
Vercel live app: https://YOUR-VERCEL-APP.vercel.app
```

## Note about scrapers

This project includes a clean scraper architecture and mock job data for reliable academic demonstration. Real scraping must respect each website's terms of service, robots.txt and rate limits. In production, official APIs, RSS feeds, job alert emails, or approved data providers should be used when available.
