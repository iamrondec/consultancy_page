const assetVersion = new URL(import.meta.url).search;

const { applySeo, bootPage, renderFooter, renderProjectCard } = await import(`../ui.js${assetVersion}`);

const siteConfig = bootPage("projects");
const main = document.querySelector("#main-content");

applySeo(siteConfig, {
  title: siteConfig.projectsPage.kicker,
  description: siteConfig.projectsPage.body,
  path: "/projects/index.html",
  image: siteConfig.seo.defaultImage,
  type: "website",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.projectsPage.kicker} | ${siteConfig.brand.name}`,
    url: `${siteConfig.seo.siteUrl}/projects/index.html?lang=${siteConfig.locale}`,
    description: siteConfig.projectsPage.body,
    inLanguage: siteConfig.lang,
  },
});

try {
  const projects = Array.isArray(siteConfig.projects) ? siteConfig.projects : [];

  main.innerHTML = `
    <section class="page-hero">
      <div class="container narrow">
        <p class="section-kicker">${siteConfig.projectsPage.kicker}</p>
        <h1>${siteConfig.projectsPage.heading}</h1>
        <p>${siteConfig.projectsPage.body}</p>
      </div>
    </section>

    <section class="section">
      <div class="container project-grid">
        ${projects.map((project) => renderProjectCard(project, "..", siteConfig)).join("")}
      </div>
    </section>

    ${renderFooter(siteConfig)}
  `;
} catch (error) {
  console.error("Projects page failed to render", error);
  main.innerHTML = `
    <section class="page-hero">
      <div class="container narrow">
        <h1>${siteConfig.projectsPage?.kicker ?? "Projects"}</h1>
        <p>There was a problem loading this page. Please refresh and try again.</p>
      </div>
    </section>
  `;
}
