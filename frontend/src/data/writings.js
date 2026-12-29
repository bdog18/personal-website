/**
 * Single source of truth for the Writing / Notes section.
 *
 * Mirrors `@/data/projects`: entries render in the order listed here, one
 * writeup per route (`/writing/:id`), listed on `/writing` via `WritingCard`.
 *
 * Live as of the misinfo-agent writeup - the `/writing` and `/writing/:id`
 * routes are wired up in `@/router/router.js` and linked from Drawer.vue.
 * `Writing.vue` and `WritingDetail.vue` both filter to `status: 'published'`,
 * so a `draft` entry is safe to leave half-finished
 * here - it just won't render anywhere on the live site until flipped.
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
    id: 'misinfo-agent-writeup',
    title: 'Does an Autonomous Fact-Checking Agent Earn Its Cost?',
    subtitle:
      'A ReAct agent vs. a single-shot RAG baseline, on 58 real claims with PolitiFact ground truth',
    date: '2026-08-26',
    status: 'published',
    readTime: '9 min read',
    relatedProject: 'misinfo-agent',
    summary:
      'Short answer: partially. An agent that plans its own fact-checks beats a single-shot baseline by a wide margin when it finishes - but a hard-enforced guardrail causes 19% of investigations to never reach a verdict at all, and finishing costs about 34x more either way.',
    sections: [
      {
        heading: 'The question',
        paragraphs: [
          'The interesting question about agentic autonomy isn’t "can it produce an answer" - a single search-and-answer baseline can do that too, more cheaply. It’s whether letting a model plan its own multi-step investigation - choosing what to search, following up on what it finds, deciding for itself when it has enough - produces evidence-gathering and judgment that a single-shot lookup can’t. Specifically: does the extra freedom mean the agent actually goes looking for reasons it might be wrong, or does it just converge on the first source that agrees with the claim and call it done?',
        ],
      },
      {
        heading: 'Method',
        paragraphs: [
          'Both arms get the same tools: web search, page fetch, a source-credibility lookup against a roughly 485-domain reference table, and a cheap model call that judges whether a fetched page’s text supports, refutes, or is mixed on the claim. The baseline runs exactly one search and produces one verdict. The agent runs a ReAct loop - reason, act, observe, repeat - up to a 15-step safety cap, and its only way to stop is to call a submit_verdict tool, which is itself guarded rather than a free action: it hard-rejects unless the agent has already gathered at least one piece of evidence that disconfirms, complicates, or is mixed on the claim. That guardrail exists specifically to stop the agent from stopping at the first source that agrees with the claim - and it turns out to be the main driver of the result below.',
          'Every step - the model’s reasoning, the tool call, the tool’s result - is logged to a structured trace, and the trace is what gets scored, not just the final verdict.',
        ],
      },
      {
        heading: 'Eval design',
        paragraphs: [
          '58 claims (19 true, 20 mixed, 19 false - a deliberately balanced split, not just in-range) were pulled from PolitiFact fact-checks and reviewed by hand, each with the fact-checker’s own citation trail as ground truth for what "the agent found real evidence" means. A verdict counts as correct only if it matches PolitiFact’s bucket. Whether the agent sought disconfirming evidence is tracked separately from whether it found evidence matching one of the claim’s real citation domains - the first is about behavior, the second is about whether that behavior actually located something real.',
          'One eval-specific guardrail: because these claims come from PolitiFact’s own fact-checks, a plain search for a claim’s exact wording often surfaces PolitiFact’s own conclusion directly, letting the agent cite the answer key instead of doing independent work. So for eval runs only, the search and fetch tools hard-reject domains tagged as fact-checkers in the credibility table. More on why that doesn’t fully close the leak below.',
        ],
      },
      {
        heading: 'Results',
        paragraphs: [
          'On raw accuracy the agent loses to the baseline, 72.4% (42/58) to 75.9% (44/58). That’s the wrong headline: 19% of agent investigations never reached a verdict at all, and a missing verdict scores as automatically wrong. Restricted to the 47 investigations that actually finished, the agent hits 89.4% accuracy against the baseline’s 75.9% - a real quality edge. The cost gap is not close either way: the agent averages about 11.6 steps and roughly 133,000 tokens per claim versus the baseline’s fixed 2 steps and roughly 3,000 tokens, putting the agent at about $0.30 per claim against the baseline’s $0.009 - a 34x multiple. The agent also sought disconfirming evidence on 82.8% of claims, against 0% for the baseline, which never gathers evidence at all.',
          'The raw number makes the agent look like it lost. It didn’t - it finished less often. Every claim the agent actually completed an investigation for, it judged better than the baseline did, by a wide margin. The honest framing isn’t "the agent is better" or "the agent is worse," it’s: better judgment when it finishes, and it doesn’t reliably finish.',
        ],
      },
      {
        heading: 'Why investigations don’t finish',
        paragraphs: [
          'The stuck rate - hitting the 15-step cap with no verdict - splits by ground truth in a way that isn’t noise: true claims 26.3% (5/19), mixed 15.0% (3/20), false 15.8% (3/19). That skew is the guardrail doing exactly what it says, applied to a case it can’t handle: for a claim that’s actually true, there may be no legitimate disconfirming evidence in existence. The agent can’t satisfy a rule that requires finding something that isn’t there, so it keeps searching, keeps getting rejected, and burns its whole step budget.',
          'One real trace makes this concrete. A claim that Florida is the only state kicking children off their affordable health coverage is true. Step 1, a search immediately surfaces a PolitiFact Florida piece republished under an NPR affiliate’s domain - not tagged as a fact-checker in the credibility table - which the agent fetches and treats as an independent source. It goes on to independently corroborate the claim via Georgetown’s Center for Children & Families and a Florida-focused health-policy nonprofit. At step 7 it tries fetching politifact.com directly and gets rejected as an excluded domain - the intended guardrail working correctly. At step 12, with three independent corroborating sources in hand, it tries to submit a "true" verdict and gets rejected again: it must gather disconfirming evidence first. Step 13’s reasoning is, in effect, a search for a conservative-leaning source that might challenge the claim. No such source exists to find, because the claim is true. Two steps later, it hits the cap. Verdict: none. Scored as wrong.',
          'This is reported as a limitation of hard-enforced guardrails, not fixed and rerun. A soft version - a strong prompt instruction instead of a hard rejection - would very likely have let the agent submit "true" here with its three corroborating sources. It would also plausibly let the agent stop at the first agreeable source on claims where disconfirming evidence does exist, which is the exact failure mode the guardrail was built to prevent. That tradeoff wasn’t run as a second experiment - a deliberate scope call for a portfolio project, flagged here rather than left implicit.',
          'Of the 5 completed-but-wrong agent verdicts, 1 was a reasoning failure (found the right evidence, still concluded wrong) and 4 were search failures (never found a source matching the claim’s real citation domains). The baseline’s 14 wrong claims are all search failures by construction - it never runs an evidence-gathering step at all, so this isn’t a finding about the baseline’s reasoning, just the metric’s mechanical floor for an arm with nothing to attribute.',
        ],
      },
      {
        heading: 'Limitations',
        paragraphs: [
          'The syndication leak: domain-blocking known fact-checker sites closes the direct route to the answer key but not all of it, as the trace above shows directly - PolitiFact content republished verbatim under a partner outlet’s own domain isn’t tagged as a fact-checker source, so it passes the filter untouched. This is a structural limit of using a public fact-checking database as ground truth for a search-equipped agent, not a bug with a fix - new syndication partners can’t be enumerated in advance, and chasing an ever-expanding blocklist wasn’t worth doing for a fixed 58-claim eval set.',
          'The credibility table’s provenance: the roughly 485-domain credibility and bias table wasn’t independently curated, despite that being the original plan specifically to avoid this. It was compiled from two publicly available rating sources and parsed into this project’s schema with LLM help. The ratings reflect those two organizations’ methodologies, not independent editorial judgment - worth knowing before treating any specific domain’s rating as authoritative.',
          'A methodology note worth keeping, not just a bug fix: during development, one tool call returned a JSON boolean instead of the string "false" for a verdict field - a type mismatch that would have silently zeroed every accuracy score downstream if it had shipped. It was only caught by checking real API output directly; the mocked test suite couldn’t have caught it, because the mock never had a reason to return anything but exactly what the test expected. It’s the concrete reason this project treated a real end-to-end run against live APIs, not a green test suite, as the actual bar for "done" at every phase.',
        ],
      },
      {
        heading: 'So, does autonomy earn its cost here?',
        paragraphs: [
          'Not a clean win. When the agent finishes an investigation, its judgment is substantially better than a single search-and-answer baseline’s - 89.4% against 75.9% is a real gap, not noise. But "when it finishes" is doing a lot of work in that sentence: a mechanistically understood 19% of the time, it doesn’t, for a reason specific to how one of its own guardrails interacts with claims that are actually true. And the cost gap - roughly 34x in tokens, unconditionally, whether the investigation completes or not - holds regardless of how the accuracy question shakes out. The honest summary is that autonomy buys better reasoning conditional on completing, at a real and constant cost, with a specific, fixable-but-unfixed failure mode governing whether it completes at all.',
        ],
      },
      {
        heading: 'What I’d do differently',
        paragraphs: [
          'The guardrail-starvation problem has an obvious next experiment: replace the hard rejection in submit_verdict with a soft version - instruct the agent strongly to seek disconfirming evidence, but let it submit anyway after a certain number of failed attempts, with that fact logged and scored separately. That would separate "the agent tried and genuinely couldn’t find disconfirming evidence" from "the agent gave up too early," which the current binary reject-or-allow guardrail can’t distinguish. It wasn’t run here - the 15-step cap and hard guardrail were treated as fixed for this eval so the 58-claim run stayed a single, comparable experiment rather than turning into a second study. That’s the natural follow-up if this project continues past the portfolio version.',
        ],
      },
    ],
  },
  {
    id: 'semantic-search-postmortem',
    title: 'Why My Fine-Tuned Search Model Didn’t Beat the Off-the-Shelf One',
    subtitle:
      'Two thirds of my training examples were backwards. Fixing them still wasn’t enough.',
    date: '2026-12-29',
    status: 'published',
    readTime: '5 min read',
    relatedProject: 'semantic-wiki-search',
    summary:
      'I fine-tuned a search model on Wikipedia and expected it to beat the general-purpose one it started from. It didn’t. The reasons were in the training data and the way I was measuring progress, and the biggest improvement came from somewhere else entirely.',
    sections: [
      {
        heading: 'The setup',
        paragraphs: [
          'I built a search engine over English Wikipedia: 4.4 million articles, split into 42 million paragraphs, each turned into a vector so that a question can be matched to text by meaning instead of by keywords. The vectors came from all-MiniLM-L6-v2, a small, free, off-the-shelf model.',
          'Then I fine-tuned that model on Wikipedia itself. I expected the result to win. The original is a general-purpose model, and mine would be trained on the same articles it had to search.',
          'To compare them I used 155 hand-labeled queries, each with a list of the articles that count as correct. The main score is mean reciprocal rank, or MRR: 1.0 means a correct article always comes first, 0.5 is what you get if it always comes second.',
        ],
      },
      {
        heading: 'The result',
        paragraphs: [
          'Fine-tuning didn’t help. On search alone, the off-the-shelf model scored 0.377 and the fine-tuned model 0.375, which is a tie. With the full pipeline, including the reranking step described below, the off-the-shelf model scored 0.795 and the fine-tuned one 0.744. With only 155 queries, a gap smaller than about 0.06 could be chance, so I can’t claim the fine-tuned model is worse from those numbers. What I can say is that I found no improvement.',
          'A second test was clearer. I scored the model at several points during training, on a smaller and easier search task. Before any training it scored 0.975. After 400 steps it was at 0.945, and after 8,000 steps it was at 0.912. No checkpoint beat the model I started with.',
        ],
      },
      {
        heading: 'Ruling out ordinary bugs',
        paragraphs: [
          'Those are the final numbers. The early ones were far worse, and it took several fixes to get to a fair comparison.',
          'The first fine-tuned model collapsed and returned incoherent results, because the loss function I had picked could never be satisfied by this kind of model. My evaluation also had a bug: it encoded every query with the original model, even when searching the fine-tuned model’s index. With both of those fixed, fine-tuning scored 0.01 against 0.29 for the original. One cause was that training examples from the same article sat next to each other, and the new loss function treated them as wrong answers for one another. I shuffled the data.',
          'Each of these was a real bug. None of them was the whole problem.',
        ],
      },
      {
        heading: 'The training data was backwards',
        paragraphs: [
          'Each training example has three parts: a starting text, a passage that should match it, and a passage that shouldn’t. The third one matters most when it is hard, meaning similar to the right answer but wrong. I found hard ones by taking the starting text’s ten nearest neighbors and dropping any from the same article or a linked one.',
          'In a collection of 42 million paragraphs, the ten nearest neighbors are usually good answers. For the article on Basel SBB railway station, one of my "wrong" passages began "Basel SBB railway station was originally known as the Centralbahnhof."',
          'I measured 3,000 examples. In 66% of them, the passage marked wrong was more similar to the starting text than the passage marked right. Those examples were teaching the model to push good answers down. Choosing passages ranked 1,000th to 2,000th instead of the top ten cut that to 38%.',
          'The text had its own problem. About 40% of the "paragraphs" were not paragraphs at all, mostly leftover section headings and repeated article titles. "History." appeared 8,613 times in a sample of about 199,000 articles. These fragments could win a search: asking for the history of the Roman Empire returned a result that said only "History of the Roman Empire."',
        ],
      },
      {
        heading: 'The score that hid it',
        paragraphs: [
          'During training I was watching the wrong number. I tracked how often the model ranked the right passage above the wrong one, using examples set aside from the same data. In one long run that score climbed from 0.69 to 0.89 while the real search score fell to 0.16.',
          'The test examples had the same flaw as the training examples, so a model that learned the flaw well scored well. I replaced that check with one that runs real queries against a sample of the collection.',
        ],
      },
      {
        heading: 'Why it still didn’t win',
        paragraphs: [
          'The scores in the results section come after all of these fixes. Fine-tuning no longer wrecked the search results, but it still didn’t improve them. I see two likely reasons.',
          'The first is that I trained for a different task than the one I tested. Training taught the model to match a title to paragraphs from that same article. The test asks a question and expects a set of related articles, about four on average. The links between articles would have been a better guide: 96.5% of the related articles in my test set can be reached through the main article’s links. I had that data and used it only to filter out bad examples.',
          'The second is that the off-the-shelf model was already trained for search, on about a billion text pairs. That is a hard starting point to improve on with examples generated by simple rules from one source.',
        ],
      },
      {
        heading: 'What did work',
        paragraphs: [
          'The biggest gain came from a few simple rules applied after the search. The system takes the closest matches, keeps the best paragraph from each article, then moves an article up if its title matches the query or if many other articles link to it. That took MRR from 0.38 to 0.795 with no training at all, a larger gain than any change I made to the model.',
          'One caution: I didn’t record how I chose the weights for those rules, and I haven’t tested them on a separate set of queries. If they happen to suit these 155, then 0.795 is a little optimistic.',
        ],
      },
      {
        heading: 'What I’d do differently',
        paragraphs: [
          'I would start with more test queries. With 155, I can’t detect an improvement smaller than about 0.06, so a modest gain from fine-tuning could have been there and I would not have been able to see it.',
          'I would also go back to building a custom transformer. I wrote a first version for this project and set it aside when fine-tuning fell short. I still want to know whether a model designed for this one task can beat an off-the-shelf one, and with a larger test set I could trust the answer.',
        ],
      },
    ],
  },
];

export default writings;
