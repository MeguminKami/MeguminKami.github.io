import { findProjectForCurrentPage, loadProjectsData } from '../core/projects.js';

export const technologies = {
    python: { files: ['python.svg'], color: '#3776ab' },
    c: { files: ['c.svg'], color: '#00599c' },
    'c++': { files: ['c-plusplus.svg'], color: '#00599c' },
    'c/c++': { files: ['c.svg', 'c-plusplus.svg'], color: '#00599c' },
    arduino: { files: ['arduino.svg'], color: '#00979d' },
    php: { files: ['php.svg'], color: '#777bb4' },
    javascript: { files: ['javascript.svg'], color: '#f7df1e' },
    html: { files: ['html-5.svg'], color: '#e34f26' },
    css: { files: ['css.svg'], color: '#663399' },
    'html/css': { files: ['html-5.svg', 'css.svg'], color: '#e34f26' },
    latex: { files: ['latex.svg'], color: '#008080' },
    qt: { files: ['qt.svg'], color: '#41cd52' },
    kicad: { files: ['kicad.svg'], color: '#314cb0' },
    esp32: { files: ['espressif.svg'], color: '#e7352c' },
};

export function getTechnology(label) {
    return technologies[String(label || '').trim().toLowerCase()] || null;
}

export function appendTechnologyIcon(element, label) {
    const technology = getTechnology(label);
    if (!technology) return;
    const icons = document.createElement('span');
    icons.className = 'technologyIcons';
    icons.setAttribute('aria-hidden', 'true');
    for (const file of technology.files) {
        const image = document.createElement('img');
        image.src = `/assets/icons/${file}`;
        image.alt = '';
        image.width = 22;
        image.height = 22;
        icons.append(image);
    }
    element.prepend(icons);
}

export function createTechnologyTag(label) {
    const tag = document.createElement('span');
    tag.className = 'technologyTag';
    tag.textContent = label;
    appendTechnologyIcon(tag, label);
    return tag;
}

export async function initTechnologyLabels() {
    document.querySelectorAll('[data-tech-label]').forEach(element => {
        appendTechnologyIcon(element, element.dataset.techLabel);
    });
    const intro = document.querySelector('.projectHeroIntro');
    if (!intro) return;
    try {
        const project = findProjectForCurrentPage(await loadProjectsData());
        if (!project) return;
        const stack = document.createElement('div');
        stack.className = 'projectTechStack';
        stack.setAttribute('aria-label', 'Project technologies');
        for (const label of project.tags || []) stack.append(createTechnologyTag(label));
        intro.append(stack);
    } catch (error) {
        console.warn('Project technology labels unavailable.', error);
    }
}
