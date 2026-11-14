import React, { useState, useEffect } from 'react';
import { ShieldCheck, ChevronRight, ChevronLeft } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import SmartImage from './SmartImage';

// Width used for every hero slide. Must stay in sync with the LCP preload that
// scripts/generate-seo.mjs writes into the homepage <head>.
export const HERO_VARIANT = 1600;

export default function HeroSection({ onOpenRfq }) {
  const { content } = useContent();
  const banners = content.banners?.length ? content.banners : [];
  const site = content.site || {};
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!banners.length) return undefined;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  useEffect(() => {
    if (currentSlide >= banners.length) setCurrentSlide(0);
  }, [banners.length, currentSlide]);

  if (!banners.length) {
    return (
      <section className="relative bg-slate-900 overflow-hidden border-b border-slate-800" aria-hidden="true">
        <div className="w-full">
          <div className="w-full bg-slate-800 aspect-[1920/737] min-h-[300px] sm:min-h-[420px] animate-pulse" />
        </div>
      </section>
    );
  }

  const slide = banners[currentSlide] || banners[0];

  return (
    <section className="relative bg-slate-900 overflow-hidden border-b border-slate-200">
      {/* Full-width Edge-to-Edge Hero Banner Slider */}
      <div className="relative w-full overflow-hidden bg-slate-950 group aspect-[1920/737] min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] xl:min-h-[480px] flex items-center justify-start">
        {banners.map((b, idx) => (
          <SmartImage
            key={`${b.id || b.image}-${idx}`}
            src={b.image}
            alt={b.alt || b.title}
            variant={HERO_VARIANT}
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchPriority={idx === 0 ? 'high' : 'low'}
            decoding={idx === 0 ? 'sync' : 'async'}
            className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.01] transition-opacity duration-700 ${
              currentSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          />
        ))}

        <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-900/20 md:bg-gradient-to-r md:from-slate-950/95 md:via-slate-950/65 md:to-transparent" />

        <div className="relative z-30 w-full h-full flex items-center justify-start">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 sm:py-14">
            <div className="text-left max-w-xl lg:max-w-2xl">
              <div className="inline-block px-3.5 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3.5 shadow-sm">
                {site.factoryBadge || 'Factory Direct Export'}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3.5 drop-shadow-md font-heading">
                {slide.title}
              </h1>

              <p className="text-slate-100 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 drop-shadow-xs max-w-xl">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenRfq}
                  className="flex items-center gap-2.5 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-500 hover:from-yellow-500 hover:to-amber-600 text-slate-950 font-extrabold px-6 py-3 rounded-xl shadow-lg text-xs sm:text-sm cursor-pointer transition-all hover:scale-[1.02]"
                >
                  <span>{site.heroCta || 'Request Factory Quotation'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 p-2.5 sm:p-3 rounded-full bg-slate-900/75 hover:bg-yellow-400 hover:text-slate-950 text-white shadow-xl backdrop-blur-md transition-all cursor-pointer border border-white/20"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 p-2.5 sm:p-3 rounded-full bg-slate-900/75 hover:bg-yellow-400 hover:text-slate-950 text-white shadow-xl backdrop-blur-md transition-all cursor-pointer border border-white/20"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-8 z-40 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3.5 py-2 rounded-full border border-slate-700/60 shadow-lg">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                currentSlide === idx ? 'w-8 bg-yellow-400' : 'w-2.5 bg-white/70 hover:bg-white'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Trust Badges & Stats Bar */}
      <div className="w-full bg-slate-100/90 py-5 sm:py-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-5">
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 bg-white border border-slate-200 px-5 py-2 rounded-full text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
              <span className="flex items-center gap-1.5">
                <img src="/assets/images/galleries/indiaflag.svg" alt="Flag of India" width="20" height="14" className="h-3.5 w-auto rounded-xs shrink-0" />
                {site.trustBadge || 'Sivakasi Factory Direct Export'}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-yellow-600 font-extrabold">Glovel Matches LLP</span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-emerald-700 font-extrabold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                ISO 9001:2015
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-4xl mx-auto bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs text-center">
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading">1.2B+</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">Matches / Year</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-yellow-600 font-heading">52+</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">Export Nations</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-600 font-heading">0%</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">Damp Failure Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
