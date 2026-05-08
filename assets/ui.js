const assetVersion = new URL(import.meta.url).search;

const { getLocalizedSiteConfig, getPreferredLocale, localizeHref, persistLocale } = await import(
  `./site-config.js${assetVersion}`
);

function pagePrefix(page) {
  return page === "projects" || page === "about" ? "../" : "./";
}

function navHref(page, href, locale) {
  if (href.startsWith("#")) {
    return localizeHref(href, locale);
  }

  if (href.startsWith("./")) {
    return localizeHref(`${pagePrefix(page)}${href.slice(2)}`, locale);
  }

  return localizeHref(`${pagePrefix(page)}${href}`, locale);
}

export function renderShell(page, siteConfig) {
  const shell = document.querySelector("#site-shell");

  shell.innerHTML = `
    <header class="site-header">
      <div class="container header-row">
        <a class="brand-mark" href="${localizeHref(`${pagePrefix(page)}index.html`, siteConfig.locale)}">
          <span class="brand-mark__name">${siteConfig.brand.name}</span>
          <span class="brand-mark__tag">${siteConfig.brand.tagline}</span>
        </a>
        <div class="header-actions">
          <label class="locale-switcher">
            <span class="locale-switcher__label">${siteConfig.ui.language}</span>
            <select id="locale-select" aria-label="${siteConfig.ui.language}">
              ${siteConfig.supportedLocales
                .map(
                  (locale) =>
                    `<option value="${locale.code}" ${locale.code === siteConfig.locale ? "selected" : ""}>${locale.label}</option>`
                )
                .join("")}
            </select>
          </label>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
            ${siteConfig.ui.menu}
          </button>
        </div>
        <nav id="site-nav" class="site-nav" aria-label="Main navigation">
          ${siteConfig.navigation
            .map((item) => {
              const isHome = item.href === "./index.html";
              const isAbout = item.href.includes("./about/");
              const isProjects = item.href.includes("./projects/");
              const active =
                (page === "home" && isHome) ||
                (page === "about" && isAbout) ||
                (page === "projects" && isProjects);

              return `<a class="${active ? "is-active" : ""}" href="${navHref(page, item.href, siteConfig.locale)}">${item.label}</a>`;
            })
            .join("")}
        </nav>
      </div>
    </header>
  `;

  const menuButton = shell.querySelector(".menu-toggle");
  const nav = shell.querySelector(".site-nav");
  const select = shell.querySelector("#locale-select");

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open");
  });

  select.addEventListener("change", (event) => {
    const nextLocale = event.target.value;
    persistLocale(nextLocale);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLocale);
    window.location.href = url.toString();
  });
}

export function renderFooter(siteConfig) {
  return `
    <footer id="contact" class="site-footer">
      <div class="container footer-grid">
        <div class="footer-copy">
          <p class="section-kicker">${siteConfig.ui.contactKicker}</p>
          <h2>${siteConfig.contact.title}</h2>
          <p>${siteConfig.contact.body}</p>
        </div>
        <div class="contact-card">
          <p class="contact-label">${siteConfig.brand.name}</p>
          <a href="mailto:${siteConfig.brand.email}">${siteConfig.brand.email}</a>
          <a href="tel:${siteConfig.brand.phone.replace(/[^\d+]/g, "")}">${siteConfig.brand.phone}</a>
          <p>${siteConfig.brand.location}</p>
        </div>
      </div>
    </footer>
  `;
}

export function renderProjectCard(project, basePath = ".", siteConfig) {
  return `
    <article class="project-card project-card--${project.accent}">
      <div class="project-card__media">
        <img src="${basePath}/${project.image.src}" alt="${project.image.alt}" />
      </div>
      <div class="project-card__content">
        <p class="project-card__eyebrow">${siteConfig.ui.caseStudy}</p>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <a class="text-link" href="${localizeHref(`${basePath}/project.html?slug=${project.slug}`, siteConfig.locale)}">${siteConfig.ui.viewProject}</a>
      </div>
    </article>
  `;
}

function absoluteUrl(input, siteConfig) {
  return new URL(input, `${siteConfig.seo.siteUrl.replace(/\/$/, "")}/`).toString();
}

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function setJsonLd(id, data) {
  let element = document.head.querySelector(`script[data-seo="${id}"]`);
  if (!element) {
    element = document.createElement("script");
    element.type = "application/ld+json";
    element.dataset.seo = id;
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

export function applySeo(siteConfig, options = {}) {
  const {
    title = siteConfig.brand.name,
    description = siteConfig.seo.defaultDescription,
    path = window.location.pathname,
    image = siteConfig.seo.defaultImage,
    type = "website",
    keywords = siteConfig.seo.keywords,
    jsonLd = null,
  } = options;

  const titleText = title.includes(siteConfig.seo.siteTitle) ? title : `${title} | ${siteConfig.seo.siteTitle}`;
  const canonicalUrl = new URL(window.location.pathname, siteConfig.seo.siteUrl);
  const currentParams = new URLSearchParams(window.location.search);
  ["lang", "slug"].forEach((key) => {
    if (currentParams.has(key)) {
      canonicalUrl.searchParams.set(key, currentParams.get(key));
    }
  });

  if (path && path !== window.location.pathname) {
    canonicalUrl.pathname = path;
  }

  const imageUrl = absoluteUrl(image, siteConfig);
  const pageUrl = canonicalUrl.toString();

  document.title = titleText;
  document.documentElement.lang = siteConfig.lang;

  upsertMeta('meta[name="description"]', { name: "description", content: description });
  upsertMeta('meta[name="keywords"]', { name: "keywords", content: keywords.join(", ") });
  upsertMeta('meta[name="robots"]', { name: "robots", content: "index,follow,max-image-preview:large" });
  upsertMeta('meta[property="og:type"]', { property: "og:type", content: type });
  upsertMeta('meta[property="og:title"]', { property: "og:title", content: titleText });
  upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
  upsertMeta('meta[property="og:url"]', { property: "og:url", content: pageUrl });
  upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: siteConfig.brand.name });
  upsertMeta('meta[property="og:image"]', { property: "og:image", content: imageUrl });
  upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: siteConfig.lang });
  upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
  upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: titleText });
  upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
  upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: imageUrl });
  upsertLink("canonical", pageUrl);

  setJsonLd("organization", {
    "@context": "https://schema.org",
    "@type": siteConfig.seo.companyType,
    name: siteConfig.brand.name,
    url: siteConfig.seo.siteUrl,
    image: absoluteUrl(siteConfig.seo.defaultImage, siteConfig),
    description: siteConfig.seo.defaultDescription,
    email: siteConfig.brand.email,
    telephone: siteConfig.brand.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Torenstraat 39",
      addressLocality: "Soest",
      postalCode: "3764CL",
      addressCountry: "NL",
    },
  });

  setJsonLd(
    "webpage",
    jsonLd ?? {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: titleText,
      description,
      url: pageUrl,
      inLanguage: siteConfig.lang,
    }
  );
}

export function initRevealMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal-up").forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  document.querySelectorAll(".reveal-up").forEach((element) => observer.observe(element));
}

export function bootPage(page) {
  const locale = getPreferredLocale();
  const siteConfig = getLocalizedSiteConfig(locale);
  document.documentElement.lang = siteConfig.lang;
  document.documentElement.dir = siteConfig.dir;
  renderShell(page, siteConfig);
  return siteConfig;
}
