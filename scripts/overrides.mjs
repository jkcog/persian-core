// Meanings and registers written by hand, for words where the sibling repos
// give a list of pieces ("bought + I"), a question, or no meaning at all.
// scripts/build-seed.mjs applies these last. Keys are canonical spellings.

export const GLOSSES = {
  'īnjāst': 'is here', betūnam: '(that) I can', bekharam: '(that) I buy', 'bekharī': '(that) you buy',
  bezanam: '(that) I hit/do', 'bezanī': '(that) you hit/do', 'chīyeh': 'what is it?', 'kharīdam': 'I bought',
  'kharīdī': 'you bought', 'khordī': 'you ate', 'dāshtam': 'I had', zadam: 'I hit/did', 'zadīm': 'we hit/did',
  zang: 'bell/phone call', sabr: 'patience', fekr: 'thought', 'kojāst': 'where is it?', komak: 'help',
  'kīyeh': 'who is it?', 'lāzem': 'necessary', maneh: "it's me/mine", 'mīdūnam': 'I know', 'mīdūnī': 'you know',
  'mīzanam': 'I hit/do', 'mīzaneh': 'he/she hits/does', 'mīzanī': 'you hit/do', 'mīkonam': 'I do', 'mīkonī': 'you do',
  'nabūdam': "I wasn't", 'nabūdī': "you weren't", 'natūnam': "(that) I can't", 'nadāshtam': "I didn't have",
  nakardam: "I didn't do", 'nemīzanam': "I don't hit/do", 'nemīkonam': "I don't do", 'nemīkonī': "you don't do",
  'nīstam': "I'm not", 'vaghtī': 'when (joining two thoughts)', 'dūstam': 'my friend', 'khūbam': "I'm well",
};

// The same word in speech and in writing, so not only colloquial.
export const BOTH_REGISTERS = new Set([
  'engelīsī', 'īn', 'bā', 'bebīnam', 'būd', 'būdam', 'biyā', 'chīzī', 'khūbī', 'dārī', 'dārīm', 'dīdī',
  'kardam', 'kon', 'konam', 'keh', 'goft', 'goftam', 'mā', 'nabūd', 'nadāram', 'nadārī', 'nīst', 'vaght',
  'bekharam', 'bekharī', 'bezanam', 'bezanī', 'kharīdam', 'kharīdī', 'khordī', 'dāshtam', 'zadam', 'zadīm', 'zang', 'sabr',
  'fekr', 'kojāst', 'komak', 'lāzem', 'mīzanam', 'mīzanī', 'mīkonam', 'mīkonī', 'nabūdam', 'nabūdī', 'nadāshtam', 'nakardam',
  'nemīzanam', 'nemīkonam', 'nemīkonī', 'nīstam', 'vaghtī', 'dūstam', 'khūbam', 'īnjāst',
]);
