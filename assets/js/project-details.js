"use strict";

(() => {
    const root = document.querySelector("[data-project-detail]");
    if (!root || !Array.isArray(window.PORTFOLIO_PROJECTS)) return;

    const slug = new URLSearchParams(window.location.search).get("slug");
    const sourceProject = window.PORTFOLIO_PROJECTS.find(item => item.slug === slug);
    const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));

    function render() {
        const i18n = window.PortfolioI18n;
        const t = key => i18n?.t(key) || key;
        const fa = i18n?.language === "fa";

        if (!sourceProject) {
            root.innerHTML = `
                <section class="project-not-found">
                    <span class="section-eyebrow">${escapeHTML(t("projectNotFoundEyebrow"))}</span>
                    <h1>${escapeHTML(t("projectNotFound"))}</h1>
                    <p>${escapeHTML(t("projectNotFoundHelp"))}</p>
                    <a class="project-link project-link--primary" href="projects.html">${escapeHTML(t("backToProjects"))}</a>
                </section>
            `;
            document.title = fa ? "پروژه پیدا نشد | پرهام یگانه" : "Project Not Found | Parham Yeganeh";
            return;
        }

        const project = i18n?.getProject(sourceProject) || sourceProject;
        document.title = fa
            ? `${project.title} — مطالعه موردی پروژه | پرهام یگانه`
            : `${project.title} — Project Case Study | Parham Yeganeh`;
        const descriptionMeta = document.querySelector('meta[name="description"]');
        if (descriptionMeta) descriptionMeta.content = project.summary;

        const githubLink = project.links.github
            ? `<a class="case-action case-action--secondary" href="${escapeHTML(project.links.github)}" target="_blank" rel="noopener noreferrer"><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-github"></use></svg><span>${escapeHTML(t("sourceCode"))}</span></a>`
            : "";

        const features = project.features.map(item => `
            <li><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-check"></use></svg><span>${escapeHTML(item)}</span></li>
        `).join("");

        const technologies = project.technologies.map(item => `<span class="case-tech">${escapeHTML(item)}</span>`).join("");

        const gallery = project.gallery.map((image, index) => {
            const number = fa ? new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(index + 1) : `0${index + 1}`;
            return `
                <button class="case-gallery__item" type="button"
                        data-gallery-index="${index}"
                        aria-label="${escapeHTML(t("openImage"))} ${number}: ${escapeHTML(image.alt)}">
                    <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}" loading="lazy" decoding="async">
                    <span class="case-gallery__zoom"><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-expand"></use></svg></span>
                    <span class="case-gallery__number">${number}</span>
                </button>
            `;
        }).join("");

        const note = project.note
            ? `<aside class="case-note"><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-info"></use></svg><p>${escapeHTML(project.note)}</p></aside>`
            : "";

        root.innerHTML = `
            <div class="case-breadcrumb">
                <a href="index.html">${escapeHTML(t("home"))}</a>
                <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-chevron-right"></use></svg>
                <a href="projects.html">${escapeHTML(t("projects"))}</a>
                <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-chevron-right"></use></svg>
                <span>${escapeHTML(project.title)}</span>
            </div>

            <section class="case-hero">
                <div class="case-hero__content">
                    <div class="case-eyebrow">
                        <span class="case-eyebrow__line"></span>
                        <span>${escapeHTML(project.eyebrow)}</span>
                        <span class="case-eyebrow__dot"></span>
                    </div>
                    <h1>${escapeHTML(project.title)}<span>.</span></h1>
                    <p class="case-hero__summary">${escapeHTML(project.summary)}</p>
                    <div class="case-meta">
                        <span><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-layers"></use></svg>${escapeHTML(project.category)}</span>
                        <span><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-check-circle"></use></svg>${escapeHTML(project.status)}</span>
                        ${project.responsive ? `<span><svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-mobile"></use></svg>${escapeHTML(t("responsiveDesign"))}</span>` : ""}
                    </div>
                    <div class="case-hero__actions">
                        <a class="case-action case-action--primary" href="${escapeHTML(project.links.live)}" target="_blank" rel="noopener noreferrer">
                            <span>${escapeHTML(t("visitLiveWebsite"))}</span>
                            <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>
                        </a>
                        ${githubLink}
                    </div>
                </div>
                <a class="case-hero__image" href="${escapeHTML(project.links.live)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(t("openLiveWebsite"))}: ${escapeHTML(project.title)}">
                    <img src="${escapeHTML(project.cover)}" alt="${escapeHTML(project.title)} — ${escapeHTML(project.category)}" fetchpriority="high">
                    <span class="case-hero__image-label">${fa ? "پیش‌نمایش پروژه" : "PROJECT PREVIEW"} <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg></span>
                </a>
            </section>

            <section class="case-section case-overview">
                <div class="case-section__heading">
                    <span class="section-eyebrow">${escapeHTML(t("theStory"))}</span>
                    <h2>${escapeHTML(t("projectOverview"))}</h2>
                </div>
                <div class="case-overview__grid">
                    <div><h3>${escapeHTML(t("aboutProject"))}</h3><p>${escapeHTML(project.overview)}</p></div>
                    <div><h3>${escapeHTML(t("challenge"))}</h3><p>${escapeHTML(project.challenge)}</p></div>
                    <div><h3>${escapeHTML(t("approach"))}</h3><p>${escapeHTML(project.solution)} ${escapeHTML(project.contribution)}</p></div>
                </div>
            </section>

            <section class="case-section">
                <div class="case-section__heading case-section__heading--row">
                    <div>
                        <span class="section-eyebrow">${escapeHTML(t("visualWalkthrough"))}</span>
                        <h2>${escapeHTML(t("projectGallery"))}</h2>
                    </div>
                    <span class="case-section__hint">${escapeHTML(t("selectImage"))}</span>
                </div>
                <div class="case-gallery">${gallery}</div>
            </section>

            <section class="case-section case-bottom-grid">
                <div class="case-features">
                    <span class="section-eyebrow">${escapeHTML(t("whatsIncluded"))}</span>
                    <h2>${escapeHTML(t("keyFeatures"))}</h2>
                    <ul>${features}</ul>
                </div>
                <div class="case-tech-panel">
                    <span class="section-eyebrow">${escapeHTML(t("builtWith"))}</span>
                    <h2>${escapeHTML(t("technologyStack"))}</h2>
                    <div class="case-tech-list">${technologies}</div>
                    ${note}
                </div>
            </section>

            <section class="case-next-projects">
                <div>
                    <span class="section-eyebrow">${escapeHTML(t("keepExploring"))}</span>
                    <h2>${escapeHTML(t("moreSelectedWork"))}</h2>
                </div>
                <a class="project-link project-link--primary" href="projects.html">${escapeHTML(t("allProjects"))} <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-arrow-right"></use></svg></a>
                <div class="case-related" data-related-projects></div>
            </section>
        `;

        const relatedContainer = root.querySelector("[data-related-projects]");
        const related = window.PORTFOLIO_PROJECTS.filter(item => item.slug !== sourceProject.slug).slice(0, 2);
        relatedContainer.innerHTML = related.map(original => {
            const item = i18n?.getProject(original) || original;
            return `
                <a class="related-project" href="project-details.html?slug=${encodeURIComponent(item.slug)}">
                    <img src="${escapeHTML(item.cover)}" alt="" loading="lazy">
                    <span><small>${escapeHTML(item.category)}</small><strong>${escapeHTML(item.title)}</strong></span>
                    <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>
                </a>
            `;
        }).join("");

        const dialog = document.querySelector("[data-lightbox]");
        const dialogImage = dialog?.querySelector("[data-lightbox-image]");
        const dialogCaption = dialog?.querySelector("[data-lightbox-caption]");
        const closeButton = dialog?.querySelector("[data-lightbox-close]");

        root.querySelectorAll("[data-gallery-index]").forEach(button => {
            button.addEventListener("click", () => {
                const image = project.gallery[Number(button.dataset.galleryIndex)];
                if (!dialog || !dialogImage || !image) return;
                dialogImage.src = image.src;
                dialogImage.alt = image.alt;
                dialogImage.hidden = false;
                if (dialogCaption) dialogCaption.textContent = image.alt;
                if (typeof dialog.showModal === "function") dialog.showModal();
            });
        });

        if (closeButton && dialog) {
            closeButton.onclick = () => dialog.close();
            dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
            dialog.onclose = () => {
                if (dialogImage) {
                    dialogImage.removeAttribute("src");
                    dialogImage.alt = "";
                    dialogImage.hidden = true;
                }
                if (dialogCaption) dialogCaption.textContent = "";
            };
        }

        root.querySelectorAll(".case-hero__image img, .case-gallery__item img, .related-project img").forEach(img => {
            const handleImageError = () => {
                const owner = img.closest(".case-hero__image, .case-gallery__item, .related-project");
                owner?.classList.add("has-image-error");
                img.remove();
                if (owner?.matches(".case-gallery__item")) {
                    owner.disabled = true;
                    owner.setAttribute("aria-disabled", "true");
                }
            };
            img.addEventListener("error", handleImageError, { once: true });
            if (img.complete && img.naturalWidth === 0) handleImageError();
        });
    }

    render();
    document.addEventListener("portfolio:languagechange", render);
})();
