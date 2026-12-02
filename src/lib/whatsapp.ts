import type { Lang } from '../i18n/LanguageProvider';

export interface ConciergeSubmission {
  name: string;
  title: string;
  city: string;
  piece: string;
  time: string;
  typeLabel: string;
}

export const CONCIERGE_NUMBER = (
  import.meta.env.VITE_CONCIERGE_NUMBER || '201000000000'
).replace(/\D/g, '');

export function buildMessage(lang: Lang, data: ConciergeSubmission): string {
  if (lang === 'ar') {
    const lines = [
      'تحية طيبة،',
      `أتقدم بطلب ${data.typeLabel} لدى دار «نفيس».`,
      `الاسم: ${data.name}`,
      ...(data.title ? [`الصفة والمؤسسة: ${data.title}`] : []),
      `المدينة: ${data.city}`,
      `القطعة محل الاهتمام: ${data.piece}`,
      `الوقت المفضل للتواصل: ${data.time}`,
      'مع خالص التقدير.',
    ];
    return lines.join('\n');
  }

  const lines = [
    'Good day,',
    `I would like to request a ${data.typeLabel} with the House of NAFIS.`,
    `Name: ${data.name}`,
    ...(data.title ? [`Title & company: ${data.title}`] : []),
    `City: ${data.city}`,
    `Piece of interest: ${data.piece}`,
    `Preferred contact time: ${data.time}`,
    'With kind regards.',
  ];
  return lines.join('\n');
}

export function buildWaUrl(msg: string): string {
  return `https://wa.me/${CONCIERGE_NUMBER}?text=${encodeURIComponent(msg)}`;
}
