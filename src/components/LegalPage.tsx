// Yasal sayfaların ortak görünümü; metin src/data/legal/<dil>.ts dosyalarından gelir.
import type { ReactNode } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { legalTexts, LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_PHONE, LEGAL_UPDATED, type LegalTexts } from '../data/legal';

const LOCALE: Record<string, string> = {
  tr: 'tr-TR', en: 'en-GB', ru: 'ru-RU', kz: 'kk-KZ', az: 'az-Latn-AZ', ar: 'ar-SA-u-ca-gregory-nu-latn',
};

type Props = { doc: Exclude<keyof LegalTexts, 'note'>; titleKey: string; icon: ReactNode };

export default function LegalPage({ doc, titleKey, icon }: Props) {
  const { t, language } = useTranslation();
  const texts = legalTexts[language] ?? legalTexts.tr;
  const sections = texts[doc];
  const date = new Intl.DateTimeFormat(LOCALE[language] ?? 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${LEGAL_UPDATED}T00:00:00Z`));

  return (
    <div className="pt-24 pb-16 min-h-[100dvh] bg-[#F4F7FC]">
      <div className="max-w-[900px] mx-auto px-5 md:px-10">
        <div className="mb-10 text-center">
          <div className="w-12 h-12 mx-auto mb-4 bg-[#0A5C8E]/10 rounded-xl flex items-center justify-center text-[#0A5C8E]">
            {icon}
          </div>
          <h1 className="font-display font-bold text-[#1E2A3E] text-3xl md:text-4xl">{t(titleKey)}</h1>
          <p className="font-body text-[#5A6A7E] mt-2">{t('legal.lastupdated')}: {date}</p>
          {texts.note && <p className="font-body text-[13px] text-[#5A6A7E] mt-3 max-w-[640px] mx-auto">{texts.note}</p>}
        </div>

        <div className="bg-white rounded-2xl border border-[#D0D8E4] p-8 md:p-10 space-y-8">
          {sections.map(s => (
            <section key={s.h}>
              <h2 className="font-body font-semibold text-lg text-[#1E2A3E] mb-3">{s.h}</h2>
              {s.p?.map((para, i) => (
                <p key={i} className={`font-body text-[15px] text-[#5A6A7E] leading-relaxed${s.items || s.contact ? ' mb-2' : ''}`}>{para}</p>
              ))}
              {s.facts && (
                <div className="mt-3 space-y-1">
                  {s.facts.map(([k, v]) => (
                    <p key={k} className="font-body text-[14px] text-[#5A6A7E]"><strong className="text-[#1E2A3E]">{k}:</strong> <span dir="ltr">{v}</span></p>
                  ))}
                </div>
              )}
              {s.items && (
                <ul className="list-disc list-inside font-body text-[15px] text-[#5A6A7E] leading-relaxed space-y-1">
                  {s.items.map(it => <li key={it}>{it}</li>)}
                </ul>
              )}
              {s.boxes && (
                <div className="space-y-4">
                  {s.boxes.map(b => (
                    <div key={b.h} className="bg-[#F4F7FC] rounded-xl p-5">
                      <h3 className="font-body font-semibold text-[#1E2A3E] mb-2">{b.h}</h3>
                      <p className="font-body text-[14px] text-[#5A6A7E] leading-relaxed">{b.p}</p>
                    </div>
                  ))}
                </div>
              )}
              {s.contact && (
                <div className="mt-3 space-y-2">
                  {s.contact.includes('mail') && (
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-[#0A5C8E]" />
                      <a href={`mailto:${LEGAL_EMAIL}`} className="font-body text-[15px] text-[#0A5C8E] hover:underline">{LEGAL_EMAIL}</a>
                    </div>
                  )}
                  {s.contact.includes('phone') && (
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-[#0A5C8E]" />
                      <a href={`tel:${LEGAL_PHONE.replace(/\s/g, '')}`} dir="ltr" className="font-body text-[15px] text-[#0A5C8E] hover:underline">{LEGAL_PHONE}</a>
                    </div>
                  )}
                  {s.contact.includes('address') && (
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-[#0A5C8E] mt-1" />
                      <span dir="ltr" className="font-body text-[15px] text-[#5A6A7E]">{LEGAL_ADDRESS}</span>
                    </div>
                  )}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
