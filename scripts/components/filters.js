import { humanStatus } from './project-cards.js';
import { appendTechnologyIcon } from './technology-icons.js';

export function matchesProject(project, technology, status, query) {
    const tags = String(project.tags || '').split(' ').filter(Boolean);
    return (technology === 'all' || tags.includes(technology))
        && (status === 'all' || project.status === status)
        && String(project.search || '').includes(query.trim().toLowerCase());
}

export function initFilters() {
    const grid = document.getElementById('projectsGrid');
    const filters = document.getElementById('technologyFilters');
    if (!grid || !filters || filters.dataset.bound) return;
    filters.dataset.bound = 'true';
    appendTechnologyIcon(filters.querySelector('[data-filter="all"]'), 'All projects');
    const search = document.getElementById('projectSearch');
    const status = document.getElementById('projectStatus');
    const empty = document.getElementById('projectEmpty');
    const count = document.getElementById('projectCount');
    let technology = 'all';
    const labels = { python: 'Python', 'c-cpp': 'C/C++', plc: 'PLC', arduino: 'Arduino', php: 'PHP', js: 'JavaScript', article: 'Articles', reports: 'Reports' };
    function populate() {
        const cards = [...grid.querySelectorAll('.card')];
        filters.querySelectorAll('[data-filter]:not([data-filter="all"])').forEach(button => button.remove());
        const tags = new Set(cards.flatMap(card => card.dataset.tags.split(' ').filter(Boolean)));
        for (const tag of tags) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'pill';
            button.dataset.filter = tag;
            button.textContent = labels[tag] || tag;
            appendTechnologyIcon(button, labels[tag] || tag);
            button.setAttribute('aria-pressed', 'false');
            filters.append(button);
        }
        status.replaceChildren(new Option('All statuses', 'all'));
        for (const value of new Set(cards.map(card => card.dataset.status))) status.add(new Option(humanStatus(value), value));
    }
    function update() {
        const cards = [...grid.querySelectorAll('.card')];
        let visible = 0;
        for (const card of cards) {
            card.hidden = !matchesProject(card.dataset, technology, status.value, search.value);
            if (!card.hidden) visible++;
        }
        empty.hidden = visible !== 0 || !cards.length;
        if (cards.length) count.textContent = `${visible} of ${cards.length} projects`;
        filters.querySelectorAll('[data-filter]').forEach(button => {
            const active = button.dataset.filter === technology;
            button.classList.toggle('isActive', active);
            button.setAttribute('aria-pressed', String(active));
        });
    }
    filters.addEventListener('click', event => {
        const button = event.target.closest('[data-filter]');
        if (!button) return;
        technology = button.dataset.filter;
        update();
    });
    search.addEventListener('input', update);
    status.addEventListener('change', update);
    document.getElementById('resetFilters').addEventListener('click', () => {
        technology = 'all';
        search.value = '';
        status.value = 'all';
        update();
        search.focus();
    });
    grid.addEventListener('projects-reloaded', () => { technology = 'all'; populate(); update(); });
    populate();
    update();
}
