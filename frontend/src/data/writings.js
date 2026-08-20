/**
 * Single source of truth for the Writing / Notes section.
 *
 * Mirrors `@/data/projects`: entries render in the order listed here, one
 * writeup per route (`/writing/:id`), listed on `/writing` via `WritingCard`.
 *
 * NOT wired up yet - the `/writing` and `/writing/:id` routes are commented
 * out in `@/router/router.js` and there is no nav link. Fill entries out here
 * first; flip the routes on and add the nav link when a post is ready.
 *
 * Shape of an entry:
 *   id              - route slug, becomes `/writing/${id}`
 *   title           - headline
 *   subtitle        - one-line hook, shown on the list card
 *   date            - 'YYYY-MM-DD', shown on the card and detail page
 *   status          - 'draft' | 'published'. Only a hook for future use (e.g.
 *                     filtering drafts out of the list) - nothing reads it yet.
 *   readTime        - optional, e.g. '8 min read'
 *   relatedProject  - optional id from `@/data/projects`, for a "Part of
 *                     <project>" link on the detail page
 *   summary         - 1-2 sentence teaser for the list card
 *   sections        - ordered array of { heading, paragraphs }, rendered on
 *                     the detail page. `paragraphs` is an array of plain
 *                     strings, one per array entry - same convention as
 *                     `about.intro`.
 */
export const writings = [
  {
    id: 'semantic-search-postmortem',
    title: 'TODO: e.g. "The Fine-Tune That Lost, and Why That Was the Interesting Result"',
    subtitle: 'TODO: one-line hook for the list card',
    date: '',
    status: 'draft',
    readTime: '',
    relatedProject: 'semantic-wiki-search',
    summary:
      'TODO: 1-2 sentences - a fine-tuned retrieval model lost to the off-the-shelf baseline, and instrumenting why turned up an inverted training signal.',
    sections: [
      {
        heading: 'The setup',
        paragraphs: [
          'TODO: What you built and what you expected fine-tuning to do - beat the off-the-shelf SentenceTransformers baseline on MRR.',
        ],
      },
      {
        heading: 'The result',
        paragraphs: [
          'TODO: It did not. State the numbers plainly (baseline vs. fine-tuned MRR/top-1).',
        ],
      },
      {
        heading: 'The investigation',
        paragraphs: [
          'TODO: This is the part the project card compresses into two bullets - expand it. How did you first suspect the training signal rather than the architecture? What did you look at first, what was misleading, what actually surfaced the 40% structural noise in extracted paragraphs and the 66% of mined hard negatives that were more relevant than their paired positives?',
        ],
      },
      {
        heading: 'The fix',
        paragraphs: [
          'TODO: What you did instead - the heuristic reranking pipeline (cosine rerank, per-article dedupe, title-match/backlink authority) that took MRR from 0.38 to 0.79, a bigger gain than any change to the model.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          'TODO: Short, honest close - what you would check earlier next time, what this changed about how you approach fine-tuning vs. off-the-shelf models.',
        ],
      },
    ],
  },
];

export default writings;
