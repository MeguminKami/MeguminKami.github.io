import { getProjectLatestUpdate, loadProjectsData, sortProjectsByLatestUpdate, updateProjectsStat } from '../core/projects.js';
import { appendTechnologyIcon, createTechnologyTag, getTechnology } from './technology-icons.js';

export function normalizeStatus(status) {
    const value = String(status || '').toLowerCase().trim().replaceAll(' ', '-');
    if (['complete', 'completed', 'done'].includes(value)) return 'complete';
    if (['in-progress', 'progress'].includes(value)) return 'in-progress';
    if (['paused', 'on-hold', 'hold'].includes(value)) return 'paused';
    if (['tbs', 'to-be-started'].includes(value)) return 'to-be-started';
    return value || 'paused';
}

export function humanStatus(status) {
    return { complete: 'Complete', 'in-progress': 'In progress', paused: 'Paused', incomplete: 'Incomplete', 'to-be-started': 'Planned' }[normalizeStatus(status)] || status;
}

function renderProjectCards(grid, projects) {
    const fragment = document.createDocumentFragment();
    for (const project of projects) {
        const article = document.createElement('article');
        article.className = 'card';
        article.dataset.accent = project.accent || 'purple';
        const primaryTechnology = getTechnology(project.primaryTechnology);
        if (primaryTechnology) {
            article.dataset.technology = project.primaryTechnology;
            article.style.setProperty('--card-accent', primaryTechnology.color);
        }
        article.dataset.tags = (project.tagsData || []).join(' ');
        article.dataset.status = normalizeStatus(project.status);
        article.dataset.search = [project.title, project.description, project.badge, ...(project.tags || []), ...(project.highlights || [])].join(' ').toLowerCase();
        const coverLink = document.createElement(project.viewHref ? 'a' : 'div');
        coverLink.className = 'coverLink';
        coverLink.setAttribute('aria-label', `Read about ${project.title}`);
        if (project.viewHref) coverLink.href = project.viewHref;
        const cover = document.createElement('div');
        cover.className = 'cover';
        if (project.cover?.image) {
            const img = document.createElement('img');
            img.src = project.cover.image;
            img.alt = project.cover.ariaLabel || `${project.title} project`;
            img.loading = 'lazy';
            img.className = 'frame__img';
            if (project.cover.srcset) {
                img.srcset = project.cover.srcset;
                img.sizes = '(max-width: 600px) 85vw, (max-width: 1100px) 42vw, 29vw';
            }
            img.width = 1000;
            img.height = 600;
            cover.append(img);
        } else {
            cover.classList.add('cover--diagram');
            const label = document.createElement('span');
            label.className = 'coverFallback';
            label.textContent = project.title;
            cover.append(label);
        }
        coverLink.append(cover);
        const body = document.createElement('div');
        body.className = 'cardBody';
        const meta = document.createElement('div');
        meta.className = 'cardCategory';
        const category = document.createElement('span');
        category.className = 'cardBadge';
        category.textContent = project.badge || 'Project';
        appendTechnologyIcon(category, project.primaryTechnology);
        const status = document.createElement('span');
        status.className = `projectStatus projectStatus--${normalizeStatus(project.status)}`;
        status.textContent = humanStatus(project.status);
        meta.append(category, status);
        const titleRow = document.createElement('div');
        titleRow.className = 'projectTitleLink';
        const title = document.createElement('h3');
        if (project.viewHref) {
            const link = document.createElement('a');
            link.href = project.viewHref;
            link.textContent = project.title;
            title.append(link);
        } else title.textContent = project.title;
        titleRow.append(title);
        const description = document.createElement('p');
        description.className = 'cardDescription';
        description.textContent = project.description || '';
        const highlights = document.createElement('ul');
        highlights.className = 'cardHighlights';
        for (const value of (project.highlights || project.bullets || []).slice(0, 2)) {
            const item = document.createElement('li');
            item.textContent = value;
            highlights.append(item);
        }
        const footer = document.createElement('div');
        footer.className = 'cardFooter';
        const tags = document.createElement('div');
        tags.className = 'tags';
        for (const value of project.tags || []) tags.append(createTechnologyTag(value));
        const update = getProjectLatestUpdate(project);
        if (update?.display) {
            const date = document.createElement('time');
            date.className = 'cardDate';
            date.dateTime = update.raw;
            date.textContent = `Updated ${update.display}`;
            footer.append(date);
        }
        if (project.viewHref) {
            const action = document.createElement('a');
            action.className = 'cardAction';
            action.href = project.viewHref;
            action.setAttribute('aria-label', `View ${project.title}`);
            action.innerHTML = 'View project <img class="symbolIcon" src="/assets/icons/symbol-0399af155c6b.png" width="24" height="24" alt="" aria-hidden="true">';
            footer.append(action);
        }
        body.append(meta, titleRow, description);
        if (highlights.childElementCount) body.append(highlights);
        body.append(tags, footer);
        article.append(coverLink, body);
        fragment.append(article);
    }
    grid.replaceChildren(fragment);
}

export async function initProjectsGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    try {
        const projects = await loadProjectsData();
        renderProjectCards(grid, sortProjectsByLatestUpdate(projects));
        updateProjectsStat(projects);
        grid.setAttribute('aria-busy', 'false');
    } catch (error) {
        console.error(error);
        grid.setAttribute('aria-busy', 'false');
        const message = document.createElement('div');
        message.className = 'projectError';
        message.innerHTML = '<h3>Projects couldn’t load.</h3><p>Check your connection and try again.</p><button class="btn" type="button">Try again</button>';
        message.querySelector('button').addEventListener('click', async () => {
            grid.setAttribute('aria-busy', 'true');
            await initProjectsGrid();
            grid.dispatchEvent(new Event('projects-reloaded'));
        });
        grid.replaceChildren(message);
        const count = document.getElementById('projectCount');
        if (count) count.textContent = 'Project library unavailable';
    }
}
