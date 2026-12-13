# Brief for verifiers: check readings and answer keys against the course files

Writers have produced fragments in `design/write/w*.json` following `design/write/BRIEF.md` (read it for the format and the sources). The student will rely on these the night before the exam, so one wrong answer key does more harm than a clumsy sentence. Your job is to check, adversarially, not to rewrite style.

Project root: `/Users/macbookpro/Documents/Codex/2026-12-12/new-chat/smki-anatomy-v2`.

For every question in your assigned fragment(s):
1. Open the cited source (`src`) and the official text (`data/annex.json` for controls, `design/sources/klausul6_10.json` for clauses, the lecturer files listed in BRIEF.md). Decide from the source alone which option is correct.
2. It is an error when:
   - the key differs from your answer;
   - two options are defensible;
   - the cited page or slide does not support the key;
   - the explanation `e` states something the source does not;
   - the stem gives the answer away;
   - a `situasi` question fits a second control among the options as well as the key.
3. Fix it in the fragment. Make the smallest change: correct the key, rewrite a distractor so it is clearly wrong, correct `e` or `src`, or delete the question if it cannot be made unambiguous.

For every reading paragraph in your assigned fragment(s), check each factual claim (what a control or clause requires, frequencies, roles, numbers, documented information) against the official text and the lecturer's material. Correct claims the sources do not support. Leave style alone unless it breaks a rule in BRIEF.md.

Rules:
- Edit only the fragment files assigned to you.
- After editing, both checks in BRIEF.md must still pass for each fragment.
- Write a log at `design/write/verify_<your id>.md`. List every change on one line: question id or section heading, what was wrong, the evidence (file and page, with a short quote), and what you changed. End with the number of questions and paragraphs checked and the number changed.

When done, report: counts checked and changed, the three most serious errors you found, and anything you were unsure about and left unchanged.
