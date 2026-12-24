# Reconciliation table (Phase 1)

Generated from `node scripts/audit-translit.mjs <dir>`'s "likely homographs"
and "genuine disagreements" output (15 words total). No sibling repo is
edited here or anywhere in this PR — this table only proposes what Phase 2's
seed lexicon should do.

Confidence is mine, not native-speaker-verified; anything below "high" is
also marked `needs native review` and must stay `reviewed: false` per
`CLAUDE.md` until the author checks it.

**Author review (2026-11-25)**: the author has since weighed in on every open
item below. Where a row says "Author decision", that's settled for Phase 2 —
not because I'm claiming native-speaker confidence, but because the author
made the call. Rows still marked `needs native review` got a best guess per
the author's request ("flag for native review but also make your best guess
for now") — the guess is mine, unverified, and the flag stays.

## Homographs (not a spelling bug — two lexicon entries, not one)

| Persian | Forms | Proposed entries | Confidence |
|---|---|---|---|
| بره | noghteh=Barreh (lamb) · harf-bezan=bere ("goes") · finglish-subs=bareh ("goes") | 1) noun "lamb" → canonical `barreh` (register n/a, doubled ر from shadda). 2) verb "(that) he/she goes", subjunctive 3sg of raftan → canonical **`bereh`** (Author decision; corrected from an earlier `bere` to apply `SPEC.md` §1's final-ه-is-always-`-eh` rule consistently — caught by `toMacron`'s own output while building the Phase 2 seed). | High on the homograph split. Verb form: harf-bezan's own paradigm is consistently e-final for this ending (boro/beram/berim/**bere**/berid — see `harf-bezan/lessons/l02.json:692`), and it matches the برم decision below (beram over baram), so `bereh` over `bareh` is the internally-consistent pick. finglish-subs' `bareh` is the one to treat as the spelling bug. |
| رود | noghteh=Rūd (river) · finglish-subs=ravad ("goes") | 1) noun "river" → canonical `rūd`. 2) verb "goes", 3sg present formal of raftan (consistent with finglish-subs' own `rūm`/`ravam` "I go" pattern). | High. |
| نه | noghteh=Noh (nine) · harf-bezan=na ("no") · finglish-subs=na ("no") | 1) number "nine" → canonical `noh`. 2) particle "no" → canonical `na`. harf-bezan and finglish-subs already agree on the "no" spelling. | High. |

## Genuine disagreements (same or unknown gloss — one of these is likely wrong)

| Persian | Forms | Proposed canonical | Likely-wrong repo | Confidence |
|---|---|---|---|---|
| چشم (eye) | noghteh=Chashm · finglish-subs=cheshm | `cheshm` (Author decision — proceed) | noghteh | High — چشم is pronounced with e, not a; noghteh's "Chashm" looks like a transcription slip. |
| غذا (food) | noghteh=Ghazā · finglish-subs=gheza | `ghazā` (Author decision — proceed) | finglish-subs | High — غذا is ghazā (stress on zā); finglish-subs' "gheza" has the wrong first vowel. |
| برم ((that) I go) | harf-bezan=beram · finglish-subs=baram | `beram` (Author decision — proceed) | finglish-subs | Medium-high — harf-bezan's own subjunctive paradigm for this verb is consistently e-stem (بره=bere, بریم=berim, بری=beri would follow); finglish-subs' "baram" is the outlier. |
| بخورم ((that) I eat) | harf-bezan=bokhoram · finglish-subs=bekhoram | `bokhoram` (Author decision) | finglish-subs | Author's own native intuition settles this one — "bokhoram feels correct." Also consistent with be-/bo- being an allomorph that surfaces as bo- before this stem (bokhor-, boro-, vs. bekon-, bezan- elsewhere); `bekhoram` is the one to drop. |
| بخور (eat!) | finglish-subs=bekhor, no other source | `bokhūr` — **needs native review** | finglish-subs | Not independently audited; added later (2026-11-26) when wiring persian-core into finglish-subs surfaced that this entry had been pulled in verbatim from finglish-subs' own bekhor with no reconciliation, unlike its بخورم sibling just above. Same stem, same be-/bo- allomorphy already decided there — flagged rather than marked reviewed since that decision was about بخورم specifically, not this form. |
| بخوری/بخوره/بخورن/بخوریم (rest of خوردن's colloquial paradigm) | harf-bezan's own forms, build-seed read bare 'o' as long by default | `bokhorī`/`bokhoreh`/`bokhoran`/`bokhorīm` — **needs native review** | — | Same gap one level deeper: build-seed's generic pass never re-checked these against the already-settled بخورم decision (short و), so they'd drifted to the long reading again. Fixed the stem vowel to match; left بخوری/بخوریم's person-ending ی alone, since whether ی person-endings are long at all is a separate, wider question (see "ی person-endings" below) this pass didn't settle. |
| خورد/خوردم/خوردن/می‌خورم/نخوردم/نمی‌خورم (rest of خوردن, no بـ prefix) | mostly no independent source at all (pulled straight from finglish-subs), build-seed read bare 'o' as long by default | all corrected to the short و reading — **needs native review** | — | Same bug, found by sweeping every خوردن form after fixing the بخور-prefixed ones. خوردم and نخوردم's own `parts.stem` already said `khord` (short) while their top-level `canonical` still said the long form - an internal contradiction inside the entry itself, independent of the wider بخورم precedent. |
| دروغ (lie) | noghteh=Dorūgh · finglish-subs=dorogh | Best guess: **`dorūgh`** (long ū) — **needs native review** | finglish-subs (tentatively) | Low-medium. دروغ is widely said with a long vowel (dorūgh/"doroogh"), matching noghteh; finglish-subs' short "dorogh" is my tentative pick for the error, but I'm not confident enough to mark this reviewed. |
| چون (because) | harf-bezan=chon · finglish-subs=choon | **`chon`** (Author decision — short و, reviewed) | finglish-subs | **Correction (2026-11-25)**: previously resolved to `chūn` (long) on the claim that `toMacron` proves `chon`/`choon` are just two spellings of the same long vowel — that claim was wrong. It assumed بare `o` for و is always long, which the author has since confirmed is false: و can be genuinely *short*, and finglish spelling generally follows pronunciation rather than being a casual long-vowel shortcut. The author confirmed چون is short here too (same as بخورم below), so finglish-subs' `choon` is the one to drop, and `vowelSlots.js`/`toMacron` now treat a bare 'o' for و as honestly ambiguous rather than confidently long — see the "و's short vowel" note under Summary. |
| و (and) | harf-bezan=o (colloquial) · finglish-subs=va (formal) | both, as a register pair | — | Not a bug — see `SPEC.md` §2. This is the canonical example of the register field: `o` is `register: "colloquial"`, `va` is `register: "formal"`, same lemma. |

## Style only, not a bug (already covered by `SPEC.md`'s canonical/ASCII rules)

These showed up in the "genuine disagreements" bucket because the audit
script's loose-fold heuristic doesn't normalise every style axis, but each is
explained by one of the conventions §1 of `SPEC.md` settles:

| Persian | Forms | Explanation |
|---|---|---|
| چای (tea) | noghteh=Chāy · finglish-subs=chai | ay vs ai spelling of the same diphthong; canonical form is `chāy` (ā + y), ASCII derivation gives `chay`, not `chai` — a one-letter departure from finglish-subs' existing spelling, noted in `SPEC.md` §5. |
| اومدم (I came, colloq.) | harf-bezan=omadam · finglish-subs=oomadam | harf-bezan's documented practice of writing colloquial long vowels as a single letter rather than doubling (see `persian-core/CLAUDE.md`'s note on harf-bezan dropping the macron on u). Canonical form carries the macron (`ūmadam`); both `omadam` and `oomadam` are informal renderings of it. |
| آره (yeah, colloq.) | harf-bezan=āre · finglish-subs=areh | Macron presence (harf-bezan) and final -eh (finglish-subs) are independent style choices that happen to combine here. Canonical: `āreh` (macron **and** final -eh, per `SPEC.md` §1). |
| کی (who/when) | harf-bezan=key · finglish-subs=ki | "key" is an English-spelling-inspired rendering of the same long ī sound as "ki"; canonical is `kī`, ASCII derivation gives `kee`. |
| سه (three) | noghteh=Seh · finglish-subs=se | Final -eh vs -e, same axis as آره above. Canonical: `seh`. |

## Summary

- 3 homographs, cleanly separated by gloss (high confidence on the split).
- 1 of those 3 had a nested real spelling disagreement (بره's verb sense) —
  resolved by the author to `bereh`.
- 5 settled by author decision, ready for Phase 2 (چشم, غذا, برم, بخورم, چون).
- 1 flagged `needs native review`, with a best guess to use meanwhile
  (دروغ → `dorūgh`).
- 1 genuine register pair, not a bug (و).
- 5 explained entirely by canonical/ASCII conventions already in `SPEC.md`.

None of these are marked `reviewed: true` in the sense `CLAUDE.md` means —
that flag is reserved for the author's own native-speaker check of the
*lexicon entry itself* when Phase 2 builds the seed data. "Author decision"
above means the author chose which spelling the seed lexicon should carry;
it doesn't pre-empt that later review. (بخورم and چون are the exception:
the author's own explanation in conversation of *why* - genuine short و,
not a spelling convention - is itself the native-speaker check, so both
are marked `reviewed: true` in `reconciled-entries.mjs`.)

**و's short vowel (2026-11-25)**: found via harf-bezan's `lexicon-audit`
script (added when wiring persian-core into harf-bezan) flagging بخورم and
و as diverging from the lexicon. The real cause wasn't a data quirk in
either entry — `vowelSlots.js` had no short-vowel option for و at all, so
a bare `'o'` was unconditionally read as long. That's wrong for genuinely
short words like بخورم, and it cuts the other way too: اومدم above is
harf-bezan's casual single-letter spelling of a *long* vowel, using the
identical `'o'`. Fixed by giving و an honest short/long ambiguity (same
shape as ا's existing short-carrier-vs-long-ā ambiguity) instead of a
blanket rule — `toMacron` now flags `ambiguous: true` for a bare `'o'`
rather than confidently guessing long.

**ی person-endings (2026-11-26, open)**: found while checking finglish-subs'
verb generator against this lexicon. `vowelSlots.js` gives و a short/long
ambiguity (see above) but never got the same treatment for ی - a
word-final ی after a consonant is unconditionally read as long ī, with no
short option. That default is clearly right for a real long vowel (دیدم →
`dīdam`/"deedam"), but it's also what's producing `konī`/"konee" for کنی,
`dūnī`/"doonee" for دونی, `tūnī`/"toonee" for تونی - the extremely common
2nd-person-singular present-tense ending, normally said and taught "koni",
not "konee". Unlike و's fix, this wasn't resolved here: it would change the
spelling of a huge fraction of all verb forms (every 2sg, and plausibly
1pl -یم and 2pl -ید endings too), so it needs the author's call before
touching vowelSlots.js, not a guess buried in a lexicon entry.

Widening that ambiguity check surfaced three of noghteh's own words as
newly ambiguous too (not just harf-bezan's) — خورشید "Khorshīd" (sun), دو
"Do" (two), and دوشنبه "Doshanbeh" (Monday) — so "noghteh's own data never
needs this" turned out to be wrong as well. (An earlier pass of the fix
also wrongly flagged 9 more ع/ا-initial words from a separate bug in the
same change — a cosmetic tie between a word-initial carrier reading and a
silent-plus-generic-slot reading that always render identically; fixed
before this review, see the commit history.) The author confirmed all
three are genuinely short: `khorshīd`, `do`, `doshanbeh` — added to
`reconciled-entries.mjs`, `reviewed: true`, same basis as بخورم/چون above.

**کندن, added with no source (2026-11-27)**: the author hit finglish-subs'
rule-based fallback rendering کندن ("kandan", to dig/pull/pluck) as
"kenden" — not a reconciliation bug, just a word absent from every sibling
repo's data and from the lexicon entirely. It has no vowel letters at all
(ک-ن-د-ن), so `toMacron` has nothing to align even if a source existed.
Added straight to `reconciled-entries.mjs`/`seed.json` as a high-confidence
guess (`kandan`), `reviewed: false` with a `flag`, since no native-speaker
check happened in conversation the way بخورم/چون's did. This also doesn't
fix می‌کنم ("I'm digging") - کَنَم and کُنَم (kardan, "I do") are true
script-level homographs (both spelled کن with no diacritics), and kardan's
far more common forms already own every prefixed/suffixed combination
verbs.js generates for that spelling, so only the bare infinitive could be
added without a collision.

**Typed short و is kept (2026-12-23)**: `toMacron` used to resolve a bare
`'o'` for و to the long vowel. That turned ten common words that
finglish-subs had right into long forms: تو, برو, چطور, جلو, بگو, رو, خود,
خودم, خودت and خودش. It now keeps the short vowel and still returns
`ambiguous: true`. اومدم and اومدیم go the other way (harf-bezan's `omadam`
is a long و), so they are pinned in `reconciled-entries.mjs`.

تو is also a homograph: "you" is `to` and "in/inside" is `tū`. Both now have
entries, split by part of speech. The author confirmed `to` and `boro`.

**Missing long ā (2026-12-24)**: words that came only from finglish-subs were
stored as it wrote them, with a plain `a` for every long ā (`amadan`,
`darand`). `toMacron` now reads `a` as long on آ, and on ا anywhere but the
first letter, which marks 84 of them. Ten more (برای, پایین, خیلی and so on)
are written out in `reconciled-entries.mjs`. لطفا, حتما and مثلا keep their
short a: the final ا there is read "an".

**harf-bezan now uses these spellings (2026-12-24)**: its lessons were
converted with `toMacron`, so the `parts` stored here changed to match
(`mī` + `khā` + `m`). میای and می‌ره are new entries from those lessons.

**Eight words spelled as they're said (2026-12-24)**: a read-through of the
whole list found these wrong in the repos they came from. ژله is `zheleh`,
مچ is `moch`, موز is `moz`, گوجه is `gojeh`, قصه is `ghesseh`, البته is
`albatteh`, متشکرم is `moteshakkeram` and یعنی is `ya'nī`. موز is /mowz/ in a
dictionary, but this list writes that sound as `o` everywhere (`jelo`, `ro`).

کی had one entry meaning both "who" and "when". It now has two: `kī` is "who"
and `key` is "when".
