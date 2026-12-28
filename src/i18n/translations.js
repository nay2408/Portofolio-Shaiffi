export const translations = {
  fr: {
    meta: {
      title: 'NAY Shaiffi | QA Engineer — Tests & Qualité logicielle',
      description:
        'Portfolio de NAY Shaiffi, QA Engineer spécialisé en tests manuels, tests d’API et automatisation avec Playwright.',
    },
    language: {
      label: 'Langue',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      skills: 'Compétences',
      projects: 'Projets',
      experience: 'Expérience',
      contact: 'Contact',
      cta: 'Me contacter',
      skipToContent: 'Aller au contenu',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      availability: 'Disponible pour collaborations',
      role: 'QA Engineer',
      viewProjects: 'Voir mes projets',
      introLead: 'Je veille à la ',
      introHighlight: 'qualité des applications',
      introMiddle:
        ' avant leur mise en production : tests manuels, tests d’API, automatisation avec ',
      introTool: 'Playwright',
      introTail: ' et rapports de bugs clairs pour les équipes.',
      start: 'Démarrer une discussion',
      demo: 'Voir la démo',
      basedIn: 'Basé à',
      location: 'Antananarivo, MG',
      stats: {
        focus: 'Focus',
        focusValue: 'Tests & QA',
        automation: 'Automatisation',
        automationValue: 'Playwright',
        api: 'API',
        apiValue: 'Postman',
        base: 'Base',
        baseValue: 'Antananarivo',
      },
    },
    about: {
      label: 'À propos',
      title: 'La qualité se joue dans les détails.',
      description:
        'Un regard méthodique sur chaque fonctionnalité, du premier cas de test à la mise en production.',
      p1Lead: 'Spécialisé en ',
      p1Highlight: 'assurance qualité logicielle',
      p1Tail:
        ', je mets en place des plans de test rigoureux, je détecte les anomalies critiques et j’automatise les scénarios récurrents afin de sécuriser chaque mise en production.',
      p2: 'J’élabore des checklists structurées, j’exécute des tests fonctionnels et je rédige des rapports de bugs clairs et directement exploitables par les équipes de développement.',
      p3Lead: 'Je suis ',
      p3Highlight: 'NAY Shaiffi',
      p3Tail:
        ', QA Engineer junior basé à Antananarivo. Diplômé en informatique, je me spécialise dans les tests fonctionnels, les tests d’API et l’automatisation avec Playwright et Postman.',
      profile: 'Profil',
      rows: [
        { label: 'Poste', value: 'QA Engineer' },
        { label: 'Localisation', value: 'Antananarivo, Madagascar' },
        { label: 'Spécialités', value: 'Tests manuels, API, Playwright' },
        { label: 'Formation', value: 'Informatique' },
      ],
      values: {
        rigorous: {
          title: 'Tests rigoureux',
          desc: 'Plans de test structurés, cas limites et scénarios avancés.',
        },
        automation: {
          title: 'Automatisation',
          desc: 'Playwright pour les tests récurrents, Postman pour les tests d’API.',
        },
        reports: {
          title: 'Rapports clairs',
          desc: 'Des bugs documentés de façon précise et directement exploitable.',
        },
      },
    },
    skills: {
      label: 'Compétences',
      title: 'Ce que je maîtrise.',
      description:
        'Des tests manuels structurés à l’automatisation ciblée des scénarios les plus critiques.',
      manual: 'Tests manuels',
      automation: 'Automatisation & API',
      tools: 'Outils & Tech',
      manualItems: [
        'Tests fonctionnels',
        'Tests d’authentification',
        'Tests de régression',
        'Tests avancés (réseau, session)',
        'Rapports de bugs',
        'Checklists structurées',
      ],
    },
    method: {
      title: 'Ce que je vérifie systématiquement',
      lead: 'Quand je teste une application, je ne me limite pas au parcours nominal. Je cherche en priorité :',
      items: [
        'Les données saisies : valeurs limites, champs vides, caractères spéciaux, formats de dates et cohérence entre dates de début et de fin.',
        'Les parcours et les états : listes vides, filtres sans effet, pagination, retour arrière, doubles clics, session expirée.',
        "Les droits et la sécurité de base : accès aux pages sans connexion, messages d'erreur qui en disent trop.",
        "L'affichage : responsive, menu mobile, images qui ne chargent pas, textes tronqués.",
        'Les langues : traductions incomplètes, formats de dates et de devises, page 404 propre.',
        "L'accessibilité et le SEO : navigation au clavier, contrastes, titres de page, balises Open Graph.",
      ],
      closing:
        'Les rapports de bug : titre clair, étapes de reproduction, résultat observé et attendu, sévérité, preuve.',
    },
    projects: {
      label: 'Projets',
      title: 'Études de cas QA.',
      description:
        'Trois études de cas sur des applications de pratique publiques : tests manuels, tests d’API et automatisation.',
      badgeTodo: 'À compléter',
      resultBadge: 'Résultat réel',
      visualTodo: 'Visuel à compléter',
      cards: {
        manual: {
          category: 'Tests manuels',
          title: 'Practice Software Testing',
          summary:
            '8 cas exécutés sur Practice Software Testing : 7 OK, 1 anomalie d’affichage mobile à 390 px — connexion, formulaire, inputs et page 404.',
        },
        api: {
          category: 'Tests d’API',
          title: 'Restful Booker',
          summary:
            '12 requêtes exécutées sur Restful Booker : 21 assertions, 0 échec en 6,2 s — authentification, CRUD réservation, filtres et cas négatifs.',
        },
        automation: {
          category: 'Automatisation',
          title: 'SauceDemo avec Cypress',
          summary:
            '16 tests Cypress 14.5.4 exécutés sur SauceDemo : 16 réussis, 0 échec en 33 s — connexion, catalogue et tris, panier et checkout.',
        },
      },
    },
    experience: {
      label: 'Expérience',
      title: 'Parcours professionnel.',
      description:
        'De la qualité logicielle à la gestion de projet numérique, une trajectoire centrée sur les usages.',
      current: 'Actuel',
      items: [
        {
          period: '2026 — Présent',
          role: 'QA Engineer',
          company: 'DEVSOFT-PRO',
          location: 'Antananarivo',
          current: true,
          description:
            'Tests fonctionnels manuels et automatisation des scénarios récurrents sur applications web. Rédaction de checklists structurées, rapports de bugs détaillés et suivi de la qualité jusqu’à la mise en production.',
          tags: ['Playwright', 'Tests fonctionnels', 'Tests API', 'Rapports de bugs'],
        },
        {
          period: 'Juil. — Nov. 2025',
          role: 'Chargé de projet numérique',
          company: 'Ministère des Travaux Publics',
          location: 'Anosy',
          description:
            'Conception d’un outil de suivi des échanges parlementaires. Interfaces fluides et accessibles développées avec Tailwind CSS et JavaScript.',
          tags: ['Tailwind CSS', 'JavaScript', 'Gestion de projet'],
        },
        {
          period: 'Nov. 2024 — Janv. 2025',
          role: 'Apprenti Développeur Web',
          company: 'Paositra Malagasy',
          location: '',
          description:
            'Développement d’un outil de conversion de devises (Ariary, Euro, Dollar) avec une logique métier fiable et une interface simple d’utilisation.',
          tags: ['Full-stack', 'JavaScript', 'Logique métier'],
        },
      ],
    },
    contact: {
      label: 'Contact',
      title: 'Discutons de votre prochain projet.',
      description:
        'Une question, une opportunité ou un besoin en assurance qualité ? Écrivez-moi.',
      details: 'Coordonnées',
      email: 'Email',
      phone: 'Téléphone',
      location: 'Localisation',
      downloadCV: 'Télécharger mon CV',
      pdf: 'Document PDF',
      social: 'Réseaux',
      open: 'Ouvert aux propositions',
      openDesc:
        'Disponible pour des missions freelance et des opportunités en assurance qualité.',
      sendTitle: 'Envoyez-moi un message',
      reply: 'Réponse sous 24 à 48 heures.',
      sent: 'Message envoyé',
      sentDesc: 'Merci pour votre message, je reviens vers vous très vite.',
      error: 'Erreur d’envoi',
      errorDesc: 'Une erreur s’est produite. Merci de réessayer.',
      back: 'Retour au formulaire',
      privacy:
        'Vos informations sont utilisées uniquement pour répondre à votre message.',
      copyEmail: 'Copier l’email',
      copied: 'Email copié',
      copyError: 'Copie impossible',
      form: {
        name: 'Nom complet *',
        email: 'Email *',
        namePlaceholder: 'Votre nom',
        subject: 'Sujet *',
        subjectPlaceholder: 'Objet de votre message',
        message: 'Message *',
        messagePlaceholder: 'Décrivez votre besoin…',
        sending: 'Envoi en cours…',
        send: 'Envoyer le message',
      },
    },
    footer: {
      backToTop: 'Haut de page',
      rights: 'Tous droits réservés.',
      legal: 'Mentions légales',
      legalTitle: 'Mentions légales',
      legalBody:
        'Site personnel de NAY Shaiffi. Contact : shaiffinay07@gmail.com. Hébergement : Vercel.',
      close: 'Fermer',
    },
    video: {
      aria: 'Démonstration du projet',
      title: 'Démonstration du projet',
      subtitle: 'Scénario QA filmé',
      close: 'Fermer',
      note: 'Note :',
      noteText:
        'vidéo de démonstration d’un projet développé durant mon expérience professionnelle.',
    },
  },

  en: {
    meta: {
      title: 'NAY Shaiffi | QA Engineer — Testing & Software Quality',
      description:
        'Portfolio of NAY Shaiffi, QA Engineer specialized in manual testing, API testing and Playwright automation.',
    },
    language: {
      label: 'Language',
    },
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      cta: 'Get in touch',
      skipToContent: 'Skip to content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      availability: 'Available for collaborations',
      role: 'QA Engineer',
      viewProjects: 'View my projects',
      introLead: 'I focus on the ',
      introHighlight: 'quality of applications',
      introMiddle:
        ' before they go live: manual testing, API testing, automation with ',
      introTool: 'Playwright',
      introTail: ' and clear bug reports for the teams.',
      start: 'Start a conversation',
      demo: 'Watch the demo',
      basedIn: 'Based in',
      location: 'Antananarivo, MG',
      stats: {
        focus: 'Focus',
        focusValue: 'Testing & QA',
        automation: 'Automation',
        automationValue: 'Playwright',
        api: 'API',
        apiValue: 'Postman',
        base: 'Location',
        baseValue: 'Antananarivo',
      },
    },
    about: {
      label: 'About',
      title: 'Quality is in the details.',
      description:
        'A methodical eye on every feature, from the first test case to production.',
      p1Lead: 'Specialized in ',
      p1Highlight: 'software quality assurance',
      p1Tail:
        ', I build rigorous test plans, catch critical defects and automate recurring scenarios to secure every release.',
      p2: 'I write structured checklists, run functional tests and produce clear bug reports that development teams can act on immediately.',
      p3Lead: 'I’m ',
      p3Highlight: 'NAY Shaiffi',
      p3Tail:
        ', a junior QA Engineer based in Antananarivo. With a degree in computer science, I specialize in functional testing, API testing and automation with Playwright and Postman.',
      profile: 'Profile',
      rows: [
        { label: 'Role', value: 'QA Engineer' },
        { label: 'Location', value: 'Antananarivo, Madagascar' },
        { label: 'Specialties', value: 'Manual testing, API, Playwright' },
        { label: 'Education', value: 'Computer science' },
      ],
      values: {
        rigorous: {
          title: 'Rigorous testing',
          desc: 'Structured test plans, edge cases and advanced scenarios.',
        },
        automation: {
          title: 'Automation',
          desc: 'Playwright for recurring tests, Postman for API testing.',
        },
        reports: {
          title: 'Clear reports',
          desc: 'Bugs documented precisely and ready to act on.',
        },
      },
    },
    skills: {
      label: 'Skills',
      title: 'What I do best.',
      description:
        'From structured manual testing to targeted automation of the most critical scenarios.',
      manual: 'Manual testing',
      automation: 'Automation & API',
      tools: 'Tools & Tech',
      manualItems: [
        'Functional testing',
        'Authentication testing',
        'Regression testing',
        'Advanced testing (network, session)',
        'Bug reports',
        'Structured checklists',
      ],
    },
    method: {
      title: 'What I check systematically',
      lead: 'I go beyond the happy path. I look first for:',
      items: [
        'Input validation (boundaries, empty fields, special characters, date consistency).',
        'User flows and states (empty lists, filters that do nothing, pagination, back button, double clicks, expired sessions).',
        'Access rights and basic security.',
        'Responsive layout and mobile navigation.',
        'Incomplete translations and locale formats.',
        'Accessibility and SEO basics.',
      ],
      closing:
        'Every bug I report has clear reproduction steps, observed vs. expected results, severity and evidence.',
    },
    projects: {
      label: 'Projects',
      title: 'QA case studies.',
      description:
        'Three case studies on public practice applications: manual testing, API testing and automation.',
      badgeTodo: 'To be completed',
      resultBadge: 'Verified run',
      visualTodo: 'Visual to be completed',
      cards: {
        manual: {
          category: 'Manual testing',
          title: 'Practice Software Testing',
          summary:
            '8 cases executed on Practice Software Testing: 7 OK, 1 mobile display issue at 390 px — login, form, inputs and 404 page.',
        },
        api: {
          category: 'API testing',
          title: 'Restful Booker',
          summary:
            '12 requests executed on Restful Booker: 21 assertions, 0 failed in 6.2 s — authentication, booking CRUD, filters and negative cases.',
        },
        automation: {
          category: 'Automation',
          title: 'SauceDemo with Cypress',
          summary:
            '16 Cypress 14.5.4 tests executed on SauceDemo: 16 passing, 0 failing in 33 s — login, catalog and sorting, cart and checkout.',
        },
      },
    },
    experience: {
      label: 'Experience',
      title: 'Professional background.',
      description:
        'From software quality to digital project management, a path centered on how people use products.',
      current: 'Current',
      items: [
        {
          period: '2026 — Present',
          role: 'QA Engineer',
          company: 'DEVSOFT-PRO',
          location: 'Antananarivo',
          current: true,
          description:
            'Manual functional testing and automation of recurring scenarios on web applications. Writing structured checklists, detailed bug reports and tracking quality through to production.',
          tags: ['Playwright', 'Functional testing', 'API testing', 'Bug reports'],
        },
        {
          period: 'Jul. — Nov. 2025',
          role: 'Digital Project Manager',
          company: 'Ministry of Public Works',
          location: 'Anosy',
          description:
            'Designed a tool for tracking parliamentary exchanges. Smooth, accessible interfaces built with Tailwind CSS and JavaScript.',
          tags: ['Tailwind CSS', 'JavaScript', 'Project management'],
        },
        {
          period: 'Nov. 2024 — Jan. 2025',
          role: 'Web Developer Apprentice',
          company: 'Paositra Malagasy',
          location: '',
          description:
            'Built a currency conversion tool (Ariary, Euro, Dollar) with reliable business logic and a simple, user-friendly interface.',
          tags: ['Full-stack', 'JavaScript', 'Business logic'],
        },
      ],
    },
    contact: {
      label: 'Contact',
      title: 'Let’s talk about your next project.',
      description: 'A question, an opportunity or a QA need? Write to me.',
      details: 'Contact details',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      downloadCV: 'Download my resume',
      pdf: 'PDF document',
      social: 'Social',
      open: 'Open to opportunities',
      openDesc:
        'Available for freelance work and quality assurance opportunities.',
      sendTitle: 'Send me a message',
      reply: 'I usually reply within 24–48 hours.',
      sent: 'Message sent',
      sentDesc: 'Thanks for reaching out, I’ll get back to you soon.',
      error: 'Sending error',
      errorDesc: 'Something went wrong. Please try again.',
      back: 'Back to the form',
      privacy:
        'Your information is only used to respond to your message.',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      copyError: 'Copy failed',
      form: {
        name: 'Full name *',
        email: 'Email *',
        namePlaceholder: 'Your name',
        subject: 'Subject *',
        subjectPlaceholder: 'Subject of your message',
        message: 'Message *',
        messagePlaceholder: 'Describe what you need…',
        sending: 'Sending…',
        send: 'Send message',
      },
    },
    footer: {
      backToTop: 'Back to top',
      rights: 'All rights reserved.',
      legal: 'Legal notice',
      legalTitle: 'Legal notice',
      legalBody:
        'Personal website of NAY Shaiffi. Contact: shaiffinay07@gmail.com. Hosting: Vercel.',
      close: 'Close',
    },
    video: {
      aria: 'Project demo',
      title: 'Project demo',
      subtitle: 'Recorded QA scenario',
      close: 'Close',
      note: 'Note:',
      noteText:
        'demo video of a project built during my professional experience.',
    },
  },
};
