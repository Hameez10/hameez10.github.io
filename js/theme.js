(function () {
    const STORAGE_KEY = 'hameez-theme';

    function preferredTheme() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') return stored;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.style.colorScheme = theme;
        const toggle = document.querySelector('.theme-toggle');
        if (toggle) {
            const next = theme === 'dark' ? 'light' : 'dark';
            toggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
            toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
            toggle.textContent = theme === 'dark' ? 'Light' : 'Dark';
        }
    }

    applyTheme(preferredTheme());

    window.HameezTheme = {
        get: function () {
            return document.documentElement.getAttribute('data-theme') || preferredTheme();
        },
        set: function (theme) {
            localStorage.setItem(STORAGE_KEY, theme);
            applyTheme(theme);
        },
        toggle: function () {
            this.set(this.get() === 'dark' ? 'light' : 'dark');
        },
        syncToggle: function () {
            applyTheme(this.get());
        }
    };
})();
