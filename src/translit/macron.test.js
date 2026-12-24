import { describe, expect, it } from 'vitest';
import { toAscii, toMacron } from './macron.js';

describe('toAscii', () => {
  it.each([
    ['bābā', 'baba'],
    ['khāneh', 'khaneh'],
    ['dorūgh', 'doroogh'],
    ['shīrīn', 'sheereen'],
    ['mikhām', 'mikham'],
    ['cheshm', 'cheshm'], // no macrons: unchanged
  ])('derives %s -> %s', (canonical, ascii) => {
    expect(toAscii(canonical)).toBe(ascii);
  });
});

// toMacron normalises *spelling convention* (macron vs ASCII, oo/u vs ū,
// consonant digraphs) for whatever sounds a transliteration actually
// encodes - it does not and cannot correct a wrong vowel choice, or recover
// a vowel length an ASCII spelling never wrote down. A bare 'o' for و is a
// special case of that last point: it's genuinely ambiguous between long
// and short (see the SOUNDS table in vowelSlots.js), so toMacron keeps the
// 'o' as typed and flags it (`ambiguous: true`). That's exactly why
// docs/RECONCILIATION.md resolves the 15 audited disagreements by hand
// (scripts/reconciled-entries.mjs) instead of trusting toMacron to pick a
// side. These tests cover every one of those 15 words, run through each
// repo's own original spelling, to document what toMacron actually does
// with them - not to re-derive the reconciled answer.
describe('toMacron', () => {
  it.each([
    ['چشم', 'Chashm', 'chashm', false], // preserves the input's vowel choice as-is
    ['چشم', 'cheshm', 'cheshm', false],
    ['غذا', 'Ghazā', 'ghazā', false],
    ['برم', 'beram', 'beram', false],
    ['برم', 'baram', 'baram', false],
    // a bare 'o' for و could be short or a casual spelling of the long vowel.
    // toMacron keeps it short, as typed, and flags it either way.
    ['بخورم', 'bokhoram', 'bokhoram', true],
    ['بخورم', 'bekhoram', 'bekhoram', true],
    ['دروغ', 'Dorūgh', 'dorūgh', false],
    ['چون', 'chon', 'chon', true],
    ['چون', 'choon', 'chūn', false], // explicit 'oo' is unambiguously long
    ['و', 'o', 'o', true],
    ['بره', 'Barreh', 'barreh', false],
    ['بره', 'bere', 'bereh', false], // final silent ه is always -eh canonically (docs/SPEC.md §1)
    ['بره', 'bareh', 'bareh', false],
    ['رود', 'Rūd', 'rūd', false],
    ['رود', 'ravad', 'ravad', false],
    ['نه', 'Noh', 'noh', false],
  ])('%s + %s -> %s', (persian, transliteration, expected, ambiguous) => {
    const result = toMacron(persian, transliteration);
    expect(result.ok).toBe(true);
    expect(result.canonical).toBe(expected);
    expect(result.ambiguous).toBe(ambiguous);
  });

  it.each([
    ['تو', 'to', 'to'],
    ['برو', 'boro', 'boro'],
    ['خوردیم', 'khordim', 'khordīm'],
    ['نمی‌خورد', 'nemikhorad', 'nemīkhorad'],
  ])('keeps the short o typed for %s', (persian, typed, expected) => {
    expect(toMacron(persian, typed)).toMatchObject({ ok: true, canonical: expected });
  });

  it("can't tell when a bare 'o' stands for a long و (اومدم), so that needs a hand decision", () => {
    expect(toMacron('اومدم', 'omadam')).toEqual({ ok: true, canonical: 'omadam', ambiguous: true });
    expect(toMacron('اومدم', 'oomadam')).toEqual({ ok: true, canonical: 'ūmadam', ambiguous: false });
  });

  // Two of the fifteen can't be aligned at all - each for a different
  // honest reason - and that's exactly why they needed a hand decision:
  it('marks a plain "a" long on آ, and on ا after the first letter', () => {
    expect(toMacron('آمدن', 'amadan').canonical).toBe('āmadan');
    expect(toMacron('دارند', 'darand').canonical).toBe('dārand');
    expect(toMacron('خواهر', 'khahar').canonical).toBe('khāhar');
    expect(toMacron('اسب', 'asb').canonical).toBe('asb'); // first letter: only seats a short vowel
  });

  it('keeps a wrong vowel choice (غذا "gheza" should be ghazā)', () => {
    expect(toMacron('غذا', 'gheza')).toEqual({ ok: true, canonical: 'ghezā', ambiguous: false });
  });

  it('cannot place a trailing short vowel with no letter after it (و "va")', () => {
    expect(toMacron('و', 'va').ok).toBe(false);
  });

  it('cannot read ه as a plain "a" (نه "na" - ه is never a long-a letter)', () => {
    expect(toMacron('نه', 'na').ok).toBe(false);
  });

  it('reports ok:false when the transliteration does not match the word at all', () => {
    expect(toMacron('کتاب', 'xyz')).toEqual({ ok: false, canonical: null, ambiguous: false });
  });

  it('strips ZWNJ before aligning, but still aligns correctly either side of it', () => {
    const { ok, canonical } = toMacron('می‌خواستم', 'mikhāstam');
    expect(ok).toBe(true);
    expect(canonical).toBe('mīkhāstam');
  });
});

describe('endings after a joiner', () => {
  it.each([
    ['بزرگ\u200cاند', 'bozorgand', 'bozorgand'],
    ['خانه\u200cام', 'khaneam', 'khāneham'],
    ['کتاب\u200cها', 'ketabha', 'ketābhā'],
    ['می\u200cآید', 'miayad', 'mīāyad'],
  ])('reads the short vowel of %s', (persian, typed, expected) => {
    expect(toMacron(persian, typed).canonical).toBe(expected);
  });
});
