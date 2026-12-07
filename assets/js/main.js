"use strict";

(() => {
    const header = document.querySelector("#site-header");
    const nav = document.querySelector("#primary-navigation");
    const menuToggle = document.querySelector("#menu-toggle");
    const languageToggle = document.querySelector("#language-toggle");
    const languageMenu = document.querySelector("#language-menu");
    const portrait = document.querySelector(".hero-portrait");
    const portraitFallback = document.querySelector("#portrait-fallback");

    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = String(new Date().getFullYear());
    });

    const setMenuOpen = (isOpen) => {
        if (!nav || !menuToggle) return;
        nav.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        const isPersian = document.documentElement.lang === "fa";
        menuToggle.setAttribute("aria-label", isPersian
            ? (isOpen ? "بستن منو" : "باز کردن منو")
            : (isOpen ? "Close navigation" : "Open navigation"));
    };

    const setLanguageMenuOpen = (isOpen) => {
        if (!languageToggle || !languageMenu) return;
        languageToggle.setAttribute("aria-expanded", String(isOpen));
        languageMenu.hidden = !isOpen;
    };

    const closeMenus = () => {
        setMenuOpen(false);
        setLanguageMenuOpen(false);
    };

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            setMenuOpen(!isOpen);
            setLanguageMenuOpen(false);
        });
    }

    if (nav) {
        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });
    }

    if (languageToggle) {
        languageToggle.addEventListener("click", () => {
            const isOpen = languageToggle.getAttribute("aria-expanded") === "true";
            setLanguageMenuOpen(!isOpen);
            setMenuOpen(false);
        });
    }

    document.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (!target.closest(".language-switcher")) setLanguageMenuOpen(false);
        if (!target.closest(".header-inner")) setMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenus();
    });

    const desktopQuery = window.matchMedia("(min-width: 1021px)");
    const resetNavigationOnResize = (event) => {
        if (event.matches) setMenuOpen(false);
    };
    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", resetNavigationOnResize);
    } else {
        desktopQuery.addListener(resetNavigationOnResize);
    }

    const updateHeader = () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    document.addEventListener("portfolio:languagechange", () => {
        if (menuToggle) {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            const isPersian = document.documentElement.lang === "fa";
            menuToggle.setAttribute("aria-label", isPersian
                ? (isOpen ? "بستن منو" : "باز کردن منو")
                : (isOpen ? "Close navigation" : "Open navigation"));
        }
    });

    if (portrait && portraitFallback) {
        const showFallback = () => {
            portrait.hidden = true;
            portraitFallback.hidden = false;
        };
        portrait.addEventListener("error", showFallback, { once: true });
        if (portrait.complete && portrait.naturalWidth === 0) showFallback();
    }
})();
