const NAV_ENHANCE_CSS = `
@media (max-width: 900px) {
    .navbar .nav-container {
        justify-content: space-between !important;
        padding: 0.65rem 1rem !important;
    }
    .navbar .nav-brand { display: inline-flex !important; }
    .navbar .nav-toggle { display: inline-flex !important; }
    .navbar .nav-links {
        display: none !important;
        position: absolute !important;
        top: 100% !important;
        left: 0 !important;
        right: 0 !important;
        width: 100% !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 0 !important;
        background: rgba(255, 255, 255, 0.98) !important;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
        padding: 0.5rem 1rem 1rem !important;
    }
    .navbar .nav-links.open { display: flex !important; }
    .navbar .nav-links a {
        padding: 0.85rem 0.25rem !important;
        margin: 0 !important;
        border-bottom: 1px solid rgba(45, 52, 54, 0.08);
        font-size: 1rem !important;
    }
}
`;

function ensureNavStyles() {
    if (document.getElementById('nav-enhance-css')) return;
    const style = document.createElement('style');
    style.id = 'nav-enhance-css';
    style.textContent = NAV_ENHANCE_CSS;
    document.head.appendChild(style);
}

async function loadNavbar() {
    try {
        const existingNav = document.querySelector('nav.navbar');
        if (existingNav && existingNav.querySelector('.nav-links')) {
            initializeNavbar();
            return;
        }

        const paths = [
            './components/navbar.html',
            '../components/navbar.html',
            '/components/navbar.html'
        ];

        let navbarHtml = null;
        for (const path of paths) {
            try {
                const response = await fetch(path);
                if (response.ok) {
                    navbarHtml = await response.text();
                    break;
                }
            } catch (e) {
                continue;
            }
        }

        if (navbarHtml) {
            const navbarPlaceholder = document.getElementById('navbar-placeholder');

            if (navbarPlaceholder) {
                navbarPlaceholder.innerHTML = navbarHtml;
            } else if (existingNav) {
                existingNav.outerHTML = navbarHtml;
            } else {
                const contentWrapper = document.querySelector('.content-wrapper');
                const target = contentWrapper || document.body;
                target.insertAdjacentHTML('afterbegin', navbarHtml);
            }

            initializeNavbar();
        } else if (existingNav) {
            initializeNavbar();
        }
    } catch (error) {
        console.error('Error loading navbar:', error);
        const existingNav = document.querySelector('nav.navbar');
        if (existingNav) {
            initializeNavbar();
        }
    }
}

function initializeNavbar() {
    ensureNavStyles();

    const navbar = document.querySelector('nav.navbar');
    const navContainer = navbar && navbar.querySelector('.nav-container');
    const navLinks = navbar && navbar.querySelector('.nav-links');
    if (!navbar || !navContainer || !navLinks) return;

    if (!navContainer.querySelector('.nav-brand')) {
        const brand = document.createElement('a');
        brand.href = 'index.html';
        brand.className = 'nav-brand';
        brand.textContent = 'Hameez Iqbal';
        navContainer.insertBefore(brand, navContainer.firstChild);
    }

    if (!navbar.querySelector('.theme-toggle')) {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle';
        themeToggle.type = 'button';
        navbar.appendChild(themeToggle);
        themeToggle.addEventListener('click', () => {
            if (window.HameezTheme) window.HameezTheme.toggle();
        });
        if (window.HameezTheme) window.HameezTheme.syncToggle();
    }

    if (!navContainer.querySelector('.nav-toggle')) {
        const toggle = document.createElement('button');
        toggle.className = 'nav-toggle';
        toggle.type = 'button';
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '<span></span><span></span><span></span>';
        navContainer.appendChild(toggle);
    }

    const toggle = navContainer.querySelector('.nav-toggle');
    const closeMenu = () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.onclick = () => {
        const open = !navLinks.classList.contains('open');
        navLinks.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', loadNavbar);
