export const THEME_KEY = 'portfolio_theme';

export function applyTheme(theme) {
    document.body.classList.toggle('light', theme === 'light');
    const button = document.getElementById('themeBtn');
    if (button) button.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6f3ef' : '#211d28');
}

export function initTheme() {
    let saved;
    try { saved = localStorage.getItem(THEME_KEY); } catch { /* Browser storage can be disabled. */ }
    applyTheme(saved === 'dark' ? 'dark' : 'light');
}
