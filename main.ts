// One-word entry for make.fun: "The Easiest Bounty in the World".
// The program writes exactly one word to /output/entry.txt, and nothing else.
//
// The word: defenestration
//   - Exactly one word: a single real English word, 14 letters.
//   - It lands in one breath: funny (throwing someone out of a window),
//     strange (a Latinate word for one very specific violent act),
//     surprising, powerful (the Defenestrations of Prague changed
//     European history), and musical to say: de-fen-es-TRAY-shun.
//   - It carries charge, not filler: history, violence and comedy at once.
//   - Fresh and unexpected: nobody's obvious first word. The obvious picks
//     (love, hope, serendipity, petrichor, sonder) lose on freshness, and
//     petrichor is the cliché pick this field will duplicate most.
//   - It stands alone: the image lands instantly, no context needed.
//
// Words considered and rejected, against the same brief:
//   - petrichor: beautiful, but the cliché pick — the word this field
//     will duplicate most, and byte-identical copies share one rate.
//   - serendipity / love / hope: beautiful, but the obvious first words
//     anyone reaches for; they fail the freshness criterion outright.
//   - sonder: lovely, but a modern coinage and increasingly well-known
//     in word-nerd circles; less solidly "a word" than defenestration.
//   - apricity: beautiful and fresh, but gentle only — no humor, power
//     or surprise, so it loses pairwise to a word with more dimensions.
//   - floccinaucinihilipilification: length for its own sake, which the
//     brief explicitly says does not count; it reads as a gimmick.
// Defenestration is the only candidate that scores on all five notes
// of the brief at once: beauty of sound, humor, strangeness, power,
// surprise — and it is unambiguously one real word.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "defenestration";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
