import { loadFile, AD_SLOTS, LEVELS } from '../../lib/content.js';

export default function () {
  const s = loadFile('settings.yml');
  return {
    ...s,
    url: String(s.url || '').replace(/\/$/, ''),
    buildDate: new Date().toISOString().slice(0, 10),
    year: new Date().getFullYear(),
    adSlots: AD_SLOTS,
    levels: LEVELS,
  };
}
