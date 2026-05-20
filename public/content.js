/* ===========================================================================
   YOUR SITE CONTENT — edit everything here.
   This is the only file you need to touch to personalize the whole site.
   Anything marked TODO is a placeholder you should replace.
   =========================================================================== */

window.SITE_CONTENT = {
  // ---- Identity -----------------------------------------------------------
  name: 'Rensy Lomboy',
  role: 'Automation & Solutions Engineer',
  // Short punchy lines shown one-by-one with a typing effect under your name:
  taglines: [
    'I turn manual, repetitive work into reliable automated systems.',
    'APIs, integrations, and workflows that just run.',
    'Less busywork. More outcomes.',
  ],
  location: 'TODO: Your City, Country', // e.g. "Manila, Philippines"

  // ---- Contact & links ----------------------------------------------------
  // Set any link to "" (empty string) to hide its button.
  email: 'TODO: you@example.com',
  links: {
    github: 'https://github.com/TODO-your-username',
    linkedin: 'https://www.linkedin.com/in/TODO-your-handle',
    resume: '', // e.g. "/resume.pdf" (drop the file in /public) or a Drive link
    website: '', // optional secondary link
  },

  // ---- About --------------------------------------------------------------
  about: [
    "TODO: Write 2–3 short paragraphs about who you are and what you do. " +
      "Example: I'm an automation and solutions engineer who designs and ships " +
      "integrations between the tools businesses already use — eliminating " +
      "manual data entry, syncing systems in real time, and building dashboards " +
      "that surface the metrics that matter.",
    'TODO: A second paragraph about your approach, what you care about, or the ' +
      'kinds of problems you love solving.',
  ],

  // ---- Skills & tools -----------------------------------------------------
  // Group your skills however you like. Add/remove categories and items freely.
  skills: [
    {
      category: 'Automation & iPaaS',
      items: ['Zapier', 'Make (Integromat)', 'n8n', 'Power Automate', 'Workato'],
    },
    {
      category: 'Languages',
      items: ['Python', 'JavaScript / TypeScript', 'SQL', 'Bash'],
    },
    {
      category: 'Integrations & APIs',
      items: ['REST', 'GraphQL', 'Webhooks', 'OAuth 2.0', 'Postman'],
    },
    {
      category: 'Platforms & Data',
      items: ['AWS', 'Google Cloud', 'Airtable', 'PostgreSQL', 'Docker'],
    },
  ],

  // ---- Projects / case studies -------------------------------------------
  // Add as many as you like. "link" is optional (set to "" to hide it).
  projects: [
    {
      name: 'TODO: Order-to-Cash Automation',
      description:
        'TODO: One or two sentences on the problem, what you built, and the ' +
        'impact (e.g. "cut invoice processing time by 80%").',
      tags: ['Python', 'REST APIs', 'Webhooks'],
      link: '',
    },
    {
      name: 'TODO: CRM ↔ Billing Sync',
      description:
        'TODO: Describe a two-way integration you built and the result it drove.',
      tags: ['Make', 'OAuth', 'PostgreSQL'],
      link: '',
    },
    {
      name: 'TODO: Self-Service Reporting Pipeline',
      description:
        'TODO: Describe a data pipeline / dashboard project and its outcome.',
      tags: ['SQL', 'n8n', 'Airtable'],
      link: '',
    },
  ],

  // ---- Experience ---------------------------------------------------------
  experience: [
    {
      role: 'TODO: Solutions Engineer',
      company: 'TODO: Company Name',
      period: 'TODO: 2023 — Present',
      points: [
        'TODO: A concrete accomplishment with a number or outcome.',
        'TODO: Another responsibility or win.',
      ],
    },
    {
      role: 'TODO: Automation Engineer',
      company: 'TODO: Previous Company',
      period: 'TODO: 2021 — 2023',
      points: [
        'TODO: What you owned and the impact you had.',
      ],
    },
  ],

  // ---- Footer -------------------------------------------------------------
  footerNote: 'Built with Node + Express. Deployed on Railway.',
};
