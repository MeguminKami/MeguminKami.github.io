import { findProjectForCurrentPage, loadProjectsData } from '../core/projects.js';

export const technologies = {
    python: { files: ['python.png'], color: '#3776ab' },
    c: { files: ['c.png'], color: '#00599c' },
    'c++': { files: ['c-plusplus.png'], color: '#00599c' },
    'c/c++': { files: ['c.png', 'c-plusplus.png'], color: '#00599c' },
    arduino: { files: ['arduino.png'], color: '#00979d' },
    php: { files: ['php.png'], color: '#777bb4' },
    javascript: { files: ['javascript.png'], color: '#f7df1e' },
    html: { files: ['html-5.png'], color: '#e34f26' },
    css: { files: ['css.png'], color: '#663399' },
    'html/css': { files: ['html-5.png', 'css.png'], color: '#e34f26' },
    latex: { files: ['latex.png'], color: '#008080' },
    qt: { files: ['qt.png'], color: '#41cd52' },
    kicad: { files: ['kicad.png'], color: '#314cb0' },
    esp32: { files: ['espressif.png'], color: '#e7352c' },
};


// Concept glyphs are intentionally distinct from official technology marks.
export const conceptIcons = {"plc": "cpu", "modbus": "cable", "industrial automation": "factory", "terminal games": "terminal", "educational": "graduation-cap", "web ui": "panels-top-left", "customtkinter": "app-window", "yt-dlp": "download", "puzzle generation": "puzzle", "print design": "printer", "api integration": "cable", "system modeling": "workflow", "simulation": "workflow", "web app": "app-window", "scheduling algorithms": "waypoints", "optimization": "gauge", "oop": "boxes", "multiplayer": "users", "iec 61131-3": "binary", "codesys": "code-xml", "canopen": "network", "all projects": "grid-2x2"};

export function getTechnology(label) {
    const key = String(label || '').trim().toLowerCase();
    return technologies[key] || { files: [`ui-${conceptIcons[key] || 'code-xml'}.png`], color: '#7d5ba6', concept: true };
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
    document.querySelectorAll('[data-tech-label], .techItem').forEach(element => {
        if (!element.querySelector('.technologyIcons')) appendTechnologyIcon(element, element.dataset.techLabel || element.textContent);
    });
    const intro = document.querySelector('.projectHeroIntro');
    if (!intro) return;
    try {
        const project = findProjectForCurrentPage(await loadProjectsData());
        if (!project) return;
        const stack = document.createElement('div');
        stack.className = 'projectTechStack';
        stack.setAttribute('data-balanced-grid', '');
        stack.dataset.gridMax = '4';
        stack.dataset.gridMin = '120';
        stack.setAttribute('aria-label', 'Project technologies');
        for (const label of project.tags || []) stack.append(createTechnologyTag(label));
        intro.append(stack);
    } catch (error) {
        console.warn('Project technology labels unavailable.', error);
    }
}
