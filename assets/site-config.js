const shared = {
  brand: {
    name: "Sarzate Consultancy",
    email: "info@sarzateconsultancy.com",
    phone: "(+31) 630 1313 85",
    location: "Torenstraat 39 Soest, 3764CL, Netherlands",
  },
  seo: {
    siteTitle: "Sarzate Consultancy",
    siteUrl: "https://www.sarzateconsultancy.com",
    defaultDescription:
      "Sarzate Consultancy helps tourism and destination organizations improve operations, visitor experience, and sustainability through strategy, technology, and service design.",
    defaultImage: "assets/images/originals/project-community.jpg",
    companyType: "ProfessionalService",
    keywords: [
      "tourism consultancy",
      "sustainable tourism",
      "destination strategy",
      "tourism technology",
      "service design",
      "green mobility",
      "sustainability consulting",
    ],
  },
  media: {
    heroImage: {
      src: "assets/images/originals/project-community.jpg",
      alt: "Tourism landscape photo from the original Sarzate Consultancy projects page.",
    },
    storyImage: {
      src: "assets/images/originals/project-community.jpg",
      alt: "Tourism landscape photo reused from the original projects page.",
    },
    aboutImage: {
      src: "assets/images/originals/hero-photo.jpg",
      alt: "Portrait photo of Alvin from the original Sarzate Consultancy website.",
    },
    portalImage: {
      src: "assets/images/portal-auth.svg",
      alt: "Illustration of secure access and connected identity systems.",
    },
  },
  projectMedia: {
    mobility: {
      src: "assets/images/originals/project-mobility.jpg",
      alt: "Original project image used on the Sarzate Consultancy projects page for green mobility.",
    },
    community: {
      src: "assets/images/originals/project-community.jpg",
      alt: "Original project image used on the Sarzate Consultancy projects page for sustainable tourism development.",
    },
    event: {
      src: "assets/images/originals/project-event.jpg",
      alt: "Original project image used on the Sarzate Consultancy projects page for sustainable waste management.",
    },
  },
};

export const localeMeta = {
  en: { label: "English", lang: "en", dir: "ltr" },
  es: { label: "Espanol", lang: "es", dir: "ltr" },
  fr: { label: "Francais", lang: "fr", dir: "ltr" },
  de: { label: "Deutsch", lang: "de", dir: "ltr" },
  nl: { label: "Dutch", lang: "nl", dir: "ltr" },
  fil: { label: "Filipino", lang: "fil", dir: "ltr" },
  ja: { label: "Japanese", lang: "ja", dir: "ltr" },
  ar: { label: "Arabic", lang: "ar", dir: "rtl" },
};

export const defaultLocale = "en";

const localeContent = {
  en: {
    brand: {
      tagline: "Technology, tourism, and sustainability strategy for modern destinations.",
    },
    navigation: [
      { label: "Home", href: "./index.html" },
      { label: "About", href: "./about/index.html" },
      { label: "Projects", href: "./projects/index.html" },
      { label: "Contact", href: "#contact" },
    ],
    ui: {
      menu: "Menu",
      language: "Language",
      contactKicker: "Contact",
      caseStudy: "Case Study",
      viewProject: "View project",
      newsletterName: "Name",
      newsletterEmail: "Email",
      newsletterNamePlaceholder: "First and last name",
      newsletterEmailPlaceholder: "you@example.com",
    },
    hero: {
      eyebrow: "Sustainable Tourism Consulting",
      heading: "Strategy, systems, and sustainability for the next generation of tourism.",
      body:
        "Sarzate Consultancy helps organizations simplify operations, improve visitor experience, and build long-term resilience through technology and sustainability planning.",
      primaryCta: { label: "Book a Consultation", href: "#contact" },
      secondaryCta: { label: "Explore Projects", href: "./projects/index.html" },
      tertiaryCta: { label: "About Alvin", href: "./about/index.html" },
      badges: ["Tourism systems", "Digital transformation", "Sustainability strategy"],
      stats: [
        { label: "Delivery model", value: "Strategy to execution" },
        { label: "Core sectors", value: "Tourism, mobility, events" },
        { label: "Engagement style", value: "Collaborative and iterative" },
      ],
    },
    impactStrip: [
      "Destination Strategy",
      "Green Mobility",
      "Experience Design",
      "Event Sustainability",
      "Operational Efficiency",
      "Technology Integration",
    ],
    story: {
      title: "Built for organizations that need clarity, not complexity.",
      paragraphs: [
        "The work is designed to move from insight to implementation. That means clearer visitor journeys, smarter internal processes, and sustainability priorities that can actually be executed.",
        "Instead of disconnected initiatives, clients get a more structured operating model they can build on over time.",
      ],
    },
    home: {
      focusKicker: "What We Focus On",
      focusHeading: "Organized around a few things that matter most to modern destinations.",
      servicesKicker: "Services",
      servicesHeading: "Modern strategy work for destinations that need clarity, speed, and measurable impact.",
      approachKicker: "Approach",
      approachHeading: "Built around close collaboration and practical momentum.",
      projectsKicker: "Projects",
      projectsHeading: "Selected work across mobility, destination planning, and sustainability operations.",
      browseProjects: "Browse all projects",
      accessKicker: "Client Access",
      clientAccessHeading: "Private collaboration can be added when your client workflow needs it.",
      clientAccessBody:
        "The current website keeps the public experience simple, while leaving room for future client workspaces, document sharing, and enterprise sign-in if needed later.",
      openPortal: "Discuss client access",
      portalHighlights: [
        {
          label: "Private Workspaces",
          title: "Structured collaboration for each client engagement",
          body: "Set up secure shared spaces for project documents, decision logs, and delivery updates when you are ready to connect a backend.",
        },
        {
          label: "SSO Ready",
          title: "Prepared for Google, Microsoft, or Okta",
          body: "The site can later be connected to enterprise identity providers when you want a real client login system.",
        },
        {
          label: "Configurable",
          title: "Easy to adapt per client or organization",
          body: "Portal features, providers, and access flows can be tailored later without redesigning the whole website.",
        },
      ],
    },
    principles: {
      visionLabel: "Vision",
      vision: "A world where tourism thrives sustainably, powered by innovative technology.",
      missionLabel: "Mission",
      mission:
        "To empower tourism businesses and organizations to achieve operational excellence, exceptional customer experiences, and minimal environmental impact through the strategic integration of technology.",
    },
    about: {
      eyebrow: "About Alvin",
      heading: "A consultant focused on practical change, not just strategy slides.",
      intro:
        "Alvin works at the intersection of tourism, technology, and sustainability, helping organizations modernize how they operate while protecting the value of destinations and communities.",
      paragraphs: [
        "His work centers on turning broad ambitions into clear systems: better digital workflows, stronger service design, and sustainability practices that can hold up in real operations.",
        "That perspective is especially valuable for tourism and destination organizations balancing growth, visitor expectations, operational efficiency, and environmental responsibility at the same time.",
      ],
      highlightsLabel: "Focus",
      highlights: [
        "Tourism and destination strategy",
        "Technology integration and service design",
        "Sustainability planning with operational follow-through",
      ],
      viewProjects: "View projects",
      getInTouch: "Get in touch",
    },
    services: [
      {
        title: "Digital Strategy",
        description:
          "Clarify what should be automated, what should stay human, and how your technology stack should support long-term destination value.",
      },
      {
        title: "Tourism Transformation",
        description:
          "Redesign visitor journeys, partner workflows, and service operations so tourism growth feels coordinated rather than improvised.",
      },
      {
        title: "Sustainability Planning",
        description:
          "Turn environmental intent into concrete practices for mobility, waste, event delivery, and experience design.",
      },
    ],
    approach: [
      {
        title: "Collaborative",
        description:
          "Every engagement begins with your goals, context, and operational reality. Solutions are shaped with stakeholders rather than handed over in isolation.",
      },
      {
        title: "Iterative",
        description:
          "Decisions are refined in cycles, using evidence and feedback to keep delivery aligned with business priorities and on-the-ground constraints.",
      },
      {
        title: "Customer-Centric",
        description:
          "Visitor and resident experience stays central throughout the work, ensuring each improvement creates value for the people it affects.",
      },
    ],
    testimonial: {
      quote:
        "The strongest destination brands are not only beautiful on the surface. They are operationally clear, digitally connected, and sustainable by design.",
      attribution: "Strategic point of view",
    },
    newsletter: {
      title: "Subscribe for Exclusive Updates",
      description:
        "Keep this as a lead capture area, or swap it for a real provider embed once you choose your mailing platform.",
      ctaLabel: "Request updates",
    },
    contact: {
      title: "Let’s build a sustainable future together",
      body:
        "Ready to elevate your tourism business? Reach out for a consultation and we can map the right mix of technology, strategy, and sustainability for your goals.",
    },
    projectsPage: {
      kicker: "Projects",
      heading: "Consulting work that turns sustainability goals into operational systems.",
      body:
        "Each project card is driven by the shared site configuration, making it easy to update case studies, copy, visuals, and ordering without rewriting the layout.",
    },
    projectDetail: {
      backToProjects: "Back to projects",
      challenge: "Challenge",
      solution: "Solution",
      impact: "Impact",
      nextStep: "Next Step",
      ctaHeading: "Need a similar transformation for your organization?",
      ctaBody: "Use this section as a project-specific call to action or proposal invitation.",
      ctaButton: "Start a conversation",
    },
    projects: [
      {
        slug: "towards-a-modal-shift-green-mobility",
        title: "Towards a Modal Shift: Green Mobility",
        summary:
          "Development of train stations as green gateways to National Park Utrechtse Heuvelrug, supporting a modal shift in nature-based tourism.",
        challenge:
          "Visitors needed easier ways to choose low-impact transport options without adding friction to their travel experience.",
        solution:
          "The project reframed transport hubs as visitor touchpoints, pairing infrastructure strategy with tourism design and sustainability planning.",
        impact:
          "Created a clearer path toward greener arrival experiences, stronger destination connectivity, and better alignment between tourism growth and environmental goals.",
        metrics: [
          { label: "Theme", value: "Mobility" },
          { label: "Region", value: "Netherlands" },
          { label: "Outcome", value: "Greener visitor access" },
        ],
        accent: "forest",
      },
      {
        slug: "sustainable-tourism-development",
        title: "Sustainable Tourism Development",
        summary:
          "Designed sustainable tourism initiatives that strengthen the region while contributing to quality of life for local communities.",
        challenge:
          "Stakeholders needed initiatives that could support tourism activity without sacrificing regional identity or long-term resilience.",
        solution:
          "The work combined destination strategy, community impact thinking, and operational planning to produce initiatives that balance growth with stewardship.",
        impact:
          "Established a stronger foundation for destination development that benefits visitors, residents, and partner organizations together.",
        metrics: [
          { label: "Theme", value: "Destination strategy" },
          { label: "Priority", value: "Community benefit" },
          { label: "Outcome", value: "Sustainable regional growth" },
        ],
        accent: "sand",
      },
      {
        slug: "sustainable-waste-management-at-kieler-woche",
        title: "Sustainable Waste Management",
        summary:
          "Developed a model for sustainable event management and reinforced a commitment to positive environmental impact through practical waste solutions.",
        challenge:
          "Large-scale events often produce visible waste streams that undermine sustainability commitments and create operational pressure.",
        solution:
          "A structured waste-management model was designed to support event teams with clearer planning, accountability, and environmental performance.",
        impact:
          "Helped translate sustainability goals into implementable event operations with stronger visibility and measurable intent.",
        metrics: [
          { label: "Theme", value: "Event sustainability" },
          { label: "Priority", value: "Waste reduction" },
          { label: "Outcome", value: "Operational sustainability model" },
        ],
        accent: "clay",
      },
    ],
  },
  es: {
    brand: { tagline: "Estrategia de tecnologia, turismo y sostenibilidad para destinos modernos." },
    navigation: [
      { label: "Inicio", href: "./index.html" },
      { label: "Acerca", href: "./about/index.html" },
      { label: "Proyectos", href: "./projects/index.html" },
      { label: "Contacto", href: "#contact" },
    ],
    ui: {
      menu: "Menu",
      language: "Idioma",
      contactKicker: "Contacto",
      caseStudy: "Caso",
      viewProject: "Ver proyecto",
      newsletterName: "Nombre",
      newsletterEmail: "Correo",
      newsletterNamePlaceholder: "Nombre y apellido",
      newsletterEmailPlaceholder: "tu@ejemplo.com",
    },
    hero: {
      eyebrow: "Consultoria en Turismo Sostenible",
      heading: "Estrategia, sistemas y sostenibilidad para la nueva generacion del turismo.",
      body:
        "Sarzate Consultancy ayuda a las organizaciones a simplificar operaciones, mejorar la experiencia del visitante y construir resiliencia a largo plazo mediante tecnologia y sostenibilidad.",
      primaryCta: { label: "Reservar una consulta", href: "#contact" },
      secondaryCta: { label: "Explorar proyectos", href: "./projects/index.html" },
      tertiaryCta: { label: "Sobre Alvin", href: "./about/index.html" },
      badges: ["Sistemas turisticos", "Transformacion digital", "Estrategia sostenible"],
      stats: [
        { label: "Modelo de entrega", value: "De estrategia a ejecucion" },
        { label: "Sectores clave", value: "Turismo, movilidad, eventos" },
        { label: "Estilo de trabajo", value: "Colaborativo e iterativo" },
      ],
    },
    impactStrip: ["Estrategia de destino", "Movilidad verde", "Diseno de experiencia", "Eventos sostenibles", "Eficiencia operativa", "Integracion tecnologica"],
    story: {
      title: "Pensado para organizaciones que necesitan claridad, no complejidad.",
      paragraphs: [
        "El trabajo esta disenado para pasar de la idea a la implementacion. Eso significa recorridos mas claros, procesos internos mas inteligentes y prioridades sostenibles que realmente puedan ejecutarse.",
        "En lugar de iniciativas desconectadas, los clientes obtienen un modelo operativo mas estructurado para construir a largo plazo.",
      ],
    },
    home: {
      focusKicker: "Enfoque",
      focusHeading: "Organizado en torno a lo que mas importa para los destinos modernos.",
      servicesKicker: "Servicios",
      servicesHeading: "Trabajo estrategico moderno para destinos que necesitan claridad, velocidad e impacto medible.",
      approachKicker: "Enfoque de trabajo",
      approachHeading: "Construido sobre colaboracion cercana y avance practico.",
      projectsKicker: "Proyectos",
      projectsHeading: "Trabajo seleccionado en movilidad, planificacion de destinos y operaciones sostenibles.",
      browseProjects: "Ver todos los proyectos",
      accessKicker: "Acceso de clientes",
      openPortal: "Abrir portal de clientes",
    },
    principles: {
      visionLabel: "Vision",
      vision: "Un mundo donde el turismo prospere de forma sostenible, impulsado por tecnologia innovadora.",
      missionLabel: "Mision",
      mission:
        "Empoderar a empresas y organizaciones turisticas para lograr excelencia operativa, experiencias excepcionales y minimo impacto ambiental mediante integracion tecnologica estrategica.",
    },
    about: {
      eyebrow: "Sobre Alvin",
      heading: "Un consultor enfocado en cambios practicos, no solo en presentaciones.",
      intro:
        "Alvin trabaja en la interseccion del turismo, la tecnologia y la sostenibilidad, ayudando a las organizaciones a modernizar sus operaciones mientras protegen el valor de destinos y comunidades.",
      paragraphs: [
        "Su trabajo se centra en convertir ambiciones amplias en sistemas claros: mejores flujos digitales, diseno de servicios mas fuerte y practicas sostenibles que funcionen en operaciones reales.",
        "Esa perspectiva es especialmente valiosa para organizaciones turisticas que equilibran crecimiento, expectativas del visitante, eficiencia operativa y responsabilidad ambiental al mismo tiempo.",
      ],
      highlightsLabel: "Especialidades",
      highlights: ["Estrategia de turismo y destino", "Integracion tecnologica y diseno de servicios", "Planificacion sostenible con ejecucion operativa"],
      viewProjects: "Ver proyectos",
      getInTouch: "Contactar",
    },
    services: [
      { title: "Estrategia digital", description: "Definir que debe automatizarse, que debe seguir siendo humano y como la tecnologia debe apoyar el valor del destino a largo plazo." },
      { title: "Transformacion turistica", description: "Redisenar recorridos, flujos de socios y operaciones para que el crecimiento turistico se sienta coordinado y no improvisado." },
      { title: "Planificacion sostenible", description: "Convertir la intencion ambiental en practicas concretas para movilidad, residuos, eventos y diseno de experiencias." },
    ],
    approach: [
      { title: "Colaborativo", description: "Cada proyecto empieza con tus objetivos, contexto y realidad operativa. Las soluciones se construyen junto a los actores clave." },
      { title: "Iterativo", description: "Las decisiones se refinan en ciclos, usando evidencia y retroalimentacion para mantener la entrega alineada con prioridades reales." },
      { title: "Centrado en las personas", description: "La experiencia de visitantes y residentes permanece en el centro para asegurar que cada mejora cree valor real." },
    ],
    testimonial: { quote: "Las marcas de destino mas fuertes no solo son atractivas. Tambien son claras operativamente, conectadas digitalmente y sostenibles por diseno.", attribution: "Punto de vista estrategico" },
    auth: {
      title: "Portal seguro para clientes con acceso preparado para SSO",
      description: "Este proyecto incluye una experiencia de portal que puede conectarse con Google Workspace, Microsoft Entra ID, Okta o cualquier proveedor SAML/OIDC.",
      note: "Las tarjetas de proveedores se controlan por configuracion. Reemplaza las rutas de ejemplo con tus endpoints reales de autenticacion.",
      providers: [
        { label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "Ideal para organizaciones que usan Google y acceso B2B ligero." },
        { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "Ideal para clientes empresariales que ya usan Microsoft 365." },
        { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "Opcion flexible para organizaciones con una plataforma de identidad existente." },
      ],
      securePortalKicker: "Portal seguro",
      implementationNotes: "Notas de implementacion",
      wireNext: "Que conectar despues",
      continueWith: "Continuar con",
      checklist: [
        "Reemplaza las rutas de ejemplo por tus endpoints reales de autenticacion o URLs de proxy de identidad.",
        "Conecta el manejo de sesiones en el backend para proteger el portal despues del inicio de sesion.",
        "Usa el mismo objeto de configuracion para habilitar o deshabilitar proveedores por cliente o entorno.",
      ],
    },
    newsletter: { title: "Suscribete para actualizaciones exclusivas", description: "Manten esta seccion como captura de leads o cambiala por un proveedor real cuando lo elijas.", ctaLabel: "Solicitar actualizaciones" },
    contact: { title: "Construyamos juntos un futuro sostenible", body: "Listo para elevar tu negocio turistico? Escribenos para mapear la mejor combinacion de tecnologia, estrategia y sostenibilidad." },
    projectsPage: { kicker: "Proyectos", heading: "Trabajo de consultoria que convierte metas sostenibles en sistemas operativos.", body: "Cada tarjeta de proyecto usa la configuracion compartida, por lo que es facil actualizar casos, textos, imagenes y orden sin rehacer el diseno." },
    projectDetail: { backToProjects: "Volver a proyectos", challenge: "Reto", solution: "Solucion", impact: "Impacto", nextStep: "Siguiente paso", ctaHeading: "Necesitas una transformacion similar para tu organizacion?", ctaBody: "Usa esta seccion como llamada a la accion o invitacion de propuesta para un proyecto especifico.", ctaButton: "Iniciar conversacion" },
    projects: [
      { slug: "towards-a-modal-shift-green-mobility", title: "Hacia un Cambio Modal: Movilidad Verde", summary: "Desarrollo de estaciones de tren como puertas verdes al Parque Nacional Utrechtse Heuvelrug, apoyando un cambio modal en el turismo de naturaleza.", challenge: "Los visitantes necesitaban formas mas faciles de elegir transporte de bajo impacto sin agregar friccion a su viaje.", solution: "El proyecto replanteo los centros de transporte como puntos de contacto del visitante, combinando estrategia de infraestructura con diseno turistico y sostenibilidad.", impact: "Creo un camino mas claro hacia llegadas mas verdes, mejor conectividad del destino y mayor alineacion entre crecimiento turistico y objetivos ambientales.", metrics: [{ label: "Tema", value: "Movilidad" }, { label: "Region", value: "Paises Bajos" }, { label: "Resultado", value: "Acceso mas verde" }], accent: "forest" },
      { slug: "sustainable-tourism-development", title: "Desarrollo de Turismo Sostenible", summary: "Diseno de iniciativas de turismo sostenible que fortalecen la region y aportan a la calidad de vida de las comunidades locales.", challenge: "Los actores necesitaban iniciativas que apoyaran la actividad turistica sin sacrificar identidad regional ni resiliencia.", solution: "El trabajo combino estrategia de destino, impacto comunitario y planificacion operativa para equilibrar crecimiento y cuidado.", impact: "Establecio una base mas fuerte para el desarrollo del destino que beneficia a visitantes, residentes y organizaciones asociadas.", metrics: [{ label: "Tema", value: "Estrategia de destino" }, { label: "Prioridad", value: "Beneficio comunitario" }, { label: "Resultado", value: "Crecimiento regional sostenible" }], accent: "sand" },
      { slug: "sustainable-waste-management-at-kieler-woche", title: "Gestion Sostenible de Residuos", summary: "Desarrollo de un modelo de gestion sostenible para eventos y refuerzo del compromiso con un impacto ambiental positivo mediante soluciones practicas.", challenge: "Los eventos a gran escala suelen producir flujos de residuos visibles que debilitan los compromisos sostenibles.", solution: "Se diseno un modelo estructurado de gestion de residuos para apoyar a los equipos con mejor planificacion y responsabilidad.", impact: "Ayudo a traducir objetivos de sostenibilidad en operaciones de eventos implementables con mayor visibilidad.", metrics: [{ label: "Tema", value: "Eventos sostenibles" }, { label: "Prioridad", value: "Reduccion de residuos" }, { label: "Resultado", value: "Modelo operativo sostenible" }], accent: "clay" },
    ],
  },
  fr: {
    brand: { tagline: "Strategie technologie, tourisme et durabilite pour les destinations modernes." },
    navigation: [
      { label: "Accueil", href: "./index.html" }, { label: "A propos", href: "./about/index.html" }, { label: "Projets", href: "./projects/index.html" }, { label: "Contact", href: "#contact" },
    ],
    ui: { menu: "Menu", language: "Langue", contactKicker: "Contact", caseStudy: "Etude de cas", viewProject: "Voir le projet", newsletterName: "Nom", newsletterEmail: "Email", newsletterNamePlaceholder: "Prenom et nom", newsletterEmailPlaceholder: "vous@exemple.com" },
    hero: { eyebrow: "Conseil en tourisme durable", heading: "Strategie, systemes et durabilite pour la prochaine generation du tourisme.", body: "Sarzate Consultancy aide les organisations a simplifier leurs operations, ameliorer l'experience visiteur et renforcer leur resilience grace a la technologie et a la durabilite.", primaryCta: { label: "Reserver une consultation", href: "#contact" }, secondaryCta: { label: "Explorer les projets", href: "./projects/index.html" }, tertiaryCta: { label: "A propos d'Alvin", href: "./about/index.html" }, badges: ["Systemes touristiques", "Transformation numerique", "Strategie durable"], stats: [{ label: "Mode de livraison", value: "De la strategie a l'execution" }, { label: "Secteurs", value: "Tourisme, mobilite, evenements" }, { label: "Style", value: "Collaboratif et iteratif" }] },
    impactStrip: ["Strategie de destination", "Mobilite verte", "Design d'experience", "Evenements durables", "Efficacite operationnelle", "Integration technologique"],
    story: { title: "Concu pour les organisations qui ont besoin de clarte, pas de complexite.", paragraphs: ["Le travail est pense pour passer de l'idee a l'implementation avec des parcours visiteurs plus clairs et des processus plus intelligents.", "Au lieu d'initiatives dispersees, les clients obtiennent un modele operationnel plus structure qu'ils peuvent faire evoluer."] },
    home: { focusKicker: "Domaines prioritaires", focusHeading: "Organise autour de quelques sujets essentiels pour les destinations modernes.", servicesKicker: "Services", servicesHeading: "Un travail strategique moderne pour les destinations qui ont besoin de clarte, de vitesse et d'impact mesurable.", approachKicker: "Approche", approachHeading: "Construit autour d'une collaboration etroite et d'un elan pratique.", projectsKicker: "Projets", projectsHeading: "Travaux selectionnes sur la mobilite, la planification de destination et les operations durables.", browseProjects: "Voir tous les projets", accessKicker: "Acces client", openPortal: "Ouvrir le portail client" },
    principles: { visionLabel: "Vision", vision: "Un monde ou le tourisme prospere durablement grace a une technologie innovante.", missionLabel: "Mission", mission: "Permettre aux entreprises et organisations touristiques d'atteindre l'excellence operationnelle, des experiences remarquables et un impact environnemental minimal grace a l'integration strategique de la technologie." },
    about: { eyebrow: "A propos d'Alvin", heading: "Un consultant centre sur le changement concret, pas seulement sur les presentations.", intro: "Alvin travaille a l'intersection du tourisme, de la technologie et de la durabilite pour aider les organisations a moderniser leur fonctionnement.", paragraphs: ["Son travail consiste a transformer de grandes ambitions en systemes clairs: meilleurs flux numeriques, design de service plus solide et pratiques durables applicables.", "Cette perspective est utile pour les organisations touristiques qui doivent equilibrer croissance, attentes des visiteurs, efficacite et responsabilite environnementale."], highlightsLabel: "Axes", highlights: ["Strategie tourisme et destination", "Integration technologique et design de service", "Planification durable avec execution operationnelle"], viewProjects: "Voir les projets", getInTouch: "Prendre contact" },
    services: [{ title: "Strategie numerique", description: "Clarifier ce qui doit etre automatise, ce qui doit rester humain et comment la technologie doit soutenir la valeur du territoire." }, { title: "Transformation touristique", description: "Repenser les parcours visiteurs, les flux partenaires et les operations pour un developpement touristique mieux coordonne." }, { title: "Planification durable", description: "Transformer l'intention environnementale en pratiques concretes pour la mobilite, les dechets, les evenements et l'experience." }],
    approach: [{ title: "Collaborative", description: "Chaque mission commence par vos objectifs, votre contexte et votre realite operationnelle." }, { title: "Iterative", description: "Les decisions sont affinees par cycles avec des preuves et des retours." }, { title: "Centree utilisateur", description: "L'experience des visiteurs et des residents reste au coeur de chaque amelioration." }],
    testimonial: { quote: "Les marques de destination les plus fortes ne sont pas seulement belles. Elles sont claires sur le plan operationnel, connectees numeriquement et durables par conception.", attribution: "Point de vue strategique" },
    auth: { title: "Portail client securise avec acces pret pour le SSO", description: "Ce projet inclut un portail pouvant etre relie a Google Workspace, Microsoft Entra ID, Okta ou tout fournisseur SAML/OIDC.", note: "Les cartes fournisseurs sont pilotees par configuration. Remplacez les routes d'exemple par vos veritables endpoints d'authentification.", providers: [{ label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "Ideal pour les organisations basees sur Google." }, { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "Ideal pour les clients entreprise deja sur Microsoft 365." }, { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "Option flexible pour une stack d'identite existante." }], securePortalKicker: "Portail securise", implementationNotes: "Notes d'implementation", wireNext: "Etapes suivantes", continueWith: "Continuer avec", checklist: ["Remplacez les routes d'exemple par vos veritables endpoints.", "Connectez la gestion de session cote backend.", "Utilisez le meme objet de configuration pour activer ou desactiver les fournisseurs selon le client ou l'environnement."] },
    newsletter: { title: "Abonnez-vous pour des mises a jour exclusives", description: "Gardez cette section pour la capture de prospects ou remplacez-la par un vrai fournisseur plus tard.", ctaLabel: "Demander des nouvelles" },
    contact: { title: "Construisons ensemble un avenir durable", body: "Pret a faire evoluer votre activite touristique? Contactez-nous pour definir la bonne combinaison de technologie, de strategie et de durabilite." },
    projectsPage: { kicker: "Projets", heading: "Un travail de conseil qui transforme les objectifs de durabilite en systemes operationnels.", body: "Chaque carte projet est pilotee depuis la configuration partagee, ce qui facilite les mises a jour sans refaire la mise en page." },
    projectDetail: { backToProjects: "Retour aux projets", challenge: "Defi", solution: "Solution", impact: "Impact", nextStep: "Suite", ctaHeading: "Besoin d'une transformation similaire pour votre organisation?", ctaBody: "Utilisez cette section comme appel a l'action ou invitation a une proposition.", ctaButton: "Demarrer la conversation" },
    projects: [
      { slug: "towards-a-modal-shift-green-mobility", title: "Vers un Changement Modal: Mobilite Verte", summary: "Developpement de gares comme portes vertes du parc national Utrechtse Heuvelrug.", challenge: "Les visiteurs avaient besoin d'options de transport a faible impact plus simples.", solution: "Le projet a repositionne les hubs de transport comme points de contact visiteurs, en combinant infrastructure, tourisme et durabilite.", impact: "Il a cree une trajectoire plus claire vers des arrivees plus vertes et une meilleure connectivite.", metrics: [{ label: "Theme", value: "Mobilite" }, { label: "Region", value: "Pays-Bas" }, { label: "Resultat", value: "Acces plus vert" }], accent: "forest" },
      { slug: "sustainable-tourism-development", title: "Developpement du Tourisme Durable", summary: "Conception d'initiatives de tourisme durable qui renforcent la region et la qualite de vie locale.", challenge: "Les parties prenantes avaient besoin d'initiatives sans sacrifier l'identite regionale.", solution: "Le travail a combine strategie de destination, impact communautaire et planification operationnelle.", impact: "Une base plus forte pour un developpement benefique aux visiteurs, residents et partenaires.", metrics: [{ label: "Theme", value: "Strategie de destination" }, { label: "Priorite", value: "Benefice communautaire" }, { label: "Resultat", value: "Croissance regionale durable" }], accent: "sand" },
      { slug: "sustainable-waste-management-at-kieler-woche", title: "Gestion Durable des Dechets", summary: "Developpement d'un modele de gestion durable des evenements et renforcement d'un impact environnemental positif.", challenge: "Les grands evenements generent souvent des flux de dechets visibles qui fragilisent les engagements durables.", solution: "Un modele structure de gestion des dechets a ete concu pour soutenir les equipes evenementielles.", impact: "Les objectifs de durabilite ont ete traduits en operations evenementielles concretes.", metrics: [{ label: "Theme", value: "Evenement durable" }, { label: "Priorite", value: "Reduction des dechets" }, { label: "Resultat", value: "Modele operationnel durable" }], accent: "clay" },
    ],
  },
  de: {
    brand: { tagline: "Technologie-, Tourismus- und Nachhaltigkeitsstrategie fur moderne Destinationen." },
    navigation: [{ label: "Start", href: "./index.html" }, { label: "Uber uns", href: "./about/index.html" }, { label: "Projekte", href: "./projects/index.html" }, { label: "Kontakt", href: "#contact" }],
    ui: { menu: "Menue", language: "Sprache", contactKicker: "Kontakt", caseStudy: "Fallstudie", viewProject: "Projekt ansehen", newsletterName: "Name", newsletterEmail: "E-Mail", newsletterNamePlaceholder: "Vor- und Nachname", newsletterEmailPlaceholder: "du@beispiel.com" },
    hero: { eyebrow: "Nachhaltige Tourismusberatung", heading: "Strategie, Systeme und Nachhaltigkeit fur die nachste Generation des Tourismus.", body: "Sarzate Consultancy hilft Organisationen dabei, Ablaufe zu vereinfachen, Besuchererlebnisse zu verbessern und durch Technologie und Nachhaltigkeit langfristige Resilienz aufzubauen.", primaryCta: { label: "Beratung buchen", href: "#contact" }, secondaryCta: { label: "Projekte entdecken", href: "./projects/index.html" }, tertiaryCta: { label: "Uber Alvin", href: "./about/index.html" }, badges: ["Tourismussysteme", "Digitale Transformation", "Nachhaltigkeitsstrategie"], stats: [{ label: "Modell", value: "Von Strategie bis Umsetzung" }, { label: "Sektoren", value: "Tourismus, Mobilitat, Events" }, { label: "Arbeitsstil", value: "Kollaborativ und iterativ" }] },
    impactStrip: ["Destinationsstrategie", "Grune Mobilitat", "Erlebnisdesign", "Nachhaltige Events", "Betriebliche Effizienz", "Technologieintegration"],
    story: { title: "Fur Organisationen, die Klarheit statt Komplexitat brauchen.", paragraphs: ["Die Arbeit ist darauf ausgelegt, von der Idee zur Umsetzung zu fuhren: klarere Besucherreisen, intelligentere interne Prozesse und realisierbare Nachhaltigkeitsziele.", "Statt isolierter Initiativen erhalten Kunden ein strukturierteres Betriebsmodell fur langfristige Entwicklung."] },
    home: { focusKicker: "Schwerpunkte", focusHeading: "Organisiert rund um die Themen, die fur moderne Destinationen am wichtigsten sind.", servicesKicker: "Leistungen", servicesHeading: "Moderne Strategieberatung fur Destinationen, die Klarheit, Tempo und messbare Wirkung brauchen.", approachKicker: "Arbeitsweise", approachHeading: "Auf enge Zusammenarbeit und praktischen Fortschritt ausgerichtet.", projectsKicker: "Projekte", projectsHeading: "Ausgewahlte Arbeiten aus Mobilitat, Destinationsplanung und nachhaltigen Ablaufen.", browseProjects: "Alle Projekte ansehen", accessKicker: "Kundenzugang", openPortal: "Kundenportal offnen" },
    principles: { visionLabel: "Vision", vision: "Eine Welt, in der Tourismus nachhaltig floriert, gestutzt durch innovative Technologie.", missionLabel: "Mission", mission: "Tourismusunternehmen und Organisationen dabei zu unterstutzen, operative Exzellenz, starke Erlebnisse und minimale Umweltbelastung durch strategische Technologieintegration zu erreichen." },
    about: { eyebrow: "Uber Alvin", heading: "Ein Berater fur praktische Veranderung, nicht nur fur Strategiefolien.", intro: "Alvin arbeitet an der Schnittstelle von Tourismus, Technologie und Nachhaltigkeit und hilft Organisationen, ihre Arbeitsweise zu modernisieren.", paragraphs: ["Seine Arbeit konzentriert sich darauf, grosse Ambitionen in klare Systeme zu ubersetzen: bessere digitale Ablaufe, starkeres Servicedesign und tragfahige Nachhaltigkeitspraktiken.", "Das ist besonders wertvoll fur Tourismusorganisationen, die Wachstum, Erwartungen, Effizienz und Umweltverantwortung zugleich ausbalancieren mussen."], highlightsLabel: "Schwerpunkte", highlights: ["Tourismus- und Destinationsstrategie", "Technologieintegration und Servicedesign", "Nachhaltigkeitsplanung mit operativer Umsetzung"], viewProjects: "Projekte ansehen", getInTouch: "Kontakt aufnehmen" },
    services: [{ title: "Digitale Strategie", description: "Klar machen, was automatisiert werden sollte, was menschlich bleiben sollte und wie Ihr Technologiestack langfristigen Destinationswert unterstutzt." }, { title: "Tourismustransformation", description: "Besucherreisen, Partnerablaufe und Serviceoperationen neu gestalten, damit Wachstum koordiniert statt improvisiert wirkt." }, { title: "Nachhaltigkeitsplanung", description: "Umweltziele in konkrete Praktiken fur Mobilitat, Abfall, Events und Erlebnisdesign ubersetzen." }],
    approach: [{ title: "Kollaborativ", description: "Jedes Projekt beginnt mit Ihren Zielen, Ihrem Kontext und Ihrer operativen Realitat." }, { title: "Iterativ", description: "Entscheidungen werden in Zyklen mit Feedback und Evidenz geschargft." }, { title: "Nutzerzentriert", description: "Das Erlebnis von Besuchern und Bewohnern bleibt im Mittelpunkt." }],
    testimonial: { quote: "Die starksten Destinationsmarken sind nicht nur schon. Sie sind auch operativ klar, digital verbunden und nachhaltig gestaltet.", attribution: "Strategische Perspektive" },
    auth: { title: "Sicheres Kundenportal mit SSO-fahigem Zugang", description: "Dieses Projekt enthalt ein Portal, das mit Google Workspace, Microsoft Entra ID, Okta oder jedem SAML/OIDC-Anbieter verbunden werden kann.", note: "Die Anbieter-Karten sind konfigurationsgesteuert. Ersetzen Sie die Beispielrouten durch Ihre echten Authentifizierungsendpunkte.", providers: [{ label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "Ideal fur Google-basierte Organisationen." }, { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "Ideal fur Unternehmenskunden mit Microsoft 365." }, { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "Flexible Option fur bestehende Identitatsstacks." }], securePortalKicker: "Sicheres Portal", implementationNotes: "Implementierungshinweise", wireNext: "Was als Nachstes verbunden werden sollte", continueWith: "Weiter mit", checklist: ["Ersetzen Sie die Beispielrouten durch echte Auth-Endpunkte.", "Verbinden Sie Session-Handling im Backend.", "Nutzen Sie dasselbe Konfigurationsobjekt, um Anbieter pro Kunde oder Umgebung zu aktivieren oder zu deaktivieren."] },
    newsletter: { title: "Fur exklusive Updates abonnieren", description: "Nutzen Sie diesen Bereich fur Leads oder tauschen Sie ihn spater gegen einen echten Anbieter aus.", ctaLabel: "Updates anfragen" },
    contact: { title: "Lassen Sie uns gemeinsam eine nachhaltige Zukunft gestalten", body: "Bereit, Ihr Tourismusgeschaft weiterzuentwickeln? Nehmen Sie Kontakt auf, damit wir die richtige Kombination aus Technologie, Strategie und Nachhaltigkeit planen konnen." },
    projectsPage: { kicker: "Projekte", heading: "Beratungsarbeit, die Nachhaltigkeitsziele in operative Systeme ubersetzt.", body: "Jede Projektkarte basiert auf der gemeinsamen Konfiguration und lasst sich leicht aktualisieren." },
    projectDetail: { backToProjects: "Zuruck zu den Projekten", challenge: "Herausforderung", solution: "Losung", impact: "Wirkung", nextStep: "Nächster Schritt", ctaHeading: "Brauchen Sie eine ahnliche Transformation fur Ihre Organisation?", ctaBody: "Nutzen Sie diesen Bereich als projektbezogenen Call-to-Action oder Angebotsanfrage.", ctaButton: "Gesprach starten" },
    projects: [
      { slug: "towards-a-modal-shift-green-mobility", title: "Hin zu einem Modal Shift: Grune Mobilitat", summary: "Entwicklung von Bahnhofen als grune Tore zum Nationalpark Utrechtse Heuvelrug.", challenge: "Besucher brauchten einfachere Wege, emissionsarme Verkehrsmittel zu wahlen.", solution: "Das Projekt definierte Verkehrsknoten als Besucher-Touchpoints neu und verband Infrastruktur, Tourismusdesign und Nachhaltigkeit.", impact: "Es entstand ein klarerer Weg zu gruneren Anreisen und besserer Destinationsvernetzung.", metrics: [{ label: "Thema", value: "Mobilitat" }, { label: "Region", value: "Niederlande" }, { label: "Ergebnis", value: "Gruner Zugang" }], accent: "forest" },
      { slug: "sustainable-tourism-development", title: "Nachhaltige Tourismusentwicklung", summary: "Entwicklung nachhaltiger Tourismusinitiativen zur Starkung der Region und der Lebensqualitat vor Ort.", challenge: "Stakeholder brauchten Initiativen, die Tourismus fordern ohne Identitat oder Resilienz zu gefahrden.", solution: "Die Arbeit kombinierte Destinationsstrategie, Gemeinwohl und operative Planung.", impact: "Sie schuf eine starkere Grundlage fur eine nachhaltige Destinationsentwicklung.", metrics: [{ label: "Thema", value: "Destinationsstrategie" }, { label: "Prioritat", value: "Gemeinwohl" }, { label: "Ergebnis", value: "Nachhaltiges regionales Wachstum" }], accent: "sand" },
      { slug: "sustainable-waste-management-at-kieler-woche", title: "Nachhaltiges Abfallmanagement", summary: "Entwicklung eines Modells fur nachhaltiges Eventmanagement und praktischer Abfalllosungen.", challenge: "Grosse Veranstaltungen erzeugen oft sichtbare Abfallstrome, die Nachhaltigkeitsziele untergraben.", solution: "Ein strukturiertes Abfallmanagementmodell unterstutzte Eventteams mit besserer Planung und Verantwortung.", impact: "Nachhaltigkeitsziele wurden in umsetzbare Eventoperationen ubersetzt.", metrics: [{ label: "Thema", value: "Nachhaltige Events" }, { label: "Prioritat", value: "Abfallreduktion" }, { label: "Ergebnis", value: "Nachhaltiges Betriebsmodell" }], accent: "clay" },
    ],
  },
  nl: {
    brand: { tagline: "Strategie voor technologie, toerisme en duurzaamheid voor moderne bestemmingen." },
    navigation: [{ label: "Home", href: "./index.html" }, { label: "Over", href: "./about/index.html" }, { label: "Projecten", href: "./projects/index.html" }, { label: "Contact", href: "#contact" }],
    ui: { menu: "Menu", language: "Taal", contactKicker: "Contact", caseStudy: "Case study", viewProject: "Bekijk project", newsletterName: "Naam", newsletterEmail: "E-mail", newsletterNamePlaceholder: "Voor- en achternaam", newsletterEmailPlaceholder: "jij@voorbeeld.nl" },
    hero: { eyebrow: "Duurzame toerismeconsultancy", heading: "Strategie, systemen en duurzaamheid voor de volgende generatie toerisme.", body: "Sarzate Consultancy helpt organisaties om processen te vereenvoudigen, de bezoekerservaring te verbeteren en langdurige veerkracht op te bouwen met technologie en duurzaamheidsplanning.", primaryCta: { label: "Boek een consult", href: "#contact" }, secondaryCta: { label: "Bekijk projecten", href: "./projects/index.html" }, tertiaryCta: { label: "Over Alvin", href: "./about/index.html" }, badges: ["Toerismesystemen", "Digitale transformatie", "Duurzaamheidsstrategie"], stats: [{ label: "Aanpak", value: "Van strategie tot uitvoering" }, { label: "Sectoren", value: "Toerisme, mobiliteit, events" }, { label: "Werkwijze", value: "Samenwerkend en iteratief" }] },
    impactStrip: ["Bestemmingsstrategie", "Groene mobiliteit", "Belevingsontwerp", "Duurzame events", "Operationele efficientie", "Technologie-integratie"],
    story: { title: "Gemaakt voor organisaties die duidelijkheid nodig hebben, geen complexiteit.", paragraphs: ["Het werk is bedoeld om van inzicht naar uitvoering te gaan. Dat betekent duidelijkere bezoekersreizen, slimmere interne processen en duurzaamheidsprioriteiten die echt uitvoerbaar zijn.", "In plaats van losse initiatieven krijgen klanten een beter gestructureerd operationeel model waarop zij verder kunnen bouwen."] },
    home: { focusKicker: "Focus", focusHeading: "Georganiseerd rond de onderwerpen die er het meest toe doen voor moderne bestemmingen.", servicesKicker: "Diensten", servicesHeading: "Moderne strategische ondersteuning voor bestemmingen die duidelijkheid, snelheid en meetbare impact nodig hebben.", approachKicker: "Aanpak", approachHeading: "Gebouwd op nauwe samenwerking en praktische voortgang.", projectsKicker: "Projecten", projectsHeading: "Geselecteerd werk op het gebied van mobiliteit, bestemmingsplanning en duurzame operatie.", browseProjects: "Bekijk alle projecten", accessKicker: "Klanttoegang", openPortal: "Open klantportaal" },
    principles: { visionLabel: "Visie", vision: "Een wereld waarin toerisme duurzaam groeit, ondersteund door innovatieve technologie.", missionLabel: "Missie", mission: "Toerismebedrijven en organisaties in staat stellen om operationele excellentie, sterke klantbelevingen en minimale milieu-impact te bereiken via strategische technologie-integratie." },
    about: { eyebrow: "Over Alvin", heading: "Een consultant gericht op praktische verandering, niet alleen op strategiepresentaties.", intro: "Alvin werkt op het snijvlak van toerisme, technologie en duurzaamheid en helpt organisaties hun manier van werken te moderniseren.", paragraphs: ["Zijn werk draait om het vertalen van brede ambities naar heldere systemen: betere digitale workflows, sterker serviceontwerp en duurzaamheidspraktijken die standhouden in de dagelijkse operatie.", "Dat perspectief is vooral waardevol voor toerisme- en bestemmingsorganisaties die tegelijkertijd groei, bezoekersverwachtingen, operationele efficientie en milieuverantwoordelijkheid moeten balanceren."], highlightsLabel: "Specialisaties", highlights: ["Toerisme- en bestemmingsstrategie", "Technologie-integratie en service design", "Duurzaamheidsplanning met operationele opvolging"], viewProjects: "Bekijk projecten", getInTouch: "Neem contact op" },
    services: [{ title: "Digitale strategie", description: "Maak duidelijk wat geautomatiseerd moet worden, wat menselijk moet blijven en hoe de technologiestack langetermijnwaarde voor de bestemming ondersteunt." }, { title: "Toerismetransformatie", description: "Herontwerp bezoekersreizen, partnerworkflows en service-operaties zodat toeristische groei gecoordineerd aanvoelt in plaats van improviserend." }, { title: "Duurzaamheidsplanning", description: "Vertaal milieudoelstellingen naar concrete praktijken voor mobiliteit, afval, events en belevingsontwerp." }],
    approach: [{ title: "Samenwerkend", description: "Elke samenwerking begint met jullie doelen, context en operationele realiteit." }, { title: "Iteratief", description: "Beslissingen worden in cycli aangescherpt met bewijs en feedback." }, { title: "Mensgericht", description: "De ervaring van bezoekers en bewoners blijft centraal in elke verbetering." }],
    testimonial: { quote: "De sterkste bestemmingsmerken zijn niet alleen mooi aan de buitenkant. Ze zijn ook operationeel helder, digitaal verbonden en duurzaam ontworpen.", attribution: "Strategisch perspectief" },
    auth: { title: "Veilig klantportaal met SSO-ready toegang", description: "Dit project bevat een portaalervaring die gekoppeld kan worden aan Google Workspace, Microsoft Entra ID, Okta of iedere SAML/OIDC-provider.", note: "De providerkaarten worden aangestuurd via configuratie. Vervang de voorbeeldroutes door jullie echte authenticatie-endpoints.", providers: [{ label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "Geschikt voor organisaties die op Google draaien." }, { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "Ideaal voor zakelijke klanten die al Microsoft 365 gebruiken." }, { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "Flexibele optie voor organisaties met een bestaande identity-stack." }], securePortalKicker: "Veilig portaal", implementationNotes: "Implementatienotities", wireNext: "Wat hierna gekoppeld moet worden", continueWith: "Ga verder met", checklist: ["Vervang de voorbeeldroutes door echte authenticatie-endpoints of identity-proxy-URL's.", "Koppel sessiebeheer in de backend zodat het portaal na inloggen beschermd blijft.", "Gebruik hetzelfde configuratieobject om providers per klant of omgeving aan of uit te zetten."] },
    newsletter: { title: "Meld je aan voor exclusieve updates", description: "Laat dit deel staan als lead capture of vervang het later door een echte provider-embed.", ctaLabel: "Vraag updates aan" },
    contact: { title: "Laten we samen bouwen aan een duurzame toekomst", body: "Klaar om je toerismeorganisatie naar een hoger niveau te tillen? Neem contact op en we brengen de juiste mix van technologie, strategie en duurzaamheid in kaart." },
    projectsPage: { kicker: "Projecten", heading: "Consultancywerk dat duurzaamheidsdoelen vertaalt naar operationele systemen.", body: "Elke projectkaart wordt aangestuurd vanuit de gedeelde configuratie, zodat cases, teksten, visuals en volgorde eenvoudig aangepast kunnen worden." },
    projectDetail: { backToProjects: "Terug naar projecten", challenge: "Uitdaging", solution: "Oplossing", impact: "Impact", nextStep: "Volgende stap", ctaHeading: "Heb je een vergelijkbare transformatie nodig voor jouw organisatie?", ctaBody: "Gebruik dit onderdeel als projectspecifieke call-to-action of uitnodiging voor een voorstel.", ctaButton: "Start het gesprek" },
    projects: [
      { slug: "towards-a-modal-shift-green-mobility", title: "Naar een Modal Shift: Groene Mobiliteit", summary: "Ontwikkeling van treinstations als groene toegangspoorten tot Nationaal Park Utrechtse Heuvelrug, ter ondersteuning van een modal shift in natuurgericht toerisme.", challenge: "Bezoekers hadden eenvoudigere manieren nodig om voor vervoer met lage impact te kiezen zonder extra frictie in hun reis.", solution: "Het project positioneerde vervoersknooppunten opnieuw als contactpunten voor bezoekers, met een combinatie van infrastructuurstrategie, toerismeontwerp en duurzaamheidsplanning.", impact: "Het creerde een duidelijker pad naar groenere aankomsten, sterkere bestemmingsverbindingen en betere afstemming tussen toeristische groei en milieudoelen.", metrics: [{ label: "Thema", value: "Mobiliteit" }, { label: "Regio", value: "Nederland" }, { label: "Resultaat", value: "Groenere toegang" }], accent: "forest" },
      { slug: "sustainable-tourism-development", title: "Duurzame Toerismeontwikkeling", summary: "Ontwerp van duurzame toerisme-initiatieven die de regio versterken en bijdragen aan de leefkwaliteit van lokale gemeenschappen.", challenge: "Stakeholders hadden initiatieven nodig die toeristische activiteit ondersteunen zonder regionale identiteit of langetermijnveerkracht op te offeren.", solution: "Het werk combineerde bestemmingsstrategie, gemeenschapsimpact en operationele planning om groei en rentmeesterschap in balans te brengen.", impact: "Het legde een sterkere basis voor bestemmingsontwikkeling die bezoekers, bewoners en partnerorganisaties gezamenlijk ten goede komt.", metrics: [{ label: "Thema", value: "Bestemmingsstrategie" }, { label: "Prioriteit", value: "Gemeenschapsvoordeel" }, { label: "Resultaat", value: "Duurzame regionale groei" }], accent: "sand" },
      { slug: "sustainable-waste-management-at-kieler-woche", title: "Duurzaam Afvalbeheer", summary: "Ontwikkeling van een model voor duurzaam eventmanagement en versterking van de inzet voor positieve milieu-impact via praktische afvaloplossingen.", challenge: "Grootschalige evenementen produceren vaak zichtbare afvalstromen die duurzaamheidsambities onder druk zetten.", solution: "Er werd een gestructureerd afvalbeheermodel ontwikkeld om eventteams te ondersteunen met duidelijkere planning en verantwoordelijkheid.", impact: "Het hielp duurzaamheidsdoelen te vertalen naar uitvoerbare eventoperaties met meer zichtbaarheid en praktische toepasbaarheid.", metrics: [{ label: "Thema", value: "Duurzame events" }, { label: "Prioriteit", value: "Afvalreductie" }, { label: "Resultaat", value: "Operationeel duurzaamheidsmodel" }], accent: "clay" },
    ],
  },
  fil: {
    brand: { tagline: "Estratehiya sa teknolohiya, turismo, at sustainability para sa makabagong mga destinasyon." },
    navigation: [{ label: "Home", href: "./index.html" }, { label: "About", href: "./about/index.html" }, { label: "Projects", href: "./projects/index.html" }, { label: "Contact", href: "#contact" }],
    ui: { menu: "Menu", language: "Wika", contactKicker: "Contact", caseStudy: "Case Study", viewProject: "Tingnan ang project", newsletterName: "Pangalan", newsletterEmail: "Email", newsletterNamePlaceholder: "Buong pangalan", newsletterEmailPlaceholder: "ikaw@example.com" },
    hero: { eyebrow: "Sustainable Tourism Consulting", heading: "Diskarte, sistema, at sustainability para sa susunod na henerasyon ng turismo.", body: "Tinutulungan ng Sarzate Consultancy ang mga organisasyon na pasimplehin ang operations, pagandahin ang visitor experience, at bumuo ng pangmatagalang resilience sa tulong ng teknolohiya at sustainability planning.", primaryCta: { label: "Mag-book ng Consultation", href: "#contact" }, secondaryCta: { label: "Tingnan ang Projects", href: "./projects/index.html" }, tertiaryCta: { label: "Tungkol kay Alvin", href: "./about/index.html" }, badges: ["Tourism systems", "Digital transformation", "Sustainability strategy"], stats: [{ label: "Delivery model", value: "Mula strategy hanggang execution" }, { label: "Core sectors", value: "Turismo, mobility, events" }, { label: "Work style", value: "Collaborative at iterative" }] },
    impactStrip: ["Destination strategy", "Green mobility", "Experience design", "Sustainable events", "Operational efficiency", "Technology integration"],
    story: { title: "Ginawa para sa mga organisasyong nangangailangan ng linaw, hindi ng komplikasyon.", paragraphs: ["Ang trabaho ay nakatuon sa paglipat mula insight papuntang implementation: mas malinaw na visitor journeys, mas matalinong internal processes, at sustainability priorities na naipapatupad.", "Sa halip na hiwa-hiwalay na initiatives, nakakakuha ang mga kliyente ng mas organisadong operating model na puwedeng palaguin sa paglipas ng panahon."] },
    home: { focusKicker: "Pokus", focusHeading: "Organisado sa mga bagay na pinakamahalaga para sa makabagong destinasyon.", servicesKicker: "Services", servicesHeading: "Makabagong strategic work para sa mga destinasyong nangangailangan ng linaw, bilis, at masukat na epekto.", approachKicker: "Approach", approachHeading: "Nakabatay sa malapit na collaboration at praktikal na momentum.", projectsKicker: "Projects", projectsHeading: "Mga piling trabaho sa mobility, destination planning, at sustainable operations.", browseProjects: "Tingnan lahat ng projects", accessKicker: "Client Access", openPortal: "Buksan ang client portal" },
    principles: { visionLabel: "Vision", vision: "Isang mundong umuunlad ang turismo sa sustainable na paraan gamit ang makabagong teknolohiya.", missionLabel: "Mission", mission: "Bigyang kakayahan ang mga tourism business at organization na makamit ang operational excellence, mahusay na karanasan, at mababang environmental impact sa pamamagitan ng strategic technology integration." },
    about: { eyebrow: "Tungkol kay Alvin", heading: "Isang consultant na nakatuon sa praktikal na pagbabago, hindi lang sa presentation.", intro: "Si Alvin ay nagtatrabaho sa pagitan ng turismo, teknolohiya, at sustainability upang tulungan ang mga organisasyon na gawing mas moderno ang kanilang operasyon.", paragraphs: ["Nakatuon ang kanyang trabaho sa pagsasalin ng malalaking ambisyon tungo sa malinaw na mga sistema: mas maayos na digital workflows, mas malakas na service design, at sustainable practices na gumagana sa totoong operasyon.", "Mahalaga ito para sa mga tourism organization na sabay na binabalanse ang growth, visitor expectations, operational efficiency, at environmental responsibility."], highlightsLabel: "Specialties", highlights: ["Tourism at destination strategy", "Technology integration at service design", "Sustainability planning na may operational follow-through"], viewProjects: "Tingnan ang projects", getInTouch: "Makipag-ugnayan" },
    services: [{ title: "Digital Strategy", description: "Linawin kung ano ang dapat i-automate, ano ang dapat manatiling human-led, at paano susuportahan ng technology stack ang long-term destination value." }, { title: "Tourism Transformation", description: "I-redesign ang visitor journeys, partner workflows, at service operations para maging mas coordinated ang tourism growth." }, { title: "Sustainability Planning", description: "Gawing konkretong practices ang environmental intent para sa mobility, waste, events, at experience design." }],
    approach: [{ title: "Collaborative", description: "Nagsisimula ang bawat engagement sa inyong goals, context, at operational reality." }, { title: "Iterative", description: "Pinapahusay ang mga desisyon sa mga cycle gamit ang ebidensya at feedback." }, { title: "Customer-Centric", description: "Nananatiling sentro ang karanasan ng visitors at residents sa bawat improvement." }],
    testimonial: { quote: "Ang pinakamalalakas na destination brands ay hindi lang maganda sa panlabas. Malinaw din ang operations, digitally connected, at sustainable by design.", attribution: "Strategic point of view" },
    auth: { title: "Secure client portal na handa para sa SSO access", description: "Kasama sa proyektong ito ang portal experience na maaaring i-wire sa Google Workspace, Microsoft Entra ID, Okta, o anumang SAML/OIDC provider.", note: "Config-driven ang provider cards. Palitan ang example routes ng totoong authentication endpoints kapag may backend o identity platform ka na.", providers: [{ label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "Maganda para sa mga organisasyong gumagamit ng Google." }, { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "Mainam para sa enterprise clients na gumagamit ng Microsoft 365." }, { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "Flexible na option para sa existing identity stack." }], securePortalKicker: "Secure Portal", implementationNotes: "Implementation Notes", wireNext: "Mga susunod na ikakabit", continueWith: "Magpatuloy gamit ang", checklist: ["Palitan ang example provider routes ng tunay na auth endpoints o identity proxy URLs.", "Ikonekta ang session handling sa backend upang maprotektahan ang portal pagkatapos ng login.", "Gamitin ang parehong config object para i-enable o i-disable ang providers kada client o environment."] },
    newsletter: { title: "Mag-subscribe para sa exclusive updates", description: "Panatilihin ito bilang lead capture area o palitan ng totoong provider embed kapag nakapili na.", ctaLabel: "Humingi ng updates" },
    contact: { title: "Magbuo tayo ng mas sustainable na hinaharap", body: "Handa ka na bang iangat ang iyong tourism business? Makipag-ugnayan at pag-usapan natin ang tamang halo ng teknolohiya, strategy, at sustainability." },
    projectsPage: { kicker: "Projects", heading: "Consulting work na ginagawang operational systems ang sustainability goals.", body: "Ang bawat project card ay galing sa shared configuration kaya madaling mag-update ng case studies, copy, visuals, at order." },
    projectDetail: { backToProjects: "Balik sa projects", challenge: "Challenge", solution: "Solution", impact: "Impact", nextStep: "Next Step", ctaHeading: "Kailangan mo rin ba ng kahalintulad na transformation para sa iyong organisasyon?", ctaBody: "Gamitin ang bahaging ito bilang project-specific na call to action o proposal invitation.", ctaButton: "Simulan ang usapan" },
    projects: [],
  },
  ja: {
    brand: { tagline: "現代的な観光地のためのテクノロジー、観光、サステナビリティ戦略。" },
    navigation: [{ label: "ホーム", href: "./index.html" }, { label: "紹介", href: "./about/index.html" }, { label: "プロジェクト", href: "./projects/index.html" }, { label: "連絡", href: "#contact" }],
    ui: { menu: "メニュー", language: "言語", contactKicker: "連絡", caseStudy: "事例", viewProject: "プロジェクトを見る", newsletterName: "名前", newsletterEmail: "メール", newsletterNamePlaceholder: "氏名", newsletterEmailPlaceholder: "you@example.com" },
    hero: { eyebrow: "持続可能な観光コンサルティング", heading: "次世代の観光のための戦略、システム、サステナビリティ。", body: "Sarzate Consultancy は、テクノロジーと持続可能性計画を通じて、組織の運営を簡素化し、来訪者体験を高め、長期的なレジリエンスを築く支援をします。", primaryCta: { label: "相談を予約", href: "#contact" }, secondaryCta: { label: "プロジェクトを見る", href: "./projects/index.html" }, tertiaryCta: { label: "Alvin について", href: "./about/index.html" }, badges: ["観光システム", "デジタル変革", "サステナビリティ戦略"], stats: [{ label: "提供モデル", value: "戦略から実行まで" }, { label: "主要分野", value: "観光、モビリティ、イベント" }, { label: "進め方", value: "協働的かつ反復的" }] },
    impactStrip: ["デスティネーション戦略", "グリーンモビリティ", "体験設計", "持続可能なイベント", "業務効率", "技術統合"],
    story: { title: "複雑さではなく、明確さを必要とする組織のために。", paragraphs: ["この仕事は、洞察から実装へ進むために設計されています。より明確な来訪者導線、より賢い内部プロセス、実行可能なサステナビリティ優先事項を意味します。", "ばらばらの取り組みではなく、長期的に発展できる、より整理された運営モデルを提供します。"] },
    home: { focusKicker: "重点分野", focusHeading: "現代のデスティネーションにとって重要なテーマを中心に構成。", servicesKicker: "サービス", servicesHeading: "明確さ、スピード、測定可能な成果を必要とする観光地のための現代的な戦略支援。", approachKicker: "進め方", approachHeading: "密接な協働と実践的な前進を基盤にしています。", projectsKicker: "プロジェクト", projectsHeading: "モビリティ、デスティネーション計画、持続可能な運営に関する代表的な実績。", browseProjects: "すべてのプロジェクトを見る", accessKicker: "クライアントアクセス", openPortal: "クライアントポータルを開く" },
    principles: { visionLabel: "ビジョン", vision: "革新的なテクノロジーに支えられ、観光が持続可能に発展する世界。", missionLabel: "ミッション", mission: "戦略的な技術統合を通じて、観光企業と組織が運営の卓越性、優れた体験、最小限の環境負荷を実現できるよう支援すること。" },
    about: { eyebrow: "Alvin について", heading: "戦略資料だけでなく、実践的な変化に焦点を当てるコンサルタント。", intro: "Alvin は観光、テクノロジー、サステナビリティの交差点で活動し、組織の運営近代化を支援しています。", paragraphs: ["彼の仕事は、大きな目標を明確なシステムへ変えることにあります。より良いデジタルワークフロー、より強いサービス設計、現場で機能する持続可能な実践です。", "これは、成長、来訪者の期待、運営効率、環境責任を同時に両立させる必要がある観光組織にとって特に有効です。"], highlightsLabel: "専門分野", highlights: ["観光とデスティネーション戦略", "技術統合とサービス設計", "運用まで見据えたサステナビリティ計画"], viewProjects: "プロジェクトを見る", getInTouch: "問い合わせる" },
    services: [{ title: "デジタル戦略", description: "何を自動化し、何を人が担うべきか、そして技術基盤が長期的な価値をどう支えるかを明確にします。" }, { title: "観光変革", description: "来訪者導線、パートナーワークフロー、サービス運営を再設計し、観光成長をより統合的なものにします。" }, { title: "サステナビリティ計画", description: "環境への意図を、モビリティ、廃棄物、イベント、体験設計の具体的な実践へ変換します。" }],
    approach: [{ title: "協働型", description: "すべての支援は、目標、背景、運営の現実から始まります。" }, { title: "反復型", description: "証拠とフィードバックを用いて意思決定を段階的に磨きます。" }, { title: "利用者中心", description: "来訪者と地域住民の体験を常に中心に置きます。" }],
    testimonial: { quote: "最も強いデスティネーションブランドは、見た目だけでなく、運営が明確で、デジタルに接続され、設計段階から持続可能です。", attribution: "戦略的な視点" },
    auth: { title: "SSO 対応の安全なクライアントポータル", description: "このプロジェクトには Google Workspace、Microsoft Entra ID、Okta、または任意の SAML/OIDC プロバイダと接続できるポータルが含まれています。", note: "プロバイダカードは設定駆動です。実際の認証エンドポイントに置き換えてください。", providers: [{ label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "Google ベースの組織に最適です。" }, { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "Microsoft 365 を利用する企業向けです。" }, { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "既存の ID 基盤がある組織向けの柔軟な選択肢です。" }], securePortalKicker: "セキュアポータル", implementationNotes: "実装メモ", wireNext: "次に接続するもの", continueWith: "次へ", checklist: ["サンプルのプロバイダルートを実際の認証エンドポイントに置き換えてください。", "ログイン後にポータルを保護するため、バックエンドでセッション処理を接続してください。", "同じ設定オブジェクトを使って、クライアントや環境ごとにプロバイダを有効・無効化してください。"] },
    newsletter: { title: "限定アップデートを受け取る", description: "このセクションはリード獲得用のままでも、後で実際の配信プロバイダに差し替えても構いません。", ctaLabel: "更新を依頼" },
    contact: { title: "持続可能な未来を一緒につくりましょう", body: "観光事業を次の段階へ進めたいですか。テクノロジー、戦略、サステナビリティの最適な組み合わせを一緒に考えましょう。" },
    projectsPage: { kicker: "プロジェクト", heading: "サステナビリティ目標を運用システムへ変えるコンサルティング。", body: "各プロジェクトカードは共有設定から生成されるため、事例、テキスト、ビジュアル、順序を簡単に更新できます。" },
    projectDetail: { backToProjects: "プロジェクト一覧へ戻る", challenge: "課題", solution: "解決策", impact: "成果", nextStep: "次のステップ", ctaHeading: "あなたの組織にも同様の変革が必要ですか。", ctaBody: "このセクションは、プロジェクトごとの CTA や提案依頼として使えます。", ctaButton: "相談を始める" },
    projects: [],
  },
  ar: {
    brand: { tagline: "استراتيجية التكنولوجيا والسياحة والاستدامة للوجهات الحديثة." },
    navigation: [{ label: "الرئيسية", href: "./index.html" }, { label: "من نحن", href: "./about/index.html" }, { label: "المشاريع", href: "./projects/index.html" }, { label: "اتصل", href: "#contact" }],
    ui: { menu: "القائمة", language: "اللغة", contactKicker: "اتصل", caseStudy: "دراسة حالة", viewProject: "عرض المشروع", newsletterName: "الاسم", newsletterEmail: "البريد", newsletterNamePlaceholder: "الاسم الكامل", newsletterEmailPlaceholder: "you@example.com" },
    hero: { eyebrow: "استشارات السياحة المستدامة", heading: "الاستراتيجية والأنظمة والاستدامة للجيل القادم من السياحة.", body: "تساعد Sarzate Consultancy المؤسسات على تبسيط العمليات وتحسين تجربة الزائر وبناء مرونة طويلة المدى من خلال التكنولوجيا والتخطيط للاستدامة.", primaryCta: { label: "احجز استشارة", href: "#contact" }, secondaryCta: { label: "استكشف المشاريع", href: "./projects/index.html" }, tertiaryCta: { label: "عن ألفين", href: "./about/index.html" }, badges: ["أنظمة السياحة", "التحول الرقمي", "استراتيجية الاستدامة"], stats: [{ label: "نموذج التنفيذ", value: "من الاستراتيجية إلى التنفيذ" }, { label: "القطاعات", value: "السياحة والتنقل والفعاليات" }, { label: "أسلوب العمل", value: "تعاوني ومتدرج" }] },
    impactStrip: ["استراتيجية الوجهة", "التنقل الأخضر", "تصميم التجربة", "فعاليات مستدامة", "الكفاءة التشغيلية", "دمج التكنولوجيا"],
    story: { title: "مصمم للمؤسسات التي تحتاج إلى الوضوح لا التعقيد.", paragraphs: ["تم تصميم العمل للانتقال من الفكرة إلى التنفيذ: رحلات زائر أوضح وعمليات داخلية أذكى وأولويات استدامة قابلة للتنفيذ.", "بدلا من المبادرات المتفرقة، يحصل العملاء على نموذج تشغيلي أكثر تنظيما يمكن البناء عليه بمرور الوقت."] },
    home: { focusKicker: "مجالات التركيز", focusHeading: "منظم حول عدد قليل من الأمور الأكثر أهمية للوجهات الحديثة.", servicesKicker: "الخدمات", servicesHeading: "عمل استراتيجي حديث للوجهات التي تحتاج إلى الوضوح والسرعة والأثر القابل للقياس.", approachKicker: "المنهج", approachHeading: "مبني على التعاون الوثيق والزخم العملي.", projectsKicker: "المشاريع", projectsHeading: "أعمال مختارة عبر التنقل وتخطيط الوجهات والعمليات المستدامة.", browseProjects: "تصفح جميع المشاريع", accessKicker: "وصول العملاء", openPortal: "افتح بوابة العملاء" },
    principles: { visionLabel: "الرؤية", vision: "عالم يزدهر فيه السياحة بشكل مستدام بدعم من التكنولوجيا المبتكرة.", missionLabel: "الرسالة", mission: "تمكين الشركات والمؤسسات السياحية من تحقيق التميز التشغيلي وتجارب استثنائية وتأثير بيئي منخفض من خلال الدمج الاستراتيجي للتكنولوجيا." },
    about: { eyebrow: "عن ألفين", heading: "مستشار يركز على التغيير العملي وليس فقط الشرائح الاستراتيجية.", intro: "يعمل ألفين عند تقاطع السياحة والتكنولوجيا والاستدامة، ويساعد المؤسسات على تحديث طريقة عملها.", paragraphs: ["يركز عمله على تحويل الطموحات الكبيرة إلى أنظمة واضحة: تدفقات رقمية أفضل وتصميم خدمة أقوى وممارسات استدامة قابلة للتطبيق.", "وهذا مهم بشكل خاص لمؤسسات السياحة التي توازن بين النمو وتوقعات الزوار والكفاءة التشغيلية والمسؤولية البيئية في الوقت نفسه."], highlightsLabel: "التركيز", highlights: ["استراتيجية السياحة والوجهات", "دمج التكنولوجيا وتصميم الخدمة", "تخطيط الاستدامة مع متابعة تشغيلية"], viewProjects: "عرض المشاريع", getInTouch: "تواصل معنا" },
    services: [{ title: "الاستراتيجية الرقمية", description: "توضيح ما يجب أتمتته وما يجب أن يبقى بشريا وكيف يدعم النظام التقني قيمة الوجهة على المدى الطويل." }, { title: "تحول السياحة", description: "إعادة تصميم رحلات الزوار وسير العمل لدى الشركاء والعمليات ليصبح النمو السياحي أكثر تنسيقا." }, { title: "تخطيط الاستدامة", description: "تحويل النوايا البيئية إلى ممارسات ملموسة للتنقل والنفايات والفعاليات وتصميم التجربة." }],
    approach: [{ title: "تعاوني", description: "تبدأ كل مشاركة من أهدافك وسياقك وواقعك التشغيلي." }, { title: "متدرج", description: "يتم تحسين القرارات على مراحل باستخدام الأدلة وردود الفعل." }, { title: "متمحور حول الإنسان", description: "تبقى تجربة الزوار والمقيمين في قلب كل تحسين." }],
    testimonial: { quote: "أقوى علامات الوجهات ليست جميلة فقط على السطح، بل واضحة تشغيليا ومتصلة رقميا ومستدامة من الأساس.", attribution: "وجهة نظر استراتيجية" },
    auth: { title: "بوابة عملاء آمنة مع وصول جاهز لـ SSO", description: "يتضمن هذا المشروع تجربة بوابة يمكن ربطها بـ Google Workspace أو Microsoft Entra ID أو Okta أو أي مزود SAML/OIDC.", note: "بطاقات المزودين تعتمد على الإعدادات. استبدل المسارات التجريبية بنقاط المصادقة الحقيقية.", providers: [{ label: "Google Workspace", kind: "OIDC", href: "/auth/google", helper: "مناسب للمؤسسات المعتمدة على Google." }, { label: "Microsoft Entra ID", kind: "OIDC", href: "/auth/microsoft", helper: "مثالي للعملاء المؤسسيين الذين يستخدمون Microsoft 365." }, { label: "Okta", kind: "SAML / OIDC", href: "/auth/okta", helper: "خيار مرن للمؤسسات التي لديها بنية هوية موجودة." }], securePortalKicker: "بوابة آمنة", implementationNotes: "ملاحظات التنفيذ", wireNext: "ما يجب توصيله بعد ذلك", continueWith: "المتابعة باستخدام", checklist: ["استبدل المسارات التجريبية بنقاط المصادقة أو عناوين proxy الحقيقية.", "اربط إدارة الجلسات في الخلفية لحماية البوابة بعد تسجيل الدخول.", "استخدم كائن الإعداد نفسه لتمكين أو تعطيل المزودين حسب العميل أو البيئة."] },
    newsletter: { title: "اشترك للحصول على تحديثات حصرية", description: "يمكنك إبقاء هذا القسم لالتقاط العملاء المحتملين أو استبداله لاحقا بمزود فعلي.", ctaLabel: "اطلب التحديثات" },
    contact: { title: "لنبن مستقبلا مستداما معا", body: "هل أنت مستعد للارتقاء بأعمالك السياحية؟ تواصل معنا لنرسم معا المزيج المناسب من التكنولوجيا والاستراتيجية والاستدامة." },
    projectsPage: { kicker: "المشاريع", heading: "عمل استشاري يحول أهداف الاستدامة إلى أنظمة تشغيلية.", body: "كل بطاقة مشروع تعتمد على الإعدادات المشتركة، ما يسهل تحديث الحالات والنصوص والمرئيات والترتيب." },
    projectDetail: { backToProjects: "العودة إلى المشاريع", challenge: "التحدي", solution: "الحل", impact: "الأثر", nextStep: "الخطوة التالية", ctaHeading: "هل تحتاج إلى تحول مشابه لمؤسستك؟", ctaBody: "استخدم هذا القسم كدعوة لاتخاذ إجراء خاصة بالمشروع أو دعوة لتقديم عرض.", ctaButton: "ابدأ المحادثة" },
    projects: [],
  },
};

localeContent.fil.projects = localeContent.en.projects;
localeContent.ja.projects = localeContent.en.projects;
localeContent.ar.projects = localeContent.en.projects;

function mergeDeep(base, override) {
  if (Array.isArray(base) || Array.isArray(override)) {
    return override ?? base;
  }

  if (typeof base !== "object" || base === null) {
    return override ?? base;
  }

  const result = { ...base };

  Object.entries(override ?? {}).forEach(([key, value]) => {
    result[key] = key in base ? mergeDeep(base[key], value) : value;
  });

  return result;
}

function buildProjects(locale) {
  const [mobility, community, event] = locale.projects;
  return [
    { ...mobility, image: shared.projectMedia.mobility },
    { ...community, image: shared.projectMedia.community },
    { ...event, image: shared.projectMedia.event },
  ];
}

export function normalizeLocale(locale) {
  if (!locale) {
    return defaultLocale;
  }

  const lower = locale.toLowerCase();
  if (localeMeta[lower]) {
    return lower;
  }

  const base = lower.split("-")[0];
  return localeMeta[base] ? base : defaultLocale;
}

export function getStoredLocale() {
  try {
    return window.localStorage.getItem("site-locale");
  } catch {
    return null;
  }
}

export function getPreferredLocale() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("lang");
  if (fromQuery) {
    return normalizeLocale(fromQuery);
  }

  const stored = getStoredLocale();
  if (stored) {
    return normalizeLocale(stored);
  }

  const browserLocales = navigator.languages ?? [navigator.language];
  return normalizeLocale(browserLocales.find(Boolean));
}

export function persistLocale(locale) {
  try {
    window.localStorage.setItem("site-locale", locale);
  } catch {
    return;
  }
}

export function localizeHref(href, locale) {
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("/auth/") || href.startsWith("http")) {
    return href;
  }

  if (href.startsWith("#")) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", locale);
    url.hash = href.slice(1);
    return `${url.pathname}${url.search}${url.hash}`;
  }

  const [path, hash = ""] = href.split("#");
  const connector = path.includes("?") ? "&" : "?";
  return `${path}${connector}lang=${locale}${hash ? `#${hash}` : ""}`;
}

export function getLocalizedSiteConfig(locale = getPreferredLocale()) {
  const normalized = normalizeLocale(locale);
  const content = mergeDeep(localeContent[defaultLocale], localeContent[normalized] ?? {});
  const meta = localeMeta[normalized];

  return {
    locale: normalized,
    dir: meta.dir,
    lang: meta.lang,
    supportedLocales: Object.entries(localeMeta).map(([code, info]) => ({
      code,
      ...info,
    })),
    brand: {
      ...shared.brand,
      tagline: content.brand.tagline,
    },
    seo: shared.seo,
    navigation: content.navigation,
    ui: content.ui,
    hero: {
      ...content.hero,
      image: shared.media.heroImage,
    },
    impactStrip: content.impactStrip,
    story: {
      ...content.story,
      image: shared.media.storyImage,
    },
    home: content.home,
    principles: content.principles,
    about: {
      ...content.about,
      image: shared.media.aboutImage,
    },
    services: content.services,
    approach: content.approach,
    testimonial: content.testimonial,
    auth: {
      ...content.auth,
      portalImage: shared.media.portalImage,
    },
    newsletter: content.newsletter,
    contact: content.contact,
    projectsPage: content.projectsPage,
    projectDetail: content.projectDetail,
    projects: buildProjects(content),
  };
}
