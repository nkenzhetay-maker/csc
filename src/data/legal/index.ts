// Yasal sayfa metinleri, dile göre. Türkçe asıldır; diğerleri çeviridir.
import type { Lang } from '../productI18n';
import type { LegalTexts } from './types';
import tr from './tr';
import en from './en';
import ru from './ru';
import kz from './kz';
import az from './az';
import ar from './ar';

export const legalTexts: Record<Lang, LegalTexts> = { tr, en, ru, kz, az, ar };
export * from './types';
