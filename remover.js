// ==UserScript==
// @name         LMS MTI Dark + Remove Footer
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Тёмный фон и удаление футера на LMS MTI
// @match        *://lms.mti.moscow/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

GM_addStyle(`
    /* Скрываем футер */
    #footer { display: none !important; }

    /* Тёмный фон страницы */
    html, body {
        background-color: #121212 !important;
        color: #e0e0e0 !important;
    }

    /* Основные контейнеры */
    #page, #page-wrapper, #page-content, #region-main,
    #region-main-box, .container, .container-fluid,
    .card, .block, .box, .generalbox, .course-content,
    .drawer, .navbar, .main-inner, [role="main"] {
        background-color: #1e1e1e !important;
        color: #e0e0e0 !important;
        border-color: #333 !important;
    }

    /* Ссылки */
    a { color: #6ab0ff !important; }
    a:hover { color: #9cc9ff !important; }

    /* Заголовки */
    h1, h2, h3, h4, h5, h6 {
        color: #f0f0f0 !important;
    }

    /* Таблицы */
    table, th, td {
        background-color: #1e1e1e !important;
        color: #e0e0e0 !important;
        border-color: #333 !important;
    }

    /* Поля ввода */
    input, textarea, select {
        background-color: #2a2a2a !important;
        color: #e0e0e0 !important;
        border-color: #444 !important;
    }
`);

(function() {
    'use strict';

    function removeFooter() {
        const footer = document.getElementById('footer');
        if (footer) {
            footer.remove();
        }
    }

    removeFooter();

    const observer = new MutationObserver(removeFooter);
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();
