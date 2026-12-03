


(() => {
    const cfg = window.PORTFOLIO || {};
    const root = document.body.dataset.root || "./";
    const page = document.body.dataset.page || "";

    const $ = (s, p = document) => p.querySelector(s);

    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));

    const url = p => root + p;

    async function loadLayout() {
        try {
            const [h, f] = await Promise.all([
                fetch(root + "partials/header.html"),
                fetch(root + "partials/footer.html")
            ]);

            if (h.ok) $("#site-header").innerHTML = await h.text();
            if (f.ok) $("#site-footer").innerHTML = await f.text();

            initNav();
            initFooter();

        } catch (e) {
            console.warn(
                "Shared layout could not load. Run the site through a local server.",
                e
            );
        }
    }

    function initNav() {
        const nav = $(".main-nav");
        const toggle = $(".menu-toggle");

        if (!nav || !toggle) return;

        nav.querySelectorAll("a").forEach(a => {
            if (
                a.dataset.nav === page ||
                (page === "case-study" && a.dataset.nav === "projects")
            ) {
                a.classList.add("active");
            }

            a.href = url(a.getAttribute("href"));
        });

        $(".brand")?.setAttribute("href", url("index.html"));

        toggle.addEventListener("click", () => {
            const open = toggle.getAttribute("aria-expanded") === "true";

            toggle.setAttribute("aria-expanded", String(!open));
            nav.classList.toggle("open", !open);
            document.body.classList.toggle("menu-open", !open);
        });

        nav.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");
            });
        });
    }

    function initFooter() {
        document.querySelectorAll(".site-footer a").forEach(a => {
            const h = a.getAttribute("href");

            if (h && !h.startsWith("#") && !h.startsWith("http")) {
                a.href = url(h);
            }
        });

        $(".back-top")?.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // PROJECT CARDS
    function projectCard(p, featured = false) {
        const cover = p.cover
            ? `<img src="${esc(url(p.cover))}"
                    alt="${esc(p.name)} project preview"
                    loading="lazy">`
            : `<div class="project-art">
                    <span>${esc(p.name.slice(0, 1))}</span>
                    <i></i>
               </div>`;

        // Open Behance if a link exists; otherwise use the local case-study page.
        const projectLink = p.behance || url(p.path);
        const external = Boolean(p.behance);

        return `
            <article class="project-card reveal ${featured ? "featured" : ""}">

                <a class="project-visual"
                   href="${esc(projectLink)}"
                   ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>

                    ${cover}

                    <span class="card-arrow">↗</span>
                </a>

                <div class="project-meta">
                    <div>
                        <h3>${esc(p.name)}</h3>
                        ${p.category
                            ? `<p class="muted">${esc(p.category)}</p>`
                            : ""}
                    </div>

                    ${p.year
                        ? `<span class="project-year">${esc(p.year)}</span>`
                        : ""}
                </div>

                ${p.summary
                    ? `<p class="project-summary">${esc(p.summary)}</p>`
                    : ""}

                <a class="text-link"
                   href="${esc(projectLink)}"
                   ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                    ${external
                        ? "View Project on Behance ↗"
                        : "View case study ↗"}
                </a>

            </article>
        `;
    }

    function renderProjects(id, limit) {
        const el = $("#" + id);

        if (!el) return;

        (cfg.projects || [])
            .slice(0, limit || 99)
            .forEach((p, i) => {
                el.insertAdjacentHTML(
                    "beforeend",
                    projectCard(p, i === 0)
                );
            });
    }

    // SERVICES
    function serviceCard(name, i) {
        const icons = ["✳", "◈", "⌘", "↗", "⌗", "⟳", "▦", "⌕"];

        return `
            <article class="service-card reveal">

                <span class="service-number">
                    ${String(i + 1).padStart(2, "0")}
                </span>

                <div class="service-icon">
                    ${icons[i % icons.length]}
                </div>

                <h3>${esc(name)}</h3>

                <a class="text-link"
                   href="${esc(url("contact.html"))}?service=${encodeURIComponent(name)}">
                    Discuss this service ↗
                </a>

            </article>
        `;
    }

    function renderServices(id, limit) {
        const el = $("#" + id);

        if (el) {
            (cfg.services || [])
                .slice(0, limit || 99)
                .forEach((s, i) => {
                    el.insertAdjacentHTML(
                        "beforeend",
                        serviceCard(s, i)
                    );
                });
        }
    }

    // SKILL CHIPS
    function chips(id, items) {
        const el = $("#" + id);

        if (el) {
            el.innerHTML = (items || [])
                .map(x => `<span class="chip">${esc(x)}</span>`)
                .join("");
        }
    }

    // PAGE CONTENT
    function initPage() {

        // Projects
        renderProjects("home-projects", 3);
        renderProjects("all-projects");

        // Services
        renderServices("home-services", 4);
        renderServices("all-services");

        // Skills and strengths
        chips("home-skills", cfg.skillCategories);
        chips("strengths", cfg.strengths);

        // Design process
        const process = $("#design-process");

        if (process) {
            (cfg.designProcess || []).forEach((s, i) => {
                process.insertAdjacentHTML("beforeend", `
                    <div class="process-item reveal">
                        <span>${String(i + 1).padStart(2, "0")}</span>
                        <strong>${esc(s)}</strong>
                    </div>
                `);
            });
        }

        // Skill categories
        const skills = $("#skill-categories");

        if (skills) {
            (cfg.skillCategories || []).forEach((s, i) => {
                skills.insertAdjacentHTML("beforeend", `
                    <article class="category-card reveal">

                        <span class="service-number">
                            ${String(i + 1).padStart(2, "0")}
                        </span>

                        <h3>${esc(s)}</h3>

                        <p class="muted">
                            A focus area in my design practice.
                        </p>

                    </article>
                `);
            });
        }

        // Packages
        const packages = $("#package-grid");

        if (packages) {
            (cfg.packages || []).forEach(p => {
                packages.insertAdjacentHTML("beforeend", `
                    <article class="package-card reveal ${p.featured ? "featured" : ""}">

                        ${p.featured
                            ? '<span class="eyebrow">FLEXIBLE OPTION</span>'
                            : ""}

                        <h3>${esc(p.name)}</h3>

                        <p class="price-label">
                            Contact for pricing <small>USD</small>
                        </p>

                        <ul>
                            ${(p.items || [])
                                .map(x => `<li>${esc(x)}</li>`)
                                .join("")}
                        </ul>

                        <a class="btn ${p.featured
                            ? "btn-primary"
                            : "btn-secondary"}"
                           href="${esc(url("contact.html"))}">
                            Get Started ↗
                        </a>

                    </article>
                `);
            });
        }

        // Certificates

        const cert = $("#certificate-gallery");

        if (cert && cfg.certificates?.length) {
            cert.innerHTML = "";

            cfg.certificates.forEach(c => {
                cert.insertAdjacentHTML("beforeend", `
                    <article class="certificate-card reveal">

                        <div class="certificate-image-wrapper">
                            <img
                                src="${esc(url(c.image))}"
                                alt="${esc(c.name)}"
                                loading="lazy"
                                onerror="this.style.display='none';"
                            >
                        </div>

                        <div class="certificate-info">
                            <h3>${esc(c.name)}</h3>
                            <p>${esc(c.organization || "")}</p>
                            ${c.date ? `<small>${esc(c.date)}</small>` : ""}
                        </div>

                    </article>
                `);
            });
        }

        // Social links
        document.querySelectorAll("[data-social-links]").forEach(el => {
            const links = cfg.contact || {};

            Object.entries(links)
                .filter(([k, v]) => v)
                .forEach(([k, v]) => {
                    el.insertAdjacentHTML("beforeend", `
                        <a href="${esc(v)}"
                           target="_blank"
                           rel="noopener noreferrer">
                            ${esc(k)}
                        </a>
                    `);
                });
        });

        // Contact page social links
        const contactSocial = $("#contact-socials");

        if (contactSocial) {
            Object.entries(cfg.contact || {})
                .filter(([k, v]) => v)
                .forEach(([k, v]) => {
                    contactSocial.insertAdjacentHTML("beforeend", `
                        <a href="${esc(v)}"
                           target="_blank"
                           rel="noopener noreferrer">
                            ${esc(k)}
                        </a>
                    `);
                });
        }

        // Contact form
        const form = $("#contact-form");

        if (form) {
            initContact(form);
        }

        // Animations
        initMotion();
    }

    // CONTACT FORM
    function initContact(form) {
        const select = form.elements.service;

        if (!select) return;

        (cfg.services || []).forEach(s => {
            select.add(new Option(s, s));
        });

        const selected = new URLSearchParams(location.search).get("service");

        if (selected) {
            select.value = selected;
        }

        form.addEventListener("submit", e => {
            e.preventDefault();

            const status = $("#form-status");

            if (!form.reportValidity()) return;

            const data = Object.fromEntries(
                new FormData(form).entries()
            );

            const recipient = cfg.contact?.email?.trim();

            if (!recipient) {
                status.textContent =
                    "Please add your email address in js/config.js before using the contact form.";

                status.className = "form-status info";
                return;
            }

            const subject = data.subject ||
                `Portfolio Inquiry - ${data.service || "New Message"}`;

            const body = `
Name: ${data.name}
Email: ${data.email}
Service: ${data.service}

Message:
${data.message}
            `.trim();

            const mailtoLink =
                `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            status.textContent = "Opening your email application...";
            status.className = "form-status info";

            window.location.href = mailtoLink;
        });
    }

    // SCROLL ANIMATIONS
    function initMotion() {
        const revealElements = document.querySelectorAll(".reveal");

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !("IntersectionObserver" in window)
        ) {
            revealElements.forEach(el => {
                el.classList.add("is-visible");
            });

            return;
        }

        // Stagger cards sharing the same parent
        const groups = new Map();

        revealElements.forEach(el => {
            const parent = el.parentElement;

            if (!groups.has(parent)) {
                groups.set(parent, []);
            }

            groups.get(parent).push(el);
        });

        groups.forEach(items => {
            items.forEach((el, index) => {
                el.style.transitionDelay =
                    `${Math.min(index, 5) * 120}ms`;
            });
        });

        // Reveal elements on scroll
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach(el => {
            observer.observe(el);
        });
    }

    // START
    loadLayout().then(initPage);

})();
