import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { matchesProject } from '../scripts/components/filters.js';
import { normalizeStatus } from '../scripts/components/project-cards.js';
import { getTechnology, technologies } from '../scripts/components/technology-icons.js';
import { getProjectLatestUpdate, sortProjectsByLatestUpdate } from '../scripts/core/projects.js';

const root = resolve(import.meta.dirname, '..');

test('technology, status and text filters work together', () => {
    const project = { tags: 'c-cpp arduino js', status: 'complete', search: 'esp32 led controller c++ arduino' };
    assert.equal(matchesProject(project, 'arduino', 'complete', ' ESP32 '), true);
    assert.equal(matchesProject(project, 'python', 'complete', ''), false);
    assert.equal(matchesProject(project, 'all', 'incomplete', ''), false);
    assert.equal(matchesProject(project, 'all', 'all', 'unknown'), false);
    assert.equal(matchesProject(project, 'all', 'all', ''), true);
});

test('supported status aliases have consistent filter values', () => {
    for (const value of ['done', 'completed', 'Complete']) assert.equal(normalizeStatus(value), 'complete');
    assert.equal(normalizeStatus('in progress'), 'in-progress');
    assert.equal(normalizeStatus('on hold'), 'paused');
    assert.equal(normalizeStatus('tbs'), 'to-be-started');
});

test('project ordering supports both date schemas and rejects impossible dates', () => {
    const projects = [
        { title: 'Undated' },
        { title: 'Older', latestUpdate: '2025-03-01' },
        { title: 'Newest', latestUpdate: { date: '2026-03-01', label: 'New release' } },
    ];
    assert.deepEqual(sortProjectsByLatestUpdate(projects).map(p => p.title), ['Newest', 'Older', 'Undated']);
    assert.equal(getProjectLatestUpdate(projects[2]).display, 'New release');
    assert.equal(Number.isFinite(getProjectLatestUpdate({ latestUpdate: '2026-02-31' }).timestamp), false);
    assert.equal(projects[0].title, 'Undated');
});

test('every project has an organized thumbnail and its own case-study page', async () => {
    const { projects } = JSON.parse((await readFile(resolve(root, 'projects.json'), 'utf8')).replace(/^\uFEFF/, ''));
    assert.ok(projects.length > 0);
    assert.equal(new Set(projects.map(p => p.title)).size, projects.length);
    for (const project of projects) {
        assert.ok(project.title && project.description && project.status, project.title);
        assert.ok(Array.isArray(project.tagsData) && Array.isArray(project.tags), project.title);
        assert.ok(project.cover.image.startsWith('/assets/'), project.title);
        assert.match(project.cover.image, /^\/assets\/projects\/[^/]+\/thumbnail\.(png|svg)$/, project.title);
        assert.ok(project.cover.ariaLabel, project.title);
        assert.ok(['purple', 'green', 'peach', 'sand'].includes(project.accent), project.title);
        assert.equal(project.highlights.length, 2, project.title);
        assert.ok(project.highlights.every(value => typeof value === 'string' && value.trim()), project.title);
        assert.ok(getTechnology(project.primaryTechnology), project.title);
        await access(resolve(root, '.' + project.cover.image));
        assert.ok(project.viewHref.startsWith('/projects/'), project.title);
        await access(resolve(root, '.' + project.viewHref, 'index.html'));
    }
});

test('technology marks resolve to local assets and concepts do not invent brand logos', async () => {
    assert.equal(getTechnology(' Python ').color, '#3776ab');
    assert.equal(getTechnology('C/C++').files.length, 2);
    assert.equal(getTechnology('HTML/CSS').files.length, 2);
    assert.equal(getTechnology('Scheduling Algorithms'), null);
    for (const technology of Object.values(technologies)) {
        assert.match(technology.color, /^#[\da-f]{6}$/i);
        for (const file of technology.files) await access(resolve(root, 'assets/icons', file));
    }
});
