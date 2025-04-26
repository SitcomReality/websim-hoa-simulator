const firstSyllables = [
  'Bel', 'Gor', 'Shu', 'Hil', 'Map', 'Von', 'Lin', 'Mim', 'Pla', 'Wil', 'Bar', 'Juz', 'El', 'Jo', 'Jen', 'Ro', 'Mar', 'Thu', 'Dor', 'Lar',
  'Al', 'Bran', 'Cas', 'Del', 'Eth', 'Fen', 'Gal', 'Har', 'Ig', 'Kor', 'Lys', 'Myr', 'Nes', 'Or', 'Per', 'Quin', 'Ren', 'Ser', 'Tor', 'Uth', 'Val'
];

const middleSyllables = [
  'a', 'e', 'i', 'o', 'u', 'al', 'ar', 'en', 'er', 'in', 'or', 'on', 'an', 'il', 'op', 'go', 'et', 'ne', 'ia', 'io',
  'la', 'ma', 'ra', 'sa', 'ta', 'va', 'wa', 'za', 'be', 'de', 'fe', 'ge', 'ke', 'le', 'me', 'ne', 'pe', 're', 'se', 'te', 've'
];

const lastSyllables = [
  'moth', 'tablia', 'wug', 'neson', 'partio', 'tren', 'viols', 'wiljack', 'mool', 'lyat', 'derbon', 'pley', 'ckson', 'ber', 'let',
  'tin', 'po', 'glia', 'tinez', 'stant', 'don', 'gar', 'len', 'mar', 'ner', 'pel', 'qar', 'ron', 'sel', 'tar', 'ven', 'wen', 'zen'
];

const nameSyllables = [
  'smoth', 'joo', 'ta', 'blia', 'wug', 'quo', 'ne', 'son', 'bra', 'par', 'tio', 'dap', 'tren', 'mil', 'vi', 'ols', 'an', 'der', 'wil', 'jack',
  'mool', 'tay', 'lyat', 'bun', 'der', 'bon', 'thap', 'ley', 'crack', 'son', 'flub', 'ber', 'cap', 'u', 'let', 'mur', 'tin', 'thom', 'po',
  'gar', 'glia', 'far', 'ti', 'nez', 'lub', 'in', 'stant', 'gil', 'ga', 'mesh', 'bor', 'lack', 'shu', 've', 'ro', 'hilch', 'ma', 'pe', 'vo',
  'lin', 'pel', 'mim', 'mo', 'plai', 'try', 'go', 'barm', 'bar', 'juz', 'zet', 'elo', 'pole', 'joz', 'zo', 'jen', 'no', 'fer', 'roo', 'geff',
  'marz', 'ria', 'thumk', 'dort', 'lar', 'chen'
];

const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const generateSyllableName = (syllableList, minSyllables, maxSyllables) => {
  const numSyllables = minSyllables + Math.floor(Math.random() * (maxSyllables - minSyllables + 1));
  let name = '';
  for (let i = 0; i < numSyllables; i++) {
    name += randomElement(syllableList);
  }
  return capitalize(name);
}

export const generateName = () => {
  // Generate a first name with 2-3 syllables
  const firstName = generateSyllableName(nameSyllables, 2, 3);

  // Generate a last name with 2-4 syllables
  const lastName = generateSyllableName(nameSyllables, 2, 4);

  return `${firstName} ${lastName}`;
};