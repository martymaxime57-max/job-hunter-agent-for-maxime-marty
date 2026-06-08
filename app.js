const resultsEl = document.querySelector('#results');
const refreshBtn = document.querySelector('#refreshBtn');
const jobCount = document.querySelector('#jobCount');

async function loadJobs() {
  resultsEl.innerHTML = '<div class="loader glass">Running the AI job hunter...</div>';
  refreshBtn.disabled = true;
  try {
    const response = await fetch('/api/jobs');
    const data = await response.json();
    jobCount.textContent = data.count || 0;
    resultsEl.innerHTML = data.results.map(renderJob).join('');
  } catch (error) {
    resultsEl.innerHTML = `<div class="card">Error loading jobs: ${error.message}</div>`;
  } finally {
    refreshBtn.disabled = false;
  }
}

function renderTags(items = [], className = '') {
  return items.map(item => `<span class="tag ${className}">${escapeHtml(item)}</span>`).join('');
}

function renderJob(job) {
  const e = job.evaluation;
  return `
    <article class="card">
      <div class="cardTop">
        <div>
          <h3>${escapeHtml(job.title)}</h3>
          <p class="meta">${escapeHtml(job.company)} · ${escapeHtml(job.location)} · ${escapeHtml(job.source)}</p>
          <a href="${job.url}" target="_blank" rel="noreferrer">Open source website</a>
        </div>
        <div class="score">${Number(e.score).toFixed(0)}</div>
      </div>
      <p class="summary">${escapeHtml(e.summary)}</p>
      <strong>Matching skills</strong>
      <div class="tags">${renderTags(e.matchingSkills)}</div>
      <strong>Missing skills</strong>
      <div class="tags">${renderTags(e.missingSkills, 'missing')}</div>
      <strong>CV suggestions</strong>
      <ul>${e.cvSuggestions.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
      <strong>Editable cover letter</strong>
      <textarea>${escapeHtml(job.letter)}</textarea>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));
}

refreshBtn.addEventListener('click', loadJobs);
loadJobs();
