const assetVersion = new URL(import.meta.url).search;

const { applySeo, bootPage, renderFooter } = await import(`../ui.js${assetVersion}`);

const siteConfig = bootPage("about");
const main = document.querySelector("#main-content");

applySeo(siteConfig, {
  title: siteConfig.about.eyebrow,
  description: siteConfig.about.intro,
  path: "/about/index.html",
  image: siteConfig.about.image.src,
  type: "profile",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `${siteConfig.about.eyebrow} | ${siteConfig.brand.name}`,
    url: `${siteConfig.seo.siteUrl}/about/index.html?lang=${siteConfig.locale}`,
    description: siteConfig.about.intro,
    inLanguage: siteConfig.lang,
  },
});

main.innerHTML = `
  <section class="page-hero">
    <div class="container about-hero">
      <div class="about-photo">
        <img src="../${siteConfig.about.image.src}" alt="${siteConfig.about.image.alt}" />
      </div>
      <div class="about-copy">
        <p class="section-kicker">${siteConfig.about.eyebrow}</p>
        <h1>${siteConfig.about.heading}</h1>
        <p class="page-lead">${siteConfig.about.intro}</p>
        <div class="hero-actions">
          <a class="button button--primary" href="../projects/index.html?lang=${siteConfig.locale}">${siteConfig.about.viewProjects}</a>
          <a class="button button--secondary" href="#contact">${siteConfig.about.getInTouch}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container about-grid">
      <div class="about-text">
        ${siteConfig.about.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </div>
      <div class="about-highlights">
        <p class="section-kicker">${siteConfig.about.highlightsLabel}</p>
        <ul class="focus-list">
          ${siteConfig.about.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  ${renderFooter(siteConfig)}
`;
