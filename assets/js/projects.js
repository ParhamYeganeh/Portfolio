"use strict";

(() => {
    const grid = document.querySelector("[data-project-grid]");
    const filterButtons = [...document.querySelectorAll("[data-project-filter]")];
    const count = document.querySelector("[data-project-count]");

    if (!grid || !Array.isArray(window.PORTFOLIO_PROJECTS)) return;

    const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
    let activeFilter = "all";

    function render() {
        const i18n = window.PortfolioI18n;
        const projects = window.PORTFOLIO_PROJECTS.filter(project =>
            activeFilter === "all" || project.category === activeFilter
        );
        const number = i18n?.language === "fa"
            ? new Intl.NumberFormat("fa-IR").format(projects.length)
            : String(projects.length);
        if (count) count.textContent = i18n?.language === "fa"
            ? `${number} پروژه`
            : `${number} ${projects.length === 1 ? "project" : "projects"}`;

        grid.innerHTML = projects.map(original => {
            const project = i18n?.getProject(original) || original;
            const viewLabel = i18n?.t("viewCaseStudy") || "View Case Study";
            const openLabel = i18n?.t("openLiveWebsite") || "Open live website";
            return `
                <article class="project-card">
                    <a class="project-card__image-link"
                       href="project-details.html?slug=${encodeURIComponent(project.slug)}"
                       aria-label="${escapeHTML(viewLabel)}: ${escapeHTML(project.title)}">
                        <img class="project-card__image"
                             src="${escapeHTML(project.cover)}"
                             alt="${escapeHTML(project.title)} — ${escapeHTML(project.category)}"
                             loading="lazy" decoding="async">
                        <span class="project-card__image-label">${escapeHTML(project.category)}</span>
                    </a>
                    <div class="project-card__body">
                        <div class="project-card__topline">
                            <span class="project-card__eyebrow">${escapeHTML(project.eyebrow)}</span>
                            <span class="project-card__status"><i></i>${escapeHTML(project.status)}</span>
                        </div>
                        <h2>${escapeHTML(project.title)}</h2>
                        <p>${escapeHTML(project.summary)}</p>
                        <div class="project-card__tags">
                            ${project.technologies.slice(0, 4).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}
                        </div>
                        <div class="project-card__actions">
                            <a class="project-link project-link--primary"
                               href="project-details.html?slug=${encodeURIComponent(project.slug)}">
                                <span>${escapeHTML(viewLabel)}</span>
                                <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>
                            </a>
                            <a class="project-link project-link--icon"
                               href="${escapeHTML(project.links.live)}"
                               target="_blank" rel="noopener noreferrer"
                               aria-label="${escapeHTML(openLabel)}: ${escapeHTML(project.title)}">
                                <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-globe-small"></use></svg>
                            </a>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll("img").forEach(img => {
            const handleImageError = () => {
                img.closest(".project-card__image-link")?.classList.add("has-image-error");
                img.remove();
            };
            img.addEventListener("error", handleImageError, { once: true });
            if (img.complete && img.naturalWidth === 0) handleImageError();
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.projectFilter || "all";
            filterButtons.forEach(item => {
                const active = item === button;
                item.classList.toggle("is-active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            render();
        });
    });

    render();
    document.addEventListener("portfolio:languagechange", render);
})();
