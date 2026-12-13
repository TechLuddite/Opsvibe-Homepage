'use strict';
const search = document.querySelector('#search');
const languageSelect = document.querySelector('#language');
const projects = [...document.querySelectorAll('[data-kind="project"]')];
const SEARCH_DEBOUNCE_MS = 120;
let filterTimer = null;

function applyFilters() {
  const query = search.value.trim().toLocaleLowerCase();
  const language = languageSelect.value;
  let count = 0;
  projects.forEach(project => {
    project.hidden = !project.dataset.search.includes(query) || (language !== '' && project.dataset.language !== language);
    if (!project.hidden) count++;
  });
  document.querySelectorAll('.chapter').forEach(chapter => {
    const visible = !!chapter.querySelector('[data-kind="project"]:not([hidden])');
    chapter.hidden = !visible;
    document.querySelector(`.alphabet a[href="#${chapter.id}"]`).hidden = !visible;
  });
  document.querySelector('#results').textContent = `${count} projects`;
  document.querySelector('#empty').hidden = count !== 0;
}

function scheduleFilters() {
  clearTimeout(filterTimer);
  filterTimer = setTimeout(applyFilters, SEARCH_DEBOUNCE_MS);
}

search.addEventListener('input', scheduleFilters);
languageSelect.addEventListener('change', () => {
  clearTimeout(filterTimer);
  applyFilters();
});
document.querySelector('#reset').addEventListener('click', () => {
  clearTimeout(filterTimer);
  search.value = '';
  languageSelect.value = '';
  applyFilters();
  search.focus();
});
document.querySelector('#controls').hidden = false;
