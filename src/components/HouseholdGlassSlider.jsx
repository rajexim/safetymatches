import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '../router/Router';
import { useProductContent } from '../content/ContentContext';
import SmartImage from './SmartImage';

function useVisibleCount() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setCount(width >= 1024 ? 3 : width >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
}

export default function HouseholdGlassSlider() {
  const { product } = useProductContent('household');
  const slides = useMemo(
    () => (product?.gallery || []).filter((img) => img?.src),
    [product]
  );
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  const canSlide = slides.length > visible;
  const extended = useMemo(
    () => (canSlide ? [...slides, ...slides.slice(0, visible)] : slides),
    [slides, canSlide, visible]
  );

  useEffect(() => {
    setIndex(0);
    setAnimate(false);
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [visible, slides.length]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!canSlide || reduceMotion) return undefined;
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex((current) => (current >= slides.length ? current : current + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [canSlide, reduceMotion, slides.length]);

  useEffect(() => {
    if (!canSlide || index < slides.length) return undefined;
    const timer = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }, 520);
    return () => clearTimeout(timer);
  }, [index, canSlide, slides.length]);

  if (!slides.length) return null;

  const go = (direction) => {
    setAnimate(true);
    setIndex((current) => {
      const next = current + direction;
      if (next < 0) return slides.length - 1;
      if (next > slides.length) return 0;
      return next;
    });
  };

  const trackCount = extended.length || 1;
  const active = canSlide ? (index % slides.length) + 1 : slides.length;

  return (
    <section
      id="household-gallery"
      className="relative overflow-hidden border-y border-slate-800 bg-slate-950 py-12 sm:py-16"
    >
      <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-yellow-200/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-yellow-400">
              Household safety matches
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Printed box <span className="flame-gradient-text">gallery</span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Private-label household matchboxes from the Sivakasi line — red, green, blue, and retail brands ready for container export.
            </p>
          </div>
          <Link
            to="/household-matches"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-yellow-400 hover:text-slate-950 sm:text-sm"
          >
            View household range
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative">
          {canSlide && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-0 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 bg-white/15 p-2.5 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-yellow-400 hover:text-slate-950 sm:inline-flex"
                aria-label="Previous household match"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-0 top-1/2 z-10 hidden translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-white/30 bg-white/15 p-2.5 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-yellow-400 hover:text-slate-950 sm:inline-flex"
                aria-label="Next household match"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                width: `${(trackCount / Math.min(visible, trackCount)) * 100}%`,
                transform: `translateX(-${(index * 100) / trackCount}%)`,
                transition: animate ? 'transform 500ms ease' : 'none'
              }}
            >
              {extended.map((img, i) => (
                <div
                  key={`${img.src}-${i}`}
                  className="px-2 sm:px-3"
                  style={{ width: `${100 / trackCount}%` }}
                >
                  <article className="h-full rounded-3xl border border-white/25 bg-white/10 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                    <div className="flex aspect-square items-center justify-center rounded-2xl bg-white/90 p-4">
                      <SmartImage
                        src={img.src}
                        alt={img.alt || img.label || 'Household safety matchbox'}
                        sizes="(max-width: 640px) 84vw, (max-width: 1024px) 42vw, 320px"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="px-2 py-3 text-center text-xs font-semibold leading-snug text-white sm:text-sm">
                      {img.label || 'Household safety match'}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>

        {canSlide && (
          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex cursor-pointer rounded-full border border-white/30 bg-white/15 p-2 text-white backdrop-blur-md sm:hidden"
              aria-label="Previous household match"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-yellow-400 transition-all duration-500"
                style={{ width: `${(active / slides.length) * 100}%` }}
              />
            </div>
            <span className="font-mono text-xs text-slate-300">
              {String(active).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex cursor-pointer rounded-full border border-white/30 bg-white/15 p-2 text-white backdrop-blur-md sm:hidden"
              aria-label="Next household match"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
