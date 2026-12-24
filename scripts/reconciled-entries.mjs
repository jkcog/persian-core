// The 15 audited disagreements from docs/RECONCILIATION.md, hardcoded as
// final entries rather than re-derived by scripts/build-seed.mjs's generic
// conversion - these were already decided by hand (and by the author), so
// re-running toMacron over them would just be re-litigating a closed
// decision. Keep this file and docs/RECONCILIATION.md in sync by hand;
// test/seed.test.js checks they agree.
//
// `flag` (optional) explains why an entry still needs native review, for
// scripts/build-seed.mjs to carry into src/lexicon/seed.notes.md.

export const RECONCILED_KEYS = [
  'بره', 'رود', 'نه', 'چشم', 'غذا', 'برم', 'بخورم', 'بخور', 'بخوری', 'بخوره', 'بخورن', 'بخوریم',
  'خورد', 'خوردم', 'خوردن', 'می‌خورم', 'نخوردم', 'نمی‌خورم',
  'دروغ', 'چون', 'و', 'خورشید', 'دو', 'دوشنبه',
  'کندن',
  'تو', 'برو', 'اومدم', 'اومدیم',
  'آقای', 'برای', 'پایین', 'توی', 'روی', 'واقعا', 'حتی', 'سوال', 'خیلی', 'اولین',
  'می‌بینم', 'یه', 'نخریدم', 'مال',
  'ژله', 'مچ', 'موز', 'گوجه', 'قصه', 'البته', 'متشکرم', 'یعنی', 'کی',
];

const PINNED = "long vowels written by hand - toMacron can't place them from the ASCII spelling";

export const RECONCILED_ENTRIES = [
  // --- homographs (docs/RECONCILIATION.md "Homographs") ---
  {
    persian: 'بره',
    canonical: 'barreh',
    register: 'formal',
    pos: 'noun',
    gloss: 'lamb',
    reviewed: false,
    sources: { noghteh: 144 },
  },
  {
    persian: 'بره',
    canonical: 'bereh',
    register: 'colloquial',
    pos: 'verb',
    gloss: '(that) he/she goes',
    reviewed: false,
    parts: [
      { fin: 'be', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'r', role: 'stem', gloss: 'go' },
      { fin: 'eh', role: 'ending', gloss: 'he/she' },
    ],
    sources: { harfBezan: 'l02-17' },
  },
  {
    persian: 'رود',
    canonical: 'rūd',
    register: 'formal',
    pos: 'noun',
    gloss: 'river',
    reviewed: false,
    sources: { noghteh: 202 },
  },
  {
    persian: 'رود',
    canonical: 'ravad',
    register: 'formal',
    pos: 'verb',
    gloss: 'goes',
    reviewed: false,
    flag: 'subjunctive/literary 3sg of raftan - register marked formal by default, not independently verified',
  },
  {
    persian: 'نه',
    canonical: 'noh',
    register: 'formal',
    pos: 'number',
    gloss: 'nine',
    reviewed: false,
    sources: { noghteh: 224 },
  },
  {
    persian: 'نه',
    canonical: 'na',
    register: 'colloquial',
    pos: 'particle',
    gloss: 'no',
    reviewed: false,
    sources: { harfBezan: 'l05-06' },
    flag: "register is arbitrary - 'na' doesn't actually vary by register, tagged colloquial only because harf-bezan is the colloquial source",
  },
  // --- resolved disagreements (docs/RECONCILIATION.md second table) ---
  {
    persian: 'چشم',
    canonical: 'cheshm',
    register: 'formal',
    pos: 'noun',
    gloss: 'eye',
    reviewed: false,
    sources: { noghteh: 36 },
  },
  {
    persian: 'غذا',
    canonical: 'ghazā',
    register: 'formal',
    pos: 'noun',
    gloss: 'food',
    reviewed: false,
    sources: { noghteh: 106 },
  },
  {
    persian: 'برم',
    canonical: 'beram',
    register: 'colloquial',
    pos: 'verb',
    gloss: '(that) I go',
    reviewed: false,
    parts: [
      { fin: 'be', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'r', role: 'stem', gloss: 'go' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l04-04' },
  },
  {
    persian: 'بخورم',
    canonical: 'bokhoram',
    register: 'colloquial',
    pos: 'verb',
    gloss: '(that) I eat',
    reviewed: true, // author confirmed: و here is genuinely short, not an ASCII stand-in for long ū
    parts: [
      { fin: 'bo', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l04-32' },
  },
  {
    persian: 'بخور',
    canonical: 'bokhor',
    register: 'formal',
    pos: 'other',
    gloss: 'eat!',
    reviewed: false,
    flag: "build-seed had taken this straight from finglish-subs' own (buggy) bekhor with no sources - same be-/bo- allomorphy already settled for بخورم below (bokhor-, not bekhor-), just never applied to this sibling form",
  },
  // The rest of خوردن's colloquial paradigm (بخوری/بخوره/بخورن/بخوریم) had
  // the same bug one level deeper: build-seed's generic toMacron pass read
  // their bare 'o' as the long vowel by default, contradicting the author's
  // own already-settled, reviewed:true call on بخورم right above - that
  // their و is genuinely short. Fixed to match; the person-ending vowel
  // (-ī in بخوری/بخوریم) is untouched, since that's a separate, wider
  // question about whether ی person-endings should be long at all (flagged
  // for the author, not decided here).
  {
    persian: 'بخوری',
    canonical: 'bokhorī',
    register: 'colloquial',
    pos: 'verb',
    gloss: '(that) you eat',
    reviewed: false,
    parts: [
      { fin: 'bo', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'ī', role: 'ending', gloss: 'you' },
    ],
    sources: { harfBezan: 'l02-10' },
  },
  {
    persian: 'بخوره',
    canonical: 'bokhoreh',
    register: 'colloquial',
    pos: 'verb',
    gloss: "'to' (subjunctive) + eat + he/she",
    reviewed: false,
    parts: [
      { fin: 'bo', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'eh', role: 'ending', gloss: 'he/she' },
    ],
    sources: { harfBezan: 'l02-23' },
  },
  {
    persian: 'بخورن',
    canonical: 'bokhoran',
    register: 'colloquial',
    pos: 'verb',
    gloss: "'to' (subjunctive) + eat + they",
    reviewed: false,
    parts: [
      { fin: 'bo', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'an', role: 'ending', gloss: 'they' },
    ],
    sources: { harfBezan: 'l02-35' },
  },
  {
    persian: 'بخوریم',
    canonical: 'bokhorīm',
    register: 'colloquial',
    pos: 'verb',
    gloss: "'to' (subjunctive) + eat + we",
    reviewed: false,
    parts: [
      { fin: 'bo', role: 'prefix', gloss: "'to' (subjunctive)" },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'īm', role: 'ending', gloss: 'we' },
    ],
    sources: { harfBezan: 'l02-32' },
  },
  // Found going the other direction: once خوردن's و was confirmed short via
  // بخورم, every other خوردن form still carrying the long reading needed the
  // same fix - these had no بـ prefix to begin with, so they weren't part of
  // the بخور*-family sweep above. خوردم/نخوردم's own `parts.stem` already
  // said 'khord' (short) even while `canonical` still said the long form -
  // an internal inconsistency in the entry itself, not just a guess.
  {
    persian: 'خورد',
    canonical: 'khord',
    register: 'formal',
    pos: 'other',
    gloss: 'ate',
    reviewed: false,
  },
  {
    persian: 'خوردم',
    canonical: 'khordam',
    register: 'colloquial',
    pos: 'verb',
    gloss: 'I ate',
    reviewed: false,
    parts: [
      { fin: 'khord', role: 'stem', gloss: 'ate (past stem)' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l04-22' },
  },
  {
    persian: 'خوردن',
    canonical: 'khordan',
    register: 'formal',
    pos: 'verb',
    gloss: 'to eat/drink',
    reviewed: false,
  },
  {
    persian: 'می‌خورم',
    canonical: 'mīkhoram',
    register: 'colloquial',
    pos: 'verb',
    gloss: "I eat / I'm eating",
    reviewed: false,
    parts: [
      { fin: 'mī', role: 'prefix', gloss: 'present (replaces be-)' },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l03-05' },
  },
  {
    persian: 'نخوردم',
    canonical: 'nakhordam',
    register: 'colloquial',
    pos: 'verb',
    gloss: 'not + ate (past stem) + I',
    reviewed: false,
    parts: [
      { fin: 'na', role: 'neg', gloss: 'not' },
      { fin: 'khord', role: 'stem', gloss: 'ate (past stem)' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l04-23' },
  },
  {
    persian: 'نمی‌خورم',
    canonical: 'nemīkhoram',
    register: 'colloquial',
    pos: 'verb',
    gloss: "I don't eat / I'm not eating",
    reviewed: false,
    parts: [
      { fin: 'ne', role: 'neg', gloss: 'not' },
      { fin: 'mī', role: 'prefix', gloss: 'present (replaces be-)' },
      { fin: 'khor', role: 'stem', gloss: 'eat' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l03-20' },
  },
  {
    persian: 'دروغ',
    canonical: 'dorūgh',
    register: 'formal',
    pos: 'noun',
    gloss: 'lie',
    reviewed: false,
    sources: { noghteh: 78 },
    flag: 'و length (long ū vs short o) not native-verified - best guess per docs/SPEC.md §1',
  },
  {
    persian: 'چون',
    canonical: 'chon',
    register: 'colloquial',
    pos: 'conjunction',
    gloss: 'because',
    reviewed: true, // author confirmed: same genuine short و as بخورم, not long
    sources: { harfBezan: 'l06-21' },
  },
  {
    persian: 'و',
    canonical: 'va',
    register: 'formal',
    pos: 'conjunction',
    gloss: 'and',
    reviewed: false,
  },
  {
    persian: 'و',
    canonical: 'o',
    register: 'colloquial',
    pos: 'conjunction',
    gloss: 'and',
    reviewed: false,
    sources: { harfBezan: 'l06-29' },
  },
  // --- و short/long corrections, found by harf-bezan's lexicon-audit tool
  // widening alignVowels's و ambiguity (2026-11-25, see RECONCILIATION.md) ---
  {
    persian: 'خورشید',
    canonical: 'khorshīd',
    register: 'formal',
    pos: 'noun',
    gloss: 'sun',
    reviewed: true, // author confirmed: short و
    sources: { noghteh: 43 },
  },
  {
    persian: 'دو',
    canonical: 'do',
    register: 'formal',
    pos: 'noun',
    gloss: 'two',
    reviewed: true, // author confirmed: short و
    sources: { noghteh: 217 },
  },
  {
    persian: 'دوشنبه',
    canonical: 'doshanbeh',
    register: 'formal',
    pos: 'noun',
    gloss: 'Monday',
    reviewed: true, // author confirmed: short و
    sources: { noghteh: 279 },
  },
  // --- added by hand, not from any sibling repo (2026-11-27) ---
  // کندن (kandan, "to dig/pull/pluck") has no vowel letters at all, so
  // toMacron has nothing to align and no sibling repo has this word -
  // without it, finglish-subs' rule-based fallback guessed "kenden"
  // (its default filler for an unmarked short vowel is 'e', not 'a').
  {
    persian: 'کندن',
    canonical: 'kandan',
    register: 'formal',
    pos: 'verb',
    gloss: 'to dig/pull/pluck',
    reviewed: false,
    flag: 'no sibling-repo source and no vowel letters for toMacron to check - high-confidence guess, not native-verified',
  },
  // --- تو is two words, and برو has a short و (2026-12-23) ---
  {
    persian: 'تو',
    canonical: 'to',
    register: 'colloquial',
    pos: 'pronoun',
    gloss: 'you(sg.)',
    reviewed: true, // author confirmed: short و
    parts: [{ fin: 'to', role: 'plain', gloss: 'you' }],
    sources: { harfBezan: 'l02-27' },
  },
  {
    persian: 'تو',
    canonical: 'tū',
    register: 'colloquial',
    pos: 'preposition',
    gloss: 'in/inside',
    reviewed: false,
    flag: 'added by hand, no sibling-repo source - same spelling as تو "you" but a long و',
  },
  {
    persian: 'برو',
    canonical: 'boro',
    register: 'formal',
    pos: 'other',
    gloss: 'go!',
    reviewed: true, // author confirmed: short و
  },
  // harf-bezan writes these with a single 'o' (omadam) but the و is long, so
  // they can't go through toMacron, which keeps a typed 'o' short.
  {
    persian: 'اومدم',
    canonical: 'ūmadam',
    register: 'colloquial',
    pos: 'verb',
    gloss: 'I came',
    reviewed: false,
    parts: [
      { fin: 'ūmad', role: 'stem', gloss: 'came (past stem)' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
    sources: { harfBezan: 'l04-18' },
    flag: "long و kept by hand - harf-bezan's omadam uses 'o' for the long vowel",
  },
  {
    persian: 'اومدیم',
    canonical: 'ūmadīm',
    register: 'colloquial',
    pos: 'verb',
    gloss: 'came (past stem) + we',
    reviewed: false,
    parts: [
      { fin: 'ūmad', role: 'stem', gloss: 'came (past stem)' },
      { fin: 'īm', role: 'ending', gloss: 'we' },
    ],
    sources: { harfBezan: 'l04-27' },
    flag: "long و kept by hand - harf-bezan's omadim uses 'o' for the long vowel",
  },
  // --- long vowels toMacron can't place from finglish-subs' ASCII (2026-12-24) ---
  { persian: 'آقای', canonical: 'āghāye', register: 'formal', pos: 'other', gloss: 'Mr.', reviewed: false, flag: PINNED },
  { persian: 'برای', canonical: 'barāye', register: 'formal', pos: 'other', gloss: 'for', reviewed: false, flag: PINNED },
  { persian: 'پایین', canonical: 'pāyīn', register: 'formal', pos: 'other', gloss: 'down/below', reviewed: false, flag: PINNED },
  { persian: 'توی', canonical: 'tūye', register: 'formal', pos: 'other', gloss: 'inside', reviewed: false, flag: PINNED },
  { persian: 'روی', canonical: 'rūye', register: 'formal', pos: 'other', gloss: 'on/face', reviewed: false, flag: PINNED },
  { persian: 'واقعا', canonical: "vāghe'an", register: 'formal', pos: 'other', gloss: 'really', reviewed: false, flag: PINNED },
  { persian: 'حتی', canonical: 'hattā', register: 'formal', pos: 'other', gloss: 'even', reviewed: false, flag: PINNED },
  { persian: 'سوال', canonical: "so'āl", register: 'formal', pos: 'other', gloss: 'question', reviewed: false, flag: PINNED },
  { persian: 'خیلی', canonical: 'kheylī', register: 'formal', pos: 'other', gloss: 'very/a lot', reviewed: false, flag: PINNED },
  { persian: 'اولین', canonical: 'avvalīn', register: 'formal', pos: 'other', gloss: 'first', reviewed: false, flag: PINNED },
  // --- needed by harf-bezan lessons 8 to 11, which only show them inside longer words ---
  {
    persian: 'می‌بینم',
    canonical: 'mībīnam',
    register: 'colloquial',
    pos: 'verb',
    gloss: 'I see',
    reviewed: false,
    parts: [
      { fin: 'mī', role: 'prefix', gloss: 'ongoing / present' },
      { fin: 'bīn', role: 'stem', gloss: 'see' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
  },
  { persian: 'یه', canonical: 'yeh', register: 'colloquial', pos: 'other', gloss: 'a / one', reviewed: false },
  {
    persian: 'نخریدم',
    canonical: 'nakharīdam',
    register: 'formal',
    pos: 'verb',
    gloss: "I didn't buy",
    reviewed: false,
    parts: [
      { fin: 'na', role: 'neg', gloss: 'not' },
      { fin: 'kharīd', role: 'stem', gloss: 'bought' },
      { fin: 'am', role: 'ending', gloss: 'I' },
    ],
  },
  { persian: 'مال', canonical: 'māl', register: 'formal', pos: 'noun', gloss: 'belonging to', reviewed: false },
  // --- the source repos had the vowel or the doubled letter wrong ---
  { persian: 'البته', canonical: 'albatteh', register: 'formal', pos: 'other', gloss: 'of course', reviewed: false },
  { persian: 'ژله', canonical: 'zheleh', register: 'formal', pos: 'noun', gloss: 'jelly', reviewed: false, sources: { noghteh: 112 } },
  { persian: 'قصه', canonical: 'ghesseh', register: 'formal', pos: 'noun', gloss: 'story', reviewed: false, sources: { noghteh: 251 } },
  { persian: 'کی', canonical: 'kī', register: 'formal', pos: 'pronoun', gloss: 'who', reviewed: false },
  { persian: 'کی', canonical: 'key', register: 'colloquial', pos: 'other', gloss: 'when', reviewed: false, sources: { harfBezan: 'l05-24' } },
  { persian: 'گوجه', canonical: 'gojeh', register: 'formal', pos: 'noun', gloss: 'tomato', reviewed: false, sources: { noghteh: 103 } },
  { persian: 'متشکرم', canonical: 'moteshakkeram', register: 'formal', pos: 'other', gloss: 'thank you', reviewed: false },
  { persian: 'مچ', canonical: 'moch', register: 'formal', pos: 'noun', gloss: 'wrist', reviewed: false, sources: { noghteh: 240 } },
  { persian: 'موز', canonical: 'moz', register: 'formal', pos: 'noun', gloss: 'banana', reviewed: false, sources: { noghteh: 123 } },
  { persian: 'یعنی', canonical: "ya'nī", register: 'formal', pos: 'other', gloss: 'meaning/I mean', reviewed: false },
];
