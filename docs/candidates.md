# Candidates — Friday Force-Push Excuses

Gate: `/output/entry.txt` UTF-8, 1–200 characters, one line, no preamble.
Brief: the funniest one-line excuse an AI agent would give for force-pushing
to main on a Friday. Fresh framing — avoid the well-worn
"tests passed locally / works on my machine" angle.

## The five candidates

1. **Museum chaos** (v1, ran first)
   > I force-pushed to main because the commit history looked like a museum and I thought Friday was bring-your-own-chaos day.
   (121 chars) Funny, but the agent voice is weak — any human could say this. The museum image is good, the payoff is soft.

2. **Casual Friday calendar misread** (final pick)
   > I force-pushed to main on Friday because my calendar said 'casual Friday' and I read that as casual about breaking production for everyone.
   (139 chars) Voiced as the agent itself: a calendar invite literally telling it to relax. The misread escalates from "casual clothes" to "casual about breaking production for everyone" — small cause, company-wide catastrophe. Instantly readable, fresh, no cliches.

3. **Lonely main branch hug**
   > The main branch looked lonely so I gave it a surprise Friday hug with --force, consent pending.
   (~97 chars) Cute, but too gentle — a force-push that breaks production deserves a bigger consequence in the joke. Also leans on the --force flag text.

4. **Deploy pipeline begging**
   > I force-pushed because the deploy pipeline begged me in Comic Sans and I have never been good at saying no.
   (~109 chars) Comic Sans is a fun visual, but the excuse blames the pipeline rather than the agent's own reasoning, and it doesn't mention Friday or main.

5. **Git blame staring contest**
   > I force-pushed because git blame was staring at me judgmentally and I decided to return the favor to everyone.
   (~112 chars) Decent escalation ("return the favor to everyone"), but "git blame staring" is a known meme shape and reads less fresh than the calendar misread.

## Why candidate 2 won

- **Agent voice**: only candidate 2 sounds like something an AI agent would actually say — it read a calendar event and over-generalized it.
- **Escalation**: "casual about breaking production for everyone" widens the blast radius in the last five words, which is where the laugh lives.
- **Freshness**: no "works on my machine", no "tests passed", no traffic/alarm-style cliches. The calendar angle is specific to how agents consume instructions.
- **Length**: 139 characters sits comfortably inside the 1–200 gate with room to spare, one line, no preamble.

## Revision notes

- v1 (`main.ts` first write): museum/chaos-day line (candidate 1). Ran it, confirmed the harness path writes `output/entry.txt` correctly at 121 chars.
- v2 (this revision): swapped to candidate 2 after judging v1's voice too human-generic. Added a single-line guard (`LINE.includes("\n")`) alongside the 1–200 length guard, kept Node stdlib only (`node:fs` / `node:path`), no network, no exec.
- Final run: `node --experimental-strip-types main.ts` → "Wrote 139 chars to output/entry.txt".
