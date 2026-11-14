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
      <div className="relative w-full overflow-hidden bg-slate-950 group aspect-[1920/737] min-h-[460px] sm:min-h-[580px] lg:min-h-[660px] xl:min-h-[720px] flex items-center justify-start">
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

        <div className="relative z-30 w-full h-full flex items-center justify-start px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16">
          <div className="text-left max-w-2xl lg:max-w-4xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-yellow-400 text-slate-950 text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-4 shadow-sm">
              {site.factoryBadge || 'Factory Direct Export'}
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-5 drop-shadow-md font-heading">
              {slide.title}
            </h1>

            <p className="text-slate-100 text-base sm:text-xl lg:text-2xl leading-relaxed mb-8 drop-shadow-sm max-w-3xl">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenRfq}
                className="flex items-center gap-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-500 hover:from-yellow-500 hover:to-amber-600 text-slate-950 font-extrabold px-8 py-4 rounded-2xl shadow-xl text-base sm:text-lg cursor-pointer transition-all hover:scale-[1.02]"
              >
                <span>{site.heroCta || 'Request Factory Quotation'}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 p-3 sm:p-4 rounded-full bg-slate-900/75 hover:bg-yellow-400 hover:text-slate-950 text-white shadow-2xl backdrop-blur-md transition-all cursor-pointer border border-white/20"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-40 p-3 sm:p-4 rounded-full bg-slate-900/75 hover:bg-yellow-400 hover:text-slate-950 text-white shadow-2xl backdrop-blur-md transition-all cursor-pointer border border-white/20"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        <div className="absolute bottom-5 sm:bottom-8 right-6 sm:right-12 z-40 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-slate-700/60 shadow-xl">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-3 rounded-full transition-all cursor-pointer ${
                currentSlide === idx ? 'w-10 bg-yellow-400' : 'w-3 bg-white/70 hover:bg-white'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Trust Badges & Stats Bar - Full Width Container */}
      <div className="w-full bg-slate-100/90 py-5 sm:py-6 border-t border-slate-200 px-4 sm:px-8 lg:px-12 xl:px-16 space-y-5 sm:space-y-6">
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-white border border-slate-200 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-slate-800 shadow-sm">
            <span className="flex items-center gap-2">
              <img src="/assets/images/galleries/indiaflag.svg" alt="Flag of India" width="24" height="17" className="h-4 w-auto rounded-xs shrink-0" />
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

        <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <div>
            <div className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 font-heading">1.2B+</div>
            <div className="text-sm sm:text-base text-slate-600 font-semibold mt-1">Matches Produced / Year</div>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-yellow-600 font-heading">52+</div>
            <div className="text-sm sm:text-base text-slate-600 font-semibold mt-1">Export Nations</div>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-emerald-600 font-heading">0%</div>
            <div className="text-sm sm:text-base text-slate-600 font-semibold mt-1">Damp Failure Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
