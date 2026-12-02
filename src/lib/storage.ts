import type { Lang } from '../i18n/LanguageProvider';
import type { ConciergeSubmission } from './whatsapp';

const KEY = 'nafis.concierge.submissions';

export function saveSubmission(data: ConciergeSubmission, lang: Lang) {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.push({ ...data, lang, createdAt: new Date().toISOString() });
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}
