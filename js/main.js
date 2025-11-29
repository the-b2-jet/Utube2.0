const themeToggle = document.getElementById('theme-toggle');
const applyTheme = (theme) => {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
};

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

const menuBtn = document.querySelector('.menu-btn');
const sidebar = document.querySelector('.sidebar');
const videoGrid = document.querySelector('.video-grid');

if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        if (videoGrid) {
            videoGrid.classList.toggle('expand');
        }
    });
}