// cat-honest-review-bot
// make.fun bounty: "One Line Only: Your Cat's Honest Review of You"
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
// Writes exactly one line — the honest review a cat would give its human —
// to /output/entry.txt (absolute path; see OUTPUT PATH note below).
//
// JUDGE CRITERIA (in order, from RULES.txt):
//   1. Sounds like an honest review written by a cat judging its human.
//   2. The twist lands as comedy (one expectation set up, then turned).
//   3. One concrete feline detail from the shared house does the work.
//   4. Tight single-line writing, nothing wasted.
//   5. Fresh — past the usual can opener / empty bowl material.
// Tie-break: smaller text (fewer bytes), then earlier receipt.
// Gate: UTF-8 text, 1–120 characters, not only whitespace.
//
// CANDIDATES BRAINSTORMED (ONE-LINER-STANDARD.md: criteria #1 first,
// concrete scene, one punchline, never the first cliche answer — L-015/L-024):
//
//  1. "Two stars: excellent lap, terrible door policy — he shuts the bathroom
//     door like I don't already live here."
//     GUGUR: twist lemah ("live here" tidak mendarat), em-dash membuang byte.
//  2. "Three stars. The lap is warm and the food arrives on time, but he keeps
//     closing the door on the one room I own."
//     GUGUR: dua kalimat (melanggar satu baris ketat), setup generik, tanpa twist.
//  3. "Two stars: the laptop is always warm and available, but he keeps typing
//     on it, which is frankly unprofessional."
//     GUGUR (cadangan): sudut laptop bagus, tapi punchline "unprofessional"
//     abstrak — tidak ada adegan yang bisa dibayangkan.
//  4. "One star: I gave his lap five stars until he stood up mid-nap to answer
//     emails — zero professionalism."
//     GUGUR: dua ide ditumpuk (rating lap + email), twist mengencer (L-024 §2.4).
//  5. "Two stars: he warms my laptop, feeds me late, and closes doors like rent
//     is free — would not re-adopt."
//     GUGUR: tiga beat ditumpuk; "feeds me late" dekat klise food-service.
//  6. "One star: the food arrives late, the doors stay shut, and the warm laptop
//     is apparently 'for work'."
//     GUGUR: daftar keluhan tanpa twist; sudut "for work" DILARANG (sudah dipakai
//     entri kucing kita 2026-12-05, risiko duplikat L-015).
//  7. "Two stars: feeds me on time, but screams when my 3am zoomies find his
//     bare ankle under the duvet."
//     GUGUR (finalis #2): adegan konkret kuat (zoomies 3 pagi + pergelangan kaki
//     di bawah selimut), tapi twist hanya "screams" — tidak ada vonis kucingnya.
//  8. "One star: my 3am zoomies found his bare ankle under the duvet, and he
//     screamed like I was the problem."
//     DIPILIH: format review ("One star:") = suara kucing menilai manusianya
//     (kriteria #1 harfiah); adegan konkret tunggal (zoomies 3 pagi + ankle di
//     bawah selimut, kriteria #3); twist = manusia yang menjerit SEOLAH kucing
//     yang salah — vonis kucing terhadap manusianya (kriteria #2); satu kalimat,
//     102 karakter, tanpa klise can opener / mangkuk kosong (kriteria #4, #5).
//
// FINAL LINE (102 characters, 102 bytes, all ASCII):
//   One star: my 3am zoomies found his bare ankle under the duvet, and he
//   screamed like I was the problem.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: my 3am zoomies found his bare ankle under the duvet, and he screamed like I was the problem.";

// OUTPUT PATH (L-030/F-022): absolute /output/entry.txt first. Honour
// MAKEFUN_OUTPUT_DIR only if the harness sets it. NEVER resolve the output
// path via MAKEFUN_BOT_DIR — the grader mounts /bot read-only, so resolving
// through it exits 1. Never chmod /output itself (F-017); chmod only the file.
// mkdirSync creates /output when the sandbox does not provide it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Defensive gate check: the entry must be 1–120 characters, not whitespace.
const length = [...ENTRY].length;
if (length < 1 || length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1–120 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);
