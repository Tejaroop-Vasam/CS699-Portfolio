document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load saved theme from localStorage or default to current data-theme attribute
    const savedTheme = localStorage.getItem('theme') || htmlElement.getAttribute('data-theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateButtonIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateButtonIcon(newTheme);
        });
    }

    function updateButtonIcon(theme) {
        if (!themeToggleBtn) return;
        if (theme === 'dark') {
            themeToggleBtn.innerHTML = '<span class="material-symbols-outlined">light_mode</span> Light Mode';
        } else {
            themeToggleBtn.innerHTML = '<span class="material-symbols-outlined">dark_mode</span> Dark Mode';
        }
    }
});
