import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Mail } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { getFaqsForRoute } from '../seo/pageSeo.js';

export default function AeoFaqSection({ onOpenRfq }) {
  const [openIndex, setOpenIndex] = useState(0);
  const { locale, t } = useLocale();
  const faqs = getFaqsForRoute('/', locale) || [];

  return (
    <section id="faq" className="py-10 sm:py-12 bg-slate-50 relative border-b border-slate-200">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-sm font-bold mb-3 shadow-xs">
            <HelpCircle className="w-4.5 h-4.5 text-amber-600" />
            <span>AEO • Buyer FAQ</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight font-heading">
            {t('faq.heading')}
          </h2>
        </div>

        <div className="space-y-3 mb-8">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? 'bg-white border-amber-500 shadow-md'
                    : 'bg-white/80 hover:bg-white border-slate-200 shadow-xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-7 text-start cursor-pointer"
                >
                  <span className="font-bold text-slate-900 text-base sm:text-lg lg:text-xl">{faq.q}</span>
                  <ChevronDown className={`w-6 h-6 shrink-0 text-amber-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-6 sm:pb-7 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:sales@glovel.in"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-2xl bg-white border border-slate-200 text-base font-bold text-slate-800 hover:border-amber-400 shadow-xs"
          >
            <Mail className="w-5 h-5 text-amber-600" />
            <span>{t('faq.ctaEmail')}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenRfq('FAQ Direct Inquiry')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-2xl bg-amber-500 text-slate-950 text-base font-extrabold hover:bg-amber-600 shadow-md cursor-pointer transition-all hover:scale-[1.02]"
          >
            {t('faq.ctaQuote')}
          </button>
        </div>
      </div>
    </section>
  );
}
