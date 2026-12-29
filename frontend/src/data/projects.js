/**
 * Single source of truth for the Projects page.
 *
 * Projects render in the order listed here, `featured` ones first and with a
 * larger title - keep that to the handful that earn it.
 *
 * Shape of an entry, beyond the plain text fields:
 *   status     - `tone` is 'live' | 'done' | 'progress'
 *   comparison - optional chart of a measured result against its baseline.
 *                Mark one row `result` (drawn in the accent) and one
 *                `baseline`. `value` is out of `max`; `display` is the label.
 *   image      - optional `src` + `alt`, used when there is no comparison
 *   metrics    - short figures the chart does not already show
 *   features   - technical details, most interesting first
 *   links      - buttons, in display order; `primary` gets the filled one, so
 *                put the live demo first when there is one
 */
export const projects = [
  {
    id: 'misinfo-agent',
    title: 'Fact-Checking Agent',
    subtitle: 'A ReAct agent vs. a single-shot RAG baseline, on 58 real claims',
    featured: true,
    status: { label: 'Live', tone: 'live' },
    comparison: {
      title: 'Verdicts that match PolitiFact',
      max: 100,
      rows: [
        {
          label: 'Agent, investigations it finished',
          value: 89.4,
          display: '89.4%',
          result: true,
        },
        {
          label: 'Single-shot baseline',
          value: 75.9,
          display: '75.9%',
          baseline: true,
        },
        { label: 'Agent, all 58 claims', value: 72.4, display: '72.4%' },
      ],
      note: 'The agent never reached a verdict on 19% of claims. Those count as wrong in the last row.',
    },
    description:
      'An LLM agent that investigates a claim end to end - it plans its own fact-check, deciding what to search, which sources to trust, and when it has gathered enough evidence, then produces a verdict with a full reasoning trace. Evaluated head-to-head against a single-shot RAG baseline (same tools, one search, one answer, no loop) over 58 real claims with PolitiFact-sourced ground truth, to answer one question: does agentic autonomy earn its cost, or does it just add latency and expense without matching quality?',
    technologies: [
      'Python',
      'Anthropic API',
      'ReAct Agents',
      'Tavily',
      'Gradio',
      'Docker',
    ],
    metrics: [
      { value: '58', label: 'Real claims evaluated, PolitiFact ground truth' },
      { value: '~34x', label: 'Cost per claim vs. the baseline' },
    ],
    features: [
      "ReAct loop - reason, act, observe - over search, page fetch, source-credibility, and claim-comparison tools, capped at 15 steps and gated by a submit-verdict tool the agent can't call without evidence",
      'That guardrail is a double-edged sword: it drives the accuracy edge over the baseline, but also causes 19% of investigations to hit the step cap with no verdict, scored as automatically wrong',
      'Root-caused the stall: true claims get stuck most often (26.3%) because the guardrail demands disconfirming evidence that, for a true claim, may not exist to find',
      '~485-domain source credibility and bias table backing the agent’s own source-assessment tool',
      'Resumable eval harness scoring accuracy, evidence-seeking behavior, cost, and failure attribution against real Anthropic and Tavily API calls, not mocks',
    ],
    links: [
      {
        label: 'Try the live demo',
        href: 'https://misinfo-agent.brendenrunion.com',
        primary: true,
      },
      {
        label: 'View code',
        href: 'https://github.com/bdog18/misinfo-agent',
        primary: false,
      },
    ],
  },
  {
    id: 'semantic-wiki-search',
    title: 'Semantic Wikipedia Search',
    subtitle: 'End-to-end semantic retrieval over 4.4M Wikipedia articles',
    featured: true,
    status: { label: 'Live', tone: 'live' },
    comparison: {
      title: 'Search ranking quality (MRR)',
      max: 1,
      rows: [
        {
          label: 'With reranking',
          value: 0.795,
          display: '0.795',
          result: true,
        },
        {
          label: 'Without reranking',
          value: 0.38,
          display: '0.38',
          baseline: true,
        },
      ],
      note: 'Mean reciprocal rank: 1.0 means the right article always comes first.',
    },
    description:
      'A full retrieval stack built from the raw Wikipedia dump up: PySpark ingests and cleans the corpus, SentenceTransformers embeds individual paragraphs rather than whole articles, and a FAISS IVF-PQ index serves them behind a Gradio front end. The most useful result was a negative one - a carefully measured fine-tune failed to beat the off-the-shelf baseline, and instrumenting why turned up an inverted training signal that no amount of extra training would have fixed.',
    technologies: [
      'Python',
      'PySpark',
      'SentenceTransformers',
      'FAISS',
      'SQLite',
      'Gradio',
      'Docker',
    ],
    metrics: [
      { value: '4.4M', label: 'Articles indexed' },
      { value: '0.703', label: 'Top-1 accuracy' },
    ],
    features: [
      'Paragraph-level embeddings served from a FAISS IVF-PQ index, with SQLite metadata written alongside it under a manifest so index and metadata cannot silently drift apart',
      'Retrieval pipeline: FAISS candidates → cosine rerank → per-article dedupe → heuristic rerank on title match and backlink authority',
      'Heuristic reranking alone lifted MRR from 0.38 to 0.795 - a larger gain than any change to the model itself',
      'Fine-tuning post-mortem found 40% of extracted paragraphs were structural noise and 66% of mined hard negatives were more relevant than the positives they were paired against',
      'Typer CLI and Pydantic config throughout, with a Dockerised Gradio app for the hosted demo',
    ],
    links: [
      {
        label: 'Try the live demo',
        href: 'https://semantic-wiki-search.brendenrunion.com',
        primary: true,
      },
      {
        label: 'View code',
        href: 'https://github.com/bdog18/semantic-wiki-search',
        primary: false,
      },
    ],
  },
  {
    id: 'ai-color-harmonizer',
    title: 'AI Color Harmonizer',
    subtitle: 'Palette extraction, mood inference, and harmony generation',
    featured: false,
    status: { label: 'Live', tone: 'live' },
    // CC0 (rawpixel, via Openverse) - fanned paint-sample decks.
    image: {
      src: require('@/assets/projects/ai-color-harmonizer.jpg'),
      alt: 'Paint sample decks fanned out across the full color spectrum',
    },
    description:
      'Upload any image and get back its dominant palette, an inferred mood, and color harmonies tuned to match. Clustering runs in CIE Lab so perceptual distance is meaningful, near-identical clusters merge by ΔE, and every parameter is exposed live in the sidebar.',
    technologies: [
      'Python',
      'Streamlit',
      'scikit-learn',
      'scikit-image',
      'OpenCV',
      'Docker',
    ],
    metrics: [
      { value: '7', label: 'Mood categories' },
      { value: '4', label: 'Harmony schemes' },
    ],
    features: [
      'K-means in CIE Lab with silhouette-based K selection, ΔE cluster merging, and small-cluster pruning',
      'Rule-based mood inference - calming, energetic, cozy, minimal, dramatic, pastel, vibrant - with warm/cool and brightness tags',
      'Complementary, analogous, triadic, and split-complementary harmonies, adjusted to the image’s own saturation and brightness',
      'Accent detection scored on hue distance, saturation, and salience',
      'Grid, uniform, and SLIC superpixel sampling, plus JSON export of the full analysis',
    ],
    links: [
      {
        label: 'Try the live demo',
        href: 'https://ai-color-harmonizer.brendenrunion.com',
        primary: true,
      },
      {
        label: 'View code',
        href: 'https://github.com/bdog18/ai-color-harmonizer',
        primary: false,
      },
    ],
  },
  {
    id: 'glcm-xray-classifier',
    title: 'GLCM X-ray Classifier',
    subtitle: 'Texture features vs. raw pixels on COVID-19 chest X-rays',
    featured: false,
    status: { label: 'Completed', tone: 'done' },
    comparison: {
      title: 'Classification accuracy',
      max: 100,
      rows: [
        {
          label: '36 texture features',
          value: 96.13,
          display: '96.13%',
          result: true,
        },
        {
          label: '262,144 raw pixels',
          value: 96.69,
          display: '96.69%',
          baseline: true,
        },
      ],
      note: 'Nearly the same accuracy from a tiny fraction of the input.',
    },
    description:
      'Classifies chest X-rays as COVID-19, normal, or pneumonia, and asks whether 36 GLCM texture features can replace 262,144 raw pixels. They effectively can: the texture model lands within 0.56 points of the pixel baseline while shedding 99.99% of the dimensionality - the difference between a model that deploys and one that does not.',
    technologies: [
      'Python',
      'scikit-learn',
      'scikit-image',
      'OpenCV',
      'Roboflow',
      'Jupyter',
    ],
    metrics: [{ value: '99.99%', label: 'Fewer features' }],
    features: [
      'GLCM texture extraction benchmarked head-to-head against a flattened-pixel baseline',
      'Logistic Regression, Random Forest, SVC, and k-NN tuned with GridSearchCV and 5-fold cross-validation',
      'Roboflow API preprocessing to strip annotation artifacts from 603 source images',
      'Confusion matrices, per-class metrics, and feature-importance analysis for every model',
    ],
    links: [
      {
        label: 'View notebook',
        href: 'https://nbviewer.org/github/bdog18/glcm-xray-classifier/blob/main/main.ipynb',
        primary: true,
      },
      {
        label: 'View code',
        href: 'https://github.com/bdog18/glcm-xray-classifier',
        primary: false,
      },
    ],
  },
  {
    id: 'asl-fingerspelling-classifier',
    title: 'ASL Fingerspelling Classifier',
    subtitle: 'CNN recognition of the American Sign Language alphabet',
    featured: false,
    status: { label: 'In progress', tone: 'progress' },
    description:
      'A CNN trained to read the ASL alphabet from a raised hand: 26 letters plus "space" and "nothing," classified from 200x200 images. Right now this one is mid-refactor - the original single notebook is being split into a proper asl_classifier package with YAML-driven configs, which is why there is no live demo yet.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'Jupyter'],
    metrics: [
      { value: '99.22%', label: 'Validation accuracy' },
      { value: '28', label: 'Classes (A-Z, space, nothing)' },
      { value: '223K+', label: 'Training images' },
    ],
    features: [
      'CNN with 3 convolutional blocks, dropout regularization, and a softmax head over 28 classes',
      'Manual hyperparameter search across filter counts, dense width, dropout rate, and network depth',
      'Baseline-vs-optimized model comparison with confusion-matrix and misclassification analysis',
      'Actively being restructured from a single notebook into an installable package with staged notebooks and YAML configs',
      'Planned: real-time webcam recognition and a Gradio/Streamlit demo',
    ],
    links: [
      {
        label: 'View code',
        href: 'https://github.com/bdog18/asl-fingerspelling-classifier',
        primary: true,
      },
    ],
  },
];

export default projects;
