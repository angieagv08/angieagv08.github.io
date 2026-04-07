/* =========================================================
   TRILINGUAL ENGINE — English / Spanish / French
   Strategy: EN & ES live in data-en / data-es attributes.
   FR translations are looked up from this map by data-en key.
   ========================================================= */

const fr = {
  // ── Navigation ──────────────────────────────────────────
  'About':                    'À propos',
  'Experience':               'Expérience',
  'Education':                'Formation',
  'Skills':                   'Compétences',
  'Languages':                'Langues',
  'Contact':                  'Contact',

  // ── Hero ────────────────────────────────────────────────
  'International HR & Project Management':
    'RH & Gestion de Projets Internationaux',
  'Trilingual Professional · Paris, France':
    'Professionnelle Trilingue · Paris, France',
  'Connecting talent, culture, and ambition across borders.':
    "Connecter les talents, la culture et l'ambition au-delà des frontières.",
  'Paris, France':            'Paris, France',
  'Learn More':               'En savoir plus',
  'Download CV':              'Télécharger le CV',
  'Get in Touch':             'Me contacter',

  // ── About ───────────────────────────────────────────────
  'Who I Am':                 'Qui suis-je',
  'About Me':                 'À propos de moi',
  ['Multilingual Project Management and HR professional, holder of a trilingual Master\'s in European and International Business Management, with over 6 years of experience in project management, international mobility, and HR.']:
    "Professionnelle multilingue en gestion de projets et ressources humaines, titulaire d'un master trilingue en Management Européen et International des Affaires, avec plus de 6 ans d'expérience dans les domaines de la gestion de projets, de la mobilité et des RH à l'échelle internationale.",
  ['Experienced in working with international clients and suppliers, coordinating teams with diverse profiles, and developing and analysing strategies focused on budget management. Strong decision-making ability in the handling of administrative tasks.']:
    "Habituée à travailler avec des clients et fournisseurs internationaux, à coordonner des équipes aux profils variés, ainsi qu'au développement et à l'analyse de stratégies axées sur la gestion budgétaire. Solide capacité de prise de décision dans la gestion des tâches administratives.",
  'Spanish native speaker, advanced English and French (C1). Available to travel. Proactive attitude.':
    'Espagnol langue maternelle, anglais et français avancés (C1). Disponibilité pour voyager. Attitude proactive.',
  'Years Experience':         "Ans d'expérience",
  'Countries Studied':        "Pays d'études",
  'Global Companies':         'Entreprises mondiales',

  // ── Experience ──────────────────────────────────────────
  'Career Path':              'Parcours',
  'Professional Experience':  'Expérience Professionnelle',
  'International Careers Project Manager':
    'Chef de Projet Carrières Internationales',
  'Current':                  'En cours',
  'Present':                  "Aujourd'hui",
  'Paris, France':            'Paris, France',
  'Lead and coordinate international career mobility programs across Transdev\'s global network of subsidiaries.':
    "Piloter et coordonner les programmes de mobilité de carrière internationale au sein du réseau mondial de filiales de Transdev.",
  'Develop and implement project management frameworks to streamline cross-border talent development initiatives.':
    "Développer et mettre en œuvre des cadres de gestion de projets pour optimiser les initiatives de développement des talents transfrontaliers.",
  'Collaborate with HR counterparts in multiple countries to align international mobility strategies with business objectives.':
    "Collaborer avec les équipes RH de plusieurs pays pour aligner les stratégies de mobilité internationale sur les objectifs de l'entreprise.",
  'Manage stakeholder communication and reporting using Power BI, Smartsheet, and Monday.com.':
    'Gérer la communication avec les parties prenantes et les reportings à l\'aide de Power BI, Smartsheet et Monday.com.',
  'Global Mobility':          'Mobilité Internationale',

  'Talent Acquisition Coordinator':
    'Coordinatrice en Acquisition de Talents',
  'France':                   'France',
  'Coordinated end-to-end recruitment processes for technical and business roles across EMEA.':
    'Coordonner les processus de recrutement de bout en bout pour les postes techniques et commerciaux en EMEA.',
  'Managed candidate pipelines and scheduling using Workday ATS and internal Microsoft tools.':
    "Gérer les pipelines de candidats et la planification à l'aide de Workday ATS et des outils internes Microsoft.",
  'Supported hiring managers and interview panels to ensure a best-in-class candidate experience.':
    "Soutenir les responsables du recrutement et les jurys d'entretien pour garantir une expérience candidat de premier niveau.",
  'Contributed to diversity and inclusion recruitment strategies and reporting metrics.':
    "Contribuer aux stratégies de recrutement en matière de diversité et d'inclusion ainsi qu'aux indicateurs de reporting.",

  'Project Manager':          'Chef de Projet',
  'International':            'International',
  'Managed complex immigration and visa project portfolios for internationally mobile employees and companies.':
    "Gérer des portefeuilles de projets complexes d'immigration et de visa pour des salariés et entreprises en mobilité internationale.",
  'Coordinated with legal teams, embassies, and clients to ensure compliant and timely case resolution.':
    'Coordonner avec les équipes juridiques, les ambassades et les clients pour garantir un traitement des dossiers conforme et dans les délais.',
  'Developed client onboarding workflows and process documentation to improve operational efficiency.':
    "Développer des processus d'intégration clients et la documentation associée pour améliorer l'efficacité opérationnelle.",
  'Used HubSpot CRM for client relationship management and pipeline tracking.':
    'Utiliser HubSpot CRM pour la gestion des relations clients et le suivi du pipeline.',
  'Immigration':              'Immigration',
  'Client Relations':         'Relations Clients',

  'Global Mobility Coordinator':
    'Coordinatrice Mobilité Internationale',
  'Coordinated international youth exchange programs across multiple countries for YFU\'s global network.':
    "Coordonner des programmes d'échanges de jeunes internationaux dans plusieurs pays pour le réseau mondial de YFU.",
  'Managed participant onboarding, travel logistics, and cross-cultural training preparation.':
    "Gérer l'intégration des participants, la logistique des voyages et la préparation des formations interculturelles.",
  'Liaised with host families, schools, and international partner organizations to ensure smooth program delivery.':
    "Assurer la liaison avec les familles d'accueil, les écoles et les organisations partenaires internationales pour garantir une mise en œuvre fluide des programmes.",
  'Supported the development of mobility policies and bilateral partnership agreements.':
    'Soutenir le développement de politiques de mobilité et des accords de partenariat bilatéraux.',
  'Exchange Programs':        "Programmes d'Échange",
  'Cross-Cultural':           'Interculturel',
  'Logistics':                'Logistique',

  // ── Education ───────────────────────────────────────────
  'Academic Background':      'Formation Académique',
  'Trilingual':               'Trilingue',
  'Master in European & International Business Management':
    'Master en Management Européen et International des Affaires',
  'A prestigious trilingual program taught in English, French, and Spanish across three European universities. Specialized in international HR, cross-cultural management, and global business strategy.':
    "Un programme trilingue de prestige dispensé en anglais, français et espagnol dans trois universités européennes. Spécialisation en RH internationaux, management interculturel et stratégie commerciale mondiale.",
  "Bachelor's in Hotel & Tourism Management":
    'Licence en Management Hôtelier et Tourisme',
  'Comprehensive study of hospitality operations, tourism economics, and international customer service — forming a strong foundation for cross-cultural communication and client management.':
    "Étude approfondie des opérations hôtelières, de l'économie du tourisme et du service à la clientèle internationale — constituant une base solide pour la communication interculturelle et la gestion des relations clients.",
  'Bachelor of Business Administration (BBA)':
    'Bachelor of Business Administration (BBA)',
  'Foundation in business management, organizational behavior, marketing, finance, and entrepreneurship with a European business context.':
    "Formation en gestion d'entreprise, comportement organisationnel, marketing, finance et entrepreneuriat dans un contexte européen.",

  // ── Skills ──────────────────────────────────────────────
  'Expertise':                'Expertise',
  'Technical Skills':         'Compétences Techniques',
  'HR & People Systems':      'Systèmes RH & People',
  'Talent Acquisition':       'Acquisition de Talents',
  'Project Management':       'Gestion de Projets',
  'Stakeholder Management':   'Gestion des Parties Prenantes',
  'Process Optimization':     'Optimisation des Processus',
  'CRM & Business Tools':     'CRM & Outils Métiers',
  'International HR & Mobility': 'RH Internationaux & Mobilité',
  'Immigration Coordination': 'Coordination Immigration',
  'Cross-Border Recruitment': 'Recrutement International',
  'Cultural Integration':     'Intégration Culturelle',
  'International Policy':     'Politique Internationale',
  'Qualifications & Certifications': 'Qualifications & Certifications',
  "Trilingual Master's Degree — Audencia / Deusto / Bradford":
    'Master Trilingue — Audencia / Deusto / Bradford',
  'International Project Management (PMI-aligned training)':
    'Gestion de Projets Internationale (formation alignée PMI)',
  'DALF C1 French Language Certification':
    'Certification de Langue Française DALF C1',
  'Power BI Data Visualization':
    'Visualisation de Données Power BI',
  'Global Mobility & Immigration Management':
    "Gestion de la Mobilité Mondiale et de l'Immigration",

  // ── Languages section ────────────────────────────────────
  'Communication':            'Communication',
  'Spanish':                  'Espagnol',
  'Native':                   'Langue maternelle',
  'First language — full professional and personal fluency.':
    'Langue maternelle — fluidité professionnelle et personnelle totale.',
  'English':                  'Anglais',
  'Native / Bilingual':       'Natif / Bilingue',
  'Full professional proficiency — working language for international business.':
    'Maîtrise professionnelle complète — langue de travail pour les affaires internationales.',
  'French':                   'Français',
  'Advanced proficiency — daily working language in Paris.':
    'Maîtrise avancée — langue de travail quotidienne à Paris.',

  // ── Contact ─────────────────────────────────────────────
  "Let's Connect":            'Contactons-nous',
  'Get In Touch':             'Me Contacter',
  "Ready to build something great together? Whether it's a career opportunity, a collaboration, or just a conversation — I'd love to hear from you.":
    "Prête à construire quelque chose d'exceptionnel ensemble ? Que ce soit une opportunité de carrière, une collaboration ou simplement une conversation — j'aimerais vous entendre.",
  'Email':                    'E-mail',
  'Phone':                    'Téléphone',
  'Location':                 'Localisation',
  'Paris, France 🇫🇷':         'Paris, France 🇫🇷',
  'Connect on LinkedIn':      'Rejoindre sur LinkedIn',

  // ── Footer ──────────────────────────────────────────────
  '© 2025 · All rights reserved · Paris, France':
    '© 2025 · Tous droits réservés · Paris, France',
};

/* ─── APPLY LANGUAGE ───────────────────────────────── */
let currentLang = 'en';

function applyLanguage(lang) {
  currentLang = lang;

  document.querySelectorAll('[data-en]').forEach(el => {
    let text;
    if (lang === 'fr') {
      const key = el.getAttribute('data-en');
      text = fr[key] ?? key; // fall back to English if no FR translation
    } else {
      text = el.getAttribute(`data-${lang}`);
    }
    if (text != null) el.textContent = text;
  });

  // html lang attribute
  document.documentElement.lang = lang;

  // Page title & meta description
  const titles = {
    en: 'Angélica García — HR & Project Management Professional',
    es: 'Angélica García — Profesional de RRHH y Gestión de Proyectos',
    fr: 'Angélica García — Professionnelle en RH & Gestion de Projets',
  };
  const descs = {
    en: 'Angélica García — Trilingual HR and Project Management Professional based in Paris, France. Specializing in International HR, Talent Acquisition, and Global Mobility.',
    es: 'Angélica García — Profesional trilingüe de RRHH y Gestión de Proyectos con base en París, Francia.',
    fr: "Angélica García — Professionnelle trilingue en RH et Gestion de Projets basée à Paris, France. Spécialisée en RH internationaux, acquisition de talents et mobilité mondiale.",
  };
  document.title = titles[lang];
  document.querySelector('meta[name="description"]').setAttribute('content', descs[lang]);

  // Active state on the flag buttons
  document.querySelectorAll('.lang-opt').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('ag-lang', lang);
}

/* ─── NAVBAR SCROLL ────────────────────────────────── */
const navbar = document.getElementById('navbar');

function handleScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ─── HAMBURGER ────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ─── ACTIVE NAV LINK ──────────────────────────────── */
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const id   = section.getAttribute('id');
    const top  = section.offsetTop;
    const bot  = top + section.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      const active = scrollY >= top && scrollY < bot;
      link.style.color      = active ? '#ffffff' : '';
      link.style.background = active ? 'rgba(255,255,255,0.15)' : '';
    }
  });
}
window.addEventListener('scroll', highlightNav, { passive: true });

/* ─── INTERSECTION OBSERVER (animate on scroll) ──── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = Array.from(entry.target.parentElement?.children || []);
      const delay    = Math.min(siblings.indexOf(entry.target) * 100, 400);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '[data-animate], .timeline-item, .edu-card, .skill-category, .lang-card, .certs-section'
).forEach(el => observer.observe(el));

/* ─── LANGUAGE SWITCHER ────────────────────────────── */
document.querySelectorAll('.lang-opt').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* ─── SMOOTH SCROLL ────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ─── INIT ─────────────────────────────────────────── */
const saved = localStorage.getItem('ag-lang');
applyLanguage(['en','es','fr'].includes(saved) ? saved : 'en');
