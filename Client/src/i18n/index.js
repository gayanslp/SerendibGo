import en from './en';
import si from './si';
import ta from './ta';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'si', label: 'සිංහල', shortLabel: 'සිං' },
  { code: 'ta', label: 'தமிழ்', shortLabel: 'தமி' },
];

export const dictionaries = {
  en,
  si,
  ta,
};

export function getTranslation(lang, keyPath) {
  const activeDict = dictionaries[lang] || dictionaries.en;
  const keys = keyPath.split('.');
  let current = activeDict;

  for (const key of keys) {
    if (current && Object.prototype.hasOwnProperty.call(current, key)) {
      current = current[key];
    } else {
      current = undefined;
      break;
    }
  }

  if (current !== undefined) return current;

  // Fallback to English if a key is missing in another dictionary
  let fallback = dictionaries.en;
  for (const key of keys) {
    if (fallback && Object.prototype.hasOwnProperty.call(fallback, key)) {
      fallback = fallback[key];
    } else {
      return keyPath;
    }
  }
  return fallback;
}
