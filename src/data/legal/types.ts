// Yasal sayfaların (Gizlilik, Kullanım Şartları, Çerez, KVKK) dile göre metin yapısı.
// Türkçe metin asıldır; diğer diller çeviridir ve her sayfada bu not gösterilir.
export type LegalSection = {
  h: string;
  p?: string[];                       // giriş paragrafları
  items?: string[];                   // madde listesi
  boxes?: { h: string; p: string }[]; // alt başlıklı kutular (çerez türleri)
  facts?: [string, string][];         // etiket: değer satırları (veri sorumlusu bilgileri)
  contact?: ('mail' | 'phone' | 'address')[];
};

export type LegalTexts = {
  note?: string; // çeviri notu (Türkçe asıl metin için yok)
  privacy: LegalSection[];
  terms: LegalSection[];
  cookie: LegalSection[];
  kvkk: LegalSection[];
};

export const LEGAL_ADDRESS = 'Kayabaşı Mah. Söğütözü Sokak, Başakşehir, İstanbul';
export const LEGAL_PHONE = '+90 543 610 9008';
export const LEGAL_EMAIL = 'info@csc-tr.com';
export const LEGAL_UPDATED = '2026-05-12';
