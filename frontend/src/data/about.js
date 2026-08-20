/**
 * Single source of truth for the About page.
 *
 * The page is the site's landing route (`/` redirects to `/about`), so it has
 * to work as an introduction *and* as a hub - every block below either says
 * something specific about the work or points at somewhere else to go.
 *
 * Keep claims here traceable to `@/data/resume` or `@/data/projects`. If a
 * number appears on this page it should appear on one of those too.
 */
export const about = {
  hero: {
    name: 'Brenden Runion',
    role: 'Full Stack Engineer & Data Scientist',
    location: 'Denver, Colorado',
    tagline:
      'I build the pipelines that move healthcare data, the models that make sense of it, and the applications people actually use to act on it.',
    // `to` routes internally; `href` opens externally. `primary` gets the
    // filled button, so keep exactly one.
    links: [
      {
        label: 'See My Projects',
        to: '/projects',
        icon: 'mdi-rocket-launch-outline',
        primary: true,
      },
      { label: 'Resume', to: '/resume', icon: 'mdi-file-document-outline' },
      {
        label: 'GitHub',
        href: 'https://github.com/bdog18',
        icon: 'mdi-github',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/brenden-runion',
        icon: 'mdi-linkedin',
      },
    ],
  },

  // Short stat tiles, mirroring the ones on the project cards.
  facts: [
    {
      value: '5 yrs',
      label: 'Building Wyoming’s statewide behavioral health platform',
    },
    { value: '4.0', label: 'GPA, M.S. Data Science - University of Denver' },
    { value: '2', label: 'Bachelor’s degrees: Statistics and Sociology' },
    { value: '4.4M', label: 'Wikipedia articles indexed in a side project' },
  ],

  intro: [
    'I’m a full stack engineer and data scientist in Denver. For the past five years I’ve worked at Gannett Peak Technical Services on Wyoming’s statewide behavioral health management system - the platform the state runs its Medicaid behavioral health programs on. I build the C# services and SQL Server schemas underneath it and the Python analyses on top of it, the ones program managers use to compare providers and justify multi-year funding decisions.',
    'That range is most of what I like about the job. The same problem is usually a schema question, a data quality question, and a communication question at once, and it isn’t finished until all three are. A claims ingestion pipeline is only useful if the numbers coming out of it survive an audit, and only valuable if someone who has never opened a SQL client can read the report and act on it.',
    'I finished an M.S. in Data Science at the University of Denver in 2025 with a 4.0, on top of dual bachelor’s degrees in Statistics and Sociology from the University of Wyoming. The sociology half gets underrated. It’s where I learned to ask who produced a dataset and what got left out of it before modeling anything - a habit that has caught more real problems in healthcare data than any modeling technique has.',
    'Outside of work I build things end to end and write up what failed alongside what worked. The clearest example is my semantic search engine over 4.4 million Wikipedia articles: the headline finding is that a carefully measured fine-tune lost to the off-the-shelf baseline, and the genuinely useful work was instrumenting why.',
  ],

  focusAreas: [
    {
      icon: 'mdi-brain',
      title: 'Machine Learning & Data Science',
      description:
        'Supervised models, NLP and embedding-based retrieval, and evaluation I actually trust - cross-validation, ablations, and error analysis rather than one headline metric.',
      technologies: [
        'Python',
        'scikit-learn',
        'TensorFlow',
        'XGBoost',
        'SentenceTransformers',
        'FAISS',
        'Pandas',
      ],
    },
    {
      icon: 'mdi-database-cog',
      title: 'Data Engineering',
      description:
        'HIPAA-compliant ingestion pipelines, schema design that holds up across multiple programs, and query tuning on datasets large enough that the indexing strategy decides whether a report finishes at all.',
      technologies: [
        'SQL',
        'C#',
        'PySpark',
        'ETL Pipelines',
        'SQL Server',
        'PostgreSQL',
        'Databricks',
      ],
    },
    {
      icon: 'mdi-application-brackets-outline',
      title: 'Full Stack Engineering',
      description:
        'Web applications wired to those pipelines end to end, from the schema through the API to the interface. This site included - Vue 3 and Vuetify on a Flask backend.',
      technologies: [
        '.NET',
        'Vue.js',
        'JavaScript',
        'REST APIs',
        'Docker',
        'Git',
        'Linux',
      ],
    },
  ],

  currently: [
    'Extending Wyoming’s behavioral health platform at Gannett Peak Technical Services - claims integration, analytics views, and the reporting state program managers depend on.',
    'Shipping side projects end to end, most recently a semantic retrieval stack built from the raw Wikipedia dump up.',
    'Learning Spanish, slowly and stubbornly.',
  ],

  contact: {
    prompt: 'Hiring, collaborating, or just want to talk shop?',
    email: 'brendenrunion@gmail.com',
  },
};

export default about;
