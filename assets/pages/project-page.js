const assetVersion = new URL(import.meta.url).search;

const { applySeo, bootPage, renderFooter } = await import(`../ui.js${assetVersion}`);

const siteConfig = bootPage("project-detail");
const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const projects = Array.isArray(siteConfig.projects) ? siteConfig.projects : [];
const fallbackProject = projects[0] ?? {
  title: siteConfig.projectsPage?.kicker ?? "Project",
  summary: "",
  challenge: "",
  solution: "",
  impact: "",
  metrics: [],
  image: {
    src: "assets/images/originals/project-community.jpg",
    alt: "Project image",
  },
};
const project = projects.find((item) => item.slug === slug) ?? fallbackProject;
const main = document.querySelector("#main-content");

applySeo(siteConfig, {
  title: project.title,
  description: project.summary || siteConfig.projectsPage.body,
  path: "/project.html",
  image: project.image.src,
  type: "article",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.summary || siteConfig.projectsPage.body,
    image: `${siteConfig.seo.siteUrl}/${project.image.src}`,
    mainEntityOfPage: `${siteConfig.seo.siteUrl}/project.html?slug=${project.slug}&lang=${siteConfig.locale}`,
    inLanguage: siteConfig.lang,
    author: {
      "@type": siteConfig.seo.companyType,
      name: siteConfig.brand.name,
      url: siteConfig.seo.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: siteConfig.seo.siteUrl,
    },
  },
});

main.innerHTML = `
  <section class="page-hero page-hero--detail">
    <div class="container detail-hero">
      <div>
        <a class="text-link" href="./projects/index.html?lang=${siteConfig.locale}">${siteConfig.projectDetail.backToProjects}</a>
        <p class="section-kicker">${siteConfig.ui.caseStudy}</p>
        <h1>${project.title}</h1>
        <p>${project.summary}</p>
      </div>
      <div class="detail-image-card">
        <img src="./${project.image.src}" alt="${project.image.alt}" />
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container detail-metrics">
      ${project.metrics
        .map(
          (metric) => `
            <div>
              <span>${metric.label}</span>
              <strong>${metric.value}</strong>
            </div>
          `
        )
        .join("")}
    </div>
  </section>

  <section class="section">
    <div class="container detail-grid">
      <article>
        <p class="section-kicker">${siteConfig.projectDetail.challenge}</p>
        <p>${project.challenge}</p>
      </article>
      <article>
        <p class="section-kicker">${siteConfig.projectDetail.solution}</p>
        <p>${project.solution}</p>
      </article>
      <article>
        <p class="section-kicker">${siteConfig.projectDetail.impact}</p>
        <p>${project.impact}</p>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="container detail-cta">
      <div>
        <p class="section-kicker">${siteConfig.projectDetail.nextStep}</p>
        <h2>${siteConfig.projectDetail.ctaHeading}</h2>
        <p>${siteConfig.projectDetail.ctaBody}</p>
      </div>
      <a class="button button--primary" href="#contact">${siteConfig.projectDetail.ctaButton}</a>
    </div>
  </section>

  ${renderFooter(siteConfig)}
`;
