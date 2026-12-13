import type { Lang } from '../i18n/LanguageProvider';

export interface ConciergeSubmission {
  name: string;
  contact: string;
  title: string;
  city: string;
  piece: string;
  time: string;
  date: string;
  monogram: string;
  typeLabel: string;
  note: string;
}

export const CONCIERGE_NUMBER = (
  import.meta.env.VITE_CONCIERGE_NUMBER || ''
).replace(/\D/g, '');

export function buildMessage(lang: Lang, data: ConciergeSubmission): string {
  if (lang === 'ar') {
    const lines = [
      'تحية طيبة،',
      `أتقدم بطلب ${data.typeLabel} لدى دار «نفيس».`,
      `الاسم: ${data.name}`,
      ...(data.contact ? [`وسيلة التواصل: ${data.contact}`] : []),
      ...(data.title ? [`الصفة والمؤسسة: ${data.title}`] : []),
      `المدينة: ${data.city}`,
      `القطعة محل الاهتمام: ${data.piece}`,
      `الوقت المفضل للتواصل: ${data.time}`,
      ...(data.date ? [`التاريخ المفضل للموعد: ${data.date}`] : []),
      ...(data.monogram ? [`النقش داخل البطانة: ${data.monogram}`] : []),
      ...(data.note ? [`ملاحظات إضافية: ${data.note}`] : []),
      'مع خالص التقدير.',
    ];
    return lines.join('\n');
  }

  const lines = [
    'Good day,',
    `I would like to request a ${data.typeLabel} with the House of NAFIS.`,
    `Name: ${data.name}`,
    ...(data.contact ? [`Direct contact: ${data.contact}`] : []),
    ...(data.title ? [`Title & company: ${data.title}`] : []),
    `City: ${data.city}`,
    `Piece of interest: ${data.piece}`,
    `Preferred contact time: ${data.time}`,
    ...(data.date ? [`Preferred date: ${data.date}`] : []),
    ...(data.monogram ? [`Lining inscription: ${data.monogram}`] : []),
    ...(data.note ? [`Notes: ${data.note}`] : []),
    'With kind regards.',
  ];
  return lines.join('\n');
}

export function buildWaUrl(msg: string): string | null {
  if (!CONCIERGE_NUMBER || /^201000000000$|^0+$/.test(CONCIERGE_NUMBER)) {
    return null;
  }
  return `https://wa.me/${CONCIERGE_NUMBER}?text=${encodeURIComponent(msg)}`;
}
