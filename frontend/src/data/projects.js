/**
 * Single source of truth for the Projects page.
 *
 * Cards render in the order listed here. Entries marked `featured` are pulled
 * out of the grid and rendered full width, stacked above it - keep this to the
 * handful of projects that actually earn the extra space.
 *
 * Every project carries the same shape so `ProjectCard` never has to special
 * case a field:
 *   cover      - `image` + `alt` photo, over the gradient/icon fallback
 *   metrics    - short stat tiles; the numbers a recruiter skims for
 *   features   - bullet highlights, most interesting first
 *   links      - action buttons, in display order; `primary` gets the filled
 *                button, so put the live demo first when there is one
 *
 * Cover photos in `@/assets/projects` are all CC0 / public domain, so the site
 * owes no attribution, but keep the provenance noted next to each one. Swap any
 * of them for a real screenshot of the project by replacing the file.
 */
export const projects = [
  {
    id: 'misinfo-agent',
    title: 'Fact-Checking Agent',
    subtitle: 'A ReAct agent vs. a single-shot RAG baseline, on 58 real claims',
    featured: true,
    status: { label: 'Live', tone: 'success' },
    cover: {
      icon: 'mdi-shield-search',
      gradient:
        'linear-gradient(135deg, #14251c 0%, #2f7a4f 55%, #9ccc65 100%)',
      // CC0 1.0 (freestocks.org, via Wikimedia Commons / Openverse) -
      // macro shot of a vintage typewriter's keys.
      image: require('@/assets/projects/misinfo-agent.jpg'),
      alt: 'Close-up of a vintage typewriter keyboard, letters worn from use',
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
      { value: '89.4%', label: 'Agent accuracy on finished investigations' },
      { value: '75.9%', label: 'Single-shot baseline accuracy' },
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
        label: 'Try the Live Demo',
        href: 'https://misinfo-agent.brendenrunion.com',
        icon: 'mdi-open-in-new',
        primary: true,
      },
      {
        label: 'View Code',
        href: 'https://github.com/bdog18/misinfo-agent',
        icon: 'mdi-github',
        primary: false,
      },
    ],
  },
  {
    id: 'semantic-wiki-search',
    title: 'Semantic Wikipedia Search',
    subtitle: 'End-to-end semantic retrieval over 4.4M Wikipedia articles',
    featured: true,
    status: { label: 'Live', tone: 'success' },
    cover: {
      icon: 'mdi-text-search',
      gradient:
        'linear-gradient(135deg, #0a1a3f 0%, #0457f1 55%, #6494ed 100%)',
      // CC0 1.0 (Pablodbds, via Wikimedia Commons / Openverse) —
      // Stuttgart City Library's interior atrium.
      image: require('@/assets/projects/semantic-wiki-search.jpg'),
      alt: "Stuttgart City Library's white geometric atrium, seen from an upper floor",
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
      { value: '0.795', label: 'MRR' },
      { value: '0.703', label: 'Top-1 accuracy' },
      { value: '0.38 → 0.79', label: 'MRR lift from reranking' },
    ],
    features: [
      'Paragraph-level embeddings served from a FAISS IVF-PQ index, with SQLite metadata written alongside it under a manifest so index and metadata cannot silently drift apart',
      'Retrieval pipeline: FAISS candidates → cosine rerank → per-article dedupe → heuristic rerank on title match and backlink authority',
      'Heuristic reranking alone lifted MRR from 0.38 to 0.79 - a larger gain than any change to the model itself',
      'Fine-tuning post-mortem found 40% of extracted paragraphs were structural noise and 66% of mined hard negatives were more relevant than the positives they were paired against',
      'Typer CLI and Pydantic config throughout, with a Dockerised Gradio app for the hosted demo',
    ],
    links: [
      {
        label: 'Try the Live Demo',
        href: 'https://semantic-wiki-search.brendenrunion.com',
        icon: 'mdi-open-in-new',
        primary: true,
      },
      {
        label: 'View Code',
        href: 'https://github.com/bdog18/semantic-wiki-search',
        icon: 'mdi-github',
        primary: false,
      },
    ],
  },
  {
    id: 'ai-color-harmonizer',
    title: 'AI Color Harmonizer',
    subtitle: 'Palette extraction, mood inference, and harmony generation',
    featured: false,
    status: { label: 'Live', tone: 'success' },
    cover: {
      icon: 'mdi-palette',
      gradient:
        'linear-gradient(135deg, #7b2ff7 0%, #f107a3 50%, #ffb703 100%)',
      // CC0 (rawpixel, via Openverse) - fanned paint-sample decks.
      image: require('@/assets/projects/ai-color-harmonizer.jpg'),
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
        label: 'Try the Live Demo',
        href: 'https://ai-color-harmonizer.brendenrunion.com',
        icon: 'mdi-open-in-new',
        primary: true,
      },
      {
        label: 'View Code',
        href: 'https://github.com/bdog18/ai-color-harmonizer',
        icon: 'mdi-github',
        primary: false,
      },
    ],
  },
  {
    id: 'glcm-xray-classifier',
    title: 'GLCM X-ray Classifier',
    subtitle: 'Texture features vs. raw pixels on COVID-19 chest X-rays',
    featured: false,
    status: { label: 'Completed', tone: 'success' },
    cover: {
      icon: 'mdi-radiology-box',
      gradient:
        'linear-gradient(135deg, #10222e 0%, #1f4f63 55%, #4a9bb5 100%)',
      // CC0 (Wikimedia Commons, via Openverse) - chest radiograph.
      image: require('@/assets/projects/glcm-xray-classifier.jpg'),
      alt: 'A chest radiograph showing both lungs',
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
    metrics: [
      { value: '96.13%', label: 'Accuracy from 36 GLCM features' },
      { value: '96.69%', label: 'Accuracy from 262,144 pixels' },
      { value: '99.99%', label: 'Fewer features' },
    ],
    features: [
      'GLCM texture extraction benchmarked head-to-head against a flattened-pixel baseline',
      'Logistic Regression, Random Forest, SVC, and k-NN tuned with GridSearchCV and 5-fold cross-validation',
      'Roboflow API preprocessing to strip annotation artifacts from 603 source images',
      'Confusion matrices, per-class metrics, and feature-importance analysis for every model',
    ],
    links: [
      {
        label: 'View Notebook',
        href: 'https://nbviewer.org/github/bdog18/glcm-xray-classifier/blob/main/main.ipynb',
        icon: 'mdi-notebook-outline',
        primary: true,
      },
      {
        label: 'View Code',
        href: 'https://github.com/bdog18/glcm-xray-classifier',
        icon: 'mdi-github',
        primary: false,
      },
    ],
  },
  {
    id: 'asl-fingerspelling-classifier',
    title: 'ASL Fingerspelling Classifier',
    subtitle: 'CNN recognition of the American Sign Language alphabet',
    featured: false,
    status: { label: 'In Progress', tone: 'warning' },
    cover: {
      icon: 'mdi-gesture',
      gradient:
        'linear-gradient(135deg, #7a1f3d 0%, #c2185b 55%, #ff8a65 100%)',
    },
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
        label: 'View Code',
        href: 'https://github.com/bdog18/asl-fingerspelling-classifier',
        icon: 'mdi-github',
        primary: true,
      },
    ],
  },
];

export default projects;
