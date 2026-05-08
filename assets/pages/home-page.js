const assetVersion = new URL(import.meta.url).search;

const { applySeo, bootPage, initRevealMotion, renderFooter, renderProjectCard } = await import(`../ui.js${assetVersion}`);

const siteConfig = bootPage("home");
const main = document.querySelector("#main-content");
const featuredProjects = siteConfig.projects.slice(0, 3);

applySeo(siteConfig, {
  title: siteConfig.brand.name,
  description: siteConfig.seo.defaultDescription,
  path: "/",
  image: siteConfig.hero.image.src,
  type: "website",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brand.name,
    url: `${siteConfig.seo.siteUrl}/`,
    inLanguage: siteConfig.lang,
    description: siteConfig.seo.defaultDescription,
  },
});

main.innerHTML = `
  <section class="hero home-hero">
    <div class="container home-hero__inner reveal-up">
      <div class="hero-copy home-hero__copy">
        <p class="section-kicker">${siteConfig.hero.eyebrow}</p>
        <h1>${siteConfig.hero.heading}</h1>
        <p class="hero-body">${siteConfig.hero.body}</p>
        <div class="hero-badges">
          ${siteConfig.hero.badges.map((badge) => `<span>${badge}</span>`).join("")}
        </div>
        <div class="hero-actions">
          <a class="button button--primary" href="${siteConfig.hero.primaryCta.href}">${siteConfig.hero.primaryCta.label}</a>
          <a class="button button--secondary" href="${siteConfig.hero.secondaryCta.href}?lang=${siteConfig.locale}">${siteConfig.hero.secondaryCta.label}</a>
          <a class="button button--ghost" href="${siteConfig.hero.tertiaryCta.href}?lang=${siteConfig.locale}">${siteConfig.hero.tertiaryCta.label}</a>
        </div>
      </div>
      <div class="hero-visual home-hero__visual">
        <div class="hero-image-wrap home-hero__image">
          <img src="./${siteConfig.hero.image.src}" alt="${siteConfig.hero.image.alt}" />
        </div>
      </div>
    </div>
  </section>

  <section class="section section--compact">
    <div class="container metrics-band reveal-up">
      ${siteConfig.hero.stats
        .map(
          (stat) => `
            <article class="metric-pill">
              <span>${stat.label}</span>
              <strong>${stat.value}</strong>
            </article>
          `
        )
        .join("")}
    </div>
  </section>

  <section class="section">
    <div class="container story-grid story-grid--feature apple-panel reveal-up">
      <div>
        <p class="section-kicker">${siteConfig.navigation[1].label}</p>
        <h2>${siteConfig.story.title}</h2>
        <div class="story-copy">
          ${siteConfig.story.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
      </div>
      <div class="story-visual">
        <img src="./${siteConfig.story.image.src}" alt="${siteConfig.story.image.alt}" />
      </div>
    </div>
  </section>

  <section class="section section--contrast">
    <div class="container showcase-panel reveal-up">
      <div class="showcase-copy">
        <p class="section-kicker">${siteConfig.home.focusKicker}</p>
        <h2>${siteConfig.home.focusHeading}</h2>
      </div>
      <div class="showcase-list">
        ${siteConfig.impactStrip.map((item) => `<span>${item}</span>`).join("")}
      </div>
    </div>
  </section>

  <section class="section section--contrast">
    <div class="container principle-grid">
      <article class="principle-card reveal-up">
        <p class="section-kicker">${siteConfig.principles.visionLabel}</p>
        <p>${siteConfig.principles.vision}</p>
      </article>
      <article class="principle-card reveal-up">
        <p class="section-kicker">${siteConfig.principles.missionLabel}</p>
        <p>${siteConfig.principles.mission}</p>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-heading reveal-up">
        <div>
          <p class="section-kicker">${siteConfig.home.servicesKicker}</p>
          <h2>${siteConfig.home.servicesHeading}</h2>
        </div>
      </div>
      <div class="services-grid">
        ${siteConfig.services
          .map(
            (service) => `
              <article class="service-card reveal-up">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-heading reveal-up">
        <div>
          <p class="section-kicker">${siteConfig.home.approachKicker}</p>
          <h2>${siteConfig.home.approachHeading}</h2>
        </div>
      </div>
      <div class="approach-grid">
        ${siteConfig.approach
          .map(
            (item) => `
              <article class="approach-card reveal-up">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section section--accent">
    <div class="container">
      <div class="section-heading reveal-up">
        <div>
          <p class="section-kicker">${siteConfig.home.projectsKicker}</p>
          <h2>${siteConfig.home.projectsHeading}</h2>
        </div>
        <a class="text-link" href="./projects/index.html?lang=${siteConfig.locale}">${siteConfig.home.browseProjects}</a>
      </div>
      <div class="project-grid">
        ${featuredProjects.map((project) => renderProjectCard(project, ".", siteConfig)).join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container quote-panel reveal-up">
      <p class="quote-mark">“</p>
      <blockquote>${siteConfig.testimonial.quote}</blockquote>
      <p class="quote-attribution">${siteConfig.testimonial.attribution}</p>
    </div>
  </section>

  <section class="section">
    <div class="container newsletter-panel reveal-up">
      <div>
        <h2>${siteConfig.newsletter.title}</h2>
        <p>${siteConfig.newsletter.description}</p>
      </div>
      <form class="subscribe-form">
        <label>
          <span>${siteConfig.ui.newsletterName}</span>
          <input type="text" name="name" placeholder="${siteConfig.ui.newsletterNamePlaceholder}" />
        </label>
        <label>
          <span>${siteConfig.ui.newsletterEmail}</span>
          <input type="email" name="email" placeholder="${siteConfig.ui.newsletterEmailPlaceholder}" />
        </label>
        <button class="button button--primary" type="submit">${siteConfig.newsletter.ctaLabel}</button>
      </form>
    </div>
  </section>

  ${renderFooter(siteConfig)}
`;

initRevealMotion();
