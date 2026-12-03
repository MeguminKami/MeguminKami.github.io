/** Choose complete rows without filler cards or hidden content. */
export function balancedColumns(count, available, maximum = 3) {
    for (let columns = Math.min(count, available, maximum); columns > 1; columns--) {
        if (count % columns === 0) return columns;
    }
    return 1;
}

export function initProjectReadingLayout() {
    const groups = document.querySelectorAll('[data-balanced-grid]');
    const observer = new ResizeObserver(entries => {
        for (const { target, contentRect } of entries) {
            const gap = parseFloat(getComputedStyle(target).columnGap) || 24;
            const minimum = Number(target.dataset.gridMin) || 240;
            const available = Math.max(1, Math.floor((contentRect.width + gap) / (minimum + gap)));
            const columns = balancedColumns(target.children.length, available, Number(target.dataset.gridMax) || 3);
            target.style.setProperty('--balanced-columns', columns);
        }
    });
    groups.forEach(group => observer.observe(group));
}
