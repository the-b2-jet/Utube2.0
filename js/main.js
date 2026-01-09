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

if (menuBtn && sidebar) {
    menuBtn.onclick = () => {
        sidebar.classList.toggle('collapsed');
        
        const mainContent = document.querySelector('.video-grid') || 
                            document.querySelector('.watch-container') || 
                            document.querySelector('.channel-content');
        
        if (mainContent) {
            mainContent.classList.toggle('expand');
        }
    };
}