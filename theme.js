// Общий переключатель темы для всех страниц
(function () {
    function readTheme() {
        try {
            return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
        } catch (e) {
            // Браузер запретил хранилище: оставляем то, что уже на странице
            return document.documentElement.getAttribute('data-theme') || 'light';
        }
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const button = document.getElementById('themeToggle');
        if (button) {
            button.textContent = theme === 'dark' ? '☀️ День' : '🌙 Ночь';
        }
    }

    // Применяем тему сразу, до отрисовки страницы
    applyTheme(readTheme());

    document.addEventListener('DOMContentLoaded', function () {
        applyTheme(readTheme());
        document.getElementById('themeToggle').addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem('theme', next);
            } catch (e) {
                console.warn('Тему не удалось сохранить', e);
            }
            applyTheme(next);
        });
    });

    // Возврат кнопкой «Назад»: берём актуальную тему
    window.addEventListener('pageshow', function () {
        applyTheme(readTheme());
    });
})();
